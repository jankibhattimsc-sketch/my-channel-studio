// 25-Year Veteran Graphic Designer & UI/UX Director — Built-in Trend & Design System Engine

const DESIGN_ARCHETYPES = [
  {
    id: 'kids-warm-tactile',
    match: /kid|child|school|learn|parent|worksheet|education|baby|toy|story|gujarat/i,
    themeName: 'Pure White Editorial EdTech (2026)',
    trendDirection: 'Pure #FFFFFF Canvas + Crisp 1px Hairline Cards + Monochrome Line Icons',
    rationale: 'A 30-year design director knows that pure #FFFFFF white backgrounds with disciplined single-color Royal Blue accents and generous whitespace look 10x more trustworthy and human-crafted than cluttered pastel or cartoon templates.',
    colors: {
      primary: '#1D4ED8',
      secondary: '#0F766E',
      accent: '#1E40AF',
      background: '#FFFFFF',
      surface: '#F8FAFC',
      textPrimary: '#0F172A',
      textSecondary: '#475569',
      border: '#E2E8F0'
    },
    typography: {
      headingFont: 'Nunito',
      bodyFont: 'Plus Jakarta Sans',
      headingWeight: '800',
      scaleNote: '1.25 Major Third scale — generous 1.65 line-height for effortless parent scanning.'
    },
    layoutSystem: {
      grid: '12-column responsive Bento + 24px gutters',
      radius: '18px cards / 999px pill CTAs',
      shadows: '0 10px 30px -10px rgba(43, 108, 176, 0.14)',
      spacing: '8px base grid (24px / 48px / 80px rhythm)',
      microInteractions: 'Soft 180ms spring lift on hover + gentle tactile press states'
    }
  },
  {
    id: 'fintech-dark-luxury',
    match: /fintech|bank|crypto|invest|trading|finance|luxury|watch|real estate|wealth|ai|saas|dashboard/i,
    themeName: 'Obsidian Bento Precision (2026)',
    trendDirection: 'Bento Grid 2.0 + Subtle Glassmorphic Borders + High-Precision Monospace Numerals',
    rationale: 'In enterprise SaaS and fintech, visual noise destroys perceived authority. Deep obsidian surfaces with hairline 1px translucent borders, electric indigo/emerald accents, and tabular numerals communicate institutional trust.',
    colors: {
      primary: '#6366F1',
      secondary: '#10B981',
      accent: '#F59E0B',
      background: '#090D16',
      surface: '#111827',
      textPrimary: '#F9FAFB',
      textSecondary: '#9CA3AF',
      border: '#1F2937'
    },
    typography: {
      headingFont: 'Space Grotesk',
      bodyFont: 'Inter',
      headingWeight: '700',
      scaleNote: 'Tight -0.02em display tracking with tabular-nums for KPIs and metrics.'
    },
    layoutSystem: {
      grid: 'Asymmetric Bento Grid (4/8 and 3/6/3 splits)',
      radius: '16px containers / 10px controls',
      shadows: '0 0 0 1px rgba(255,255,255,0.06), 0 20px 50px rgba(0,0,0,0.5)',
      spacing: '8px base grid (20px / 32px / 72px rhythm)',
      microInteractions: 'Radial cursor glow on Bento cards + 150ms crisp border highlight'
    }
  },
  {
    id: 'ecommerce-editorial',
    match: /shop|store|fashion|cloth|beauty|skin|jewel|food|cafe|restaurant|brand|product|commerce/i,
    themeName: 'Modern Quiet Luxury Editorial (2026)',
    trendDirection: 'High-Contrast Serif + Crisp Minimalist Grid + Editorial Lookbook Flow',
    rationale: '25 years of brand design proves that whitespace sells better than badges. Pairing an editorial serif headline with warm alabaster canvas lets product photography breathe and elevates perceived value by 3x.',
    colors: {
      primary: '#1C1917',
      secondary: '#854D0E',
      accent: '#B45309',
      background: '#FAF8F5',
      surface: '#FFFFFF',
      textPrimary: '#1C1917',
      textSecondary: '#57534E',
      border: '#E7E5E4'
    },
    typography: {
      headingFont: 'Playfair Display',
      bodyFont: 'DM Sans',
      headingWeight: '700',
      scaleNote: 'Editorial 1.333 Perfect Fourth scale for dramatic hero headlines.'
    },
    layoutSystem: {
      grid: 'Asymmetric 60/40 editorial split + 3-column lookbook',
      radius: '4px sharp editorial / 999px minimal pills',
      shadows: 'Flat hairline borders with subtle 0 12px 28px rgba(28,25,23,0.06) on hover',
      spacing: '8px base grid (32px / 64px / 96px luxury breathing room)',
      microInteractions: 'Smooth 400ms image zoom + underline sweep on navigation links'
    }
  },
  {
    id: 'health-wellness-calm',
    match: /health|med|clinic|yoga|fit|wellness|mental|therapy|doctor|hospital/i,
    themeName: 'Serene Clinical Bio-Minimalism (2026)',
    trendDirection: 'Organic Soft Gradients + Calm Teal & Sage + Accessible WCAG AAA Contrast',
    rationale: 'Healthcare and wellness users arrive with anxiety. Soft organic corners, breathable sage-teal palettes, and crystal-clear typographic hierarchy lower cognitive load immediately.',
    colors: {
      primary: '#0F766E',
      secondary: '#0369A1',
      accent: '#D97706',
      background: '#F4F9F8',
      surface: '#FFFFFF',
      textPrimary: '#0F172A',
      textSecondary: '#475569',
      border: '#CCFBF1'
    },
    typography: {
      headingFont: 'Plus Jakarta Sans',
      bodyFont: 'Inter',
      headingWeight: '700',
      scaleNote: 'WCAG AAA readable 16px-18px body with clear scannable cards.'
    },
    layoutSystem: {
      grid: 'Clean 12-column with generous 32px card padding',
      radius: '20px organic cards / 12px buttons',
      shadows: '0 12px 32px -8px rgba(15, 118, 110, 0.10)',
      spacing: '8px base grid (24px / 48px / 88px)',
      microInteractions: 'Calm 250ms ease-out transitions with zero jarring motion'
    }
  }
];

function pickArchetype(ideaText, styleHint) {
  const combined = `${ideaText || ''} ${styleHint || ''}`;
  const found = DESIGN_ARCHETYPES.find(a => a.match.test(combined));
  return found || DESIGN_ARCHETYPES[1]; // Default to Obsidian Bento Precision
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildLiveHtmlMockup({ projectName, projectType, targetAudience, description, design }) {
  const c = design.colors;
  const t = design.typography;
  const safeName = escapeHtml(projectName || 'Studio Concept');
  const safeType = escapeHtml(projectType || 'Web Application');
  const safeAudience = escapeHtml(targetAudience || 'Modern Users');
  const safeDesc = escapeHtml(description || 'Crafted with 25 years of UI/UX mastery, balancing visual hierarchy, contrast, and conversion.');

  const isDark = /^#[0-3]/i.test(c.background);
  const heroVisualBg = isDark
    ? `linear-gradient(135deg, ${c.primary}33, ${c.secondary}22)`
    : `linear-gradient(135deg, ${c.primary}18, ${c.accent}18)`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${safeName} — UI/UX Concept</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${encodeURIComponent(t.headingFont)}:wght@600;700;800&family=${encodeURIComponent(t.bodyFont)}:wght@400;500;600;700&display=swap" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    font-family: '${t.bodyFont}', sans-serif;
    background: ${c.background};
    color: ${c.textPrimary};
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
  }
  h1, h2, h3, .brand { font-family: '${t.headingFont}', sans-serif; }
  .wrap { max-width: 1120px; margin: 0 auto; padding: 0 24px; }
  header {
    display: flex; align-items: center; justify-content: space-between;
    padding: 20px 0; border-bottom: 1px solid ${c.border};
  }
  .brand { font-weight: 800; font-size: 1.25rem; display: flex; align-items: center; gap: 10px; }
  .brand-dot { width: 12px; height: 12px; border-radius: 999px; background: ${c.primary}; box-shadow: 0 0 0 4px ${c.primary}33; }
  nav { display: flex; gap: 24px; font-size: 0.92rem; color: ${c.textSecondary}; font-weight: 500; }
  .btn {
    display: inline-flex; align-items: center; justify-content: center;
    padding: 11px 22px; border-radius: 999px; font-weight: 700; font-size: 0.92rem;
    text-decoration: none; border: none; cursor: pointer; transition: transform .18s ease, box-shadow .18s ease;
  }
  .btn-primary { background: ${c.primary}; color: #FFFFFF; box-shadow: ${design.layoutSystem.shadows}; }
  .btn-primary:hover { transform: translateY(-2px); }
  .btn-ghost { background: transparent; color: ${c.textPrimary}; border: 1px solid ${c.border}; }
  .hero {
    text-align: center; max-width: 740px; margin: 0 auto;
    padding: 72px 0 56px;
  }
  .eyebrow {
    display: inline-block; padding: 6px 14px; border-radius: 999px;
    background: ${c.primary}1A; color: ${c.primary}; font-size: 0.8rem; font-weight: 700;
    letter-spacing: 0.04em; text-transform: uppercase; margin-bottom: 16px;
  }
  .hero h1 { font-size: clamp(2.1rem, 4.4vw, 3.3rem); line-height: 1.12; font-weight: ${t.headingWeight}; margin-bottom: 18px; letter-spacing: -0.025em; }
  .hero p { color: ${c.textSecondary}; font-size: 1.08rem; margin: 0 auto 28px; max-width: 580px; }
  .hero-actions { display: flex; gap: 12px; flex-wrap: wrap; justify-content: center; margin-bottom: 22px; }
  .hero-trust { display: flex; gap: 20px; flex-wrap: wrap; justify-content: center; font-size: 0.84rem; font-weight: 600; color: ${c.textSecondary}; }
  .hero-card {
    background: ${c.surface}; border: 1px solid ${c.border}; border-radius: 20px;
    padding: 24px; box-shadow: ${design.layoutSystem.shadows};
  }
  .mock-screen {
    background: ${heroVisualBg}; border: 1px solid ${c.border}; border-radius: 14px;
    padding: 20px; display: flex; flex-direction: column; gap: 14px;
  }
  .mock-bar { display: flex; gap: 6px; }
  .mock-bar span { width: 9px; height: 9px; border-radius: 50%; background: ${c.textSecondary}55; }
  .stat-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  .stat-box { background: ${c.surface}; border: 1px solid ${c.border}; border-radius: 12px; padding: 14px; }
  .stat-num { font-size: 1.4rem; font-weight: 800; color: ${c.primary}; }
  .stat-lbl { font-size: 0.78rem; color: ${c.textSecondary}; }
  .bento {
    display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; padding: 20px 0 64px;
  }
  .bento-card {
    background: ${c.surface}; border: 1px solid ${c.border}; border-radius: 18px;
    padding: 24px; box-shadow: ${design.layoutSystem.shadows};
  }
  .bento-icon {
    width: 40px; height: 40px; border-radius: 12px; display: grid; place-items: center;
    background: ${c.secondary}1F; color: ${c.secondary}; font-weight: 800; margin-bottom: 14px;
  }
  .bento-card h3 { font-size: 1.08rem; margin-bottom: 8px; }
  .bento-card p { font-size: 0.9rem; color: ${c.textSecondary}; }
  @media (max-width: 820px) {
    .hero, .bento { grid-template-columns: 1fr; }
    nav { display: none; }
  }
</style>
</head>
<body>
  <div class="wrap">
    <header>
      <div class="brand"><span class="brand-dot"></span>${safeName}</div>
      <nav><span>Overview</span><span>Features</span><span>Design System</span><span>Pricing</span></nav>
      <a class="btn btn-primary" href="#start">Get Started</a>
    </header>

    <section class="hero">
      <span class="eyebrow">${safeType} • For ${safeAudience}</span>
      <h1>${safeName} — Built for ${safeAudience}.</h1>
      <p>${safeDesc}</p>
      <div class="hero-actions">
        <a class="btn btn-primary" href="#explore">Get Started Free</a>
        <a class="btn btn-ghost" href="#preview">See How It Works</a>
      </div>
      <div class="hero-trust">
        <span>✓ Clean Typography</span>
        <span>✓ Zero Clutter</span>
        <span>✓ Instant Access</span>
      </div>
    </section>

    <section class="bento">
      <div class="bento-card">
        <div class="bento-icon">01</div>
        <h3>Visual Hierarchy</h3>
        <p>Guided eye-flow using ${escapeHtml(t.headingFont)} headings and disciplined 8px spacing rhythm.</p>
      </div>
      <div class="bento-card">
        <div class="bento-icon" style="background:${c.primary}1F; color:${c.primary};">02</div>
        <h3>Color Psychology</h3>
        <p>Balanced ${escapeHtml(c.primary)} primary and ${escapeHtml(c.accent)} accent tuned for ${safeAudience}.</p>
      </div>
      <div class="bento-card">
        <div class="bento-icon" style="background:${c.accent}1F; color:${c.accent};">03</div>
        <h3>Conversion-Ready UX</h3>
        <p>Zero clutter, crisp micro-interactions, and mobile-first responsive breakpoints.</p>
      </div>
    </section>
  </div>
</body>
</html>`;
}

function buildMasterPrompt({ projectName, projectType, targetAudience, description, platform, design }) {
  const c = design.colors;
  const t = design.typography;
  return `Act as a Principal Web & UI/UX Design Director with 30 years of executive experience (Apple, Stripe, Linear, and editorial brand systems).
Design a complete, production-grade ${platform || 'Responsive Web'} experience for "${projectName || 'Untitled Product'}" (${projectType || 'Website & Web App'}) tailored for ${targetAudience || 'modern users'}.

PRODUCT BRIEF:
${description || 'A modern, high-converting digital experience.'}

1. 2026 EXECUTIVE DESIGN THEME & PURE WHITE CANVAS
- Theme: ${design.themeName} — ${design.trendDirection}
- Canvas Rule: Pure crisp WHITE background (#FFFFFF) across the entire page. Generous 72px–80px section padding, 24px grid gaps, crisp 1px hairline borders (${c.border}), maximum 2–3 text lines per card. Show ONLY a single clean Desktop browser mockup (do not cram mobile + desktop together).

2. EXACT COLOR SYSTEM (STRICTLY 2 COLORS ON PURE WHITE)
- Primary Page Background: #FFFFFF (pure white, zero beige/cream tint)
- Subtle Card Surface: ${c.surface} with 1px border ${c.border}
- Headings: ${c.textPrimary} | Body Text: ${c.textSecondary}
- Primary CTA & Links ONLY: ${c.primary} (solid flat pill button with #FFFFFF text — NO gradients, NO glow)

3. TYPOGRAPHY & MONOCHROME ICONOGRAPHY
- Heading Font: "${t.headingFont}" (${t.headingWeight}, tight -0.025em tracking)
- Body Font: "${t.bodyFont}" (16px, 1.65 line-height) — ${t.scaleNote}
- Icons: Crisp 1.5px monochrome Lucide outline icons (18px–20px) in ${c.textPrimary} or ${c.primary}.

4. HERO & PAGE ARCHITECTURE (HUMAN-CRAFTED, NOT AI-LOOKING)
- Clean sticky top white navbar (Logo left, 4 text links center, 1 clean button right).
- Hero: Spacious, uncluttered 2-column or centered layout on pure #FFFFFF with bold crisp black H1, calm 2-line description, 1 primary button, and clean realistic product preview (or natural editorial photo with zero stickers).
- Cards below: Clean white cards with 1px ${c.border} borders, crisp monochrome icons or clean A4 sheet thumbnails.

5. VISUAL PURITY & ARCHITECTURAL DISCIPLINE
- Keep every surface strictly flat #FFFFFF or #F9FAFB with crisp 1px #E5E7EB hairline borders, monochrome 1.5px line icons, and real English UI copy. Zero illustrations, zero decorative corner shapes, zero stickers, zero multi-color gradients.`;
}

function isDarkBg(hex) {
  return /^#[0-3]/i.test(String(hex || ''));
}

function getPagesForType(projectType) {
  const type = String(projectType || '').toLowerCase();
  if (type.includes('mobile')) {
    return [
      { name: '01. Splash & Onboarding Flow', goal: 'Instant emotional hook and 3-step value clarity.', icons: 'Sparkles, ArrowRight, ShieldCheck, CheckCircle2 (2px rounded duotone)' },
      { name: '02. Home Feed & Discovery', goal: 'Thumb-friendly quick actions, search bar, and featured cards.', icons: 'Home, Search, Bell, Star, Flame, ChevronRight (24px touch-safe)' },
      { name: '03. Detail / Action Screen', goal: 'Clear preview, key specs, and sticky bottom primary CTA.', icons: 'Heart, Share2, Download, PlayCircle, Bookmark (outlined + filled active)' },
      { name: '04. User Profile & Settings', goal: 'Saved items, preferences, and clean account controls.', icons: 'User, Settings, Sliders, Lock, HelpCircle, LogOut (minimal 1.75px)' }
    ];
  }
  if (type.includes('saas') || type.includes('dashboard')) {
    return [
      { name: '01. Marketing Landing Page', goal: '3-second value proposition, live product preview, and social proof.', icons: 'Zap, Layers, BarChart3, Shield, ArrowUpRight (crisp 1.5px geometric)' },
      { name: '02. Main Analytics Dashboard', goal: 'KPI summary cards, trend chart, and recent activity table.', icons: 'LayoutDashboard, TrendingUp, Users, Activity, Filter, Calendar' },
      { name: '03. Workspace / Editor View', goal: 'Focused distraction-free canvas with collapsible inspector panel.', icons: 'Wand2, SlidersHorizontal, Eye, Copy, Download, Save' },
      { name: '04. Billing, Plans & Settings', goal: 'Transparent pricing tiers, usage meter, and API key management.', icons: 'CreditCard, Check, KeyRound, BellRing, LockKeyhole' }
    ];
  }
  if (type.includes('e-commerce') || type.includes('store') || type.includes('kids') || type.includes('education')) {
    return [
      { name: '01. Home / Hero Storefront', goal: 'Warm welcoming hero, category pills, and featured collection.', icons: 'Sparkles, BookOpen, Compass, Star, ArrowRight (friendly 2px rounded)' },
      { name: '02. Catalog / Library Grid', goal: 'Fast filtering by age/category, search, and clean 3-column cards.', icons: 'Search, SlidersHorizontal, Grid, Eye, Download, Tag' },
      { name: '03. Product / Worksheet Detail Page', goal: 'Left page-by-page preview gallery, right specs & instant download/buy CTA.', icons: 'FileText, Printer, CheckCircle, Eye, ShoppingBag, ShieldCheck' },
      { name: '04. Resources / Blog & Guides', goal: 'High-readability editorial cards and helpful parent/buyer guides.', icons: 'Newspaper, Clock, Lightbulb, Bookmark, Share2' },
      { name: '05. About, Trust & Contact Page', goal: 'Brand story, FAQ accordion, privacy/coppa trust badges, and contact form.', icons: 'HeartHandshake, HelpCircle, Mail, MessageCircle, Lock' }
    ];
  }
  return [
    { name: '01. Home / Landing Page', goal: 'Immediate 3-second clarity with hero visual, social proof, and primary CTA.', icons: 'Sparkles, ArrowRight, CheckCircle2, ShieldCheck, Globe' },
    { name: '02. Features / Services Page', goal: 'Bento grid showcasing core capabilities with scannable micro-copy.', icons: 'Layers, Cpu, Compass, Zap, BarChart2' },
    { name: '03. Product / Case Study Detail', goal: 'Deep-dive visual showcase, metrics, and conversion callout.', icons: 'Eye, FileCheck, Award, ExternalLink, Download' },
    { name: '04. Pricing & Conversion Page', goal: 'Clear 3-tier comparison with highlighted recommended plan and FAQ.', icons: 'Check, Crown, CreditCard, HelpCircle, Lock' },
    { name: '05. About & Contact Page', goal: 'Human story, team credibility, and frictionless contact form.', icons: 'Users, Mail, MapPin, Phone, Send' }
  ];
}

function buildPagePrompts({ projectName, projectType, platform, targetAudience, description, design }) {
  const c = design.colors;
  const t = design.typography;
  const pages = getPagesForType(projectType);
  const name = projectName || 'My Digital Product';
  const audience = targetAudience || 'modern users';
  const desc = description || 'A modern, high-converting digital experience.';

  return pages.map((pg, idx) => {
    const bg = idx % 2 === 0 ? c.background : c.surface;
    const cardBg = idx % 2 === 0 ? c.surface : c.background;
    const pageColorNote = `60% BG ${bg} • 30% Card ${cardBg} • 10% CTA ${c.primary} • Accent ${c.accent}`;

    const prompt = `[PAGE: ${pg.name}] — ${name} (${projectType || 'Web App'})
Audience: ${audience} | Goal: ${pg.goal}

1. EXECUTIVE EDITORIAL STYLE (STRIPE / LINEAR / MONTESSORI GRADE)
- Style: ${design.themeName} (${design.trendDirection})
- Whitespace & Discipline: Generous 72px–80px section padding, 24px card gaps, crisp 1px hairline borders (${c.border}), max 2–3 data points per card.

2. EXACT TEXT vs BACKGROUND CONTRAST (WCAG AA/AAA SAFE)
- Page Background (60%): ${bg} -> Heading Text: ${c.textPrimary} | Body Text: ${c.textSecondary}
- Card Surface (30%): ${cardBg} (1px border ${c.border}) -> Card Title: ${c.textPrimary} | Card Body: ${c.textSecondary}
- Primary Button (10%): ${c.primary} -> Button Text: #FFFFFF (clean solid pill, no glow)
- Subtle Tag: ${c.primary}12 (light tint) -> Text: ${c.primary} (strictly 2 brand colors max, no rainbow pastels)

3. HERO SECTION & TYPOGRAPHIC COMPOSITION (NO HERO PICTURE)
- Layout: Clean centered typographic Hero (max-width 740px, 72px top/bottom padding) on pure ${bg} canvas — NO hero photo, NO cartoon mascot, NO floating sticker badges.
- Hierarchy: Minimal eyebrow label + bold 2-line H1 (${t.headingFont}, 48px–56px, ${c.textPrimary}, tight -0.025em tracking) + concise 2-line subtext (${c.textSecondary}) + 1 Primary CTA + 1 Ghost CTA.

4. ICONOGRAPHY & STRICT NEGATIVE RULES (CRITICAL)
- Icons: ${pg.icons} — monochrome 1.5px Lucide outline icons (20px) in ${c.primary} or ${c.textPrimary}.
- STRICTLY AVOID: NO doodle burst lines, NO hand-drawn underlines/squiggles, NO cartoon animals or clipart, NO emojis, NO rainbow pastel boxes, NO stickers over images.
- Copy: Realistic, mature, trustworthy English UI copy for "${name}" (${desc}).`;

    return {
      pageName: pg.name,
      goal: pg.goal,
      iconSet: pg.icons,
      colorGuide: pageColorNote,
      swatches: [bg, cardBg, c.primary, c.secondary, c.accent],
      prompt
    };
  });
}

function buildShortBlueprint({ projectName, projectType, targetAudience, description, design }) {
  const c = design.colors;
  const t = design.typography;
  const name = projectName || 'My Brand';
  const topic = description || `${projectType || 'Website'} for ${targetAudience || 'modern users'}`;
  const ref = /kid|school|learn|education|parent|worksheet/i.test(`${name} ${topic}`)
    ? 'Scholastic, Oxford University Press, and Kumon'
    : /shop|store|fashion|jewel|food|cafe/i.test(`${name} ${topic}`)
      ? 'Apple Store & Aesop'
      : 'Stripe & Linear';

  const isKidsPub = /kid|school|learn|education|parent|worksheet/i.test(`${name} ${topic}`);
  const gridDesc = isKidsPub
    ? '3. Workbook Catalog Grid: 3 crisp #FFFFFF cards with 1px #E5E7EB borders; each card shows a realistic flat-lay A4 printed workbook cover & tracing page thumbnail, a small "Ages 3–6 • 30 Pages" pill, bold title, and a clean "Download Free PDF" button.'
    : '3. 3-Column Product Grid: 3 identical #FFFFFF cards with 1px #E5E7EB borders, each containing a clean white rectangular A4 document preview, a short black title, and a 1-line gray caption.';

  return `Ultra-minimalist, major educational publisher desktop website UI (1440px) for "${name}" — ${topic}.
Aesthetic: ${ref} digital publishing standard — authoritative, trustworthy, parent-friendly, pure solid #FFFFFF white background everywhere.
Color Discipline: Strictly #FFFFFF background, #F9FAFB card surfaces with 1px #E5E7EB borders, #111827 ink black headings, #4B5563 slate text, and ONE deep publishing blue (${c.primary}) for primary buttons.
Typography & Icons: Clean editorial sans-serif ("${t.headingFont}" & "${t.bodyFont}"), generous 80px whitespace, thin 1.5px monochrome outline icons only.
Exact 4-Section Structure:
1. Publisher Navbar: Clean geometric "${name}" logo on left, 4 plain links (Workbooks, By Age, Subjects, Free PDFs) in center, 1 solid ${c.primary} button on right.
2. Editorial Hero: Centered or clean 50/50 split on pure #FFFFFF — bold 2-line black headline, 2-line parent-focused subheadline, 1 solid ${c.primary} CTA button, and 1 clean flat-lay A4 printed workbook sample on the right (zero background clutter).
${gridDesc}
4. Minimal Publisher Footer: Clean 3-column directory (Catalog, Resources, Policies) separated by a 1px #E5E7EB top line.`;
}

function buildFallbackDesign(input) {
  const arch = pickArchetype(`${input.projectName} ${input.projectType} ${input.description}`, input.stylePreference);
  const design = {
    themeName: arch.themeName,
    trendDirection: arch.trendDirection,
    rationale: arch.rationale,
    colors: arch.colors,
    typography: arch.typography,
    layoutSystem: arch.layoutSystem,
    sections: [
      { name: 'Hero & Value Proposition', purpose: 'Immediate 3-second clarity with primary CTA and product preview.' },
      { name: 'Bento Feature Showcase', purpose: 'Scannable modular cards highlighting core benefits.' },
      { name: 'Social Proof & Trust Signals', purpose: 'Verified metrics, testimonials, and clean security/quality badges.' },
      { name: 'Conversion Footer & Action Bar', purpose: 'Frictionless final call-to-action with clean navigation.' }
    ]
  };
  design.shortBlueprint = buildShortBlueprint({ ...input, design });
  design.masterPrompt = buildMasterPrompt({ ...input, design });
  design.pagePrompts = buildPagePrompts({ ...input, design });
  design.liveHtml = buildLiveHtmlMockup({ ...input, design });
  return {
    source: 'veteran-engine-offline',
    modelUsed: 'Atelier-30 Built-in Design Engine (No API Key Needed)',
    design
  };
}

function buildPremiumAppUi(input) {
  const appName = String(input.appName || 'FocusLedger').trim();
  const category = String(input.category || 'Productivity & Finance').trim();
  const desc = String(input.description || 'Track daily tasks and finances cleanly').trim();
  const isDark = input.surfaceMode === 'dark';

  const arch = pickArchetype(`${appName} ${category} ${desc}`, isDark ? 'dark' : 'minimal');
  const bg = isDark ? '#0B0F19' : '#FFFFFF';
  const surface = isDark ? '#131A2A' : '#F8FAFC';
  const border = isDark ? '#1F2937' : '#E2E8F0';
  const text1 = isDark ? '#F8FAFC' : '#0F172A';
  const text2 = isDark ? '#94A3B8' : '#475569';
  const accent = arch.colors.primary || '#1D4ED8';

  const isKids = /kid|child|school|learn|worksheet|nursery|study/i.test(`${appName} ${category} ${desc}`);
  const isFin = /pay|money|bank|expense|tax|finance|invest|wallet|ledger/i.test(`${appName} ${category} ${desc}`);

  const copy = isKids ? {
    s1Sub: 'Tuesday, 15 Dec',
    s1Title: 'Daily Practice',
    heroKicker: 'THIS WEEK',
    heroVal: '4 / 5 Sheets',
    heroNote: '18 min average session',
    heroBtn: 'Open Next Sheet',
    q1Title: 'Tracing Lines', q1Meta: '12 pages',
    q2Title: 'Phonics A–Z', q2Meta: '26 cards',
    row1: 'Number Tracing (1–10)', row1Sub: 'Completed • 8m', row1Val: '100%',
    row2: '2D Shapes Matching', row2Sub: 'In progress • 4/6', row2Val: '66%',
    row3: 'Coloring Motor Pack', row3Sub: 'Saved offline', row3Val: 'Ready',
    s2Title: 'Worksheet Library',
    s2Tabs: ['All Packs', 'Tracing', 'Printed'],
    s3Title: 'Progress & Print',
    s3Stat: '24 Sheets Printed'
  } : isFin ? {
    s1Sub: 'December 2026',
    s1Title: 'Cashflow',
    heroKicker: 'NET BALANCE',
    heroVal: '₹48,250',
    heroNote: '+₹6,420 vs last month',
    heroBtn: 'Record Entry',
    q1Title: 'Send Invoice', q1Meta: '3 pending',
    q2Title: 'Tax Reserve', q2Meta: '15% auto',
    row1: 'Client Retainer — Studio', row1Sub: 'Today, 10:15 AM', row1Val: '+₹18,000',
    row2: 'Cloud Hosting (Render)', row2Sub: 'Yesterday', row2Val: '-₹1,450',
    row3: 'Print Supplies', row3Sub: '12 Dec', row3Val: '-₹820',
    s2Title: 'Transactions',
    s2Tabs: ['All', 'Income', 'Expenses'],
    s3Title: 'Monthly Controls',
    s3Stat: '₹12,500 Saved'
  } : {
    s1Sub: 'Today, 15 Dec',
    s1Title: appName,
    heroKicker: 'ACTIVE FOCUS',
    heroVal: '3 Tasks Left',
    heroNote: '2 completed before noon',
    heroBtn: 'Start Session',
    q1Title: 'Quick Note', q1Meta: 'Voice or text',
    q2Title: 'Schedule', q2Meta: '2 reminders',
    row1: 'Review Q4 Production Plan', row1Sub: 'Due 4:00 PM', row1Val: 'High',
    row2: 'Approve Design Tokens', row2Sub: 'Completed • 11:20 AM', row2Val: 'Done',
    row3: 'Client Follow-up Call', row3Sub: 'Tomorrow, 10:00 AM', row3Val: 'Queued',
    s2Title: 'All Items',
    s2Tabs: ['Active', 'Scheduled', 'Archive'],
    s3Title: 'Preferences',
    s3Stat: '92% On-Time Rate'
  };

  const veteranPrompt = `You are a Principal Mobile App UI/UX Designer with 25 years of experience shipping Apple Design Award, Linear, Wise, and Stripe-caliber apps.

Design a **3-Screen Mobile App UI** for **"${appName}"** (${category}):
Brief: ${desc}

### ANTI-AI-SLOP COPY & VISUAL RULES (NON-NEGOTIABLE):
1. **NO AI BUZZWORDS:** NEVER write "Unleash", "Elevate", "Revolutionize", "Seamless", "Next-Gen", "Unlock your potential", "Empower", or "Welcome back, User!". Use short, concrete, human language (2–4 words per button/heading, real tabular numbers).
2. **NO EMOJIS IN FUNCTIONAL UI:** Use ONLY crisp 1.5px monochrome outline SVG icons (20px×20px).
3. **DISCIPLINED 60/30/10 COLOR SYSTEM:**
   - Canvas: ${bg} (60%)
   - Card Surface: ${surface} with 1px solid ${border} hairline borders (30%)
   - Single Brand Accent: ${accent} (10% — used ONLY on primary CTA, active tab, and key metric)
   - Text Ink: ${text1} (primary), ${text2} (muted metadata)
4. **8PT SPATIAL GRID & TYPOGRAPHY:**
   - Font: Inter / SF Pro Display (` + '`font-variant-numeric: tabular-nums`' + ` for all numbers).
   - Outer padding: 20px. Card padding: 16px. Card radius: 16px. Button radius: 12px. Touch targets: min 44px height.
   - NO heavy drop shadows, NO neon gradients, NO floating stickers.

### EXACT 3 SCREENS TO BUILD:
- **Screen 1 (${copy.s1Title}):** Top date + title, 1 high-clarity summary card (${copy.heroKicker}: ${copy.heroVal}) with 1 solid ${accent} CTA ("${copy.heroBtn}"), 2 clean side-by-side quick-action cards, 3-row activity list, and a 4-item bottom tab bar.
- **Screen 2 (${copy.s2Title}):** Search input, 3-tab segmented control (${copy.s2Tabs.join(' | ')}), and clean scannable list cards with status pills and chevron affordances.
- **Screen 3 (${copy.s3Title}):** Clean weekly bar chart (${copy.s3Stat}), 4 crisp iOS-style setting rows with toggles, and a clean export/sync button.`;

  const heroGrad = isDark
    ? 'linear-gradient(135deg, #4338CA 0%, #0EA5E9 100%)'
    : 'linear-gradient(135deg, #2563EB 0%, #06B6D4 100%)';
  const tilePalette = [
    { bg: isDark ? '#1E1B4B' : '#EEF2FF', bd: isDark ? '#3730A3' : '#C7D2FE', ic: '#4F46E5' },
    { bg: isDark ? '#431407' : '#FFF7ED', bd: isDark ? '#9A3412' : '#FED7AA', ic: '#EA580C' },
    { bg: isDark ? '#064E3B' : '#ECFDF5', bd: isDark ? '#065F46' : '#A7F3D0', ic: '#059669' },
    { bg: isDark ? '#500724' : '#FDF2F8', bd: isDark ? '#9D174D' : '#FBCFE8', ic: '#DB2777' }
  ];

  const screensHtml = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${appName} — Colorful 25-Yr Veteran Mobile App UI</title>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap" rel="stylesheet" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
    background: ${isDark ? '#050811' : '#E2E8F0'};
    color: ${text1};
    padding: 28px 18px;
    font-variant-numeric: tabular-nums;
  }
  .stage { max-width: 1220px; margin: 0 auto; display: flex; flex-wrap: wrap; justify-content: center; gap: 28px; }
  .phone {
    width: 360px; height: 740px; background: ${bg}; border-radius: 42px;
    border: 8px solid ${isDark ? '#1E293B' : '#0F172A'};
    box-shadow: 0 24px 60px rgba(15, 23, 42, 0.24);
    display: flex; flex-direction: column; overflow: hidden;
  }
  .notch { width: 110px; height: 22px; background: ${isDark ? '#1E293B' : '#0F172A'}; border-radius: 0 0 14px 14px; margin: 0 auto; }
  .statusbar { display: flex; justify-content: space-between; padding: 6px 22px 0; font-size: 11px; font-weight: 700; color: ${text2}; }
  .scr-body { flex: 1; padding: 14px 18px; overflow-y: auto; display: flex; flex-direction: column; gap: 13px; }
  .kicker { font-size: 11px; font-weight: 800; letter-spacing: 0.08em; color: ${text2}; text-transform: uppercase; }
  .h1 { font-size: 23px; font-weight: 800; letter-spacing: -0.02em; color: ${text1}; margin-top: 2px; }
  .hero-card {
    background: ${heroGrad}; color: #FFFFFF; border-radius: 22px; padding: 18px;
    box-shadow: 0 12px 26px rgba(37, 99, 235, 0.28);
  }
  .hero-card .kicker { color: rgba(255,255,255,0.82); }
  .hero-val { font-size: 28px; font-weight: 800; letter-spacing: -0.02em; margin: 6px 0 4px; color: #FFFFFF; }
  .hero-note { font-size: 12px; color: rgba(255,255,255,0.88); margin-bottom: 14px; }
  .cta {
    width: 100%; padding: 12px; border-radius: 14px; border: none;
    background: #FFFFFF; color: #1E40AF; font-size: 14px; font-weight: 800;
    border-bottom: 3px solid #CBD5E1; cursor: pointer;
  }
  .cta-solid {
    width: 100%; padding: 12px; border-radius: 14px; border: none;
    background: #2563EB; color: #FFFFFF; font-size: 14px; font-weight: 800;
    border-bottom: 3px solid #1D4ED8; cursor: pointer;
  }
  .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  .tile { border-radius: 18px; padding: 14px; border: 1.5px solid transparent; }
  .ic-pill { width: 38px; height: 38px; border-radius: 12px; display: flex; align-items: center; justify-content: center; background: #FFFFFF; box-shadow: 0 2px 6px rgba(0,0,0,0.06); }
  .tile-t { font-size: 13px; font-weight: 800; color: ${text1}; margin-top: 10px; }
  .tile-m { font-size: 11px; color: ${text2}; margin-top: 2px; font-weight: 600; }
  .list-card {
    background: ${surface}; border: 1px solid ${border}; border-radius: 16px;
    padding: 12px 14px; display: flex; align-items: center; justify-content: space-between; gap: 10px;
  }
  .row-t { font-size: 13px; font-weight: 700; color: ${text1}; }
  .row-s { font-size: 11px; color: ${text2}; margin-top: 2px; }
  .row-v { font-size: 11px; font-weight: 800; padding: 4px 9px; border-radius: 999px; background: #DBEAFE; color: #1D4ED8; white-space: nowrap; }
  .seg { display: grid; grid-template-columns: repeat(3, 1fr); background: ${surface}; border: 1px solid ${border}; border-radius: 12px; padding: 4px; gap: 4px; }
  .seg div { text-align: center; padding: 7px 4px; font-size: 12px; font-weight: 700; border-radius: 9px; color: ${text2}; }
  .seg div.on { background: #2563EB; color: #FFFFFF; }
  .search-bar { background: ${surface}; border: 1px solid ${border}; border-radius: 12px; padding: 10px 12px; font-size: 12px; color: ${text2}; display: flex; align-items: center; gap: 8px; }
  .bars { display: flex; align-items: flex-end; justify-content: space-between; height: 92px; gap: 8px; padding-top: 10px; }
  .bar-col { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 6px; height: 100%; justify-content: flex-end; }
  .bar { width: 100%; border-radius: 8px; }
  .bar-lbl { font-size: 10px; color: rgba(255,255,255,0.85); font-weight: 700; }
  .tabbar { height: 62px; border-top: 1px solid ${border}; background: ${bg}; display: grid; grid-template-columns: repeat(4, 1fr); align-items: center; padding: 0 8px; }
  .tab { display: flex; flex-direction: column; align-items: center; gap: 3px; font-size: 10px; font-weight: 700; color: ${text2}; }
  .tab.on { color: #2563EB; }
  svg.ic { width: 18px; height: 18px; stroke: currentColor; fill: none; stroke-width: 1.9; stroke-linecap: round; stroke-linejoin: round; }
</style>
</head>
<body>
<div class="stage">
  <!-- SCREEN 1: HOME -->
  <div class="phone">
    <div class="notch"></div>
    <div class="statusbar"><span>9:41</span><span>5G • 100%</span></div>
    <div class="scr-body">
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <div><div class="kicker">${copy.s1Sub}</div><div class="h1">${copy.s1Title}</div></div>
        <div style="padding:6px 12px; border-radius:999px; background:#FEF3C7; color:#B45309; font-size:12px; font-weight:800;">5 Day Streak</div>
      </div>
      <div class="hero-card">
        <div class="kicker">${copy.heroKicker}</div>
        <div class="hero-val">${copy.heroVal}</div>
        <div class="hero-note">${copy.heroNote}</div>
        <button class="cta">${copy.heroBtn}</button>
      </div>
      <div class="grid2">
        <div class="tile" style="background:${tilePalette[0].bg}; border-color:${tilePalette[0].bd};">
          <div class="ic-pill"><svg class="ic" style="color:${tilePalette[0].ic}" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 12h8M12 8v8"/></svg></div>
          <div class="tile-t">${copy.q1Title}</div>
          <div class="tile-m">${copy.q1Meta}</div>
        </div>
        <div class="tile" style="background:${tilePalette[1].bg}; border-color:${tilePalette[1].bd};">
          <div class="ic-pill"><svg class="ic" style="color:${tilePalette[1].ic}" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg></div>
          <div class="tile-t">${copy.q2Title}</div>
          <div class="tile-m">${copy.q2Meta}</div>
        </div>
      </div>
      <div class="kicker" style="margin-top:2px;">RECENT ACTIVITY</div>
      <div class="list-card"><div><div class="row-t">${copy.row1}</div><div class="row-s">${copy.row1Sub}</div></div><div class="row-v" style="background:#DCFCE7; color:#15803D;">${copy.row1Val}</div></div>
      <div class="list-card"><div><div class="row-t">${copy.row2}</div><div class="row-s">${copy.row2Sub}</div></div><div class="row-v" style="background:#FEF3C7; color:#B45309;">${copy.row2Val}</div></div>
      <div class="list-card"><div><div class="row-t">${copy.row3}</div><div class="row-s">${copy.row3Sub}</div></div><div class="row-v">${copy.row3Val}</div></div>
    </div>
    <div class="tabbar">
      <div class="tab on"><svg class="ic" viewBox="0 0 24 24"><path d="M3 10l9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>Home</div>
      <div class="tab"><svg class="ic" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h10"/></svg>Library</div>
      <div class="tab"><svg class="ic" viewBox="0 0 24 24"><path d="M4 19V9M10 19V5M16 19v-7M22 19v-4"/></svg>Stats</div>
      <div class="tab"><svg class="ic" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>Account</div>
    </div>
  </div>

  <!-- SCREEN 2: LIBRARY / WORKFLOW -->
  <div class="phone">
    <div class="notch"></div>
    <div class="statusbar"><span>9:41</span><span>5G • 100%</span></div>
    <div class="scr-body">
      <div class="h1">${copy.s2Title}</div>
      <div class="search-bar"><svg class="ic" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>Search packs or lessons...</div>
      <div class="seg">
        <div class="on">${copy.s2Tabs[0]}</div>
        <div>${copy.s2Tabs[1]}</div>
        <div>${copy.s2Tabs[2]}</div>
      </div>
      <div class="grid2">
        <div class="tile" style="background:${tilePalette[2].bg}; border-color:${tilePalette[2].bd};"><div class="tile-t">${copy.row1}</div><div class="tile-m">${copy.row1Sub}</div></div>
        <div class="tile" style="background:${tilePalette[3].bg}; border-color:${tilePalette[3].bd};"><div class="tile-t">${copy.row2}</div><div class="tile-m">${copy.row2Sub}</div></div>
      </div>
      <div class="list-card"><div><div class="row-t">${copy.row3}</div><div class="row-s">${copy.row3Sub}</div></div><div class="row-v" style="background:#DCFCE7; color:#15803D;">${copy.row3Val}</div></div>
      <div style="background:${surface}; border:1px solid ${border}; border-radius:18px; padding:16px; margin-top:auto;">
        <div class="kicker">READY TO USE</div>
        <div style="font-size:13px; color:${text2}; margin:6px 0 12px;">All items organized cleanly for instant access.</div>
        <button class="cta-solid">Open Selected</button>
      </div>
    </div>
    <div class="tabbar">
      <div class="tab"><svg class="ic" viewBox="0 0 24 24"><path d="M3 10l9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>Home</div>
      <div class="tab on"><svg class="ic" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h10"/></svg>Library</div>
      <div class="tab"><svg class="ic" viewBox="0 0 24 24"><path d="M4 19V9M10 19V5M16 19v-7M22 19v-4"/></svg>Stats</div>
      <div class="tab"><svg class="ic" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>Account</div>
    </div>
  </div>

  <!-- SCREEN 3: INSIGHTS & CONTROLS -->
  <div class="phone">
    <div class="notch"></div>
    <div class="statusbar"><span>9:41</span><span>5G • 100%</span></div>
    <div class="scr-body">
      <div class="h1">${copy.s3Title}</div>
      <div class="hero-card" style="background:linear-gradient(135deg,#7C3AED 0%,#EC4899 100%);">
        <div class="kicker">WEEKLY ACTIVITY</div>
        <div class="hero-val" style="font-size:22px;">${copy.s3Stat}</div>
        <div class="bars">
          <div class="bar-col"><div class="bar" style="height:45%; background:rgba(255,255,255,0.4);"></div><div class="bar-lbl">M</div></div>
          <div class="bar-col"><div class="bar" style="height:82%; background:#FFFFFF;"></div><div class="bar-lbl">T</div></div>
          <div class="bar-col"><div class="bar" style="height:55%; background:rgba(255,255,255,0.45);"></div><div class="bar-lbl">W</div></div>
          <div class="bar-col"><div class="bar" style="height:92%; background:#FFFFFF;"></div><div class="bar-lbl">T</div></div>
          <div class="bar-col"><div class="bar" style="height:64%; background:rgba(255,255,255,0.5);"></div><div class="bar-lbl">F</div></div>
          <div class="bar-col"><div class="bar" style="height:38%; background:rgba(255,255,255,0.35);"></div><div class="bar-lbl">S</div></div>
          <div class="bar-col"><div class="bar" style="height:50%; background:rgba(255,255,255,0.45);"></div><div class="bar-lbl">S</div></div>
        </div>
      </div>
      <div class="kicker">CONTROLS</div>
      <div class="list-card"><div><div class="row-t">Offline Sync</div><div class="row-s">Keep latest data on device</div></div><div class="row-v" style="background:#DCFCE7; color:#15803D;">ON</div></div>
      <div class="list-card"><div><div class="row-t">Daily Reminder</div><div class="row-s">8:00 PM local time</div></div><div class="row-v" style="background:#FEF3C7; color:#B45309;">8 PM</div></div>
      <div class="list-card"><div><div class="row-t">App Lock (PIN)</div><div class="row-s">Require 4-digit passcode</div></div><div class="row-v">Active</div></div>
    </div>
    <div class="tabbar">
      <div class="tab"><svg class="ic" viewBox="0 0 24 24"><path d="M3 10l9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>Home</div>
      <div class="tab"><svg class="ic" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h10"/></svg>Library</div>
      <div class="tab on"><svg class="ic" viewBox="0 0 24 24"><path d="M4 19V9M10 19V5M16 19v-7M22 19v-4"/></svg>Stats</div>
      <div class="tab"><svg class="ic" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>Account</div>
    </div>
  </div>
</div>
</body>
</html>`;

  return {
    themeName: arch.themeName,
    antiAiRules: [
      'Zero AI buzzwords (no "Unleash", "Elevate", "Revolutionize", "Seamless")',
      'Zero emojis inside buttons or navigation',
      'Strict 60/30/10 color ratio + 1px hairline borders',
      '1.5px monochrome outline icons + tabular-nums alignment'
    ],
    veteranPrompt,
    screensHtml
  };
}

function pickTopicThemeProfile(text, isDark) {
  const t = String(text || '').toLowerCase();
  if (/tet|tat|te tat|htat|gpsc|gsssb|talati|clerk|police|constable|upsc|ssc|rrb|neet|jee|board|exam|bharti|mcq|mock|syllabus|govt|gov|government|goverment|sarkari|anganwadi|competitive|test series/i.test(t)) {
    return {
      themeName: 'Academic Authority & Exam Focus (Unacademy + Testbook)',
      rationale: 'Government exam & TET/TAT aspirants need calm, high-trust academic clarity: deep Royal Navy & Saffron/Gold accents, Plus Jakarta Sans/Inter typography, crisp MCQ cards, and distraction-free timer/progress dashboards.',
      bg: isDark ? '#0B1220' : '#F6F8FC',
      cardBg: isDark ? '#131E33' : '#FFFFFF',
      border: isDark ? '#24324D' : '#E2E8F0',
      text1: isDark ? '#F8FAFC' : '#0F172A',
      text2: isDark ? '#94A3B8' : '#475569',
      accent: '#1D4ED8',
      heroGrad: 'linear-gradient(135deg, #0F2A56 0%, #1D4ED8 100%)',
      statsGrad: 'linear-gradient(135deg, #065F46 0%, #059669 100%)',
      headingFont: 'Plus Jakarta Sans',
      bodyFont: 'Inter',
      radiusCard: '16px',
      tiles: [
        'Royal Navy: bg #EFF6FF, border #BFDBFE, icon #1D4ED8',
        'Success Emerald: bg #ECFDF5, border #A7F3D0, icon #059669',
        'Merit Gold: bg #FFFBEB, border #FDE68A, icon #D97706',
        'Alert Coral: bg #FEF2F2, border #FECACA, icon #DC2626'
      ],
      screens: [
        'Screen 1 — Exam Goal & Track Picker: Clean subject/exam selector (TET 1, TET 2, TAT, GPSC, Talati), language toggle (Gujarati/English), and "Start Prep" button.',
        'Screen 2 — Aspirant Study Home: Today Target hero card (Streak + Accuracy %), 2x2 quick tiles (Daily MCQ, Mock Tests, Old Papers, Current Affairs), and Continue Reading row.',
        'Screen 3 — Syllabus & Notes Library: Subject-wise cards (Child Dev, Gujarati, Math, GK, History) with completion bars, PDF notes badge, and search/filter chips.',
        'Screen 4 — Live Timed MCQ Quiz (Core Screen): Crisp question card, 4 clean selectable options A/B/C/D, countdown timer pill, bookmark icon, and instant explanation toggle.',
        'Screen 5 — Result, Rank & Weak-Topic Stats: Score ring, Accuracy/Speed metrics, 7-day study bar chart, and Subject Accuracy breakdown.',
        'Screen 6 — Saved PDFs, Alerts & Profile: Downloaded materials, Exam Notification alerts, Daily Reminder toggle, and subscription status.'
      ]
    };
  }
  if (/kid|child|nursery|school|learn|worksheet|baby|toy|story|cartoon|abc|math|phonics|play/i.test(t)) {
    return {
      themeName: 'Joyful Montessori Playbook (Kids Colorful)',
      rationale: 'Kids & Preschool apps need warm cream backgrounds (#FFFDF7), rounded Fredoka/Nunito typography, bubbly 24px cards, and cheerful primary/pastel colors (Sky, Sunny, Mint, Berry) that feel playful yet crystal-clear.',
      bg: isDark ? '#0F172A' : '#FFFDF7',
      cardBg: isDark ? '#1E293B' : '#FFFFFF',
      border: isDark ? '#334155' : '#E2E8F0',
      text1: isDark ? '#F8FAFC' : '#0F172A',
      text2: isDark ? '#CBD5E1' : '#475569',
      accent: '#0284C7',
      heroGrad: 'linear-gradient(135deg, #0EA5E9 0%, #10B981 100%)',
      statsGrad: 'linear-gradient(135deg, #F59E0B 0%, #EC4899 100%)',
      headingFont: 'Fredoka',
      bodyFont: 'Nunito',
      radiusCard: '22px',
      tiles: [
        'Sunny Yellow: bg #FEF3C7, border #FDE68A, icon #D97706',
        'Sky Blue: bg #E0F2FE, border #BAE6FD, icon #0284C7',
        'Mint Green: bg #DCFCE7, border #BBF7D0, icon #16A34A',
        'Coral Berry: bg #FCE7F3, border #FBCFE8, icon #DB2777'
      ],
      screens: [
        'Screen 1 — Child Profile & Age Selector: Friendly avatar picker, age-group pills (2-3, 4-5, 6-7 yrs), and big tactile "Start Learning" button.',
        'Screen 2 — Playful Home Hub: Daily Adventure hero card, 2x2 colorful Subject Worlds (ABCs, Numbers, Shapes, Coloring) with large rounded touch targets and star count.',
        'Screen 3 — Activity & Worksheet Library: Visual grid of packs with age badges, page counts, search bar, and "Play" / "Print PDF" chips.',
        'Screen 4 — Interactive Learning Canvas (Core Screen): Live interactive tracing/matching/quiz card with big visual prompts, audio-hint toggle, and Next/Check button.',
        'Screen 5 — Sticker & Star Rewards: Colorful trophy shelf, 7-day practice bar chart, and unlocked star badges.',
        'Screen 6 — Parent Corner & Controls: Simple math-gate header, printable A4 PDF export, sound effects toggle, and offline pack manager.'
      ]
    };
  }
  if (/pay|money|bank|finance|expense|tax|crypto|invest|wallet|ledger|fintech|budget/i.test(t)) {
    return {
      themeName: 'Executive Fintech Precision (Wise + Stripe)',
      rationale: 'Finance apps require institutional trust: cool slate surfaces, deep Indigo-to-Emerald accents, Space Grotesk/Inter typography, and strict tabular numerals.',
      bg: isDark ? '#0B0F19' : '#F8FAFC',
      cardBg: isDark ? '#131A2A' : '#FFFFFF',
      border: isDark ? '#1F2937' : '#E2E8F0',
      text1: isDark ? '#F8FAFC' : '#0F172A',
      text2: isDark ? '#94A3B8' : '#475569',
      accent: '#1D4ED8',
      heroGrad: 'linear-gradient(135deg, #1E3A8A 0%, #0F766E 100%)',
      statsGrad: 'linear-gradient(135deg, #312E81 0%, #2563EB 100%)',
      headingFont: 'Space Grotesk',
      bodyFont: 'Inter',
      radiusCard: '16px',
      tiles: [
        'Cobalt Blue: bg #EFF6FF, border #BFDBFE, icon #1D4ED8',
        'Emerald Growth: bg #ECFDF5, border #A7F3D0, icon #059669',
        'Amber Reserve: bg #FFFBEB, border #FDE68A, icon #B45309',
        'Cool Slate: bg #F1F5F9, border #CBD5E1, icon #334155'
      ],
      screens: [
        'Screen 1 — Quick PIN / Biometric Lock: Clean brand mark, 4-dot passcode keypad, and instant unlock into Dashboard.',
        'Screen 2 — Cashflow Home: Net Balance hero card with Income vs Expense pills, quick "+ Add Entry" CTA, and Today Transactions list.',
        'Screen 3 — Budgets & Categories: Searchable ledger, filter tabs (All | Income | Expenses), and category budget progress bars with alert thresholds.',
        'Screen 4 — 1-Tap Add Entry Sheet: Clean amount input, category icon chips (Food, Rent, Travel, Salary), date picker, and Save button.',
        'Screen 5 — Monthly Analytics & Tax: Weekly/monthly cashflow bar chart, top spending categories, and Net Savings Rate.',
        'Screen 6 — Accounts, Export & Security: Currency selector, CSV/PDF statement export, auto-backup toggle, and PIN settings.'
      ]
    };
  }
  if (/health|fit|yoga|gym|medit|doctor|medical|clinic|sleep|wellness|diet/i.test(t)) {
    return {
      themeName: 'Calm Botanical Vitality (Headspace + Apple Health)',
      rationale: 'Health & Wellness apps feel best on warm ivory (#FAF9F6) with organic Sage, Terracotta, and Lavender tints that reduce stress and invite daily habits.',
      bg: isDark ? '#0F172A' : '#FAF9F6',
      cardBg: isDark ? '#1E293B' : '#FFFFFF',
      border: isDark ? '#334155' : '#E7E5E4',
      text1: isDark ? '#F8FAFC' : '#1C1917',
      text2: isDark ? '#94A3B8' : '#57534E',
      accent: '#0D9488',
      heroGrad: 'linear-gradient(135deg, #0D9488 0%, #10B981 100%)',
      statsGrad: 'linear-gradient(135deg, #EA580C 0%, #F59E0B 100%)',
      headingFont: 'Plus Jakarta Sans',
      bodyFont: 'Inter',
      radiusCard: '20px',
      tiles: [
        'Botanical Sage: bg #ECFDF5, border #A7F3D0, icon #059669',
        'Warm Terracotta: bg #FFF7ED, border #FED7AA, icon #EA580C',
        'Calm Lavender: bg #F5F3FF, border #DDD6FE, icon #7C3AED',
        'Clear Sky: bg #F0F9FF, border #BAE6FD, icon #0284C7'
      ],
      screens: [
        'Screen 1 — Daily Goal & Focus Setup: Choose daily target (15m / 30m / 45m) and primary wellness goal chips.',
        'Screen 2 — Vitality Home: Today progress ring hero card, quick-log tiles (Water, Sleep, Walk, Breath), and next scheduled session.',
        'Screen 3 — Guided Sessions Library: Filterable routines by duration and intensity with clean preview cards.',
        'Screen 4 — Live Session / Timer Player: Large clean countdown timer, Play/Pause tactile button, and step-by-step breathing/exercise cues.',
        'Screen 5 — Weekly Wellness Trends: 7-day consistency bar chart, streak counter, and sleep/activity averages.',
        'Screen 6 — Reminders & Preferences: Morning/evening reminder toggles, unit settings (kg/km), and health sync.'
      ]
    };
  }
  if (/food|shop|store|order|recipe|restaurant|cafe|fashion|beauty|commerce|delivery/i.test(t)) {
    return {
      themeName: 'Vibrant Editorial Commerce (Airbnb + Swiggy)',
      rationale: 'Food & Shopping apps thrive on crisp white photography canvases paired with appetizing Coral, Saffron, and Basil accents that drive quick taps.',
      bg: isDark ? '#111827' : '#FFFFFF',
      cardBg: isDark ? '#1F2937' : '#F8FAFC',
      border: isDark ? '#374151' : '#E2E8F0',
      text1: isDark ? '#F9FAFB' : '#0F172A',
      text2: isDark ? '#9CA3AF' : '#475569',
      accent: '#E11D48',
      heroGrad: 'linear-gradient(135deg, #F97316 0%, #E11D48 100%)',
      statsGrad: 'linear-gradient(135deg, #EA580C 0%, #F59E0B 100%)',
      headingFont: 'Plus Jakarta Sans',
      bodyFont: 'Inter',
      radiusCard: '18px',
      tiles: [
        'Coral Rose: bg #FFF1F2, border #FECDD3, icon #E11D48',
        'Saffron Gold: bg #FFFBEB, border #FDE68A, icon #D97706',
        'Fresh Basil: bg #ECFDF5, border #A7F3D0, icon #16A34A',
        'Berry Plum: bg #FDF2F8, border #FBCFE8, icon #DB2777'
      ],
      screens: [
        'Screen 1 — Storefront Welcome & Location: Quick city/delivery pin selector and featured collection banner.',
        'Screen 2 — Discovery Home: Search bar, Promo Hero card, 2x2 colorful Category tiles, and Popular Near You horizontal cards.',
        'Screen 3 — Catalog & Filters: Sort/filter chips (Top Rated, Under ₹499, Express), clean product cards with "+ Add" buttons.',
        'Screen 4 — Item Detail & Variant Picker: High-contrast product showcase, size/pack selector pills, reviews summary, and sticky "Add to Bag" bar.',
        'Screen 5 — Cart & 1-Tap Checkout: Quantity steppers, promo code input, price breakdown, and Pay/Order CTA.',
        'Screen 6 — Orders & Saved Items: Live order status tracker, reorder 1-tap button, and saved addresses.'
      ]
    };
  }
  return {
    themeName: 'Modern Craft Studio (Linear + Duolingo Energy)',
    rationale: 'Balanced crisp slate canvas with vibrant Indigo-to-Cyan hero, colorful category tints, and Plus Jakarta Sans typography.',
    bg: isDark ? '#0B0F19' : '#F8FAFC',
    cardBg: isDark ? '#131A2A' : '#FFFFFF',
    border: isDark ? '#1F2937' : '#E2E8F0',
    text1: isDark ? '#F8FAFC' : '#0F172A',
    text2: isDark ? '#94A3B8' : '#475569',
    accent: '#2563EB',
    heroGrad: 'linear-gradient(135deg, #2563EB 0%, #06B6D4 100%)',
    statsGrad: 'linear-gradient(135deg, #7C3AED 0%, #EC4899 100%)',
    headingFont: 'Plus Jakarta Sans',
    bodyFont: 'Inter',
    radiusCard: '18px',
    tiles: [
      'Indigo: bg #EEF2FF, border #C7D2FE, icon #4F46E5',
      'Coral Orange: bg #FFF7ED, border #FED7AA, icon #EA580C',
      'Emerald Mint: bg #ECFDF5, border #A7F3D0, icon #059669',
      'Berry Pink: bg #FDF2F8, border #FBCFE8, icon #DB2777'
    ],
    screens: [
      'Screen 1 — Quick Onboarding: Crisp brand mark, 3 concise value points, and "Get Started" CTA.',
      'Screen 2 — Home Dashboard: Hero summary card, 2x2 colorful quick-action tiles, and Recent Activity list.',
      'Screen 3 — Explore / Library: Live search bar, filter chips, segmented control, and scannable item cards.',
      'Screen 4 — Item Detail & Interactive Action: Back arrow, structured controls/checklist, and sticky primary CTA.',
      'Screen 5 — Insights & Weekly Progress: Gradient analytics card with 7-day bar chart and key metrics.',
      'Screen 6 — Profile & Settings: Clean user header, working toggle switches, and account preferences.'
    ]
  };
}

function buildClaudeMasterPrompt(input) {
  const topic = String(input.topic || 'Personal Finance & Habit App').trim();
  const targetType = String(input.targetType || 'Mobile App UI (Interactive Multi-Screen Artifact)').trim();
  const platform = String(input.platform || 'Mobile App UI').trim();
  const targetAudience = String(input.targetAudience || '').trim();
  const stylePreference = String(input.stylePreference || 'Auto (Best 2026 Trend)').trim();
  const details = String(input.details || '').trim();
  const isDark = input.surfaceMode === 'dark';

  const prof = pickTopicThemeProfile(`${topic} ${targetAudience} ${details} ${targetType}`, isDark);

  const deepScreenSpecs = prof.screens.map((s, idx) => {
    const [screenTitle, ...rest] = s.split(':');
    const summary = rest.join(':').trim();
    const num = idx + 1;
    const isCore = num === 4;
    return `### ${num}. ${screenTitle.trim()}
- **Primary Goal:** ${summary || `Core workflow step ${num} for "${topic}".`}
- **Top Bar Layout:** Left = ${num === 1 ? 'Brand mark + step indicator' : num === 4 ? 'Back arrow button (44×44px tap zone) + timer/status pill' : 'Concise 1–3 word screen title'}; Right = ${num === 2 ? 'Notification bell with unread dot + avatar pill' : num === 4 ? 'Bookmark/save toggle icon' : 'Filter or quick-action icon button'}.
- **Main Visual Content:** Populate with **100% realistic, domain-authentic sample data** specifically for "${topic}"${targetAudience ? ` tailored to ${targetAudience}` : ''} (NO lorem ipsum, NO generic placeholders).
- **Key UI Components:** ${num === 1 ? 'Hero value visual, segmented selector pills, tactile primary CTA button ("Continue" / "Start").' : num === 2 ? 'Gradient Hero Focus Card (1 bold metric + progress bar + primary CTA), 2×2 Quick-Action pastel tiles with 1.75px outline SVG icons, and 2–3 recent activity rows.' : num === 3 ? 'Live working search input, horizontal scrollable filter chips (All + 3–4 topic categories), sorted card list with completion/status badges and metadata.' : isCore ? 'THE SHOWCASE SCREEN — fully interactive core experience (live working quiz/action/tracker state, instant visual feedback colors for success/warning, progress indicator bar, and sticky bottom action button).' : num === 5 ? 'Gradient Analytics Summary Card, interactive 7-day SVG bar/sparkline chart with highlighted peak day, accuracy/completion stat grid (`tabular-nums`), and actionable weak-area highlight list.' : 'User summary header card, grouped rounded settings list with working interactive toggle switches, saved/downloaded items drawer, and clear action buttons.'}
- **Interactive States Required:** Default, Hover/Active press feedback (\`scale(0.98)\`), Loading shimmer skeleton (optional toggle), Empty state with helpful prompt, and Active selected state with brand accent border.`;
  }).join('\n\n');

  const prompt = `<role>
You are a **Principal UI/UX Design Director & Staff Frontend Architect** with 30 years of hands-on experience building Apple Design Award, Duolingo, Wise, Unacademy, Headspace, and Linear-caliber products.
</role>

<project_brief>
- **Topic / Product Name:** "${topic}"
- **Product Type:** ${targetType}
- **Platform:** ${platform}
- **Target Audience:** ${targetAudience || 'Real end-users looking for fast clarity, trust, and effortless daily use'}
- **Visual Direction:** ${prof.themeName}${stylePreference && stylePreference !== 'Auto (Best 2026 Trend)' ? ` (User Hint: ${stylePreference})` : ''}
- **Specific Goals & Requirements:** ${details || `Design and engineer a deeply thoughtful, topic-authentic experience built specifically for "${topic}". Every label, metric, card, category, and interactive flow MUST match this exact domain and audience.`}
- **Design Rationale:** ${prof.rationale}
</project_brief>

<deep_design_system>
### 1. Viewport, Grid & Spacing (4pt Spatial System)
- **Frame:** Centered sleek \`390px × 844px\` realistic mobile frame on desktop with subtle outer shadow & soft neutral backdrop; **full-bleed \`100%\` width** on actual mobile screens.
- **Safe Areas:** Top status bar (\`44px\`), scrollable content pane with \`20px\` horizontal padding, bottom fixed navigation (\`72px\`, backdrop-blur surface, safe-area inset).
- **Spacing Tokens:** \`4px\` (tight icon gap) • \`8px\` (pill/chip gap) • \`12px\` (inner row gap) • \`16px\` (between cards) • \`20px\` (outer margin) • \`24px\` (section break).
- **Elevation & Radius:** Cards \`${prof.radiusCard}\` with \`1px solid ${prof.border}\` + soft ambient shadow \`0 4px 16px rgba(15, 23, 42, 0.05)\`; Buttons \`14px\` with subtle tactile press lip; Pills/Chips \`999px\`.

### 2. Curated Color Palette (WCAG AA Contrast Verified)
- **Canvas Background:** \`${prof.bg}\`
- **Card Surface:** \`${prof.cardBg}\`
- **Hairline Border:** \`${prof.border}\`
- **Primary Ink:** \`${prof.text1}\` | **Secondary Metadata Ink:** \`${prof.text2}\`
- **Primary Brand Accent:** \`${prof.accent}\`
- **Hero Gradient Card:** \`${prof.heroGrad}\` (crisp \`#FFFFFF\` text)
- **Analytics Gradient Card:** \`${prof.statsGrad}\` (crisp \`#FFFFFF\` text)
- **Semantic Category Tints (2×2 Tiles & Badges):**
  * ${prof.tiles.join('\n  * ')}

### 3. Typography Scale (Google Fonts Loaded)
- **Heading Font:** **"${prof.headingFont}"** (\`letter-spacing: -0.02em\`)
- **Body / UI Font:** **"${prof.bodyFont}"** (\`font-variant-numeric: tabular-nums\` on ALL numbers, prices, timers, counts, and percentages)
- **Exact Scale:**
  * Display / Hero Metric: \`32px / 800\` (\`line-height: 1.1\`)
  * Screen Title (H1): \`22px / 800\` (\`line-height: 1.2\`)
  * Section Header (H2): \`16px / 700\` (\`line-height: 1.3\`)
  * Card Title (H3): \`15px / 700\` (\`line-height: 1.3\`)
  * Body / List Row: \`14px / 500\` (\`line-height: 1.45\`)
  * Caption / Badge / Meta: \`12px / 600\` (\`line-height: 1.3\`)

### 4. Iconography & Motion Choreography
- **Icons:** Crisp inline SVG outline icons (\`stroke-width="1.8"\`, \`stroke-linecap="round"\`, \`stroke-linejoin="round"\`) inside \`38×38px\` rounded-square tinted pills. **NO random emojis** inside buttons, headers, or nav tabs.
- **Micro-Interactions:** Smooth \`220ms cubic-bezier(0.22, 1, 0.36, 1)\` screen/tab transitions, tactile button press (\`transform: scale(0.97)\`), animated progress bars on mount, smooth toggle switches, and subtle active indicator pill on Bottom Navigation.
</deep_design_system>

<domain_authenticity_and_ux_law>
1. **100% Topic-Locked Content:** Every single title, category, card, metric, badge, sample question/item, and chart label MUST belong strictly to **"${topic}"**${targetAudience ? ` for **${targetAudience}**` : ''}. ZERO unrelated template leftovers.
2. **Crisp Scannable Copy (Human-Crafted Feel):**
   - Screen Titles: **1–3 words** | Card Titles: **2–4 words** | Meta line: **4–6 words max** | Button labels: **1–2 words**.
   - Prefer **1 bold metric + concise label** over long boring paragraphs inside cards.
3. **Zero AI Clichés:** NEVER use "Unleash", "Elevate", "Seamless", "Next-Gen", "Unlock", or "Empower".
4. **Touch & Accessibility:** Minimum \`44×44px\` tap targets, crisp focus rings, high text contrast everywhere, smooth mobile scrolling with hidden ugly scrollbars.
</domain_authenticity_and_ux_law>

<detailed_6_screen_architecture>
Build **ALL 6 FULLY INTERACTIVE, CONNECTED SCREENS** with real working React/JS state (no dead buttons, no fake static screens):

${deepScreenSpecs}
</detailed_6_screen_architecture>

<navigation_and_data_architecture>
- **Working Routing / State:** Clicking any Bottom Tab (\`Home\`, \`Library\`, \`Stats\`, \`Profile\`), hero CTA, card, back button, filter chip, search input, toggle switch, or core action button MUST actually update the UI state smoothly.
- **Rich Realistic Seed Data:** Include **at least 6–8 realistic domain items/records** in the Library/List and **real interactive functionality** on Screen 4 (the core workflow screen) so users can test the full experience live.
- **Bonus Quick UX Polish:** Add subtle toast feedback on save/bookmark/submit actions and clean visual confirmation banners.
</navigation_and_data_architecture>

<output_contract>
Deliver **ONE complete, self-contained, immediately runnable single-file HTML5 / React Artifact** with Google Fonts loaded, clean semantic CSS/Tailwind, inline crisp SVG icons, full interactive state across all 6 screens, zero TODOs, zero broken links, and zero truncated code. Double-check every label against **"${topic}"** before outputting.
</output_contract>`;

  return {
    themeName: prof.themeName,
    rationale: prof.rationale,
    fonts: `${prof.headingFont} + ${prof.bodyFont}`,
    prompt
  };
}

module.exports = {
  buildFallbackDesign,
  buildShortBlueprint,
  buildMasterPrompt,
  buildPagePrompts,
  buildLiveHtmlMockup,
  buildPremiumAppUi,
  buildClaudeMasterPrompt
};
