// Clipboard & Toast utilities with mobile/Android clipboard support & Gujarati feedback

export function showNoticeToast(message, type = 'success') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';

  const icon = type === 'error' ? '⚠️' : type === 'warning' ? '🔔' : '✓';
  const color = type === 'error' ? '#ef4444' : type === 'warning' ? '#f59e0b' : '#10b981';

  toast.innerHTML = `
    <span style="color: ${color}; font-size: 1.15rem; font-weight: 800;">${icon}</span>
    <span style="line-height: 1.4; font-weight: 600;">${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

/**
 * Animate any copy button to show instant green visual confirmation
 */
export function animateCopyButton(btn, successText = '✓ કોપી થઈ ગયું!') {
  if (!btn) return;
  const button = (typeof btn === 'string') ? document.querySelector(btn) : btn;
  if (!button || button.tagName !== 'BUTTON') return;
  if (button.dataset.isCopyAnimating === 'true') return;
  button.dataset.isCopyAnimating = 'true';

  const origHtml = button.innerHTML;
  const origBg = button.style.background;
  const origBorder = button.style.borderColor;
  const origColor = button.style.color;

  button.innerHTML = `<span>✓</span> <strong>${successText}</strong>`;
  button.style.background = '#10b981';
  button.style.borderColor = '#059669';
  button.style.color = '#ffffff';

  setTimeout(() => {
    button.innerHTML = origHtml;
    button.style.background = origBg;
    button.style.borderColor = origBorder;
    button.style.color = origColor;
    button.dataset.isCopyAnimating = 'false';
  }, 2500);
}

/**
 * Bulletproof clipboard copy working across all desktop and mobile browsers,
 * Android WebViews, HTTP (insecure LAN IP) and HTTPS contexts.
 */
export async function copyToClipboard(text, customMessage = 'ટેક્સ્ટ કોપી થઈ ગયો છે! (Copied)', triggerOrTarget = null) {
  let targetElement = null;
  let triggerButton = null;

  if (typeof triggerOrTarget === 'string') {
    const el = document.querySelector(triggerOrTarget);
    if (el) {
      if (el.tagName === 'BUTTON') triggerButton = el;
      if (el.tagName === 'TEXTAREA' || el.tagName === 'INPUT') targetElement = el;
    }
  } else if (triggerOrTarget && triggerOrTarget.nodeType) {
    if (triggerOrTarget.tagName === 'BUTTON') triggerButton = triggerOrTarget;
    if (triggerOrTarget.tagName === 'TEXTAREA' || triggerOrTarget.tagName === 'INPUT') targetElement = triggerOrTarget;
  }

  // If no triggerButton passed, try activeElement if user just clicked a button
  if (!triggerButton && document.activeElement && document.activeElement.tagName === 'BUTTON') {
    triggerButton = document.activeElement;
  }

  // If text is empty but targetElement has value
  if (!text && targetElement && targetElement.value) {
    text = targetElement.value;
  }

  if (!text) return false;

  let copied = false;

  // 1. Android Studio WebView Bridge
  if (window.StudioBridge && window.StudioBridge.postMessage) {
    try {
      window.StudioBridge.postMessage(JSON.stringify({ action: 'copy', text: text }));
      copied = true;
    } catch (_) {}
  }

  // 2. Modern Clipboard API (works on HTTPS or localhost)
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      copied = true;
    } catch (err) {
      // Insecure context or permission denied on LAN HTTP
      copied = false;
    }
  }

  // 3. Fallback: Direct DOM element copy or temporary visible-in-viewport element
  if (!copied) {
    copied = executeDomCopy(text, targetElement);
  }

  // Visual Confirmations
  showNoticeToast(customMessage, 'success');
  if (triggerButton) {
    animateCopyButton(triggerButton, 'કોપી થઈ ગયું! ✓');
  }

  return copied;
}

function executeDomCopy(text, targetElement) {
  // If we already have the target textarea visible in the DOM
  if (targetElement && (targetElement.tagName === 'TEXTAREA' || targetElement.tagName === 'INPUT')) {
    try {
      const active = document.activeElement;
      targetElement.focus();
      targetElement.select();
      if (typeof targetElement.setSelectionRange === 'function') {
        targetElement.setSelectionRange(0, targetElement.value.length);
      }
      const success = document.execCommand('copy');
      if (active && typeof active.focus === 'function') active.focus();
      if (success) return true;
    } catch (_) {}
  }

  // Reliable viewport-resident fallback (avoids negative offscreen coordinate issues on Android Chrome/Safari)
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.top = '0';
  textarea.style.left = '0';
  textarea.style.width = '2em';
  textarea.style.height = '2em';
  textarea.style.padding = '0';
  textarea.style.border = 'none';
  textarea.style.outline = 'none';
  textarea.style.boxShadow = 'none';
  textarea.style.background = 'transparent';
  textarea.style.opacity = '0.01';
  textarea.style.zIndex = '-1';
  textarea.style.fontSize = '16px'; // Prevents mobile zoom

  document.body.appendChild(textarea);

  const isIOS = navigator.userAgent && navigator.userAgent.match(/ipad|ipod|iphone/i);
  if (isIOS) {
    textarea.contentEditable = 'true';
    textarea.readOnly = false;
    const range = document.createRange();
    range.selectNodeContents(textarea);
    const selection = window.getSelection();
    if (selection) {
      selection.removeAllRanges();
      selection.addRange(range);
    }
    textarea.setSelectionRange(0, 999999);
  } else {
    textarea.focus();
    textarea.select();
    textarea.setSelectionRange(0, textarea.value.length);
  }

  let successful = false;
  try {
    successful = document.execCommand('copy');
  } catch (err) {
    console.error('execCommand copy failed', err);
  }

  document.body.removeChild(textarea);
  return successful;
}

/**
 * Mobile-safe full-text paste helper:
 * Reads clipboard if permitted; otherwise opens a multi-line textarea modal
 * (never uses window.prompt(), which truncates long scripts on mobile).
 */
export async function readClipboardOrOpenPasteModal(title = 'અહીં આખી સ્ક્રિપ્ટ પેસ્ટ કરો', options = {}) {
  const initialValue = typeof options?.initialValue === 'string' ? options.initialValue : '';
  let prefill = initialValue;
  if (!prefill) {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.readText === 'function') {
        const txt = await navigator.clipboard.readText();
        if (txt && txt.trim()) prefill = txt.trim();
      }
    } catch (_) {}
  }

  return new Promise((resolve) => {
    const prev = document.getElementById('gy-mobile-paste-modal');
    if (prev) prev.remove();

    const overlay = document.createElement('div');
    overlay.id = 'gy-mobile-paste-modal';
    overlay.style.cssText = 'position:fixed; inset:0; z-index:99998; background:rgba(15,23,42,0.78); display:flex; align-items:center; justify-content:center; padding:12px;';
    overlay.innerHTML = `
      <div style="background:#ffffff; color:#0f172a; width:100%; max-width:680px; max-height:92vh; overflow-y:auto; border-radius:16px; padding:18px; box-shadow:0 20px 50px rgba(0,0,0,0.4); display:flex; flex-direction:column; gap:10px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <strong style="font-size:1.05rem;">📋 ${title}</strong>
          <button type="button" id="gy-pm-close" style="background:none; border:none; font-size:1.5rem; cursor:pointer; color:#64748b; line-height:1;">×</button>
        </div>
        <div style="font-size:0.8rem; color:#475569; line-height:1.45;">
          નીચેના બોક્સમાં લાંબુ દબાવીને (Long Press) <b>Paste</b> કરો. જો ટેબ્લેટ ક્લિપબોર્ડમાં સ્ક્રિપ્ટ અધૂરી આવે, તો <b>➕ પાછળ જોડો</b> અથવા <b>📄 .TXT ફાઇલ</b> વાપરીને પૂરી સ્ક્રિપ્ટ ઉમેરી શકો છો.
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:8px;">
          <button type="button" id="gy-pm-read-clip" style="padding:7px 12px; border-radius:8px; border:1px solid #3b82f6; background:#eff6ff; color:#1d4ed8; font-weight:700; font-size:0.8rem; cursor:pointer;">📋 ક્લિપબોર્ડથી લાવો</button>
          <button type="button" id="gy-pm-append-clip" style="padding:7px 12px; border-radius:8px; border:1px solid #059669; background:#ecfdf5; color:#047857; font-weight:700; font-size:0.8rem; cursor:pointer;">➕ પાછળ જોડો (Append)</button>
          <label for="gy-pm-file" style="padding:7px 12px; border-radius:8px; border:1px solid #7c3aed; background:#f5f3ff; color:#6d28d9; font-weight:700; font-size:0.8rem; cursor:pointer; margin:0;">📄 .TXT ફાઇલ</label>
          <input id="gy-pm-file" type="file" accept=".txt,.md,.csv,text/plain" style="display:none;" />
        </div>
        <textarea id="gy-pm-ta" rows="13" placeholder="અહીં આખી સ્ક્રિપ્ટ પેસ્ટ કરો..." style="width:100%; min-height:260px; max-height:52vh; padding:12px; border:1.5px solid #3b82f6; border-radius:10px; font-size:16px; line-height:1.6; box-sizing:border-box; color:#0f172a; background:#f8fafc; resize:vertical; overflow-y:auto; -webkit-overflow-scrolling:touch;"></textarea>
        <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap;">
          <span id="gy-pm-count" style="font-size:0.78rem; font-weight:700; color:#475569;">0 શબ્દો • 0 પેરેગ્રાફ</span>
          <div style="display:flex; gap:8px;">
            <button type="button" id="gy-pm-cancel" style="padding:10px 14px; border-radius:8px; border:1px solid #cbd5e1; background:#ffffff; color:#334155; font-weight:700; cursor:pointer;">રદ કરો</button>
            <button type="button" id="gy-pm-apply" style="padding:10px 18px; border-radius:8px; border:none; background:#16a34a; color:#ffffff; font-weight:800; cursor:pointer;">✅ આખી સ્ક્રિપ્ટ ઉમેરો</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);
    const ta = overlay.querySelector('#gy-pm-ta');
    const cnt = overlay.querySelector('#gy-pm-count');
    const syncCnt = () => {
      const raw = ta.value || '';
      const w = raw.trim() ? raw.trim().split(/\s+/).filter(Boolean).length : 0;
      const p = raw.trim() ? raw.trim().split(/\n\s*\n+/).filter(Boolean).length : 0;
      cnt.textContent = `${w} શબ્દો • ${p} પેરેગ્રાફ (${raw.length} અક્ષરો)`;
    };
    if (prefill) {
      ta.value = prefill;
      syncCnt();
    }
    ta.addEventListener('input', syncCnt);

    const readClip = async (appendMode) => {
      try {
        if (navigator.clipboard && typeof navigator.clipboard.readText === 'function') {
          const txt = await navigator.clipboard.readText();
          if (txt && txt.trim()) {
            ta.value = (appendMode && ta.value.trim()) ? `${ta.value.trim()}\n\n${txt.trim()}` : txt.trim();
            syncCnt();
            return;
          }
        }
      } catch (_) {}
      ta.focus();
    };

    overlay.querySelector('#gy-pm-read-clip').addEventListener('click', () => readClip(false));
    overlay.querySelector('#gy-pm-append-clip').addEventListener('click', () => readClip(true));
    overlay.querySelector('#gy-pm-file').addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const txt = await file.text();
      if (txt && txt.trim()) {
        ta.value = ta.value.trim() ? `${ta.value.trim()}\n\n${txt.trim()}` : txt.trim();
        syncCnt();
      }
      e.target.value = '';
    });

    const close = (val) => { overlay.remove(); resolve(val); };
    overlay.querySelector('#gy-pm-close').addEventListener('click', () => close(''));
    overlay.querySelector('#gy-pm-cancel').addEventListener('click', () => close(''));
    overlay.querySelector('#gy-pm-apply').addEventListener('click', () => close(ta.value.trim()));
    setTimeout(() => ta.focus(), 60);
  });
}
