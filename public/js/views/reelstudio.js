import { copyToClipboard, showNoticeToast, readClipboardOrOpenPasteModal } from '../utils/clipboard.js?v=93.0';
import { projectState } from '../utils/projectState.js?v=102.0';
import { saveScriptToDatabase } from '../utils/scriptDbSync.js';

const THEMES = {
  'royal-navy': {
    label: 'TET 2 Royal Navy & Gold',
    bg: 'linear-gradient(155deg, #0b132b 0%, #1c2541 55%, #0f172a 100%)',
    cardBg: 'rgba(255, 255, 255, 0.08)',
    border: '#f59e0b',
    accent: '#fbbf24',
    badgeBg: '#f59e0b',
    badgeText: '#0f172a',
    titleColor: '#ffffff',
    textColor: '#e2e8f0'
  },
  'anganwadi-emerald': {
    label: 'આંગણવાડી Warm Emerald & Saffron',
    bg: 'linear-gradient(155deg, #064e3b 0%, #0f766e 55%, #022c22 100%)',
    cardBg: 'rgba(255, 255, 255, 0.1)',
    border: '#fb923c',
    accent: '#fde047',
    badgeBg: '#f97316',
    badgeText: '#ffffff',
    titleColor: '#ffffff',
    textColor: '#ecfdf5'
  },
  'modern-neon': {
    label: 'Modern Creator Dark & Cyan',
    bg: 'linear-gradient(155deg, #090d16 0%, #1e1b4b 55%, #0f172a 100%)',
    cardBg: 'rgba(56, 189, 248, 0.09)',
    border: '#38bdf8',
    accent: '#38bdf8',
    badgeBg: '#2563eb',
    badgeText: '#ffffff',
    titleColor: '#f8fafc',
    textColor: '#cbd5e1'
  },
  'clean-editorial': {
    label: 'Clean White Editorial (25-Yr Pro)',
    bg: 'linear-gradient(155deg, #f8fafc 0%, #e0f2fe 100%)',
    cardBg: '#ffffff',
    border: '#2563eb',
    accent: '#1d4ed8',
    badgeBg: '#1d4ed8',
    badgeText: '#ffffff',
    titleColor: '#0f172a',
    textColor: '#334155'
  },
  'kids-playful': {
    label: 'Kids & Story Bright Coral & Sky',
    bg: 'linear-gradient(155deg, #0284c7 0%, #0369a1 55%, #1e3a8a 100%)',
    cardBg: 'rgba(255, 255, 255, 0.14)',
    border: '#fde047',
    accent: '#fde047',
    badgeBg: '#f43f5e',
    badgeText: '#ffffff',
    titleColor: '#ffffff',
    textColor: '#f8fafc'
  },
  'heritage-maroon': {
    label: 'History & Culture Maroon & Sand',
    bg: 'linear-gradient(155deg, #450a0a 0%, #7f1d1d 55%, #1c1917 100%)',
    cardBg: 'rgba(254, 243, 199, 0.09)',
    border: '#fbbf24',
    accent: '#fcd34d',
    badgeBg: '#d97706',
    badgeText: '#0f172a',
    titleColor: '#fffbeb',
    textColor: '#fef3c7'
  }
};

function pickThemeAndAnimForTopic(topic = '') {
  const t = String(topic || '').toLowerCase();
  if (/આંગણવાડી|anganwadi|mahila|woman|health|bal|પોષણ|આરોગ્ય/.test(t)) {
    return { theme: 'anganwadi-emerald', anim: 'fadePop' };
  }
  if (/history|ઇતિહાસ|સંસ્કૃતિ|મૌર્ય|ગાંધી|સરદાર|મુઘલ|હડપ્પા|સિંધુ|war|રાજા/.test(t)) {
    return { theme: 'heritage-maroon', anim: 'cardFlip' };
  }
  if (/tet|tat|gpsc|exam|mcq|પ્રશ્ન|ભરતી|પરીક્ષા|syllabus/.test(t)) {
    return { theme: 'royal-navy', anim: 'zoomSlide' };
  }
  if (/kids|બાળ|story|વાર્તા|nursery|abcd|flashcard|રમત/.test(t)) {
    return { theme: 'kids-playful', anim: 'fadePop' };
  }
  if (/યોજના|yojana|sahay|સહાય|news|સમાચાર|update|રજીસ્ટ્રેશન/.test(t)) {
    return { theme: 'clean-editorial', anim: 'slideUp' };
  }
  return { theme: 'modern-neon', anim: 'zoomSlide' };
}

const ANIMATIONS = {
  zoomSlide: { label: 'Zoom & Slide (Claude Motion)', kf: 'rsZoomSlide' },
  fadePop: { label: 'Fade & Pop Reveal', kf: 'rsFadePop' },
  slideUp: { label: 'Smooth Slide Up', kf: 'rsSlideUp' },
  cardFlip: { label: '3D Card Flip', kf: 'rsCardFlip' }
};

function ensureAnimationsCss() {
  if (document.getElementById('rs-anim-styles')) return;
  const style = document.createElement('style');
  style.id = 'rs-anim-styles';
  style.textContent = `
    @keyframes rsZoomSlide {
      0% { opacity: 0; transform: scale(0.92) translateY(24px); }
      100% { opacity: 1; transform: scale(1) translateY(0); }
    }
    @keyframes rsFadePop {
      0% { opacity: 0; transform: scale(0.84); }
      70% { opacity: 1; transform: scale(1.02); }
      100% { opacity: 1; transform: scale(1); }
    }
    @keyframes rsSlideUp {
      0% { opacity: 0; transform: translateY(42px); }
      100% { opacity: 1; transform: translateY(0); }
    }
    @keyframes rsCardFlip {
      0% { opacity: 0; transform: perspective(900px) rotateY(-14deg) scale(0.94); }
      100% { opacity: 1; transform: perspective(900px) rotateY(0deg) scale(1); }
    }
    @keyframes rsPointIn {
      0% { opacity: 0; transform: translateX(-16px); }
      100% { opacity: 1; transform: translateX(0); }
    }
    @keyframes rsFloatOrb {
      0%, 100% { transform: translate(0, 0) scale(1); }
      50% { transform: translate(12px, -16px) scale(1.08); }
    }
    @keyframes rsLineGrow {
      0% { transform: scaleX(0); }
      100% { transform: scaleX(1); }
    }
  `;
  document.head.appendChild(style);
}

function getDefaultScenes(topic = 'TET 2 ઇતિહાસ: ખાસ પ્રશ્નો') {
  return [
    {
      badge: '🔥 HOOK',
      title: topic,
      points: ['પરીક્ષામાં વારંવાર પૂછાતો સૌથી મહત્વનો મુદ્દો', 'ફક્ત 60 સેકન્ડમાં સંપૂર્ણ યાદ રહી જશે'],
      voiceScript: `નમસ્કાર મિત્રો! આજે આપણે ${topic} વિશે સૌથી મહત્વની અને સીધી પરીક્ષામાં ઉપયોગી માહિતી માત્ર ૬૦ સેકન્ડમાં સમજીશું.`,
      durationSec: 6
    },
    {
      badge: '📌 મુદ્દો #1',
      title: 'મુખ્ય પરિચય અને પાયાની વાત',
      points: ['મૂળ તથ્ય સરળ ભાષામાં યાદ રાખો', 'સીધો પ્રશ્ન અહીંથી જ પૂછાય છે'],
      voiceScript: 'સૌથી પહેલો મહત્વનો મુદ્દો એ છે કે તેની પાયાની વિગત અને વર્ષ ખાસ યાદ રાખવા, કારણ કે અહીંથી જ સીધા પ્રશ્નો પૂછાતા હોય છે.',
      durationSec: 8
    },
    {
      badge: '⭐ મુદ્દો #2',
      title: 'મહત્વના આંકડા અને વિશેષતા',
      points: ['મુખ્ય નામ, સ્થળ અને તારીખ નોંધી લો', 'જૂના પેપરમાં આ પોઇન્ટ વારંવાર આવ્યો છે'],
      voiceScript: 'બીજો ખાસ મુદ્દો તેની મુખ્ય વિશેષતા અને તારીખો છે, જે જૂના પ્રશ્નપત્રોમાં પણ ઘણીવાર પૂછાઈ ચૂક્યો છે.',
      durationSec: 8
    },
    {
      badge: '💡 શોર્ટ ટ્રિક',
      title: 'ઝડપથી યાદ રાખવાની રીત',
      points: ['કીવર્ડ જોડીને યાદ રાખો એટલે ક્યારેય ન ભૂલાય', 'રિવિઝન માટે આ સ્લાઇડ Save કરી લો'],
      voiceScript: 'આ બધી વિગતો ઝડપથી યાદ રાખવા માટે મુખ્ય શબ્દોને એકસાથે જોડીને વાંચો, જેથી પરીક્ષામાં બિલકુલ ગૂંચવણ ન થાય.',
      durationSec: 7
    },
    {
      badge: '✅ SUBSCRIBE',
      title: 'વિડીયો ગમ્યો હોય તો Share કરો!',
      points: ['આવી જ રોજની માહિતી માટે Follow / Subscribe કરો', 'કોમેન્ટમાં તમારો આગળનો વિષય લખો'],
      voiceScript: 'જો તમને આ માહિતી ઉપયોગી લાગી હોય તો વિડીયોને લાઇક અને શેર જરૂર કરજો, અને આવી જ અપડેટ્સ માટે ચેનલને સબ્સ્ક્રાઇબ કરો!',
      durationSec: 6
    }
  ];
}

function buildRunnableHtmlFromCode(rawCode) {
  const code = String(rawCode || '').trim();
  // If the pasted code is already a complete HTML document, run it directly as-is
  if (/<html[\s>]/i.test(code) || /<!doctype\s+html/i.test(code)) {
    return code;
  }
  const looksLikeJsx = /export\s+default\s+|from\s+['"]react['"]|from\s+['"]lucide-react['"]|\buseState\s*\(|\bclassName\s*=|\{\/\*/.test(code);
  if (!looksLikeJsx) {
    return `<!DOCTYPE html><html lang="gu"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><link href="https://fonts.googleapis.com/css2?family=Anek+Gujarati:wght@400;600;700;800&family=Noto+Sans+Gujarati:wght@400;600;700;800&display=swap" rel="stylesheet"><style>html,body{margin:0;padding:0;width:100%;height:100%;font-family:'Anek Gujarati','Noto Sans Gujarati',sans-serif;}</style></head><body>${code}</body></html>`;
  }

  // Collect any lucide-react icon names imported by Claude
  const lucideNames = new Set();
  const lucideRegex = /import\s*\{([^}]+)\}\s*from\s*['"]lucide-react['"]\s*;?/g;
  let m;
  while ((m = lucideRegex.exec(code)) !== null) {
    m[1].split(',').forEach(part => {
      const clean = part.trim().split(/\s+as\s+/).pop().trim();
      if (clean) lucideNames.add(clean);
    });
  }

  let transformed = code
    .replace(/^\s*import\s+[\s\S]*?from\s+['"][^'"]+['"]\s*;?\s*$/gm, '')
    .replace(/^\s*import\s+['"][^'"]+['"]\s*;?\s*$/gm, '');

  let compName = 'ClaudeReelApp';
  const namedFnMatch = transformed.match(/export\s+default\s+function\s+([A-Za-z0-9_]+)/);
  if (namedFnMatch) {
    compName = namedFnMatch[1];
    transformed = transformed.replace(/export\s+default\s+function\s+/, 'function ');
  } else if (/export\s+default\s+function\s*\(/.test(transformed)) {
    transformed = transformed.replace(/export\s+default\s+function\s*\(/, 'function ClaudeReelApp(');
  } else {
    const exportIdentMatch = transformed.match(/export\s+default\s+([A-Za-z0-9_]+)\s*;?/);
    if (exportIdentMatch) {
      compName = exportIdentMatch[1];
      transformed = transformed.replace(/export\s+default\s+[A-Za-z0-9_]+\s*;?/, '');
    }
  }

  const iconDefs = Array.from(lucideNames).map(name => `
    const ${name} = ({ size = 20, className = '', style = {} }) => (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className} style={style}>
        ${name.toLowerCase().includes('play') ? '<polygon points="6 3 20 12 6 21 6 3"/>' :
          name.toLowerCase().includes('pause') ? '<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>' :
          name.toLowerCase().includes('left') || name.toLowerCase().includes('prev') ? '<polyline points="15 18 9 12 15 6"/>' :
          name.toLowerCase().includes('right') || name.toLowerCase().includes('next') ? '<polyline points="9 18 15 12 9 6"/>' :
          name.toLowerCase().includes('max') ? '<polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/>' :
          name.toLowerCase().includes('rotate') || name.toLowerCase().includes('restart') ? '<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>' :
          '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>'}
      </svg>
    );
  `).join('\n');

  return `<!DOCTYPE html>
<html lang="gu">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <script src="https://cdn.tailwindcss.com"></script>
  <script crossorigin src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
  <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
  <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
  <link href="https://fonts.googleapis.com/css2?family=Anek+Gujarati:wght@400;600;700;800&family=Noto+Sans+Gujarati:wght@400;600;700;800&display=swap" rel="stylesheet">
  <style>
    html, body, #root { margin: 0; padding: 0; width: 100%; height: 100%; overflow: hidden; font-family: 'Anek Gujarati', 'Noto Sans Gujarati', sans-serif; }
  </style>
</head>
<body>
  <div id="root"></div>
  <script type="text/babel">
    const { useState, useEffect, useRef, useMemo, useCallback } = React;
    ${iconDefs}
    ${transformed}
    const rootEl = document.getElementById('root');
    if (ReactDOM.createRoot) {
      ReactDOM.createRoot(rootEl).render(<${compName} />);
    } else {
      ReactDOM.render(<${compName} />, rootEl);
    }
  </script>
</body>
</html>`;
}

function safeJsonArrayFromAi(rawText) {
  const cleaned = String(rawText || '').trim();
  const match = cleaned.match(/\[[\s\S]*\]/);
  if (!match) return null;
  try {
    const arr = JSON.parse(match[0]);
    if (!Array.isArray(arr) || !arr.length) return null;
    return arr.map((item, idx) => ({
      badge: String(item.badge || `સીન #${idx + 1}`).trim(),
      title: String(item.title || `સ્લાઇડ #${idx + 1}`).trim(),
      points: Array.isArray(item.points) ? item.points.map(p => String(p).trim()).filter(Boolean).slice(0, 4) : [],
      voiceScript: String(item.voiceScript || item.script || '').trim(),
      durationSec: Math.max(3, Math.min(25, Number(item.durationSec) || 7))
    }));
  } catch (_) {
    return null;
  }
}

export async function renderReelStudio(container, navigateTo) {
  ensureAnimationsCss();

  const activeProj = projectState.getActiveProject() || {};
  let aspectRatio = '9:16'; // '9:16' | '16:9'
  let themeKey = 'royal-navy';
  let animKey = 'zoomSlide';
  let currentTopic = activeProj.topic || 'TET 2 ઇતિહાસ: સિંધુ ખીણની સંસ્કૃતિ';
  let scenes = getDefaultScenes(currentTopic);
  let activeIdx = 0;
  let isPlaying = false;
  let playTimer = null;
  let customHtmlCode = '';
  let isHtmlMode = false;

  function stopPlayback() {
    isPlaying = false;
    if (playTimer) {
      clearTimeout(playTimer);
      playTimer = null;
    }
  }

  function scheduleNextScene() {
    if (playTimer) clearTimeout(playTimer);
    if (!isPlaying) return;
    const cur = scenes[activeIdx] || scenes[0];
    const ms = Math.max(2500, (cur?.durationSec || 6) * 1000);
    playTimer = setTimeout(() => {
      if (!isPlaying) return;
      if (activeIdx < scenes.length - 1) {
        activeIdx += 1;
        renderStage();
        scheduleNextScene();
      } else {
        isPlaying = false;
        renderStage();
      }
    }, ms);
  }

  function escapeHtml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  async function syncToStudio(targetView) {
    const fullScript = scenes.map((sc, i) => `[સ્લાઇડ #${i + 1}: ${sc.title}]\n${sc.voiceScript || sc.points.join('. ')}`).join('\n\n');
    const createdSlides = scenes.map((sc, i) => ({
      slideNumber: i + 1,
      pageNumber: i + 1,
      slideId: `reel_slide_${Date.now()}_${i + 1}`,
      title: sc.title,
      subtitle: sc.badge,
      bulletPoints: sc.points,
      scriptText: sc.voiceScript || sc.points.join('. '),
      bgColor: '#0f172a',
      textColor: '#ffffff'
    }));
    projectState.updateTool('slide', { slides: createdSlides });
    projectState.setScript({
      fullText: fullScript,
      rawText: fullScript,
      teleprompterText: fullScript,
      originalChatGptScript: fullScript,
      sections: createdSlides,
      source: `ReelStudio_${aspectRatio}`,
      isCompleted: true,
      importedAt: new Date().toISOString()
    });
    if (activeProj.id) {
      await saveScriptToDatabase(activeProj.id, {
        rawText: fullScript,
        fullText: fullScript,
        sections: createdSlides,
        source: `ReelStudio_${aspectRatio}`
      }, { notify: false, showToast: false }).catch(() => {});
    }
    try {
      await fetch('/api/quick-script', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: fullScript })
      });
    } catch (_) {}
    showNoticeToast(`✅ ${aspectRatio} ની બધી ${scenes.length} સ્લાઇડ્સ અને વોઇસ સ્ક્રિપ્ટ સેવ થઈ ગઈ!`, 'success');
    if (typeof navigateTo === 'function' && targetView) {
      stopPlayback();
      navigateTo(targetView);
    }
  }

  async function exportAnimatedWebm() {
    const btn = container.querySelector('#rs-btn-export-video');
    if (!btn) return;
    if (typeof MediaRecorder === 'undefined') {
      showNoticeToast('⚠️ આ બ્રાઉઝરમાં MediaRecorder ઉપલબ્ધ નથી.', 'warning');
      return;
    }
    stopPlayback();
    btn.disabled = true;
    btn.textContent = '⏳ વિડીયો રેન્ડર થઈ રહ્યો છે...';

    const w = aspectRatio === '9:16' ? 720 : 1280;
    const h = aspectRatio === '9:16' ? 1280 : 720;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    const theme = THEMES[themeKey] || THEMES['royal-navy'];

    const stream = canvas.captureStream(30);
    const mime = MediaRecorder.isTypeSupported('video/webm;codecs=vp9') ? 'video/webm;codecs=vp9' : 'video/webm';
    const recorder = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 2500000 });
    const chunks = [];
    recorder.ondataavailable = (e) => { if (e.data.size > 0) chunks.push(e.data); };

    const donePromise = new Promise((resolve) => {
      recorder.onstop = () => resolve(new Blob(chunks, { type: mime }));
    });
    recorder.start(200);

    function wrapText(text, x, y, maxWidth, lineHeight) {
      const words = String(text || '').split(/\s+/);
      let line = '';
      let curY = y;
      for (let i = 0; i < words.length; i++) {
        const test = line ? `${line} ${words[i]}` : words[i];
        if (ctx.measureText(test).width > maxWidth && line) {
          ctx.fillText(line, x, curY);
          line = words[i];
          curY += lineHeight;
        } else {
          line = test;
        }
      }
      if (line) ctx.fillText(line, x, curY);
      return curY + lineHeight;
    }

    for (let sIdx = 0; sIdx < scenes.length; sIdx++) {
      const sc = scenes[sIdx];
      const frames = Math.round((sc.durationSec || 5) * 15);
      for (let f = 0; f < frames; f++) {
        const t = Math.min(1, f / 12);
        const grad = ctx.createLinearGradient(0, 0, w, h);
        if (themeKey === 'clean-editorial') {
          grad.addColorStop(0, '#f8fafc');
          grad.addColorStop(1, '#dbeafe');
        } else if (themeKey === 'anganwadi-emerald') {
          grad.addColorStop(0, '#064e3b');
          grad.addColorStop(1, '#022c22');
        } else {
          grad.addColorStop(0, '#0b132b');
          grad.addColorStop(1, '#1e1b4b');
        }
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        ctx.save();
        ctx.globalAlpha = t;
        const yOffset = (1 - t) * 32;
        const pad = aspectRatio === '9:16' ? 54 : 90;

        ctx.fillStyle = theme.badgeBg;
        ctx.fillRect(pad, pad + yOffset, 240, 44);
        ctx.fillStyle = theme.badgeText;
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText(sc.badge || `સીન #${sIdx + 1}`, pad + 18, pad + 30 + yOffset);

        ctx.fillStyle = theme.titleColor;
        ctx.font = `bold ${aspectRatio === '9:16' ? 46 : 52}px sans-serif`;
        let nextY = wrapText(sc.title, pad, pad + 120 + yOffset, w - pad * 2, aspectRatio === '9:16' ? 60 : 66);

        nextY += 28;
        ctx.fillStyle = theme.textColor;
        ctx.font = `${aspectRatio === '9:16' ? 32 : 34}px sans-serif`;
        (sc.points || []).forEach((pt) => {
          nextY = wrapText(`• ${pt}`, pad, nextY, w - pad * 2, aspectRatio === '9:16' ? 46 : 48) + 14;
        });

        ctx.fillStyle = theme.accent;
        ctx.fillRect(pad, h - 42, ((w - pad * 2) * (sIdx + (f / frames))) / scenes.length, 10);
        ctx.restore();

        await new Promise(r => setTimeout(r, 66));
      }
    }

    recorder.stop();
    const blob = await donePromise;
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gyan_yatra_${aspectRatio.replace(':', 'x')}_${Date.now()}.webm`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 5000);

    btn.disabled = false;
    btn.textContent = '⬇️ Animated Video Download';
    showNoticeToast('🎉 Animated Video ડાઉનલોડ થઈ ગયો!', 'success');
  }

  function renderStage() {
    const stageWrap = container.querySelector('#rs-stage-wrap');
    const cropTargetBox = container.querySelector('#rs-crop-target');
    const scriptBox = container.querySelector('#rs-voice-script-box');
    const sceneList = container.querySelector('#rs-scene-chips');
    const playBtn = container.querySelector('#rs-btn-play');
    if (!stageWrap || !cropTargetBox) return;

    const theme = THEMES[themeKey] || THEMES['royal-navy'];
    const anim = ANIMATIONS[animKey] || ANIMATIONS.zoomSlide;
    const cur = scenes[activeIdx] || scenes[0];
    const isPortrait = aspectRatio === '9:16';

    cropTargetBox.style.maxWidth = isPortrait ? '360px' : '820px';
    cropTargetBox.style.aspectRatio = isPortrait ? '9 / 16' : '16 / 9';
    cropTargetBox.style.borderRadius = isPortrait ? '24px' : '16px';

    if (isHtmlMode && customHtmlCode.trim()) {
      if (playBtn) {
        playBtn.textContent = '🔄 HTML ફરી ચલાવો';
        playBtn.style.background = '#0ea5e9';
      }
      cropTargetBox.innerHTML = `
        <div style="
          width: 100%;
          height: 100%;
          border: 3px solid ${isPortrait ? '#ec4899' : '#38bdf8'};
          border-radius: ${isPortrait ? '24px' : '16px'};
          overflow: hidden;
          background: #000000;
          box-sizing: border-box;
          box-shadow: 0 20px 50px rgba(0,0,0,0.45);
        ">
          <iframe id="rs-html-iframe" sandbox="allow-scripts allow-same-origin" style="width: 100%; height: 100%; border: none; display: block; background: #ffffff;"></iframe>
        </div>
      `;
      const iframe = cropTargetBox.querySelector('#rs-html-iframe');
      if (iframe) {
        iframe.srcdoc = buildRunnableHtmlFromCode(customHtmlCode);
      }
      if (sceneList) {
        sceneList.innerHTML = `<span style="font-size:0.82rem; font-weight:800; color:#38bdf8;">💻 HTML Coding Reel મોડ ચાલુ છે (${aspectRatio})</span>`;
      }
      return;
    }

    if (playBtn) {
      playBtn.textContent = isPlaying ? '⏸️ રોકો (Pause)' : '▶️ એનિમેશન ચલાવો (Play)';
      playBtn.style.background = isPlaying ? '#ef4444' : '#10b981';
    }

    cropTargetBox.innerHTML = `
      <div style="
        width: 100%;
        height: 100%;
        background: ${theme.bg};
        border: 3px solid ${theme.border};
        border-radius: ${isPortrait ? '24px' : '16px'};
        padding: ${isPortrait ? '24px 20px' : '28px 36px'};
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        position: relative;
        overflow: hidden;
        box-shadow: 0 20px 50px rgba(0,0,0,0.45);
        font-family: 'Anek Gujarati', 'Noto Sans Gujarati', sans-serif;
      ">
        <!-- Ambient Animated Motion Orbs (Claude Artifact Depth) -->
        <div style="position: absolute; top: -60px; right: -50px; width: 200px; height: 200px; border-radius: 50%; background: ${theme.accent}; opacity: 0.14; filter: blur(28px); animation: rsFloatOrb 6s ease-in-out infinite; pointer-events: none;"></div>
        <div style="position: absolute; bottom: -50px; left: -40px; width: 170px; height: 170px; border-radius: 50%; background: ${theme.badgeBg}; opacity: 0.16; filter: blur(26px); animation: rsFloatOrb 7.5s ease-in-out infinite reverse; pointer-events: none;"></div>

        <!-- Top Progress Bars -->
        <div style="display: flex; gap: 5px; width: 100%; position: relative; z-index: 2;">
          ${scenes.map((_, idx) => `
            <div style="flex: 1; height: 5px; border-radius: 99px; background: rgba(255,255,255,0.22); overflow: hidden;">
              <div style="height: 100%; width: ${idx <= activeIdx ? '100%' : '0%'}; background: ${theme.accent}; transition: width 0.3s ease;"></div>
            </div>
          `).join('')}
        </div>

        <!-- Animated Main Scene Content -->
        <div key="${activeIdx}" style="animation: ${anim.kf} 0.6s cubic-bezier(0.22, 1, 0.36, 1) both; display: flex; flex-direction: column; gap: ${isPortrait ? '15px' : '13px'}; position: relative; z-index: 2;">
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px;">
            <span style="display: inline-block; background: ${theme.badgeBg}; color: ${theme.badgeText}; font-weight: 900; font-size: ${isPortrait ? '0.82rem' : '0.88rem'}; padding: 5px 14px; border-radius: 999px; letter-spacing: 0.3px; box-shadow: 0 4px 14px rgba(0,0,0,0.25);">
              ${escapeHtml(cur.badge)} • ${activeIdx + 1}/${scenes.length}
            </span>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="${theme.accent}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="opacity: 0.9;">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
            </svg>
          </div>

          <div>
            <div style="font-size: ${isPortrait ? '1.5rem' : '1.82rem'}; font-weight: 900; line-height: 1.3; color: ${theme.titleColor};">
              ${escapeHtml(cur.title)}
            </div>
            <div style="height: 3px; width: 72px; margin-top: 8px; border-radius: 99px; background: ${theme.accent}; transform-origin: left; animation: rsLineGrow 0.65s ease 0.15s both;"></div>
          </div>

          <div style="display: flex; flex-direction: column; gap: ${isPortrait ? '10px' : '9px'};">
            ${(cur.points || []).map((pt, pIdx) => `
              <div style="display: flex; align-items: flex-start; gap: 10px; background: ${theme.cardBg}; border: 1px solid rgba(255,255,255,0.12); border-left: 4px solid ${theme.accent}; border-radius: 12px; padding: ${isPortrait ? '11px 13px' : '10px 16px'}; font-size: ${isPortrait ? '0.96rem' : '1.05rem'}; font-weight: 700; color: ${theme.textColor}; line-height: 1.45; animation: rsPointIn 0.48s cubic-bezier(0.22, 1, 0.36, 1) ${0.14 * (pIdx + 1)}s both;">
                <span style="flex-shrink: 0; width: 22px; height: 22px; border-radius: 50%; background: ${theme.accent}; color: #0f172a; font-size: 0.75rem; font-weight: 900; display: inline-flex; align-items: center; justify-content: center; margin-top: 1px;">${pIdx + 1}</span>
                <span>${escapeHtml(pt)}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Footer -->
        <div style="display: flex; justify-content: space-between; align-items: center; font-size: 0.78rem; font-weight: 800; color: ${theme.accent}; border-top: 1px solid rgba(255,255,255,0.14); padding-top: 10px;">
          <span>${aspectRatio === '9:16' ? '📱 9:16 Reel' : '🖥️ 16:9 YouTube'}</span>
          <span>⏱️ ${cur.durationSec || 6}s • ${escapeHtml(currentTopic.slice(0, 22))}</span>
        </div>
      </div>
    `;

    if (scriptBox) {
      scriptBox.value = cur.voiceScript || '';
    }
    if (sceneList) {
      sceneList.innerHTML = scenes.map((sc, idx) => `
        <button type="button" class="rs-chip" data-idx="${idx}" style="padding: 6px 12px; border-radius: 8px; font-weight: 800; font-size: 0.8rem; cursor: pointer; border: 1.5px solid ${idx === activeIdx ? '#38bdf8' : '#334155'}; background: ${idx === activeIdx ? '#1e3a8a' : '#0f172a'}; color: #f8fafc;">
          #${idx + 1} ${escapeHtml(sc.badge)}
        </button>
      `).join('');
      sceneList.querySelectorAll('.rs-chip').forEach(btn => {
        btn.addEventListener('click', () => {
          stopPlayback();
          activeIdx = Number(btn.dataset.idx || 0);
          renderStage();
        });
      });
    }
  }

  container.innerHTML = `
    <div style="max-width: 1040px; margin: 0 auto; display: flex; flex-direction: column; gap: 16px;">
      <div style="background: linear-gradient(135deg, #312e81, #0f172a); color: #fff; border-radius: 16px; padding: 18px 20px; border: 1.5px solid #6366f1;">
        <div style="font-size: 1.25rem; font-weight: 900; margin-bottom: 4px;">🎬 9:16 Reel &amp; 16:9 Video Animated Studio (Unlimited)</div>
        <div style="font-size: 0.86rem; color: #c7d2fe;">કોઈ પણ વિષય નાખો (TET 2 History, આંગણવાડી બહેનો, યોજના કે સ્ટોરી) — Claude જેવી પ્રીમિયમ Animated સ્લાઇડ્સ અને વોઇસ સ્ક્રિપ્ટ તરત બની જશે.</div>
      </div>

      <!-- Mode Switcher: Separate 9:16 and 16:9 -->
      <div class="card" style="padding: 16px; display: flex; flex-direction: column; gap: 12px;">
        <div style="display: flex; flex-wrap: wrap; gap: 10px; align-items: center; justify-content: space-between;">
          <div style="display: flex; gap: 8px; flex-wrap: wrap;">
            <button id="rs-mode-916" type="button" class="btn" style="padding: 10px 18px; font-weight: 900; border-radius: 10px; border: 2px solid #ec4899; background: #ec4899; color: #fff; cursor: pointer;">📱 9:16 Reel / Shorts</button>
            <button id="rs-mode-169" type="button" class="btn" style="padding: 10px 18px; font-weight: 900; border-radius: 10px; border: 2px solid #38bdf8; background: transparent; color: #38bdf8; cursor: pointer;">🖥️ 16:9 YouTube Video</button>
          </div>
          <div style="display: flex; gap: 8px; flex-wrap: wrap;">
            <select id="rs-theme-select" style="padding: 9px 12px; border-radius: 8px; border: 1px solid #475569; background: #0f172a; color: #fff; font-weight: 700;">
              ${Object.entries(THEMES).map(([k, v]) => `<option value="${k}">${v.label}</option>`).join('')}
            </select>
            <select id="rs-anim-select" style="padding: 9px 12px; border-radius: 8px; border: 1px solid #475569; background: #0f172a; color: #fff; font-weight: 700;">
              ${Object.entries(ANIMATIONS).map(([k, v]) => `<option value="${k}">${v.label}</option>`).join('')}
            </select>
          </div>
        </div>

        <div style="display: flex; flex-wrap: wrap; gap: 8px;">
          <input id="rs-topic-input" type="text" value="${escapeHtml(currentTopic)}" placeholder="કોઈ પણ વિષય લખો (દા.ત. TET 2 History અથવા આંગણવાડી બહેનો ભરતી)..." style="flex: 1; min-width: 240px; padding: 11px 14px; border-radius: 10px; border: 1.5px solid #6366f1; background: #020617; color: #f8fafc; font-size: 0.96rem;" />
          <button id="rs-btn-ai-create" type="button" class="btn btn-primary" style="padding: 11px 18px; font-weight: 900; background: linear-gradient(135deg, #7c3aed, #2563eb); border: none;">✨ AI થી Animated Slides બનાવો</button>
          <button id="rs-btn-copy-claude-prompt" type="button" class="btn btn-outline" style="padding: 11px 16px; font-weight: 900; border: 1.5px solid #f59e0b; color: #fbbf24;">📋 Claude Master Prompt Copy કરો</button>
        </div>
        <div id="rs-status" style="font-size: 0.84rem; font-weight: 700; color: #34d399;"></div>
      </div>

      <!-- Scene Switcher & Player Controls -->
      <div class="card" style="padding: 16px; display: flex; flex-direction: column; gap: 12px; border: 1.5px solid #0ea5e9; background: rgba(14, 165, 233, 0.06);">
        <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px;">
          <div style="font-weight: 900; font-size: 0.98rem; color: #38bdf8;">💻 HTML કોડ નાખીને સીધી Reel ચલાવો (HTML Coding → Live Reel)</div>
          <div style="display: flex; gap: 8px; flex-wrap: wrap;">
            <label for="rs-html-file-input" class="btn btn-outline" style="padding: 7px 12px; font-weight: 800; border: 1.5px solid #a855f7; color: #c084fc; cursor: pointer; margin: 0;">📄 .HTML ફાઇલ</label>
            <input id="rs-html-file-input" type="file" accept=".html,.htm,text/html" style="display: none;" />
            <button id="rs-btn-run-html" type="button" class="btn btn-primary" style="padding: 7px 16px; font-weight: 900; background: #0284c7; border: none;">▶️ HTML થી Reel ચલાવો</button>
            <button id="rs-btn-html-fullscreen" type="button" class="btn btn-outline" style="padding: 7px 12px; font-weight: 800; border-color: #38bdf8; color: #38bdf8;">⛶ Fullscreen</button>
            <button id="rs-btn-back-ai-slides" type="button" class="btn btn-outline" style="padding: 7px 12px; font-weight: 800;">↩️ AI Slides</button>
          </div>
        </div>
        <textarea id="rs-html-code-ta" rows="4" placeholder="અહીં Claude નો React (.jsx) અથવા પૂરો HTML કોડ (<!DOCTYPE html>...</html>) પેસ્ટ કરો — તરત ઉપર 9:16 અથવા 16:9 Animated Reel ચાલુ થઈ જશે..." style="width: 100%; padding: 10px 12px; border-radius: 10px; border: 1px solid #334155; background: #020617; color: #e2e8f0; font-family: monospace; font-size: 0.85rem; box-sizing: border-box;"></textarea>
      </div>

      <!-- Scene Switcher & Player Controls -->
      <div class="card" style="padding: 16px; display: flex; flex-direction: column; gap: 14px;">
        <div style="display: flex; flex-wrap: wrap; gap: 8px; justify-content: space-between; align-items: center;">
          <div style="display: flex; gap: 8px; flex-wrap: wrap;">
            <button id="rs-btn-prev" type="button" class="btn btn-outline" style="padding: 8px 12px; font-weight: 800;">◀ પાછળ</button>
            <button id="rs-btn-play" type="button" class="btn btn-primary" style="padding: 8px 16px; font-weight: 900; background: #10b981; border: none;">▶️ એનિમેશન ચલાવો (Play)</button>
            <button id="rs-btn-next" type="button" class="btn btn-outline" style="padding: 8px 12px; font-weight: 800;">આગળ ▶</button>
          </div>
          <div style="display: flex; gap: 8px; flex-wrap: wrap;">
            <button id="rs-btn-export-video" type="button" class="btn btn-primary" style="padding: 8px 14px; font-weight: 800; background: #dc2626; border: none;">⬇️ Animated Video Download</button>
            <button id="rs-btn-go-voice" type="button" class="btn btn-primary" style="padding: 8px 14px; font-weight: 800; background: #7c3aed; border: none;">🎙️ Voice Studio માં જાઓ</button>
            <button id="rs-btn-go-editor" type="button" class="btn btn-primary" style="padding: 8px 14px; font-weight: 800; background: #2563eb; border: none;">🎥 Video Editor માં જાઓ</button>
          </div>
        </div>

        <div id="rs-scene-chips" style="display: flex; flex-wrap: wrap; gap: 6px;"></div>

        <!-- Side-by-Side Studio: Left = Sticky Reel/Video Stage | Right = Full Claude Script + Screen & Mic Recorder -->
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 16px; align-items: start;">
          <!-- Left: Reel / Video Stage (Sticky so 100% stays visible during recording) -->
          <div id="rs-stage-wrap" style="padding: 4px 0; position: sticky; top: 12px;">
            <div id="rs-crop-target" style="width: 100%; max-width: 360px; aspect-ratio: 9 / 16; margin: 0 auto; overflow: hidden; border-radius: 24px;"></div>
          </div>

          <!-- Right: Full Claude Script Beside Mic + Screen & Voice Recording + Saved Downloads -->
          <div style="display: flex; flex-direction: column; gap: 12px;">
            <div style="background: rgba(15, 23, 42, 0.95); border: 1.5px solid #10b981; border-radius: 12px; padding: 12px; display: flex; flex-direction: column; gap: 8px;">
              <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 6px;">
                <span style="font-size: 0.9rem; font-weight: 900; color: #34d399;">📜 પૂરી Claude Script (બોલવા માટે બાજુમાં રાખો)</span>
                <div style="display: flex; gap: 6px; flex-wrap: wrap;">
                  <button id="rs-btn-paste-full-script" type="button" class="btn btn-outline btn-xs" style="padding: 5px 10px; font-weight: 800; border-color: #38bdf8; color: #38bdf8;">📋 Paste Script</button>
                  <button id="rs-btn-save-full-script" type="button" class="btn btn-primary btn-xs" style="padding: 5px 10px; font-weight: 800; background: #059669; border: none;">💾 સેવ</button>
                </div>
              </div>
              <textarea id="rs-full-claude-script-ta" rows="11" placeholder="અહીં Claude એ આપેલી આખી બોલવાની ગુજરાતી સ્ક્રિપ્ટ પેસ્ટ કરો — બાજુમાં Reel ચાલતી રહેશે અને તમે અહીંથી વાંચીને માઇકમાં બોલી શકશો..." style="width: 100%; min-height: 280px; padding: 12px; border-radius: 10px; border: 1px solid #334155; background: #020617; color: #f8fafc; font-size: 1.04rem; line-height: 1.75; box-sizing: border-box; resize: vertical;"></textarea>
              <div style="display: flex; flex-direction: column; gap: 4px;">
                <label style="font-size: 0.78rem; font-weight: 700; color: #93c5fd;">🎬 હાલના સીનની લાઇન:</label>
                <textarea id="rs-voice-script-box" rows="2" style="width: 100%; padding: 8px 10px; border-radius: 8px; border: 1px solid #334155; background: #090d16; color: #cbd5e1; font-size: 0.88rem; line-height: 1.5; box-sizing: border-box;"></textarea>
              </div>
            </div>

            <!-- Screen + Mic Video Recorder (Records Screen + Voice, Saves & Downloads!) -->
            <div style="background: rgba(15, 23, 42, 0.95); border: 1.5px solid #ec4899; border-radius: 12px; padding: 12px; display: flex; flex-direction: column; gap: 8px;">
              <div style="font-weight: 900; font-size: 0.92rem; color: #f472b6;">🎥 Screen + અવાજ સાથે પૂરો વિડીયો રેકોર્ડ કરો (Save &amp; Download):</div>
              <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                <button id="rs-btn-record-screen-mic" type="button" class="btn btn-primary" style="padding: 9px 14px; font-weight: 900; background: linear-gradient(135deg, #ec4899, #dc2626); border: none;">⏺️ Screen + Mic Record શરૂ કરો</button>
                <button id="rs-btn-stop-screen-mic" type="button" class="btn btn-outline" disabled style="padding: 9px 14px; font-weight: 900; border-color: #94a3b8; color: #cbd5e1;">⏹️ Stop &amp; Save</button>
              </div>
              <div id="rs-screen-rec-status" style="font-size: 0.8rem; font-weight: 700; color: #fbcfe8;">💡 આ બટન દબાવીને આ Tab/Screen પસંદ કરો એટલે ઉપરની Reel + તમારો અવાજ બંને એકસાથે રેકોર્ડ થઈને નીચે સેવ થશે.</div>
              <div id="rs-saved-recordings-list" style="display: flex; flex-direction: column; gap: 8px;"></div>
            </div>

            <!-- Mic-Only Voice Recorder -->
            <div style="background: rgba(15, 23, 42, 0.9); border: 1.5px solid #8b5cf6; border-radius: 12px; padding: 12px; display: flex; flex-direction: column; gap: 8px;">
              <div style="display: flex; flex-wrap: wrap; gap: 8px; align-items: center; justify-content: space-between;">
                <div style="font-weight: 900; font-size: 0.88rem; color: #e9d5ff;">🎙️ ફક્ત અવાજ રેકોર્ડ (Mic Only):</div>
                <div style="display: flex; gap: 6px; flex-wrap: wrap;">
                  <button id="rs-btn-mic-start" type="button" class="btn btn-primary btn-xs" style="padding: 7px 12px; font-weight: 900; background: #ef4444; border: none;">🔴 Start Mic</button>
                  <button id="rs-btn-mic-stop" type="button" class="btn btn-outline btn-xs" disabled style="padding: 7px 12px; font-weight: 900; border-color: #94a3b8; color: #cbd5e1;">⏹️ Stop</button>
                </div>
              </div>
              <div id="rs-mic-status" style="font-size: 0.78rem; font-weight: 700; color: #a5b4fc;">💡 ફક્ત અવાજ રેકોર્ડ કરવા માટે Start Mic દબાવો.</div>
              <div id="rs-recorded-audio-wrap" style="display: none; align-items: center; flex-wrap: wrap; gap: 8px;">
                <audio id="rs-recorded-audio" controls style="flex: 1; min-width: 200px; height: 38px;"></audio>
                <a id="rs-btn-dl-audio" href="#" download="reel_voiceover.webm" class="btn btn-primary btn-xs" style="padding: 7px 12px; font-weight: 800; background: #059669; border: none; text-decoration: none;">⬇️ અવાજ Download</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  const btn916 = container.querySelector('#rs-mode-916');
  const btn169 = container.querySelector('#rs-mode-169');
  const statusEl = container.querySelector('#rs-status');

  function updateRatioButtons() {
    if (aspectRatio === '9:16') {
      btn916.style.background = '#ec4899';
      btn916.style.color = '#fff';
      btn169.style.background = 'transparent';
      btn169.style.color = '#38bdf8';
    } else {
      btn169.style.background = '#0284c7';
      btn169.style.color = '#fff';
      btn916.style.background = 'transparent';
      btn916.style.color = '#ec4899';
    }
    renderStage();
  }

  btn916.addEventListener('click', () => { aspectRatio = '9:16'; updateRatioButtons(); });
  btn169.addEventListener('click', () => { aspectRatio = '16:9'; updateRatioButtons(); });

  container.querySelector('#rs-theme-select').addEventListener('change', (e) => {
    themeKey = e.target.value;
    renderStage();
  });
  container.querySelector('#rs-anim-select').addEventListener('change', (e) => {
    animKey = e.target.value;
    renderStage();
  });

  container.querySelector('#rs-btn-prev').addEventListener('click', () => {
    stopPlayback();
    activeIdx = Math.max(0, activeIdx - 1);
    renderStage();
  });
  container.querySelector('#rs-btn-next').addEventListener('click', () => {
    stopPlayback();
    activeIdx = Math.min(scenes.length - 1, activeIdx + 1);
    renderStage();
  });
  container.querySelector('#rs-btn-play').addEventListener('click', () => {
    if (isHtmlMode) {
      renderStage();
      return;
    }
    if (isPlaying) {
      stopPlayback();
      renderStage();
    } else {
      if (activeIdx >= scenes.length - 1) activeIdx = 0;
      isPlaying = true;
      renderStage();
      scheduleNextScene();
    }
  });

  container.querySelector('#rs-voice-script-box').addEventListener('input', (e) => {
    if (scenes[activeIdx]) {
      scenes[activeIdx].voiceScript = e.target.value;
    }
  });

  container.querySelector('#rs-btn-ai-create').addEventListener('click', async () => {
    const topic = (container.querySelector('#rs-topic-input')?.value || '').trim();
    if (!topic) {
      statusEl.innerHTML = `<span style="color:#f87171;">પહેલા કોઈ વિષય લખો.</span>`;
      return;
    }
    currentTopic = topic;
    const picked = pickThemeAndAnimForTopic(topic);
    themeKey = picked.theme;
    animKey = picked.anim;
    const themeSel = container.querySelector('#rs-theme-select');
    const animSel = container.querySelector('#rs-anim-select');
    if (themeSel) themeSel.value = themeKey;
    if (animSel) animSel.value = animKey;

    const btn = container.querySelector('#rs-btn-ai-create');
    btn.disabled = true;
    btn.textContent = '⏳ AI સ્લાઇડ્સ બની રહી છે...';
    statusEl.innerHTML = `<span style="color:#c084fc;">✨ ${aspectRatio} માટે Claude-લેવલ Animated Slides અને વોઇસ સ્ક્રિપ્ટ બની રહી છે...</span>`;

    try {
      const prompt = `Return ONLY a valid JSON array of ${aspectRatio === '9:16' ? '6' : '7'} scenes in natural Gujarati for a ${aspectRatio} video on topic: "${topic}".
Each item must have exact keys:
- "badge": short Gujarati/emoji tag (e.g. "🔥 HOOK", "📌 મુદ્દો 1")
- "title": crisp bold Gujarati headline (max 8 words)
- "points": array of 2 or 3 crisp readable Gujarati bullet points (max 12 words each)
- "voiceScript": natural conversational Gujarati voiceover paragraph (2-3 sentences)
- "durationSec": number between 5 and 9
Return ONLY the JSON array without markdown fences or extra text.`;

      const res = await fetch('/api/chat/smart-answer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, userInput: topic, answerLanguage: 'gu' })
      });
      const data = await res.json();
      const parsed = safeJsonArrayFromAi(data?.answer);
      if (parsed && parsed.length) {
        scenes = parsed;
        activeIdx = 0;
        isPlaying = true;
        renderStage();
        scheduleNextScene();
        statusEl.innerHTML = `<span style="color:#34d399;">✅ ${scenes.length} Animated સ્લાઇડ્સ તૈયાર છે!</span>`;
        showNoticeToast(`✨ ${aspectRatio} માટે ${scenes.length} Animated Slides તૈયાર!`, 'success');
      } else {
        scenes = getDefaultScenes(topic);
        activeIdx = 0;
        renderStage();
        statusEl.innerHTML = `<span style="color:#fbbf24;">⚠️ AI JSON ન મળ્યો એટલે સ્માર્ટ ટેમ્પ્લેટ લોડ કર્યું છે — તમે નીચેથી બદલી શકો છો.</span>`;
      }
    } catch (_) {
      statusEl.innerHTML = `<span style="color:#f87171;">⚠️ સર્વર કનેક્શન નિષ્ફળ ગયું.</span>`;
    } finally {
      btn.disabled = false;
      btn.textContent = '✨ AI થી Animated Slides બનાવો';
    }
  });

  container.querySelector('#rs-btn-copy-claude-prompt').addEventListener('click', () => {
    const topicVal = (container.querySelector('#rs-topic-input')?.value || currentTopic || '').trim();
    const isReel = aspectRatio === '9:16';
    const ratioDesc = isReel
      ? '9:16 Vertical Reel / YouTube Short (1080x1920 Portrait, mobile-first safe zones)'
      : '16:9 Landscape YouTube Video (1920x1080 Widescreen, broadcast documentary layout)';
    const sceneCount = isReel ? '6-7 tight high-retention scenes (45-60 seconds total)' : '8-10 structured chapter scenes (60-120 seconds total)';
    const claudePrompt = `You are an Elite Deep Researcher, Viral Gujarati Scriptwriter, and Principal Broadcast Motion-Graphics Director (25+ years experience).

Your mission: Do DEEP, accurate research on the topic below FIRST, then deliver ALL THREE outputs cleanly:
(A) Verified Research Summary (in short bullet points so every fact/number is 100% accurate),
(B) Complete Self-Contained Single-File HTML5 Animated Video Presentation (<!DOCTYPE html>...) locked to ${aspectRatio}, AND
(C) Exact Scene-by-Scene Spoken Gujarati Voiceover Script ("શું બોલવાનું છે") + Bonus Viral Titles/Hashtags right below the code.

📌 TOPIC: "${topicVal}"
📐 SCREEN FORMAT: ${ratioDesc}
⏱️ STRUCTURE: ${sceneCount}

---

### STEP 1: DEEP RESEARCH & FACT-CHECK (Before writing a single line!)
- Think carefully and pull the 5-7 MOST important, verified, accurate facts, exact dates/numbers, myth-vs-reality insights, and practical takeaways specifically about "${topicVal}".
- Eliminate all fluff, vague textbook filler, and unverified rumors.
- Every statistic, name, date, rule, or step shown in the video MUST be clear and accurate.

### STEP 2: VIRAL HOOK & RETENTION ARCHITECTURE
- Scene 1 (0-4s): Scroll-stopping Hook (strong question / shocking verified fact / myth-bust / urgency) + eye-catching badge.
- Middle Scenes: Fast visual beat every 4-8 seconds — crisp headline, short punchy bullets, custom inline SVG artwork/diagram/chart/timeline that explains the fact visually (not just text walls!).
- Final Scene: Memorable big takeaway + natural CTA ("Save • Share • Subscribe / Comment your next topic").

### STEP 3: HTML5 ANIMATION & SCREEN-FIT LOCK (CRITICAL!)
- Single self-contained HTML5 file (<!DOCTYPE html>...), zero external image dependencies, crisp inline SVGs, Google Fonts 'Anek Gujarati' & 'Noto Sans Gujarati'.
- Lock the stage strictly to 100% viewport:
  html, body { margin:0; padding:0; width:100%; height:100%; overflow:hidden; }
- Use Flexbox (justify-content:space-between) + responsive clamp() typography so TOP, MIDDLE, and BOTTOM zones fit cleanly inside the ${aspectRatio} frame with ZERO cut-off and ZERO scrollbars.
- ${isReel ? '9:16 Safe Zones: keep key text away from top 12% and bottom 18% (Reels UI icons cover edges).' : '16:9 Broadcast Framing: crisp balanced 2-column visual + text grid with cinematic depth.'}
- TOPIC-DRIVEN BESPOKE ART DIRECTION: Invent a unique, high-contrast color palette (no generic purple-neon AI-slop), subtle ambient motion background, custom inline SVG illustrations/icons/infographics tailored specifically to "${topicVal}".
- Smooth cubic-bezier(0.22, 1, 0.36, 1) staggered entrance animations, animated progress bar at top, auto-advance timer matched to each scene duration, plus clean compact controls: Play/Pause, Prev, Next, Restart, Fullscreen.

### STEP 4: COMPLETE SPOKEN GUJARATI VOICEOVER SCRIPT (શું બોલવાનું છે)
- Right below the HTML code in chat, provide the word-for-word Gujarati Voiceover Script matched to every scene:
  • [Scene 1 | 0:00-0:05] (જોશભર્યો અવાજ / Hook): "..."
  • [Scene 2 | 0:05-0:13] (સ્પષ્ટ અને વિશ્વસનીય): "..."
  • ...through Final Scene.
- Pure, natural, conversational spoken Gujarati with short punchy sentences and [pause] cues where needed (no robotic translation, no English brackets inside spoken words) so I can record it directly in YT Studio!

### STEP 5: QUICK SEO & PUBLISHING PACK
- 3 High-CTR Titles (Gujarati + optional English keywords)
- Short engaging Reel/Video Description + 8 relevant Hashtags
- 1 Pinned Comment idea to boost engagement.`;
    copyToClipboard(claudePrompt, '📋 Deep Research + Animated Reel + Voice Script Prompt કોપી થઈ ગયો!');
  });

  // Live Mic Recorder directly below the Reel stage
  let micRecorder = null;
  let micStream = null;
  let micChunks = [];
  const btnMicStart = container.querySelector('#rs-btn-mic-start');
  const btnMicStop = container.querySelector('#rs-btn-mic-stop');
  const micStatus = container.querySelector('#rs-mic-status');
  const recWrap = container.querySelector('#rs-recorded-audio-wrap');
  const recAudio = container.querySelector('#rs-recorded-audio');
  const dlAudioBtn = container.querySelector('#rs-btn-dl-audio');

  btnMicStart.addEventListener('click', async () => {
    try {
      micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      micChunks = [];
      micRecorder = new MediaRecorder(micStream);
      micRecorder.ondataavailable = (e) => { if (e.data.size > 0) micChunks.push(e.data); };
      micRecorder.onstop = () => {
        const blob = new Blob(micChunks, { type: micRecorder.mimeType || 'audio/webm' });
        const url = URL.createObjectURL(blob);
        recAudio.src = url;
        dlAudioBtn.href = url;
        dlAudioBtn.download = `reel_voice_${Date.now()}.webm`;
        recWrap.style.display = 'flex';
        micStatus.innerHTML = `<span style="color:#34d399;">✅ અવાજ રેકોર્ડ થઈ ગયો! નીચે સાંભળીને Download કરી શકો છો.</span>`;
        if (micStream) {
          micStream.getTracks().forEach(t => t.stop());
          micStream = null;
        }
      };
      micRecorder.start(200);
      btnMicStart.disabled = true;
      btnMicStop.disabled = false;
      micStatus.innerHTML = `<span style="color:#f87171;">🔴 રેકોર્ડિંગ ચાલુ છે... ઉપરની Reel અને નીચેની સ્ક્રિપ્ટ જોઈને બોલો!</span>`;
      if (!isPlaying) {
        activeIdx = 0;
        isPlaying = true;
        renderStage();
        scheduleNextScene();
      }
    } catch (err) {
      micStatus.innerHTML = `<span style="color:#f87171;">⚠️ માઇક્રોફોન પરમિશન મળી નથી (${err.message}).</span>`;
    }
  });

  btnMicStop.addEventListener('click', () => {
    if (micRecorder && micRecorder.state !== 'inactive') {
      micRecorder.stop();
    }
    stopPlayback();
    renderStage();
    btnMicStart.disabled = false;
    btnMicStop.disabled = true;
  });

  container.querySelector('#rs-btn-run-html').addEventListener('click', () => {
    const code = (container.querySelector('#rs-html-code-ta')?.value || '').trim();
    if (!code) {
      showNoticeToast('⚠️ પહેલા HTML કોડ પેસ્ટ કરો.', 'warning');
      return;
    }
    stopPlayback();
    customHtmlCode = code;
    isHtmlMode = true;
    renderStage();
    showNoticeToast(`💻 HTML કોડમાંથી ${aspectRatio} Reel ચાલુ થઈ ગઈ!`, 'success');
  });

  container.querySelector('#rs-html-file-input').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const code = await file.text();
    const htmlTa = container.querySelector('#rs-html-code-ta');
    if (htmlTa) htmlTa.value = code;
    stopPlayback();
    customHtmlCode = code;
    isHtmlMode = true;
    renderStage();
    showNoticeToast(`📄 ${file.name} માંથી Reel લોડ થઈ ગઈ!`, 'success');
    e.target.value = '';
  });

  container.querySelector('#rs-btn-html-fullscreen').addEventListener('click', () => {
    const iframe = container.querySelector('#rs-html-iframe');
    if (iframe && iframe.requestFullscreen) {
      iframe.requestFullscreen().catch(() => {});
    } else {
      showNoticeToast('⚠️ પહેલા "▶️ HTML થી Reel ચલાવો" દબાવો.', 'info');
    }
  });

  container.querySelector('#rs-btn-back-ai-slides').addEventListener('click', () => {
    isHtmlMode = false;
    renderStage();
  });

  // Side-by-side Full Claude Script Paste & Save
  const fullClaudeScriptTa = container.querySelector('#rs-full-claude-script-ta');
  if (fullClaudeScriptTa && activeProj.script?.fullText) {
    fullClaudeScriptTa.value = activeProj.script.fullText;
  }

  container.querySelector('#rs-btn-paste-full-script')?.addEventListener('click', async () => {
    const txt = await readClipboardOrOpenPasteModal('Claude ની પૂરી સ્ક્રિપ્ટ અહીં પેસ્ટ કરો');
    if (txt && fullClaudeScriptTa) {
      fullClaudeScriptTa.value = txt;
      showNoticeToast('📋 પૂરી સ્ક્રિપ્ટ પેસ્ટ થઈ ગઈ!', 'success');
    }
  });

  container.querySelector('#rs-btn-save-full-script')?.addEventListener('click', async () => {
    const raw = (fullClaudeScriptTa?.value || '').trim();
    if (!raw) {
      showNoticeToast('⚠️ પહેલા સ્ક્રિપ્ટ પેસ્ટ કરો.', 'warning');
      return;
    }
    projectState.setScript({
      fullText: raw,
      rawText: raw,
      teleprompterText: raw,
      originalChatGptScript: raw,
      source: `ReelStudio_${aspectRatio}`,
      isCompleted: true,
      importedAt: new Date().toISOString()
    });
    if (activeProj.id) {
      await saveScriptToDatabase(activeProj.id, { rawText: raw, fullText: raw, source: `ReelStudio_${aspectRatio}` }, { notify: false, showToast: false }).catch(() => {});
    }
    showNoticeToast('💾 પૂરી સ્ક્રિપ્ટ સેવ થઈ ગઈ!', 'success');
  });

  // Screen + Mic Video Recorder (Crops ONLY the Reel Frame in Full HD 1080p + HQ Voice!)
  let screenRecorder = null;
  let screenStreams = [];
  let screenChunks = [];
  let cropTimerId = null;
  let savedCount = 0;
  const btnScreenStart = container.querySelector('#rs-btn-record-screen-mic');
  const btnScreenStop = container.querySelector('#rs-btn-stop-screen-mic');
  const screenStatus = container.querySelector('#rs-screen-rec-status');
  const savedList = container.querySelector('#rs-saved-recordings-list');

  btnScreenStart?.addEventListener('click', async () => {
    if (!navigator.mediaDevices?.getDisplayMedia) {
      showNoticeToast('⚠️ આ બ્રાઉઝરમાં Screen Recording સપોર્ટ નથી — Mic Only વાપરો અથવા Snipping Tool વાપરો.', 'warning');
      return;
    }
    try {
      let voiceStream = null;
      try {
        voiceStream = await navigator.mediaDevices.getUserMedia({
          audio: {
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true,
            sampleRate: 48000,
            channelCount: 1
          }
        });
      } catch (_) {}

      const displayStream = await navigator.mediaDevices.getDisplayMedia({
        video: { displaySurface: 'browser', frameRate: { ideal: 30, max: 60 } },
        audio: false,
        preferCurrentTab: true
      });

      const reelEl = container.querySelector('#rs-crop-target');
      if (reelEl) {
        reelEl.scrollIntoView({ block: 'center', behavior: 'instant' });
      }

      // Use native Chrome Region Capture on permanent #rs-crop-target (never destroyed by renderStage)
      let usedNativeCrop = false;
      const vTrack = displayStream.getVideoTracks()[0];
      const surface = vTrack?.getSettings?.().displaySurface;
      if (surface && surface !== 'browser') {
        showNoticeToast('⚠️ ફક્ત આ "Chrome Tab" (This Tab) જ પસંદ કરો — Entire Screen નહીં!', 'warning');
      }
      if (reelEl && typeof window.CropTarget !== 'undefined' && typeof window.CropTarget.fromElement === 'function' && vTrack && typeof vTrack.cropTo === 'function') {
        try {
          const cropTarget = await window.CropTarget.fromElement(reelEl);
          await vTrack.cropTo(cropTarget);
          usedNativeCrop = true;
        } catch (_) {}
      }

      const outW = aspectRatio === '9:16' ? 1080 : 1920;
      const outH = aspectRatio === '9:16' ? 1920 : 1080;
      let finalVideoTracks = [];
      let extraStream = null;

      if (usedNativeCrop && vTrack) {
        finalVideoTracks = [vTrack];
      } else {
        const capVideo = document.createElement('video');
        capVideo.muted = true;
        capVideo.playsInline = true;
        capVideo.srcObject = displayStream;
        await capVideo.play();

        const cropCanvas = document.createElement('canvas');
        cropCanvas.width = outW;
        cropCanvas.height = outH;
        const cropCtx = cropCanvas.getContext('2d', { alpha: false });
        cropCtx.imageSmoothingEnabled = true;
        cropCtx.imageSmoothingQuality = 'high';

        const drawCroppedFrame = () => {
          const target = container.querySelector('#rs-crop-target');
          if (target && capVideo.readyState >= 2 && capVideo.videoWidth > 0 && capVideo.videoHeight > 0 && window.innerWidth > 0 && window.innerHeight > 0) {
            const rect = target.getBoundingClientRect();
            const scaleX = capVideo.videoWidth / window.innerWidth;
            const scaleY = capVideo.videoHeight / window.innerHeight;
            const borderPx = 4;
            const sx = Math.max(0, Math.round((rect.left + borderPx) * scaleX));
            const sy = Math.max(0, Math.round((rect.top + borderPx) * scaleY));
            const sw = Math.max(2, Math.min(capVideo.videoWidth - sx, Math.round((rect.width - borderPx * 2) * scaleX)));
            const sh = Math.max(2, Math.min(capVideo.videoHeight - sy, Math.round((rect.height - borderPx * 2) * scaleY)));
            if (sw > 10 && sh > 10) {
              cropCtx.drawImage(capVideo, sx, sy, sw, sh, 0, 0, outW, outH);
            }
          }
        };
        drawCroppedFrame();
        cropTimerId = setInterval(drawCroppedFrame, 33);
        extraStream = cropCanvas.captureStream(30);
        finalVideoTracks = [...extraStream.getVideoTracks()];
      }

      const tracks = [...finalVideoTracks];
      if (voiceStream) tracks.push(...voiceStream.getAudioTracks());

      const combined = new MediaStream(tracks);
      screenStreams = [displayStream, ...(extraStream ? [extraStream] : []), ...(voiceStream ? [voiceStream] : [])];
      screenChunks = [];
      const mime = MediaRecorder.isTypeSupported('video/webm;codecs=vp8,opus')
        ? 'video/webm;codecs=vp8,opus'
        : (MediaRecorder.isTypeSupported('video/webm;codecs=vp9,opus') ? 'video/webm;codecs=vp9,opus' : 'video/webm');
      screenRecorder = new MediaRecorder(combined, {
        mimeType: mime,
        videoBitsPerSecond: 6000000,
        audioBitsPerSecond: 192000
      });

      screenRecorder.ondataavailable = (e) => { if (e.data.size > 0) screenChunks.push(e.data); };
      screenRecorder.onstop = () => {
        if (cropTimerId) {
          clearInterval(cropTimerId);
          cropTimerId = null;
        }
        const blob = new Blob(screenChunks, { type: mime });
        const url = URL.createObjectURL(blob);
        savedCount += 1;
        const filename = `reel_HD_${aspectRatio.replace(':', 'x')}_${savedCount}.webm`;
        const item = document.createElement('div');
        item.style.cssText = 'background:#020617; border:1px solid #10b981; border-radius:10px; padding:10px; display:flex; flex-direction:column; gap:8px;';
        item.innerHTML = `
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
            <strong style="font-size:0.82rem; color:#34d399;">✅ HD Reel + Voice #${savedCount} (${outW}×${outH})</strong>
            <a href="${url}" download="${filename}" class="btn btn-primary btn-xs" style="padding:6px 12px; font-weight:800; background:#059669; border:none; text-decoration:none;">⬇️ Download HD Video</a>
          </div>
          <video src="${url}" controls style="width:100%; max-height:240px; border-radius:8px; background:#000;"></video>
        `;
        savedList?.prepend(item);
        screenStatus.innerHTML = `<span style="color:#34d399;">✅ ફક્ત Reel + અવાજ (${outW}×${outH} HD) સેવ થઈ ગયો!</span>`;
        screenStreams.forEach(s => s.getTracks().forEach(t => t.stop()));
        screenStreams = [];
        btnScreenStart.disabled = false;
        btnScreenStop.disabled = true;
      };

      displayStream.getVideoTracks()[0].onended = () => {
        if (screenRecorder && screenRecorder.state !== 'inactive') screenRecorder.stop();
      };

      screenRecorder.start(250);
      btnScreenStart.disabled = true;
      btnScreenStop.disabled = false;
      screenStatus.innerHTML = `<span style="color:#f87171;">🔴 HD રેકોર્ડિંગ ચાલુ છે (${aspectRatio}${usedNativeCrop ? ' • GPU Crop' : ''})! બાજુની સ્ક્રિપ્ટ જોઈને બોલો...</span>`;
      if (!isHtmlMode && !isPlaying) {
        activeIdx = 0;
        isPlaying = true;
        renderStage();
        scheduleNextScene();
      }
    } catch (err) {
      if (cropTimerId) {
        clearInterval(cropTimerId);
        cropTimerId = null;
      }
      screenStatus.innerHTML = `<span style="color:#f87171;">⚠️ Screen Record શરૂ થયું નહીં (${err.message}).</span>`;
    }
  });

  btnScreenStop?.addEventListener('click', () => {
    if (screenRecorder && screenRecorder.state !== 'inactive') {
      screenRecorder.stop();
    }
    stopPlayback();
    renderStage();
  });

  container.querySelector('#rs-btn-export-video').addEventListener('click', exportAnimatedWebm);
  container.querySelector('#rs-btn-go-voice').addEventListener('click', () => syncToStudio('myvoice'));
  container.querySelector('#rs-btn-go-editor').addEventListener('click', () => syncToStudio('videoeditor'));

  renderStage();
}
