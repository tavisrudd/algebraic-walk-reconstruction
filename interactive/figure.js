'use strict';
function createGuide($, element, jump, root) {
  const model = $('model'), controls = $('choices'), caption = $('caption');
  const blue = 'var(--blue)', red = 'var(--rust)', ink = 'var(--ink)',
        soft = 'var(--muted)', rule = 'var(--rule)';
  const { sin, cos, exp, log, abs, min, max, sqrt } = Math;

  const lessons = {
    t_collision: [
      'Why purely imaginary frequencies are the exact collision locus',
      'Sharpness of t ∉ iℝ',
      'exact evaluation',
      'In the plane, Walk A has no steps and anisotropic Gaussian covariance \\(\\lambda=(4,0)\\), giving \\(\\Phi_A(t)=e^{-t^2}I_0(t^2)\\). Walk B has one step \\(a=1\\) and isotropic covariance \\(\\mu=(2,2)\\), giving \\(\\Phi_B(t)=e^{-t^2}J_0(t)\\).',
      'At every nonzero real algebraic \\(t\\), \\(-t^4\\neq t^2\\) keeps the squared Bessel scales distinct, so Siegel--Shidlovskii forbids equality. At \\(t=i\\), \\(I_0(-1)=J_0(i)\\) and both collapse identically to \\(e I_0(1)\\approx 3.44152\\).',
      'thm:planar-mixtures'
    ],
    mixtures: [
      'SL₂ resists mixture linearization while 𝔾ₘ allows exact collisions',
      'Even vs. odd mixture dichotomy',
      'exact evaluation',
      'In \\(d=3\\), product-to-sum identities for \\(\\sin(a_j t)/(a_j t)\\) yield an exact positive-weight rational probability-mixture collision with denominator \\(62\\) at \\(t=1\\).',
      'Evaluating the exact same weights and step lengths in the plane (\\(d=2\\)) produces two strictly distinct values, because \\(\\mathrm{SL}_2\\) blocks multiplicative linearization. Mixing even dimensions (4D+8D vs 2D+6D) collides at \\(w=2\\sqrt{2}\\) via Bessel contiguity.',
      'thm:single-obs-all-d'
    ],
    peeling: [
      'Rayleigh–Hurwitz peeling isolates the smallest step length in all odd dimensions',
      'Odd-d minimal-exponent peeling',
      'exact evaluation',
      'For any odd dimension \\(d=2\\ell+3\\), Lindemann--Weierstrass lifts \\(\\Phi_a^{(d)}(t)=\\Phi_b^{(d)}(t)\\) to a Laurent identity in a \\(\\mathbb{Z}\\)-basis, and specializing \\(Y_r\\mapsto e^{-2\\tilde c_r\\tau}\\) sends every factor to \\(1-\\zeta_j^{-1}e^{-2a_j\\tau}\\).',
      'As \\(\\tau\\to+\\infty\\), the smallest step length \\(\\alpha_{\\min}\\) dominates the deviation from \\(1\\), forcing cancellation of all step lengths without zero-counting. Slide \\(\\tau\\) to watch the leading exponential isolate \\(\\alpha_{\\min}\\).',
      'thm:complexity-dichotomy'
    ],
    separation: [
      'Exact algebraic uniqueness coexists with exponentially shrinking finite-precision gaps',
      'Finite-precision separation on the slice Σuⱼ = D',
      'exact evaluation',
      'For the two-length library \\(\\{1,2\\}\\) at \\(t=1\\), every multiplicity vector \\((u_1,u_2)\\) with \\(u_1+u_2=D\\) gives a distinct transcendental value \\(J_0(1)^{u_1}J_0(2)^{u_2}\\in[-1,1]\\).',
      'Yet all \\(D+1\\) values pack into \\([-c^D, c^D]\\) with \\(c=\\max(|J_0(1)|,|J_0(2)|)\\approx 0.7652\\), so the minimum gap shrinks exponentially as \\(D\\) grows. Slide \\(D\\) to watch the exact gap shrink beneath the Dirichlet bound.',
      'prop:collisions'
    ]
  };

  let scene, state, identify;

  function Jtilde(nu, x) {
    const x24 = (x * x) / 4;
    let sum = 0, term = 1;
    for (let m = 1; m < 80; m++) {
      sum += term;
      term = -term * x24 / (m * (nu + m));
      if (abs(term) < 1e-16) break;
    }
    return sum;
  }

  function I0(x) {
    const x24 = (x * x) / 4;
    let sum = 0, term = 1;
    for (let m = 1; m < 80; m++) {
      sum += term;
      term = term * x24 / (m * m);
      if (abs(term) < 1e-16) break;
    }
    return sum;
  }

  function J0(x) { return Jtilde(0, x); }

  function sinc(x) { return abs(x) < 1e-12 ? 1 : sin(x) / x; }

  const W = 420;
  function ln(x1, y1, x2, y2, stroke, w = 1.4, dash = '') {
    return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${stroke}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  }
  function poly(pts, stroke, w = 1.8, dash = '') {
    const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join('');
    return `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  }
  function dot(x, y, r, fill, stroke = fill) {
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="1.2"/>`;
  }
  function txt(x, y, s, fill = ink, anchor = 'middle', sym = '', scope = '') {
    const a = sym ? ` data-symbol="${sym}"${scope ? ` data-scope="${scope}"` : ''}` : '';
    return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" fill="${fill}" text-anchor="${anchor}"${a}>${s}</text>`;
  }
  function picture(H, inner, label) {
    model.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">${inner}</svg>`;
    mark();
  }
  function summaryTable(cap, rows) {
    const t = document.createElement('table');
    t.className = 'awr-sums';
    t.innerHTML = `<caption>${cap}</caption>` + rows.map(([a, b, c, cls]) =>
      `<tr${cls ? ` class="${cls}"` : ''}><th>${a}</th><td>${b}</td><td>${c}</td></tr>`
    ).join('');
    model.append(t);
  }
  function mark() {
    if (!identify) return;
    for (const el of model.querySelectorAll('[data-symbol]')) {
      identify(el, el.dataset.symbol, el.dataset.scope || undefined);
    }
  }

  function slider(label, lo, hi, step, fmt, fn) {
    const wrap = document.createElement('label');
    wrap.className = 'track';
    const sp = document.createElement('span'); sp.textContent = label;
    const inp = document.createElement('input');
    inp.type = 'range'; inp.min = lo; inp.max = hi; inp.step = step; inp.value = state;
    const out = document.createElement('output'); out.textContent = fmt(state);
    inp.addEventListener('input', () => {
      state = parseFloat(inp.value);
      out.textContent = fmt(state);
      fn(state);
    });
    wrap.append(sp, inp, out);
    controls.append(wrap);
    fn(state);
  }

  function choose(labels, fn) {
    const btns = labels.map((lb, idx) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = lb;
      b.setAttribute('aria-pressed', String(idx === state));
      b.addEventListener('click', () => {
        state = idx;
        btns.forEach((o, j) => o.setAttribute('aria-pressed', String(j === idx)));
        fn(idx);
      });
      return b;
    });
    controls.append(...btns);
    fn(state);
  }

  // Scene 1: t = i collision vs real t separation
  function renderTCollision(tVal) {
    const H = 200, px0 = 46, px1 = 394, py0 = 20, py1 = 166;
    const X = t => px0 + ((t - 0.2) / 3.8) * (px1 - px0);
    const Y = v => py1 - ((v + 0.25) / 1.35) * (py1 - py0);
    let g = ln(px0, Y(0), px1, Y(0), rule, 1);
    g += ln(px0, py0, px0, py1, rule, 1);
    const ptsA = [], ptsB = [];
    for (let i = 0; i <= 120; i++) {
      const t = 0.2 + (3.8 * i) / 120;
      ptsA.push([X(t), Y(exp(-t * t) * I0(t * t))]);
      ptsB.push([X(t), Y(exp(-t * t) * J0(t))]);
    }
    g += poly(ptsA, red, 2);
    g += poly(ptsB, blue, 2, '5,3');
    const pA = exp(-tVal * tVal) * I0(tVal * tVal);
    const pB = exp(-tVal * tVal) * J0(tVal);
    g += ln(X(tVal), py0, X(tVal), py1, soft, 1, '2,3');
    g += dot(X(tVal), Y(pA), 3.6, red);
    g += dot(X(tVal), Y(pB), 3.6, blue);
    g += txt(px0 - 6, Y(1) + 4, '1', soft, 'end');
    g += txt(px0 - 6, Y(0) + 4, '0', soft, 'end');
    g += txt(X(1), py1 + 16, '1', soft);
    g += txt(X(2), py1 + 16, '2', soft);
    g += txt(X(3), py1 + 16, '3', soft);
    g += txt(X(4), py1 + 16, 't', ink, 'middle', 't', 'sec:intro');
    g += txt(X(2.85), Y(0.38), 'Φ_A(t) = e^(−t²)I₀(t²)', red, 'start', 'I_0', 'sec:intro');
    g += txt(X(2.85), Y(0.20), 'Φ_B(t) = e^(−t²)J₀(t)', blue, 'start', 'J_0', 'sec:intro');
    picture(H, g, `Comparison of Phi_A(t) and Phi_B(t) at real frequency t = ${tVal.toFixed(2)}`);
    const valI = exp(1) * I0(1);
    summaryTable(`Evaluation at real t = ${tVal.toFixed(2)} vs. imaginary t = i`, [
      ['Walk A: a=∅, λ=(4,0)', 'Φ_A(t)', pA.toFixed(6)],
      ['Walk B: b={1}, μ=(2,2)', 'Φ_B(t)', pB.toFixed(6)],
      ['Separation at real t', '|Φ_A(t) − Φ_B(t)|', abs(pA - pB).toFixed(6), 'accent'],
      ['Exact collision at t = i', 'Φ_A(i) = Φ_B(i) = e I₀(1)', valI.toFixed(6)]
    ]);
    caption.innerHTML = 'Solid rust: anisotropic noise <i>λ</i>=(4,0), no steps. Dashed blue: one step <i>a</i>=1, isotropic noise <i>μ</i>=(2,2). Separated at every real algebraic <i>t</i>, colliding identically at <i>t</i> = <i>i</i>.';
  }

  // Scene 2: Even vs odd mixture dichotomy + cross-dimension
  function renderMixtures(idx) {
    const H = 195, px0 = 56, px1 = 384, py0 = 24, py1 = 158;
    const lhsTerms = [[48/62, [1,2,3]], [12/62, [6]], [2/62, [8]]];
    const rhsTerms = [[48/62, [2,4,6]], [3/62, [12]], [7/62, [4]], [4/62, [2]]];
    const evalMix = (terms, fn) => terms.reduce((acc, [w, L]) => acc + w * L.reduce((p, a) => p * fn(a), 1), 0);
    let rows, labelA, labelB, valA, valB, titleNote;
    if (idx === 0) {
      valA = evalMix(lhsTerms, a => sinc(a));
      valB = evalMix(rhsTerms, a => sinc(a));
      labelA = 'LHS (d = 3, t = 1)'; labelB = 'RHS (d = 3, t = 1)';
      titleNote = 'Exact 62-denominator rational probability-mixture collision in d = 3 (abelian 𝔾ₘ linearization).';
    } else if (idx === 1) {
      valA = evalMix(lhsTerms, a => J0(a));
      valB = evalMix(rhsTerms, a => J0(a));
      labelA = 'LHS (d = 2, t = 1)'; labelB = 'RHS (d = 2, t = 1)';
      titleNote = 'Same weights and step lengths in d = 2: strictly separated because SL₂ forbids linearization.';
    } else {
      const w = 2 * sqrt(2);
      valA = (4 * Jtilde(1, w) + Jtilde(3, w)) / 5;
      valB = (Jtilde(0, w) + 4 * Jtilde(2, w)) / 5;
      labelA = '4/5 J̃₁ + 1/5 J̃₃ (4D+8D)'; labelB = '1/5 J̃₀ + 4/5 J̃₂ (2D+6D)';
      titleNote = 'Cross-dimension even mixture collision at w = 2√2 via the Bessel contiguity recurrence.';
    }
    const lo = min(valA, valB, 0) - 0.08, hi = max(valA, valB, 0.1) + 0.08;
    const X = v => px0 + ((v - lo) / (hi - lo)) * (px1 - px0);
    let g = ln(px0, 92, px1, 92, rule, 1.2);
    g += ln(X(0), 66, X(0), 118, soft, 1, '2,2');
    g += txt(X(0), 132, '0', soft);
    g += ln(X(valA), 62, X(valA), 92, red, 2);
    g += dot(X(valA), 62, 4.5, red);
    g += txt(X(valA), 48, labelA, red);
    g += ln(X(valB), 92, X(valB), 122, blue, 2);
    g += dot(X(valB), 122, 4.5, blue);
    g += txt(X(valB), 146, labelB, blue);
    picture(H, g, titleNote);
    summaryTable('Exact mixture comparison', [
      [labelA, 'value', valA.toFixed(9)],
      [labelB, 'value', valB.toFixed(9)],
      ['Difference', '|LHS − RHS|', abs(valA - valB).toExponential(2), 'accent']
    ]);
    caption.textContent = titleNote;
  }

  // Scene 3: Odd-d minimal-exponent peeling
  function renderPeeling(tau) {
    const H = 195, px0 = 50, px1 = 392, py0 = 20, py1 = 162;
    // Compare walk a={1, 3} vs walk b={2, 2}: alpha_min = 1 (in a)
    const fA = t => abs((1 - exp(-2 * t)) * (1 - exp(-6 * t)) - 1);
    const fB = t => abs((1 - exp(-4 * t)) * (1 - exp(-4 * t)) - 1);
    const X = t => px0 + (t / 2.5) * (px1 - px0);
    const Y = v => py1 - (min(max(v, 0), 1.3) / 1.3) * (py1 - py0);
    let g = ln(px0, py1, px1, py1, rule, 1);
    g += ln(px0, py0, px0, py1, rule, 1);
    const ptsA = [], ptsB = [];
    for (let i = 1; i <= 100; i++) {
      const t = (2.5 * i) / 100;
      const scale = exp(2 * t);
      ptsA.push([X(t), Y(min(1.28, fA(t) * scale))]);
      ptsB.push([X(t), Y(min(1.28, fB(t) * scale))]);
    }
    g += ln(px0, Y(1), px1, Y(1), soft, 1, '3,3');
    g += poly(ptsA, red, 2);
    g += poly(ptsB, blue, 2, '5,3');
    const vA = fA(tau) * exp(2 * tau);
    const vB = fB(tau) * exp(2 * tau);
    g += ln(X(tau), py0, X(tau), py1, soft, 1, '2,3');
    g += dot(X(tau), Y(min(1.28, vA)), 3.6, red);
    g += dot(X(tau), Y(min(1.28, vB)), 3.6, blue);
    g += txt(px0 - 6, Y(1) + 4, '1', soft, 'end');
    g += txt(px0 - 6, py1 + 4, '0', soft, 'end');
    g += txt(X(2.5), py1 + 16, 'τ', ink, 'middle', 't', 'sec:odd');
    g += txt(X(1.6), Y(1.08), 'a={1,3} → 1 (α_min=1)', red);
    g += txt(X(1.6), Y(0.18), 'b={2,2} → 0', blue);
    picture(H, g, `Minimal-exponent peeling at tau = ${tau.toFixed(2)}`);
    summaryTable(`Rescaled deviation e^(2α_min τ) |Π(1 − e^(−2aⱼτ)) − 1| at τ = ${tau.toFixed(2)}`, [
      ['Walk a = {1, 3}', 'converges to m(1) = 1', vA.toFixed(6)],
      ['Walk b = {2, 2}', 'converges to 0', vB.toFixed(6)],
      ['Ratio', 'LHS / RHS', (vB > 1e-12 ? (vA / vB).toFixed(1) + '×' : '∞'), 'accent']
    ]);
    caption.innerHTML = 'Multiplying by <i>e</i><sup>2<i>α</i><sub>min</sub><i>τ</i></sup> isolates the smallest step length <i>α</i><sub>min</sub>=1 as <i>τ</i>→+∞, forcing a contradiction in every odd dimension <i>d</i>≥3.';
  }

  // Scene 4: Finite-precision separation on slice sum u_j = D
  function renderSeparation(D) {
    const H = 170, px0 = 36, px1 = 392;
    const j1 = J0(1), j2 = J0(2); // j1 > 0, j2 > 0
    const c = max(abs(j1), abs(j2));
    const vals = [];
    for (let u1 = 0; u1 <= D; u1++) {
      const u2 = D - u1;
      vals.push({ u1, u2, v: Math.pow(j1, u1) * Math.pow(j2, u2) });
    }
    vals.sort((a, b) => a.v - b.v);
    let minGap = Infinity, pair = [vals[0], vals[1]];
    for (let i = 0; i + 1 < vals.length; i++) {
      const gap = vals[i + 1].v - vals[i].v;
      if (gap < minGap) { minGap = gap; pair = [vals[i], vals[i + 1]]; }
    }
    const vmax = Math.pow(c, D);
    const X = v => px0 + (v / vmax) * (px1 - px0);
    let g = ln(px0, 92, px1, 92, rule, 1.4);
    for (const item of vals) {
      const isMin = item === pair[0] || item === pair[1];
      g += ln(X(item.v), isMin ? 56 : 74, X(item.v), 92, isMin ? red : blue, isMin ? 2.2 : 1.3);
      g += dot(X(item.v), isMin ? 56 : 74, isMin ? 3.5 : 2.3, isMin ? red : blue);
    }
    g += txt(px0, 114, '0', soft);
    g += txt(px1, 114, `c^${D} = ${vmax.toExponential(2)}`, soft, 'end');
    g += txt((px0 + px1) / 2, 34, `${D + 1} distinct values of J₀(1)^u₁ J₀(2)^u₂ on u₁+u₂ = ${D}`, ink);
    picture(H, g, `Distribution of ${D + 1} Bessel products on slice u1 + u2 = ${D}`);
    summaryTable(`Library {1, 2} at t = 1, slice u₁ + u₂ = ${D}`, [
      ['Closest pair', `(${pair[0].u1},${pair[0].u2}) vs (${pair[1].u1},${pair[1].u2})`, `${pair[0].v.toExponential(3)}`],
      ['Minimum gap', 'min |Φ_u − Φ_v|', minGap.toExponential(3), 'accent'],
      ['Slice envelope', 'c^D (c = J₀(1) ≈ 0.7652)', vmax.toExponential(3)]
    ]);
    caption.innerHTML = 'All <i>D</i>+1 values are algebraically distinct, yet they compress into [0, <i>c</i><sup><i>D</i></sup>], forcing the minimum gap to decay exponentially with <i>D</i>.';
  }

  function draw() {
    controls.replaceChildren();
    switch (scene) {
      case 't_collision': slider('Real frequency t', 0.2, 4.0, 0.05, v => v.toFixed(2), renderTCollision); break;
      case 'mixtures': choose(['d = 3 (collision)', 'd = 2 (separated)', '4D+8D vs 2D+6D'], renderMixtures); break;
      case 'peeling': slider('Peeling parameter τ', 0.2, 2.5, 0.05, v => v.toFixed(2), renderPeeling); break;
      case 'separation': slider('Multiplicity D', 2, 14, 1, v => String(v), renderSeparation); break;
    }
  }

  function show(key, claim, node, renderMath) {
    const step = profile.visuals[key];
    scene = step?.scene;
    if (!step) return;
    if (!scene) return showPlate($, element, step, node);
    state = { t_collision: 1.0, mixtures: 0, peeling: 1.2, separation: 6 }[scene];
    const [title, heading, kind, intro, lesson, next] = lessons[scene];
    $('number').textContent = node.number;
    $('page').href = pdf(node.page);
    $('page').textContent = 'Paper · p. ' + node.page + ' ↗';
    $('guideTitle').textContent = title;
    $('figtitle').textContent = heading;
    $('kind').textContent = kind;
    for (const a of root.querySelectorAll('.chapters a:not(#indexLink)')) {
      if (profile.visuals[a.hash.slice(1)]?.scene === scene) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    }
    $('plate').hidden = true;
    $('text').replaceChildren(element('h3', title), element('p', intro), element('p', lesson));
    if (next && profile.visuals[next]) {
      $('text').append(jump(next, lessons[profile.visuals[next].scene][1] + ' →'));
    }
    renderMath?.($('text'));
    draw();
  }

  return {
    show,
    identify(fn) { identify = fn; if (scene) mark(); },
    save: () => ({ scene, state }),
    restore(s) { if (scene && s?.scene === scene) { state = s.state; draw(); } }
  };
}
