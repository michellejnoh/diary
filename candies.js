// The sweets you've unwrapped. Drawn with CSS only (a turning texture under fixed light and shade).
// Off: they roll along the top of the bottom bar. Free candy on: they roam the whole screen, pulled by the phone's tilt.
// Either way you can pick one up, drag it and throw it.

// what the sweet inside each kind of wrapper looks like, and how it moves
export function look(d) {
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
  }[pat] || base;
  switch (shape) {
    case "twist": return { kind: "ball", w: 26, h: 26, tex: pattern, glass: true, sheen, shade };
    case "pop": return { kind: "ball", w: 30, h: 30, tex: `repeating-conic-gradient(from 0deg, ${c1} 0 40deg, ${c2} 40deg 60deg)`, glass: true, sheen, shade };
    case "mint": return { kind: "wheel", w: 26, h: 26, tex: pattern, glass: true, sheen, shade: rim + ", " + shade };
    case "coin": return { kind: "wheel", w: 26, h: 26, tex: "radial-gradient(circle, #6E3F22 0 46%, #5A3119 47% 52%, #6E3F22 53% 70%, #4E2914 71%)", star: true, sheen: sheen.replace(".85", ".35"), shade };
    case "bar": return { kind: "block", w: 30, h: 22, r: 4, tex: `linear-gradient(90deg, transparent 48%, rgba(0,0,0,.25) 48% 52%, transparent 52%), linear-gradient(transparent 46%, rgba(0,0,0,.25) 46% 54%, transparent 54%), linear-gradient(160deg, #7A4325, #4A2412)`, sheen: "linear-gradient(160deg, rgba(255,255,255,.28), transparent 40%)", shade: "linear-gradient(160deg, transparent 55%, rgba(0,0,0,.3))" };
    case "gum": return { kind: "stick", w: 34, h: 12, r: 2, tex: `radial-gradient(rgba(255,255,255,.5) .6px, transparent 1px) 0 0 / 4px 4px, ${c1}`, sheen: "linear-gradient(rgba(255,255,255,.35), transparent 55%)", shade: "linear-gradient(transparent 60%, rgba(0,0,0,.25))" };
    case "taffy": return { kind: "soft", w: 26, h: 18, r: 7, tex: `repeating-linear-gradient(90deg, ${c1} 0 6px, ${c2} 6px 8px)`, sheen: "radial-gradient(ellipse at 35% 25%, rgba(255,255,255,.55), transparent 55%)", shade: "radial-gradient(ellipse at 60% 80%, transparent 40%, rgba(0,0,0,.28))" };
    default: return { kind: "block", w: 20, h: 20, r: 4, tex: `linear-gradient(150deg, ${c1}, ${c1} 60%, rgba(0,0,0,.25))`, sheen: "linear-gradient(150deg, rgba(255,255,255,.45), transparent 35%)", shade: "linear-gradient(150deg, transparent 60%, rgba(0,0,0,.3))" };
  }
}
// how each kind moves. ball: rolls far, bounces a little. wheel (peppermints, coins): rolls on its edge, spins fast.
// block (chocolate, caramel): tumbles, then lies flat. stick (gum): slides and flips. soft (taffy): squashes, hardly bounces.
const FEEL = {
  ball:  { bounce: .5,  roll: .5,  spin: 1,   settle: 0 },
  wheel: { bounce: .3,  roll: .75, spin: 1.4, settle: 0 },
  block: { bounce: .25, roll: .05, spin: .6,  settle: Math.PI / 2 },
  stick: { bounce: .2,  roll: .12, spin: .8,  settle: Math.PI },
  soft:  { bounce: .08, roll: .03, spin: .3,  settle: Math.PI },
};
const STAR = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5.5l1.9 4.1 4.5.4-3.4 3 1 4.4L12 15.1 8 17.4l1-4.4-3.4-3 4.5-.4z" fill="#8A5530" stroke="#4E2914" stroke-width=".6"/></svg>`;

// one sweet as an element (also used in the jar)
export function candyEl(d) {
  const L = look(d), el = document.createElement("div");
  el.className = `candy c-${L.kind}${L.glass ? " glass" : ""}`;
  el.style.width = L.w + "px"; el.style.height = L.h + "px";
  if (L.r) el.style.setProperty("--cr", L.r + "px");
  const tex = `<span class="c-tex" style="background:${L.tex}">${L.star ? STAR : ""}</span>`, lit = `<span class="c-shade" style="background:${L.shade}"></span><span class="c-sheen" style="background:${L.sheen}"></span>`;
  const round = L.kind === "ball" || L.kind === "wheel";
  // a round sweet turns under light that stays put; a flat one turns, light and all
  el.innerHTML = round ? `<span class="c-shadow"></span><span class="c-body">${tex}</span>${lit}` : `<span class="c-shadow"></span><span class="c-body">${tex}${lit}</span>`;
  return { el, L, round };
}

export function createShelf(sweets, opts = {}) {
  const layer = document.createElement("div");
  layer.className = "candyshelf";
  layer.setAttribute("aria-hidden", "true");
  document.body.append(layer);
  const bodies = [];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let raf = 0, last = 0, shownKey = "", free = false, grav = { x: 0, y: 1 }, held = null, lastShake = 0, easeUntil = 0, faceDown = false, prevA = null;

  // the room they move in: above the bottom bar (no ceiling), or the whole screen between the bars
  const box = () => ({ l: 0, r: innerWidth, t: free ? (opts.topH?.() || 0) : -1e5, b: innerHeight - (opts.botH?.() || 70) - 2 });
  function make(i, k) {
    const { el, L, round } = candyEl(sweets[i % sweets.length]);
    layer.append(el);
    const b = { el, body: el.querySelector(".c-body"), shadow: el.querySelector(".c-shadow"), kind: L.kind, feel: FEEL[L.kind], round,
      w: L.w, h: L.h, r: Math.max(L.w, L.h) / 2 * (round ? 1 : .72), x: 0, y: 0, vx: 0, vy: 0, ang: 0, va: 0, squash: 0, k };
    el.addEventListener("pointerdown", e => grab(e, b));
    return b;
  }
  // pick one up, drag it, throw it; a tap just flicks it
  function grab(e, b) {
    e.preventDefault(); e.stopPropagation();
    try { b.el.setPointerCapture(e.pointerId); } catch {}
    held = { b, id: e.pointerId, dx: e.clientX - b.x, dy: e.clientY - b.y, hist: [[e.clientX, e.clientY, performance.now()]] };
    b.el.classList.add("held");
    const move = ev => {
      if (ev.pointerId !== held?.id) return;
      b.x = ev.clientX - held.dx; b.y = ev.clientY - held.dy; b.vx = b.vy = 0;
      held.hist.push([ev.clientX, ev.clientY, performance.now()]); if (held.hist.length > 6) held.hist.shift();
      place(b);
    };
    const up = ev => {
      if (ev.pointerId !== held?.id) return;
      const h = held.hist, a = h[0], z = h[h.length - 1], dt = Math.max(16, z[2] - a[2]) / 1000;
      b.vx = Math.max(-2200, Math.min(2200, (z[0] - a[0]) / dt)); b.vy = Math.max(-2200, Math.min(2200, (z[1] - a[1]) / dt));
      if (Math.hypot(z[0] - a[0], z[1] - a[1]) < 4) { b.vy = -380 - Math.random() * 200; b.vx += (Math.random() - .5) * 300; }
      b.va = b.vx / b.r * .4;
      b.el.classList.remove("held"); held = null;
      // let go over the open pocket in the bar: it drops in and is gone
      const hole = opts.hole?.();
      if (hole && b.x > hole.left - 6 && b.x < hole.right + 6 && b.y > hole.top - 10 && b.y < hole.bottom + 8) {
        b.el.classList.add("swallow"); b.el.style.setProperty("--hx", (hole.left + hole.width / 2 - b.x) + "px"); b.el.style.setProperty("--hy", (hole.top + hole.height / 2 - b.y) + "px");
        bodies.splice(bodies.indexOf(b), 1);
        setTimeout(() => b.el.remove(), 380);
        opts.onPocket?.(b.k);
      }
      b.el.removeEventListener("pointermove", move); b.el.removeEventListener("pointerup", up); b.el.removeEventListener("pointercancel", up);
      wake();
    };
    b.el.addEventListener("pointermove", move); b.el.addEventListener("pointerup", up); b.el.addEventListener("pointercancel", up);
    wake();
  }
  function place(b) {
    const sq = b.kind === "soft" ? b.squash : b.squash * .3;
    b.el.style.transform = `translate(${(b.x - b.w / 2).toFixed(1)}px, ${(b.y - b.h / 2).toFixed(1)}px)`;
    b.body.style.transform = `rotate(${b.ang.toFixed(3)}rad) scale(${(1 + sq).toFixed(3)}, ${(1 - sq).toFixed(3)})`;
    b.shadow.style.opacity = free ? ".5" : Math.max(0, 1 - (box().b - b.y - b.r) / 60).toFixed(2);
  }
  function step(t) {
    const dt = Math.min(.033, (t - last) / 1000 || .016); last = t;
    const bx = box(), easing = t < easeUntil, G = easing ? 420 : 1500; // after Free candy goes off they float gently down
    let moving = !!held;
    const downY = Math.abs(grav.y) >= Math.abs(grav.x);
    for (const b of bodies) {
      if (held?.b === b) continue;
      const f = b.feel;
      b.vx += grav.x * G * dt; b.vy += grav.y * G * dt;
      if (free) { b.vx *= Math.pow(.6, dt); b.vy *= Math.pow(.6, dt); }
      else if (easing) { b.vx *= Math.pow(.12, dt); b.vy *= Math.pow(.2, dt); }
      b.x += b.vx * dt; b.y += b.vy * dt;
      let touching = false;
      const hit = v => { b[v] = -b[v] * f.bounce; if (Math.abs(b[v]) < 40) b[v] = 0; if (b.kind === "soft" || b.kind === "block") b.squash = Math.min(.25, b.squash + .12); };
      if (b.y + b.r > bx.b) { b.y = bx.b - b.r; if (b.vy > 0) hit("vy"); if (grav.y > .2) touching = true; }
      if (b.y - b.r < bx.t) { b.y = bx.t + b.r; if (b.vy < 0) hit("vy"); if (grav.y < -.2) touching = true; }
      if (b.x - b.r < bx.l) { b.x = bx.l + b.r; if (b.vx < 0) hit("vx"); if (grav.x < -.2) touching = true; }
      if (b.x + b.r > bx.r) { b.x = bx.r - b.r; if (b.vx > 0) hit("vx"); if (grav.x > .2) touching = true; }
      if (touching) {
        // along the floor: round ones roll, turning with the distance; flat ones slide to a stop and settle on a side
        const along = downY ? "vx" : "vy";
        b[along] *= Math.pow(f.roll, dt * 2.2);
        if (b.round) b.va = b[along] / b.r * f.spin * (downY ? Math.sign(grav.y) : -Math.sign(grav.x));
        else {
          b.va *= Math.pow(.02, dt);
          const target = Math.round(b.ang / f.settle) * f.settle;
          b.ang += (target - b.ang) * Math.min(1, dt * 10);
        }
      } else if (!b.round) b.va += ((downY ? b.vx : b.vy) * .004 - b.va * .4) * dt * 3; // tumbling in the air
      b.ang += b.va * dt;
      b.squash *= Math.pow(.002, dt);
    }
    for (let i = 0; i < bodies.length; i++) for (let j = i + 1; j < bodies.length; j++) {
      const a = bodies[i], c = bodies[j];
      const dx = c.x - a.x, dy = c.y - a.y, dist = Math.hypot(dx, dy) || .01, min = a.r + c.r;
      if (dist < min) {
        const nx = dx / dist, ny = dy / dist, push = (min - dist) / 2, ah = held?.b === a, ch = held?.b === c;
        if (!ah) { a.x -= nx * push * (ch ? 2 : 1); a.y -= ny * push * (ch ? 2 : 1); }
        if (!ch) { c.x += nx * push * (ah ? 2 : 1); c.y += ny * push * (ah ? 2 : 1); }
        const rel = (c.vx - a.vx) * nx + (c.vy - a.vy) * ny;
        if (rel < 0) { const k = -rel * .6; if (!ah) { a.vx -= k * nx; a.vy -= k * ny; } if (!ch) { c.vx += k * nx; c.vy += k * ny; } }
      }
    }
    for (const b of bodies) {
      if (Math.abs(b.vx) > 4 || Math.abs(b.vy) > 4 || b.squash > .01) moving = true; else { b.vx = b.vy = 0; }
      place(b);
    }
    raf = moving || free ? requestAnimationFrame(step) : 0; // with Free candy on, keep following the tilt
  }
  function wake() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); } }
  // turned upside down with Free candy on, a good shake tips a sweet back out of the pocket
  const onShake = e => {
    if (!free || layer.hidden || (grav.y > -.45 && !faceDown)) return; // held upside down, or screen to the floor
    // how hard it's being shaken: from plain acceleration if the phone gives it, otherwise from how fast the pull changes
    const a = e.acceleration, g = e.accelerationIncludingGravity;
    let m = 0;
    if (a && a.x != null) m = Math.hypot(a.x || 0, a.y || 0, a.z || 0);
    else if (g && g.x != null) { if (prevA) m = Math.hypot(g.x - prevA.x, g.y - prevA.y, g.z - prevA.z) * 1.4; prevA = { x: g.x, y: g.y, z: g.z }; }
    const now = performance.now();
    if (m < 7 || now - lastShake < 220) return;
    lastShake = now;
    const out = opts.takeFromPocket?.(); if (!out) return;
    const hole = opts.holeRect?.(); if (!hole) return;
    const b = make(out.i, out.k);
    b.x = hole.left + hole.width / 2; b.y = hole.top + hole.height / 2;
    b.vx = grav.x * 500 + (Math.random() - .5) * 260; b.vy = faceDown ? -260 - Math.random() * 200 : grav.y * 600 - 100; b.va = (Math.random() - .5) * 20;
    b.el.classList.add("popout");
    bodies.push(b); place(b); wake();
  };
  addEventListener("devicemotion", onShake);
  // the phone's tilt becomes the pull
  const onTilt = e => {
    if (!free || e.beta == null) return;
    const so = ((screen.orientation?.angle ?? window.orientation ?? 0) + 360) % 360;
    let gx = Math.sin((e.gamma || 0) * Math.PI / 180), gy = Math.sin((e.beta || 0) * Math.PI / 180);
    if (so === 90) [gx, gy] = [gy, -gx]; else if (so === 270) [gx, gy] = [-gy, gx]; else if (so === 180) [gx, gy] = [-gx, -gy];
    grav = { x: gx, y: gy };
    faceDown = Math.abs(e.beta || 0) > 125;
  };
  addEventListener("deviceorientation", onTilt);

  return {
    show(list) {
      layer.hidden = false;
      const key = list.map(x => x.k).join(",");
      if (key === shownKey) return;
      shownKey = key;
      bodies.splice(0).forEach(b => b.el.remove());
      const bx = box();
      list.forEach(({ i, k }, n) => { const b = make(i, k); b.x = 30 + ((n * 47 + 13) % Math.max(60, innerWidth - 60)); b.y = bx.b - b.r; b.ang = n * 1.3; bodies.push(b); place(b); });
      wake();
    },
    // a new one, dropped in from where it was opened
    drop(i, k, fromX, fromY, key) {
      layer.hidden = false;
      const b = make(i, k); b.x = fromX; b.y = fromY; b.vx = -60 + Math.random() * 40; b.vy = -120;
      bodies.push(b); place(b); shownKey = key || "";
      if (bodies.length > 12) bodies.shift().el.remove();
      wake();
    },
    setFree(on) {
      const was = free; free = !!on; layer.classList.toggle("free", free);
      if (!free) { grav = { x: 0, y: 1 }; if (was) { easeUntil = performance.now() + 1600; bodies.forEach(b => { b.vy = Math.min(b.vy, 0) - 40; b.va = (Math.random() - .5) * 2; }); } }
      wake();
    },
    hide() { layer.hidden = true; },
    destroy() { cancelAnimationFrame(raf); removeEventListener("deviceorientation", onTilt); removeEventListener("devicemotion", onShake); layer.remove(); },
  };
}
