const path = require('path');
const fs = require('fs');
require('dotenv').config({ path: path.resolve(__dirname, '..', '.env') });
require('dotenv').config({ path: path.resolve(__dirname, '.env') });

const express = require('express');
const cors = require('cors');
const { buildFallbackDesign, buildShortBlueprint, buildMasterPrompt, buildPagePrompts, buildLiveHtmlMockup, buildPremiumAppUi, buildClaudeMasterPrompt } = require('./designEngine');

const app = express();
const PORT = Number(process.env.DESIGN_STUDIO_PORT) || 5080;

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.static(path.join(__dirname, 'public')));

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
  "themeName": "string (e.g. Obsidian Bento Precision 2026)",
  "trendDirection": "string (current 2026 UI/UX trend pairing)",
  "rationale": "string (2-3 sentences explaining why a 25-year veteran chose this palette, typography, and layout for this audience)",
  "colors": {
    "primary": "#HEX",
    "secondary": "#HEX",
    "accent": "#HEX",
    "background": "#HEX",
    "surface": "#HEX",
    "textPrimary": "#HEX",
    "textSecondary": "#HEX",
    "border": "#HEX"
  },
  "typography": {
    "headingFont": "Google Font name (e.g. Plus Jakarta Sans, Space Grotesk, Playfair Display, Nunito, Outfit)",
    "bodyFont": "Google Font name (e.g. Inter, DM Sans, Plus Jakarta Sans)",
    "headingWeight": "700 or 800",
    "scaleNote": "string"
  },
  "layoutSystem": {
    "grid": "string",
    "radius": "string",
    "shadows": "string",
    "spacing": "string",
    "microInteractions": "string"
  },
  "sections": [
    { "name": "string", "purpose": "string" }
  ],
  "pagePrompts": [
    {
      "pageName": "01. Home / Landing Page",
      "goal": "string (UX purpose of this page)",
      "iconSet": "string (specific Lucide/SF-Symbol style icons & stroke style for this page)",
      "colorGuide": "string (exact hex colors for background, cards, CTA, and accents on this page)",
      "prompt": "Complete, ultra-detailed English UI/UX & Graphic Design prompt specifically for this page."
    }
  ],
  "masterPrompt": "A rich, ultra-detailed English prompt for an AI image/UI generator describing the overall brand aesthetic, lighting, colors, typography, and components."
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
  if (!resp.ok) throw new Error(`Gemini API ${resp.status}: ${await resp.text()}`);
  const data = await resp.json();
  const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
  return JSON.parse(raw);
}

async function callOpenAIArchitect(openaiKey, userPrompt) {
  const resp = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${openaiKey}`
    },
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
  if (!resp.ok) throw new Error(`OpenAI API ${resp.status}: ${await resp.text()}`);
  const data = await resp.json();
  const raw = data?.choices?.[0]?.message?.content || '';
  return JSON.parse(raw);
}

app.get('/api/health', (req, res) => {
  const { geminiKey, openaiKey } = getApiKeys();
  res.json({
    ok: true,
    studio: 'Atelier-25 Graphic & UI/UX Director',
    models: {
      geminiConfigured: Boolean(geminiKey),
      openaiConfigured: Boolean(openaiKey)
    }
  });
});

app.post('/api/design/architect', async (req, res) => {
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

  const userPrompt = `Project Name: ${input.projectName}
Type: ${input.projectType}
Platform: ${input.platform}
Target Audience: ${input.targetAudience}
Style Hint: ${input.stylePreference}
Description: ${input.description || 'Create the highest-converting, most modern UI/UX design for this product.'}`;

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
      if (!aiDesign.shortBlueprint) {
        aiDesign.shortBlueprint = buildShortBlueprint({ ...input, design: aiDesign });
      }
      if (!aiDesign.masterPrompt) {
        aiDesign.masterPrompt = buildMasterPrompt({ ...input, design: aiDesign });
      }
      if (!Array.isArray(aiDesign.pagePrompts) || !aiDesign.pagePrompts.length) {
        aiDesign.pagePrompts = buildPagePrompts({ ...input, design: aiDesign });
      }
      aiDesign.liveHtml = buildLiveHtmlMockup({ ...input, design: aiDesign });
      return res.json({ success: true, source: 'ai-model', modelUsed, design: aiDesign });
    }
  } catch (err) {
    console.warn('[Atelier-25] AI architect fallback:', err.message);
  }

  const fallback = buildFallbackDesign(input);
  res.json({ success: true, ...fallback });
});

app.post('/api/design/render-image', async (req, res) => {
  const prompt = String(req.body.prompt || '').trim();
  if (!prompt) return res.status(400).json({ success: false, error: 'Prompt is required.' });

  const { geminiKey, openaiKey } = getApiKeys(req.body);
  const preferredModel = String(req.body.preferredModel || 'auto').toLowerCase();

  try {
    if ((preferredModel === 'gemini' || preferredModel === 'auto') && geminiKey) {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/imagen-3.0-generate-002:predict?key=${encodeURIComponent(geminiKey)}`;
      const resp = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          instances: [{ prompt }],
          parameters: { sampleCount: 1, aspectRatio: '16:9' }
        })
      });
      if (resp.ok) {
        const data = await resp.json();
        const b64 = data?.predictions?.[0]?.bytesBase64Encoded;
        if (b64) {
          return res.json({
            success: true,
            modelUsed: 'Google Imagen 3',
            imageUrl: `data:image/png;base64,${b64}`
          });
        }
      }
    }

    if ((preferredModel === 'openai' || preferredModel === 'auto') && openaiKey) {
      const resp = await fetch('https://api.openai.com/v1/images/generations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${openaiKey}`
        },
        body: JSON.stringify({
          model: 'gpt-image-1',
          prompt,
          size: '1536x1024'
        })
      });
      if (resp.ok) {
        const data = await resp.json();
        const item = data?.data?.[0];
        if (item?.b64_json) {
          return res.json({
            success: true,
            modelUsed: 'OpenAI GPT Image 1',
            imageUrl: `data:image/png;base64,${item.b64_json}`
          });
        }
        if (item?.url) {
          return res.json({ success: true, modelUsed: 'OpenAI GPT Image 1', imageUrl: item.url });
        }
      }
    }

    return res.json({
      success: false,
      needsKey: true,
      error: 'No Gemini or OpenAI Image API key configured. Use the Live Interactive Mockup tab or add your API key in Settings.'
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/app-ui', (req, res) => {
  try {
    const body = req.body || {};
    const result = buildPremiumAppUi({
      appName: String(body.appName || 'FocusPay').trim(),
      category: String(body.category || 'Productivity / Fintech').trim(),
      description: String(body.description || 'Clean daily habit & expense tracker').trim(),
      surfaceMode: String(body.surfaceMode || 'light').trim()
    });
    res.json({ success: true, ...result });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/claude-prompt', (req, res) => {
  try {
    const body = req.body || {};
    const result = buildClaudeMasterPrompt({
      topic: String(body.topic || body.appName || 'Kids Learning App').trim(),
      targetType: String(body.targetType || 'Mobile App UI (Interactive Artifact)').trim(),
      details: String(body.details || body.description || '').trim(),
      surfaceMode: String(body.surfaceMode || 'light').trim()
    });
    res.json({ success: true, ...result });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Atelier-25 UI/UX & Graphic Design Studio running at http://localhost:${PORT}`);
});
