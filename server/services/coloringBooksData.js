/**
 * Multi-Concept Kids Coloring Book Data (Rich Hand-Crafted Vector Art)
 * Every item supports both:
 *  - colored=true  -> Clean Bottom Reference Illustration
 *  - colored=false -> Large Crisp Bold Black-and-White Outline for Coloring
 */

function f(colored, colorHex) {
  return colored ? colorHex : '#FFFFFF';
}

const COLORING_CONCEPTS = {
  coloring_fruits: {
    bookTitle: 'MY FIRST FRUITS COLORING BOOK',
    bookSubtitle: '10 Fun Fruit Coloring Pages with Color Reference Guides',
    accent: '#E11D48',
    items: [
      {
        label: 'Apple',
        swatches: [{ name: 'Red', hex: '#EF4444' }, { name: 'Green', hex: '#22C55E' }],
        svg: (c) => `
          <path d="M200 108 C165 82, 82 95, 82 195 C82 285, 138 334, 182 325 C194 322, 206 322, 218 325 C262 334, 318 285, 318 195 C318 95, 235 82, 200 108 Z" fill="${f(c, '#EF4444')}" stroke="#1E293B" stroke-width="6.5" stroke-linejoin="round"/>
          <path d="M174 114 Q200 128 226 114" fill="none" stroke="#1E293B" stroke-width="4.5" stroke-linecap="round"/>
          <path d="M200 116 Q204 64 226 42 Q234 38 238 45 Q216 68 208 116 Z" fill="${f(c, '#78350F')}" stroke="#1E293B" stroke-width="5" stroke-linejoin="round"/>
          <path d="M210 82 C238 42, 295 48, 286 90 C268 110, 226 104, 210 82 Z" fill="${f(c, '#22C55E')}" stroke="#1E293B" stroke-width="5.5" stroke-linejoin="round"/>
          <path d="M216 84 Q248 78 274 72" fill="none" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M114 162 C110 135, 126 118, 144 116" fill="none" stroke="${c ? '#FCA5A5' : '#1E293B'}" stroke-width="5" stroke-linecap="round" opacity="${c ? '0.9' : '0.35'}"/>
          <circle cx="158" cy="196" r="11" fill="#1E293B"/><circle cx="242" cy="196" r="11" fill="#1E293B"/>
          <circle cx="162" cy="192" r="3.8" fill="#FFFFFF"/><circle cx="246" cy="192" r="3.8" fill="#FFFFFF"/>
          ${c ? '<ellipse cx="136" cy="218" rx="14" ry="8" fill="#FB7185" opacity="0.65"/><ellipse cx="264" cy="218" rx="14" ry="8" fill="#FB7185" opacity="0.65"/>' : ''}
          <path d="M176 232 Q200 258 224 232" fill="none" stroke="#1E293B" stroke-width="5.5" stroke-linecap="round"/>
        `
      },
      {
        label: 'Mango',
        swatches: [{ name: 'Yellow', hex: '#FBBF24' }, { name: 'Green', hex: '#22C55E' }],
        svg: (c) => `
          <path d="M208 82 C280 82, 316 146, 296 220 C276 292, 216 336, 154 324 C106 314, 86 268, 114 230 C138 198, 120 156, 142 118 C158 90, 182 82, 208 82 Z" fill="${f(c, '#FBBF24')}" stroke="#1E293B" stroke-width="6.5" stroke-linejoin="round"/>
          <path d="M204 82 Q212 52 224 40" fill="none" stroke="${c ? '#78350F' : '#1E293B'}" stroke-width="7.5" stroke-linecap="round"/>
          <path d="M210 66 C244 38, 292 50, 276 86 C256 100, 224 88, 210 66 Z" fill="${f(c, '#22C55E')}" stroke="#1E293B" stroke-width="5.5" stroke-linejoin="round"/>
          <path d="M216 68 Q244 68 266 72" fill="none" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M262 128 C276 148, 278 178, 272 200" fill="none" stroke="${c ? '#FEF08A' : '#1E293B'}" stroke-width="5" stroke-linecap="round" opacity="${c ? '0.9' : '0.35'}"/>
          <circle cx="176" cy="186" r="10.5" fill="#1E293B"/><circle cx="242" cy="186" r="10.5" fill="#1E293B"/>
          <circle cx="180" cy="182" r="3.5" fill="#FFFFFF"/><circle cx="246" cy="182" r="3.5" fill="#FFFFFF"/>
          <path d="M188 222 Q210 246 232 222" fill="none" stroke="#1E293B" stroke-width="5.5" stroke-linecap="round"/>
        `
      },
      {
        label: 'Banana',
        swatches: [{ name: 'Yellow', hex: '#FACC15' }, { name: 'Brown', hex: '#78350F' }],
        svg: (c) => `
          <path d="M250 75 C295 145, 295 245, 200 305 C140 340, 82 325, 62 290 C88 288, 142 272, 192 224 C236 180, 245 122, 236 82 Z" fill="${f(c, '#FDE047')}" stroke="#1E293B" stroke-width="6" stroke-linejoin="round"/>
          <path d="M276 72 C328 148, 326 258, 232 315 C172 350, 110 336, 86 302 C116 300, 174 282, 224 232 C266 190, 272 128, 260 80 Z" fill="${f(c, '#FACC15')}" stroke="#1E293B" stroke-width="6.5" stroke-linejoin="round"/>
          <path d="M142 308 C186 296, 238 256, 266 202" fill="none" stroke="#1E293B" stroke-width="3.5" stroke-dasharray="10 8" stroke-linecap="round" opacity="0.45"/>
          <path d="M236 52 L274 48 L278 82 L238 86 Z" fill="${f(c, '#78350F')}" stroke="#1E293B" stroke-width="5.5" stroke-linejoin="round"/>
          <circle cx="226" cy="222" r="9" fill="#1E293B"/><circle cx="262" cy="196" r="9" fill="#1E293B"/>
          <circle cx="229" cy="218" r="3" fill="#FFFFFF"/><circle cx="265" cy="192" r="3" fill="#FFFFFF"/>
          <path d="M234 244 Q256 252 268 228" fill="none" stroke="#1E293B" stroke-width="5" stroke-linecap="round"/>
        `
      },
      {
        label: 'Grapes',
        swatches: [{ name: 'Purple', hex: '#A855F7' }, { name: 'Green', hex: '#22C55E' }],
        svg: (c) => `
          <path d="M200 42 L200 100" fill="none" stroke="${c ? '#78350F' : '#1E293B'}" stroke-width="8" stroke-linecap="round"/>
          <path d="M200 66 C175 44, 152 62, 166 80 C176 92, 192 78, 178 66" fill="none" stroke="${c ? '#16A34A' : '#1E293B'}" stroke-width="4.5" stroke-linecap="round"/>
          <path d="M202 76 C230 38, 288 46, 276 86 C256 106, 218 96, 202 76 Z" fill="${f(c, '#22C55E')}" stroke="#1E293B" stroke-width="5.5" stroke-linejoin="round"/>
          <path d="M208 78 Q242 72 266 68" fill="none" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/>
          <circle cx="150" cy="134" r="35" fill="${f(c, '#A855F7')}" stroke="#1E293B" stroke-width="6"/>
          <circle cx="202" cy="130" r="35" fill="${f(c, '#9333EA')}" stroke="#1E293B" stroke-width="6"/>
          <circle cx="254" cy="134" r="35" fill="${f(c, '#A855F7')}" stroke="#1E293B" stroke-width="6"/>
          <circle cx="132" cy="192" r="35" fill="${f(c, '#9333EA')}" stroke="#1E293B" stroke-width="6"/>
          <circle cx="182" cy="192" r="35" fill="${f(c, '#A855F7')}" stroke="#1E293B" stroke-width="6"/>
          <circle cx="232" cy="192" r="35" fill="${f(c, '#9333EA')}" stroke="#1E293B" stroke-width="6"/>
          <circle cx="274" cy="192" r="35" fill="${f(c, '#A855F7')}" stroke="#1E293B" stroke-width="6"/>
          <circle cx="158" cy="250" r="35" fill="${f(c, '#A855F7')}" stroke="#1E293B" stroke-width="6"/>
          <circle cx="204" cy="250" r="35" fill="${f(c, '#9333EA')}" stroke="#1E293B" stroke-width="6"/>
          <circle cx="250" cy="250" r="35" fill="${f(c, '#A855F7')}" stroke="#1E293B" stroke-width="6"/>
          <circle cx="204" cy="306" r="35" fill="${f(c, '#7E22CE')}" stroke="#1E293B" stroke-width="6"/>
        `
      },
      {
        label: 'Strawberry',
        swatches: [{ name: 'Red', hex: '#F43F5E' }, { name: 'Green', hex: '#22C55E' }, { name: 'Yellow', hex: '#FDE047' }],
        svg: (c) => `
          <path d="M100 156 C100 100, 300 100, 300 156 C300 238, 240 330, 200 330 C160 330, 100 238, 100 156 Z" fill="${f(c, '#F43F5E')}" stroke="#1E293B" stroke-width="6.5" stroke-linejoin="round"/>
          <path d="M126 124 C140 94, 174 96, 186 116 L200 84 L214 116 C226 96, 260 94, 274 124 L242 138 L200 124 L158 138 Z" fill="${f(c, '#22C55E')}" stroke="#1E293B" stroke-width="5.5" stroke-linejoin="round"/>
          <path d="M200 86 Q204 56 216 46" fill="none" stroke="${c ? '#15803D' : '#1E293B'}" stroke-width="7.5" stroke-linecap="round"/>
          <ellipse cx="148" cy="186" rx="6" ry="10" fill="${f(c, '#FDE047')}" stroke="#1E293B" stroke-width="3.5"/>
          <ellipse cx="252" cy="186" rx="6" ry="10" fill="${f(c, '#FDE047')}" stroke="#1E293B" stroke-width="3.5"/>
          <ellipse cx="172" cy="248" rx="6" ry="10" fill="${f(c, '#FDE047')}" stroke="#1E293B" stroke-width="3.5"/>
          <ellipse cx="228" cy="248" rx="6" ry="10" fill="${f(c, '#FDE047')}" stroke="#1E293B" stroke-width="3.5"/>
          <ellipse cx="200" cy="288" rx="6" ry="10" fill="${f(c, '#FDE047')}" stroke="#1E293B" stroke-width="3.5"/>
          <circle cx="176" cy="176" r="9" fill="#1E293B"/><circle cx="224" cy="176" r="9" fill="#1E293B"/>
          <circle cx="179" cy="172" r="3" fill="#FFFFFF"/><circle cx="227" cy="172" r="3" fill="#FFFFFF"/>
          <path d="M182 206 Q200 226 218 206" fill="none" stroke="#1E293B" stroke-width="5.5" stroke-linecap="round"/>
        `
      },
      {
        label: 'Watermelon',
        swatches: [{ name: 'Green', hex: '#16A34A' }, { name: 'Red', hex: '#EF4444' }],
        svg: (c) => `
          <path d="M48 152 A152 152 0 0 0 352 152 Z" fill="${f(c, '#16A34A')}" stroke="#1E293B" stroke-width="6.5" stroke-linejoin="round"/>
          <path d="M74 152 A126 126 0 0 0 326 152 Z" fill="${f(c, '#BBF7D0')}" stroke="#1E293B" stroke-width="4.5"/>
          <path d="M88 152 A112 112 0 0 0 312 152 Z" fill="${f(c, '#EF4444')}" stroke="#1E293B" stroke-width="5.5"/>
          <ellipse cx="140" cy="196" rx="6" ry="10" fill="#1E293B"/><ellipse cx="200" cy="226" rx="6" ry="10" fill="#1E293B"/>
          <ellipse cx="260" cy="196" rx="6" ry="10" fill="#1E293B"/><ellipse cx="170" cy="182" rx="6" ry="10" fill="#1E293B"/>
          <ellipse cx="230" cy="182" rx="6" ry="10" fill="#1E293B"/>
          <path d="M174 202 Q200 220 226 202" fill="none" stroke="#1E293B" stroke-width="4.5" stroke-linecap="round"/>
        `
      },
      {
        label: 'Orange',
        swatches: [{ name: 'Orange', hex: '#FB923C' }, { name: 'Green', hex: '#22C55E' }],
        svg: (c) => `
          <circle cx="200" cy="206" r="116" fill="${f(c, '#FB923C')}" stroke="#1E293B" stroke-width="6.5"/>
          <path d="M200 90 Q206 58 222 44" fill="none" stroke="${c ? '#78350F' : '#1E293B'}" stroke-width="7.5" stroke-linecap="round"/>
          <path d="M204 72 C234 40, 286 50, 274 86 C256 102, 222 92, 204 72 Z" fill="${f(c, '#22C55E')}" stroke="#1E293B" stroke-width="5.5" stroke-linejoin="round"/>
          <path d="M210 74 Q240 72 264 74" fill="none" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/>
          <circle cx="136" cy="142" r="4" fill="#1E293B" opacity="0.35"/><circle cx="152" cy="128" r="4" fill="#1E293B" opacity="0.35"/><circle cx="256" cy="138" r="4" fill="#1E293B" opacity="0.35"/>
          <circle cx="164" cy="196" r="10.5" fill="#1E293B"/><circle cx="236" cy="196" r="10.5" fill="#1E293B"/>
          <circle cx="168" cy="192" r="3.5" fill="#FFFFFF"/><circle cx="240" cy="192" r="3.5" fill="#FFFFFF"/>
          <path d="M174 232 Q200 256 226 232" fill="none" stroke="#1E293B" stroke-width="5.5" stroke-linecap="round"/>
        `
      },
      {
        label: 'Pineapple',
        swatches: [{ name: 'Yellow', hex: '#F59E0B' }, { name: 'Green', hex: '#16A34A' }],
        svg: (c) => `
          <path d="M150 128 L118 65 L162 96 L156 42 L192 86 L200 30 L208 86 L244 42 L238 96 L282 65 L250 128 Z" fill="${f(c, '#16A34A')}" stroke="#1E293B" stroke-width="5.5" stroke-linejoin="round"/>
          <ellipse cx="200" cy="228" rx="88" ry="104" fill="${f(c, '#F59E0B')}" stroke="#1E293B" stroke-width="6.5"/>
          <path d="M135 168 L265 280 M120 214 L242 318 M156 134 L280 242 M265 168 L135 280 M280 214 L158 318 M244 134 L120 242" stroke="#1E293B" stroke-width="3.8" opacity="0.55"/>
          <circle cx="172" cy="212" r="9.5" fill="#1E293B"/><circle cx="228" cy="212" r="9.5" fill="#1E293B"/>
          <circle cx="175" cy="208" r="3" fill="#FFFFFF"/><circle cx="231" cy="208" r="3" fill="#FFFFFF"/>
          <path d="M180 244 Q200 262 220 244" fill="none" stroke="#1E293B" stroke-width="5" stroke-linecap="round"/>
        `
      },
      {
        label: 'Cherry',
        swatches: [{ name: 'Red', hex: '#E11D48' }, { name: 'Green', hex: '#22C55E' }],
        svg: (c) => `
          <path d="M136 208 Q166 104 205 64 M264 208 Q234 104 205 64" fill="none" stroke="${c ? '#15803D' : '#1E293B'}" stroke-width="6.5" stroke-linecap="round"/>
          <path d="M205 64 C236 38, 286 48, 274 84 C256 100, 222 88, 205 64 Z" fill="${f(c, '#22C55E')}" stroke="#1E293B" stroke-width="5.5" stroke-linejoin="round"/>
          <circle cx="136" cy="252" r="58" fill="${f(c, '#E11D48')}" stroke="#1E293B" stroke-width="6.5"/>
          <circle cx="264" cy="252" r="58" fill="${f(c, '#E11D48')}" stroke="#1E293B" stroke-width="6.5"/>
          <circle cx="118" cy="242" r="7" fill="#1E293B"/><circle cx="152" cy="242" r="7" fill="#1E293B"/>
          <path d="M124 264 Q136 276 148 264" fill="none" stroke="#1E293B" stroke-width="4.5" stroke-linecap="round"/>
          <circle cx="246" cy="242" r="7" fill="#1E293B"/><circle cx="280" cy="242" r="7" fill="#1E293B"/>
          <path d="M252 264 Q264 276 276 264" fill="none" stroke="#1E293B" stroke-width="4.5" stroke-linecap="round"/>
        `
      },
      {
        label: 'Pear',
        swatches: [{ name: 'Light Green', hex: '#84CC16' }, { name: 'Green', hex: '#22C55E' }],
        svg: (c) => `
          <path d="M200 84 C238 84, 246 135, 258 168 C278 206, 298 238, 284 282 C268 322, 232 332, 200 332 C168 332, 132 322, 116 282 C102 238, 122 206, 142 168 C154 135, 162 84, 200 84 Z" fill="${f(c, '#84CC16')}" stroke="#1E293B" stroke-width="6.5" stroke-linejoin="round"/>
          <path d="M200 84 Q205 52 218 42" fill="none" stroke="${c ? '#78350F' : '#1E293B'}" stroke-width="7.5" stroke-linecap="round"/>
          <path d="M204 70 C234 42, 278 52, 266 84 C248 96, 220 84, 204 70 Z" fill="${f(c, '#22C55E')}" stroke="#1E293B" stroke-width="5.5" stroke-linejoin="round"/>
          <circle cx="174" cy="228" r="9.5" fill="#1E293B"/><circle cx="226" cy="228" r="9.5" fill="#1E293B"/>
          <circle cx="177" cy="224" r="3" fill="#FFFFFF"/><circle cx="229" cy="224" r="3" fill="#FFFFFF"/>
          <path d="M182 260 Q200 280 218 260" fill="none" stroke="#1E293B" stroke-width="5.5" stroke-linecap="round"/>
        `
      }
    ]
  },

  coloring_animals: {
    bookTitle: 'MY FIRST ANIMALS COLORING BOOK',
    bookSubtitle: '8 Cute Animal Coloring Pages with Color Reference Guides',
    accent: '#EA580C',
    items: [
      {
        label: 'Happy Lion',
        swatches: [{ name: 'Orange', hex: '#F97316' }, { name: 'Yellow', hex: '#FACC15' }],
        svg: (c) => `
          <path d="M200 45 C225 45, 240 68, 260 65 C285 60, 300 85, 312 105 C334 118, 336 146, 324 166 C340 188, 332 218, 312 232 C318 258, 296 282, 272 284 C264 308, 236 320, 212 310 C200 326, 174 326, 162 310 C138 320, 110 308, 102 284 C78 282, 56 258, 62 232 C42 218, 34 188, 50 166 C38 146, 40 118, 62 105 C74 85, 89 60, 114 65 C134 68, 149 45, 200 45 Z" fill="${f(c, '#F97316')}" stroke="#1E293B" stroke-width="6.5" stroke-linejoin="round"/>
          <circle cx="126" cy="108" r="28" fill="${f(c, '#FDE047')}" stroke="#1E293B" stroke-width="5.5"/>
          <circle cx="274" cy="108" r="28" fill="${f(c, '#FDE047')}" stroke="#1E293B" stroke-width="5.5"/>
          <circle cx="200" cy="186" r="94" fill="${f(c, '#FACC15')}" stroke="#1E293B" stroke-width="6"/>
          <circle cx="164" cy="168" r="11" fill="#1E293B"/><circle cx="236" cy="168" r="11" fill="#1E293B"/>
          <circle cx="168" cy="164" r="3.8" fill="#FFFFFF"/><circle cx="240" cy="164" r="3.8" fill="#FFFFFF"/>
          <polygon points="200,192 184,212 216,212" fill="${f(c, '#78350F')}" stroke="#1E293B" stroke-width="5" stroke-linejoin="round"/>
          <path d="M172 228 Q186 244 200 228 Q214 244 228 228" fill="none" stroke="#1E293B" stroke-width="5" stroke-linecap="round"/>
          <line x1="92" y1="196" x2="138" y2="202" stroke="#1E293B" stroke-width="4" stroke-linecap="round"/>
          <line x1="92" y1="218" x2="138" y2="216" stroke="#1E293B" stroke-width="4" stroke-linecap="round"/>
          <line x1="308" y1="196" x2="262" y2="202" stroke="#1E293B" stroke-width="4" stroke-linecap="round"/>
          <line x1="308" y1="218" x2="262" y2="216" stroke="#1E293B" stroke-width="4" stroke-linecap="round"/>
        `
      },
      {
        label: 'Friendly Whale',
        swatches: [{ name: 'Blue', hex: '#38BDF8' }, { name: 'Sky', hex: '#BAE6FD' }],
        svg: (c) => `
          <path d="M58 218 C58 112, 238 102, 304 198 C324 228, 364 202, 384 156 C404 198, 394 254, 344 264 C288 276, 254 280, 168 280 C92 280, 58 260, 58 218 Z" fill="${f(c, '#38BDF8')}" stroke="#1E293B" stroke-width="6.5" stroke-linejoin="round"/>
          <path d="M108 268 C135 232, 225 232, 245 274" fill="${f(c, '#BAE6FD')}" stroke="#1E293B" stroke-width="5"/>
          <circle cx="122" cy="196" r="11" fill="#1E293B"/><circle cx="125" cy="192" r="3.8" fill="#FFFFFF"/>
          <path d="M105 234 Q142 252 180 234" fill="none" stroke="#1E293B" stroke-width="5" stroke-linecap="round"/>
          <path d="M188 118 Q172 68 136 74 M188 118 Q214 62 246 76" fill="none" stroke="${c ? '#0284C7' : '#1E293B'}" stroke-width="5.5" stroke-linecap="round"/>
          <path d="M35 316 Q90 292 145 316 T255 316 T365 316" fill="none" stroke="${c ? '#0EA5E9' : '#1E293B'}" stroke-width="5.5" stroke-linecap="round"/>
        `
      },
      {
        label: 'Cute Cat',
        swatches: [{ name: 'Peach', hex: '#FDBA74' }, { name: 'Pink', hex: '#F472B6' }],
        svg: (c) => `
          <polygon points="102,155 112,62 178,118" fill="${f(c, '#FDBA74')}" stroke="#1E293B" stroke-width="6" stroke-linejoin="round"/>
          <polygon points="118,136 124,88 158,118" fill="${f(c, '#F9A8D4')}" stroke="#1E293B" stroke-width="4"/>
          <polygon points="298,155 288,62 222,118" fill="${f(c, '#FDBA74')}" stroke="#1E293B" stroke-width="6" stroke-linejoin="round"/>
          <polygon points="282,136 276,88 242,118" fill="${f(c, '#F9A8D4')}" stroke="#1E293B" stroke-width="4"/>
          <circle cx="200" cy="202" r="106" fill="${f(c, '#FED7AA')}" stroke="#1E293B" stroke-width="6.5"/>
          <circle cx="162" cy="182" r="11.5" fill="#1E293B"/><circle cx="238" cy="182" r="11.5" fill="#1E293B"/>
          <circle cx="166" cy="178" r="3.8" fill="#FFFFFF"/><circle cx="242" cy="178" r="3.8" fill="#FFFFFF"/>
          <polygon points="200,206 186,222 214,222" fill="${f(c, '#F472B6')}" stroke="#1E293B" stroke-width="4.5" stroke-linejoin="round"/>
          <path d="M174 238 Q187 254 200 238 Q213 254 226 238" fill="none" stroke="#1E293B" stroke-width="5" stroke-linecap="round"/>
          <line x1="72" y1="195" x2="128" y2="202" stroke="#1E293B" stroke-width="4.5" stroke-linecap="round"/>
          <line x1="72" y1="220" x2="128" y2="218" stroke="#1E293B" stroke-width="4.5" stroke-linecap="round"/>
          <line x1="328" y1="195" x2="272" y2="202" stroke="#1E293B" stroke-width="4.5" stroke-linecap="round"/>
          <line x1="328" y1="220" x2="272" y2="218" stroke="#1E293B" stroke-width="4.5" stroke-linecap="round"/>
        `
      },
      {
        label: 'Little Duck',
        swatches: [{ name: 'Yellow', hex: '#FDE047' }, { name: 'Orange', hex: '#F97316' }],
        svg: (c) => `
          <ellipse cx="215" cy="245" rx="108" ry="78" fill="${f(c, '#FDE047')}" stroke="#1E293B" stroke-width="6.5"/>
          <circle cx="148" cy="142" r="64" fill="${f(c, '#FDE047')}" stroke="#1E293B" stroke-width="6.5"/>
          <path d="M148 78 Q154 54 170 62" fill="none" stroke="#1E293B" stroke-width="5" stroke-linecap="round"/>
          <polygon points="88,140 40,158 88,176" fill="${f(c, '#F97316')}" stroke="#1E293B" stroke-width="5.5" stroke-linejoin="round"/>
          <circle cx="130" cy="128" r="10.5" fill="#1E293B"/><circle cx="134" cy="124" r="3.5" fill="#FFFFFF"/>
          <path d="M178 232 C215 204, 278 214, 278 248 C278 276, 215 282, 178 262 Z" fill="${f(c, '#FACC15')}" stroke="#1E293B" stroke-width="5"/>
          <path d="M62 325 Q125 308 188 325 T318 325" fill="none" stroke="${c ? '#38BDF8' : '#1E293B'}" stroke-width="5" stroke-linecap="round"/>
        `
      },
      {
        label: 'Smiley Fish',
        swatches: [{ name: 'Sky Blue', hex: '#38BDF8' }, { name: 'Orange', hex: '#FB923C' }],
        svg: (c) => `
          <path d="M175 106 Q205 64 236 108" fill="${f(c, '#FB923C')}" stroke="#1E293B" stroke-width="5.5" stroke-linejoin="round"/>
          <polygon points="278,185 358,112 342,185 358,258" fill="${f(c, '#FB923C')}" stroke="#1E293B" stroke-width="6" stroke-linejoin="round"/>
          <ellipse cx="178" cy="185" rx="115" ry="82" fill="${f(c, '#38BDF8')}" stroke="#1E293B" stroke-width="6.5"/>
          <circle cx="116" cy="164" r="11" fill="#1E293B"/><circle cx="120" cy="160" r="3.5" fill="#FFFFFF"/>
          <path d="M106 208 Q134 232 162 208" fill="none" stroke="#1E293B" stroke-width="5.5" stroke-linecap="round"/>
          <path d="M178 135 Q200 185 178 235 M216 125 Q238 185 216 245" fill="none" stroke="#1E293B" stroke-width="5" stroke-linecap="round"/>
          <circle cx="52" cy="128" r="12" fill="${f(c, '#BAE6FD')}" stroke="#1E293B" stroke-width="4"/>
          <circle cx="38" cy="94" r="9" fill="${f(c, '#BAE6FD')}" stroke="#1E293B" stroke-width="3.5"/>
        `
      },
      {
        label: 'Pretty Butterfly',
        swatches: [{ name: 'Pink', hex: '#EC4899' }, { name: 'Yellow', hex: '#FACC15' }, { name: 'Purple', hex: '#A855F7' }],
        svg: (c) => `
          <path d="M192 165 C140 80, 48 82, 58 158 C65 205, 130 210, 190 198 Z" fill="${f(c, '#EC4899')}" stroke="#1E293B" stroke-width="6" stroke-linejoin="round"/>
          <path d="M208 165 C260 80, 352 82, 342 158 C335 205, 270 210, 210 198 Z" fill="${f(c, '#EC4899')}" stroke="#1E293B" stroke-width="6" stroke-linejoin="round"/>
          <path d="M190 205 C120 208, 72 252, 95 292 C122 325, 178 282, 192 228 Z" fill="${f(c, '#A855F7')}" stroke="#1E293B" stroke-width="6" stroke-linejoin="round"/>
          <path d="M210 205 C280 208, 328 252, 305 292 C278 325, 222 282, 208 228 Z" fill="${f(c, '#A855F7')}" stroke="#1E293B" stroke-width="6" stroke-linejoin="round"/>
          <circle cx="116" cy="148" r="22" fill="${f(c, '#FACC15')}" stroke="#1E293B" stroke-width="4.5"/>
          <circle cx="284" cy="148" r="22" fill="${f(c, '#FACC15')}" stroke="#1E293B" stroke-width="4.5"/>
          <ellipse cx="200" cy="202" rx="20" ry="88" fill="${f(c, '#334155')}" stroke="#1E293B" stroke-width="6"/>
          <path d="M192 114 Q172 68 150 74 M208 114 Q228 68 250 74" fill="none" stroke="#1E293B" stroke-width="5.5" stroke-linecap="round"/>
        `
      },
      {
        label: 'Hopping Frog',
        swatches: [{ name: 'Green', hex: '#4ADE80' }, { name: 'Light Green', hex: '#BBF7D0' }],
        svg: (c) => `
          <ellipse cx="200" cy="296" rx="145" ry="32" fill="${f(c, '#22C55E')}" stroke="#1E293B" stroke-width="5.5"/>
          <circle cx="135" cy="116" r="36" fill="${f(c, '#4ADE80')}" stroke="#1E293B" stroke-width="6"/>
          <circle cx="265" cy="116" r="36" fill="${f(c, '#4ADE80')}" stroke="#1E293B" stroke-width="6"/>
          <ellipse cx="200" cy="212" rx="115" ry="86" fill="${f(c, '#4ADE80')}" stroke="#1E293B" stroke-width="6.5"/>
          <ellipse cx="200" cy="242" rx="76" ry="48" fill="${f(c, '#BBF7D0')}" stroke="#1E293B" stroke-width="4.5"/>
          <circle cx="135" cy="116" r="14" fill="#1E293B"/><circle cx="265" cy="116" r="14" fill="#1E293B"/>
          <circle cx="139" cy="111" r="4" fill="#FFFFFF"/><circle cx="269" cy="111" r="4" fill="#FFFFFF"/>
          <path d="M148 180 Q200 218 252 180" fill="none" stroke="#1E293B" stroke-width="5.5" stroke-linecap="round"/>
        `
      },
      {
        label: 'Sweet Bear',
        swatches: [{ name: 'Brown', hex: '#D97706' }, { name: 'Cream', hex: '#FDE68A' }],
        svg: (c) => `
          <circle cx="114" cy="112" r="40" fill="${f(c, '#D97706')}" stroke="#1E293B" stroke-width="6"/>
          <circle cx="114" cy="112" r="22" fill="${f(c, '#FDE68A')}" stroke="#1E293B" stroke-width="4"/>
          <circle cx="286" cy="112" r="40" fill="${f(c, '#D97706')}" stroke="#1E293B" stroke-width="6"/>
          <circle cx="286" cy="112" r="22" fill="${f(c, '#FDE68A')}" stroke="#1E293B" stroke-width="4"/>
          <circle cx="200" cy="200" r="106" fill="${f(c, '#D97706')}" stroke="#1E293B" stroke-width="6.5"/>
          <ellipse cx="200" cy="224" rx="48" ry="38" fill="${f(c, '#FDE68A')}" stroke="#1E293B" stroke-width="5"/>
          <circle cx="160" cy="176" r="10.5" fill="#1E293B"/><circle cx="240" cy="176" r="10.5" fill="#1E293B"/>
          <circle cx="163" cy="172" r="3.5" fill="#FFFFFF"/><circle cx="243" cy="172" r="3.5" fill="#FFFFFF"/>
          <ellipse cx="200" cy="212" rx="15" ry="11" fill="#1E293B"/>
          <path d="M180 234 Q200 250 220 234" fill="none" stroke="#1E293B" stroke-width="5" stroke-linecap="round"/>
        `
      }
    ]
  },

  coloring_vehicles: {
    bookTitle: 'MY FIRST VEHICLES COLORING BOOK',
    bookSubtitle: '6 Fun Vehicle Coloring Pages with Color Reference Guides',
    accent: '#2563EB',
    items: [
      {
        label: 'Cute Car',
        swatches: [{ name: 'Red', hex: '#EF4444' }, { name: 'Blue', hex: '#7DD3FC' }, { name: 'Black', hex: '#334155' }],
        svg: (c) => `
          <path d="M62 246 C50 246, 46 210, 56 188 C68 164, 96 158, 108 156 C128 106, 164 88, 212 88 C258 88, 286 112, 302 158 C332 162, 354 176, 358 206 C362 232, 352 246, 336 246 Z" fill="${f(c, '#EF4444')}" stroke="#1E293B" stroke-width="6.5" stroke-linejoin="round"/>
          <path d="M124 156 C138 118, 166 106, 206 106 L206 156 Z" fill="${f(c, '#7DD3FC')}" stroke="#1E293B" stroke-width="5.5" stroke-linejoin="round"/>
          <path d="M220 106 C252 106, 274 122, 286 156 L220 156 Z" fill="${f(c, '#7DD3FC')}" stroke="#1E293B" stroke-width="5.5" stroke-linejoin="round"/>
          <rect x="234" y="178" width="22" height="8" rx="4" fill="#1E293B"/>
          <ellipse cx="348" cy="198" rx="10" ry="14" fill="${f(c, '#FDE047')}" stroke="#1E293B" stroke-width="4.5"/>
          <circle cx="118" cy="248" r="38" fill="${f(c, '#334155')}" stroke="#1E293B" stroke-width="6"/>
          <circle cx="118" cy="248" r="18" fill="#FFFFFF" stroke="#1E293B" stroke-width="4.5"/>
          <circle cx="282" cy="248" r="38" fill="${f(c, '#334155')}" stroke="#1E293B" stroke-width="6"/>
          <circle cx="282" cy="248" r="18" fill="#FFFFFF" stroke="#1E293B" stroke-width="4.5"/>
        `
      },
      {
        label: 'School Bus',
        swatches: [{ name: 'Yellow', hex: '#FACC15' }, { name: 'Sky Blue', hex: '#BAE6FD' }],
        svg: (c) => `
          <path d="M52 102 C52 88, 64 78, 82 78 L312 78 C332 78, 348 92, 348 118 L348 248 L52 248 Z" fill="${f(c, '#FACC15')}" stroke="#1E293B" stroke-width="6.5" stroke-linejoin="round"/>
          <rect x="76" y="108" width="54" height="54" rx="8" fill="${f(c, '#BAE6FD')}" stroke="#1E293B" stroke-width="5"/>
          <rect x="148" y="108" width="54" height="54" rx="8" fill="${f(c, '#BAE6FD')}" stroke="#1E293B" stroke-width="5"/>
          <rect x="220" y="108" width="54" height="54" rx="8" fill="${f(c, '#BAE6FD')}" stroke="#1E293B" stroke-width="5"/>
          <path d="M292 108 L330 108 L336 162 L292 162 Z" fill="${f(c, '#BAE6FD')}" stroke="#1E293B" stroke-width="5" stroke-linejoin="round"/>
          <line x1="52" y1="186" x2="348" y2="186" stroke="#1E293B" stroke-width="4.5"/>
          <circle cx="118" cy="250" r="36" fill="${f(c, '#334155')}" stroke="#1E293B" stroke-width="6"/>
          <circle cx="118" cy="250" r="16" fill="#FFFFFF" stroke="#1E293B" stroke-width="4.5"/>
          <circle cx="282" cy="250" r="36" fill="${f(c, '#334155')}" stroke="#1E293B" stroke-width="6"/>
          <circle cx="282" cy="250" r="16" fill="#FFFFFF" stroke="#1E293B" stroke-width="4.5"/>
        `
      },
      {
        label: 'Space Rocket',
        swatches: [{ name: 'Red', hex: '#EF4444' }, { name: 'Orange', hex: '#F97316' }, { name: 'Blue', hex: '#38BDF8' }],
        svg: (c) => `
          <path d="M200 38 C265 98, 275 218, 245 278 L155 278 C125 218, 135 98, 200 38 Z" fill="${f(c, '#E2E8F0')}" stroke="#1E293B" stroke-width="6.5" stroke-linejoin="round"/>
          <path d="M164 98 Q200 108 236 98" fill="none" stroke="#1E293B" stroke-width="5"/>
          <polygon points="152,202 96,282 155,262" fill="${f(c, '#EF4444')}" stroke="#1E293B" stroke-width="6" stroke-linejoin="round"/>
          <polygon points="248,202 304,282 245,262" fill="${f(c, '#EF4444')}" stroke="#1E293B" stroke-width="6" stroke-linejoin="round"/>
          <circle cx="200" cy="158" r="34" fill="${f(c, '#38BDF8')}" stroke="#1E293B" stroke-width="6"/>
          <path d="M172 278 Q200 352 228 278" fill="${f(c, '#F97316')}" stroke="#1E293B" stroke-width="5.5"/>
          <polygon points="78,92 85,108 102,110 89,122 92,138 78,130 64,138 67,122 54,110 71,108" fill="${f(c, '#FACC15')}" stroke="#1E293B" stroke-width="4"/>
          <polygon points="324,78 331,94 348,96 335,108 338,124 324,116 310,124 313,108 300,96 317,94" fill="${f(c, '#FACC15')}" stroke="#1E293B" stroke-width="4"/>
        `
      },
      {
        label: 'Sailboat',
        swatches: [{ name: 'Orange', hex: '#F97316' }, { name: 'Yellow', hex: '#FDE047' }, { name: 'Blue', hex: '#0EA5E9' }],
        svg: (c) => `
          <polygon points="200,48 200,222 86,222" fill="${f(c, '#FDE047')}" stroke="#1E293B" stroke-width="6" stroke-linejoin="round"/>
          <polygon points="206,78 206,222 296,222" fill="${f(c, '#FB7185')}" stroke="#1E293B" stroke-width="6" stroke-linejoin="round"/>
          <polygon points="60,235 340,235 300,298 100,298" fill="${f(c, '#F97316')}" stroke="#1E293B" stroke-width="6.5" stroke-linejoin="round"/>
          <circle cx="145" cy="266" r="10" fill="#FFFFFF" stroke="#1E293B" stroke-width="4"/>
          <circle cx="200" cy="266" r="10" fill="#FFFFFF" stroke="#1E293B" stroke-width="4"/>
          <circle cx="255" cy="266" r="10" fill="#FFFFFF" stroke="#1E293B" stroke-width="4"/>
          <path d="M38 324 Q94 300 150 324 T262 324 T362 324" fill="none" stroke="${c ? '#0EA5E9' : '#1E293B'}" stroke-width="5.5" stroke-linecap="round"/>
        `
      },
      {
        label: 'Airplane',
        swatches: [{ name: 'Blue', hex: '#38BDF8' }, { name: 'Red', hex: '#EF4444' }],
        svg: (c) => `
          <path d="M88 188 L56 138 L92 138 L128 178 Z" fill="${f(c, '#EF4444')}" stroke="#1E293B" stroke-width="5.5" stroke-linejoin="round"/>
          <ellipse cx="212" cy="195" rx="134" ry="42" fill="${f(c, '#38BDF8')}" stroke="#1E293B" stroke-width="6.5"/>
          <polygon points="168,158 232,74 268,74 226,158" fill="${f(c, '#EF4444')}" stroke="#1E293B" stroke-width="6" stroke-linejoin="round"/>
          <polygon points="168,232 232,312 268,312 226,232" fill="${f(c, '#EF4444')}" stroke="#1E293B" stroke-width="6" stroke-linejoin="round"/>
          <circle cx="152" cy="195" r="14" fill="#FFFFFF" stroke="#1E293B" stroke-width="4.5"/>
          <circle cx="198" cy="195" r="14" fill="#FFFFFF" stroke="#1E293B" stroke-width="4.5"/>
          <circle cx="244" cy="195" r="14" fill="#FFFFFF" stroke="#1E293B" stroke-width="4.5"/>
          <path d="M294 176 Q315 195 294 214" fill="none" stroke="#1E293B" stroke-width="4.5"/>
        `
      },
      {
        label: 'Hot Air Balloon',
        swatches: [{ name: 'Pink', hex: '#EC4899' }, { name: 'Yellow', hex: '#FACC15' }, { name: 'Brown', hex: '#B45309' }],
        svg: (c) => `
          <circle cx="200" cy="150" r="104" fill="${f(c, '#EC4899')}" stroke="#1E293B" stroke-width="6.5"/>
          <ellipse cx="200" cy="150" rx="48" ry="104" fill="${f(c, '#FACC15')}" stroke="#1E293B" stroke-width="5.5"/>
          <line x1="162" y1="246" x2="174" y2="286" stroke="#1E293B" stroke-width="5"/>
          <line x1="238" y1="246" x2="226" y2="286" stroke="#1E293B" stroke-width="5"/>
          <rect x="164" y="286" width="72" height="50" rx="10" fill="${f(c, '#B45309')}" stroke="#1E293B" stroke-width="6"/>
        `
      }
    ]
  },

  coloring_vegetables: {
    bookTitle: 'MY FIRST VEGETABLES & NATURE BOOK',
    bookSubtitle: '6 Fun Vegetable & Nature Coloring Pages with Color Reference Guides',
    accent: '#16A34A',
    items: [
      {
        label: 'Carrot',
        swatches: [{ name: 'Orange', hex: '#F97316' }, { name: 'Green', hex: '#22C55E' }],
        svg: (c) => `
          <path d="M168 108 L142 42 L184 82 L200 28 L216 82 L258 42 L232 108 Z" fill="${f(c, '#22C55E')}" stroke="#1E293B" stroke-width="6" stroke-linejoin="round"/>
          <path d="M134 126 C134 96, 266 96, 266 126 L216 328 C206 342, 194 342, 184 328 Z" fill="${f(c, '#F97316')}" stroke="#1E293B" stroke-width="6.5" stroke-linejoin="round"/>
          <line x1="156" y1="168" x2="196" y2="168" stroke="#1E293B" stroke-width="4.5" stroke-linecap="round"/>
          <line x1="205" y1="218" x2="238" y2="218" stroke="#1E293B" stroke-width="4.5" stroke-linecap="round"/>
          <line x1="176" y1="262" x2="206" y2="262" stroke="#1E293B" stroke-width="4.5" stroke-linecap="round"/>
        `
      },
      {
        label: 'Tomato',
        swatches: [{ name: 'Red', hex: '#EF4444' }, { name: 'Green', hex: '#22C55E' }],
        svg: (c) => `
          <circle cx="200" cy="206" r="112" fill="${f(c, '#EF4444')}" stroke="#1E293B" stroke-width="6.5"/>
          <path d="M142 102 L176 76 L200 98 L224 76 L258 102 L226 118 L200 104 L174 118 Z" fill="${f(c, '#22C55E')}" stroke="#1E293B" stroke-width="5.5" stroke-linejoin="round"/>
          <circle cx="164" cy="196" r="10.5" fill="#1E293B"/><circle cx="236" cy="196" r="10.5" fill="#1E293B"/>
          <circle cx="168" cy="192" r="3.5" fill="#FFFFFF"/><circle cx="240" cy="192" r="3.5" fill="#FFFFFF"/>
          <path d="M174 232 Q200 256 226 232" fill="none" stroke="#1E293B" stroke-width="5.5" stroke-linecap="round"/>
        `
      },
      {
        label: 'Brinjal',
        swatches: [{ name: 'Purple', hex: '#9333EA' }, { name: 'Green', hex: '#22C55E' }],
        svg: (c) => `
          <ellipse cx="200" cy="222" rx="90" ry="112" fill="${f(c, '#9333EA')}" stroke="#1E293B" stroke-width="6.5"/>
          <path d="M142 136 L170 94 L200 116 L230 94 L258 136 L200 124 Z" fill="${f(c, '#22C55E')}" stroke="#1E293B" stroke-width="5.5" stroke-linejoin="round"/>
          <path d="M200 96 L200 58" stroke="${c ? '#15803D' : '#1E293B'}" stroke-width="8" stroke-linecap="round"/>
          <circle cx="172" cy="212" r="9.5" fill="#1E293B"/><circle cx="228" cy="212" r="9.5" fill="#1E293B"/>
          <path d="M178 242 Q200 262 222 242" fill="none" stroke="#1E293B" stroke-width="5.5" stroke-linecap="round"/>
        `
      },
      {
        label: 'Pumpkin',
        swatches: [{ name: 'Orange', hex: '#FB923C' }, { name: 'Green', hex: '#16A34A' }],
        svg: (c) => `
          <rect x="184" y="64" width="32" height="46" rx="8" fill="${f(c, '#16A34A')}" stroke="#1E293B" stroke-width="5.5"/>
          <ellipse cx="132" cy="212" rx="68" ry="102" fill="${f(c, '#F97316')}" stroke="#1E293B" stroke-width="6"/>
          <ellipse cx="268" cy="212" rx="68" ry="102" fill="${f(c, '#F97316')}" stroke="#1E293B" stroke-width="6"/>
          <ellipse cx="200" cy="212" rx="58" ry="108" fill="${f(c, '#FB923C')}" stroke="#1E293B" stroke-width="6.5"/>
        `
      },
      {
        label: 'Sunflower',
        swatches: [{ name: 'Yellow', hex: '#FACC15' }, { name: 'Brown', hex: '#92400E' }, { name: 'Green', hex: '#22C55E' }],
        svg: (c) => `
          <line x1="200" y1="220" x2="200" y2="345" stroke="${c ? '#22C55E' : '#1E293B'}" stroke-width="9" stroke-linecap="round"/>
          <path d="M200 282 C238 258, 268 272, 256 298 C240 310, 212 298, 200 282 Z" fill="${f(c, '#22C55E')}" stroke="#1E293B" stroke-width="5"/>
          <circle cx="200" cy="82" r="32" fill="${f(c, '#FACC15')}" stroke="#1E293B" stroke-width="5.5"/>
          <circle cx="255" cy="110" r="32" fill="${f(c, '#FACC15')}" stroke="#1E293B" stroke-width="5.5"/>
          <circle cx="272" cy="166" r="32" fill="${f(c, '#FACC15')}" stroke="#1E293B" stroke-width="5.5"/>
          <circle cx="242" cy="218" r="32" fill="${f(c, '#FACC15')}" stroke="#1E293B" stroke-width="5.5"/>
          <circle cx="158" cy="218" r="32" fill="${f(c, '#FACC15')}" stroke="#1E293B" stroke-width="5.5"/>
          <circle cx="128" cy="166" r="32" fill="${f(c, '#FACC15')}" stroke="#1E293B" stroke-width="5.5"/>
          <circle cx="145" cy="110" r="32" fill="${f(c, '#FACC15')}" stroke="#1E293B" stroke-width="5.5"/>
          <circle cx="200" cy="156" r="56" fill="${f(c, '#92400E')}" stroke="#1E293B" stroke-width="6"/>
        `
      },
      {
        label: 'Mushroom',
        swatches: [{ name: 'Red', hex: '#EF4444' }, { name: 'Cream', hex: '#FEF3C7' }],
        svg: (c) => `
          <rect x="158" y="205" width="84" height="118" rx="22" fill="${f(c, '#FEF3C7')}" stroke="#1E293B" stroke-width="6.5"/>
          <path d="M70 205 A130 122 0 0 1 330 205 Z" fill="${f(c, '#EF4444')}" stroke="#1E293B" stroke-width="6.5" stroke-linejoin="round"/>
          <circle cx="152" cy="145" r="22" fill="#FFFFFF" stroke="#1E293B" stroke-width="4.5"/>
          <circle cx="235" cy="134" r="18" fill="#FFFFFF" stroke="#1E293B" stroke-width="4.5"/>
          <circle cx="274" cy="175" r="14" fill="#FFFFFF" stroke="#1E293B" stroke-width="4.5"/>
        `
      }
    ]
  }
};

module.exports = { COLORING_CONCEPTS };
