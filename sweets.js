// A wrapped sweet for each day, in the style of 90s–00s American candy wrappers.
// The names and designs are made up. Each one hides a little fortune slip inside.

const P = (shape, name, c1, c2, c3, pat, tag) => ({ shape, name, c1, c2, c3, pat, tag });
// shape: twist | bar | pop | coin | gum | mint | taffy | square
export const SWEETS = [
  P("twist", "FIZZ BANG", "#E8452C", "#FFD23F", "#FFFFFF", "stripes"),
  P("twist", "Lucky Lime", "#57B947", "#FFF6D6", "#FFFFFF", "dots"),
  P("twist", "Grape Gala", "#6B3FA0", "#F2C14E", "#FFFFFF", "zig"),
  P("twist", "Blue Comet", "#2C6FD6", "#BFE3FF", "#FFFFFF", "stars"),
  P("twist", "Peachy Keen", "#F79D65", "#FFF1E0", "#FFFFFF", "check"),
  P("bar", "CHOCO WOW!", "#5A2E1A", "#F4C430", "#FFFFFF", "burst", "BIG!"),
  P("bar", "Cosmo Crunch", "#1B2A6B", "#FF4F9A", "#FFFFFF", "stars", "NEW"),
  P("bar", "Nutty Pal", "#C1272D", "#FFFFFF", "#C1272D", "plain", "5¢"),
  P("bar", "Rocket Malt", "#0E7C7B", "#FFE066", "#FFFFFF", "zig", "WOW"),
  P("bar", "Moon Malt", "#F2E6CF", "#3D7DCA", "#3D7DCA", "dots", "YUM"),
  P("pop", "Cherry Pop", "#D7263D", "#FFFFFF", "#D7263D", "swirl"),
  P("pop", "Sour Zap", "#9ACD32", "#FFF35C", "#2F5D1E", "swirl"),
  P("pop", "Cotton Cloud", "#FF9EC7", "#9AD8FF", "#FFFFFF", "swirl"),
  P("pop", "Root Beer", "#7B3F00", "#F5DEB3", "#7B3F00", "swirl"),
  P("coin", "LUCKY", "#D9A93B", "#F7E08A", "#8A6512", "foil"),
  P("coin", "GOLD RUSH", "#C9962E", "#F3D98A", "#7A5410", "foil"),
  P("coin", "SILVER STAR", "#A9B0B6", "#E9EEF1", "#5C646B", "foil"),
  P("gum", "MEGA CHEW", "#FF5DA2", "#FFFFFF", "#FFFFFF", "stripes"),
  P("gum", "Spearmint", "#38B48B", "#E8FFF4", "#FFFFFF", "plain"),
  P("gum", "Tutti Frutti", "#FF8C1A", "#FFE44D", "#5B2A86", "dots"),
  P("gum", "Bubble Rush", "#4AA8FF", "#FFF06A", "#FFFFFF", "zig"),
  P("mint", "Peppermint", "#D62828", "#FFFFFF", "#D62828", "wheel"),
  P("mint", "Wintergreen", "#2A9D8F", "#FFFFFF", "#2A9D8F", "wheel"),
  P("mint", "Spice Drop", "#E76F51", "#FFF3E0", "#E76F51", "wheel"),
  P("taffy", "Salt Water", "#F6A6B2", "#FFFFFF", "#B23A48", "dots"),
  P("taffy", "Banana Split", "#FFE066", "#FFFFFF", "#7A5C00", "stripes"),
  P("taffy", "Blue Razz", "#3A86FF", "#FFFFFF", "#1B3F8A", "check"),
  P("square", "Butterscotch", "#D99A2B", "#FFF4D6", "#6B4410", "plain"),
  P("square", "Caramel Chew", "#A5652A", "#F7E1C1", "#FFFFFF", "stripes"),
  P("square", "Coconut Kiss", "#FFFFFF", "#7FC8A9", "#2E6B52", "dots"),
  P("square", "Fudge Brick", "#4A2511", "#E9C46A", "#E9C46A", "check"),
];

let uid = 0;
const NS = 'xmlns="http://www.w3.org/2000/svg"';
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

// printed patterns for the wrappers
function patternDef(id, d) {
  const { pat, c2 } = d;
  const body = {
    stripes: `<rect width="12" height="12" fill="none"/><path d="M-3 15 L15 -3 M3 15 L15 3 M-3 9 L9 -3" stroke="${c2}" stroke-width="2.6" opacity=".55"/>`,
    dots: `<circle cx="4" cy="4" r="2" fill="${c2}" opacity=".7"/><circle cx="10" cy="10" r="2" fill="${c2}" opacity=".7"/>`,
    zig: `<path d="M0 8 L3 4 L6 8 L9 4 L12 8" fill="none" stroke="${c2}" stroke-width="1.8" opacity=".6"/>`,
    check: `<rect width="6" height="6" fill="${c2}" opacity=".35"/><rect x="6" y="6" width="6" height="6" fill="${c2}" opacity=".35"/>`,
    stars: `<path d="M6 2.2 l1 2.3 2.4.2-1.8 1.6.6 2.4L6 7.4 3.8 8.7l.6-2.4-1.8-1.6 2.4-.2z" fill="${c2}" opacity=".75"/>`,
  }[pat];
  return body ? `<pattern id="${id}" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(${pat === "stars" ? 12 : 0})">${body}</pattern>` : "";
}
const shine = (x, y, w, h, r = 0) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="#fff" opacity=".35" transform="rotate(${r} ${x} ${y})"/>`;
// creases in a twisted end: from the pinch near the sweet out to the open edge
const pleats = (xOut, yTop, xIn, yBot, n, col) => Array.from({ length: n }, (_, i) => {
  const t = (i + 1) / (n + 1), mid = (yTop + yBot) / 2, inH = (yBot - yTop) * .3;
  const xo = xOut + (xIn - xOut) * .06;
  return `<path d="M${xIn} ${(mid + (t - .5) * inH).toFixed(1)} L${xo.toFixed(1)} ${(yTop + (yBot - yTop) * t).toFixed(1)}" stroke="${col}" stroke-width=".8" opacity=".3"/>`;
}).join("");
const logo = (x, y, text, size, fill, stroke, rot = -4) =>
  `<text x="${x}" y="${y}" text-anchor="middle" font-family="'Alfa Slab One', Georgia, serif" font-size="${size}" fill="${fill}" stroke="${stroke}" stroke-width="${size / 7}" paint-order="stroke" transform="rotate(${rot} ${x} ${y})" letter-spacing=".3">${esc(text)}</text>`;
const burst = (cx, cy, r, fill, text, tcol) => {
  const pts = Array.from({ length: 24 }, (_, i) => { const a = i * Math.PI / 12, rr = i % 2 ? r * .72 : r; return `${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`; }).join(" ");
  return `<polygon points="${pts}" fill="${fill}" transform="rotate(8 ${cx} ${cy})"/><text x="${cx}" y="${cy + r * .28}" text-anchor="middle" font-family="'Alfa Slab One', Georgia, serif" font-size="${r * .7}" fill="${tcol}" transform="rotate(-10 ${cx} ${cy})">${esc(text)}</text>`;
};

// the sweet, still wrapped
export function sweetSVG(i) {
  const d = SWEETS[i % SWEETS.length], id = `sw${++uid}`, pf = patternDef(id, d), fillPat = pf ? `<rect x="0" y="0" width="100%" height="100%" fill="url(#${id})"/>` : "";
  const defs = `<defs>${pf}<clipPath id="${id}c">CLIP</clipPath><radialGradient id="${id}g" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="${d.c2}"/><stop offset=".55" stop-color="${d.c1}"/><stop offset="1" stop-color="${d.c3}"/></radialGradient></defs>`;
  const out = (vb, clip, inner) => `<svg ${NS} viewBox="${vb}" aria-hidden="true">${defs.replace("CLIP", clip)}${inner}</svg>`;
  const lum = d.c1 === "#FFFFFF" || d.c1 === "#F2E6CF" || d.c1 === "#FFE066";
  const pleatCol = lum ? "#7a6a4a" : "#000";
  switch (d.shape) {
    case "twist": {
      const body = `<rect x="30" y="12" width="80" height="46" rx="23"/>`;
      return out("0 0 140 70", body,
        `<path d="M32 26 L4 10 Q0 35 4 60 L32 44 Z" fill="${d.c1}"/>${pleats(4, 10, 32, 60, 5, pleatCol)}
         <path d="M108 26 L136 10 Q140 35 136 60 L108 44 Z" fill="${d.c1}"/>${pleats(136, 10, 108, 60, 5, pleatCol)}
         <path d="M4 10 Q0 35 4 60" fill="none" stroke="${d.c2}" stroke-width="2"/><path d="M136 10 Q140 35 136 60" fill="none" stroke="${d.c2}" stroke-width="2"/>
         <rect x="30" y="12" width="80" height="46" rx="23" fill="${d.c1}"/>
         <g clip-path="url(#${id}c)">${fillPat}<rect x="30" y="40" width="80" height="18" fill="#000" opacity=".12"/></g>
         <path d="M33 27 Q30 35 33 43 M107 27 Q110 35 107 43" stroke="${pleatCol}" stroke-width="1" fill="none" opacity=".35"/>
         ${logo(70, 40, d.name, d.name.length > 9 ? 10 : 12, d.c3, lum ? "#fff" : "rgba(0,0,0,.35)")}${shine(56, 20, 16, 3.2, -6)}`);
    }
    case "bar": {
      const zz = (x, dir) => Array.from({ length: 9 }, (_, k) => `${x + (k % 2 ? dir * 4 : 0)},${6 + k * 6}`).join(" ");
      return out("0 0 150 62", `<rect x="10" y="6" width="130" height="50"/>`,
        `<polygon points="${zz(10, -1)} ${zz(140, 1).split(" ").reverse().join(" ")}" fill="${d.c1}"/>
         <g clip-path="url(#${id}c)">${fillPat}</g>
         <rect x="10" y="20" width="130" height="22" fill="${d.c2}"/>
         <rect x="10" y="19" width="130" height="1.6" fill="${d.c3}" opacity=".7"/><rect x="10" y="41.4" width="130" height="1.6" fill="${d.c3}" opacity=".7"/>
         ${logo(68, 36, d.name, d.name.length > 10 ? 11 : 13, lum ? d.c2 : d.c1, "#fff", -2)}
         ${burst(122, 15, 12, "#FFE14D", d.tag || "NEW", "#C1272D")}
         <path d="M14 6 V56 M136 6 V56" stroke="#000" stroke-width=".7" opacity=".25" stroke-dasharray="1.4 1.6"/>${shine(60, 10, 40, 2.2, 0)}`);
    }
    case "pop": {
      const sw = Array.from({ length: 6 }, (_, k) => `<path d="M45 42 Q${45 + 26 * Math.cos(k * 1.047 + .6)} ${42 + 26 * Math.sin(k * 1.047 + .6)} ${45 + 30 * Math.cos(k * 1.047 + 1.1)} ${42 + 30 * Math.sin(k * 1.047 + 1.1)}" stroke="${d.c2}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".85"/>`).join("");
      return out("0 0 90 122", `<circle cx="45" cy="42" r="29"/>`,
        `<rect x="42.5" y="66" width="5" height="54" rx="2.5" fill="#F4EFE2" stroke="#D6CDB8" stroke-width=".8"/>
         <circle cx="45" cy="42" r="29" fill="${d.c1}"/><g clip-path="url(#${id}c)">${sw}</g>
         <path d="M14 40 Q12 8 45 8 Q78 8 76 40 Q78 62 52 72 L58 80 L32 80 L38 72 Q12 62 14 40 Z" fill="#fff" opacity=".22" stroke="#fff" stroke-width="1"/>
         <path d="M34 76 Q45 70 56 76 M36 79 L54 79" stroke="#fff" stroke-width="1.2" opacity=".7" fill="none"/>
         <path d="M38 73 Q30 66 26 72 Q30 79 38 75 Z M52 73 Q60 66 64 72 Q60 79 52 75 Z" fill="${d.c3 === "#FFFFFF" ? d.c2 : d.c3}"/>
         <circle cx="45" cy="74" r="3.2" fill="${d.c3 === "#FFFFFF" ? d.c2 : d.c3}"/>
         ${shine(34, 22, 9, 4, -35)}<ellipse cx="60" cy="58" rx="5" ry="2" fill="#fff" opacity=".25" transform="rotate(-40 60 58)"/>`);
    }
    case "coin": {
      return out("0 0 72 72", `<circle cx="36" cy="36" r="32"/>`,
        `<circle cx="36" cy="36" r="32" fill="url(#${id}g)"/><circle cx="36" cy="36" r="32" fill="none" stroke="${d.c3}" stroke-width="1.2"/>
         <circle cx="36" cy="36" r="25" fill="none" stroke="${d.c3}" stroke-width="1" stroke-dasharray="1.2 2" opacity=".8"/>
         <path d="M36 20 l4.2 9.2 10 .9-7.6 6.6 2.3 9.8L36 41.2 27.1 46.5l2.3-9.8-7.6-6.6 10-.9z" fill="${d.c2}" stroke="${d.c3}" stroke-width="1"/>
         <text x="36" y="58" text-anchor="middle" font-family="'Alfa Slab One', Georgia, serif" font-size="${d.name.length > 6 ? 6 : 7.5}" fill="${d.c3}" letter-spacing=".6">${esc(d.name)}</text>
         <g opacity=".35" stroke="#fff" stroke-width=".7"><path d="M12 20 L20 26 M52 12 L56 22 M58 44 L50 50 M16 52 L24 46"/></g>${shine(24, 18, 10, 4, -35)}`);
    }
    case "gum": {
      return out("0 0 150 44", `<rect x="34" y="10" width="82" height="24"/>`,
        `<rect x="6" y="11" width="138" height="22" rx="1.5" fill="#C9CED2"/><path d="M6 15 L144 15 M6 22 L144 22 M6 29 L144 29" stroke="#fff" stroke-width=".8" opacity=".6"/>
         <rect x="34" y="9" width="82" height="26" fill="${d.c1}"/><g clip-path="url(#${id}c)">${fillPat}</g>
         ${logo(75, 26, d.name, d.name.length > 10 ? 9 : 11, d.c3, "rgba(0,0,0,.3)", -2)}
         <path d="M34 9 V35 M116 9 V35" stroke="#000" stroke-width=".8" opacity=".25"/>${shine(75, 13, 34, 1.6, 0)}`);
    }
    case "mint": {
      const wedges = Array.from({ length: 8 }, (_, k) => {
        const a0 = k * Math.PI / 4, a1 = a0 + Math.PI / 4, r = 20, cx = 50, cy = 32;
        return `<path d="M${cx} ${cy} L${(cx + r * Math.cos(a0)).toFixed(1)} ${(cy + r * Math.sin(a0)).toFixed(1)} Q${(cx + r * 1.15 * Math.cos(a0 + .45)).toFixed(1)} ${(cy + r * 1.15 * Math.sin(a0 + .45)).toFixed(1)} ${(cx + r * Math.cos(a1)).toFixed(1)} ${(cy + r * Math.sin(a1)).toFixed(1)} Z" fill="${k % 2 ? d.c2 : d.c1}"/>`;
      }).join("");
      return out("0 0 100 64", `<circle cx="50" cy="32" r="20"/>`,
        `<path d="M32 26 L6 12 Q2 32 6 52 L32 38 Z" fill="#fff" opacity=".55" stroke="#fff"/>${pleats(6, 12, 32, 52, 4, "#9aa")}
         <path d="M68 26 L94 12 Q98 32 94 52 L68 38 Z" fill="#fff" opacity=".55" stroke="#fff"/>${pleats(94, 12, 68, 52, 4, "#9aa")}
         <circle cx="50" cy="32" r="20" fill="${d.c2}"/>${wedges}<circle cx="50" cy="32" r="20" fill="none" stroke="#000" stroke-opacity=".12"/>
         <circle cx="50" cy="32" r="23" fill="#fff" opacity=".18" stroke="#fff" stroke-opacity=".7"/>${shine(42, 22, 7, 3, -30)}`);
    }
    case "taffy": {
      return out("0 0 120 56", `<rect x="26" y="12" width="68" height="32"/>`,
        `<path d="M28 20 L6 10 Q3 28 6 46 L28 36 Z" fill="${d.c2}" stroke="#E4DCC8"/>${pleats(6, 10, 28, 46, 4, "#8a7a5a")}
         <path d="M92 20 L114 10 Q117 28 114 46 L92 36 Z" fill="${d.c2}" stroke="#E4DCC8"/>${pleats(114, 10, 92, 46, 4, "#8a7a5a")}
         <rect x="26" y="12" width="68" height="32" rx="3" fill="${d.c2}"/>
         <g clip-path="url(#${id}c)"><rect x="26" y="12" width="68" height="32" fill="${d.c1}" opacity=".9"/>${fillPat}</g>
         <rect x="30" y="21" width="60" height="14" rx="7" fill="#fff" opacity=".9"/>
         <text x="60" y="31.5" text-anchor="middle" font-family="'Alfa Slab One', Georgia, serif" font-size="${d.name.length > 10 ? 7 : 8.5}" fill="${d.c3}">${esc(d.name)}</text>${shine(48, 15, 16, 1.6, 0)}`);
    }
    default: { // square: a caramel in clear cellophane, twisted at both ends
      return out("0 0 124 68", `<rect x="38" y="12" width="48" height="44" rx="5"/>`,
        `<path d="M40 28 L8 12 Q4 34 8 56 L40 40 Z" fill="#fff" opacity=".5" stroke="#fff"/>${pleats(8, 12, 40, 56, 4, "#9a9")}
         <path d="M84 28 L116 12 Q120 34 116 56 L84 40 Z" fill="#fff" opacity=".5" stroke="#fff"/>${pleats(116, 12, 84, 56, 4, "#9a9")}
         <rect x="38" y="12" width="48" height="44" rx="5" fill="${d.c1}" stroke="rgba(0,0,0,.15)"/>
         <g clip-path="url(#${id}c)">${fillPat}</g>
         <rect x="38" y="27" width="48" height="14" fill="${d.c2}"/>
         <text x="62" y="37.5" text-anchor="middle" font-family="'Alfa Slab One', Georgia, serif" font-size="${d.name.length > 10 ? 6.4 : 7.6}" fill="${d.c3 === "#FFFFFF" || d.c3 === d.c2 ? d.c1 : d.c3}">${esc(d.name)}</text>
         <rect x="34" y="9" width="56" height="50" rx="7" fill="#fff" opacity=".16" stroke="#fff" stroke-opacity=".6"/>${shine(50, 17, 10, 2.4, -10)}`);
    }
  }
}

// the wrapper after it's been opened and smoothed flat
export function wrapperSVG(i) {
  const d = SWEETS[i % SWEETS.length], id = `sw${++uid}`, pf = patternDef(id, d);
  const foil = d.shape === "coin", clear = d.shape === "mint" || d.shape === "square";
  const base = foil ? d.c1 : clear ? "#F3F1EA" : d.c1;
  // a crinkled edge all round
  const pts = []; const W = 120, H = 74;
  for (let k = 0; k <= 16; k++) pts.push(`${(k * W / 16).toFixed(1)},${(2 + (k % 2) * 2.5 + (k % 3)).toFixed(1)}`);
  for (let k = 0; k <= 10; k++) pts.push(`${(W - (k % 2) * 3 - (k % 3)).toFixed(1)},${(k * H / 10).toFixed(1)}`);
  for (let k = 16; k >= 0; k--) pts.push(`${(k * W / 16).toFixed(1)},${(H - (k % 2) * 2.5 - (k % 3)).toFixed(1)}`);
  for (let k = 10; k >= 0; k--) pts.push(`${((k % 2) * 3 + (k % 3)).toFixed(1)},${(k * H / 10).toFixed(1)}`);
  const poly = pts.join(" ");
  // crumples: the same bumpy surface both bends the print and shades it, so the creases run through the pattern and the name
  const crumple = `<filter id="${id}k" x="-6%" y="-8%" width="112%" height="116%" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency=".05 .08" numOctaves="2" seed="${i * 7 + 3}" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="${foil ? 3.5 : 4}" xChannelSelector="R" yChannelSelector="G" result="warp"/>
      <feTurbulence type="turbulence" baseFrequency=".07 .1" numOctaves="3" seed="${i * 7 + 3}" result="ridges"/>
      <feDiffuseLighting in="ridges" surfaceScale="${foil ? 3 : 2}" lighting-color="#fff" result="light"><feDistantLight azimuth="235" elevation="${foil ? 45 : 60}"/></feDiffuseLighting>
      <feComposite in="warp" in2="light" operator="arithmetic" k1="${foil ? 1.35 : 1.15}" k2="0" k3="0" k4="0" result="lit"/>
      <feComposite in="lit" in2="warp" operator="in"/>
    </filter>`;
  return `<svg ${NS} viewBox="0 0 120 74" aria-hidden="true"><defs>${pf}${crumple}<clipPath id="${id}c"><polygon points="${poly}"/></clipPath>
      <linearGradient id="${id}f" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${d.c2}"/><stop offset=".5" stop-color="${d.c1}"/><stop offset="1" stop-color="${d.c3}"/></linearGradient></defs>
    <g filter="url(#${id}k)">
    <polygon points="${poly}" fill="${foil ? `url(#${id}f)` : base}" opacity="${clear ? .7 : 1}"/>
    <g clip-path="url(#${id}c)">
      ${pf && !foil ? `<rect width="120" height="74" fill="url(#${id})"/>` : ""}
      ${clear ? "" : `<rect x="0" y="26" width="120" height="22" fill="${d.c2}" opacity="${d.shape === "bar" ? 1 : .0}"/>`}
      <path d="M0 20 L120 26 M0 52 L120 46 M38 0 L44 74 M84 0 L78 74" stroke="#fff" stroke-width="1.2" opacity=".35"/>
      <path d="M0 21 L120 27 M0 53 L120 47 M39 0 L45 74 M85 0 L79 74" stroke="#000" stroke-width=".8" opacity=".14"/>
      ${clear ? "" : logo(60, 42, d.name, d.name.length > 10 ? 11 : 13, d.shape === "bar" ? (d.c1 === "#F2E6CF" ? "#FFFFFF" : d.c1) : d.c3, "rgba(0,0,0,.25)", -3)}
    </g></g></svg>`;
}

// fortunes for when the internet can't be reached
export const FORTUNES = [
  "Something you lost will turn up in a coat pocket.",
  "A small yes today opens a bigger door next month.",
  "Someone is about to remember you fondly.",
  "Take the long way home. It has something to show you.",
  "Your next good idea arrives while you're doing the dishes.",
  "The song stuck in your head is trying to tell you something.",
  "A letter, a message, or a knock: news is on its way.",
  "Today, the second try is the lucky one.",
  "Say the kind thing out loud. It lands better than you think.",
  "You will laugh so hard you forget why.",
  "An old friend is thinking of calling. Beat them to it.",
  "The weather will match your mood. Choose a good one.",
  "Write it down now. You'll want to read it again in a year.",
  "A stranger's small kindness will stay with you all week.",
  "What feels like a detour is the actual route.",
  "Good news comes in twos. Watch for the second one.",
  "You already know the answer. Trust the first thing you thought.",
  "Something sweet is waiting at the end of today.",
  "Look up. There's a sky worth a photo.",
  "Your patience is about to pay off, quietly.",
  "The person next to you has a story worth asking about.",
  "Rest is part of the plan, not a break from it.",
  "A new word you learn this week will come in handy.",
  "Keep the receipt. Not for a refund, for the memory.",
  "Today's mistake is next year's favourite story.",
  "You'll find the right words exactly when you need them.",
  "An ordinary afternoon is about to become a good one.",
  "Something you planted a while ago is starting to grow.",
  "Lucky colour: whatever you're wearing right now.",
  "Be brave about one small thing today.",
];
