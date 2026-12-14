import { copyToClipboard } from '../utils/clipboard.js?v=90.0';
import { projectState } from '../utils/projectState.js?v=101.7';

function wrapTextLines(ctx, text, maxWidth) {
  const words = String(text || '').trim().split(/\s+/).filter(Boolean);
  const lines = [];
  let line = '';
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function renderStudioSlideBase64(slide, index, total, topic, dossier = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = 1920;
  canvas.height = 1080;
  const ctx = canvas.getContext('2d');

  // 100% Pure White Studio Background
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, 1920, 1080);

  const accents = ['#DC2626', '#2563EB', '#059669', '#D97706', '#7C3AED'];
  const accent = accents[index % accents.length];

  // Top & Bottom clean broadcast bars
  ctx.fillStyle = accent;
  ctx.fillRect(0, 0, 1920, 14);
  ctx.fillStyle = '#F1F5F9';
  ctx.fillRect(0, 1012, 1920, 68);

  // Subtle grid dots on background for clean editorial look
  ctx.fillStyle = '#E2E8F0';
  for (let gx = 80; gx < 1860; gx += 60) {
    for (let gy = 270; gy < 980; gy += 60) {
      ctx.fillRect(gx, gy, 3, 3);
    }
  }

  // Prominent Heading Box (Clean Studio Style)
  ctx.fillStyle = '#F8FAFC';
  ctx.strokeStyle = accent;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(72, 48, 1776, 176, 20);
  ctx.fill();
  ctx.stroke();

  // Slide Badge Pill
  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.roundRect(102, 74, 190, 46, 23);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 24px "Noto Sans Gujarati", "Segoe UI", sans-serif';
  ctx.fillText(`સ્લાઇડ ${index + 1} / ${total}`, 124, 106);

  // Category / Domain Pill
  const domainLabel = String(dossier.domainLabel || 'સત્તાવાર માહિતી').slice(0, 38);
  ctx.fillStyle = '#E2E8F0';
  ctx.beginPath();
  ctx.roundRect(1400, 74, 416, 46, 23);
  ctx.fill();
  ctx.fillStyle = '#1E293B';
  ctx.font = 'bold 22px "Noto Sans Gujarati", "Segoe UI", sans-serif';
  ctx.fillText(domainLabel, 1422, 105);

  // Main Slide Title
  ctx.fillStyle = '#0F172A';
  ctx.font = 'bold 46px "Noto Sans Gujarati", "Segoe UI", sans-serif';
  ctx.fillText(String(slide.title || topic || 'મુખ્ય માહિતી').slice(0, 56), 316, 114);

  // Subtitle
  ctx.fillStyle = '#475569';
  ctx.font = '600 28px "Noto Sans Gujarati", "Segoe UI", sans-serif';
  ctx.fillText(String(slide.subtitle || dossier.department || '').slice(0, 82), 104, 190);

  // Left Column: Numbered Bullet Cards
  const bullets = Array.isArray(slide.bulletPoints) && slide.bulletPoints.length
    ? slide.bulletPoints
    : [slide.scriptText || topic || ''];

  let y = 264;
  bullets.slice(0, 4).forEach((pt, bIdx) => {
    const lines = wrapTextLines(ctx, pt, 1020).slice(0, 2);
    const boxH = Math.max(106, lines.length * 44 + 44);

    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(72, y, 1170, boxH, 16);
    ctx.fill();
    ctx.stroke();

    // Left accent stripe on card
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.roundRect(72, y, 12, boxH, [16, 0, 0, 16]);
    ctx.fill();

    // Number circle
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.arc(124, y + boxH / 2, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 24px "Segoe UI", sans-serif';
    ctx.fillText(String(bIdx + 1), 117, y + boxH / 2 + 8);

    // Bullet text
    ctx.fillStyle = '#0F172A';
    ctx.font = '600 32px "Noto Sans Gujarati", "Segoe UI", sans-serif';
    lines.forEach((ln, lIdx) => {
      ctx.fillText(ln, 166, y + 48 + lIdx * 44);
    });

    y += boxH + 22;
  });

  // Right Column: Official Summary / Key Fact Box
  ctx.fillStyle = '#F8FAFC';
  ctx.strokeStyle = accent;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(1278, 264, 570, 706, 20);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.roundRect(1278, 264, 570, 68, [20, 20, 0, 0]);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 28px "Noto Sans Gujarati", "Segoe UI", sans-serif';
  ctx.fillText('📌 મહત્વની નોંધ & વિગત', 1312, 308);

  const infoItems = [
    { lbl: 'વિષય:', val: String(topic || slide.title || '').slice(0, 48) },
    { lbl: 'વિભાગ / સ્ત્રોત:', val: String(dossier.department || 'સત્તાવાર પરિપત્ર અને નિયમો').slice(0, 52) },
    { lbl: 'સંદર્ભ / અપડેટ:', val: String(dossier.notificationRef || dossier.releaseDate || 'તાજી ૨૦૨૬ અપડેટ').slice(0, 52) },
    { lbl: 'ઓફિશિયલ પોર્ટલ:', val: String(dossier.officialPortal || 'https://gujarat.gov.in').slice(0, 48) }
  ];

  let ry = 382;
  infoItems.forEach((inf) => {
    ctx.fillStyle = accent;
    ctx.font = 'bold 22px "Noto Sans Gujarati", "Segoe UI", sans-serif';
    ctx.fillText(inf.lbl, 1312, ry);
    ry += 34;

    ctx.fillStyle = '#1E293B';
    ctx.font = '600 25px "Noto Sans Gujarati", "Segoe UI", sans-serif';
    const vLines = wrapTextLines(ctx, inf.val, 500).slice(0, 2);
    vLines.forEach((vl) => {
      ctx.fillText(vl, 1312, ry);
      ry += 34;
    });
    ry += 24;
  });

  // Footer
  ctx.fillStyle = '#334155';
  ctx.font = 'bold 23px "Noto Sans Gujarati", "Segoe UI", sans-serif';
  ctx.fillText('Gyan Yatra Studio • વિશ્વસનીય ગુજરાતી માહિતી', 72, 1054);
  ctx.fillStyle = accent;
  ctx.fillText(`www.gyanyatra.studio  |  Slide ${index + 1}`, 1440, 1054);

  return canvas.toDataURL('image/jpeg', 0.92);
}

function normalizePhoneForWa(raw) {
  const digits = String(raw || '').replace(/\D/g, '');
  if (!digits) return '';
  if (digits.length === 10) return '91' + digits;
  return digits;
}

export async function renderAutoPipeline(container) {
  const active = projectState.getActiveProject();
  const savedPhone = localStorage.getItem('gy_whatsapp_number') || '';
  const initialTopic = active?.topic || active?.name || '';

  let state = {
    slides: [],
    slideImages: [],
    pureSpeech: '',
    topic: initialTopic,
    mediaRecorder: null,
    audioChunks: [],
    recTimer: null,
    recSeconds: 0,
    isRecording: false
  };

  container.innerHTML = `
    <div style="max-width: 960px; margin: 0 auto; display: flex; flex-direction: column; gap: 20px;">
      <div style="background: linear-gradient(135deg, #0f172a, #1e3a8a); color: #fff; border-radius: 16px; padding: 22px 24px; box-shadow: 0 10px 25px rgba(15,23,42,0.18);">
        <div style="font-size: 22px; font-weight: 800; margin-bottom: 6px;">⚡ ૧-ક્લિક ઓટો વિડિયો પાઇપલાઇન (Topic → Perfect Slides → WhatsApp Speech → Video)</div>
        <div style="font-size: 14px; color: #cbd5e1;">તમારા બધા ટૂલ્સ (Research + 16:9 Studio Slides + Slidewise Script + Video Editor) એક સાથે જોડાયેલા છે. ટોપિક નાખો → <b>ફક્ત Speech</b> WhatsApp માં આવશે → Speech બોલો એટલે સીધો Full HD Video તૈયાર!</div>
      </div>

      <!-- STEP 1 -->
      <div style="background: var(--card-bg, #ffffff); border: 1px solid var(--border-color, #e2e8f0); border-radius: 14px; padding: 20px;">
        <div style="font-size: 16px; font-weight: 800; margin-bottom: 12px; color: #1e293b;">૧. ટોપિક નાખો (અથવા ચાલુ પ્રોજેક્ટની સ્લાઇડ્સ વાપરો) અને WhatsApp નંબર</div>
        <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 12px; margin-bottom: 14px;">
          <div>
            <label style="display:block; font-size:12px; font-weight:700; color:#64748b; margin-bottom:6px;">વિષય / ટોપિક (Topic)</label>
            <input id="ap-topic" type="text" value="${initialTopic.replace(/"/g, '&quot;')}" placeholder="દા.ત. આંગણવાડી ભરતી ૨૦૨૬ અથવા ખેડૂત સહાય યોજના" style="width:100%; padding:12px 14px; border-radius:10px; border:1.5px solid #cbd5e1; font-size:15px;" />
          </div>
          <div>
            <label style="display:block; font-size:12px; font-weight:700; color:#64748b; margin-bottom:6px;">તમારો WhatsApp નંબર</label>
            <input id="ap-phone" type="tel" value="${savedPhone.replace(/"/g, '&quot;')}" placeholder="દા.ત. 9876543210" style="width:100%; padding:12px 14px; border-radius:10px; border:1.5px solid #cbd5e1; font-size:15px;" />
          </div>
        </div>
        <button id="ap-prepare-btn" style="width:100%; padding:14px 20px; border:none; border-radius:10px; background:linear-gradient(135deg,#2563eb,#1d4ed8); color:#fff; font-size:16px; font-weight:800; cursor:pointer;">
          ⚡ બધું ઓટો તૈયાર કરો &amp; WhatsApp માં Speech મોકલો
        </button>
        <div id="ap-prepare-status" style="margin-top:10px; font-size:13px; color:#475569;"></div>
      </div>

      <!-- STEP 2: SPEECH & WHATSAPP -->
      <div id="ap-step2" style="display:none; background: var(--card-bg, #ffffff); border: 1px solid #86efac; border-radius: 14px; padding: 20px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:12px;">
          <div style="font-size: 16px; font-weight: 800; color: #166534;">૨. ફક્ત Speech (WhatsApp માટે તૈયાર)</div>
          <div style="display:flex; gap:8px;">
            <button id="ap-copy-speech-btn" style="padding:9px 14px; border-radius:8px; border:1px solid #cbd5e1; background:#f8fafc; font-weight:700; cursor:pointer;">📋 Speech કૉપી કરો</button>
            <a id="ap-wa-link" href="#" target="_blank" style="text-decoration:none; padding:9px 16px; border-radius:8px; background:#16a34a; color:#fff; font-weight:800;">📲 WhatsApp માં મોકલો</a>
          </div>
        </div>
        <textarea id="ap-speech-box" rows="7" style="width:100%; padding:14px; border-radius:10px; border:1.5px solid #cbd5e1; font-size:15px; line-height:1.65; background:#f8fafc; color:#0f172a;"></textarea>
        <div id="ap-slides-strip" style="display:flex; gap:10px; overflow-x:auto; margin-top:12px; padding-bottom:4px;"></div>
      </div>

      <!-- STEP 3: SPEAK OR UPLOAD -> AUTO VIDEO -->
      <div id="ap-step3" style="display:none; background: var(--card-bg, #ffffff); border: 1px solid #c4b5fd; border-radius: 14px; padding: 20px;">
        <div style="font-size: 16px; font-weight: 800; color: #5b21b6; margin-bottom: 12px;">૩. Speech બોલો (અથવા WhatsApp Voice મૂકો) → તરત Video બની જશે!</div>
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:14px;">
          <div style="border:2px dashed #c4b5fd; border-radius:12px; padding:18px; text-align:center; background:#faf5ff;">
            <button id="ap-rec-btn" style="width:100%; padding:14px 18px; border:none; border-radius:10px; background:#dc2626; color:#fff; font-size:15px; font-weight:800; cursor:pointer;">
              🎙️ Speech બોલવાનું શરૂ કરો
            </button>
            <div id="ap-rec-timer" style="margin-top:10px; font-size:14px; font-weight:700; color:#6b21a8;">તૈયાર છે (00:00)</div>
          </div>
          <div style="border:2px dashed #93c5fd; border-radius:12px; padding:18px; text-align:center; background:#eff6ff;">
            <label for="ap-audio-file" style="display:block; padding:14px 18px; border-radius:10px; background:#2563eb; color:#fff; font-size:15px; font-weight:800; cursor:pointer;">
              📎 WhatsApp Voice / Audio ફાઇલ પસંદ કરો
            </label>
            <input id="ap-audio-file" type="file" accept="audio/*,.ogg,.opus,.m4a,.mp3,.wav,.webm" style="display:none;" />
            <div style="margin-top:10px; font-size:12px; color:#1e40af;">ફાઇલ પસંદ કરતાં જ વિડિયો ઓટો બનશે</div>
          </div>
        </div>
        <div id="ap-video-status" style="margin-top:12px; font-size:14px; font-weight:700; color:#475569;"></div>
      </div>

      <!-- STEP 4: FINAL VIDEO -->
      <div id="ap-step4" style="display:none; background: var(--card-bg, #ffffff); border: 1px solid #38bdf8; border-radius: 14px; padding: 20px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:12px;">
          <div style="font-size: 16px; font-weight: 800; color: #0369a1;">🎉 તમારો વિડિયો તૈયાર છે!</div>
          <a id="ap-download-video" href="#" download style="text-decoration:none; padding:10px 18px; border-radius:8px; background:#0284c7; color:#fff; font-weight:800;">⬇️ MP4 Video ડાઉનલોડ કરો</a>
        </div>
        <video id="ap-video-player" controls style="width:100%; border-radius:12px; background:#000; max-height:460px;"></video>
      </div>
    </div>
  `;

  const topicEl = container.querySelector('#ap-topic');
  const phoneEl = container.querySelector('#ap-phone');
  const prepBtn = container.querySelector('#ap-prepare-btn');
  const prepStatus = container.querySelector('#ap-prepare-status');
  const step2El = container.querySelector('#ap-step2');
  const step3El = container.querySelector('#ap-step3');
  const step4El = container.querySelector('#ap-step4');
  const speechBox = container.querySelector('#ap-speech-box');
  const waLinkEl = container.querySelector('#ap-wa-link');
  const copySpeechBtn = container.querySelector('#ap-copy-speech-btn');
  const slidesStrip = container.querySelector('#ap-slides-strip');
  const recBtn = container.querySelector('#ap-rec-btn');
  const recTimerEl = container.querySelector('#ap-rec-timer');
  const audioFileEl = container.querySelector('#ap-audio-file');
  const videoStatusEl = container.querySelector('#ap-video-status');
  const videoPlayer = container.querySelector('#ap-video-player');
  const downloadVideoEl = container.querySelector('#ap-download-video');

  function updateWaHref() {
    const waPhone = normalizePhoneForWa(phoneEl.value);
    const text = encodeURIComponent(speechBox.value.trim());
    waLinkEl.href = waPhone
      ? `https://wa.me/${waPhone}?text=${text}`
      : `https://wa.me/?text=${text}`;
  }

  speechBox.addEventListener('input', updateWaHref);
  copySpeechBtn.addEventListener('click', () => {
    copyToClipboard(speechBox.value, 'Speech કૉપી થઈ ગઈ! ✓');
  });

  prepBtn.addEventListener('click', async () => {
    const topic = topicEl.value.trim();
    if (!topic) {
      prepStatus.innerHTML = `<span style="color:#dc2626;">મહેરબાની કરીને પહેલા ટોપિક લખો.</span>`;
      return;
    }
    const rawPhone = phoneEl.value.trim();
    if (rawPhone) localStorage.setItem('gy_whatsapp_number', rawPhone);

    prepBtn.disabled = true;
    prepStatus.innerHTML = '⏳ રિસર્ચ, ૧૬:૯ સ્ટુડિયો સ્લાઇડ્સ અને Speech તૈયાર થઈ રહ્યા છે...';

    try {
      const curProj = projectState.getActiveProject();
      const existingSlides = (curProj && Array.isArray(curProj.extractedSlides) && curProj.extractedSlides.length && curProj.topic === topic)
        ? curProj.extractedSlides
        : null;

      let slides = [];
      let dossier = {};

      if (existingSlides) {
        slides = existingSlides;
      } else {
        const resp = await fetch('/api/research/topic-web-research', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ topic, slideCount: 5 })
        });
        const data = await resp.json();
        if (!data.success || !Array.isArray(data.slides) || !data.slides.length) {
          throw new Error(data.error || 'સ્લાઇડ્સ તૈયાર થઈ શકી નથી.');
        }
        slides = data.slides;
        dossier = data.researchDossier || {};
      }

      // Generate natural slide-wise Gujarati speech via scripts/generate-slidewise if available
      let pureSpeech = '';
      try {
        const scResp = await fetch('/api/scripts/generate-slidewise', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            projectId: curProj?.id,
            slides,
            topic,
            durationMinutes: 4,
            speakingTone: 'news_conversational',
            autoSave: Boolean(curProj?.id)
          })
        });
        const scData = await scResp.json();
        if (scData.success && scData.script?.sections?.length) {
          pureSpeech = scData.script.sections
            .map((sec) => String(sec.content || sec.scriptText || '').trim())
            .filter(Boolean)
            .join('\n\n');
        }
      } catch (_) {}

      if (!pureSpeech) {
        pureSpeech = slides
          .map((sl) => String(sl.scriptText || sl.content || sl.title || '').trim())
          .filter(Boolean)
          .join('\n\n');
      }

      state.topic = topic;
      state.slides = slides;
      state.slideImages = slides.map((sl, idx) => {
        const existingImg = sl.imageBase64 || sl.dataUrl || sl.imageUrl;
        const img = (existingImg && existingImg.startsWith('data:image'))
          ? existingImg
          : renderStudioSlideBase64(sl, idx, slides.length, topic, dossier);
        return {
          imageBase64: img,
          weight: Math.max(5, String(sl.scriptText || sl.content || '').split(/\s+/).length)
        };
      });

      state.pureSpeech = pureSpeech;
      speechBox.value = pureSpeech;
      updateWaHref();

      slidesStrip.innerHTML = state.slideImages
        .map((s, idx) => `<img src="${s.imageBase64}" alt="Slide ${idx + 1}" style="height:92px; border-radius:8px; border:1px solid #cbd5e1; flex-shrink:0;" />`)
        .join('');

      step2El.style.display = 'block';
      step3El.style.display = 'block';
      prepStatus.innerHTML = `<span style="color:#16a34a; font-weight:700;">✓ ${slides.length} પરફેક્ટ ૧૬:૯ સ્લાઇડ્સ અને Speech તૈયાર! WhatsApp ખૂલી રહ્યું છે...</span>`;

      try {
        await navigator.clipboard.writeText(pureSpeech);
      } catch (_) {}
      window.open(waLinkEl.href, '_blank');
    } catch (err) {
      prepStatus.innerHTML = `<span style="color:#dc2626;">ભૂલ: ${err.message}</span>`;
    } finally {
      prepBtn.disabled = false;
    }
  });

  async function buildAutoVideoFromBlob(blob, ext) {
    if (!state.slideImages.length) {
      videoStatusEl.innerHTML = `<span style="color:#dc2626;">પહેલા સ્ટેપ ૧ માં ટોપિક તૈયાર કરો.</span>`;
      return;
    }
    videoStatusEl.innerHTML = '🎬 તમારો અવાજ અને સ્લાઇડ્સ જોડીને Full HD વિડિયો બની રહ્યો છે... (થોડી સેકન્ડ રાહ જુઓ)';
    step4El.style.display = 'none';

    try {
      const audioBase64 = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(blob);
      });

      const resp = await fetch('/api/voice/auto-pipeline-video', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: state.topic,
          slides: state.slideImages,
          audioBase64,
          audioExt: ext
        })
      });
      const data = await resp.json();
      if (!data.success || !data.videoUrl) {
        throw new Error(data.error || 'વિડિયો બની શક્યો નથી.');
      }

      videoStatusEl.innerHTML = `<span style="color:#16a34a;">✓ વિડિયો તૈયાર! (${data.durationSeconds} સેકન્ડ • ${data.slideCount} સ્લાઇડ્સ)</span>`;
      videoPlayer.src = data.videoUrl;
      downloadVideoEl.href = data.videoUrl;
      downloadVideoEl.download = data.filename || 'gyan_yatra_video.mp4';
      step4El.style.display = 'block';
      step4El.scrollIntoView({ behavior: 'smooth' });
    } catch (err) {
      videoStatusEl.innerHTML = `<span style="color:#dc2626;">ભૂલ: ${err.message}</span>`;
    }
  }

  recBtn.addEventListener('click', async () => {
    if (!state.isRecording) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        state.audioChunks = [];
        const mr = new MediaRecorder(stream);
        state.mediaRecorder = mr;
        mr.ondataavailable = (e) => {
          if (e.data && e.data.size > 0) state.audioChunks.push(e.data);
        };
        mr.onstop = async () => {
          stream.getTracks().forEach((t) => t.stop());
          const blob = new Blob(state.audioChunks, { type: mr.mimeType || 'audio/webm' });
          await buildAutoVideoFromBlob(blob, 'webm');
        };
        mr.start();
        state.isRecording = true;
        state.recSeconds = 0;
        recBtn.textContent = '⏹️ બોલવાનું પૂરું થયું — વિડિયો બનાવો';
        recBtn.style.background = '#16a34a';
        state.recTimer = setInterval(() => {
          state.recSeconds++;
          const m = String(Math.floor(state.recSeconds / 60)).padStart(2, '0');
          const s = String(state.recSeconds % 60).padStart(2, '0');
          recTimerEl.textContent = `🔴 રેકોર્ડિંગ ચાલુ છે (${m}:${s})`;
        }, 1000);
      } catch (err) {
        videoStatusEl.innerHTML = `<span style="color:#dc2626;">માઇક ચાલુ થઈ શક્યો નથી: ${err.message}</span>`;
      }
    } else {
      state.isRecording = false;
      clearInterval(state.recTimer);
      recBtn.textContent = '🎙️ Speech બોલવાનું શરૂ કરો';
      recBtn.style.background = '#dc2626';
      recTimerEl.textContent = 'રેકોર્ડિંગ પૂરું — વિડિયો બની રહ્યો છે...';
      state.mediaRecorder?.stop();
    }
  });

  audioFileEl.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const ext = (file.name.split('.').pop() || 'ogg').toLowerCase();
    await buildAutoVideoFromBlob(file, ext);
    audioFileEl.value = '';
  });
}
