require('dotenv').config();

process.on('unhandledRejection', (reason) => {
  console.warn('[Server Warning] Unhandled Rejection:', reason && reason.message ? reason.message : reason);
});
process.on('uncaughtException', (err) => {
  console.error('[Server Warning] Uncaught Exception:', err && err.message ? err.message : err);
});

const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const authRoutes = require('./routes/auth');
const youtubeRoutes = require('./routes/youtube');
const topicsRoutes = require('./routes/topics');
const seoRoutes = require('./routes/seo');
const thumbnailsRoutes = require('./routes/thumbnails');
const scriptsRoutes = require('./routes/scripts');
const chatRoutes = require('./routes/chat');
const researchRoutes = require('./routes/research');
const settingsRoutes = require('./routes/settings');
const voiceRoutes = require('./routes/voice');
const plannerRoutes = require('./routes/planner');
const previewRoutes = require('./routes/preview');
const designStudioRoutes = require('./routes/designStudio');
const avatarRoutes = require('./routes/avatar');
const worksheetsRoutes = require('./routes/worksheets');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use((req, res, next) => {
  if (!req.url.startsWith('/vendor') && !req.url.startsWith('/favicon')) {
    console.log(`[HTTP ${req.method}] ${req.url}`);
  }
  next();
});
app.use(express.json({ limit: '500mb' }));
app.use(express.urlencoded({ extended: true, limit: '500mb' }));
app.use(express.raw({ type: ['video/*', 'application/octet-stream'], limit: '500mb' }));

// Studio Admin Password Verification & Self-Service Change
const STUDIO_AUTH_FILE = path.join(__dirname, '..', 'data', 'studio_auth.json');
function getStudioAdminPin() {
  try {
    if (fs.existsSync(STUDIO_AUTH_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(STUDIO_AUTH_FILE, 'utf8'));
      if (parsed && parsed.pin) return String(parsed.pin).trim();
    }
  } catch (_) {}
  return String(process.env.STUDIO_ADMIN_PIN || '1234').trim();
}
app.post('/api/studio-auth/verify', (req, res) => {
  const pin = String(req.body?.pin || '').trim();
  if (!pin || pin !== getStudioAdminPin()) {
    return res.status(401).json({ success: false, error: 'ખોટો પાસવર્ડ! ફરી પ્રયાસ કરો.' });
  }
  res.json({ success: true });
});
app.post('/api/studio-auth/change-pin', (req, res) => {
  const currentPin = String(req.body?.currentPin || '').trim();
  const newPin = String(req.body?.newPin || '').trim();
  if (!currentPin || currentPin !== getStudioAdminPin()) {
    return res.status(401).json({ success: false, error: 'હાલનો (જૂનો) પાસવર્ડ ખોટો છે.' });
  }
  if (newPin.length < 4) {
    return res.status(400).json({ success: false, error: 'નવો પાસવર્ડ ઓછામાં ઓછો ૪ અંક/અક્ષરનો રાખો.' });
  }
  const dir = path.dirname(STUDIO_AUTH_FILE);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(STUDIO_AUTH_FILE, JSON.stringify({ pin: newPin, updatedAt: new Date().toISOString() }, null, 2), 'utf8');
  res.json({ success: true });
});

// Cross-Device Studio Projects & Scripts Sync (PC <-> Mobile <-> Another Laptop)
const STUDIO_SYNC_FILE = path.join(__dirname, '..', 'data', 'studio_sync.json');
app.get('/api/sync/projects', (req, res) => {
  try {
    if (fs.existsSync(STUDIO_SYNC_FILE)) {
      const data = JSON.parse(fs.readFileSync(STUDIO_SYNC_FILE, 'utf8'));
      return res.json({ success: true, ...data });
    }
  } catch (_) {}
  res.json({ success: true, projects: [], activeProjectId: null, updatedAt: null });
});
app.post('/api/sync/projects', (req, res) => {
  try {
    const { projects = [], activeProjectId = null } = req.body || {};
    if (!Array.isArray(projects)) return res.status(400).json({ success: false, error: 'Invalid projects array' });
    const dir = path.dirname(STUDIO_SYNC_FILE);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    const payload = { projects, activeProjectId, updatedAt: new Date().toISOString() };
    fs.writeFileSync(STUDIO_SYNC_FILE, JSON.stringify(payload), 'utf8');
    res.json({ success: true, updatedAt: payload.updatedAt });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Quick Cloud Script Sync (PC <-> Tablet 1-click full script transfer, zero clipboard truncation)
const QUICK_SCRIPT_FILE = path.join(__dirname, '..', 'data', 'quick_script.json');
let quickScriptMemory = { text: '', updatedAt: null };
app.get('/api/quick-script', (req, res) => {
  try {
    if (fs.existsSync(QUICK_SCRIPT_FILE)) {
      const data = JSON.parse(fs.readFileSync(QUICK_SCRIPT_FILE, 'utf8'));
      if (data && typeof data.text === 'string') {
        quickScriptMemory = data;
      }
    }
  } catch (_) {}
  res.json({ success: true, text: quickScriptMemory.text || '', updatedAt: quickScriptMemory.updatedAt || null });
});
app.post('/api/quick-script', (req, res) => {
  try {
    const text = typeof req.body?.text === 'string' ? req.body.text : '';
    const payload = { text, updatedAt: new Date().toISOString() };
    quickScriptMemory = payload;
    const dir = path.dirname(QUICK_SCRIPT_FILE);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(QUICK_SCRIPT_FILE, JSON.stringify(payload), 'utf8');
    res.json({ success: true, length: text.length, updatedAt: payload.updatedAt });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Fetch full script text from a public URL or Google Docs link (bypasses tablet clipboard limits)
app.post('/api/fetch-script-url', async (req, res) => {
  try {
    let targetUrl = String(req.body?.url || '').trim();
    if (!targetUrl || !/^https?:\/\//i.test(targetUrl)) {
      return res.status(400).json({ success: false, error: 'માન્ય http/https લિંક નાખો.' });
    }
    const gdocMatch = targetUrl.match(/docs\.google\.com\/document\/d\/([a-zA-Z0-9_-]+)/i);
    if (gdocMatch) {
      targetUrl = `https://docs.google.com/document/d/${gdocMatch[1]}/export?format=txt`;
    }
    const response = await fetch(targetUrl, {
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; GyanYatraStudio/1.0)' }
    });
    if (!response.ok) {
      return res.status(502).json({ success: false, error: `લિંક ખુલી શકી નહીં (HTTP ${response.status}).` });
    }
    const contentType = response.headers.get('content-type') || '';
    let text = await response.text();
    if (contentType.includes('text/html') || /<html/i.test(text.slice(0, 500))) {
      text = text
        .replace(/<script[\s\S]*?<\/script>/gi, '\n')
        .replace(/<style[\s\S]*?<\/style>/gi, '\n')
        .replace(/<\/(p|div|li|h[1-6]|br|tr)>/gi, '\n')
        .replace(/<[^>]+>/g, ' ')
        .replace(/&nbsp;/g, ' ')
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/[ \t]{2,}/g, ' ')
        .replace(/\n{3,}/g, '\n\n')
        .trim();
    }
    if (!text || text.length < 10) {
      return res.status(422).json({ success: false, error: 'આ લિંકમાંથી સ્ક્રિપ્ટનું લખાણ મળ્યું નથી (લિંક Public હોવી જરૂરી છે).' });
    }
    res.json({ success: true, text: text.trim() });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Trending WhatsApp Landing Page Config (persists Channel Link, Title, Subtitle, Meta Pixel ID, and Sample Photos)
const WHATSAPP_PAGE_FILE = path.join(__dirname, '..', 'data', 'whatsapp_page.json');
const DEFAULT_WHATSAPP_PAGE = {
  channelName: 'Gyan Yatra Digital Kidsbooks',
  headline: '18 Complete Printable Kids Books (372+ Pages) for Nursery, Jr.KG & Sr.KG — Just ₹51!',
  subheadline: 'Replace screen time with joyful hands-on learning. Get crisp A4 printable PDFs for Alphabet Tracing, Counting, Phonics, Coloring & Flashcards in 60 seconds.',
  whatsappUrl: 'https://wa.me/?text=Hi%2C%20I%20want%20to%20order%20the%201000%2B%20Kids%20Worksheets%20Mega%20Bundle!',
  playStoreUrl: '',
  metaPixelId: '1134052296123112',
  memberCountText: 'Trusted by 20,000+ Parents & Preschool Teachers',
  topBannerUrl: '/images/kids_samples/gyan_yatra_top_banner.jpg',
  heroImageUrl: '/images/kids_samples/hero_kidsbooks_cover.jpg',
  samples: [
    { title: 'A–Z Alphabet Tracing', subtitle: 'Phonics & Dotted Practice', imageUrl: '/images/kids_samples/promo_az_tracing.jpg' },
    { title: '1–50 Counting & Math', subtitle: 'Visual Numbers & Sums', imageUrl: '/images/kids_samples/promo_counting_math.jpg' },
    { title: 'Creative Coloring', subtitle: 'Bold Motor-Skill Outlines', imageUrl: '/images/kids_samples/promo_creative_coloring.jpg' },
    { title: 'A–Z Flashcards', subtitle: 'Cut, Play & Learn Cards', imageUrl: '/images/kids_samples/promo_az_flashcards.jpg' }
  ],
  books: [
    { id: 'n1', title: 'Standing & Sleeping Lines Tracing', coverTitle: 'Standing & Sleeping Lines Tracing', cat: 'Nursery', pages: 15, emoji: '✏️', url: '/pdfs/01_standing_sleeping_lines_nursery.pdf', coverUrl: '' },
    { id: 'n2', title: 'Slanting & Curved Lines Practice', coverTitle: 'Slanting & Curved Lines Practice', cat: 'Nursery', pages: 15, emoji: '🌈', url: '/pdfs/02_slanting_curved_lines_nursery.pdf', coverUrl: '' },
    { id: 'n3', title: 'Zigzag, Loops & Wave Strokes', coverTitle: 'Zigzag, Loops & Wave Strokes', cat: 'Nursery', pages: 15, emoji: '🌊', url: '/pdfs/03_zigzag_loops_waves_nursery.pdf', coverUrl: '' },
    { id: 'n4', title: 'Big Capital Letters A to F Tracing', coverTitle: 'Big Capital Letters A to F Tracing', cat: 'Nursery', pages: 15, emoji: '🍎', url: '/pdfs/04_capital_a_to_f_tracing_nursery.pdf', coverUrl: '' },
    { id: 'n5', title: 'Big Capital Letters G to Z Tracing', coverTitle: 'Big Capital Letters G to Z Tracing', cat: 'Nursery', pages: 22, emoji: '🍇', url: '/pdfs/05_capital_g_to_z_tracing_nursery.pdf', coverUrl: '' },
    { id: 'n6', title: 'Numbers 1–10, Shapes, Colors & Opposites', coverTitle: 'Numbers 1–10, Shapes, Colors & Opposites', cat: 'Nursery', pages: 20, emoji: '🔢', url: '/pdfs/06_numbers_shapes_colors_opposites_nursery.pdf', coverUrl: '' },
    { id: 'j1', title: 'Small Letters a–z + Aa–Zz Matching Book', coverTitle: 'Small Letters a–z + Aa–Zz Matching Book', cat: 'Jr.KG', pages: 16, emoji: '🅰️', url: '/pdfs/07_small_letters_az_matching_jrkg.pdf', coverUrl: '' },
    { id: 'j2', title: 'Beginning Phonics Sounds & Missing Letters', coverTitle: 'Beginning Phonics Sounds & Missing Letters', cat: 'Jr.KG', pages: 24, emoji: '🔊', url: '/pdfs/08_phonics_missing_letters_jrkg.pdf', coverUrl: '' },
    { id: 'j3', title: 'Numbers 1–50 Counting, Before/After & Missing', coverTitle: 'Numbers 1–50 Counting, Before/After & Missing', cat: 'Jr.KG', pages: 26, emoji: '🧮', url: '/pdfs/09_numbers_1_to_50_jrkg.pdf', coverUrl: '' },
    { id: 'j4', title: 'Brain Boosters (Mazes, Shadow & Odd One Out)', coverTitle: 'Brain Boosters (Mazes, Shadow & Odd One Out)', cat: 'Jr.KG', pages: 24, emoji: '🧩', url: '/pdfs/10_brain_boosters_jrkg.pdf', coverUrl: '' },
    { id: 's1', title: 'Cursive Strokes & Small Cursive a–z', coverTitle: 'Cursive Strokes & Small Cursive a–z', cat: 'Sr.KG', pages: 30, emoji: '✍️', url: '/pdfs/11_cursive_strokes_az_srkg.pdf', coverUrl: '' },
    { id: 's2', title: '3-Letter CVC Words, Rhyming & Sight Words', coverTitle: '3-Letter CVC Words, Rhyming & Sight Words', cat: 'Sr.KG', pages: 24, emoji: '📖', url: '/pdfs/12_cvc_rhyming_sight_words_srkg.pdf', coverUrl: '' },
    { id: 's3', title: 'Numbers 51–100 + Visual Addition & Subtraction', coverTitle: 'Numbers 51–100 + Visual Addition & Subtraction', cat: 'Sr.KG', pages: 24, emoji: '➕', url: '/pdfs/13_numbers_51_100_add_sub_srkg.pdf', coverUrl: '' },
    { id: 's4', title: 'Clock Reading, Solar System, GK & Kids Sudoku', coverTitle: 'Clock Reading, Solar System, GK & Kids Sudoku', cat: 'Sr.KG', pages: 24, emoji: '🚀', url: '/pdfs/14_clock_solar_gk_sudoku_srkg.pdf', coverUrl: '' },
    { id: 'b1', title: 'A–Z Colorful Printable Flashcards', coverTitle: 'A–Z Colorful Printable Flashcards', cat: 'Bonus & Coloring', pages: 26, emoji: '🃏', url: '/pdfs/15_az_flashcards_bonus.pdf', coverUrl: '' },
    { id: 'b2', title: '1–50 & Shapes Printable Flashcards', coverTitle: '1–50 & Shapes Printable Flashcards', cat: 'Bonus & Coloring', pages: 20, emoji: '🔺', url: '/pdfs/16_numbers_shapes_flashcards_bonus.pdf', coverUrl: '' },
    { id: 'b3', title: 'Mega Bold-Outline Coloring Book', coverTitle: 'Mega Bold-Outline Coloring Book', cat: 'Bonus & Coloring', pages: 20, emoji: '🎨', url: '/pdfs/17_mega_coloring_book_bonus.pdf', coverUrl: '' },
    { id: 'b4', title: 'Super Star Certificates, Stickers & Habit Chart', coverTitle: 'Super Star Certificates, Stickers & Habit Chart', cat: 'Bonus & Coloring', pages: 12, emoji: '🏆', url: '/pdfs/18_certificates_stickers_habits_bonus.pdf', coverUrl: '' }
  ]
};
app.get('/api/whatsapp-page-config', (req, res) => {
  try {
    if (fs.existsSync(WHATSAPP_PAGE_FILE)) {
      const saved = JSON.parse(fs.readFileSync(WHATSAPP_PAGE_FILE, 'utf8'));
      const hasGujarati = (str) => /[\u0A80-\u0AFF]/.test(String(str || ''));
      const mergedSamples = (Array.isArray(saved.samples) && saved.samples.length ? saved.samples : DEFAULT_WHATSAPP_PAGE.samples)
        .map((s, idx) => ({
          ...DEFAULT_WHATSAPP_PAGE.samples[idx],
          ...s,
          imageUrl: s?.imageUrl || DEFAULT_WHATSAPP_PAGE.samples[idx]?.imageUrl || ''
        }));
      return res.json({
        success: true,
        config: {
          ...DEFAULT_WHATSAPP_PAGE,
          ...saved,
          headline: (!saved.headline || hasGujarati(saved.headline)) ? DEFAULT_WHATSAPP_PAGE.headline : saved.headline,
          subheadline: (!saved.subheadline || hasGujarati(saved.subheadline)) ? DEFAULT_WHATSAPP_PAGE.subheadline : saved.subheadline,
          memberCountText: (!saved.memberCountText || hasGujarati(saved.memberCountText)) ? DEFAULT_WHATSAPP_PAGE.memberCountText : saved.memberCountText,
          topBannerUrl: saved.topBannerUrl || DEFAULT_WHATSAPP_PAGE.topBannerUrl,
          heroImageUrl: saved.heroImageUrl || DEFAULT_WHATSAPP_PAGE.heroImageUrl,
          samples: mergedSamples,
          books: (Array.isArray(saved.books) && saved.books.length) ? saved.books : DEFAULT_WHATSAPP_PAGE.books
        }
      });
    }
  } catch (_) {}
  res.json({ success: true, config: DEFAULT_WHATSAPP_PAGE });
});
app.post('/api/whatsapp-page-config', (req, res) => {
  try {
    const body = req.body || {};
    const samples = Array.isArray(body.samples)
      ? body.samples.slice(0, 8).map((s, idx) => ({
          title: String(s?.title || `Sample #${idx + 1}`).trim(),
          subtitle: String(s?.subtitle || '').trim(),
          imageUrl: String(s?.imageUrl || '').trim()
        }))
      : DEFAULT_WHATSAPP_PAGE.samples;
    const books = Array.isArray(body.books)
      ? body.books.slice(0, 30).map((b, idx) => ({
          id: String(b?.id || `bk_${idx + 1}`).trim(),
          title: String(b?.title || 'Kids Workbook').trim(),
          coverTitle: String(b?.coverTitle || b?.title || 'Kids Workbook').trim(),
          cat: String(b?.cat || 'Nursery').trim(),
          pages: Number(b?.pages) || 15,
          emoji: String(b?.emoji || '📘').trim(),
          url: String(b?.url || '').trim(),
          coverUrl: String(b?.coverUrl || '').trim()
        }))
      : [];
    const config = {
      channelName: String(body.channelName || DEFAULT_WHATSAPP_PAGE.channelName).trim(),
      headline: String(body.headline || DEFAULT_WHATSAPP_PAGE.headline).trim(),
      subheadline: String(body.subheadline || DEFAULT_WHATSAPP_PAGE.subheadline).trim(),
      whatsappUrl: String(body.whatsappUrl || DEFAULT_WHATSAPP_PAGE.whatsappUrl).trim(),
      playStoreUrl: String(body.playStoreUrl || DEFAULT_WHATSAPP_PAGE.playStoreUrl).trim(),
      metaPixelId: String(body.metaPixelId || '').trim(),
      memberCountText: String(body.memberCountText || DEFAULT_WHATSAPP_PAGE.memberCountText).trim(),
      topBannerUrl: String(body.topBannerUrl || '').trim(),
      heroImageUrl: String(body.heroImageUrl || '').trim(),
      samples,
      books,
      updatedAt: new Date().toISOString()
    };
    const dir = path.dirname(WHATSAPP_PAGE_FILE);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(WHATSAPP_PAGE_FILE, JSON.stringify(config, null, 2), 'utf8');
    res.json({ success: true, config });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// 100+ Kids PDF Tracker Persistence (Created vs Remaining + Custom PDFs)
const PDF_TRACKER_FILE = path.join(__dirname, '..', 'data', 'pdf_tracker.json');
app.get('/api/pdf-tracker', (req, res) => {
  try {
    if (fs.existsSync(PDF_TRACKER_FILE)) {
      const saved = JSON.parse(fs.readFileSync(PDF_TRACKER_FILE, 'utf8'));
      return res.json({ success: true, state: saved });
    }
  } catch (_) {}
  res.json({ success: true, state: { doneIds: [], customItems: [] } });
});
app.post('/api/pdf-tracker', (req, res) => {
  try {
    const body = req.body || {};
    const state = {
      doneIds: Array.isArray(body.doneIds) ? body.doneIds.map(String) : [],
      customItems: Array.isArray(body.customItems) ? body.customItems.slice(0, 100) : [],
      updatedAt: new Date().toISOString()
    };
    const dir = path.dirname(PDF_TRACKER_FILE);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(PDF_TRACKER_FILE, JSON.stringify(state, null, 2), 'utf8');
    res.json({ success: true, state });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Direct APK Download Route for Mobile (mounted before static so headers always apply)
app.get(['/download-apk', '/app', '/gyan-yatra-studio.apk', '/gyan_yatra_studio.apk'], (req, res) => {
  const apkPath = path.join(__dirname, '..', 'public', 'gyan-yatra-studio.apk');
  if (fs.existsSync(apkPath)) {
    res.setHeader('Content-Type', 'application/vnd.android.package-archive');
    res.setHeader('Content-Disposition', 'attachment; filename="gyan-yatra-studio.apk"');
    res.sendFile(apkPath);
  } else {
    res.status(404).send('APK is currently building. Please wait a minute and retry.');
  }
});

// Serve static frontend assets with no-cache so updates reflect immediately on refresh
app.use(express.static(path.join(__dirname, '..', 'public'), {
  etag: false,
  maxAge: 0,
  setHeaders: (res, filePath) => {
    res.set('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
    res.set('Pragma', 'no-cache');
    res.set('Expires', '0');
    res.set('Surrogate-Control', 'no-store');
    if (filePath && filePath.endsWith('.mjs')) {
      res.set('Content-Type', 'application/javascript; charset=utf-8');
    }
  }
}));
app.use('/audio', express.static(path.join(__dirname, '..', 'public', 'audio')));
app.use('/videos', express.static(path.join(__dirname, '..', 'public', 'videos')));
app.use('/presentations', express.static(path.join(__dirname, '..', 'public', 'presentations')));
app.use('/vendor/pdfjs', (req, res, next) => {
  if (req.path.endsWith('.mjs')) {
    res.type('application/javascript');
  }
  next();
}, express.static(path.join(__dirname, '..', 'public', 'vendor', 'pdfjs')));



// Mobile & WhatsApp-friendly standalone video player
app.get('/watch', (req, res) => {
  const file = req.query.v || 'latest_video.mp4';
  const cleanFile = path.basename(file);
  const videoSrc = `/videos/${cleanFile}`;
  const title = req.query.title || 'Gyan Yatra Educational Video';
  const host = req.get('host') || '192.168.1.2:5000';
  const fullShareUrl = `http://${host}/watch?v=${cleanFile}`;

  let fileTimeDisplay = '';
  try {
    const filePath = path.join(__dirname, '..', 'public', 'videos', cleanFile);
    if (fs.existsSync(filePath)) {
      const stats = fs.statSync(filePath);
      const mtime = stats.mtime;
      fileTimeDisplay = mtime.toLocaleTimeString('gu-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: true }) +
        ' (' + mtime.toLocaleDateString('gu-IN', { timeZone: 'Asia/Kolkata', day: 'numeric', month: 'long', year: 'numeric' }) + ')';
    }
  } catch (_) {}

  const html = `<!DOCTYPE html>
<html lang="gu">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="ઓરિજિનલ ગુજરાતી ૧૦૮૦p પ્રેઝન્ટેશન વિડીયો • બન્યા સમય: ${fileTimeDisplay || 'તાજો વિડીયો'}">
  <meta property="og:type" content="video.other">
  <meta property="og:video" content="http://${host}${videoSrc}">
  <meta property="og:video:type" content="video/mp4">
  <style>
    body {
      margin: 0; padding: 14px; background: #0f172a; color: #ffffff;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 100vh; box-sizing: border-box;
    }
    .card {
      width: 100%; max-width: 860px; background: #1e293b; border-radius: 16px; overflow: hidden;
      box-shadow: 0 10px 30px rgba(0,0,0,0.5); border: 1.5px solid #334155;
    }
    video { width: 100%; display: block; background: #000; aspect-ratio: 16/9; }
    .meta { padding: 18px 20px; }
    h1 { font-size: 1.15rem; margin: 0 0 10px 0; color: #f8fafc; }
    .btns { display: flex; gap: 10px; margin-top: 14px; flex-wrap: wrap; }
    .btn {
      flex: 1; min-width: 140px; padding: 12px 18px; border-radius: 8px; font-weight: 800; font-size: 0.92rem;
      text-decoration: none; display: inline-flex; align-items: center; justify-content: center; gap: 6px;
    }
    .btn-dl { background: linear-gradient(135deg, #10b981, #059669); color: #fff; }
    .btn-wa { background: linear-gradient(135deg, #25D366, #128C7E); color: #fff; }
  </style>
</head>
<body>
  <div class="card">
    <video controls autoplay playsinline preload="auto">
      <source src="${videoSrc}" type="video/mp4">
      તમારું બ્રાઉઝર વિડીયો સપોર્ટ કરતું નથી.
    </video>
    <div class="meta">
      <h1>🎬 ${title}</h1>
      <div style="font-size: 0.82rem; color: #94a3b8;">✓ 1080p Full HD • ઓરિજિનલ ગુજરાતી અવાજ ${fileTimeDisplay ? `• 🕒 બન્યા સમય: <strong style="color:#38bdf8;">${fileTimeDisplay}</strong>` : ''}</div>
      <div class="btns">
        <a href="/api/voice/download-video?file=${cleanFile}&name=presentation_1080p.mp4" class="btn btn-dl" download>
          <span>📥</span> <span>મોબાઇલમાં ડાઉનલોડ કરો</span>
        </a>
        <a href="https://api.whatsapp.com/send?text=${encodeURIComponent(fullShareUrl)}" class="btn btn-wa">
          <span>💬</span> <span>WhatsApp માં શેર કરો</span>
        </a>
      </div>
    </div>
  </div>
</body>
</html>`;
  res.send(html);
});

// Mount API Routes
app.use('/api/auth', authRoutes);
app.use('/api/youtube', youtubeRoutes);
app.use('/api/topics', topicsRoutes);
app.use('/api/seo', seoRoutes);
app.use('/api/thumbnails', thumbnailsRoutes);
app.use('/api/scripts', scriptsRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/research', researchRoutes);
app.use('/api/settings', settingsRoutes);
app.use('/api/voice', voiceRoutes);
app.use('/voice', voiceRoutes);
app.use('/api/planner', plannerRoutes);
app.use('/api/preview', previewRoutes);
app.use('/api/design-studio', designStudioRoutes);
app.use('/api/avatar', avatarRoutes);
app.use('/api/worksheet-studio', worksheetsRoutes);
app.use('/api/ads-report', require('./routes/adsReport'));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    app: 'Antigravity YouTube Creator AI Studio',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

// Network info endpoint for mobile & WhatsApp sharing
const os = require('os');
app.get('/api/network-info', (req, res) => {
  let localIp = '127.0.0.1';
  try {
    const nets = os.networkInterfaces();
    for (const name of Object.keys(nets)) {
      for (const net of nets[name]) {
        if (net.family === 'IPv4' && !net.internal) {
          localIp = net.address;
          break;
        }
      }
      if (localIp !== '127.0.0.1') break;
    }
  } catch (_) {}
  res.json({
    success: true,
    localIp,
    port: PORT,
    networkUrl: `http://${localIp}:${PORT}`
  });
});

// Firebase Web Public Configuration
app.get('/api/firebase-config', (req, res) => {
  res.json({
    apiKey: process.env.FIREBASE_API_KEY || '',
    authDomain: process.env.FIREBASE_AUTH_DOMAIN || 'gyan-yatra-ai-studio.firebaseapp.com',
    projectId: process.env.FIREBASE_PROJECT_ID || 'gyan-yatra-ai-studio',
    storageBucket: process.env.FIREBASE_STORAGE_BUCKET || 'gyan-yatra-ai-studio.firebasestorage.app',
    messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID || '',
    appId: process.env.FIREBASE_APP_ID || '',
    measurementId: process.env.FIREBASE_MEASUREMENT_ID || ''
  });
});

// Cloud Sync Status & Manual Backup/Restore
app.get('/api/cloud/status', (req, res) => {
  const cloudSync = require('./services/cloudSyncService');
  res.json({ success: true, ...cloudSync.getStatus() });
});

app.post('/api/cloud/sync', async (req, res) => {
  const cloudSync = require('./services/cloudSyncService');
  const db = require('./db');
  const ok = await cloudSync.pushDatabase(db.data);
  res.json({ success: ok, ...cloudSync.getStatus() });
});

// Route for Official Channel Website
app.get(['/website', '/channel'], (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'website.html'));
});

// Route for Dedicated Standalone Preview Web Portal
app.get(['/preview', '/preview.html'], (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'preview.html'));
});

// Route for Desktop Mobile App Simulator & Preview
app.get(['/app-preview', '/simulator', '/app-preview.html', '/mobile-preview'], (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'app-preview.html'));
});

// Route for Atelier-25 UI/UX & Claude Design Studio
app.get(['/design-studio', '/design-studio/'], (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'design-studio', 'public', 'index.html'));
});

// Route for Standalone 1-Click Topic + NotebookLM Prompt Tool
app.get(['/topic-notebooklm', '/notebooklm', '/topic-notebooklm.html'], (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'topic-notebooklm.html'));
});

// Route for Creator AI Studio
app.get('/studio', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

// Single Page Application fallback for client-side routing
app.use((req, res, next) => {
  if (req.path.includes('.') || req.path.startsWith('/api/')) {
    return res.status(404).send('Not Found');
  }
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('[App Error Handler]:', err);
  res.status(err.status || 500).json({
    success: false,
    error: err.message || 'Internal Server Error'
  });
});

// Start server if executed directly
if (require.main === module) {
  const db = require('./db');
  db.syncFromCloudOnBoot().catch(() => {});
  const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`\n======================================================`);
    console.log(`🚀 YouTube Creator AI Studio is running!`);
    console.log(`🌐 Local URL: http://localhost:${PORT}`);
    console.log(`📡 Network URL: http://192.168.1.2:${PORT}`);
    console.log(`📺 Gujarati Creator Studio loaded with AI & YouTube APIs`);
    console.log(`======================================================\n`);
  });
  setInterval(() => {}, 60000);
}

module.exports = app;
