import { copyToClipboard, showNoticeToast } from '../utils/clipboard.js?v=90.0';
import { projectState } from '../utils/projectState.js?v=102.0';

export async function renderPromptMaker(container, navigateTo) {
  const project = projectState.getActiveProject() || {};
  const slides = Array.isArray(project.slide?.slides) ? project.slide.slides : [];
  const topicName = project.topic || project.name || '';

  function buildPromptText(topic, durationMin, tone) {
    const cleanTopic = (topic || 'ગુજરાત સરકાર સત્તાવાર પરિપત્ર ૨૦૨૬').trim();
    const slideBlock = slides.length
      ? slides.map((s, idx) => `Slide #${idx + 1}: ${s.title || s.sectionName || `ભાગ ${idx + 1}`}`).join('\n')
      : 'Slide #1: મુખ્ય સમાચાર અને પરિચય\nSlide #2: પાત્રતા અને મુખ્ય નિયમો\nSlide #3: જરૂરી દસ્તાવેજો\nSlide #4: ઓનલાઇન અરજી પ્રક્રિયા\nSlide #5: મહત્વની તારીખ અને નિષ્કર્ષ';

    return `તમે ગુજરાતી YouTube ચેનલના અનુભવી ન્યૂઝ & એજ્યુકેશનલ સ્ક્રિપ્ટ રાઇટર છો.

વિષય: "${cleanTopic}"
અંદાજિત સમય: ${durationMin} મિનિટ
બોલવાની શૈલી: ${tone}

નીચે મુજબની દરેક સ્લાઇડ માટે સ્પષ્ટ, કુદરતી અને સરળ ગુજરાતીમાં બોલવાની સ્ક્રિપ્ટ લખી આપો:
${slideBlock}

નિયમો:
1. દરેક ભાગની શરૂઆતમાં [સ્લાઇડ #1: શીર્ષક], [સ્લાઇડ #2: શીર્ષક] એવું હેડિંગ રાખો.
2. વાક્યો ટૂંકા, બોલવામાં સરળ અને લોકોને ગમે તેવા રાખો.
3. કોઈ વધારાની અંગ્રેજી ટેકનિકલ નોટ્સ કે બ્રેકેટ્સ વચ્ચે ન લખશો — ફક્ત સીધી બોલવાની સ્ક્રિપ્ટ આપો.`;
  }

  container.innerHTML = `
    <div style="max-width: 820px; margin: 0 auto; display: flex; flex-direction: column; gap: 16px;">
      <div style="background: linear-gradient(135deg, #1e293b, #312e81); color: #fff; border-radius: 16px; padding: 20px;">
        <div style="font-size: 1.25rem; font-weight: 800; margin-bottom: 6px;">📝 ૫A. Script Prompt Maker (Mobile + Web)</div>
        <div style="font-size: 0.88rem; color: #cbd5e1;">તમારી સ્લાઇડ્સ અને ટોપિક પ્રમાણે ChatGPT માટે પરફેક્ટ સ્ક્રિપ્ટ પ્રોમ્પ્ટ બનાવો — ૧ ક્લિકમાં કૉપી કરીને ChatGPT માં નાખો.</div>
      </div>

      <div class="card" style="padding: 18px; display: flex; flex-direction: column; gap: 12px;">
        <div>
          <label style="display:block; font-size:0.82rem; font-weight:700; color:#94a3b8; margin-bottom:6px;">વિષય (Topic Name)</label>
          <input id="pm-topic" type="text" value="${topicName.replace(/"/g, '&quot;')}" placeholder="દા.ત. આંગણવાડી ભરતી ૨૦૨૬" style="width:100%; padding:12px; border-radius:10px; border:1px solid #334155; background:#0f172a; color:#fff; font-size:1rem; box-sizing:border-box;" />
        </div>

        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:10px;">
          <div>
            <label style="display:block; font-size:0.82rem; font-weight:700; color:#94a3b8; margin-bottom:6px;">સમય (Duration)</label>
            <select id="pm-duration" style="width:100%; padding:11px; border-radius:10px; border:1px solid #334155; background:#0f172a; color:#fff;">
              <option value="4">4 મિનિટ</option>
              <option value="6" selected>6 મિનિટ</option>
              <option value="8">8 મિનિટ</option>
              <option value="10">10 મિનિટ</option>
            </select>
          </div>
          <div>
            <label style="display:block; font-size:0.82rem; font-weight:700; color:#94a3b8; margin-bottom:6px;">શૈલી (Tone)</label>
            <select id="pm-tone" style="width:100%; padding:11px; border-radius:10px; border:1px solid #334155; background:#0f172a; color:#fff;">
              <option value="સરળ અને વિશ્વસનીય ગુજરાતી સમાચાર શૈલી">સરળ સમાચાર શૈલી</option>
              <option value="ઉત્સાહી અને મૈત્રીપૂર્ણ શૈલી">મૈત્રીપૂર્ણ શૈલી</option>
              <option value="શૈક્ષણિક અને સ્પષ્ટ શૈલી">શૈક્ષણિક શૈલી</option>
            </select>
          </div>
        </div>

        <button id="pm-gen-btn" type="button" class="btn btn-primary" style="width:100%; padding:13px; font-weight:800; font-size:1rem;">
          ✨ પરફેક્ટ Prompt બનાવો
        </button>

        <textarea id="pm-output" rows="9" style="width:100%; padding:12px; border-radius:10px; border:1px solid #334155; background:#020617; color:#f8fafc; font-size:0.9rem; line-height:1.55; box-sizing:border-box;"></textarea>

        <div style="display:flex; flex-wrap:wrap; gap:10px;">
          <button id="pm-copy-btn" type="button" class="btn btn-primary" style="flex:1; min-width:150px; background:#2563eb; padding:12px; font-weight:800;">📋 Prompt કૉપી કરો</button>
          <a href="https://chatgpt.com/" target="_blank" class="btn btn-primary" style="flex:1; min-width:150px; background:#10a37f; text-decoration:none; text-align:center; padding:12px; font-weight:800;">🚀 ChatGPT ખોલો ↗</a>
          <button id="pm-next-btn" type="button" class="btn btn-primary" style="flex:1.2; min-width:190px; background:#7c3aed; padding:12px; font-weight:800;">📥 આગળ: Script ઉમેરો ➔</button>
        </div>
      </div>
    </div>
  `;

  const topicEl = container.querySelector('#pm-topic');
  const durEl = container.querySelector('#pm-duration');
  const toneEl = container.querySelector('#pm-tone');
  const outEl = container.querySelector('#pm-output');

  const refreshPrompt = () => {
    outEl.value = buildPromptText(topicEl.value, durEl.value, toneEl.value);
  };
  refreshPrompt();

  container.querySelector('#pm-gen-btn').addEventListener('click', () => {
    refreshPrompt();
    showNoticeToast('✓ નવો Prompt તૈયાર થઈ ગયો!', 'success');
  });
  container.querySelector('#pm-copy-btn').addEventListener('click', () => {
    copyToClipboard(outEl.value);
    showNoticeToast('✓ Prompt કૉપી થઈ ગયો!', 'success');
  });
  container.querySelector('#pm-next-btn').addEventListener('click', () => {
    navigateTo('scriptapply');
  });
}
