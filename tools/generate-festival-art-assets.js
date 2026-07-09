const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const outDir = path.join(root, 'assets', 'templates', 'festival_art');

const W = 1080;
const H = 1080;

const specs = [
  { id: 'diwali_many_diyas_gold', title: 'Happy Diwali', subtitle: 'May your home shine with joy', festival: 'diwali', motif: 'diyaField', palette: ['#2B061E', '#7C2D12', '#F59E0B', '#FDE68A'], accent: '#FDE68A' },
  { id: 'diwali_rangoli_lamps', title: 'Shubh Deepavali', subtitle: 'Lights, rangoli and blessings', festival: 'diwali', motif: 'rangoliDiyas', palette: ['#3B0764', '#9D174D', '#F97316', '#FDE047'], accent: '#FDE047' },
  { id: 'diwali_lakshmi_puja', title: 'Lakshmi Puja', subtitle: 'Join us for evening prayers', festival: 'diwali', motif: 'templeLights', palette: ['#431407', '#9A3412', '#FACC15', '#FFF7ED'], accent: '#FACC15' },
  { id: 'diwali_premium_fireworks', title: 'Happy Diwali', subtitle: 'A sparkling festival greeting', festival: 'diwali', motif: 'fireworksDiyas', palette: ['#111827', '#4C0519', '#BE123C', '#F59E0B'], accent: '#FDBA74' },

  { id: 'holi_color_burst', title: 'Happy Holi', subtitle: 'Colors, laughter and togetherness', festival: 'holi', motif: 'colorBurst', palette: ['#7C3AED', '#E11D48', '#F97316', '#FDE047'], accent: '#FDE047' },
  { id: 'holi_pichkari_splash', title: 'Holi Party', subtitle: 'Music, colors and festive food', festival: 'holi', motif: 'pichkari', palette: ['#0E7490', '#22C55E', '#FDE047', '#E11D48'], accent: '#67E8F9' },
  { id: 'holi_gulal_cloud', title: 'Rang Barse', subtitle: 'Let every color bring happiness', festival: 'holi', motif: 'gulalCloud', palette: ['#831843', '#DB2777', '#38BDF8', '#FDE047'], accent: '#F9A8D4' },
  { id: 'holi_holika_dahan', title: 'Holika Dahan', subtitle: 'Prayers for positivity and renewal', festival: 'holi', motif: 'bonfire', palette: ['#450A0A', '#B91C1C', '#F97316', '#FEF3C7'], accent: '#FDBA74' },

  { id: 'eid_crescent_green', title: 'Eid Mubarak', subtitle: 'Peace, joy and blessings', festival: 'eid', motif: 'crescentStars', palette: ['#052E16', '#047857', '#10B981', '#FDE68A'], accent: '#FDE68A' },
  { id: 'eid_moon_masjid', title: 'Eid Mubarak', subtitle: 'May your prayers be accepted', festival: 'eid', motif: 'masjidMoon', palette: ['#0F172A', '#172554', '#2563EB', '#C7D2FE'], accent: '#BAE6FD' },
  { id: 'eid_daawat_gold', title: 'Eid Daawat', subtitle: 'Join us for festive dinner', festival: 'eid', motif: 'crescentLanterns', palette: ['#064E3B', '#0F766E', '#F59E0B', '#FEF3C7'], accent: '#FDE68A' },
  { id: 'eid_chand_raat', title: 'Chand Raat', subtitle: 'A moonlit evening of celebration', festival: 'eid', motif: 'nightLanterns', palette: ['#111827', '#1E1B4B', '#7C3AED', '#FDE68A'], accent: '#DDD6FE' },

  { id: 'navratri_garba_stage', title: 'Happy Navratri', subtitle: 'Nine nights of devotion and dance', festival: 'navratri', motif: 'garbaStage', palette: ['#581C87', '#BE185D', '#F97316', '#FDE68A'], accent: '#FDE68A' },
  { id: 'navratri_dandiya_raas', title: 'Dandiya Raas', subtitle: 'Bring your best festive moves', festival: 'navratri', motif: 'dandiya', palette: ['#7F1D1D', '#EA580C', '#FACC15', '#FFF7ED'], accent: '#FACC15' },
  { id: 'navratri_mata_aarti', title: 'Mata Ki Aarti', subtitle: 'Join us for evening prayers', festival: 'navratri', motif: 'aartiFlames', palette: ['#4C0519', '#BE123C', '#F59E0B', '#FDE68A'], accent: '#FDBA74' },
  { id: 'navratri_rangoli_circle', title: 'Garba Night', subtitle: 'Dance, lights and festive joy', festival: 'navratri', motif: 'rangoliDandiya', palette: ['#052E16', '#16A34A', '#F97316', '#FDE047'], accent: '#FDE047' },

  { id: 'rakhi_thread_gold', title: 'Happy Raksha Bandhan', subtitle: 'A bond of love and protection', festival: 'rakhi', motif: 'rakhiThread', palette: ['#7C2D12', '#F97316', '#FDE68A', '#FFF7ED'], accent: '#FDE68A' },
  { id: 'rakhi_sibling_frame', title: 'Sibling Love', subtitle: 'Add your favorite memory', festival: 'rakhi', motif: 'rakhiFrame', palette: ['#831843', '#DB2777', '#FBCFE8', '#FDE68A'], accent: '#F9A8D4' },
  { id: 'rakhi_gift_offer', title: 'Rakhi Gift Sale', subtitle: 'Perfect gifts for siblings', festival: 'rakhi', motif: 'giftRakhi', palette: ['#3B0764', '#7C3AED', '#F59E0B', '#FDE68A'], accent: '#DDD6FE' },
  { id: 'rakhi_lumba_style', title: 'Raksha Bandhan', subtitle: 'Threads of love, smiles and blessings', festival: 'rakhi', motif: 'lumbaRakhi', palette: ['#500724', '#BE185D', '#F97316', '#FDE68A'], accent: '#FBCFE8' },

  { id: 'ganesh_bappa_mandap', title: 'Ganpati Bappa Morya', subtitle: 'Blessings for every new beginning', festival: 'ganesh', motif: 'ganeshMandap', palette: ['#7C2D12', '#EA580C', '#FDE68A', '#FFF7ED'], accent: '#FACC15' },
  { id: 'ganesh_aarti_evening', title: 'Ganesh Aarti', subtitle: 'Join us for evening prayers', festival: 'ganesh', motif: 'ganeshAarti', palette: ['#064E3B', '#15803D', '#FACC15', '#FEF3C7'], accent: '#FDE68A' },
  { id: 'ganesh_modak_blessings', title: 'Ganesh Chaturthi', subtitle: 'Sweet blessings for every home', festival: 'ganesh', motif: 'modakPattern', palette: ['#3B0764', '#7C3AED', '#F97316', '#FDE68A'], accent: '#FDBA74' },
  { id: 'ganesh_utsav_pandal', title: 'Ganesh Utsav', subtitle: 'Community celebration and prasad', festival: 'ganesh', motif: 'ganeshPandal', palette: ['#450A0A', '#B91C1C', '#F59E0B', '#FDE68A'], accent: '#FDE68A' },

  { id: 'durga_puja_pandal', title: 'Durga Puja', subtitle: 'Come celebrate at our pandal', festival: 'durga', motif: 'durgaPandal', palette: ['#7F1D1D', '#DC2626', '#FACC15', '#FFF7ED'], accent: '#FDE68A' },
  { id: 'durga_ashtami_anjali', title: 'Ashtami Anjali', subtitle: 'Prayers, flowers and prasad', festival: 'durga', motif: 'lotusTrident', palette: ['#4C0519', '#BE123C', '#F59E0B', '#FDE68A'], accent: '#FBCFE8' },
  { id: 'durga_dhunuchi_night', title: 'Dhunuchi Night', subtitle: 'Dance, beats and devotion', festival: 'durga', motif: 'dhunuchiSmoke', palette: ['#111827', '#7C2D12', '#F97316', '#FDE68A'], accent: '#FDBA74' },
  { id: 'durga_bijoya_wishes', title: 'Subho Bijoya', subtitle: 'Good wishes for the season ahead', festival: 'durga', motif: 'alpana', palette: ['#831843', '#BE123C', '#FBCFE8', '#FDE68A'], accent: '#F9A8D4' },

  { id: 'pongal_harvest_pot', title: 'Happy Pongal', subtitle: 'Harvest blessings for every home', festival: 'pongal', motif: 'pongalPot', palette: ['#713F12', '#CA8A04', '#FDE68A', '#FFF7ED'], accent: '#FDE68A' },
  { id: 'sankranti_kite_sky', title: 'Happy Sankranti', subtitle: 'Kites, sweets and sunshine', festival: 'sankranti', motif: 'kites', palette: ['#0E7490', '#38BDF8', '#FDE047', '#FEF3C7'], accent: '#FDE047' },
  { id: 'lohri_bonfire_dhol', title: 'Happy Lohri', subtitle: 'Bonfire, music and warmth', festival: 'lohri', motif: 'bonfireDhol', palette: ['#450A0A', '#B91C1C', '#F97316', '#FDE68A'], accent: '#FDBA74' },
  { id: 'onam_pookalam', title: 'Happy Onam', subtitle: 'Flowers, prosperity and togetherness', festival: 'onam', motif: 'pookalam', palette: ['#064E3B', '#16A34A', '#FACC15', '#FEF3C7'], accent: '#FDE68A' },

  { id: 'christmas_lights_tree', title: 'Merry Christmas', subtitle: 'Peace, joy and warm wishes', festival: 'christmas', motif: 'treeLights', palette: ['#064E3B', '#166534', '#DC2626', '#FDE68A'], accent: '#FDE68A' },
  { id: 'new_year_fireworks_gold', title: 'Happy New Year', subtitle: 'New dreams and fresh beginnings', festival: 'new_year', motif: 'newYearFireworks', palette: ['#111827', '#172554', '#7C3AED', '#FDE68A'], accent: '#FDE68A' },
  { id: 'christmas_party_invite', title: 'Christmas Party', subtitle: 'Dinner, music and festive lights', festival: 'christmas', motif: 'ornaments', palette: ['#7F1D1D', '#DC2626', '#064E3B', '#FDE68A'], accent: '#FACC15' },
  { id: 'season_greetings_corporate', title: 'Season Greetings', subtitle: 'Thank you for being with us', festival: 'season', motif: 'premiumLights', palette: ['#0F172A', '#334155', '#0F766E', '#FDE68A'], accent: '#A7F3D0' },

  { id: 'independence_tricolor_wave', title: 'Happy Independence Day', subtitle: 'Proud to celebrate India', festival: 'national', motif: 'tricolorWave', palette: ['#FF9933', '#FFFFFF', '#138808', '#0A3D91'], accent: '#0A3D91' },
  { id: 'republic_ashoka_pride', title: 'Happy Republic Day', subtitle: 'Unity, pride and progress', festival: 'national', motif: 'ashokaWheel', palette: ['#FF9933', '#FFFFFF', '#138808', '#0A3D91'], accent: '#0A3D91' },
  { id: 'teacher_day_board', title: 'Happy Teachers Day', subtitle: 'With gratitude and respect', festival: 'teachers_day', motif: 'chalkBoard', palette: ['#0F3D2E', '#166534', '#FDE68A', '#F8FAFC'], accent: '#FDE68A' },
  { id: 'janmashtami_mor_pankh', title: 'Happy Janmashtami', subtitle: 'Love, devotion and blessings', festival: 'janmashtami', motif: 'peacockFeather', palette: ['#172554', '#0E7490', '#22C55E', '#FDE68A'], accent: '#38BDF8' }
];

function esc(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function gradient(spec) {
  const [a, b, c, d] = spec.palette;
  return `
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${a}"/>
      <stop offset="42%" stop-color="${b}"/>
      <stop offset="72%" stop-color="${c}"/>
      <stop offset="100%" stop-color="${d || c}"/>
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="42%" r="62%">
      <stop offset="0%" stop-color="${spec.accent}" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="${spec.accent}" stop-opacity="0"/>
    </radialGradient>
    <filter id="softShadow" x="-30%" y="-30%" width="160%" height="160%">
      <feDropShadow dx="0" dy="18" stdDeviation="18" flood-color="#000000" flood-opacity="0.35"/>
    </filter>
    <filter id="goldGlow" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="7" result="blur"/>
      <feMerge>
        <feMergeNode in="blur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>`;
}

function circleField(color = '#FFFFFF') {
  let out = '';
  for (let i = 0; i < 44; i++) {
    const x = 48 + ((i * 97) % 980);
    const y = 70 + ((i * 61) % 640);
    const r = 3 + (i % 7) * 3;
    const opacity = (0.05 + (i % 6) * 0.025).toFixed(2);
    out += `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" opacity="${opacity}"/>`;
  }
  return out;
}

function diya(x, y, s, accent) {
  return `
    <g transform="translate(${x} ${y}) scale(${s})" filter="url(#goldGlow)">
      <ellipse cx="0" cy="31" rx="58" ry="18" fill="#7C2D12" opacity="0.88"/>
      <path d="M-64 24 C-30 62 30 62 64 24 C38 42 -38 42 -64 24Z" fill="${accent}" opacity="0.88"/>
      <path d="M0 -58 C35 -18 14 20 0 34 C-15 12 -29 -20 0 -58Z" fill="#FFF7AD"/>
      <path d="M0 -35 C18 -12 8 12 0 22 C-9 8 -16 -14 0 -35Z" fill="#F97316"/>
    </g>`;
}

function lantern(x, y, s, accent) {
  return `
    <g transform="translate(${x} ${y}) scale(${s})" opacity="0.92">
      <line x1="0" y1="-70" x2="0" y2="-30" stroke="${accent}" stroke-width="4" opacity="0.52"/>
      <rect x="-30" y="-30" width="60" height="82" rx="20" fill="${accent}" opacity="0.22" stroke="#FFFFFF" stroke-opacity="0.28" stroke-width="3"/>
      <path d="M-18 -12 Q0 -28 18 -12 V34 Q0 46 -18 34Z" fill="#FFF7AD" opacity="0.65"/>
    </g>`;
}

function rangoli(cx, cy, scale, accent) {
  let out = `<g transform="translate(${cx} ${cy}) scale(${scale})">`;
  const colors = [accent, '#F97316', '#E11D48', '#22C55E', '#38BDF8', '#FFFFFF'];
  for (let ring = 0; ring < 3; ring++) {
    const count = 10 + ring * 6;
    const radius = 54 + ring * 48;
    for (let i = 0; i < count; i++) {
      const angle = (360 / count) * i + ring * 12;
      out += `<ellipse cx="0" cy="${-radius}" rx="${16 + ring * 4}" ry="${38 + ring * 8}" fill="${colors[(i + ring) % colors.length]}" opacity="0.32" transform="rotate(${angle})"/>`;
    }
  }
  out += `<circle cx="0" cy="0" r="34" fill="${accent}" opacity="0.75"/><circle cx="0" cy="0" r="16" fill="#FFFFFF" opacity="0.55"/></g>`;
  return out;
}

function firework(cx, cy, r, color) {
  let out = `<g opacity="0.78">`;
  for (let i = 0; i < 24; i++) {
    const a = (Math.PI * 2 * i) / 24;
    const x1 = cx + Math.cos(a) * r * 0.24;
    const y1 = cy + Math.sin(a) * r * 0.24;
    const x2 = cx + Math.cos(a) * r;
    const y2 = cy + Math.sin(a) * r;
    out += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="5" stroke-linecap="round" opacity="${0.35 + (i % 3) * 0.16}"/>`;
  }
  return `${out}<circle cx="${cx}" cy="${cy}" r="8" fill="${color}"/></g>`;
}

function splash(x, y, r, color) {
  let out = `<g transform="translate(${x} ${y})" opacity="0.62"><circle cx="0" cy="0" r="${r}" fill="${color}"/>`;
  for (let i = 0; i < 10; i++) {
    const a = (Math.PI * 2 * i) / 10;
    out += `<circle cx="${Math.cos(a) * r * 1.4}" cy="${Math.sin(a) * r * 1.05}" r="${r * (0.14 + (i % 3) * 0.05)}" fill="${color}"/>`;
  }
  return `${out}</g>`;
}

function motif(spec) {
  const a = spec.accent;
  switch (spec.motif) {
    case 'diyaField':
      return `${rangoli(540, 555, 1.08, a)}${diya(138, 782, 0.92, a)}${diya(325, 818, 0.75, a)}${diya(540, 835, 1.05, a)}${diya(755, 818, 0.75, a)}${diya(942, 782, 0.92, a)}`;
    case 'rangoliDiyas':
      return `${rangoli(540, 620, 1.3, a)}${diya(210, 760, 0.7, a)}${diya(870, 760, 0.7, a)}${diya(540, 845, 0.8, a)}`;
    case 'templeLights':
      return `<path d="M245 575 L540 320 L835 575 Z" fill="${a}" opacity="0.14"/><path d="M310 585 H770 V742 H310Z" fill="#000" opacity="0.2"/><path d="M390 585 V460 H690 V585" fill="none" stroke="${a}" stroke-width="16" opacity="0.32"/>${diya(220, 785, 0.7, a)}${diya(540, 810, 0.86, a)}${diya(860, 785, 0.7, a)}`;
    case 'fireworksDiyas':
      return `${firework(205, 205, 110, '#FDE68A')}${firework(830, 250, 130, '#F97316')}${firework(620, 165, 80, '#FBCFE8')}${diya(230, 800, 0.85, a)}${diya(540, 830, 1.0, a)}${diya(850, 800, 0.85, a)}`;
    case 'colorBurst':
      return `${splash(210, 220, 90, '#FDE047')}${splash(850, 230, 100, '#E11D48')}${splash(170, 620, 120, '#22C55E')}${splash(840, 610, 110, '#38BDF8')}${splash(540, 620, 160, '#F97316')}`;
    case 'pichkari':
      return `${splash(170, 230, 90, '#FDE047')}${splash(880, 300, 120, '#E11D48')}<g transform="translate(475 570) rotate(-24)"><rect x="-230" y="-28" width="460" height="56" rx="28" fill="#FFFFFF" opacity="0.28"/><rect x="70" y="-50" width="160" height="100" rx="24" fill="${a}" opacity="0.62"/></g>${splash(575, 545, 160, '#22C55E')}`;
    case 'gulalCloud':
      return `${splash(250, 355, 150, '#F9A8D4')}${splash(500, 450, 180, '#38BDF8')}${splash(795, 350, 150, '#FDE047')}${splash(650, 690, 120, '#F97316')}`;
    case 'bonfire':
    case 'bonfireDhol':
      return `<g transform="translate(540 690)"><path d="M0 -210 C100 -70 55 55 0 120 C-70 20 -95 -86 0 -210Z" fill="#FDE68A" opacity="0.86"/><path d="M0 -150 C58 -52 32 34 0 80 C-44 10 -56 -52 0 -150Z" fill="#F97316"/><path d="M-210 126 L210 20" stroke="#7C2D12" stroke-width="34" stroke-linecap="round"/><path d="M210 126 L-210 20" stroke="#7C2D12" stroke-width="34" stroke-linecap="round"/></g>${spec.motif === 'bonfireDhol' ? '<circle cx="210" cy="720" r="78" fill="#FDE68A" opacity="0.32"/><circle cx="870" cy="720" r="78" fill="#FDE68A" opacity="0.32"/>' : ''}`;
    case 'crescentStars':
      return `<circle cx="690" cy="310" r="150" fill="#FFFFFF" opacity="0.28"/><circle cx="760" cy="270" r="150" fill="#052E16" opacity="0.88"/>${circleField('#FDE68A')}`;
    case 'masjidMoon':
      return `<path d="M190 700 H890 V820 H190Z" fill="#020617" opacity="0.36"/><path d="M300 700 Q540 420 780 700Z" fill="#FFFFFF" opacity="0.16"/><path d="M210 700 V520 Q250 470 290 520 V700" fill="#FFFFFF" opacity="0.16"/><path d="M790 700 V520 Q830 470 870 520 V700" fill="#FFFFFF" opacity="0.16"/><circle cx="795" cy="210" r="92" fill="${a}" opacity="0.34"/><circle cx="840" cy="190" r="92" fill="#0F172A" opacity="0.88"/>`;
    case 'crescentLanterns':
    case 'nightLanterns':
      return `${lantern(210, 260, 1, a)}${lantern(540, 215, 1.18, a)}${lantern(870, 260, 1, a)}<circle cx="740" cy="560" r="118" fill="#FFFFFF" opacity="0.16"/><circle cx="790" cy="535" r="118" fill="#064E3B" opacity="0.7"/>`;
    case 'garbaStage':
      return `${rangoli(540, 700, 0.95, a)}<path d="M210 735 Q540 475 870 735" fill="none" stroke="${a}" stroke-width="20" opacity="0.32"/><circle cx="370" cy="570" r="42" fill="#FFFFFF" opacity="0.25"/><circle cx="710" cy="570" r="42" fill="#FFFFFF" opacity="0.25"/>`;
    case 'dandiya':
      return `${rangoli(540, 690, 0.95, a)}<line x1="300" y1="315" x2="765" y2="710" stroke="#FDE68A" stroke-width="20" stroke-linecap="round"/><line x1="780" y1="315" x2="315" y2="710" stroke="#F97316" stroke-width="20" stroke-linecap="round"/>`;
    case 'aartiFlames':
      return `${diya(540, 700, 1.45, a)}${diya(245, 790, 0.7, a)}${diya(835, 790, 0.7, a)}<path d="M540 230 L600 430 H480Z" fill="${a}" opacity="0.2"/>`;
    case 'rangoliDandiya':
      return `${rangoli(540, 640, 1.25, a)}<line x1="280" y1="255" x2="790" y2="760" stroke="#FFFFFF" stroke-width="13" opacity="0.4"/><line x1="800" y1="255" x2="290" y2="760" stroke="#FDE047" stroke-width="13" opacity="0.5"/>`;
    case 'rakhiThread':
    case 'lumbaRakhi':
      return `<path d="M95 585 C295 480 780 710 985 565" fill="none" stroke="${a}" stroke-width="13" opacity="0.72"/>${rangoli(540, 585, 0.72, a)}${spec.motif === 'lumbaRakhi' ? '<path d="M540 655 V845" stroke="#FDE68A" stroke-width="9" opacity="0.7"/><circle cx="540" cy="865" r="32" fill="#FDE68A" opacity="0.55"/>' : ''}`;
    case 'rakhiFrame':
      return `<rect x="210" y="325" width="660" height="420" rx="70" fill="#FFFFFF" opacity="0.16" stroke="${a}" stroke-width="12"/>${rangoli(210, 325, 0.48, a)}${rangoli(870, 745, 0.48, a)}`;
    case 'giftRakhi':
      return `<path d="M95 565 C330 470 760 680 985 545" fill="none" stroke="${a}" stroke-width="12" opacity="0.62"/><rect x="395" y="455" width="290" height="240" rx="36" fill="#FFFFFF" opacity="0.18"/><path d="M540 455 V695 M395 535 H685" stroke="${a}" stroke-width="18" opacity="0.85"/>${rangoli(540, 350, 0.48, a)}`;
    case 'ganeshMandap':
    case 'ganeshPandal':
      return `<path d="M205 560 L540 265 L875 560Z" fill="${a}" opacity="0.16"/><path d="M315 710 Q540 365 765 710" fill="none" stroke="${a}" stroke-width="24" opacity="0.3"/><circle cx="540" cy="555" r="125" fill="#FFFFFF" opacity="0.12"/><path d="M505 540 C435 500 455 405 540 400 C625 405 645 500 575 540 C615 620 540 672 505 540Z" fill="${a}" opacity="0.45"/>`;
    case 'ganeshAarti':
      return `${diya(260, 750, 0.75, a)}${diya(540, 720, 1.2, a)}${diya(820, 750, 0.75, a)}<path d="M480 445 C455 330 625 330 600 445 C665 515 585 620 540 560 C495 620 415 515 480 445Z" fill="${a}" opacity="0.32"/>`;
    case 'modakPattern':
      return Array.from({ length: 13 }, (_, i) => `<path d="M0 -44 C36 -10 30 42 0 56 C-30 42 -36 -10 0 -44Z" transform="translate(${150 + (i % 5) * 195} ${350 + Math.floor(i / 5) * 160})" fill="${a}" opacity="${0.14 + (i % 3) * 0.06}"/>`).join('');
    case 'durgaPandal':
      return `<path d="M175 700 L540 260 L905 700Z" fill="${a}" opacity="0.14"/><path d="M310 700 Q540 420 770 700" fill="none" stroke="${a}" stroke-width="20" opacity="0.3"/><path d="M540 360 L540 650 M475 435 Q540 315 605 435 M475 435 L390 380 M605 435 L690 380" stroke="#FFFFFF" stroke-width="14" stroke-opacity="0.28" fill="none"/>`;
    case 'lotusTrident':
      return `<path d="M540 290 V680 M485 370 Q540 250 595 370 M485 370 L415 335 M595 370 L665 335" stroke="${a}" stroke-width="18" opacity="0.52" fill="none"/>${rangoli(540, 710, 0.88, a)}`;
    case 'dhunuchiSmoke':
      return `<path d="M380 735 Q540 420 700 735" fill="none" stroke="#FFFFFF" stroke-width="30" stroke-opacity="0.18"/><path d="M440 735 Q540 520 640 735" fill="none" stroke="${a}" stroke-width="22" stroke-opacity="0.34"/><ellipse cx="540" cy="755" rx="150" ry="42" fill="${a}" opacity="0.28"/>`;
    case 'alpana':
      return `${rangoli(540, 690, 1.2, '#FFFFFF')}<path d="M180 260 C350 190 730 190 900 260" fill="none" stroke="${a}" stroke-width="12" opacity="0.45"/>`;
    case 'pongalPot':
      return `<g transform="translate(540 625)"><ellipse cx="0" cy="-120" rx="145" ry="36" fill="#FFFFFF" opacity="0.25"/><path d="M-150 -120 C-115 100 115 100 150 -120Z" fill="${a}" opacity="0.52"/><path d="M-95 -160 C-60 -250 60 -250 95 -160" fill="none" stroke="#FFFFFF" stroke-width="18" stroke-opacity="0.22"/></g><circle cx="260" cy="275" r="82" fill="${a}" opacity="0.22"/>`;
    case 'kites':
      return Array.from({ length: 7 }, (_, i) => {
        const x = 130 + i * 135;
        const y = 225 + (i % 3) * 86;
        return `<path d="M${x} ${y - 62} L${x + 56} ${y} L${x} ${y + 62} L${x - 56} ${y}Z" fill="${i % 2 ? '#FDE047' : '#38BDF8'}" opacity="0.58"/><path d="M${x} ${y + 62} C${x - 40} ${y + 125} ${x + 30} ${y + 170} ${x - 10} ${y + 230}" fill="none" stroke="#FFFFFF" stroke-width="3" opacity="0.3"/>`;
      }).join('');
    case 'pookalam':
      return `${rangoli(540, 640, 1.45, a)}`;
    case 'treeLights':
      return `<path d="M540 250 L330 710 H750Z" fill="#FFFFFF" opacity="0.13"/><path d="M540 310 L390 640 H690Z" fill="${a}" opacity="0.22"/><rect x="510" y="710" width="60" height="90" rx="12" fill="#7C2D12" opacity="0.64"/>${circleField('#FDE68A')}`;
    case 'newYearFireworks':
      return `${firework(220, 270, 130, '#FDE68A')}${firework(840, 255, 150, '#38BDF8')}${firework(540, 190, 100, '#F97316')}<text x="540" y="715" text-anchor="middle" font-family="Arial, sans-serif" font-size="160" font-weight="900" fill="#FFFFFF" opacity="0.18">2026</text>`;
    case 'ornaments':
      return `${lantern(260, 250, 0.9, a)}${lantern(540, 220, 1.15, a)}${lantern(820, 250, 0.9, a)}<circle cx="330" cy="650" r="84" fill="#DC2626" opacity="0.42"/><circle cx="750" cy="650" r="84" fill="#16A34A" opacity="0.42"/>`;
    case 'premiumLights':
      return `<path d="M120 340 C280 220 805 220 960 340" fill="none" stroke="${a}" stroke-width="10" opacity="0.35"/>${circleField(a)}<rect x="210" y="500" width="660" height="190" rx="42" fill="#FFFFFF" opacity="0.12" stroke="${a}" stroke-opacity="0.28" stroke-width="6"/>`;
    case 'tricolorWave':
      return `<path d="M0 350 C280 250 560 450 1080 310 V480 C700 590 360 400 0 520Z" fill="#FF9933" opacity="0.62"/><path d="M0 500 C320 410 620 610 1080 460 V620 C720 730 390 540 0 660Z" fill="#FFFFFF" opacity="0.72"/><path d="M0 650 C300 565 620 760 1080 620 V820 C700 900 340 740 0 840Z" fill="#138808" opacity="0.68"/><circle cx="540" cy="585" r="74" fill="none" stroke="#0A3D91" stroke-width="12" opacity="0.65"/>`;
    case 'ashokaWheel':
      return `<circle cx="540" cy="565" r="145" fill="none" stroke="#0A3D91" stroke-width="14" opacity="0.55"/>${Array.from({ length: 24 }, (_, i) => `<line x1="540" y1="565" x2="${540 + Math.cos((Math.PI * 2 * i) / 24) * 135}" y2="${565 + Math.sin((Math.PI * 2 * i) / 24) * 135}" stroke="#0A3D91" stroke-width="4" opacity="0.42"/>`).join('')}<path d="M0 800 H1080" stroke="#138808" stroke-width="90" opacity="0.52"/><path d="M0 250 H1080" stroke="#FF9933" stroke-width="90" opacity="0.52"/>`;
    case 'chalkBoard':
      return `<rect x="155" y="295" width="770" height="430" rx="34" fill="#052E16" stroke="${a}" stroke-width="15" opacity="0.76"/><path d="M260 790 H820" stroke="#FDE68A" stroke-width="15" opacity="0.52"/><circle cx="245" cy="805" r="22" fill="#F8FAFC" opacity="0.52"/>`;
    case 'peacockFeather':
      return `<g transform="translate(550 600) rotate(-18)"><ellipse cx="0" cy="0" rx="120" ry="275" fill="#22C55E" opacity="0.2"/><ellipse cx="0" cy="-35" rx="75" ry="115" fill="#38BDF8" opacity="0.32"/><ellipse cx="0" cy="-35" rx="38" ry="55" fill="#172554" opacity="0.5"/><path d="M0 250 C-80 420 -180 520 -250 610" stroke="${a}" stroke-width="10" fill="none" opacity="0.5"/></g>`;
    default:
      return rangoli(540, 630, 1, a);
  }
}

function poster(spec) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  ${gradient(spec)}
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <rect width="${W}" height="${H}" fill="url(#glow)"/>
  ${circleField('#FFFFFF')}
  <rect x="44" y="44" width="992" height="792" rx="34" fill="none" stroke="${spec.accent}" stroke-opacity="0.28" stroke-width="4"/>
  <rect x="67" y="67" width="946" height="746" rx="28" fill="none" stroke="#FFFFFF" stroke-opacity="0.12" stroke-width="2"/>
  ${motif(spec)}
  <g filter="url(#softShadow)">
    <text x="540" y="196" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="${spec.title.length > 20 ? 58 : 72}" font-weight="800" fill="#FFFFFF">${esc(spec.title)}</text>
    <text x="540" y="266" text-anchor="middle" font-family="Arial, sans-serif" font-size="30" font-weight="600" fill="#FFFFFF" opacity="0.88">${esc(spec.subtitle)}</text>
  </g>
  <g opacity="0.9">
    <line x1="320" y1="310" x2="760" y2="310" stroke="${spec.accent}" stroke-width="4" stroke-linecap="round" opacity="0.56"/>
    <circle cx="540" cy="310" r="10" fill="${spec.accent}" opacity="0.74"/>
  </g>
  <rect x="0" y="842" width="${W}" height="238" fill="rgba(10,10,16,0.88)"/>
  <text x="540" y="930" text-anchor="middle" font-family="Arial, sans-serif" font-size="30" font-weight="700" fill="${spec.accent}">Add your business, family or event details</text>
  <text x="540" y="982" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" font-weight="500" fill="#FFFFFF" opacity="0.78">Editable in PosterBanao</text>
</svg>`;
}

fs.mkdirSync(outDir, { recursive: true });

for (const spec of specs) {
  fs.writeFileSync(path.join(outDir, `${spec.id}.svg`), poster(spec));
}

console.log(`Generated ${specs.length} festival artwork templates in ${path.relative(root, outDir)}`);
