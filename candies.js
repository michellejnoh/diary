// The sweets you've unwrapped, rolling along the bottom of the screen.
// Drawn with CSS only (a turning texture under fixed light and shade), so they cost almost nothing to show.

// what the sweet inside each kind of wrapper looks like
function look(d) {
  const { shape, c1, c2, pat } = d;
  const light = c1 === "#FFFFFF" || c1 === "#F2E6CF";
  const base = light ? c2 : c1, accent = light ? "#FFFFFF" : c2;
  const sheen = "radial-gradient(circle at 32% 28%, rgba(255,255,255,.85) 0 7%, rgba(255,255,255,.25) 16%, transparent 32%)";
  const shade = "radial-gradient(circle at 58% 64%, transparent 42%, rgba(20,10,0,.38) 78%, rgba(20,10,0,.55) 100%)";
  const rim = "radial-gradient(circle at 50% 50%, transparent 62%, rgba(255,255,255,.18) 70%, transparent 76%)";
  const pattern = {
    stripes: `repeating-linear-gradient(45deg, ${base} 0 5px, ${accent} 5px 8px)`,
    dots: `radial-gradient(${accent} 1.6px, transparent 2px) 0 0 / 8px 8px, ${base}`,
    zig: `repeating-linear-gradient(60deg, ${base} 0 4px, ${accent} 4px 6px, ${base} 6px 10px)`,
    check: `conic-gradient(${accent} 25%, ${base} 0 50%, ${accent} 0 75%, ${base} 0) 0 0 / 9px 9px`,
    stars: `radial-gradient(${accent} 1.2px, transparent 1.6px) 0 0 / 7px 7px, radial-gradient(${accent} 1px, transparent 1.4px) 3.5px 3.5px / 7px 7px, ${base}`,
    swirl: `repeating-conic-gradient(from 10deg, ${base} 0 30deg, ${accent} 30deg 45deg)`,
    wheel: `conic-gradient(${c1} 0 45deg, ${c2} 0 90deg, ${c1} 0 135deg, ${c2} 0 180deg, ${c1} 0 225deg, ${c2} 0 270deg, ${c1} 0 315deg, ${c2} 0)`,
    plain: base, foil: base, burst: base,
  }[pat] || base;
  switch (shape) {
    case "twist": // a round hard candy, see-through and glossy
      return { kind: "ball", w: 26, h: 26, tex: pattern, glass: true, sheen, shade };
    case "pop": // the lollipop's ball, off its stick
      return { kind: "ball", w: 30, h: 30, tex: `repeating-conic-gradient(from 0deg, ${c1} 0 40deg, ${c2} 40deg 60deg)`, glass: true, sheen, shade };
    case "mint": // a peppermint wheel
      return { kind: "ball", w: 26, h: 26, tex: pattern, glass: true, sheen, shade: rim + ", " + shade };
    case "coin": // the chocolate under the foil
      return { kind: "ball", w: 26, h: 26, tex: "radial-gradient(circle, #6E3F22 0 46%, #5A3119 47% 52%, #6E3F22 53% 70%, #4E2914 71%)", star: true, sheen: sheen.replace(".85", ".35"), shade };
    case "bar": // a chunk of chocolate
      return { kind: "block", w: 30, h: 22, r: 4, tex: `linear-gradient(90deg, transparent 48%, rgba(0,0,0,.25) 48% 52%, transparent 52%), linear-gradient(transparent 46%, rgba(0,0,0,.25) 46% 54%, transparent 54%), linear-gradient(160deg, #7A4325, #4A2412)`, sheen: "linear-gradient(160deg, rgba(255,255,255,.28), transparent 40%)", shade: "linear-gradient(160deg, transparent 55%, rgba(0,0,0,.3))" };
    case "gum": // a stick of gum, dusted with sugar
      return { kind: "block", w: 34, h: 12, r: 2, tex: `radial-gradient(rgba(255,255,255,.5) .6px, transparent 1px) 0 0 / 4px 4px, ${c1}`, sheen: "linear-gradient(rgba(255,255,255,.35), transparent 55%)", shade: "linear-gradient(transparent 60%, rgba(0,0,0,.25))" };
    case "taffy": // a soft pillow of taffy
      return { kind: "block", w: 26, h: 18, r: 7, tex: `repeating-linear-gradient(90deg, ${c1} 0 6px, ${c2} 6px 8px)`, sheen: "radial-gradient(ellipse at 35% 25%, rgba(255,255,255,.55), transparent 55%)", shade: "radial-gradient(ellipse at 60% 80%, transparent 40%, rgba(0,0,0,.28))" };
    default: // square: a caramel cube
      return { kind: "block", w: 20, h: 20, r: 4, tex: `linear-gradient(150deg, ${c1}, ${c1} 60%, rgba(0,0,0,.25))`, sheen: "linear-gradient(150deg, rgba(255,255,255,.45), transparent 35%)", shade: "linear-gradient(150deg, transparent 60%, rgba(0,0,0,.3))" };
  }
}

const STAR = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5.5l1.9 4.1 4.5.4-3.4 3 1 4.4L12 15.1 8 17.4l1-4.4-3.4-3 4.5-.4z" fill="#8A5530" stroke="#4E2914" stroke-width=".6"/></svg>`;

export function createShelf(sweets) {
  const layer = document.createElement("div");
  layer.className = "candyshelf";
  layer.setAttribute("aria-hidden", "true");
  document.body.append(layer);
  const bodies = [];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let raf = 0, last = 0, nudgeTimer = 0, shownKey = "";

  function make(i) {
    const d = sweets[i % sweets.length], L = look(d);
    const el = document.createElement("div");
    el.className = `candy c-${L.kind}${L.glass ? " glass" : ""}`;
    el.style.width = L.w + "px"; el.style.height = L.h + "px";
    if (L.r) el.style.setProperty("--cr", L.r + "px");
    // a round sweet turns under light that stays put; a block turns, light and all
    const tex = `<span class="c-tex" style="background:${L.tex}">${L.star ? STAR : ""}</span>`, lit = `<span class="c-shade" style="background:${L.shade}"></span><span class="c-sheen" style="background:${L.sheen}"></span>`;
    el.innerHTML = L.kind === "ball" ? `<span class="c-shadow"></span><span class="c-body">${tex}</span>${lit}` : `<span class="c-shadow"></span><span class="c-body">${tex}${lit}</span>`;
    layer.append(el);
    const b = { el, body: el.querySelector(".c-body"), tex: el.querySelector(".c-tex"), w: L.w, h: L.h, r: Math.max(L.w, L.h) / 2 * (L.kind === "ball" ? 1 : .78), ball: L.kind === "ball", x: 0, y: 0, vx: 0, vy: 0, ang: 0 };
    el.addEventListener("pointerdown", e => { e.preventDefault(); b.vx += (Math.random() < .5 ? -1 : 1) * (140 + Math.random() * 120); b.vy = 160 + Math.random() * 140; wake(); });
    return b;
  }
  function place(b) {
    b.el.style.transform = `translate(${(b.x - b.w / 2).toFixed(1)}px, ${(-b.y).toFixed(1)}px)`;
    b.body.style.transform = `rotate(${b.ball ? b.ang : b.ang * .5}rad)`;
    b.el.querySelector(".c-shadow").style.opacity = Math.max(0, 1 - b.y / 60).toFixed(2);
  }
  function step(t) {
    const dt = Math.min(.033, (t - last) / 1000 || .016); last = t;
    const W = layer.clientWidth || innerWidth;
    let moving = false;
    for (const b of bodies) {
      b.vy -= 1400 * dt;
      b.x += b.vx * dt; b.y += b.vy * dt;
      if (b.y <= 0) { b.y = 0; b.vy = Math.abs(b.vy) > 60 ? -b.vy * .32 : 0; b.vx *= Math.pow(b.ball ? .55 : .2, dt); } // rolls on, blocks stop sooner
      if (b.x < b.w / 2 + 6) { b.x = b.w / 2 + 6; b.vx = Math.abs(b.vx) * .5; }
      if (b.x > W - b.w / 2 - 6) { b.x = W - b.w / 2 - 6; b.vx = -Math.abs(b.vx) * .5; }
      if (b.y === 0) b.ang += b.vx * dt / (b.h / 2); else b.ang += b.vx * dt / b.r * .6;
    }
    // bump into each other
    for (let i = 0; i < bodies.length; i++) for (let j = i + 1; j < bodies.length; j++) {
      const a = bodies[i], c = bodies[j];
      const dx = c.x - a.x, dy = (c.y + c.h / 2) - (a.y + a.h / 2), dist = Math.hypot(dx, dy) || .01, min = a.r + c.r;
      if (dist < min) {
        const nx = dx / dist, ny = dy / dist, push = (min - dist) / 2;
        a.x -= nx * push; c.x += nx * push;
        if (ny > .3) { c.y += ny * push * 2; } else if (ny < -.3) { a.y -= ny * push * 2; }
        const rel = (c.vx - a.vx) * nx + (c.vy - a.vy) * ny;
        if (rel < 0) { const k = -rel * .7; a.vx -= k * nx; a.vy -= k * ny; c.vx += k * nx; c.vy += k * ny; }
      }
    }
    for (const b of bodies) { if (Math.abs(b.vx) > 3 || b.y > .5) moving = true; else b.vx = 0; place(b); }
    raf = moving ? requestAnimationFrame(step) : 0;
  }
  function wake() { if (reduce) { bodies.forEach(place); return; } if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); } }
  // now and then one of them gets a little push, as if the table were bumped
  function nudgeLater() {
    clearTimeout(nudgeTimer);
    if (reduce) return;
    nudgeTimer = setTimeout(() => {
      if (bodies.length && !document.hidden && layer.isConnected && !layer.hidden) {
        const b = bodies[Math.floor(Math.random() * bodies.length)];
        b.vx += (Math.random() < .5 ? -1 : 1) * (60 + Math.random() * 90); wake();
      }
      nudgeLater();
    }, 6000 + Math.random() * 9000);
  }

  return {
    // show these sweets (indexes), keeping the ones already rolling where they are
    show(list) {
      layer.hidden = false;
      const key = list.join(",");
      if (key === shownKey) return;
      shownKey = key;
      bodies.splice(0).forEach(b => b.el.remove());
      const W = layer.clientWidth || innerWidth;
      list.forEach((i, n) => { const b = make(i); b.x = 30 + ((n * 47 + 13) % Math.max(60, W - 60)); b.ang = n * 1.3; bodies.push(b); place(b); });
      wake(); nudgeLater();
    },
    // a new one, dropped in from where it was opened
    drop(i, fromX, fromHeight, key) {
      layer.hidden = false;
      const b = make(i); b.x = fromX; b.y = Math.max(40, fromHeight); b.vx = -60 + Math.random() * 40; b.vy = 80;
      bodies.push(b); place(b); shownKey = key || "";
      if (bodies.length > 12) bodies.shift().el.remove();
      wake(); nudgeLater();
    },
    hide() { layer.hidden = true; },
    destroy() { clearTimeout(nudgeTimer); cancelAnimationFrame(raf); layer.remove(); },
  };
}
