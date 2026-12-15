import { copyToClipboard } from '../utils/clipboard.js?v=90.0';

export async function renderAdsReport(container) {
  container.innerHTML = `
    <div style="max-width: 1020px; margin: 0 auto; display: flex; flex-direction: column; gap: 20px;">
      <div style="background: linear-gradient(135deg, #0f172a, #1e3a8a); color: #fff; border-radius: 16px; padding: 22px 24px;">
        <div style="font-size: 22px; font-weight: 800; margin-bottom: 6px;">📊 Google Ads &amp; AdMob Complete Profit Report</div>
        <div style="font-size: 14px; color: #cbd5e1;">તમારું Google Ads + AdMob એકાઉન્ટ લિંક કરો અથવા Google Ads માંથી Download કરેલી CSV ફાઇલ મૂકો — કયા રાજ્ય/શહેરમાં સસ્તું Conversion મળે છે, ક્યાં પૈસા બગડે છે, અને કુલ Net Profit કેટલો થાય છે તેનો પૂરો રિપોર્ટ તરત મળશે!</div>
      </div>

      <!-- SECTION 1: Instant CSV Report Analyzer (Zero API Setup Needed) -->
      <div style="background: var(--card-bg, #ffffff); color: #0f172a; border: 1px solid #cbd5e1; border-radius: 14px; padding: 20px;">
        <h3 style="margin: 0 0 8px; font-size: 1.1rem; color: #0f172a;">⚡ ૧. તરત જ Complete Report બનાવો (Google Ads &amp; AdMob CSV અપલોડ કરો)</h3>
        <p style="margin: 0 0 14px; font-size: 0.85rem; color: #475569;">Google Ads માં <b>Locations / Day &amp; hour / Campaigns</b> પેજ પર ઉપર જમણી બાજુ <b>Download → .csv</b> ક્લિક કરીને ફાઇલ અહીં મૂકો:</p>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 12px; margin-bottom: 14px;">
          <div>
            <label style="display:block; font-size:0.8rem; font-weight:700; color:#334155; margin-bottom:6px;">📈 Google Ads CSV ફાઇલ (Locations / Hours / Campaigns)</label>
            <input id="ar-ads-file" type="file" accept=".csv,.txt" style="width:100%; padding:8px; border:1.5px solid #cbd5e1; border-radius:8px; background:#f8fafc;" />
          </div>
          <div>
            <label style="display:block; font-size:0.8rem; font-weight:700; color:#334155; margin-bottom:6px;">💰 AdMob CSV ફાઇલ (Optional)</label>
            <input id="ar-admob-file" type="file" accept=".csv,.txt" style="width:100%; padding:8px; border:1.5px solid #cbd5e1; border-radius:8px; background:#f8fafc;" />
          </div>
          <div>
            <label style="display:block; font-size:0.8rem; font-weight:700; color:#334155; margin-bottom:6px;">💵 અથવા કુલ AdMob કમાણી લખો (₹ / $)</label>
            <input id="ar-manual-rev" type="number" step="0.01" placeholder="દા.ત. 4800" style="width:100%; padding:10px; border:1.5px solid #cbd5e1; border-radius:8px; background:#f8fafc; color:#0f172a;" />
          </div>
        </div>

        <button id="ar-analyze-btn" type="button" style="width:100%; padding:13px; border:none; border-radius:10px; background:linear-gradient(135deg,#2563eb,#1d4ed8); color:#fff; font-size:15px; font-weight:800; cursor:pointer;">
          📊 Complete Profit &amp; Optimization Report બનાવો
        </button>
        <div id="ar-csv-status" style="margin-top:10px; font-size:0.86rem; font-weight:700;"></div>
      </div>

      <!-- REPORT OUTPUT -->
      <div id="ar-report-box" style="display:none; background:#ffffff; color:#0f172a; border:1px solid #93c5fd; border-radius:14px; padding:20px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:16px;">
          <h3 style="margin:0; font-size:1.15rem; color:#0f172a;">📋 Complete Performance &amp; ROI Report</h3>
          <button id="ar-copy-report-btn" type="button" style="padding:8px 14px; border-radius:8px; border:1px solid #cbd5e1; background:#f8fafc; font-weight:700; cursor:pointer; color:#0f172a;">📋 Copy Summary Report</button>
        </div>
        <div id="ar-kpi-grid" style="display:grid; grid-template-columns:repeat(auto-fit, minmax(150px, 1fr)); gap:10px; margin-bottom:18px;"></div>
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(290px, 1fr)); gap:14px;">
          <div id="ar-top-box" style="background:#ecfdf5; border:1px solid #86efac; border-radius:12px; padding:14px;"></div>
          <div id="ar-waste-box" style="background:#fef2f2; border:1px solid #fca5a5; border-radius:12px; padding:14px;"></div>
        </div>
      </div>

      <!-- SECTION 2: Direct Google Ads + AdMob API Link -->
      <div style="background: var(--card-bg, #ffffff); color: #0f172a; border: 1px solid #cbd5e1; border-radius: 14px; padding: 20px;">
        <h3 style="margin: 0 0 8px; font-size: 1.05rem; color: #0f172a;">🔗 ૨. Direct Google Ads &amp; AdMob API કનેક્શન (ઓટો લાઇવ સિંક)</h3>
        <p style="margin: 0 0 12px; font-size: 0.84rem; color: #475569;">જો તમારી પાસે Google Ads Developer Token અને AdMob Publisher ID હોય તો અહીં સેવ કરીને સીધું એકાઉન્ટ લિંક કરી શકો છો:</p>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 10px; margin-bottom: 12px;">
          <div>
            <label style="display:block; font-size:0.78rem; font-weight:700; color:#475569; margin-bottom:4px;">AdMob Publisher ID</label>
            <input id="ar-pub-id" type="text" placeholder="pub-1234567890123456" style="width:100%; padding:9px; border:1px solid #cbd5e1; border-radius:8px;" />
          </div>
          <div>
            <label style="display:block; font-size:0.78rem; font-weight:700; color:#475569; margin-bottom:4px;">Google Ads Customer ID</label>
            <input id="ar-cust-id" type="text" placeholder="123-456-7890" style="width:100%; padding:9px; border:1px solid #cbd5e1; border-radius:8px;" />
          </div>
          <div>
            <label style="display:block; font-size:0.78rem; font-weight:700; color:#475569; margin-bottom:4px;">Google Ads Developer Token</label>
            <input id="ar-dev-tok" type="password" placeholder="Developer Token" style="width:100%; padding:9px; border:1px solid #cbd5e1; border-radius:8px;" />
          </div>
          <div>
            <label style="display:block; font-size:0.78rem; font-weight:700; color:#475569; margin-bottom:4px;">Manager MCC ID (Optional)</label>
            <input id="ar-mgr-id" type="text" placeholder="Optional MCC ID" style="width:100%; padding:9px; border:1px solid #cbd5e1; border-radius:8px;" />
          </div>
        </div>

        <div style="display:flex; gap:10px; flex-wrap:wrap;">
          <button id="ar-save-cfg-btn" type="button" style="padding:10px 16px; border-radius:8px; border:none; background:#0f172a; color:#fff; font-weight:700; cursor:pointer;">💾 IDs સેવ કરો</button>
          <button id="ar-oauth-btn" type="button" style="padding:10px 16px; border-radius:8px; border:none; background:#16a34a; color:#fff; font-weight:700; cursor:pointer;">🔐 Connect Google (AdMob + Ads)</button>
          <button id="ar-live-btn" type="button" style="padding:10px 16px; border-radius:8px; border:none; background:#7c3aed; color:#fff; font-weight:700; cursor:pointer;">🔄 Live Data લાવો</button>
        </div>
        <div id="ar-api-status" style="margin-top:10px; font-size:0.84rem; font-weight:700;"></div>
        <pre id="ar-live-out" style="display:none; margin-top:10px; padding:12px; background:#0f172a; color:#e2e8f0; border-radius:10px; font-size:0.78rem; overflow:auto; max-height:280px;"></pre>
      </div>
    </div>
  `;

  const adsFileEl = container.querySelector('#ar-ads-file');
  const admobFileEl = container.querySelector('#ar-admob-file');
  const manualRevEl = container.querySelector('#ar-manual-rev');
  const analyzeBtn = container.querySelector('#ar-analyze-btn');
  const csvStatusEl = container.querySelector('#ar-csv-status');
  const reportBox = container.querySelector('#ar-report-box');
  const kpiGrid = container.querySelector('#ar-kpi-grid');
  const topBox = container.querySelector('#ar-top-box');
  const wasteBox = container.querySelector('#ar-waste-box');
  const copyReportBtn = container.querySelector('#ar-copy-report-btn');

  const pubIdEl = container.querySelector('#ar-pub-id');
  const custIdEl = container.querySelector('#ar-cust-id');
  const devTokEl = container.querySelector('#ar-dev-tok');
  const mgrIdEl = container.querySelector('#ar-mgr-id');
  const saveCfgBtn = container.querySelector('#ar-save-cfg-btn');
  const oauthBtn = container.querySelector('#ar-oauth-btn');
  const liveBtn = container.querySelector('#ar-live-btn');
  const apiStatusEl = container.querySelector('#ar-api-status');
  const liveOutEl = container.querySelector('#ar-live-out');

  let lastReportText = '';

  // Load saved config
  try {
    const cfgRes = await fetch('/api/ads-report/config');
    const cfgData = await cfgRes.json();
    if (cfgData.success && cfgData.config) {
      pubIdEl.value = cfgData.config.admobPublisherId || '';
      custIdEl.value = cfgData.config.googleAdsCustomerId || '';
      mgrIdEl.value = cfgData.config.googleAdsManagerId || '';
      if (cfgData.config.hasDeveloperToken) devTokEl.placeholder = 'Saved (Enter to update)';
    }
  } catch (_) {}

  analyzeBtn.addEventListener('click', async () => {
    const fAds = adsFileEl.files?.[0];
    const fAdmob = admobFileEl.files?.[0];
    const manualRev = Number(manualRevEl.value) || 0;
    if (!fAds && !fAdmob && !manualRev) {
      csvStatusEl.innerHTML = `<span style="color:#dc2626;">પહેલા Google Ads અથવા AdMob ની CSV ફાઇલ પસંદ કરો.</span>`;
      return;
    }
    csvStatusEl.innerHTML = `<span style="color:#2563eb;">⏳ રિપોર્ટ તૈયાર થઈ રહ્યો છે...</span>`;
    try {
      const googleAdsCsv = fAds ? await fAds.text() : '';
      const admobCsv = fAdmob ? await fAdmob.text() : '';
      const r = await fetch('/api/ads-report/analyze-csv', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ googleAdsCsv, admobCsv, manualAdmobRevenue: manualRev })
      });
      const d = await r.json();
      if (!r.ok || !d.success) throw new Error(d.error || 'Analysis failed');

      const s = d.report.summary;
      kpiGrid.innerHTML = [
        { lbl: 'Total Ad Spend', val: `${s.totalCost}`, col: '#dc2626' },
        { lbl: 'Total Clicks', val: `${s.totalClicks} (${s.avgCtr}% CTR)`, col: '#2563eb' },
        { lbl: 'Conversions', val: `${s.totalConv}`, col: '#059669' },
        { lbl: 'Avg Cost / Conv.', val: `${s.avgCpa}`, col: '#d97706' },
        { lbl: 'AdMob Revenue', val: `${s.admobRevenue}`, col: '#16a34a' },
        { lbl: 'Net Profit / ROAS', val: `${s.netProfit} (${s.roasPct}%)`, col: s.netProfit >= 0 ? '#15803d' : '#dc2626' }
      ].map(k => `
        <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:12px;">
          <div style="font-size:0.75rem; font-weight:700; color:#64748b;">${k.lbl}</div>
          <div style="font-size:1.15rem; font-weight:900; color:${k.col}; margin-top:4px;">${k.val}</div>
        </div>
      `).join('');

      topBox.innerHTML = `
        <div style="font-weight:800; color:#166534; margin-bottom:8px;">🏆 સૌથી સસ્તું અને બેસ્ટ (Scale Up કરો)</div>
        ${d.report.topPerformers.length
          ? d.report.topPerformers.map(p => `<div style="font-size:0.85rem; margin-bottom:5px;">• <b>${p.name}</b> — ${p.conv} Conv. • Cost/Conv: <b>${p.cpa.toFixed(2)}</b> • CTR: ${p.ctr.toFixed(2)}%</div>`).join('')
          : '<div style="font-size:0.84rem; color:#475569;">Conversion ડેટા મળ્યો નથી.</div>'}
      `;

      wasteBox.innerHTML = `
        <div style="font-weight:800; color:#991b1b; margin-bottom:8px;">⚠️ મોંઘું / ઓછું વળતર (Exclude અથવા Bid ઘટાડો)</div>
        ${d.report.highCostWaste.length
          ? d.report.highCostWaste.map(p => `<div style="font-size:0.85rem; margin-bottom:5px;">• <b>${p.name}</b> — Cost: ${p.cost.toFixed(2)} • Conv: ${p.conv} • Cost/Conv: <b>${p.cpa.toFixed(2)}</b></div>`).join('')
          : '<div style="font-size:0.84rem; color:#475569;">કોઈ વધારે પડતો ખર્ચ દેખાયો નથી!</div>'}
      `;

      lastReportText = `Google Ads & AdMob Report\nSpend: ${s.totalCost} | Clicks: ${s.totalClicks} | Conv: ${s.totalConv} | Avg CPA: ${s.avgCpa}\nAdMob Revenue: ${s.admobRevenue} | Net Profit: ${s.netProfit} (${s.roasPct}% ROAS)\n\nTop Performers:\n${d.report.topPerformers.map(p => `- ${p.name}: ${p.conv} conv @ ${p.cpa.toFixed(2)}`).join('\n')}\n\nHigh Cost / Cut:\n${d.report.highCostWaste.map(p => `- ${p.name}: cost ${p.cost.toFixed(2)}, conv ${p.conv}, cpa ${p.cpa.toFixed(2)}`).join('\n')}`;
      reportBox.style.display = 'block';
      csvStatusEl.innerHTML = `<span style="color:#16a34a;">✅ ${s.rowCount} લાઇનનું સંપૂર્ણ વિશ્લેષણ તૈયાર!</span>`;
    } catch (err) {
      csvStatusEl.innerHTML = `<span style="color:#dc2626;">⚠️ ${err.message}</span>`;
    }
  });

  copyReportBtn.addEventListener('click', () => {
    if (lastReportText) copyToClipboard(lastReportText, 'રિપોર્ટ કોપી થઈ ગયો! ✓');
  });

  saveCfgBtn.addEventListener('click', async () => {
    apiStatusEl.innerHTML = `<span style="color:#2563eb;">⏳ સેવ થઈ રહ્યું છે...</span>`;
    try {
      const r = await fetch('/api/ads-report/config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          admobPublisherId: pubIdEl.value.trim(),
          googleAdsCustomerId: custIdEl.value.trim(),
          googleAdsDeveloperToken: devTokEl.value.trim(),
          googleAdsManagerId: mgrIdEl.value.trim()
        })
      });
      const d = await r.json();
      if (!d.success) throw new Error('Save failed');
      apiStatusEl.innerHTML = `<span style="color:#16a34a;">✅ IDs સેવ થઈ ગયા!</span>`;
    } catch (err) {
      apiStatusEl.innerHTML = `<span style="color:#dc2626;">⚠️ ${err.message}</span>`;
    }
  });

  oauthBtn.addEventListener('click', async () => {
    try {
      const r = await fetch('/api/ads-report/oauth-url');
      const d = await r.json();
      if (!r.ok || !d.url) throw new Error(d.error || 'OAuth URL error');
      window.open(d.url, '_blank');
    } catch (err) {
      apiStatusEl.innerHTML = `<span style="color:#dc2626;">⚠️ ${err.message}</span>`;
    }
  });

  liveBtn.addEventListener('click', async () => {
    apiStatusEl.innerHTML = `<span style="color:#7c3aed;">⏳ Google Ads &amp; AdMob માંથી લાઇવ ડેટા આવી રહ્યો છે...</span>`;
    try {
      const r = await fetch('/api/ads-report/live-report');
      const d = await r.json();
      if (!r.ok || !d.success) throw new Error(d.error || 'Live fetch failed');
      liveOutEl.textContent = JSON.stringify(d.data, null, 2);
      liveOutEl.style.display = 'block';
      apiStatusEl.innerHTML = `<span style="color:#16a34a;">✅ લાઇવ ડેટા મળી ગયો!</span>`;
    } catch (err) {
      apiStatusEl.innerHTML = `<span style="color:#dc2626;">⚠️ ${err.message}</span>`;
    }
  });
}
