const express = require('express');
const router = express.Router();
const {
  buildFallbackDesign,
  buildShortBlueprint,
  buildMasterPrompt,
  buildPagePrompts,
  buildLiveHtmlMockup,
  buildPremiumAppUi,
  buildClaudeMasterPrompt
} = require('../../design-studio/designEngine');

function getApiKeys(reqBody = {}) {
  const geminiKey = String(reqBody.geminiApiKey || process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || '').trim();
  const openaiKey = String(reqBody.openaiApiKey || process.env.OPENAI_API_KEY || '').trim();
  return {
    geminiKey: geminiKey && !geminiKey.startsWith('your_') ? geminiKey : '',
    openaiKey: openaiKey && !openaiKey.startsWith('your_') ? openaiKey : ''
  };
}

const VETERAN_SYSTEM_PROMPT = `You are a Principal Graphic Designer & UI/UX Art Director with 25 years of hands-on experience designing ultra-clean, executive, Apple/Stripe/Montessori-grade websites and apps.
STRICT RULE: Avoid childish/cartoony design. Never suggest doodle bursts, hand-drawn underlines, cartoon animal mascots, emojis, rainbow pastel boxes, or floating stickers. Always specify monochrome 1.5px outline icons, disciplined 2-color palettes, generous whitespace, and a clean typographic Hero (no hero photo unless explicitly requested).
Analyze the user's product brief and return ONLY valid JSON (no markdown fences) with this exact structure:
{
  "themeName": "string",
  "trendDirection": "string",
  "rationale": "string",
  "colors": { "primary": "#HEX", "secondary": "#HEX", "accent": "#HEX", "background": "#HEX", "surface": "#HEX", "textPrimary": "#HEX", "textSecondary": "#HEX", "border": "#HEX" },
  "typography": { "headingFont": "string", "bodyFont": "string", "headingWeight": "700 or 800", "scaleNote": "string" },
  "layoutSystem": { "grid": "string", "radius": "string", "shadows": "string", "spacing": "string", "microInteractions": "string" },
  "sections": [{ "name": "string", "purpose": "string" }],
  "pagePrompts": [{ "pageName": "string", "goal": "string", "iconSet": "string", "colorGuide": "string", "prompt": "string" }],
  "masterPrompt": "string"
}`;

async function callGeminiArchitect(geminiKey, userPrompt) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-pro:generateContent?key=${encodeURIComponent(geminiKey)}`;
  const resp = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ role: 'user', parts: [{ text: `${VETERAN_SYSTEM_PROMPT}\n\nUSER BRIEF:\n${userPrompt}` }] }],
      generationConfig: { temperature: 0.7, responseMimeType: 'application/json' }
    })
  });
  if (!resp.ok) throw new Error(`Gemini API ${resp.status}`);
  const data = await resp.json();
  return JSON.parse(data?.candidates?.[0]?.content?.parts?.[0]?.text || '');
}

async function callOpenAIArchitect(openaiKey, userPrompt) {
  const resp = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${openaiKey}` },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL || 'gpt-4o',
      response_format: { type: 'json_object' },
      temperature: 0.7,
      messages: [
        { role: 'system', content: VETERAN_SYSTEM_PROMPT },
        { role: 'user', content: userPrompt }
      ]
    })
  });
  if (!resp.ok) throw new Error(`OpenAI API ${resp.status}`);
  const data = await resp.json();
  return JSON.parse(data?.choices?.[0]?.message?.content || '');
}

router.get('/health', (req, res) => {
  const { geminiKey, openaiKey } = getApiKeys();
  res.json({
    ok: true,
    studio: 'Atelier-25 Graphic & UI/UX Director',
    models: { geminiConfigured: Boolean(geminiKey), openaiConfigured: Boolean(openaiKey) }
  });
});

router.post('/design/architect', async (req, res) => {
  const input = {
    projectName: String(req.body.projectName || 'My Digital Product').trim(),
    projectType: String(req.body.projectType || 'Website & Web App').trim(),
    platform: String(req.body.platform || 'Responsive Web + Mobile').trim(),
    targetAudience: String(req.body.targetAudience || 'Modern Consumers').trim(),
    stylePreference: String(req.body.stylePreference || 'Auto (Best 2026 Trend)').trim(),
    description: String(req.body.description || '').trim()
  };

  const { geminiKey, openaiKey } = getApiKeys(req.body);
  const preferredModel = String(req.body.preferredModel || 'auto').toLowerCase();
  const userPrompt = `Project Name: ${input.projectName}\nType: ${input.projectType}\nPlatform: ${input.platform}\nTarget Audience: ${input.targetAudience}\nStyle Hint: ${input.stylePreference}\nDescription: ${input.description || 'Create the highest-converting, most modern UI/UX design for this product.'}`;

  try {
    let aiDesign = null;
    let modelUsed = '';
    if ((preferredModel === 'gemini' || preferredModel === 'auto') && geminiKey) {
      aiDesign = await callGeminiArchitect(geminiKey, userPrompt);
      modelUsed = 'Gemini 2.5 Pro (25-Year Design Director)';
    } else if ((preferredModel === 'openai' || preferredModel === 'auto') && openaiKey) {
      aiDesign = await callOpenAIArchitect(openaiKey, userPrompt);
      modelUsed = `${process.env.OPENAI_MODEL || 'gpt-4o'} (25-Year Design Director)`;
    }

    if (aiDesign && aiDesign.colors && aiDesign.typography) {
      if (!aiDesign.shortBlueprint) aiDesign.shortBlueprint = buildShortBlueprint({ ...input, design: aiDesign });
      if (!aiDesign.masterPrompt) aiDesign.masterPrompt = buildMasterPrompt({ ...input, design: aiDesign });
      if (!Array.isArray(aiDesign.pagePrompts) || !aiDesign.pagePrompts.length) {
        aiDesign.pagePrompts = buildPagePrompts({ ...input, design: aiDesign });
      }
      aiDesign.liveHtml = buildLiveHtmlMockup({ ...input, design: aiDesign });
      return res.json({ success: true, source: 'ai-model', modelUsed, design: aiDesign });
    }
  } catch (err) {
    console.warn('[Atelier-25] AI architect fallback:', err.message);
  }

  res.json({ success: true, ...buildFallbackDesign(input) });
});

router.post('/app-ui', (req, res) => {
  try {
    const body = req.body || {};
    res.json({
      success: true,
      ...buildPremiumAppUi({
        appName: String(body.appName || 'FocusPay').trim(),
        category: String(body.category || 'Productivity / Fintech').trim(),
        description: String(body.description || 'Clean daily habit & expense tracker').trim(),
        surfaceMode: String(body.surfaceMode || 'light').trim()
      })
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

router.post('/claude-prompt', (req, res) => {
  try {
    const body = req.body || {};
    res.json({
      success: true,
      ...buildClaudeMasterPrompt({
        topic: String(body.topic || body.appName || 'My Custom App').trim(),
        targetType: String(body.targetType || 'Mobile App UI (Interactive Artifact)').trim(),
        platform: String(body.platform || 'Mobile App UI').trim(),
        targetAudience: String(body.targetAudience || '').trim(),
        stylePreference: String(body.stylePreference || 'Auto (Best 2026 Trend)').trim(),
        details: String(body.details || body.description || '').trim(),
        surfaceMode: String(body.surfaceMode || 'light').trim()
      })
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
