// Pure-vector live backdrops, one per preset. Every moving part has a resting
// place in the plain markup, so reduced motion still shows a finished picture.
// Motion is slow on purpose: nothing here changes faster than once a second.

const OPEN =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">'

// A small seeded random so the scenes are the same on every load.
function rng(seed: number): () => number {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 4294967296
  }
}

const r1 = (n: number) => Math.round(n * 10) / 10

function stars(seed: number, count: number, maxY: number, color: string): string {
  const rand = rng(seed)
  let out = ''
  for (let i = 0; i < count; i++) {
    const x = r1(rand() * 1600)
    const y = r1(rand() * maxY)
    const r = r1(0.6 + rand() * 1.6)
    const o = r1(0.35 + rand() * 0.6)
    const d = r1(4 + rand() * 6)
    const delay = r1(-rand() * 8)
    out += `<circle class="tw" cx="${x}" cy="${y}" r="${r}" fill="${color}" opacity="${o}" style="animation-duration:${d}s;animation-delay:${delay}s"/>`
  }
  return out
}

// Moonlit Aurora Shore: night sea, moon, drifting aurora curtains.
export const AURORA =
  OPEN +
  '<defs>' +
  '<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#020814"/><stop offset=".45" stop-color="#061a30"/><stop offset=".72" stop-color="#0a2a44"/><stop offset="1" stop-color="#03101d"/></linearGradient>' +
  '<linearGradient id="a1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2dd4bf" stop-opacity="0"/><stop offset=".55" stop-color="#2dd4bf" stop-opacity=".42"/><stop offset="1" stop-color="#38bdf8" stop-opacity="0"/></linearGradient>' +
  '<linearGradient id="a2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a78bfa" stop-opacity="0"/><stop offset=".6" stop-color="#818cf8" stop-opacity=".30"/><stop offset="1" stop-color="#22d3ee" stop-opacity="0"/></linearGradient>' +
  '<radialGradient id="moon"><stop offset="0" stop-color="#fff7d6"/><stop offset=".7" stop-color="#fde68a"/><stop offset="1" stop-color="#fbbf24"/></radialGradient>' +
  '<radialGradient id="halo"><stop offset="0" stop-color="#fde68a" stop-opacity=".35"/><stop offset="1" stop-color="#fde68a" stop-opacity="0"/></radialGradient>' +
  '<linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b2a45"/><stop offset="1" stop-color="#020a14"/></linearGradient>' +
  '<linearGradient id="streak" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fde68a" stop-opacity=".55"/><stop offset="1" stop-color="#fde68a" stop-opacity="0"/></linearGradient>' +
  '</defs>' +
  '<style>' +
  '.tw{animation:tw ease-in-out infinite alternate}' +
  '@keyframes tw{from{opacity:.2}to{opacity:.9}}' +
  '.c1{animation:sway 38s ease-in-out infinite alternate;transform-origin:800px 300px}' +
  '.c2{animation:sway 52s ease-in-out infinite alternate-reverse;transform-origin:800px 260px}' +
  '@keyframes sway{from{transform:translateX(-60px) skewX(-4deg)}to{transform:translateX(60px) skewX(4deg)}}' +
  '.sh{animation:sh 9s ease-in-out infinite alternate}' +
  '@keyframes sh{from{opacity:.35}to{opacity:.7}}' +
  '</style>' +
  '<rect width="1600" height="900" fill="url(#sky)"/>' +
  stars(7, 140, 560, '#e0f2fe') +
  '<g class="c2"><path d="M-100 330C200 170 420 380 720 230S1240 120 1700 260L1700 520C1300 420 1000 560 700 470S180 440-100 560Z" fill="url(#a2)"/></g>' +
  '<g class="c1"><path d="M-100 250C180 90 460 300 760 170S1260 60 1700 190L1700 430C1320 330 1040 470 740 390S200 360-100 470Z" fill="url(#a1)"/></g>' +
  '<circle cx="1260" cy="170" r="170" fill="url(#halo)"/>' +
  '<circle cx="1260" cy="170" r="46" fill="url(#moon)"/>' +
  '<rect y="640" width="1600" height="260" fill="url(#sea)"/>' +
  '<rect y="638" width="1600" height="2" fill="#fbbf24" opacity=".35"/>' +
  '<path class="sh" d="M1215 642H1305L1340 900H1180Z" fill="url(#streak)"/>' +
  '<path d="M0 760C260 740 520 780 800 758S1340 742 1600 764L1600 900H0Z" fill="#020a14" opacity=".55"/>' +
  '</svg>'

// Matrix Digital Rain: slow emerald code columns.
function rain(): string {
  const rand = rng(42)
  let out = ''
  const cols = 44
  for (let c = 0; c < cols; c++) {
    const x = r1((c + 0.5) * (1600 / cols) + (rand() - 0.5) * 10)
    const len = 8 + Math.floor(rand() * 10)
    const d = r1(16 + rand() * 22)
    const delay = r1(-rand() * d)
    let bits = ''
    for (let i = 0; i < len; i++) {
      const y = i * 26
      const h = 10 + Math.floor(rand() * 10)
      const w = 6 + Math.floor(rand() * 6)
      const o = r1(0.1 + (i / len) * 0.6)
      bits += `<rect x="${r1(x - w / 2)}" y="${y}" width="${w}" height="${h}" rx="1.5" fill="#34d399" opacity="${o}"/>`
    }
    bits += `<rect x="${r1(x - 5)}" y="${len * 26}" width="10" height="16" rx="2" fill="#d1fae5" opacity=".85"/>`
    const rest = r1(rand() * 900 - 300)
    out += `<g class="col" style="animation-duration:${d}s;animation-delay:${delay}s" transform="translate(0 ${rest})">${bits}</g>`
  }
  return out
}

export const MATRIX =
  OPEN +
  '<defs>' +
  '<radialGradient id="g" cx=".5" cy=".35" r=".8"><stop offset="0" stop-color="#05261b"/><stop offset="1" stop-color="#010604"/></radialGradient>' +
  '</defs>' +
  '<style>' +
  '.col{animation:fall linear infinite}' +
  '@keyframes fall{from{transform:translateY(-560px)}to{transform:translateY(960px)}}' +
  '</style>' +
  '<rect width="1600" height="900" fill="url(#g)"/>' +
  rain() +
  '<rect width="1600" height="900" fill="#010604" opacity=".25"/>' +
  '</svg>'

// Midnight Obsidian: violet and blue glows drifting on near-black.
export const OBSIDIAN =
  OPEN +
  '<defs>' +
  '<radialGradient id="v"><stop offset="0" stop-color="#a78bfa" stop-opacity=".34"/><stop offset="1" stop-color="#a78bfa" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="b"><stop offset="0" stop-color="#38bdf8" stop-opacity=".24"/><stop offset="1" stop-color="#38bdf8" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="p"><stop offset="0" stop-color="#f472b6" stop-opacity=".12"/><stop offset="1" stop-color="#f472b6" stop-opacity="0"/></radialGradient>' +
  '<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0b0f19"/><stop offset="1" stop-color="#05060b"/></linearGradient>' +
  '</defs>' +
  '<style>' +
  '.d1{animation:d1 46s ease-in-out infinite alternate}' +
  '.d2{animation:d2 58s ease-in-out infinite alternate}' +
  '.d3{animation:d1 70s ease-in-out infinite alternate-reverse}' +
  '@keyframes d1{from{transform:translate(-80px,30px)}to{transform:translate(90px,-40px)}}' +
  '@keyframes d2{from{transform:translate(60px,-30px)}to{transform:translate(-70px,50px)}}' +
  '</style>' +
  '<rect width="1600" height="900" fill="url(#bg)"/>' +
  '<ellipse class="d1" cx="1200" cy="220" rx="620" ry="460" fill="url(#v)"/>' +
  '<ellipse class="d2" cx="320" cy="720" rx="560" ry="420" fill="url(#b)"/>' +
  '<ellipse class="d3" cx="820" cy="480" rx="480" ry="340" fill="url(#p)"/>' +
  stars(3, 60, 900, '#c4b5fd') +
  '</svg>'

// Cyber Neon Pulse: magenta grid rolling toward a cyan horizon.
function grid(): string {
  let out = ''
  for (let i = -12; i <= 12; i++) {
    const xb = 800 + i * 150
    out += `<line x1="800" y1="560" x2="${xb}" y2="900" stroke="#e879f9" stroke-width="1.4" opacity=".45"/>`
  }
  return out
}
function rows(): string {
  let out = ''
  for (let i = 0; i < 9; i++) {
    out += `<line x1="0" y1="${560 + i * 48}" x2="1600" y2="${560 + i * 48}" stroke="#e879f9" stroke-width="1.4" opacity=".4"/>`
  }
  return out
}

export const NEON =
  OPEN +
  '<defs>' +
  '<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05030d"/><stop offset=".6" stop-color="#1a0b35"/><stop offset="1" stop-color="#2a0a3a"/></linearGradient>' +
  '<linearGradient id="sun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22d3ee"/><stop offset="1" stop-color="#e879f9"/></linearGradient>' +
  '<radialGradient id="glow"><stop offset="0" stop-color="#22d3ee" stop-opacity=".35"/><stop offset="1" stop-color="#22d3ee" stop-opacity="0"/></radialGradient>' +
  '<linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#12062a"/><stop offset="1" stop-color="#05020c"/></linearGradient>' +
  '<clipPath id="fl"><rect y="560" width="1600" height="340"/></clipPath>' +
  '</defs>' +
  '<style>' +
  '.roll{animation:roll 9s linear infinite}' +
  '@keyframes roll{from{transform:translateY(0)}to{transform:translateY(48px)}}' +
  '.pulse{animation:pulse 7s ease-in-out infinite alternate}' +
  '@keyframes pulse{from{opacity:.55}to{opacity:1}}' +
  '</style>' +
  '<rect width="1600" height="900" fill="url(#sky)"/>' +
  stars(11, 70, 480, '#a5f3fc') +
  '<circle class="pulse" cx="800" cy="500" r="330" fill="url(#glow)"/>' +
  '<circle cx="800" cy="470" r="150" fill="url(#sun)" opacity=".85"/>' +
  '<rect x="640" y="470" width="320" height="8" fill="#1a0b35"/>' +
  '<rect x="640" y="500" width="320" height="10" fill="#1a0b35"/>' +
  '<rect x="640" y="532" width="320" height="13" fill="#1a0b35"/>' +
  '<rect y="560" width="1600" height="340" fill="url(#floor)"/>' +
  '<g clip-path="url(#fl)">' + grid() + '<g class="roll">' + rows() + '</g></g>' +
  '<rect y="558" width="1600" height="3" fill="#22d3ee" opacity=".8"/>' +
  '</svg>'

// Ember Crimson: warm obsidian with embers drifting upward.
function embers(): string {
  const rand = rng(99)
  let out = ''
  for (let i = 0; i < 60; i++) {
    const x = r1(rand() * 1600)
    const r = r1(1.2 + rand() * 2.8)
    const d = r1(18 + rand() * 24)
    const delay = r1(-rand() * d)
    const color = rand() > 0.5 ? '#fb923c' : '#fbbf24'
    const y = r1(200 + rand() * 650)
    out += `<circle class="em" cx="${x}" cy="${y}" r="${r}" fill="${color}" opacity=".7" style="animation-duration:${d}s;animation-delay:${delay}s"/>`
  }
  return out
}

export const EMBER =
  OPEN +
  '<defs>' +
  '<linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c0605"/><stop offset=".7" stop-color="#1c0b07"/><stop offset="1" stop-color="#2a0f08"/></linearGradient>' +
  '<radialGradient id="heat" cy="1"><stop offset="0" stop-color="#ef4444" stop-opacity=".38"/><stop offset=".5" stop-color="#f97316" stop-opacity=".14"/><stop offset="1" stop-color="#f97316" stop-opacity="0"/></radialGradient>' +
  '</defs>' +
  '<style>' +
  '.em{animation:rise ease-in infinite}' +
  '@keyframes rise{0%{transform:translate(0,0);opacity:0}15%{opacity:.8}100%{transform:translate(40px,-520px);opacity:0}}' +
  '.hb{animation:hb 12s ease-in-out infinite alternate}' +
  '@keyframes hb{from{opacity:.7}to{opacity:1}}' +
  '</style>' +
  '<rect width="1600" height="900" fill="url(#bg)"/>' +
  '<ellipse class="hb" cx="800" cy="900" rx="1100" ry="520" fill="url(#heat)"/>' +
  embers() +
  '<path d="M0 820C200 790 380 840 620 805S1080 780 1300 812 1520 800 1600 790V900H0Z" fill="#0c0605" opacity=".8"/>' +
  '</svg>'

// Kyoto Matcha Light: cream paper, soft green hills, falling sakura petals.
function petals(): string {
  const rand = rng(5)
  let out = ''
  for (let i = 0; i < 26; i++) {
    const x = r1(rand() * 1600)
    const y = r1(rand() * 700)
    const d = r1(26 + rand() * 24)
    const delay = r1(-rand() * d)
    const rot = Math.floor(rand() * 180)
    out += `<ellipse class="pt" cx="${x}" cy="${y}" rx="7" ry="4" fill="#f9a8d4" opacity=".75" transform="rotate(${rot} ${x} ${y})" style="animation-duration:${d}s;animation-delay:${delay}s"/>`
  }
  return out
}

export const MATCHA =
  OPEN +
  '<defs>' +
  '<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7f4ea"/><stop offset="1" stop-color="#e9efd9"/></linearGradient>' +
  '<radialGradient id="sun"><stop offset="0" stop-color="#fecaca" stop-opacity=".7"/><stop offset="1" stop-color="#fecaca" stop-opacity="0"/></radialGradient>' +
  '</defs>' +
  '<style>' +
  '.pt{animation:fall ease-in-out infinite}' +
  '@keyframes fall{0%{transform:translate(0,-120px);opacity:0}15%{opacity:.75}100%{transform:translate(160px,520px);opacity:0}}' +
  '</style>' +
  '<rect width="1600" height="900" fill="url(#sky)"/>' +
  '<circle cx="1240" cy="220" r="260" fill="url(#sun)"/>' +
  '<circle cx="1240" cy="220" r="70" fill="#fca5a5" opacity=".55"/>' +
  '<path d="M0 640C220 560 420 600 640 560S1100 500 1600 590V900H0Z" fill="#c7d9a8" opacity=".7"/>' +
  '<path d="M0 720C300 660 520 720 820 680S1300 640 1600 700V900H0Z" fill="#a3c47f" opacity=".7"/>' +
  '<path d="M0 800C260 770 600 810 900 780S1400 770 1600 790V900H0Z" fill="#7ea65a" opacity=".55"/>' +
  petals() +
  '</svg>'
