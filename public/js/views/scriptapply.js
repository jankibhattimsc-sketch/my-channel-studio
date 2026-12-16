import { showNoticeToast, readClipboardOrOpenPasteModal } from '../utils/clipboard.js?v=93.0';
import { projectState } from '../utils/projectState.js?v=102.0';
import { parseChatGptScriptText } from '../utils/externalSlideParser.js';
import { saveScriptToDatabase } from '../utils/scriptDbSync.js';

export async function renderScriptApply(container, navigateTo) {
  const project = projectState.getActiveProject() || {};
  const existingScript = project.script?.fullText || project.script?.rawText || '';

  container.innerHTML = `
    <div style="max-width: 820px; margin: 0 auto; display: flex; flex-direction: column; gap: 16px;">
      <div style="background: linear-gradient(135deg, #064e3b, #0f766e); color: #fff; border-radius: 16px; padding: 20px;">
        <div style="font-size: 1.25rem; font-weight: 800; margin-bottom: 6px;">📥 ૫B. Script → Audio &amp; Video (Mobile + Web)</div>
        <div style="font-size: 0.88rem; color: #d1fae5;">અહીં ફક્ત તમારી આખી સ્ક્રિપ્ટ પેસ્ટ કરો — તરત જ તે <b>Audio Studio</b> અને <b>Video Editor</b> બંનેમાં આપમેળે સેટ થઈ જશે!</div>
      </div>

      <div class="card" style="padding: 18px; display: flex; flex-direction: column; gap: 12px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
          <span id="sa-word-count" style="font-size:0.85rem; font-weight:700; color:#34d399;">♾️ Unlimited શબ્દો (0 શબ્દો)</span>
          <div style="display:flex; flex-wrap:wrap; gap:8px;">
            <button id="sa-paste-btn" type="button" class="btn btn-outline" style="padding:8px 14px; font-weight:800; border:1.5px solid #38bdf8; color:#38bdf8;">📋 Paste કરો</button>
            <button id="sa-append-btn" type="button" class="btn btn-outline" style="padding:8px 14px; font-weight:800; border:1.5px solid #10b981; color:#34d399;">➕ વધુ ઉમેરો</button>
            <button id="sa-cloud-pull-btn" type="button" class="btn btn-outline" style="padding:8px 14px; font-weight:800; border:1.5px solid #f59e0b; color:#fbbf24;">☁️ Cloud માંથી લાવો</button>
            <label for="sa-file-input" class="btn btn-outline" style="padding:8px 14px; font-weight:800; border:1.5px solid #a855f7; color:#c084fc; cursor:pointer; margin:0; display:inline-flex; align-items:center;">📄 .TXT ફાઇલ</label>
            <input id="sa-file-input" type="file" accept=".txt,.md,.csv,text/plain" style="display:none;" />
            <button id="sa-clear-btn" type="button" class="btn btn-outline" style="padding:8px 12px; font-weight:700;">🗑️ સાફ કરો</button>
          </div>
        </div>

        <textarea id="sa-script-ta" rows="14" placeholder="અહીં ChatGPT માંથી બનાવેલી આખી સ્ક્રિપ્ટ પેસ્ટ કરો..." style="width:100%; min-height:340px; padding:14px; border-radius:12px; border:1.5px solid #10b981; background:#020617; color:#f8fafc; font-size:0.98rem; line-height:1.65; box-sizing:border-box;">${String(existingScript || '').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</textarea>

        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap:10px;">
          <button id="sa-save-only" type="button" class="btn btn-primary" style="padding:13px; font-weight:800; background:#059669;">💾 સેવ કરો (Audio &amp; Video બંનેમાં)</button>
          <button id="sa-go-audio" type="button" class="btn btn-primary" style="padding:13px; font-weight:800; background:#7c3aed;">🎙️ Audio Studio માં જાઓ ➔</button>
          <button id="sa-go-video" type="button" class="btn btn-primary" style="padding:13px; font-weight:800; background:#2563eb;">🎥 Video Editor માં જાઓ ➔</button>
        </div>
        <div id="sa-status" style="font-size:0.86rem; font-weight:700; min-height:20px;"></div>
      </div>
    </div>
  `;

  const ta = container.querySelector('#sa-script-ta');
  const countEl = container.querySelector('#sa-word-count');
  const statusEl = container.querySelector('#sa-status');

  function autoSizeTextarea() {
    ta.style.height = 'auto';
    ta.style.height = `${Math.max(360, ta.scrollHeight + 18)}px`;
  }

  function updateCount() {
    const txt = (ta.value || '').trim();
    const words = txt ? txt.split(/\s+/).filter(Boolean).length : 0;
    const paras = txt ? txt.split(/\n\s*\n+/).filter(Boolean).length : 0;
    const min = (words / 130).toFixed(1);
    countEl.textContent = `${words} શબ્દો • ${paras} પેરેગ્રાફ (~${min} મિનિટ)`;
    autoSizeTextarea();
  }
  updateCount();
  ta.addEventListener('input', updateCount);
  ta.addEventListener('paste', () => setTimeout(updateCount, 30));

  async function saveScriptEverywhere() {
    const raw = (ta.value || '').trim();
    if (!raw) {
      statusEl.innerHTML = `<span style="color:#f87171;">પહેલા સ્ક્રિપ્ટ પેસ્ટ કરો.</span>`;
      return false;
    }

    const active = projectState.getActiveProject();
    const slides = Array.isArray(active?.slide?.slides) ? active.slide.slides : [];
    const parsedSections = parseChatGptScriptText(raw, slides);

    const scriptPayload = {
      fullText: raw,
      rawText: raw,
      teleprompterText: raw,
      originalChatGptScript: raw,
      sections: parsedSections,
      editedSections: parsedSections,
      source: 'DirectMobileApply',
      isCompleted: true,
      importedAt: new Date().toISOString()
    };

    projectState.setScript(scriptPayload);
    if (Array.isArray(active?.slide?.slides) && active.slide.slides.length && parsedSections.length) {
      active.slide.slides.forEach((sl, idx) => {
        const match = parsedSections[idx] || parsedSections[0];
        if (match) sl.scriptText = match.scriptText || match.content || sl.scriptText;
      });
      projectState.saveProjects();
    }

    try {
      await saveScriptToDatabase(active.id, {
        rawText: raw,
        fullText: raw,
        sections: parsedSections,
        source: 'DirectMobileApply'
      }, { notify: false, showToast: false });
    } catch (_) {}

    try {
      await fetch('/api/quick-script', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: raw })
      });
    } catch (_) {}

    statusEl.innerHTML = `<span style="color:#34d399;">✅ આખી સ્ક્રિપ્ટ Audio અને Video બંનેમાં સેવ થઈ ગઈ છે!</span>`;
    showNoticeToast('✅ સ્ક્રિપ્ટ Audio અને Video બંનેમાં ઉમેરાઈ ગઈ!', 'success');
    return true;
  }

  container.querySelector('#sa-paste-btn').addEventListener('click', async () => {
    const txt = await readClipboardOrOpenPasteModal('આખી સ્ક્રિપ્ટ અહીં પેસ્ટ કરો');
    if (txt) {
      ta.value = txt;
      updateCount();
      await saveScriptEverywhere();
    }
  });

  container.querySelector('#sa-cloud-pull-btn').addEventListener('click', async () => {
    statusEl.innerHTML = `<span style="color:#fbbf24;">☁️ Cloud માંથી પૂરી સ્ક્રિપ્ટ લાવી રહ્યા છીએ...</span>`;
    try {
      const res = await fetch('/api/quick-script');
      const data = await res.json();
      if (data?.text && data.text.trim()) {
        ta.value = data.text.trim();
        updateCount();
        await saveScriptEverywhere();
        showNoticeToast('☁️ Cloud માંથી પૂરી સ્ક્રિપ્ટ આવી ગઈ!', 'success');
      } else {
        statusEl.innerHTML = `<span style="color:#f87171;">☁️ Cloud માં હજુ કોઈ સ્ક્રિપ્ટ સેવ નથી. પહેલા PC અથવા અહીં Paste કરીને સેવ કરો.</span>`;
      }
    } catch (_) {
      statusEl.innerHTML = `<span style="color:#f87171;">⚠️ Cloud કનેક્શન નિષ્ફળ ગયું.</span>`;
    }
  });

  container.querySelector('#sa-append-btn').addEventListener('click', async () => {
    const txt = await readClipboardOrOpenPasteModal('વધુ પેરેગ્રાફ અહીં પેસ્ટ કરો (પાછળ ઉમેરાશે)');
    if (txt) {
      ta.value = ta.value.trim() ? `${ta.value.trim()}\n\n${txt}` : txt;
      updateCount();
      await saveScriptEverywhere();
    }
  });

  container.querySelector('#sa-file-input').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const txt = await file.text();
    if (txt && txt.trim()) {
      ta.value = ta.value.trim() ? `${ta.value.trim()}\n\n${txt.trim()}` : txt.trim();
      updateCount();
      await saveScriptEverywhere();
    }
    e.target.value = '';
  });

  container.querySelector('#sa-clear-btn').addEventListener('click', () => {
    ta.value = '';
    updateCount();
    statusEl.textContent = '';
  });

  container.querySelector('#sa-save-only').addEventListener('click', saveScriptEverywhere);
  container.querySelector('#sa-go-audio').addEventListener('click', async () => {
    if (await saveScriptEverywhere()) navigateTo('myvoice');
  });
  container.querySelector('#sa-go-video').addEventListener('click', async () => {
    if (await saveScriptEverywhere()) navigateTo('videoeditor');
  });
}
