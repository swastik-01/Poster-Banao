const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const outDir = path.join(root, 'assets', 'templates', 'premium_art');
const W = 1080;
const H = 1080;

const posters = [
  {
    id: 'diwali_luxury_palace_of_lights',
    title: 'Happy Diwali',
    subtitle: 'A palace of lights, blessings and prosperity',
    motif: 'diwaliPalace',
    palette: ['#1B0718', '#4C0519', '#9A3412', '#F59E0B', '#FFF7AD'],
    accent: '#FDE68A'
  },
  {
    id: 'diwali_cosmic_rangoli',
    title: 'Shubh Deepavali',
    subtitle: 'A cosmic rangoli made of light',
    motif: 'cosmicRangoli',
    palette: ['#0F0924', '#3B0764', '#9D174D', '#F97316', '#FDE047'],
    accent: '#FDE047'
  },
  {
    id: 'holi_color_portal',
    title: 'Happy Holi',
    subtitle: 'Step into a world of color and joy',
    motif: 'colorPortal',
    palette: ['#1E1B4B', '#7C3AED', '#E11D48', '#F97316', '#FDE047'],
    accent: '#67E8F9'
  },
  {
    id: 'eid_moonlit_lantern_palace',
    title: 'Eid Mubarak',
    subtitle: 'Moonlit wishes, lanterns and warm blessings',
    motif: 'eidPalace',
    palette: ['#020617', '#064E3B', '#0F766E', '#D97706', '#FDE68A'],
    accent: '#FDE68A'
  },
  {
    id: 'navratri_neon_garba_arena',
    title: 'Happy Navratri',
    subtitle: 'Nine nights of rhythm, devotion and light',
    motif: 'garbaArena',
    palette: ['#16051F', '#581C87', '#C026D3', '#F97316', '#FDE68A'],
    accent: '#FDE047'
  },
  {
    id: 'ganesh_golden_stage',
    title: 'Ganpati Bappa Morya',
    subtitle: 'Golden blessings for every new beginning',
    motif: 'ganeshStage',
    palette: ['#240A05', '#7C2D12', '#EA580C', '#FACC15', '#FFF7ED'],
    accent: '#FDE68A'
  },
  {
    id: 'durga_cinematic_pandal',
    title: 'Durga Puja',
    subtitle: 'A cinematic pandal glowing with devotion',
    motif: 'durgaPandal',
    palette: ['#16040D', '#7F1D1D', '#DC2626', '#F97316', '#FDE68A'],
    accent: '#FDBA74'
  },
  {
    id: 'rakhi_jewel_thread',
    title: 'Raksha Bandhan',
    subtitle: 'A jeweled thread of love and memories',
    motif: 'jewelRakhi',
    palette: ['#220617', '#831843', '#DB2777', '#F97316', '#FDE68A'],
    accent: '#FBCFE8'
  },
  {
    id: 'pongal_harvest_sunrise',
    title: 'Happy Pongal',
    subtitle: 'Harvest sunshine, sweetness and abundance',
    motif: 'harvestSunrise',
    palette: ['#3B1703', '#92400E', '#CA8A04', '#FDE68A', '#FFF7ED'],
    accent: '#FDE68A'
  },
  {
    id: 'sankranti_kite_universe',
    title: 'Happy Sankranti',
    subtitle: 'Kites rising through a sky of dreams',
    motif: 'kiteUniverse',
    palette: ['#082F49', '#0E7490', '#38BDF8', '#FDE047', '#FEF3C7'],
    accent: '#FDE047'
  },
  {
    id: 'new_year_city_fireworks',
    title: 'Happy New Year',
    subtitle: 'A brighter year begins tonight',
    motif: 'cityFireworks',
    palette: ['#020617', '#111827', '#312E81', '#7C3AED', '#FDE68A'],
    accent: '#FDE68A'
  },
  {
    id: 'royal_wedding_mandap_luxury',
    title: 'Wedding Invitation',
    subtitle: 'A royal mandap celebration of two families',
    motif: 'royalMandap',
    category: 'wedding',
    subcategory: 'premium_wedding',
    categoryLabel: 'Wedding',
    palette: ['#20030B', '#7F1D1D', '#BE123C', '#F59E0B', '#FDE68A'],
    accent: '#FDE68A'
  }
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
      <stop offset="34%" stop-color="${b}"/>
      <stop offset="62%" stop-color="${c}"/>
      <stop offset="86%" stop-color="${d}"/>
      <stop offset="100%" stop-color="${e || d}"/>
    </linearGradient>
    <radialGradient id="centerGlow" cx="50%" cy="47%" r="58%">
      <stop offset="0%" stop-color="${spec.accent}" stop-opacity="0.38"/>
      <stop offset="45%" stop-color="${spec.accent}" stop-opacity="0.11"/>
      <stop offset="100%" stop-color="${spec.accent}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="goldLine" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${spec.accent}" stop-opacity="0"/>
      <stop offset="50%" stop-color="${spec.accent}" stop-opacity="0.9"/>
      <stop offset="100%" stop-color="${spec.accent}" stop-opacity="0"/>
    </linearGradient>
    <filter id="shadow" x="-30%" y="-30%" width="160%" height="160%">
      <feDropShadow dx="0" dy="24" stdDeviation="22" flood-color="#000000" flood-opacity="0.42"/>
    </filter>
    <filter id="glow" x="-70%" y="-70%" width="240%" height="240%">
      <feGaussianBlur stdDeviation="8" result="blur"/>
      <feColorMatrix in="blur" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1.25 0" result="bright"/>
      <feMerge><feMergeNode in="bright"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <pattern id="microDots" width="44" height="44" patternUnits="userSpaceOnUse">
      <circle cx="8" cy="8" r="2" fill="#FFFFFF" opacity="0.11"/>
      <circle cx="34" cy="30" r="1.4" fill="${spec.accent}" opacity="0.14"/>
    </pattern>
  </defs>`;
}

function sparkleField() {
  let out = '';
  for (let i = 0; i < 90; i++) {
    const x = 35 + ((i * 89) % 1010);
    const y = 45 + ((i * 137) % 730);
    const r = 1.5 + (i % 5) * 1.2;
    const o = (0.1 + (i % 7) * 0.035).toFixed(2);
    out += `<circle cx="${x}" cy="${y}" r="${r}" fill="#FFFFFF" opacity="${o}"/>`;
  }
  return out;
}

function lightBeam(x1, x2, color, opacity = 0.16) {
  return `<path d="M${x1} 120 L${x2 - 120} 830 L${x2 + 120} 830 Z" fill="${color}" opacity="${opacity}"/>`;
}

function petalMandala(cx, cy, scale, accent) {
  let out = `<g transform="translate(${cx} ${cy}) scale(${scale})" filter="url(#glow)">`;
  const colors = [accent, '#FFFFFF', '#F97316', '#E11D48', '#22C55E', '#38BDF8'];
  for (let ring = 0; ring < 4; ring++) {
    const count = 12 + ring * 6;
    const radius = 42 + ring * 45;
    for (let i = 0; i < count; i++) {
      const angle = (360 / count) * i + ring * 7;
      out += `<ellipse cx="0" cy="${-radius}" rx="${12 + ring * 3}" ry="${34 + ring * 7}" fill="${colors[(i + ring) % colors.length]}" opacity="${0.25 + ring * 0.03}" transform="rotate(${angle})"/>`;
    }
  }
  return `${out}<circle cx="0" cy="0" r="34" fill="${accent}" opacity="0.86"/><circle cx="0" cy="0" r="14" fill="#FFFFFF" opacity="0.72"/></g>`;
}

function diya(x, y, scale, accent) {
  return `<g transform="translate(${x} ${y}) scale(${scale})" filter="url(#glow)">
    <ellipse cx="0" cy="42" rx="76" ry="22" fill="#000000" opacity="0.25"/>
    <ellipse cx="0" cy="28" rx="64" ry="18" fill="#4C0519" opacity="0.88"/>
    <path d="M-78 20 C-42 65 42 65 78 20 C45 43 -45 43 -78 20Z" fill="${accent}" opacity="0.92"/>
    <path d="M0 -70 C40 -25 18 25 0 42 C-18 18 -34 -25 0 -70Z" fill="#FFF7AD"/>
    <path d="M0 -42 C21 -16 10 15 0 30 C-10 11 -18 -17 0 -42Z" fill="#F97316"/>
  </g>`;
}

function arch(x, y, w, h, color, opacity = 0.22) {
  return `<path d="M${x} ${y + h} V${y + h * 0.34} Q${x + w / 2} ${y - h * 0.14} ${x + w} ${y + h * 0.34} V${y + h} Z" fill="${color}" opacity="${opacity}"/>`;
}

function lantern(x, y, scale, accent) {
  return `<g transform="translate(${x} ${y}) scale(${scale})" filter="url(#glow)">
    <line x1="0" y1="-95" x2="0" y2="-38" stroke="${accent}" stroke-width="5" opacity="0.6"/>
    <rect x="-38" y="-38" width="76" height="118" rx="28" fill="${accent}" opacity="0.24" stroke="#FFFFFF" stroke-opacity="0.3" stroke-width="4"/>
    <path d="M-20 -15 Q0 -38 20 -15 V52 Q0 72 -20 52Z" fill="#FFF7AD" opacity="0.68"/>
  </g>`;
}

function firework(cx, cy, radius, color) {
  let out = `<g filter="url(#glow)">`;
  for (let i = 0; i < 30; i++) {
    const angle = (Math.PI * 2 * i) / 30;
    out += `<line x1="${(cx + Math.cos(angle) * radius * 0.2).toFixed(1)}" y1="${(cy + Math.sin(angle) * radius * 0.2).toFixed(1)}" x2="${(cx + Math.cos(angle) * radius).toFixed(1)}" y2="${(cy + Math.sin(angle) * radius).toFixed(1)}" stroke="${color}" stroke-width="${3 + (i % 3)}" stroke-linecap="round" opacity="${0.32 + (i % 4) * 0.12}"/>`;
  }
  return `${out}<circle cx="${cx}" cy="${cy}" r="8" fill="${color}"/></g>`;
}

function splash(cx, cy, radius, color, opacity = 0.54) {
  let out = `<g transform="translate(${cx} ${cy})" filter="url(#glow)" opacity="${opacity}"><circle cx="0" cy="0" r="${radius}" fill="${color}"/>`;
  for (let i = 0; i < 16; i++) {
    const a = (Math.PI * 2 * i) / 16;
    out += `<circle cx="${(Math.cos(a) * radius * (1.04 + (i % 4) * 0.16)).toFixed(1)}" cy="${(Math.sin(a) * radius * (0.82 + (i % 5) * 0.1)).toFixed(1)}" r="${(radius * (0.11 + (i % 4) * 0.025)).toFixed(1)}" fill="${color}"/>`;
  }
  return `${out}</g>`;
}

function motif(spec) {
  const a = spec.accent;
  switch (spec.motif) {
    case 'diwaliPalace':
      return `
        ${lightBeam(185, 390, a, 0.14)}${lightBeam(895, 690, '#FFFFFF', 0.09)}
        ${arch(136, 375, 808, 430, a, 0.11)}
        ${arch(250, 470, 185, 270, '#FFFFFF', 0.12)}${arch(448, 430, 184, 315, '#FFFFFF', 0.14)}${arch(645, 470, 185, 270, '#FFFFFF', 0.12)}
        ${petalMandala(540, 610, 0.92, a)}
        ${diya(110, 818, 0.72, a)}${diya(265, 850, 0.52, a)}${diya(540, 850, 0.86, a)}${diya(815, 850, 0.52, a)}${diya(970, 818, 0.72, a)}
        ${firework(178, 220, 92, '#FDE68A')}${firework(880, 235, 112, '#FDBA74')}`;
    case 'cosmicRangoli':
      return `
        <g opacity="0.42"><ellipse cx="540" cy="595" rx="415" ry="142" fill="none" stroke="${a}" stroke-width="7"/><ellipse cx="540" cy="595" rx="310" ry="104" fill="none" stroke="#FFFFFF" stroke-width="4" opacity="0.4"/><ellipse cx="540" cy="595" rx="215" ry="70" fill="none" stroke="#38BDF8" stroke-width="4" opacity="0.45"/></g>
        ${petalMandala(540, 595, 1.28, a)}
        ${diya(190, 785, 0.58, a)}${diya(890, 785, 0.58, a)}
        ${firework(220, 240, 72, '#38BDF8')}${firework(845, 250, 84, '#FDE047')}`;
    case 'colorPortal':
      return `
        ${splash(160, 280, 104, '#FDE047', 0.64)}${splash(905, 250, 115, '#E11D48', 0.62)}${splash(150, 675, 130, '#22C55E', 0.52)}${splash(900, 675, 130, '#38BDF8', 0.56)}
        <g transform="translate(540 605)" filter="url(#glow)">
          <circle r="250" fill="none" stroke="#FFFFFF" stroke-width="24" opacity="0.18"/>
          <circle r="190" fill="none" stroke="${a}" stroke-width="15" opacity="0.38"/>
          <circle r="118" fill="#F97316" opacity="0.42"/>
        </g>
        <path d="M235 530 C400 465 625 720 845 548" stroke="#FFFFFF" stroke-width="18" stroke-linecap="round" opacity="0.23" fill="none"/>`;
    case 'eidPalace':
      return `
        ${lantern(160, 280, 0.9, a)}${lantern(540, 225, 1.15, a)}${lantern(920, 280, 0.9, a)}
        <circle cx="760" cy="325" r="132" fill="#FFFFFF" opacity="0.22"/><circle cx="820" cy="290" r="132" fill="#020617" opacity="0.76"/>
        ${arch(150, 520, 780, 270, '#FFFFFF', 0.12)}
        ${arch(260, 610, 145, 160, a, 0.2)}${arch(468, 570, 145, 205, a, 0.22)}${arch(675, 610, 145, 160, a, 0.2)}
        <path d="M160 785 H920" stroke="${a}" stroke-width="10" opacity="0.38"/>`;
    case 'garbaArena':
      return `
        ${lightBeam(110, 460, '#FDE047', 0.14)}${lightBeam(970, 620, '#F472B6', 0.14)}${lightBeam(540, 540, '#FFFFFF', 0.09)}
        <ellipse cx="540" cy="760" rx="395" ry="78" fill="#000000" opacity="0.24"/>
        ${petalMandala(540, 700, 0.84, a)}
        <line x1="305" y1="345" x2="790" y2="765" stroke="#FDE68A" stroke-width="20" stroke-linecap="round" opacity="0.72"/>
        <line x1="785" y1="345" x2="300" y2="765" stroke="#F97316" stroke-width="20" stroke-linecap="round" opacity="0.72"/>
        <circle cx="315" cy="615" r="47" fill="#FFFFFF" opacity="0.2"/><circle cx="765" cy="615" r="47" fill="#FFFFFF" opacity="0.2"/>`;
    case 'ganeshStage':
      return `
        ${lightBeam(180, 440, a, 0.14)}${lightBeam(900, 630, '#FFFFFF', 0.09)}
        ${arch(175, 355, 730, 430, a, 0.14)}
        <g transform="translate(540 585)" filter="url(#glow)">
          <circle r="168" fill="#FFFFFF" opacity="0.10"/>
          <path d="M-55 -20 C-105 -115 28 -180 88 -96 C142 -20 75 70 12 35 C84 145 -52 150 -12 20 C-42 62 -92 44 -55 -20Z" fill="${a}" opacity="0.58"/>
          <path d="M-20 72 C60 45 98 100 54 154 C18 196 -65 160 -20 72Z" fill="#FFFFFF" opacity="0.14"/>
        </g>
        ${diya(245, 805, 0.58, a)}${diya(540, 825, 0.76, a)}${diya(835, 805, 0.58, a)}`;
    case 'durgaPandal':
      return `
        ${lightBeam(205, 455, a, 0.16)}${lightBeam(875, 620, '#FFFFFF', 0.08)}
        <path d="M135 760 L540 260 L945 760Z" fill="${a}" opacity="0.12"/>
        ${arch(240, 420, 600, 360, '#FFFFFF', 0.10)}
        <g filter="url(#glow)" opacity="0.72">
          <path d="M540 340 V710 M480 432 Q540 270 600 432 M480 432 L382 365 M600 432 L698 365" stroke="${a}" stroke-width="20" fill="none"/>
          <circle cx="540" cy="472" r="26" fill="#FFFFFF" opacity="0.48"/>
        </g>
        <path d="M330 760 Q540 520 750 760" fill="none" stroke="#FFFFFF" stroke-width="30" stroke-opacity="0.16"/>`;
    case 'jewelRakhi':
      return `
        <path d="M70 590 C285 455 780 718 1010 560" fill="none" stroke="${a}" stroke-width="18" opacity="0.62"/>
        <path d="M70 626 C310 520 760 750 1010 610" fill="none" stroke="#FFFFFF" stroke-width="6" opacity="0.25"/>
        ${petalMandala(540, 590, 0.82, a)}
        <circle cx="540" cy="590" r="74" fill="#FFFFFF" opacity="0.16"/>
        <path d="M540 670 V845" stroke="${a}" stroke-width="9" opacity="0.72"/><circle cx="540" cy="872" r="35" fill="${a}" opacity="0.62"/>`;
    case 'harvestSunrise':
      return `
        <circle cx="778" cy="290" r="120" fill="${a}" opacity="0.28" filter="url(#glow)"/>
        <path d="M0 680 C270 560 510 760 1080 610 V830 H0Z" fill="#FFFFFF" opacity="0.12"/>
        <g transform="translate(540 650)" filter="url(#glow)">
          <ellipse cx="0" cy="-112" rx="150" ry="38" fill="#FFFFFF" opacity="0.25"/>
          <path d="M-162 -112 C-130 115 130 115 162 -112Z" fill="${a}" opacity="0.55"/>
          <path d="M-92 -155 C-55 -260 55 -260 92 -155" stroke="#FFFFFF" stroke-width="20" fill="none" opacity="0.22"/>
        </g>
        <path d="M105 790 C360 670 700 880 980 720" fill="none" stroke="#FFFFFF" stroke-width="12" opacity="0.18"/>`;
    case 'kiteUniverse':
      return `
        ${firework(820, 235, 80, '#FDE047')}
        ${Array.from({ length: 9 }, (_, i) => {
          const x = 120 + i * 105;
          const y = 300 + (i % 4) * 82;
          const color = i % 3 === 0 ? '#FDE047' : i % 3 === 1 ? '#38BDF8' : '#F97316';
          return `<path d="M${x} ${y - 58} L${x + 54} ${y} L${x} ${y + 58} L${x - 54} ${y}Z" fill="${color}" opacity="0.66" filter="url(#glow)"/><path d="M${x} ${y + 58} C${x - 45} ${y + 135} ${x + 35} ${y + 180} ${x - 10} ${y + 245}" stroke="#FFFFFF" stroke-width="4" opacity="0.26" fill="none"/>`;
        }).join('')}
        <path d="M0 780 C320 680 630 850 1080 710 V850 H0Z" fill="#FFFFFF" opacity="0.13"/>`;
    case 'cityFireworks':
      return `
        ${firework(180, 245, 125, '#FDE68A')}${firework(540, 185, 150, '#38BDF8')}${firework(870, 285, 118, '#F97316')}
        <text x="540" y="645" text-anchor="middle" font-family="Arial, sans-serif" font-size="178" font-weight="900" fill="#FFFFFF" opacity="0.16">2026</text>
        <path d="M80 795 V650 H160 V795 M185 795 V590 H260 V795 M290 795 V690 H360 V795 M395 795 V620 H480 V795 M510 795 V555 H600 V795 M640 795 V675 H710 V795 M740 795 V605 H825 V795 M860 795 V665 H960 V795" fill="none" stroke="${a}" stroke-width="16" opacity="0.42"/>`;
    case 'royalMandap':
      return `
        ${lightBeam(155, 420, a, 0.16)}${lightBeam(925, 650, '#FFFFFF', 0.08)}
        ${arch(135, 335, 810, 465, a, 0.12)}
        <path d="M245 510 L540 270 L835 510 Z" fill="#FFFFFF" opacity="0.09"/>
        <path d="M292 795 V520 Q540 315 788 520 V795" fill="none" stroke="${a}" stroke-width="24" opacity="0.44"/>
        ${petalMandala(540, 650, 0.72, a)}
        ${diya(190, 815, 0.58, a)}${diya(890, 815, 0.58, a)}`;
    default:
      return petalMandala(540, 610, 1, a);
  }
}

function poster(spec) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  ${defs(spec)}
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <rect width="${W}" height="${H}" fill="url(#centerGlow)"/>
  <rect width="${W}" height="${H}" fill="url(#microDots)" opacity="0.5"/>
  ${sparkleField()}
  <rect x="34" y="34" width="1012" height="806" rx="42" fill="none" stroke="${spec.accent}" stroke-opacity="0.36" stroke-width="5"/>
  <rect x="62" y="62" width="956" height="750" rx="34" fill="none" stroke="#FFFFFF" stroke-opacity="0.13" stroke-width="2"/>
  ${motif(spec)}
  <g filter="url(#shadow)">
    <text x="540" y="154" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="${spec.title.length > 22 ? 54 : 68}" font-weight="800" fill="#FFFFFF">${esc(spec.title)}</text>
    <text x="540" y="218" text-anchor="middle" font-family="Arial, sans-serif" font-size="28" font-weight="700" fill="#FFFFFF" opacity="0.9">${esc(spec.subtitle)}</text>
    <rect x="285" y="250" width="510" height="5" rx="3" fill="url(#goldLine)"/>
  </g>
  <rect x="0" y="842" width="${W}" height="238" fill="rgba(8,8,14,0.9)"/>
  <rect x="130" y="877" width="820" height="140" rx="34" fill="#FFFFFF" opacity="0.055" stroke="${spec.accent}" stroke-opacity="0.18" stroke-width="3"/>
  <text x="540" y="930" text-anchor="middle" font-family="Arial, sans-serif" font-size="30" font-weight="800" fill="${spec.accent}">Your details appear here automatically</text>
  <text x="540" y="980" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" font-weight="600" fill="#FFFFFF" opacity="0.76">Logo  |  Name  |  Phone  |  Message</text>
</svg>`;
}

fs.mkdirSync(outDir, { recursive: true });

for (const spec of posters) {
  fs.writeFileSync(path.join(outDir, `${spec.id}.svg`), poster(spec));
}

console.log(`Generated ${posters.length} premium poster assets in ${path.relative(root, outDir)}`);
