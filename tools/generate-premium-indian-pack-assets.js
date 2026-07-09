const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const outDir = path.join(root, 'assets', 'templates', 'premium_indian_pack');
const W = 1080;
const H = 1080;

const specs = [
  { id: 'haldi_marigold_courtyard', title: 'Haldi Ceremony', subtitle: 'Yellow, laughter and family blessings', category: 'wedding', subcategory: 'haldi', label: 'Wedding', motif: 'haldiMarigold', palette: ['#431407', '#92400E', '#F59E0B', '#FDE68A', '#FFF7ED'], accent: '#FDE68A', tags: ['haldi', 'marigold', 'turmeric', 'wedding'] },
  { id: 'haldi_turmeric_splash_luxe', title: 'Haldi Celebration', subtitle: 'A joyful splash of turmeric and love', category: 'wedding', subcategory: 'haldi', label: 'Wedding', motif: 'turmericSplash', palette: ['#713F12', '#CA8A04', '#FBBF24', '#FEF3C7', '#FFF7ED'], accent: '#FDE68A', tags: ['haldi', 'turmeric splash', 'yellow wedding'] },
  { id: 'mehndi_emerald_courtyard', title: 'Mehndi Night', subtitle: 'Henna, music and unforgettable moments', category: 'wedding', subcategory: 'mehndi', label: 'Wedding', motif: 'mehndiCourtyard', palette: ['#052E16', '#166534', '#15803D', '#FACC15', '#ECFDF5'], accent: '#BBF7D0', tags: ['mehndi', 'henna', 'green wedding'] },
  { id: 'mehndi_jaali_lanterns', title: 'Mehndi Evening', subtitle: 'Lanterns, henna patterns and celebration', category: 'wedding', subcategory: 'mehndi', label: 'Wedding', motif: 'jaaliLanterns', palette: ['#052E16', '#064E3B', '#0F766E', '#D97706', '#FDE68A'], accent: '#FDE68A', tags: ['mehndi', 'lantern', 'jaali'] },
  { id: 'sangeet_spotlight_stage', title: 'Sangeet Night', subtitle: 'Music, dance and family energy', category: 'wedding', subcategory: 'sangeet', label: 'Wedding', motif: 'sangeetStage', palette: ['#16051F', '#581C87', '#C026D3', '#F97316', '#FDE68A'], accent: '#FDE047', tags: ['sangeet', 'dance', 'stage'] },
  { id: 'sangeet_dhol_neon', title: 'Sangeet Celebration', subtitle: 'Dhol beats and a glowing dance floor', category: 'wedding', subcategory: 'sangeet', label: 'Wedding', motif: 'dholStage', palette: ['#020617', '#1E1B4B', '#7C3AED', '#E11D48', '#FDE68A'], accent: '#FDE047', tags: ['sangeet', 'dhol', 'neon'] },
  { id: 'royal_mandap_floral_gold', title: 'Wedding Invitation', subtitle: 'A royal mandap wrapped in flowers', category: 'wedding', subcategory: 'wedding_invite', label: 'Wedding', motif: 'royalMandap', palette: ['#20030B', '#7F1D1D', '#BE123C', '#F59E0B', '#FDE68A'], accent: '#FDE68A', tags: ['wedding', 'mandap', 'royal', 'floral'] },
  { id: 'reception_black_gold_ballroom', title: 'Reception Night', subtitle: 'Dinner, blessings and an elegant evening', category: 'wedding', subcategory: 'reception', label: 'Wedding', motif: 'ballroom', palette: ['#020617', '#111827', '#78350F', '#A16207', '#FDE68A'], accent: '#FDE68A', tags: ['reception', 'black gold', 'ballroom'] },
  { id: 'south_indian_temple_silk', title: 'Muhurtham Ceremony', subtitle: 'Temple bells, silk and sacred vows', category: 'wedding', subcategory: 'south_indian', label: 'South Indian', motif: 'southTemple', palette: ['#3F0D12', '#7C2D12', '#D97706', '#FDE68A', '#FFF7ED'], accent: '#FDE68A', tags: ['south indian', 'muhurtham', 'temple', 'silk'] },
  { id: 'punjabi_dhol_baraat_royal', title: 'Baraat Welcome', subtitle: 'Dhol, lights and royal Punjabi energy', category: 'wedding', subcategory: 'punjabi', label: 'Punjabi', motif: 'punjabiDhol', palette: ['#450A0A', '#B91C1C', '#F97316', '#FACC15', '#FFF7ED'], accent: '#FDE68A', tags: ['punjabi', 'baraat', 'dhol', 'jaggo'] },
  { id: 'bengali_alpana_red_gold', title: 'Bengali Wedding', subtitle: 'Alpana, blessings and timeless tradition', category: 'wedding', subcategory: 'bengali', label: 'Bengali', motif: 'bengaliAlpana', palette: ['#3B0505', '#7F1D1D', '#DC2626', '#FDE68A', '#FFF7ED'], accent: '#FDE68A', tags: ['bengali', 'alpana', 'gaye holud', 'shubho drishti'] },
  { id: 'gujarati_garba_wedding', title: 'Garba Night', subtitle: 'Dandiya, rangoli and wedding joy', category: 'wedding', subcategory: 'west_indian', label: 'Gujarati', motif: 'garbaWedding', palette: ['#3B0764', '#A21CAF', '#F97316', '#FDE047', '#FFF7ED'], accent: '#FDE047', tags: ['gujarati', 'garba', 'dandiya', 'wedding'] },
  { id: 'marathi_sakharpuda_pearl', title: 'Sakharpuda', subtitle: 'A sweet promise before forever', category: 'wedding', subcategory: 'marathi', label: 'Marathi', motif: 'marathiPearl', palette: ['#431407', '#9A3412', '#EA580C', '#FDE68A', '#FFF7ED'], accent: '#FDE68A', tags: ['marathi', 'sakharpuda', 'halad', 'mangalashtak'] },
  { id: 'nikah_moonlit_jaali', title: 'Nikah Ceremony', subtitle: 'With duas, love and family blessings', category: 'wedding', subcategory: 'nikah', label: 'Nikah', motif: 'nikahJaali', palette: ['#020617', '#064E3B', '#0F766E', '#D97706', '#FDE68A'], accent: '#FDE68A', tags: ['nikah', 'muslim wedding', 'crescent', 'jaali'] },
  { id: 'christian_floral_chapel', title: 'Wedding Ceremony', subtitle: 'Vows, flowers and a blessed beginning', category: 'wedding', subcategory: 'christian', label: 'Christian', motif: 'chapelFloral', palette: ['#111827', '#7C2D12', '#BE123C', '#FBCFE8', '#FFF7ED'], accent: '#FBCFE8', tags: ['christian wedding', 'chapel', 'floral'] },
  { id: 'engagement_ring_garden', title: 'Engagement', subtitle: 'Two hearts, one beautiful promise', category: 'wedding', subcategory: 'engagement', label: 'Wedding', motif: 'ringGarden', palette: ['#1E1B4B', '#7C3AED', '#BE185D', '#FDE68A', '#FFF7ED'], accent: '#FDE68A', tags: ['engagement', 'ring ceremony', 'couple'] },
  { id: 'save_date_celestial_lotus', title: 'Save The Date', subtitle: 'The stars align for our celebration', category: 'wedding', subcategory: 'save_the_date', label: 'Wedding', motif: 'celestialLotus', palette: ['#020617', '#172554', '#4C1D95', '#F59E0B', '#FDE68A'], accent: '#FDE68A', tags: ['save the date', 'celestial', 'lotus'] },
  { id: 'bridal_entry_floral_canopy', title: 'Bride Entry', subtitle: 'A graceful walk into forever', category: 'wedding', subcategory: 'bride_entry', label: 'Wedding', motif: 'floralCanopy', palette: ['#500724', '#BE185D', '#F472B6', '#FDE68A', '#FFF7ED'], accent: '#FBCFE8', tags: ['bride entry', 'floral canopy', 'wedding'] },
  { id: 'cocktail_luxe_rooftop', title: 'Cocktail Night', subtitle: 'Dress sharp, dance late', category: 'wedding', subcategory: 'cocktail', label: 'Wedding', motif: 'cocktailRooftop', palette: ['#020617', '#111827', '#334155', '#A78BFA', '#FDE68A'], accent: '#C4B5FD', tags: ['cocktail', 'party', 'rooftop'] },
  { id: 'wedding_thank_you_floral', title: 'Thank You', subtitle: 'For your love, blessings and presence', category: 'wedding', subcategory: 'thank_you', label: 'Wedding', motif: 'thankYouFloral', palette: ['#4C0519', '#BE123C', '#F9A8D4', '#FDE68A', '#FFF7ED'], accent: '#FBCFE8', tags: ['wedding thank you', 'floral', 'family'] },

  { id: 'diwali_lotus_lantern_luxe', title: 'Happy Diwali', subtitle: 'Lotus lanterns and golden blessings', category: 'festival', subcategory: 'diwali', label: 'Diwali', motif: 'diwaliLotus', palette: ['#1B0718', '#4C0519', '#9A3412', '#F59E0B', '#FFF7AD'], accent: '#FDE68A', tags: ['diwali', 'lotus lantern', 'diyas'] },
  { id: 'holi_rang_mahal_luxe', title: 'Happy Holi', subtitle: 'A royal palace painted in color', category: 'festival', subcategory: 'holi', label: 'Holi', motif: 'rangMahal', palette: ['#3B0764', '#7C3AED', '#E11D48', '#F97316', '#FDE047'], accent: '#FDE047', tags: ['holi', 'rang mahal', 'colors'] },
  { id: 'eid_pearl_crescent_luxe', title: 'Eid Mubarak', subtitle: 'Pearl moonlight and graceful wishes', category: 'festival', subcategory: 'eid', label: 'Eid', motif: 'pearlCrescent', palette: ['#020617', '#064E3B', '#0F766E', '#D97706', '#FDE68A'], accent: '#FDE68A', tags: ['eid', 'crescent', 'pearls'] },
  { id: 'navratri_goddess_stage_luxe', title: 'Happy Navratri', subtitle: 'Devotion, rhythm and glowing aarti', category: 'festival', subcategory: 'navratri', label: 'Navratri', motif: 'goddessStage', palette: ['#4C0519', '#9D174D', '#F97316', '#FDE047', '#FFF7ED'], accent: '#FDE047', tags: ['navratri', 'goddess', 'aarti', 'garba'] },
  { id: 'ganesh_modak_palace_luxe', title: 'Ganesh Chaturthi', subtitle: 'Bappa, modak and golden beginnings', category: 'festival', subcategory: 'ganesh_chaturthi', label: 'Ganesh', motif: 'ganeshPalace', palette: ['#3F0D12', '#7C2D12', '#EA580C', '#FDE68A', '#FFF7ED'], accent: '#FDE68A', tags: ['ganesh', 'modak', 'bappa'] },
  { id: 'durga_shakti_luxe', title: 'Durga Puja', subtitle: 'Shakti, dhunuchi and festive light', category: 'festival', subcategory: 'durga_puja', label: 'Durga Puja', motif: 'durgaShakti', palette: ['#16040D', '#7F1D1D', '#DC2626', '#F97316', '#FDE68A'], accent: '#FDBA74', tags: ['durga puja', 'shakti', 'dhunuchi'] },
  { id: 'rakhi_royal_jewel_luxe', title: 'Raksha Bandhan', subtitle: 'A royal thread of love and care', category: 'festival', subcategory: 'raksha_bandhan', label: 'Rakhi', motif: 'royalRakhi', palette: ['#500724', '#BE185D', '#F97316', '#FDE68A', '#FFF7ED'], accent: '#FBCFE8', tags: ['rakhi', 'raksha bandhan', 'royal thread'] },
  { id: 'pongal_pookalam_harvest_luxe', title: 'Happy Pongal', subtitle: 'Pookalam, harvest and warm abundance', category: 'festival', subcategory: 'pongal_sankranti', label: 'Pongal', motif: 'pookalamHarvest', palette: ['#064E3B', '#15803D', '#CA8A04', '#FDE68A', '#FFF7ED'], accent: '#FDE68A', tags: ['pongal', 'pookalam', 'harvest'] },
  { id: 'janmashtami_peacock_palace', title: 'Happy Janmashtami', subtitle: 'Peacock feathers, flute and devotion', category: 'festival', subcategory: 'janmashtami', label: 'Janmashtami', motif: 'peacockPalace', palette: ['#172554', '#0E7490', '#16A34A', '#FDE047', '#FFF7ED'], accent: '#38BDF8', tags: ['janmashtami', 'krishna', 'peacock', 'flute'] },
  { id: 'independence_cinematic_tricolor', title: 'Independence Day', subtitle: 'A cinematic tribute to India', category: 'festival', subcategory: 'national', label: 'National', motif: 'cinematicTricolor', palette: ['#FF9933', '#FFFFFF', '#138808', '#0A3D91', '#F8FAFC'], accent: '#0A3D91', tags: ['independence day', 'tricolor', 'india'] }
];

function esc(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function defs(spec) {
  const [a, b, c, d, e] = spec.palette;
  return `
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${a}"/>
      <stop offset="32%" stop-color="${b}"/>
      <stop offset="62%" stop-color="${c}"/>
      <stop offset="86%" stop-color="${d}"/>
      <stop offset="100%" stop-color="${e || d}"/>
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="48%" r="60%">
      <stop offset="0%" stop-color="${spec.accent}" stop-opacity="0.36"/>
      <stop offset="52%" stop-color="${spec.accent}" stop-opacity="0.1"/>
      <stop offset="100%" stop-color="${spec.accent}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="line" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${spec.accent}" stop-opacity="0"/>
      <stop offset="50%" stop-color="${spec.accent}" stop-opacity="0.86"/>
      <stop offset="100%" stop-color="${spec.accent}" stop-opacity="0"/>
    </linearGradient>
    <filter id="shadow" x="-35%" y="-35%" width="170%" height="170%">
      <feDropShadow dx="0" dy="22" stdDeviation="20" flood-color="#000000" flood-opacity="0.42"/>
    </filter>
    <filter id="softGlow" x="-80%" y="-80%" width="260%" height="260%">
      <feGaussianBlur stdDeviation="8" result="blur"/>
      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <pattern id="grain" width="52" height="52" patternUnits="userSpaceOnUse">
      <circle cx="10" cy="12" r="2" fill="#FFFFFF" opacity="0.1"/>
      <circle cx="37" cy="34" r="1.5" fill="${spec.accent}" opacity="0.14"/>
    </pattern>
  </defs>`;
}

function sparkleField() {
  let out = '';
  for (let i = 0; i < 96; i++) {
    const x = 32 + ((i * 73) % 1016);
    const y = 44 + ((i * 109) % 750);
    const r = 1.5 + (i % 6) * 1.1;
    out += `<circle cx="${x}" cy="${y}" r="${r}" fill="#FFFFFF" opacity="${(0.07 + (i % 7) * 0.032).toFixed(2)}"/>`;
  }
  return out;
}

function beam(x, target, color, opacity = 0.12) {
  return `<path d="M${x} 110 L${target - 130} 830 L${target + 130} 830 Z" fill="${color}" opacity="${opacity}"/>`;
}

function petal(cx, cy, scale, accent) {
  let out = `<g transform="translate(${cx} ${cy}) scale(${scale})" filter="url(#softGlow)">`;
  const colors = [accent, '#FFFFFF', '#F97316', '#E11D48', '#22C55E', '#38BDF8'];
  for (let ring = 0; ring < 4; ring++) {
    const count = 12 + ring * 6;
    const radius = 42 + ring * 46;
    for (let i = 0; i < count; i++) {
      out += `<ellipse cx="0" cy="${-radius}" rx="${13 + ring * 3}" ry="${34 + ring * 7}" fill="${colors[(i + ring) % colors.length]}" opacity="${0.22 + ring * 0.035}" transform="rotate(${(360 / count) * i + ring * 9})"/>`;
    }
  }
  return `${out}<circle cx="0" cy="0" r="34" fill="${accent}" opacity="0.84"/><circle cx="0" cy="0" r="14" fill="#FFFFFF" opacity="0.7"/></g>`;
}

function diya(x, y, scale, accent) {
  return `<g transform="translate(${x} ${y}) scale(${scale})" filter="url(#softGlow)">
    <ellipse cx="0" cy="40" rx="72" ry="22" fill="#000000" opacity="0.25"/>
    <ellipse cx="0" cy="27" rx="60" ry="17" fill="#4C0519" opacity="0.86"/>
    <path d="M-76 18 C-42 62 42 62 76 18 C42 42 -42 42 -76 18Z" fill="${accent}" opacity="0.9"/>
    <path d="M0 -68 C40 -25 17 24 0 40 C-18 17 -34 -24 0 -68Z" fill="#FFF7AD"/>
    <path d="M0 -40 C21 -15 10 14 0 29 C-11 10 -18 -16 0 -40Z" fill="#F97316"/>
  </g>`;
}

function arch(x, y, w, h, color, opacity = 0.18) {
  return `<path d="M${x} ${y + h} V${y + h * 0.34} Q${x + w / 2} ${y - h * 0.13} ${x + w} ${y + h * 0.34} V${y + h} Z" fill="${color}" opacity="${opacity}"/>`;
}

function flower(x, y, scale, fill, center = '#FDE68A') {
  return `<g transform="translate(${x} ${y}) scale(${scale})" filter="url(#softGlow)">
    ${Array.from({ length: 8 }, (_, i) => `<ellipse cx="0" cy="-24" rx="12" ry="25" fill="${fill}" opacity="0.72" transform="rotate(${i * 45})"/>`).join('')}
    <circle cx="0" cy="0" r="13" fill="${center}" opacity="0.92"/>
  </g>`;
}

function flowerGarland(y, colorA, colorB, count = 12) {
  let out = `<g><path d="M95 ${y - 28} C300 ${y + 42} 780 ${y + 42} 985 ${y - 28}" fill="none" stroke="#FDE68A" stroke-width="8" opacity="0.42"/>`;
  for (let i = 0; i < count; i++) {
    const t = count === 1 ? 0 : i / (count - 1);
    const x = 115 + t * 850;
    const curve = Math.sin(t * Math.PI) * 60;
    out += flower(x, y + curve, 0.82, i % 2 ? colorA : colorB, '#FFF7AD');
  }
  return `${out}</g>`;
}

function bananaLeaf(x, y, scale, flip = 1) {
  return `<g transform="translate(${x} ${y}) scale(${scale * flip} ${scale})" filter="url(#softGlow)">
    <path d="M0 0 C85 -120 225 -145 330 -86 C210 -58 116 4 20 134 C-12 78 -14 36 0 0Z" fill="#22C55E" opacity="0.34"/>
    <path d="M18 110 C96 -5 190 -62 306 -86" stroke="#BBF7D0" stroke-width="8" opacity="0.32" fill="none"/>
  </g>`;
}

function templeGopuram(cx, y, scale, accent) {
  return `<g transform="translate(${cx} ${y}) scale(${scale})" filter="url(#shadow)">
    <path d="M-260 250 H260 V322 H-260Z" fill="#FFFFFF" opacity="0.12"/>
    <path d="M-210 250 H210 L174 174 H-174Z" fill="${accent}" opacity="0.20"/>
    <path d="M-165 174 H165 L130 102 H-130Z" fill="#FFFFFF" opacity="0.13"/>
    <path d="M-115 102 H115 L84 38 H-84Z" fill="${accent}" opacity="0.18"/>
    <path d="M-70 38 H70 L38 -26 H-38Z" fill="#FFFFFF" opacity="0.12"/>
    <path d="M-22 -26 H22 L0 -72Z" fill="${accent}" opacity="0.38"/>
    ${Array.from({ length: 7 }, (_, i) => `<rect x="${-178 + i * 59}" y="190" width="28" height="60" rx="12" fill="#3F0D12" opacity="0.28"/>`).join('')}
    ${Array.from({ length: 5 }, (_, i) => `<circle cx="${-112 + i * 56}" cy="126" r="13" fill="#FFF7AD" opacity="0.42"/>`).join('')}
  </g>`;
}

function mandap(cx, y, scale, accent) {
  const garland = Array.from(
    { length: 9 },
    (_, i) => flower(-280 + i * 70, 54 + Math.sin((i / 8) * Math.PI) * 32, 0.62, i % 2 ? '#F97316' : '#FDE047', '#FFF7AD')
  ).join('');
  return `<g transform="translate(${cx} ${y}) scale(${scale})" filter="url(#shadow)">
    <path d="M-330 60 Q0 -180 330 60" fill="none" stroke="${accent}" stroke-width="24" opacity="0.58"/>
    <path d="M-275 58 Q0 -128 275 58" fill="none" stroke="#FFFFFF" stroke-width="8" opacity="0.25"/>
    <path d="M-270 58 V300 M270 58 V300" stroke="${accent}" stroke-width="20" opacity="0.45"/>
    <path d="M-330 305 H330" stroke="${accent}" stroke-width="16" opacity="0.34"/>
    <path d="M-300 34 C-140 92 140 92 300 34" fill="none" stroke="#FDE68A" stroke-width="7" opacity="0.36"/>
    ${garland}
  </g>`;
}

function haldiBowl(x, y, scale, accent) {
  return `<g transform="translate(${x} ${y}) scale(${scale})" filter="url(#softGlow)">
    <ellipse cx="0" cy="45" rx="96" ry="27" fill="#000000" opacity="0.18"/>
    <path d="M-110 0 C-76 94 76 94 110 0 C70 36 -70 36 -110 0Z" fill="${accent}" opacity="0.82"/>
    <ellipse cx="0" cy="0" rx="112" ry="34" fill="#FFF7AD" opacity="0.62"/>
    <circle cx="-28" cy="-8" r="28" fill="#FACC15" opacity="0.72"/>
    <circle cx="24" cy="-2" r="33" fill="#F59E0B" opacity="0.58"/>
  </g>`;
}

function hennaHand(x, y, scale, flip = 1) {
  return `<g transform="translate(${x} ${y}) scale(${scale * flip} ${scale})" filter="url(#softGlow)">
    <path d="M-38 70 C-70 8 -44 -70 22 -72 C88 -74 106 8 78 78 C60 128 -14 132 -38 70Z" fill="#FFF7ED" opacity="0.18"/>
    ${Array.from({ length: 5 }, (_, i) => `<ellipse cx="${-44 + i * 24}" cy="${-78 - Math.abs(i - 2) * 11}" rx="13" ry="${52 - Math.abs(i - 2) * 6}" fill="#FFF7ED" opacity="0.17" transform="rotate(${-30 + i * 15})"/>`).join('')}
    <path d="M-16 30 C24 -18 66 28 30 70 C8 96 -38 76 -16 30Z" fill="none" stroke="#FDE68A" stroke-width="7" opacity="0.35"/>
    <circle cx="14" cy="28" r="12" fill="#FDE68A" opacity="0.28"/>
  </g>`;
}

function lantern(x, y, scale, accent) {
  return `<g transform="translate(${x} ${y}) scale(${scale})" filter="url(#softGlow)">
    <line x1="0" y1="-92" x2="0" y2="-35" stroke="${accent}" stroke-width="5" opacity="0.55"/>
    <rect x="-36" y="-35" width="72" height="110" rx="26" fill="${accent}" opacity="0.22" stroke="#FFFFFF" stroke-opacity="0.28" stroke-width="4"/>
    <path d="M-19 -13 Q0 -36 19 -13 V48 Q0 68 -19 48Z" fill="#FFF7AD" opacity="0.66"/>
  </g>`;
}

function splash(cx, cy, radius, color, opacity = 0.5) {
  let out = `<g transform="translate(${cx} ${cy})" opacity="${opacity}" filter="url(#softGlow)"><circle cx="0" cy="0" r="${radius}" fill="${color}"/>`;
  for (let i = 0; i < 15; i++) {
    const angle = (Math.PI * 2 * i) / 15;
    out += `<circle cx="${(Math.cos(angle) * radius * (1.05 + (i % 4) * 0.13)).toFixed(1)}" cy="${(Math.sin(angle) * radius * (0.84 + (i % 5) * 0.1)).toFixed(1)}" r="${(radius * (0.1 + (i % 4) * 0.03)).toFixed(1)}" fill="${color}"/>`;
  }
  return `${out}</g>`;
}

function dhol(x, y, scale, accent) {
  return `<g transform="translate(${x} ${y}) rotate(-12) scale(${scale})" filter="url(#softGlow)">
    <ellipse cx="-82" cy="0" rx="24" ry="72" fill="#FFFFFF" opacity="0.35"/>
    <rect x="-82" y="-72" width="164" height="144" rx="38" fill="${accent}" opacity="0.42"/>
    <ellipse cx="82" cy="0" rx="24" ry="72" fill="#FFFFFF" opacity="0.35"/>
    <path d="M-55 -60 L55 60 M55 -60 L-55 60" stroke="#7C2D12" stroke-width="10" opacity="0.5"/>
  </g>`;
}

function firework(cx, cy, radius, color) {
  let out = `<g filter="url(#softGlow)">`;
  for (let i = 0; i < 28; i++) {
    const a = (Math.PI * 2 * i) / 28;
    out += `<line x1="${(cx + Math.cos(a) * radius * 0.2).toFixed(1)}" y1="${(cy + Math.sin(a) * radius * 0.2).toFixed(1)}" x2="${(cx + Math.cos(a) * radius).toFixed(1)}" y2="${(cy + Math.sin(a) * radius).toFixed(1)}" stroke="${color}" stroke-width="${3 + (i % 3)}" stroke-linecap="round" opacity="${0.3 + (i % 4) * 0.12}"/>`;
  }
  return `${out}<circle cx="${cx}" cy="${cy}" r="8" fill="${color}"/></g>`;
}

function motif(spec) {
  const a = spec.accent;
  switch (spec.motif) {
    case 'haldiMarigold':
      return `${beam(120, 410, '#FDE68A', 0.11)}${beam(960, 670, '#FFFFFF', 0.07)}${arch(145, 390, 790, 390, a, 0.13)}${flowerGarland(365, '#F97316', '#FDE047', 13)}${splash(540, 615, 150, '#FDE047', 0.32)}${haldiBowl(540, 690, 0.92, a)}${diya(220, 805, 0.55, a)}${diya(860, 805, 0.55, a)}`;
    case 'turmericSplash':
      return `${splash(280, 405, 132, '#FDE047', 0.45)}${splash(790, 445, 150, '#F59E0B', 0.4)}${splash(540, 650, 210, '#FBBF24', 0.3)}${haldiBowl(385, 690, 0.7, a)}${haldiBowl(700, 695, 0.7, '#FDE047')}${flowerGarland(370, '#F97316', '#FDE047', 9)}${diya(540, 820, 0.75, a)}`;
    case 'mehndiCourtyard':
      return `${arch(150, 415, 780, 350, '#FFFFFF', 0.1)}${hennaHand(300, 650, 1.25, 1)}${hennaHand(780, 650, 1.25, -1)}${petal(540, 660, 0.78, a)}${flowerGarland(398, '#22C55E', '#BBF7D0', 11)}`;
    case 'jaaliLanterns':
      return `${lantern(180, 300, 0.9, a)}${lantern(540, 245, 1.12, a)}${lantern(900, 300, 0.9, a)}${Array.from({ length: 8 }, (_, i) => `<path d="M${220 + i * 90} 500 L${265 + i * 90} 575 L${220 + i * 90} 650 L${175 + i * 90} 575Z" fill="#FFFFFF" opacity="${0.07 + (i % 2) * 0.05}"/>`).join('')}${petal(540, 665, 0.72, a)}`;
    case 'sangeetStage':
      return `${beam(100, 390, '#FDE047', 0.18)}${beam(540, 540, '#FFFFFF', 0.09)}${beam(980, 690, '#F472B6', 0.16)}<ellipse cx="540" cy="750" rx="390" ry="78" fill="#000000" opacity="0.25"/>${dhol(330, 660, 0.78, a)}${dhol(750, 660, 0.78, '#F97316')}<path d="M310 430 C430 350 645 350 770 430" fill="none" stroke="${a}" stroke-width="18" opacity="0.45"/>`;
    case 'dholStage':
      return `${beam(135, 420, '#FDE047', 0.14)}${beam(930, 650, '#E879F9', 0.14)}${dhol(540, 635, 1.18, a)}${firework(225, 255, 80, '#FDE047')}${firework(850, 275, 90, '#E879F9')}`;
    case 'royalMandap':
      return `${beam(155, 420, a, 0.15)}${beam(925, 650, '#FFFFFF', 0.08)}${arch(130, 330, 820, 470, a, 0.12)}${mandap(540, 485, 0.92, a)}${petal(540, 690, 0.55, a)}${diya(190, 815, 0.58, a)}${diya(890, 815, 0.58, a)}`;
    case 'ballroom':
      return `${beam(105, 380, '#FDE68A', 0.18)}${beam(540, 540, '#FFFFFF', 0.1)}${beam(975, 700, '#FDE68A', 0.18)}<ellipse cx="540" cy="740" rx="360" ry="74" fill="${a}" opacity="0.18"/><path d="M210 700 H870" stroke="${a}" stroke-width="10" opacity="0.38"/><circle cx="540" cy="590" r="132" fill="#FFFFFF" opacity="0.08"/>`;
    case 'southTemple':
      return `${templeGopuram(540, 425, 1.06, a)}${bananaLeaf(112, 620, 0.8, 1)}${bananaLeaf(968, 620, 0.8, -1)}${flowerGarland(395, '#F97316', '#FDE047', 11)}${diya(540, 810, 0.72, a)}`;
    case 'punjabiDhol':
      return `${dhol(305, 645, 0.9, a)}${dhol(775, 645, 0.9, '#F97316')}${Array.from({ length: 7 }, (_, i) => `<path d="M${190 + i * 115} 350 L${245 + i * 115} 420 L${190 + i * 115} 490 L${135 + i * 115} 420Z" fill="${i % 2 ? '#FDE68A' : '#DC2626'}" opacity="0.32"/>`).join('')}${firework(520, 285, 95, a)}`;
    case 'bengaliAlpana':
      return `${petal(540, 645, 1.15, '#FFFFFF')}<path d="M215 355 C350 280 730 280 865 355" fill="none" stroke="${a}" stroke-width="14" opacity="0.42"/><path d="M305 705 C245 645 275 585 345 578 C410 575 440 652 390 705 C363 735 332 735 305 705Z" fill="#FFFFFF" opacity="0.13"/><path d="M775 705 C835 645 805 585 735 578 C670 575 640 652 690 705 C717 735 748 735 775 705Z" fill="#FFFFFF" opacity="0.13"/><circle cx="540" cy="645" r="230" fill="none" stroke="${a}" stroke-width="10" stroke-dasharray="18 20" opacity="0.34"/>`;
    case 'garbaWedding':
      return `${petal(540, 670, 1.0, a)}<line x1="300" y1="350" x2="790" y2="770" stroke="#FDE68A" stroke-width="19" stroke-linecap="round" opacity="0.72"/><line x1="785" y1="350" x2="300" y2="770" stroke="#F97316" stroke-width="19" stroke-linecap="round" opacity="0.72"/>`;
    case 'marathiPearl':
      return `<path d="M330 365 C410 430 670 430 750 365" fill="none" stroke="${a}" stroke-width="10" opacity="0.45"/>${Array.from({ length: 13 }, (_, i) => `<circle cx="${330 + i * 35}" cy="${365 + Math.sin(i / 2) * 36}" r="11" fill="#FFFFFF" opacity="0.55"/>`).join('')}${petal(540, 660, 0.86, a)}${diya(540, 810, 0.68, a)}`;
    case 'nikahJaali':
      return `${lantern(185, 285, 0.82, a)}${lantern(895, 285, 0.82, a)}<circle cx="725" cy="345" r="120" fill="#FFFFFF" opacity="0.2"/><circle cx="780" cy="315" r="120" fill="#020617" opacity="0.75"/>${arch(165, 520, 750, 260, '#FFFFFF', 0.1)}${petal(540, 690, 0.62, a)}`;
    case 'chapelFloral':
      return `${arch(295, 360, 490, 430, '#FFFFFF', 0.11)}<path d="M540 430 V670 M455 540 H625" stroke="${a}" stroke-width="16" opacity="0.38"/><circle cx="285" cy="650" r="86" fill="#FBCFE8" opacity="0.16"/><circle cx="795" cy="650" r="86" fill="#FBCFE8" opacity="0.16"/>${petal(540, 735, 0.54, a)}`;
    case 'ringGarden':
      return `<circle cx="500" cy="590" r="150" fill="none" stroke="${a}" stroke-width="22" opacity="0.45"/><circle cx="610" cy="590" r="150" fill="none" stroke="#FFFFFF" stroke-width="16" opacity="0.27"/>${petal(540, 655, 0.72, a)}<path d="M190 765 C380 665 705 845 900 720" fill="none" stroke="#22C55E" stroke-width="15" opacity="0.25"/>`;
    case 'celestialLotus':
      return `${firework(210, 250, 80, '#FDE68A')}${firework(850, 265, 96, '#A78BFA')}<ellipse cx="540" cy="645" rx="360" ry="120" fill="none" stroke="${a}" stroke-width="8" opacity="0.38"/>${petal(540, 645, 0.88, a)}`;
    case 'floralCanopy':
      return `${arch(165, 345, 750, 420, '#FFFFFF', 0.1)}${Array.from({ length: 11 }, (_, i) => `<circle cx="${180 + i * 72}" cy="${380 + (i % 2) * 30}" r="26" fill="${i % 2 ? '#FBCFE8' : a}" opacity="0.5"/>`).join('')}<path d="M360 760 Q540 485 720 760" fill="none" stroke="${a}" stroke-width="18" opacity="0.38"/>`;
    case 'cocktailRooftop':
      return `${beam(105, 390, '#A78BFA', 0.16)}${beam(960, 690, '#FFFFFF', 0.08)}<path d="M130 760 H950" stroke="${a}" stroke-width="10" opacity="0.24"/><path d="M420 715 L500 520 L580 715 Z" fill="#FFFFFF" opacity="0.16"/><path d="M500 520 H610" stroke="${a}" stroke-width="11" opacity="0.42"/><circle cx="610" cy="520" r="22" fill="#E11D48" opacity="0.7"/>`;
    case 'thankYouFloral':
      return `${petal(540, 630, 0.98, a)}<path d="M160 740 C360 600 710 850 920 690" fill="none" stroke="#22C55E" stroke-width="16" opacity="0.23"/><circle cx="225" cy="585" r="78" fill="#FBCFE8" opacity="0.16"/><circle cx="855" cy="585" r="78" fill="#FBCFE8" opacity="0.16"/>`;
    case 'diwaliLotus':
      return `${petal(540, 620, 1.18, a)}${diya(150, 805, 0.62, a)}${diya(340, 830, 0.52, a)}${diya(540, 850, 0.76, a)}${diya(740, 830, 0.52, a)}${diya(930, 805, 0.62, a)}${lantern(220, 280, 0.72, a)}${lantern(860, 280, 0.72, a)}`;
    case 'rangMahal':
      return `${splash(180, 290, 115, '#FDE047', 0.55)}${splash(890, 300, 130, '#E11D48', 0.5)}${arch(150, 420, 780, 340, '#FFFFFF', 0.1)}${splash(540, 650, 205, '#F97316', 0.3)}`;
    case 'pearlCrescent':
      return `<circle cx="720" cy="355" r="130" fill="#FFFFFF" opacity="0.21"/><circle cx="780" cy="325" r="130" fill="#020617" opacity="0.74"/>${Array.from({ length: 13 }, (_, i) => `<circle cx="${300 + i * 38}" cy="${650 + Math.sin(i / 2) * 34}" r="12" fill="#FFFFFF" opacity="0.48"/>`).join('')}${lantern(540, 285, 1.04, a)}`;
    case 'goddessStage':
      return `${beam(150, 420, a, 0.16)}${beam(930, 660, '#FFFFFF', 0.08)}<path d="M540 340 V710 M480 440 Q540 280 600 440 M480 440 L385 372 M600 440 L695 372" stroke="${a}" stroke-width="20" fill="none" opacity="0.5"/>${petal(540, 725, 0.76, a)}`;
    case 'ganeshPalace':
      return `${arch(175, 360, 730, 430, a, 0.13)}<g transform="translate(540 590)" filter="url(#softGlow)"><circle r="155" fill="#FFFFFF" opacity="0.09"/><path d="M-55 -20 C-105 -115 28 -180 88 -96 C142 -20 75 70 12 35 C84 145 -52 150 -12 20 C-42 62 -92 44 -55 -20Z" fill="${a}" opacity="0.58"/></g>${diya(260, 805, 0.55, a)}${diya(820, 805, 0.55, a)}`;
    case 'durgaShakti':
      return `${beam(190, 440, a, 0.16)}${beam(900, 660, '#FFFFFF', 0.08)}<path d="M540 330 V710 M480 430 Q540 275 600 430 M480 430 L380 360 M600 430 L700 360" stroke="${a}" stroke-width="22" fill="none" opacity="0.55"/><path d="M330 760 Q540 520 750 760" fill="none" stroke="#FFFFFF" stroke-width="30" stroke-opacity="0.14"/>`;
    case 'royalRakhi':
      return `<path d="M70 595 C295 460 780 718 1010 560" fill="none" stroke="${a}" stroke-width="18" opacity="0.62"/><path d="M70 630 C310 525 760 750 1010 610" fill="none" stroke="#FFFFFF" stroke-width="6" opacity="0.23"/>${petal(540, 595, 0.84, a)}<path d="M540 675 V845" stroke="${a}" stroke-width="9" opacity="0.7"/><circle cx="540" cy="872" r="35" fill="${a}" opacity="0.62"/>`;
    case 'pookalamHarvest':
      return `${petal(540, 640, 1.25, a)}<path d="M0 780 C320 660 650 860 1080 715 V850 H0Z" fill="#FFFFFF" opacity="0.13"/><circle cx="820" cy="315" r="102" fill="${a}" opacity="0.25"/>`;
    case 'peacockPalace':
      return `<g transform="translate(550 610) rotate(-17)" filter="url(#softGlow)"><ellipse cx="0" cy="0" rx="120" ry="275" fill="#22C55E" opacity="0.19"/><ellipse cx="0" cy="-35" rx="75" ry="115" fill="#38BDF8" opacity="0.32"/><ellipse cx="0" cy="-35" rx="38" ry="55" fill="#172554" opacity="0.5"/><path d="M0 250 C-80 420 -180 520 -250 610" stroke="${a}" stroke-width="10" fill="none" opacity="0.5"/></g><path d="M270 715 C410 590 685 820 830 650" fill="none" stroke="#FDE047" stroke-width="10" opacity="0.3"/>`;
    case 'cinematicTricolor':
      return `<path d="M0 360 C280 260 560 450 1080 315 V485 C700 590 360 400 0 525Z" fill="#FF9933" opacity="0.62"/><path d="M0 510 C320 420 620 610 1080 465 V625 C720 735 390 545 0 665Z" fill="#FFFFFF" opacity="0.72"/><path d="M0 660 C300 570 620 765 1080 625 V820 C700 905 340 745 0 840Z" fill="#138808" opacity="0.68"/><circle cx="540" cy="590" r="78" fill="none" stroke="#0A3D91" stroke-width="12" opacity="0.65"/>`;
    default:
      return petal(540, 640, 1, a);
  }
}

function poster(spec) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  ${defs(spec)}
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <rect width="${W}" height="${H}" fill="url(#glow)"/>
  <rect width="${W}" height="${H}" fill="url(#grain)" opacity="0.55"/>
  ${sparkleField()}
  <rect x="34" y="34" width="1012" height="806" rx="42" fill="none" stroke="${spec.accent}" stroke-opacity="0.35" stroke-width="5"/>
  <rect x="63" y="63" width="954" height="748" rx="34" fill="none" stroke="#FFFFFF" stroke-opacity="0.13" stroke-width="2"/>
  ${motif(spec)}
  <g filter="url(#shadow)">
    <text x="540" y="154" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="${spec.title.length > 22 ? 54 : 68}" font-weight="800" fill="#FFFFFF">${esc(spec.title)}</text>
    <text x="540" y="218" text-anchor="middle" font-family="Arial, sans-serif" font-size="28" font-weight="700" fill="#FFFFFF" opacity="0.9">${esc(spec.subtitle)}</text>
    <rect x="285" y="250" width="510" height="5" rx="3" fill="url(#line)"/>
  </g>
  <rect x="0" y="842" width="${W}" height="238" fill="rgba(8,8,14,0.9)"/>
  <rect x="130" y="877" width="820" height="140" rx="34" fill="#FFFFFF" opacity="0.055" stroke="${spec.accent}" stroke-opacity="0.18" stroke-width="3"/>
  <text x="540" y="930" text-anchor="middle" font-family="Arial, sans-serif" font-size="30" font-weight="800" fill="${spec.accent}">Your details appear here automatically</text>
  <text x="540" y="980" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" font-weight="600" fill="#FFFFFF" opacity="0.76">Logo  |  Name  |  Phone  |  Message</text>
</svg>`;
}

fs.mkdirSync(outDir, { recursive: true });
for (const spec of specs) {
  fs.writeFileSync(path.join(outDir, `${spec.id}.svg`), poster(spec));
}
console.log(`Generated ${specs.length} premium Indian pack assets in ${path.relative(root, outDir)}`);
