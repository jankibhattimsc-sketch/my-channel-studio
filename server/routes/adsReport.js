const express = require('express');
const fs = require('fs');
const path = require('path');
const { google } = require('googleapis');
const router = express.Router();
const googleService = require('../services/googleService');
const db = require('../db');

const CONFIG_PATH = path.join(__dirname, '..', '..', 'data', 'ads_config.json');

function readAdsConfig() {
  try {
    if (fs.existsSync(CONFIG_PATH)) {
      return JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf8'));
    }
  } catch (_) {}
  return {
    admobPublisherId: '',
    googleAdsCustomerId: '',
    googleAdsManagerId: '',
    googleAdsDeveloperToken: ''
  };
}

function writeAdsConfig(cfg) {
  const dir = path.dirname(CONFIG_PATH);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(CONFIG_PATH, JSON.stringify(cfg, null, 2), 'utf8');
}

function parseCsvRows(csvText) {
  const lines = String(csvText || '')
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .split('\n')
    .map(l => l.trim())
    .filter(Boolean);

  if (!lines.length) return { headers: [], rows: [] };

  const splitCsvLine = (line) => {
    const out = [];
    let cur = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') {
        if (inQuotes && line[i + 1] === '"') { cur += '"'; i++; }
        else inQuotes = !inQuotes;
      } else if (ch === ',' && !inQuotes) {
        out.push(cur.trim());
        cur = '';
      } else {
        cur += ch;
      }
    }
    out.push(cur.trim());
    return out;
  };

  // Google Ads CSVs often start with 1-2 title/date metadata lines before the real header row
  let headerIdx = 0;
  for (let i = 0; i < Math.min(6, lines.length); i++) {
    const cols = splitCsvLine(lines[i]);
    if (cols.length >= 4 && cols.some(c => /click|impr|cost|conv|location|hour|campaign|earning|ecpm/i.test(c))) {
      headerIdx = i;
      break;
    }
  }

  const headers = splitCsvLine(lines[headerIdx]);
  const rows = [];
  for (let i = headerIdx + 1; i < lines.length; i++) {
    const cols = splitCsvLine(lines[i]);
    if (cols.length < 2) continue;
    const first = String(cols[0] || '').toLowerCase();
    if (first.startsWith('total:') || first.startsWith('total ')) continue;
    const obj = {};
    headers.forEach((h, idx) => { obj[h] = cols[idx] ?? ''; });
    rows.push(obj);
  }
  return { headers, rows };
}

function toNum(val) {
  const cleaned = String(val ?? '').replace(/[₹$€£,% ]/g, '').replace(/,/g, '');
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : 0;
}

function findCol(headers, patterns) {
  for (const p of patterns) {
    const found = headers.find(h => p.test(h));
    if (found) return found;
  }
  return null;
}

function buildInsightsFromRows(adsParsed, admobParsed, manualAdmobRevenue = 0) {
  const h = adsParsed.headers || [];
  const labelCol = findCol(h, [/matched location|location|region|country|city/i, /hour|day|time/i, /campaign/i]) || h[0];
  const clicksCol = findCol(h, [/^clicks$/i, /click/i]);
  const imprCol = findCol(h, [/^impr/i, /impression/i]);
  const costCol = findCol(h, [/^cost$/i, /spend/i]);
  const convCol = findCol(h, [/^conversions$/i, /^conv\.?$/i]);
  const cpaCol = findCol(h, [/cost\s*\/\s*conv/i, /cpa/i]);
  const ctrCol = findCol(h, [/^ctr$/i]);

  let totalClicks = 0;
  let totalImpr = 0;
  let totalCost = 0;
  let totalConv = 0;

  const items = (adsParsed.rows || []).map(r => {
    const name = String(r[labelCol] || 'Unknown').trim();
    const clicks = clicksCol ? toNum(r[clicksCol]) : 0;
    const impr = imprCol ? toNum(r[imprCol]) : 0;
    const cost = costCol ? toNum(r[costCol]) : 0;
    const conv = convCol ? toNum(r[convCol]) : 0;
    const cpa = cpaCol ? toNum(r[cpaCol]) : (conv > 0 ? cost / conv : 0);
    const ctr = ctrCol ? toNum(r[ctrCol]) : (impr > 0 ? (clicks / impr) * 100 : 0);

    totalClicks += clicks;
    totalImpr += impr;
    totalCost += cost;
    totalConv += conv;
    return { name, clicks, impr, cost, conv, cpa, ctr };
  }).filter(it => it.clicks > 0 || it.cost > 0 || it.impr > 0);

  const avgCpa = totalConv > 0 ? totalCost / totalConv : 0;
  const avgCtr = totalImpr > 0 ? (totalClicks / totalImpr) * 100 : 0;

  const withConv = items.filter(it => it.conv > 0).sort((a, b) => a.cpa - b.cpa);
  const topPerformers = withConv.slice(0, 5);
  const highCostWaste = items
    .filter(it => (it.conv > 0 && avgCpa > 0 && it.cpa > avgCpa * 1.2) || (it.conv === 0 && it.cost > 0))
    .sort((a, b) => (b.cpa || b.cost) - (a.cpa || a.cost))
    .slice(0, 5);

  // AdMob totals
  let admobRevenue = Number(manualAdmobRevenue) || 0;
  let admobImpr = 0;
  let admobClicks = 0;
  const ah = admobParsed.headers || [];
  if (ah.length && admobParsed.rows?.length) {
    const revCol = findCol(ah, [/estimated earnings|earnings|revenue/i]);
    const aImprCol = findCol(ah, [/impr/i]);
    const aClkCol = findCol(ah, [/click/i]);
    admobParsed.rows.forEach(r => {
      if (revCol) admobRevenue += toNum(r[revCol]);
      if (aImprCol) admobImpr += toNum(r[aImprCol]);
      if (aClkCol) admobClicks += toNum(r[aClkCol]);
    });
  }

  const netProfit = admobRevenue - totalCost;
  const roasPct = totalCost > 0 ? (admobRevenue / totalCost) * 100 : 0;

  return {
    summary: {
      rowCount: items.length,
      totalClicks,
      totalImpr,
      avgCtr: Number(avgCtr.toFixed(2)),
      totalCost: Number(totalCost.toFixed(2)),
      totalConv: Number(totalConv.toFixed(2)),
      avgCpa: Number(avgCpa.toFixed(2)),
      admobRevenue: Number(admobRevenue.toFixed(2)),
      admobImpr,
      admobClicks,
      netProfit: Number(netProfit.toFixed(2)),
      roasPct: Number(roasPct.toFixed(1))
    },
    topPerformers,
    highCostWaste,
    items: items.slice(0, 50)
  };
}

router.get('/config', (req, res) => {
  const cfg = readAdsConfig();
  const auth = db.getAuth();
  res.json({
    success: true,
    isGoogleOAuthConfigured: googleService.isConfigured(),
    isGoogleConnected: Boolean(auth?.isConnected),
    config: {
      admobPublisherId: cfg.admobPublisherId || '',
      googleAdsCustomerId: cfg.googleAdsCustomerId || '',
      googleAdsManagerId: cfg.googleAdsManagerId || '',
      hasDeveloperToken: Boolean(cfg.googleAdsDeveloperToken)
    }
  });
});

router.post('/config', (req, res) => {
  const cur = readAdsConfig();
  const b = req.body || {};
  const next = {
    admobPublisherId: b.admobPublisherId !== undefined ? String(b.admobPublisherId).trim() : cur.admobPublisherId,
    googleAdsCustomerId: b.googleAdsCustomerId !== undefined ? String(b.googleAdsCustomerId).trim() : cur.googleAdsCustomerId,
    googleAdsManagerId: b.googleAdsManagerId !== undefined ? String(b.googleAdsManagerId).trim() : cur.googleAdsManagerId,
    googleAdsDeveloperToken: b.googleAdsDeveloperToken !== undefined && String(b.googleAdsDeveloperToken).trim()
      ? String(b.googleAdsDeveloperToken).trim()
      : cur.googleAdsDeveloperToken
  };
  writeAdsConfig(next);
  res.json({ success: true });
});

router.get('/oauth-url', (req, res) => {
  try {
    const oauth2Client = googleService.getOAuth2Client();
    if (!oauth2Client) {
      return res.status(400).json({
        success: false,
        error: 'પહેલા Settings માં Google OAuth Client ID અને Client Secret સેવ કરો.'
      });
    }
    const url = oauth2Client.generateAuthUrl({
      access_type: 'offline',
      prompt: 'consent',
      include_granted_scopes: true,
      scope: [
        'https://www.googleapis.com/auth/admob.readonly',
        'https://www.googleapis.com/auth/adwords',
        'https://www.googleapis.com/auth/userinfo.email'
      ]
    });
    res.json({ success: true, url });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

router.post('/analyze-csv', (req, res) => {
  try {
    const { googleAdsCsv = '', admobCsv = '', manualAdmobRevenue = 0 } = req.body || {};
    const adsParsed = parseCsvRows(googleAdsCsv);
    const admobParsed = parseCsvRows(admobCsv);
    if (!adsParsed.rows.length && !admobParsed.rows.length && !Number(manualAdmobRevenue)) {
      return res.status(400).json({ success: false, error: 'Google Ads અથવા AdMob ની CSV ફાઇલ/ડેટા દાખલ કરો.' });
    }
    const report = buildInsightsFromRows(adsParsed, admobParsed, manualAdmobRevenue);
    res.json({ success: true, report });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

router.get('/live-report', async (req, res) => {
  try {
    const cfg = readAdsConfig();
    const authState = db.getAuth();
    const oauth2Client = googleService.getOAuth2Client();
    if (!oauth2Client || !authState?.tokens?.refresh_token && !authState?.tokens?.access_token) {
      return res.status(400).json({
        success: false,
        error: 'Google એકાઉન્ટ OAuth થી કનેક્ટ નથી. પહેલા "Connect Google (AdMob + Ads)" બટનથી લોગિન કરો અથવા નીચે CSV અપલોડથી તરત રિપોર્ટ મેળવો.'
      });
    }
    oauth2Client.setCredentials(authState.tokens);
    const out = { admob: null, googleAds: null, warnings: [] };

    // 1. Live AdMob Report (last 30 days)
    if (cfg.admobPublisherId) {
      try {
        const pubId = cfg.admobPublisherId.startsWith('accounts/')
          ? cfg.admobPublisherId
          : `accounts/${cfg.admobPublisherId}`;
        const admob = google.admob({ version: 'v1', auth: oauth2Client });
        const end = new Date();
        const start = new Date(Date.now() - 29 * 86400000);
        const toDateObj = (d) => ({ year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate() });
        const resp = await admob.accounts.networkReport.generate({
          parent: pubId,
          requestBody: {
            reportSpec: {
              dateRange: { startDate: toDateObj(start), endDate: toDateObj(end) },
              dimensions: ['DATE', 'COUNTRY'],
              metrics: ['ESTIMATED_EARNINGS', 'IMPRESSIONS', 'CLICKS', 'IMPRESSION_CTR', 'OBSERVED_ECPM']
            }
          }
        });
        out.admob = resp.data;
      } catch (e) {
        out.warnings.push('AdMob API: ' + e.message);
      }
    } else {
      out.warnings.push('AdMob Publisher ID (pub-...) દાખલ કરેલ નથી.');
    }

    // 2. Live Google Ads API Report (last 30 days)
    if (cfg.googleAdsCustomerId && cfg.googleAdsDeveloperToken) {
      try {
        const cid = cfg.googleAdsCustomerId.replace(/\D/g, '');
        const tokenRes = await oauth2Client.getAccessToken();
        const accessToken = tokenRes?.token || authState.tokens.access_token;
        const headers = {
          'Authorization': `Bearer ${accessToken}`,
          'developer-token': cfg.googleAdsDeveloperToken,
          'Content-Type': 'application/json'
        };
        if (cfg.googleAdsManagerId) {
          headers['login-customer-id'] = cfg.googleAdsManagerId.replace(/\D/g, '');
        }
        const gaql = `SELECT campaign.name, metrics.clicks, metrics.impressions, metrics.ctr, metrics.cost_micros, metrics.conversions FROM campaign WHERE segments.date DURING LAST_30_DAYS ORDER BY metrics.cost_micros DESC LIMIT 25`;
        const gResp = await fetch(`https://googleads.googleapis.com/v18/customers/${cid}/googleAds:searchStream`, {
          method: 'POST',
          headers,
          body: JSON.stringify({ query: gaql })
        });
        out.googleAds = await gResp.json();
      } catch (e) {
        out.warnings.push('Google Ads API: ' + e.message);
      }
    } else {
      out.warnings.push('Google Ads Customer ID અને Developer Token જરૂરી છે.');
    }

    res.json({ success: true, data: out });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
