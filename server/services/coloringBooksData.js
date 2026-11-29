/**
 * Multi-Concept Kids Coloring Book Data
 * Every item supports both:
 *  - colored=true  -> Top Reference Color Guide Photo
 *  - colored=false -> Large Crisp Bold Black-and-White Outline for Coloring
 */

function f(colored, colorHex) {
  return colored ? colorHex : '#FFFFFF';
}

const COLORING_CONCEPTS = {
  coloring_fruits: {
    bookTitle: 'MY FIRST FRUITS COLORING BOOK',
    bookSubtitle: '10 Fun Fruit Coloring Pages with Top Color Reference Guides',
    accent: '#E11D48',
    items: [
      {
        label: 'Apple',
        swatches: [{ name: 'Red', hex: '#EF4444' }, { name: 'Green', hex: '#22C55E' }],
        svg: (c) => `
          <path d="M200 105 C140 85, 85 130, 85 205 C85 285, 145 335, 185 328 C195 326, 205 326, 215 328 C255 335, 315 285, 315 205 C315 130, 260 85, 200 105 Z" fill="${f(c, '#EF4444')}" stroke="#1E293B" stroke-width="6.5" stroke-linejoin="round"/>
          <path d="M200 108 Q206 58 228 45" fill="none" stroke="${c ? '#78350F' : '#1E293B'}" stroke-width="8" stroke-linecap="round"/>
          <path d="M206 78 C235 45, 285 52, 275 88 C260 105, 222 98, 206 78 Z" fill="${f(c, '#22C55E')}" stroke="#1E293B" stroke-width="5.5" stroke-linejoin="round"/>
          <circle cx="162" cy="195" r="10" fill="#1E293B"/><circle cx="238" cy="195" r="10" fill="#1E293B"/>
          <circle cx="165" cy="191" r="3.5" fill="#FFFFFF"/><circle cx="241" cy="191" r="3.5" fill="#FFFFFF"/>
          <path d="M174 232 Q200 256 226 232" fill="none" stroke="#1E293B" stroke-width="5.5" stroke-linecap="round"/>
        `
      },
      {
        label: 'Mango',
        swatches: [{ name: 'Yellow', hex: '#FBBF24' }, { name: 'Green', hex: '#22C55E' }],
        svg: (c) => `
          <path d="M210 85 C275 85, 310 145, 295 215 C280 285, 225 332, 165 325 C120 318, 98 275, 122 238 C142 206, 125 162, 145 122 C162 92, 185 85, 210 85 Z" fill="${f(c, '#FBBF24')}" stroke="#1E293B" stroke-width="6.5" stroke-linejoin="round"/>
          <path d="M205 85 Q212 52 225 42" fill="none" stroke="${c ? '#78350F' : '#1E293B'}" stroke-width="7" stroke-linecap="round"/>
          <path d="M210 68 C242 42, 282 55, 268 84 C250 96, 222 86, 210 68 Z" fill="${f(c, '#22C55E')}" stroke="#1E293B" stroke-width="5.5"/>
          <circle cx="182" cy="185" r="9.5" fill="#1E293B"/><circle cx="244" cy="185" r="9.5" fill="#1E293B"/>
          <path d="M192 222 Q213 242 234 222" fill="none" stroke="#1E293B" stroke-width="5.5" stroke-linecap="round"/>
        `
      },
      {
        label: 'Banana',
        swatches: [{ name: 'Yellow', hex: '#FACC15' }, { name: 'Brown', hex: '#78350F' }],
        svg: (c) => `
          <path d="M275 68 C312 135, 305 245, 220 302 C162 340, 92 325, 68 292 C92 290, 148 278, 198 232 C248 186, 262 125, 255 82 Z" fill="${f(c, '#FACC15')}" stroke="#1E293B" stroke-width="6.5" stroke-linejoin="round"/>
          <rect x="252" y="54" width="24" height="22" rx="4" fill="${f(c, '#78350F')}" stroke="#1E293B" stroke-width="5" transform="rotate(-18 264 65)"/>
          <circle cx="212" cy="215" r="9" fill="#1E293B"/><circle cx="246" cy="188" r="9" fill="#1E293B"/>
          <path d="M218 238 Q242 246 254 222" fill="none" stroke="#1E293B" stroke-width="5" stroke-linecap="round"/>
        `
      },
      {
        label: 'Grapes',
        swatches: [{ name: 'Purple', hex: '#A855F7' }, { name: 'Green', hex: '#22C55E' }],
        svg: (c) => `
          <path d="M200 45 L200 95" fill="none" stroke="${c ? '#78350F' : '#1E293B'}" stroke-width="8" stroke-linecap="round"/>
          <path d="M200 72 C232 45, 272 52, 262 84 C245 98, 215 90, 200 72 Z" fill="${f(c, '#22C55E')}" stroke="#1E293B" stroke-width="5.5"/>
          <circle cx="155" cy="130" r="36" fill="${f(c, '#A855F7')}" stroke="#1E293B" stroke-width="6"/>
          <circle cx="205" cy="128" r="36" fill="${f(c, '#9333EA')}" stroke="#1E293B" stroke-width="6"/>
          <circle cx="255" cy="130" r="36" fill="${f(c, '#A855F7')}" stroke="#1E293B" stroke-width="6"/>
          <circle cx="135" cy="190" r="36" fill="${f(c, '#9333EA')}" stroke="#1E293B" stroke-width="6"/>
          <circle cx="182" cy="190" r="36" fill="${f(c, '#A855F7')}" stroke="#1E293B" stroke-width="6"/>
          <circle cx="230" cy="190" r="36" fill="${f(c, '#9333EA')}" stroke="#1E293B" stroke-width="6"/>
          <circle cx="272" cy="190" r="36" fill="${f(c, '#A855F7')}" stroke="#1E293B" stroke-width="6"/>
          <circle cx="160" cy="250" r="36" fill="${f(c, '#A855F7')}" stroke="#1E293B" stroke-width="6"/>
          <circle cx="205" cy="250" r="36" fill="${f(c, '#9333EA')}" stroke="#1E293B" stroke-width="6"/>
          <circle cx="248" cy="250" r="36" fill="${f(c, '#A855F7')}" stroke="#1E293B" stroke-width="6"/>
          <circle cx="204" cy="306" r="36" fill="${f(c, '#7E22CE')}" stroke="#1E293B" stroke-width="6"/>
        `
      },
      {
        label: 'Strawberry',
        swatches: [{ name: 'Red', hex: '#F43F5E' }, { name: 'Green', hex: '#22C55E' }, { name: 'Yellow', hex: '#FDE047' }],
        svg: (c) => `
          <path d="M105 155 C105 105, 295 105, 295 155 C295 235, 235 328, 200 328 C165 328, 105 235, 105 155 Z" fill="${f(c, '#F43F5E')}" stroke="#1E293B" stroke-width="6.5" stroke-linejoin="round"/>
          <path d="M135 122 L168 95 L200 116 L232 95 L265 122 L238 136 L200 124 L162 136 Z" fill="${f(c, '#22C55E')}" stroke="#1E293B" stroke-width="5.5" stroke-linejoin="round"/>
          <path d="M200 105 L200 68" stroke="${c ? '#15803D' : '#1E293B'}" stroke-width="7" stroke-linecap="round"/>
          <ellipse cx="152" cy="185" rx="6" ry="10" fill="${f(c, '#FDE047')}" stroke="#1E293B" stroke-width="3.5"/>
          <ellipse cx="248" cy="185" rx="6" ry="10" fill="${f(c, '#FDE047')}" stroke="#1E293B" stroke-width="3.5"/>
          <ellipse cx="172" cy="245" rx="6" ry="10" fill="${f(c, '#FDE047')}" stroke="#1E293B" stroke-width="3.5"/>
          <ellipse cx="228" cy="245" rx="6" ry="10" fill="${f(c, '#FDE047')}" stroke="#1E293B" stroke-width="3.5"/>
          <ellipse cx="200" cy="285" rx="6" ry="10" fill="${f(c, '#FDE047')}" stroke="#1E293B" stroke-width="3.5"/>
          <circle cx="176" cy="175" r="8.5" fill="#1E293B"/><circle cx="224" cy="175" r="8.5" fill="#1E293B"/>
          <path d="M184 205 Q200 222 216 205" fill="none" stroke="#1E293B" stroke-width="5" stroke-linecap="round"/>
        `
      },
      {
        label: 'Watermelon',
        swatches: [{ name: 'Green', hex: '#16A34A' }, { name: 'Red', hex: '#EF4444' }],
        svg: (c) => `
          <path d="M55 155 A145 145 0 0 0 345 155 Z" fill="${f(c, '#16A34A')}" stroke="#1E293B" stroke-width="6.5" stroke-linejoin="round"/>
          <path d="M78 155 A122 122 0 0 0 322 155 Z" fill="${f(c, '#BBF7D0')}" stroke="#1E293B" stroke-width="4.5"/>
          <path d="M92 155 A108 108 0 0 0 308 155 Z" fill="${f(c, '#EF4444')}" stroke="#1E293B" stroke-width="5"/>
          <ellipse cx="145" cy="195" rx="6" ry="10" fill="#1E293B"/><ellipse cx="200" cy="222" rx="6" ry="10" fill="#1E293B"/>
          <ellipse cx="255" cy="195" rx="6" ry="10" fill="#1E293B"/><ellipse cx="172" cy="182" rx="6" ry="10" fill="#1E293B"/>
          <ellipse cx="228" cy="182" rx="6" ry="10" fill="#1E293B"/>
        `
      },
      {
        label: 'Orange',
        swatches: [{ name: 'Orange', hex: '#FB923C' }, { name: 'Green', hex: '#22C55E' }],
        svg: (c) => `
          <circle cx="200" cy="205" r="115" fill="${f(c, '#FB923C')}" stroke="#1E293B" stroke-width="6.5"/>
          <path d="M200 90 Q206 58 220 45" fill="none" stroke="${c ? '#78350F' : '#1E293B'}" stroke-width="7" stroke-linecap="round"/>
          <path d="M204 74 C232 45, 275 55, 265 86 C248 98, 218 88, 204 74 Z" fill="${f(c, '#22C55E')}" stroke="#1E293B" stroke-width="5.5"/>
          <circle cx="164" cy="195" r="10" fill="#1E293B"/><circle cx="236" cy="195" r="10" fill="#1E293B"/>
          <circle cx="167" cy="191" r="3.5" fill="#FFFFFF"/><circle cx="239" cy="191" r="3.5" fill="#FFFFFF"/>
          <path d="M174 232 Q200 256 226 232" fill="none" stroke="#1E293B" stroke-width="5.5" stroke-linecap="round"/>
        `
      },
      {
        label: 'Pineapple',
        swatches: [{ name: 'Yellow', hex: '#F59E0B' }, { name: 'Green', hex: '#16A34A' }],
        svg: (c) => `
          <path d="M155 125 L135 55 L178 95 L200 35 L222 95 L265 55 L245 125 Z" fill="${f(c, '#16A34A')}" stroke="#1E293B" stroke-width="6" stroke-linejoin="round"/>
          <ellipse cx="200" cy="228" rx="86" ry="104" fill="${f(c, '#F59E0B')}" stroke="#1E293B" stroke-width="6.5"/>
          <path d="M135 170 L265 280 M122 215 L240 315 M155 135 L278 240 M265 170 L135 280 M278 215 L160 315 M245 135 L122 240" stroke="#1E293B" stroke-width="4" opacity="0.65"/>
        `
      },
      {
        label: 'Cherry',
        swatches: [{ name: 'Red', hex: '#E11D48' }, { name: 'Green', hex: '#22C55E' }],
        svg: (c) => `
          <path d="M140 210 Q168 105 205 68 M260 210 Q232 105 205 68" fill="none" stroke="${c ? '#15803D' : '#1E293B'}" stroke-width="6.5" stroke-linecap="round"/>
          <path d="M205 68 C235 45, 275 55, 265 86 C248 98, 218 88, 205 68 Z" fill="${f(c, '#22C55E')}" stroke="#1E293B" stroke-width="5.5"/>
          <circle cx="140" cy="252" r="56" fill="${f(c, '#E11D48')}" stroke="#1E293B" stroke-width="6.5"/>
          <circle cx="260" cy="252" r="56" fill="${f(c, '#E11D48')}" stroke="#1E293B" stroke-width="6.5"/>
          <circle cx="122" cy="232" r="10" fill="${f(c, '#FDA4AF')}" opacity="0.8"/>
          <circle cx="242" cy="232" r="10" fill="${f(c, '#FDA4AF')}" opacity="0.8"/>
        `
      },
      {
        label: 'Pear',
        swatches: [{ name: 'Light Green', hex: '#84CC16' }, { name: 'Green', hex: '#22C55E' }],
        svg: (c) => `
          <path d="M200 88 C235 88, 245 135, 255 168 C275 205, 295 235, 282 280 C268 320, 232 330, 200 330 C168 330, 132 320, 118 280 C105 235, 125 205, 145 168 C155 135, 165 88, 200 88 Z" fill="${f(c, '#84CC16')}" stroke="#1E293B" stroke-width="6.5" stroke-linejoin="round"/>
          <path d="M200 88 Q205 55 218 45" fill="none" stroke="${c ? '#78350F' : '#1E293B'}" stroke-width="7" stroke-linecap="round"/>
          <path d="M204 72 C232 45, 270 55, 260 82 C245 94, 218 84, 204 72 Z" fill="${f(c, '#22C55E')}" stroke="#1E293B" stroke-width="5.5"/>
          <circle cx="176" cy="230" r="9" fill="#1E293B"/><circle cx="224" cy="230" r="9" fill="#1E293B"/>
          <path d="M182 260 Q200 278 218 260" fill="none" stroke="#1E293B" stroke-width="5.5" stroke-linecap="round"/>
        `
      }
    ]
  },

  coloring_animals: {
    bookTitle: 'MY FIRST ANIMALS COLORING BOOK',
    bookSubtitle: '8 Cute Animal Coloring Pages with Top Color Reference Guides',
    accent: '#EA580C',
    items: [
      {
        label: 'Happy Lion',
        swatches: [{ name: 'Orange', hex: '#F97316' }, { name: 'Yellow', hex: '#FACC15' }],
        svg: (c) => `
          <circle cx="200" cy="185" r="130" fill="${f(c, '#F97316')}" stroke="#1E293B" stroke-width="6.5" stroke-dasharray="18 8"/>
          <circle cx="132" cy="108" r="28" fill="${f(c, '#FDE047')}" stroke="#1E293B" stroke-width="6"/>
          <circle cx="268" cy="108" r="28" fill="${f(c, '#FDE047')}" stroke="#1E293B" stroke-width="6"/>
          <circle cx="200" cy="185" r="95" fill="${f(c, '#FACC15')}" stroke="#1E293B" stroke-width="6"/>
          <circle cx="165" cy="168" r="11" fill="#1E293B"/><circle cx="235" cy="168" r="11" fill="#1E293B"/>
          <circle cx="169" cy="164" r="3.5" fill="#FFFFFF"/><circle cx="239" cy="164" r="3.5" fill="#FFFFFF"/>
          <polygon points="200,192 184,212 216,212" fill="${f(c, '#78350F')}" stroke="#1E293B" stroke-width="5"/>
          <path d="M170 228 Q200 256 230 228" fill="none" stroke="#1E293B" stroke-width="5.5" stroke-linecap="round"/>
        `
      },
      {
        label: 'Friendly Whale',
        swatches: [{ name: 'Blue', hex: '#38BDF8' }, { name: 'Sky', hex: '#BAE6FD' }],
        svg: (c) => `
          <path d="M60 220 C60 115, 240 105, 305 200 C325 230, 365 205, 385 160 C405 200, 395 255, 345 265 C290 277, 255 280, 170 280 C95 280, 60 260, 60 220 Z" fill="${f(c, '#38BDF8')}" stroke="#1E293B" stroke-width="6"/>
          <circle cx="122" cy="198" r="10" fill="#1E293B"/><circle cx="125" cy="194" r="3.5" fill="#FFFFFF"/>
          <path d="M105 235 Q145 255 185 235" fill="none" stroke="#1E293B" stroke-width="5" stroke-linecap="round"/>
          <path d="M190 120 Q175 70 140 75 M190 120 Q215 65 245 77" fill="none" stroke="${c ? '#0284C7' : '#1E293B'}" stroke-width="5.5" stroke-linecap="round"/>
          <path d="M35 315 Q90 290 145 315 T255 315 T365 315" fill="none" stroke="${c ? '#0EA5E9' : '#1E293B'}" stroke-width="5" stroke-linecap="round"/>
        `
      },
      {
        label: 'Cute Cat',
        swatches: [{ name: 'Peach', hex: '#FDBA74' }, { name: 'Pink', hex: '#F472B6' }],
        svg: (c) => `
          <polygon points="105,155 115,68 178,120" fill="${f(c, '#FDBA74')}" stroke="#1E293B" stroke-width="6" stroke-linejoin="round"/>
          <polygon points="295,155 285,68 222,120" fill="${f(c, '#FDBA74')}" stroke="#1E293B" stroke-width="6" stroke-linejoin="round"/>
          <circle cx="200" cy="200" r="105" fill="${f(c, '#FED7AA')}" stroke="#1E293B" stroke-width="6.5"/>
          <circle cx="162" cy="182" r="11" fill="#1E293B"/><circle cx="238" cy="182" r="11" fill="#1E293B"/>
          <polygon points="200,205 186,222 214,222" fill="${f(c, '#F472B6')}" stroke="#1E293B" stroke-width="4.5"/>
          <path d="M174 238 Q200 258 226 238" fill="none" stroke="#1E293B" stroke-width="5" stroke-linecap="round"/>
          <line x1="75" y1="195" x2="128" y2="202" stroke="#1E293B" stroke-width="4.5" stroke-linecap="round"/>
          <line x1="75" y1="220" x2="128" y2="218" stroke="#1E293B" stroke-width="4.5" stroke-linecap="round"/>
          <line x1="325" y1="195" x2="272" y2="202" stroke="#1E293B" stroke-width="4.5" stroke-linecap="round"/>
          <line x1="325" y1="220" x2="272" y2="218" stroke="#1E293B" stroke-width="4.5" stroke-linecap="round"/>
        `
      },
      {
        label: 'Little Duck',
        swatches: [{ name: 'Yellow', hex: '#FDE047' }, { name: 'Orange', hex: '#F97316' }],
        svg: (c) => `
          <ellipse cx="215" cy="245" rx="108" ry="78" fill="${f(c, '#FDE047')}" stroke="#1E293B" stroke-width="6.5"/>
          <circle cx="148" cy="142" r="64" fill="${f(c, '#FDE047')}" stroke="#1E293B" stroke-width="6.5"/>
          <polygon points="88,140 42,158 88,174" fill="${f(c, '#F97316')}" stroke="#1E293B" stroke-width="5.5" stroke-linejoin="round"/>
          <circle cx="130" cy="128" r="10" fill="#1E293B"/><circle cx="133" cy="124" r="3.5" fill="#FFFFFF"/>
          <path d="M180 230 C215 205, 275 215, 275 248 C275 275, 215 280, 180 262 Z" fill="${f(c, '#FACC15')}" stroke="#1E293B" stroke-width="5"/>
        `
      },
      {
        label: 'Smiley Fish',
        swatches: [{ name: 'Sky Blue', hex: '#38BDF8' }, { name: 'Orange', hex: '#FB923C' }],
        svg: (c) => `
          <polygon points="278,185 352,115 352,255" fill="${f(c, '#FB923C')}" stroke="#1E293B" stroke-width="6.5" stroke-linejoin="round"/>
          <ellipse cx="178" cy="185" rx="115" ry="82" fill="${f(c, '#38BDF8')}" stroke="#1E293B" stroke-width="6.5"/>
          <circle cx="116" cy="164" r="11" fill="#1E293B"/><circle cx="119" cy="160" r="3.5" fill="#FFFFFF"/>
          <path d="M108 210 Q135 232 162 210" fill="none" stroke="#1E293B" stroke-width="5.5" stroke-linecap="round"/>
          <path d="M175 135 Q195 185 175 235 M215 125 Q235 185 215 245" fill="none" stroke="#1E293B" stroke-width="5" stroke-linecap="round"/>
        `
      },
      {
        label: 'Pretty Butterfly',
        swatches: [{ name: 'Pink', hex: '#EC4899' }, { name: 'Yellow', hex: '#FACC15' }, { name: 'Purple', hex: '#A855F7' }],
        svg: (c) => `
          <ellipse cx="132" cy="145" rx="68" ry="58" fill="${f(c, '#EC4899')}" stroke="#1E293B" stroke-width="6"/>
          <ellipse cx="268" cy="145" rx="68" ry="58" fill="${f(c, '#EC4899')}" stroke="#1E293B" stroke-width="6"/>
          <ellipse cx="145" cy="245" rx="54" ry="48" fill="${f(c, '#A855F7')}" stroke="#1E293B" stroke-width="6"/>
          <ellipse cx="255" cy="245" rx="54" ry="48" fill="${f(c, '#A855F7')}" stroke="#1E293B" stroke-width="6"/>
          <circle cx="128" cy="145" r="22" fill="${f(c, '#FACC15')}" stroke="#1E293B" stroke-width="4.5"/>
          <circle cx="272" cy="145" r="22" fill="${f(c, '#FACC15')}" stroke="#1E293B" stroke-width="4.5"/>
          <ellipse cx="200" cy="198" rx="22" ry="95" fill="${f(c, '#334155')}" stroke="#1E293B" stroke-width="6"/>
          <path d="M190 105 Q172 62 152 68 M210 105 Q228 62 248 68" fill="none" stroke="#1E293B" stroke-width="5.5" stroke-linecap="round"/>
        `
      },
      {
        label: 'Hopping Frog',
        swatches: [{ name: 'Green', hex: '#4ADE80' }, { name: 'Light Green', hex: '#BBF7D0' }],
        svg: (c) => `
          <circle cx="135" cy="118" r="36" fill="${f(c, '#4ADE80')}" stroke="#1E293B" stroke-width="6"/>
          <circle cx="265" cy="118" r="36" fill="${f(c, '#4ADE80')}" stroke="#1E293B" stroke-width="6"/>
          <ellipse cx="200" cy="215" rx="115" ry="88" fill="${f(c, '#4ADE80')}" stroke="#1E293B" stroke-width="6.5"/>
          <ellipse cx="200" cy="245" rx="75" ry="48" fill="${f(c, '#BBF7D0')}" stroke="#1E293B" stroke-width="4.5"/>
          <circle cx="135" cy="118" r="14" fill="#1E293B"/><circle cx="265" cy="118" r="14" fill="#1E293B"/>
          <circle cx="139" cy="113" r="4" fill="#FFFFFF"/><circle cx="269" cy="113" r="4" fill="#FFFFFF"/>
          <path d="M148 182 Q200 218 252 182" fill="none" stroke="#1E293B" stroke-width="5.5" stroke-linecap="round"/>
        `
      },
      {
        label: 'Sweet Bear',
        swatches: [{ name: 'Brown', hex: '#D97706' }, { name: 'Cream', hex: '#FDE68A' }],
        svg: (c) => `
          <circle cx="115" cy="112" r="40" fill="${f(c, '#D97706')}" stroke="#1E293B" stroke-width="6"/>
          <circle cx="285" cy="112" r="40" fill="${f(c, '#D97706')}" stroke="#1E293B" stroke-width="6"/>
          <circle cx="200" cy="198" r="105" fill="${f(c, '#D97706')}" stroke="#1E293B" stroke-width="6.5"/>
          <ellipse cx="200" cy="222" rx="46" ry="36" fill="${f(c, '#FDE68A')}" stroke="#1E293B" stroke-width="5"/>
          <circle cx="160" cy="176" r="10" fill="#1E293B"/><circle cx="240" cy="176" r="10" fill="#1E293B"/>
          <ellipse cx="200" cy="210" rx="14" ry="10" fill="#1E293B"/>
          <path d="M180 232 Q200 248 220 232" fill="none" stroke="#1E293B" stroke-width="5" stroke-linecap="round"/>
        `
      }
    ]
  },

  coloring_vehicles: {
    bookTitle: 'MY FIRST VEHICLES COLORING BOOK',
    bookSubtitle: '8 Fun Vehicle Coloring Pages with Top Color Reference Guides',
    accent: '#2563EB',
    items: [
      {
        label: 'Racing Car',
        swatches: [{ name: 'Red', hex: '#EF4444' }, { name: 'Blue', hex: '#7DD3FC' }, { name: 'Black', hex: '#334155' }],
        svg: (c) => `
          <path d="M98 168 L138 102 L262 102 L302 168 Z" fill="${f(c, '#7DD3FC')}" stroke="#1E293B" stroke-width="6.5" stroke-linejoin="round"/>
          <rect x="45" y="168" width="310" height="82" rx="22" fill="${f(c, '#EF4444')}" stroke="#1E293B" stroke-width="6.5"/>
          <circle cx="118" cy="252" r="38" fill="${f(c, '#334155')}" stroke="#1E293B" stroke-width="6"/>
          <circle cx="118" cy="252" r="16" fill="#FFFFFF" stroke="#1E293B" stroke-width="4.5"/>
          <circle cx="282" cy="252" r="38" fill="${f(c, '#334155')}" stroke="#1E293B" stroke-width="6"/>
          <circle cx="282" cy="252" r="16" fill="#FFFFFF" stroke="#1E293B" stroke-width="4.5"/>
        `
      },
      {
        label: 'School Bus',
        swatches: [{ name: 'Yellow', hex: '#FACC15' }, { name: 'Sky Blue', hex: '#BAE6FD' }],
        svg: (c) => `
          <rect x="52" y="95" width="296" height="158" rx="22" fill="${f(c, '#FACC15')}" stroke="#1E293B" stroke-width="6.5"/>
          <rect x="78" y="120" width="56" height="52" rx="6" fill="${f(c, '#BAE6FD')}" stroke="#1E293B" stroke-width="5"/>
          <rect x="152" y="120" width="56" height="52" rx="6" fill="${f(c, '#BAE6FD')}" stroke="#1E293B" stroke-width="5"/>
          <rect x="226" y="120" width="56" height="52" rx="6" fill="${f(c, '#BAE6FD')}" stroke="#1E293B" stroke-width="5"/>
          <circle cx="122" cy="255" r="36" fill="${f(c, '#334155')}" stroke="#1E293B" stroke-width="6"/>
          <circle cx="122" cy="255" r="15" fill="#FFFFFF" stroke="#1E293B" stroke-width="4"/>
          <circle cx="278" cy="255" r="36" fill="${f(c, '#334155')}" stroke="#1E293B" stroke-width="6"/>
          <circle cx="278" cy="255" r="15" fill="#FFFFFF" stroke="#1E293B" stroke-width="4"/>
        `
      },
      {
        label: 'Space Rocket',
        swatches: [{ name: 'Red', hex: '#EF4444' }, { name: 'Orange', hex: '#F97316' }, { name: 'Blue', hex: '#38BDF8' }],
        svg: (c) => `
          <path d="M200 40 C265 100, 275 220, 245 280 L155 280 C125 220, 135 100, 200 40 Z" fill="${f(c, '#E2E8F0')}" stroke="#1E293B" stroke-width="6.5"/>
          <polygon points="152,205 98,285 155,265" fill="${f(c, '#EF4444')}" stroke="#1E293B" stroke-width="6"/>
          <polygon points="248,205 302,285 245,265" fill="${f(c, '#EF4444')}" stroke="#1E293B" stroke-width="6"/>
          <circle cx="200" cy="155" r="36" fill="${f(c, '#38BDF8')}" stroke="#1E293B" stroke-width="6"/>
          <path d="M172 280 Q200 355 228 280" fill="${f(c, '#F97316')}" stroke="#1E293B" stroke-width="5.5"/>
        `
      },
      {
        label: 'Sailboat',
        swatches: [{ name: 'Orange', hex: '#F97316' }, { name: 'Yellow', hex: '#FDE047' }, { name: 'Blue', hex: '#0EA5E9' }],
        svg: (c) => `
          <polygon points="200,52 200,222 88,222" fill="${f(c, '#FDE047')}" stroke="#1E293B" stroke-width="6" stroke-linejoin="round"/>
          <polygon points="206,82 206,222 292,222" fill="${f(c, '#FB7185')}" stroke="#1E293B" stroke-width="6" stroke-linejoin="round"/>
          <polygon points="62,235 338,235 298,298 102,298" fill="${f(c, '#F97316')}" stroke="#1E293B" stroke-width="6.5" stroke-linejoin="round"/>
          <path d="M40 322 Q95 298 150 322 T260 322 T360 322" fill="none" stroke="${c ? '#0EA5E9' : '#1E293B'}" stroke-width="5.5" stroke-linecap="round"/>
        `
      },
      {
        label: 'Airplane',
        swatches: [{ name: 'Blue', hex: '#38BDF8' }, { name: 'Red', hex: '#EF4444' }],
        svg: (c) => `
          <ellipse cx="205" cy="195" rx="135" ry="42" fill="${f(c, '#38BDF8')}" stroke="#1E293B" stroke-width="6.5"/>
          <polygon points="155,160 225,75 260,75 215,158" fill="${f(c, '#EF4444')}" stroke="#1E293B" stroke-width="6" stroke-linejoin="round"/>
          <polygon points="155,230 225,310 260,310 215,230" fill="${f(c, '#EF4444')}" stroke="#1E293B" stroke-width="6" stroke-linejoin="round"/>
          <circle cx="145" cy="195" r="14" fill="#FFFFFF" stroke="#1E293B" stroke-width="4.5"/>
          <circle cx="190" cy="195" r="14" fill="#FFFFFF" stroke="#1E293B" stroke-width="4.5"/>
          <circle cx="235" cy="195" r="14" fill="#FFFFFF" stroke="#1E293B" stroke-width="4.5"/>
        `
      },
      {
        label: 'Hot Air Balloon',
        swatches: [{ name: 'Pink', hex: '#EC4899' }, { name: 'Yellow', hex: '#FACC15' }, { name: 'Brown', hex: '#B45309' }],
        svg: (c) => `
          <circle cx="200" cy="152" r="102" fill="${f(c, '#EC4899')}" stroke="#1E293B" stroke-width="6.5"/>
          <ellipse cx="200" cy="152" rx="46" ry="102" fill="${f(c, '#FACC15')}" stroke="#1E293B" stroke-width="5.5"/>
          <line x1="162" y1="246" x2="175" y2="285" stroke="#1E293B" stroke-width="5"/>
          <line x1="238" y1="246" x2="225" y2="285" stroke="#1E293B" stroke-width="5"/>
          <rect x="165" y="285" width="70" height="48" rx="8" fill="${f(c, '#B45309')}" stroke="#1E293B" stroke-width="6"/>
        `
      }
    ]
  },

  coloring_vegetables: {
    bookTitle: 'MY FIRST VEGETABLES & NATURE BOOK',
    bookSubtitle: '8 Fun Vegetable & Nature Coloring Pages with Color Reference Guides',
    accent: '#16A34A',
    items: [
      {
        label: 'Carrot',
        swatches: [{ name: 'Orange', hex: '#F97316' }, { name: 'Green', hex: '#22C55E' }],
        svg: (c) => `
          <path d="M168 108 L148 45 L186 85 L200 32 L214 85 L252 45 L232 108 Z" fill="${f(c, '#22C55E')}" stroke="#1E293B" stroke-width="6" stroke-linejoin="round"/>
          <path d="M135 125 C135 98, 265 98, 265 125 L215 328 C206 342, 194 342, 185 328 Z" fill="${f(c, '#F97316')}" stroke="#1E293B" stroke-width="6.5" stroke-linejoin="round"/>
          <line x1="158" y1="168" x2="195" y2="168" stroke="#1E293B" stroke-width="4.5" stroke-linecap="round"/>
          <line x1="205" y1="218" x2="236" y2="218" stroke="#1E293B" stroke-width="4.5" stroke-linecap="round"/>
        `
      },
      {
        label: 'Tomato',
        swatches: [{ name: 'Red', hex: '#EF4444' }, { name: 'Green', hex: '#22C55E' }],
        svg: (c) => `
          <circle cx="200" cy="205" r="112" fill="${f(c, '#EF4444')}" stroke="#1E293B" stroke-width="6.5"/>
          <path d="M145 102 L178 78 L200 98 L222 78 L255 102 L225 118 L200 105 L175 118 Z" fill="${f(c, '#22C55E')}" stroke="#1E293B" stroke-width="5.5" stroke-linejoin="round"/>
          <circle cx="164" cy="195" r="10" fill="#1E293B"/><circle cx="236" cy="195" r="10" fill="#1E293B"/>
          <path d="M174 232 Q200 256 226 232" fill="none" stroke="#1E293B" stroke-width="5.5" stroke-linecap="round"/>
        `
      },
      {
        label: 'Brinjal',
        swatches: [{ name: 'Purple', hex: '#9333EA' }, { name: 'Green', hex: '#22C55E' }],
        svg: (c) => `
          <ellipse cx="200" cy="222" rx="88" ry="112" fill="${f(c, '#9333EA')}" stroke="#1E293B" stroke-width="6.5"/>
          <path d="M145 135 L172 95 L200 115 L228 95 L255 135 L200 125 Z" fill="${f(c, '#22C55E')}" stroke="#1E293B" stroke-width="5.5" stroke-linejoin="round"/>
          <path d="M200 98 L200 62" stroke="${c ? '#15803D' : '#1E293B'}" stroke-width="8" stroke-linecap="round"/>
          <circle cx="172" cy="212" r="9.5" fill="#1E293B"/><circle cx="228" cy="212" r="9.5" fill="#1E293B"/>
          <path d="M178 242 Q200 260 222 242" fill="none" stroke="#1E293B" stroke-width="5.5" stroke-linecap="round"/>
        `
      },
      {
        label: 'Pumpkin',
        swatches: [{ name: 'Orange', hex: '#FB923C' }, { name: 'Green', hex: '#16A34A' }],
        svg: (c) => `
          <rect x="184" y="65" width="32" height="45" rx="6" fill="${f(c, '#16A34A')}" stroke="#1E293B" stroke-width="5.5"/>
          <ellipse cx="135" cy="212" rx="68" ry="102" fill="${f(c, '#F97316')}" stroke="#1E293B" stroke-width="6"/>
          <ellipse cx="265" cy="212" rx="68" ry="102" fill="${f(c, '#F97316')}" stroke="#1E293B" stroke-width="6"/>
          <ellipse cx="200" cy="212" rx="58" ry="108" fill="${f(c, '#FB923C')}" stroke="#1E293B" stroke-width="6.5"/>
        `
      },
      {
        label: 'Sunflower',
        swatches: [{ name: 'Yellow', hex: '#FACC15' }, { name: 'Brown', hex: '#92400E' }, { name: 'Green', hex: '#22C55E' }],
        svg: (c) => `
          <line x1="200" y1="220" x2="200" y2="345" stroke="${c ? '#22C55E' : '#1E293B'}" stroke-width="9" stroke-linecap="round"/>
          <circle cx="200" cy="85" r="32" fill="${f(c, '#FACC15')}" stroke="#1E293B" stroke-width="5.5"/>
          <circle cx="255" cy="112" r="32" fill="${f(c, '#FACC15')}" stroke="#1E293B" stroke-width="5.5"/>
          <circle cx="272" cy="168" r="32" fill="${f(c, '#FACC15')}" stroke="#1E293B" stroke-width="5.5"/>
          <circle cx="242" cy="218" r="32" fill="${f(c, '#FACC15')}" stroke="#1E293B" stroke-width="5.5"/>
          <circle cx="158" cy="218" r="32" fill="${f(c, '#FACC15')}" stroke="#1E293B" stroke-width="5.5"/>
          <circle cx="128" cy="168" r="32" fill="${f(c, '#FACC15')}" stroke="#1E293B" stroke-width="5.5"/>
          <circle cx="145" cy="112" r="32" fill="${f(c, '#FACC15')}" stroke="#1E293B" stroke-width="5.5"/>
          <circle cx="200" cy="158" r="56" fill="${f(c, '#92400E')}" stroke="#1E293B" stroke-width="6"/>
        `
      },
      {
        label: 'Mushroom',
        swatches: [{ name: 'Red', hex: '#EF4444' }, { name: 'Cream', hex: '#FEF3C7' }],
        svg: (c) => `
          <rect x="160" y="205" width="80" height="118" rx="20" fill="${f(c, '#FEF3C7')}" stroke="#1E293B" stroke-width="6.5"/>
          <path d="M72 205 A128 122 0 0 1 328 205 Z" fill="${f(c, '#EF4444')}" stroke="#1E293B" stroke-width="6.5" stroke-linejoin="round"/>
          <circle cx="155" cy="145" r="22" fill="#FFFFFF" stroke="#1E293B" stroke-width="4.5"/>
          <circle cx="235" cy="135" r="18" fill="#FFFFFF" stroke="#1E293B" stroke-width="4.5"/>
          <circle cx="272" cy="175" r="14" fill="#FFFFFF" stroke="#1E293B" stroke-width="4.5"/>
        `
      }
    ]
  }
};

module.exports = { COLORING_CONCEPTS };
