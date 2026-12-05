import { useState } from 'react'
import {
  Section, MentalModel, Def, Eq, Example, FadedExample, Trap, Gap, Columns, Cite,
  Diagram, Svg, Arrow, Label, M, T, tone,
} from '../components'

// Variable colors (one role each, the whole page):
//   a = u and r_u   b = v and r_v   c = n = r_u × r_v (normal)

export const meta = {
  title: 'Parametriske flater – sylinder, kule, trekant, omdreiningsflater og tangentplan',
  topic: 'kurver-og-flater',
  examWeight: {
    level: 'high',
    note: 'H2025 7 (parametrisering av sylinder langs y-aksen); V2026-mai 12a (parametriser topp, bunn og vegg); H2025 11a og V2026-feb 13a (r_u, r_v, N); F27 oppg. 5, 13, 20 og F28 oppg. 30',
  },
  // PageLayout renders examTasks as plain text, so math is written in Unicode here.
  examTasks: [
    'H2025 task 7: parametriser sylinderen x² + z² = 2², 0 ≤ y ≤ 5. Svar: (d) (2 cos u, v, 2 sin u). [Høst2025_IMAA3012_LF.pdf, s. 4]',
    'V2026-mai task 12a–b: parametrisering av topp, bunn og vegg, og utadrettede enhetsnormaler. [26Kont_IMAx3012_LF.pdf, s. 9–10]',
    'H2025 task 11a / V2026-feb task 13a: r_u, r_v, N og ‖N‖ for en parametrisk paraboloide (se side 01 og 16). [Høst2025_IMAA3012_LF.pdf, s. 8; 26KontFebruar_IMAx3012_LF.pdf, s. 16]',
    'V2026-feb task 7 (alternativ): kjegleflaten r(u,v) = (u cos v, u sin v, u) med N = (−u cos v, −u sin v, u). [26KontFebruar_IMAx3012_LF.pdf, s. 6–7]',
  ],
  buildsOn: ['01-vektorer-og-plan', '10-sylinderkoordinater', '11-kulekoordinater', '14-linjeintegral-skalarfelt'],
  usedIn: ['16-flateintegraler', '23-fluksintegraler-3d', '25-stokes-teorem'],
  sources: [
    '[IMAX3012.pdf, s. 13, 65–70, 107–108]',
    '[Forelesning9.pdf, lysbilde 3–15]',
    '[Forelesning27.pdf, Løsning 5, 13, 20]',
    '[Forelesning28.pdf, Løsning 30]',
    '[Høst2025_IMAA3012_LF.pdf, s. 4, 8]',
    '[26Kont_IMAx3012_LF.pdf, s. 9–10]',
    '[26KontFebruar_IMAx3012_LF.pdf, s. 6–7, 16]',
  ],
  questions: [
    { id: 'p1', kind: 'pretest',
      q: 'Hvor mange parametre trengs for å beskrive en flate i rommet, og hvorfor?',
      a: 'To, fordi en flate er et todimensjonalt objekt. En kurve trenger én. [Forelesning9.pdf, lysbilde 3]' },
    { id: 'p2', kind: 'pretest',
      q: String.raw`Parametriser sylinderen $x^2+z^2=4$, $0\le y\le5$.`,
      a: String.raw`$\mathbf{r}(u,v)=(2\cos u,\ v,\ 2\sin u)$, med $0\le u\le2\pi$ og $0\le v\le5$. [Høst2025_IMAA3012_LF.pdf, s. 4]` },
    { id: 'p3', kind: 'pretest',
      q: String.raw`Hvordan finner du en normalvektor til flaten $\mathbf{r}(u,v)$?`,
      a: String.raw`$\mathbf{n}=\mathbf{r}_u\times\mathbf{r}_v$. [IMAX3012.pdf, s. 69, Def. 1.17]` },
    { id: 't1',
      q: String.raw`Sylinderflaten $y^2+z^2=4$, $0\le x\le3$. Hvilken parametrisering er riktig?`,
      a: String.raw`$\mathbf{r}(u,v)=(v,\ 2\cos u,\ 2\sin u)$. Tverrsnittene er sirkler i $yz$-planet med radius 2. [Forelesning27.pdf, Løsning 13]` },
    { id: 't2',
      q: String.raw`Hva slags flate er $\mathbf{r}(u,v)=u\cos v\,\mathbf{i}+u\sin v\,\mathbf{j}+u\,\mathbf{k}$, $0\le u\le2$?`,
      a: String.raw`Kjegleflaten $z=\sqrt{x^2+y^2}$ fra spissen i origo opp til $z=2$. [Forelesning27.pdf, Løsning 20a]` },
    { id: 't3',
      q: String.raw`Tangentplanet til $\mathbf{r}(u,v)=(u,v,u^2+v^2)$ i $(1,1,2)$?`,
      a: String.raw`$\mathbf{N}=(-2,-2,1)$, som gir $z=2x+2y-2$. [Forelesning28.pdf, Løsning 30]` },
    { id: 't4',
      q: 'Hvilken parametrisering beskriver hele kuleflaten med radius 3?',
      a: String.raw`$(3\sin\varphi\cos\theta,3\sin\varphi\sin\theta,3\cos\varphi)$ med $0\le\varphi\le\pi$ og $0\le\theta\le2\pi$. [Forelesning27.pdf, Løsning 5]` },
    { id: 't5',
      q: String.raw`Hva er $\mathbf{n}$ for grafen $z=f(x,y)$ med $\mathbf{r}=(u,v,f(u,v))$?`,
      a: String.raw`$\mathbf{n}=-f_u\mathbf{i}-f_v\mathbf{j}+\mathbf{k}$, som peker oppover. [IMAX3012.pdf, s. 70, Eks. 1.37]` },
  ],
  equations: [
    {
      id: 'flate', label: 'Parametrisk flate',
      tex: String.raw`\mathbf{r}(\va{u},\vb{v})=x(u,v)\,\mathbf{i}+y(u,v)\,\mathbf{j}+z(u,v)\,\mathbf{k},\quad(\va{u},\vb{v})\in D`,
      vars: [
        { sym: String.raw`\va{u},\vb{v}`, desc: 'parametre', unit: '—' },
        { sym: 'D', desc: 'parameterområdet', unit: '—' },
      ],
      cite: '[IMAX3012.pdf, s. 66]',
      check: { status: 'verified', note: 'IMAX3012 s. 66, Definisjon 1.16, identisk.' },
    },
    {
      id: 'omdr', label: 'Omdreiningsflate om z-aksen',
      tex: String.raw`\mathbf{r}(\theta,z)=f(z)\cos\theta\,\mathbf{i}+f(z)\sin\theta\,\mathbf{j}+z\,\mathbf{k},\quad0\le\theta\le2\pi`,
      vars: [
        { sym: 'x=f(z)', desc: String.raw`snittkurven i $xz$-planet ($y=0$)`, unit: '—' },
        { sym: String.raw`\theta`, desc: 'rotasjonsvinkel', unit: '\\mathrm{rad}' },
      ],
      note: 'Roter om aksen som står normalt på polarplanet. Å rotere om en annen akse «ødelegger prosedyren».',
      cite: '[IMAX3012.pdf, s. 67–68; Forelesning9.pdf, lysbilde 10]',
      check: { status: 'verified', note: String.raw`IMAX3012 s. 67, (b): $\mathbf{r}(\theta,z)=f(z)\cos(\theta)\mathbf{i}+f(z)\sin(\theta)\mathbf{j}+z\mathbf{k}$, identisk (der med $0\le z\le4$).` },
    },
    {
      id: 'normal', label: 'Tangentvektorer og normalvektor',
      tex: String.raw`\va{\mathbf{r}_u}=\frac{\partial x}{\partial u}\mathbf{i}+\frac{\partial y}{\partial u}\mathbf{j}+\frac{\partial z}{\partial u}\mathbf{k},\qquad\vb{\mathbf{r}_v}=\dots,\qquad\vc{\mathbf{n}}=\va{\mathbf{r}_u}\times\vb{\mathbf{r}_v}`,
      vars: [
        { sym: String.raw`\va{\mathbf{r}_u},\vb{\mathbf{r}_v}`, desc: 'tangenter langs koordinatkurvene', unit: '—' },
        { sym: String.raw`\vc{\mathbf{n}}`, desc: 'normal, ikke nødvendigvis lengde 1', unit: '—' },
      ],
      note: String.raw`Brukes til tangentplanet når $\mathbf{r}_u\times\mathbf{r}_v\ne\mathbf{0}$.`,
      cite: '[IMAX3012.pdf, s. 68–69]',
      check: { status: 'verified', note: 'IMAX3012 s. 68 (r_u, r_v) og s. 69, Def. 1.17 (1.13), identisk.' },
    },
    {
      id: 'tplan', label: 'Tangentplan i punktet P₀ = r(u₀, v₀)',
      tex: String.raw`\vc{\mathbf{n}(u_0,v_0)}\cdot\big((x,y,z)-P_0\big)=0`,
      vars: [{ sym: 'P_0', desc: 'punkt på flaten', unit: '—' }],
      note: 'Kombinerer Def. 1.17 med planlikningen fra side 01.',
      cite: '[IMAX3012.pdf, s. 13, 69; Forelesning28.pdf, Løsning 30]',
      check: { status: 'verified', note: 'Står ikke ordrett i én kilde: IMAX3012 s. 69 sier at r_u × r_v kan brukes som normalvektor i tangentplanets likning, og planlikningen n·(x − P₀) = 0 står på s. 13.' },
    },
  ],
}

// ---- 3D helper ------------------------------------------------------------------
function view({ az = 35, el = 24, s = 60, cx = 0, cy = 0 }) {
  const a = (az * Math.PI) / 180, e = (el * Math.PI) / 180
  return ([x, y, z]) => [
    cx + s * (-x * Math.sin(a) + y * Math.cos(a)),
    cy - s * (-x * Math.cos(a) * Math.sin(e) - y * Math.sin(a) * Math.sin(e) + z * Math.cos(e)),
  ]
}
function fitView({ az, el, pts: list, w, h, pad = 24 }) {
  const q = list.map(view({ az, el, s: 1 }))
  const xs = q.map((p) => p[0]), ys = q.map((p) => p[1])
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]
  const s = Math.min((w - 2 * pad) / (x1 - x0 || 1), (h - 2 * pad) / (y1 - y0 || 1))
  return view({ az, el, s, cx: w / 2 - (s * (x0 + x1)) / 2, cy: h / 2 - (s * (y0 + y1)) / 2 })
}
const poly3 = (P, list) => list.map((p) => P(p).join(',')).join(' ')
const add = (p, q, k = 1) => [p[0] + k * q[0], p[1] + k * q[1], p[2] + k * q[2]]
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
function Arrow3({ P, from, vec, k = 1, t, label, lx = 6, ly = -6 }) {
  const [x1, y1] = P(from), [x2, y2] = P(add(from, vec, k))
  return <g><Arrow x1={x1} y1={y1} x2={x2} y2={y2} t={t} />{label && <Label x={x2 + lx} y={y2 + ly} t={t} anchor="start">{label}</Label>}</g>
}
function Axes3({ P, len = [1, 1, 1], labels = ['x', 'y', 'z'] }) {
  return [[len[0], 0, 0], [0, len[1], 0], [0, 0, len[2]]].map((v, i) => {
    const [x1, y1] = P([0, 0, 0]), [x2, y2] = P(v)
    return <g key={i}><Arrow x1={x1} y1={y1} x2={x2} y2={y2} t="muted" head={8} /><Label x={x2 + (i === 0 ? -10 : 6)} y={y2 + (i === 2 ? -4 : 14)} t="muted" anchor="start" size={13}>{labels[i]}</Label></g>
  })
}
const line = (t, extra = {}) => ({ fill: 'none', stroke: tone(t), strokeWidth: 2, ...extra })
const area = (t, pct = 16) => ({ fill: `color-mix(in srgb, ${tone(t)} ${pct}%, transparent)`, stroke: 'none' })
const samp = (f, a, b, n = 60) => Array.from({ length: n + 1 }, (_, i) => f(a + ((b - a) * i) / n))
const Txt3 = ({ P, p, children, t = 'ink', dx = 0, dy = 0, anchor = 'middle', size = 13 }) => {
  const [x, y] = P(p)
  return <Label x={x + dx} y={y + dy} t={t} anchor={anchor} size={size}>{children}</Label>
}

// ---- Visual 1: parameter domain → surface (schematic) ------------------------------
const SURF = (u, v) => [u, v, 0.9 + 0.35 * Math.sin(1.3 * u) + 0.25 * v * v - 0.15 * u * v]
function DomainToSurface() {
  const n = 5
  const F = { P: ([u, v]) => [30 + u * 80, 210 - v * 80] }
  const P = fitView({ az: 35, el: 24, pts: [[0, 0, 0], [2.4, 0, 0], [0, 2.4, 0], [0, 0, 2.6], SURF(2, 2)], w: 300, h: 250 })
  const lines = []
  for (let i = 0; i <= n; i++) { const c = (2 * i) / n; lines.push(['u', c], ['v', c]) }
  const cell = [[0.8, 0.8], [1.2, 0.8], [1.2, 1.2], [0.8, 1.2]]
  const cellImg = [...samp((u) => [u, 0.8], 0.8, 1.2, 6), ...samp((v) => [1.2, v], 0.8, 1.2, 6), ...samp((u) => [u, 1.2], 1.2, 0.8, 6), ...samp((v) => [0.8, v], 1.2, 0.8, 6)].map(([u, v]) => SURF(u, v))
  return (
    <div style={{ width: '100%' }}>
      <Columns>
        <Svg w={220} h={250} label="Rektangelet D i uv-planet med rutenett">
          <Arrow x1={30} y1={210} x2={210} y2={210} t="muted" head={8} />
          <Arrow x1={30} y1={210} x2={30} y2={20} t="muted" head={8} />
          <Label x={206} y={228} t="var-a" anchor="end">u</Label>
          <Label x={38} y={30} t="var-b" anchor="start">v</Label>
          <polygon points={[[0, 0], [2, 0], [2, 2], [0, 2]].map((p) => F.P(p).join(',')).join(' ')} style={area('topic', 12)} />
          {lines.map(([k, c], i) => <polyline key={i} points={(k === 'u' ? [[c, 0], [c, 2]] : [[0, c], [2, c]]).map((p) => F.P(p).join(',')).join(' ')} style={line('topic', { strokeWidth: 1 })} />)}
          <polygon points={cell.map((p) => F.P(p).join(',')).join(' ')} style={{ ...area('topic', 50), stroke: tone('topic') }} />
          <Label x={F.P([1, 2])[0]} y={F.P([1, 2])[1] - 8}>D</Label>
        </Svg>
        <Svg w={300} h={250} label="Det samme rutenettet bøyd over en krum flate">
          <Axes3 P={P} len={[2.4, 2.4, 2.6]} />
          {lines.map(([k, c], i) => <polyline key={i} points={poly3(P, k === 'u' ? samp((v) => SURF(c, v), 0, 2, 20) : samp((u) => SURF(u, c), 0, 2, 20))} style={line('topic', { strokeWidth: 1 })} />)}
          <polygon points={poly3(P, cellImg)} style={{ ...area('topic', 50), stroke: tone('topic') }} />
          <Txt3 P={P} p={SURF(2, 2)} dx={8} anchor="start">S</Txt3>
          <Txt3 P={P} p={SURF(0, 2)} dx={-6} dy={-8} anchor="end" size={12}>r(u, v)</Txt3>
        </Svg>
      </Columns>
    </div>
  )
}

// ---- Visual 2: tangent vectors and normal -----------------------------------------
function TangentNormal() {
  const P = fitView({ az: 35, el: 22, pts: [[0, 0, 0], [2.4, 0, 0], [0, 2.4, 0], [0, 0, 3.2], SURF(2, 2)], w: 320, h: 300 })
  const u0 = 1.1, v0 = 1.0, h = 1e-4
  const p0 = SURF(u0, v0)
  const ru = SURF(u0 + h, v0).map((c, i) => (c - p0[i]) / h)
  const rv = SURF(u0, v0 + h).map((c, i) => (c - p0[i]) / h)
  const n = cross(ru, rv)
  const k = 0.85, kn = 1.4
  const plane = [add(add(p0, ru, -k), rv, -k), add(add(p0, ru, k), rv, -k), add(add(p0, ru, k), rv, k), add(add(p0, ru, -k), rv, k)]
  return (
    <Svg w={320} h={300} label="Punktet P på flaten med tangentvektorene r_u og r_v, tangentplanet og normalen n">
      <Axes3 P={P} len={[2.4, 2.4, 3.2]} />
      {[0.4, 0.8, 1.2, 1.6, 2].map((c) => <polyline key={`u${c}`} points={poly3(P, samp((v) => SURF(c, v), 0, 2, 20))} style={line('muted', { strokeWidth: 0.8 })} />)}
      {[0.4, 0.8, 1.2, 1.6, 2].map((c) => <polyline key={`v${c}`} points={poly3(P, samp((u) => SURF(u, c), 0, 2, 20))} style={line('muted', { strokeWidth: 0.8 })} />)}
      <polyline points={poly3(P, samp((u) => SURF(u, v0), 0, 2, 30))} style={line('var-a', { strokeWidth: 1.5, strokeDasharray: '4 3' })} />
      <polyline points={poly3(P, samp((v) => SURF(u0, v), 0, 2, 30))} style={line('var-b', { strokeWidth: 1.5, strokeDasharray: '4 3' })} />
      <polygon points={poly3(P, plane)} style={{ ...area('topic', 22), stroke: tone('topic'), strokeWidth: 1 }} />
      <Arrow3 P={P} from={p0} vec={ru} k={k} t="var-a" label="r_u" lx={-4} ly={18} />
      <Arrow3 P={P} from={p0} vec={rv} k={k} t="var-b" label="r_v" />
      <Arrow3 P={P} from={p0} vec={n} k={kn / Math.hypot(...n)} t="var-c" label="n = r_u × r_v" />
      {(() => { const [x, y] = P(p0); return <circle cx={x} cy={y} r={4.5} style={{ fill: tone('ink') }} /> })()}
      <Txt3 P={P} p={p0} dx={-10} dy={-6} anchor="end" size={13}>P</Txt3>
    </Svg>
  )
}

// ---- Visual 3: surface of revolution z = x² + y² ------------------------------------
function Revolution() {
  const P = fitView({ az: 30, el: 18, pts: [[-2.2, -2.2, 0], [2.2, 2.2, 0], [0, 0, 4.6], [2, -2, 4], [-2, 2, 4]], w: 300, h: 280, pad: 18 })
  const ring = (z) => samp((t) => [Math.sqrt(z) * Math.cos(t), Math.sqrt(z) * Math.sin(t), z], 0, 2 * Math.PI, 70)
  const W = 260, H = 280, pl = 40, pb = 30
  const X = (x) => W / 2 + x * 50, Y = (z) => H - pb - z * 55
  return (
    <div style={{ width: '100%' }}>
      <Columns>
        <Svg w={300} h={280} label="Paraboloiden z = x² + y² for 0 ≤ z ≤ 4">
          <Axes3 P={P} len={[2.3, 2.3, 4.6]} />
          {[0.5, 1.5, 2.5].map((z) => <polyline key={z} points={poly3(P, ring(z))} style={line('topic', { strokeWidth: 0.8, strokeDasharray: '3 3' })} />)}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => { const t = (k * Math.PI) / 4; return <polyline key={k} points={poly3(P, samp((r) => [r * Math.cos(t), r * Math.sin(t), r * r], 0, 2, 30))} style={line('topic', { strokeWidth: 1.2 })} /> })}
          <polygon points={poly3(P, ring(4))} style={{ ...area('topic', 22), stroke: tone('topic'), strokeWidth: 2 }} />
        </Svg>
        <Svg w={W} h={H} label="Snittet i xz-planet: z = x², med x = √z fremhevet og en rotasjonspil om z-aksen">
          <Arrow x1={pl - 30} y1={Y(0)} x2={W - 10} y2={Y(0)} t="muted" head={8} />
          <Arrow x1={W / 2} y1={Y(0) + 10} x2={W / 2} y2={14} t="muted" head={8} />
          <Label x={W - 12} y={Y(0) + 18} t="muted" anchor="end">x</Label>
          <Label x={W / 2 + 8} y={24} t="muted" anchor="start">z</Label>
          <polyline points={samp((x) => [X(x), Y(x * x)], -2, 0, 30).map((p) => p.join(',')).join(' ')} style={line('muted', { strokeWidth: 1.5 })} />
          <polyline points={samp((x) => [X(x), Y(x * x)], 0, 2, 30).map((p) => p.join(',')).join(' ')} style={line('topic', { strokeWidth: 3 })} />
          <Label x={X(1.4)} y={Y(1.5)} t="topic" anchor="start" size={12}>x = √z</Label>
          <Label x={X(-1.4)} y={Y(1.5)} t="muted" anchor="end" size={12}>z = x²</Label>
          <path d={`M ${W / 2 - 22} ${36} A 22 7 0 1 0 ${W / 2 + 22} ${36}`} style={line('ink', { strokeWidth: 1.5 })} />
          <Arrow x1={W / 2 + 18} y1={40} x2={W / 2 + 23} y2={34} t="ink" head={7} />
        </Svg>
      </Columns>
    </div>
  )
}

// ---- Visual 4: triangle parametrized ------------------------------------------------
function TriangleParam() {
  const U = [1.6, 0.2, 0.3], V = [0.3, 2.0, 0.6], W = [0.4, 0.5, 2.0]
  const P = fitView({ az: 35, el: 22, pts: [[0, 0, 0], [2, 0, 0], [0, 2.3, 0], [0, 0, 2.3], U, V, W], w: 300, h: 270 })
  const s = 0.55, t = 0.3
  const pt = add(add(U, [V[0] - U[0], V[1] - U[1], V[2] - U[2]], s), [W[0] - U[0], W[1] - U[1], W[2] - U[2]], t)
  const sv = add(U, [V[0] - U[0], V[1] - U[1], V[2] - U[2]], s)
  return (
    <Svg w={300} h={270} label="Trekanten med hjørner u, v, w og pilene s(v − u) og t(w − u) fra u">
      <Axes3 P={P} len={[2, 2.3, 2.3]} />
      <polygon points={poly3(P, [U, V, W])} style={{ ...area('topic', 22), stroke: tone('topic'), strokeWidth: 2 }} />
      <Arrow3 P={P} from={U} vec={[V[0] - U[0], V[1] - U[1], V[2] - U[2]]} k={s} t="var-a" label="s(v − u)" lx={4} ly={16} />
      <Arrow3 P={P} from={sv} vec={[W[0] - U[0], W[1] - U[1], W[2] - U[2]]} k={t} t="var-b" label="t(w − u)" lx={6} ly={-4} />
      {(() => { const [x, y] = P(pt); return <circle cx={x} cy={y} r={4} style={{ fill: tone('ink') }} /> })()}
      <Txt3 P={P} p={U} dx={-8} dy={14} anchor="end" size={13}>u</Txt3>
      <Txt3 P={P} p={V} dx={8} dy={4} anchor="start" size={13}>v</Txt3>
      <Txt3 P={P} p={W} dx={8} dy={-4} anchor="start" size={13}>w</Txt3>
    </Svg>
  )
}

// ---- Interactive: cylinder of radius 2 about a chosen axis --------------------------
const CYL = {
  z: { f: (u, v) => [2 * Math.cos(u), 2 * Math.sin(u), v], H: 5, tex: String.raw`(2\cos u,\ 2\sin u,\ v)`, note: String.raw`høyden er ikke oppgitt, tegnet med $0\le v\le5$` },
  y: { f: (u, v) => [2 * Math.cos(u), v, 2 * Math.sin(u)], H: 5, tex: String.raw`(2\cos u,\ v,\ 2\sin u)`, note: String.raw`$0\le v\le5$` },
  x: { f: (u, v) => [v, 2 * Math.cos(u), 2 * Math.sin(u)], H: 3, tex: String.raw`(v,\ 2\cos u,\ 2\sin u)`, note: String.raw`$0\le v\le3$` },
}
function CylinderAxis() {
  const [ax, setAx] = useState('y')
  const [u, setU] = useState(0.8)
  const [vf, setVf] = useState(0.5)
  const c = CYL[ax]
  const v = vf * c.H
  const P = fitView({ az: 35, el: 22, pts: [[0, 0, 0], [5.3, 0, 0], [0, 5.3, 0], [0, 0, 5.3], ...samp((t) => c.f(t, 0), 0, 2 * Math.PI, 24), ...samp((t) => c.f(t, c.H), 0, 2 * Math.PI, 24)], w: 340, h: 320, pad: 20 })
  const h = 1e-5
  const p0 = c.f(u, v)
  const ru = c.f(u + h, v).map((q, i) => (q - p0[i]) / h)
  const rv = c.f(u, v + h).map((q, i) => (q - p0[i]) / h)
  const N = cross(ru, rv)
  const f2 = (a) => a.map((q) => (Math.abs(q) < 5e-4 ? 0 : q).toFixed(2)).join(',\\ ')
  const btn = (k) => (
    <button key={k} type="button" onClick={() => setAx(k)} aria-pressed={ax === k}
      style={{ padding: '4px 12px', marginRight: 6, borderRadius: 6, border: `1px solid ${tone('topic')}`, background: ax === k ? `color-mix(in srgb, ${tone('topic')} 22%, transparent)` : 'transparent', color: 'inherit', cursor: 'pointer' }}>
      langs {k}
    </button>
  )
  return (
    <Diagram title="Sylinder med radius 2 om valgt akse"
      caption={String.raw`Velg akse, og flytt punktet med $\va{u}\in[0,2\pi]$ og $\vb{v}$. Pilene er $\va{\mathbf{r}_u}$, $\vb{\mathbf{r}_v}$ og $\vc{\mathbf{N}}=\mathbf{r}_u\times\mathbf{r}_v$ (skalert ned for å få plass). For $z$-varianten er høyden ikke oppgitt i kilden, så den er tegnet med $0\le v\le5$.`}
      cite="[Høst2025_IMAA3012_LF.pdf, s. 4; Forelesning27.pdf, Løsning 13]">
      <div style={{ width: '100%' }}>
        <div style={{ marginBottom: 8 }}>{['x', 'y', 'z'].map(btn)}</div>
        <div className="plot-controls">
          <label><span className="plot-param"><M>{String.raw`\va{u}`}</M> = <strong>{u.toFixed(2)}</strong></span>
            <input type="range" min={0} max={2 * Math.PI} step={0.01} value={u} onChange={(e) => setU(Number(e.target.value))} /></label>
          <label><span className="plot-param"><M>{String.raw`\vb{v}`}</M> = <strong>{v.toFixed(2)}</strong></span>
            <input type="range" min={0} max={1} step={0.01} value={vf} onChange={(e) => setVf(Number(e.target.value))} /></label>
        </div>
        <p style={{ textAlign: 'center' }}><M>{String.raw`\mathbf{r}(u,v)=${c.tex}`}</M><span style={{ marginLeft: 8 }}><T text={`(${c.note})`} /></span></p>
        <p style={{ textAlign: 'center' }}><M>{String.raw`\va{\mathbf{r}_u}=(${f2(ru)}),\quad \vb{\mathbf{r}_v}=(${f2(rv)}),\quad \vc{\mathbf{N}}=(${f2(N)})`}</M></p>
        <Svg w={340} h={320} label="Sylinderen med radius 2 om valgt akse, med punktet og vektorene r_u, r_v og N">
          <Axes3 P={P} len={[5.3, 5.3, 5.3]} />
          {[0, 0.5, 1].map((k) => <polyline key={k} points={poly3(P, samp((t) => c.f(t, k * c.H), 0, 2 * Math.PI, 60))} style={line('topic', { strokeWidth: k === 0.5 ? 0.8 : 1.5, strokeDasharray: k === 0.5 ? '3 3' : undefined })} />)}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => <polyline key={`g${k}`} points={poly3(P, [c.f((k * Math.PI) / 4, 0), c.f((k * Math.PI) / 4, c.H)])} style={line('topic', { strokeWidth: 0.8 })} />)}
          <polyline points={poly3(P, samp((t) => c.f(t, v), 0, 2 * Math.PI, 60))} style={line('var-a', { strokeWidth: 1.2, strokeDasharray: '4 3' })} />
          <polyline points={poly3(P, [c.f(u, 0), c.f(u, c.H)])} style={line('var-b', { strokeWidth: 1.2, strokeDasharray: '4 3' })} />
          <Arrow3 P={P} from={p0} vec={ru} k={0.6} t="var-a" label="r_u" />
          <Arrow3 P={P} from={p0} vec={rv} k={1.2} t="var-b" label="r_v" />
          <Arrow3 P={P} from={p0} vec={N} k={0.6} t="var-c" label="N" />
          {(() => { const [x, y] = P(p0); return <circle cx={x} cy={y} r={5} style={{ fill: tone('ink') }} /> })()}
        </Svg>
      </div>
    </Diagram>
  )
}

const C = ({ c }) => <Cite>{c}</Cite>

export default function Page() {
  return (
    <>
      <Section kind="intuition" title="Bretter et flatt rutenett inn i rommet">
        <MentalModel>
          <p><T text={String.raw`En parametrisering $\mathbf{r}(\va{u},\vb{v})$ tar et flatt parameterområde $D$ i $uv$-planet og «bretter» det inn i rommet. Rutenettet i $D$ blir et krumt rutenett på flaten.`} /> <C c="[Forelesning9.pdf, lysbilde 5]" /> <T text={String.raw`Ser du en flate som et laken i vinden, er $\va{u}$ og $\vb{v}$ trådene i stoffet.`} /> <C c="[IMAX3012.pdf, s. 66]" /></p>
          <p><T text={String.raw`Holder du $\vb{v}$ fast og varierer $\va{u}$, får du en kurve på flaten, og $\va{\mathbf{r}_u}$ er tangenten til den. Tilsvarende for $\vb{\mathbf{r}_v}$. De to tangentene spenner ut tangentplanet, og kryssproduktet $\vc{\mathbf{n}}$ står normalt på flaten.`} /> <C c="[IMAX3012.pdf, s. 68–69; Forelesning9.pdf, lysbilde 12–14]" /></p>
          <p><T text="Kunsten er å velge parametre som passer formen. Sylinder- og kulekoordinater med fast radius gir sylinder- og kuleflater, og for omdreiningsflater roterer du snittkurven i $xz$-planet om aksen." /> <C c="[IMAX3012.pdf, s. 66–68]" /></p>
        </MentalModel>
      </Section>

      <Section kind="definition" title="Begreper">
        <Diagram title="Fra parameterområde til flate" cite="[Forelesning9.pdf, lysbilde 5]"
          caption={String.raw`Skjematisk. Venstre: rektangelet $D$ i $uv$-planet med rutenett. Høyre: det samme rutenettet bøyd over en krum flate. Én rute og bildet av den er fremhevet.`}>
          <DomainToSurface />
        </Diagram>
        <Columns>
          <Def term="Parametrisk flate" cite="[IMAX3012.pdf, s. 66, Def. 1.16]">
            {String.raw`En kontinuerlig deriverbar $\mathbf{r}(u,v)=x(u,v)\mathbf{i}+y(u,v)\mathbf{j}+z(u,v)\mathbf{k}$, $(u,v)\in D\subseteq\mathbb{R}^2$.`}
          </Def>
          <Def term="«Flate»" cite="[IMAX3012.pdf, s. 66; Forelesning9.pdf, lysbilde 3]">
            {'Ikke nødvendigvis flat. En flat flate kalles et plan.'}
          </Def>
        </Columns>
        <Columns>
          <Def term={String.raw`Sylinder (radius $R$, høyde $H$, langs $z$)`} cite="[IMAX3012.pdf, s. 66, Eks. 1.35]">
            {String.raw`$(R\cos u,R\sin u,v)$, $0\le u\le2\pi$, $0\le v\le H$.`}
          </Def>
          <Def term={String.raw`Kule (radius $a$)`} cite="[IMAX3012.pdf, s. 66; Forelesning27.pdf, Løsning 5]">
            {String.raw`$(a\sin u\cos v,\ a\sin u\sin v,\ a\cos u)$, $0\le u\le\pi$, $0\le v\le2\pi$. Her spiller $u$ rollen som $\varphi$ og $v$ rollen som $\theta$.`}
          </Def>
        </Columns>
        <Columns>
          <Diagram title="Trekant parametrisert" cite="[IMAX3012.pdf, s. 67, Eks. 1.36]"
            caption={String.raw`Trekanten med hjørner $\mathbf{u},\mathbf{v},\mathbf{w}$. Fra $\mathbf{u}$ går man $\va{s(\mathbf{v}-\mathbf{u})}$ og så $\vb{t(\mathbf{w}-\mathbf{u})}$ til punktet $\mathbf{r}(s,t)$.`}>
            <TriangleParam />
          </Diagram>
          <div>
            <Def term={String.raw`Trekant med hjørner $\mathbf{u},\mathbf{v},\mathbf{w}$`} cite="[IMAX3012.pdf, s. 67, Eks. 1.36]">
              {String.raw`$\mathbf{r}(s,t)=\mathbf{u}+s(\mathbf{v}-\mathbf{u})+t(\mathbf{w}-\mathbf{u})$, $0\le s\le1$, $0\le t\le1-s$. Parameterområdet er selv en trekant.`}
            </Def>
            <Def term={String.raw`Graf $z=f(x,y)$`} cite="[IMAX3012.pdf, s. 69–70, Eks. 1.37]">
              {String.raw`$\mathbf{r}(u,v)=u\mathbf{i}+v\mathbf{j}+f(u,v)\mathbf{k}$, som gir $\mathbf{r}_u=\mathbf{i}+f_u\mathbf{k}$, $\mathbf{r}_v=\mathbf{j}+f_v\mathbf{k}$ og $\mathbf{n}=-f_u\mathbf{i}-f_v\mathbf{j}+\mathbf{k}$.`}
            </Def>
          </div>
        </Columns>
        <Diagram title={String.raw`Omdreiningsflaten $z=x^2+y^2$`} cite="[IMAX3012.pdf, s. 67, Figur 1.22–1.23; Forelesning9.pdf, lysbilde 9]"
          caption={String.raw`Venstre: paraboloiden for $0\le z\le4$. Høyre: snittet i $xz$-planet ($y=0$), kurven $z=x^2$, med $x=\sqrt z$ fremhevet og en rotasjonspil om $z$-aksen.`}>
          <Revolution />
        </Diagram>
        <Def term="Omdreiningsflate" cite="[IMAX3012.pdf, s. 67–68]">
          {'Overflaten av et legeme som fremkommer ved å dreie en plan figur om en akse i samme plan. Parametriser med sylinderkoordinater, med aksen normalt på polarplanet.'}
        </Def>
        <Columns>
          <Diagram title="Tangentvektorer og normal" cite="[IMAX3012.pdf, s. 69, Figur 1.24; Forelesning9.pdf, lysbilde 13]"
            caption={String.raw`Punktet $P$ på flaten med $\va{\mathbf{r}_u}$ og $\vb{\mathbf{r}_v}$ langs de to koordinatkurvene gjennom $P$ (stiplet). Tangentplanet er parallellogrammet, og $\vc{\mathbf{n}=\mathbf{r}_u\times\mathbf{r}_v}$ står normalt på det.`}>
            <TangentNormal />
          </Diagram>
          <div>
            <Def term="Tangentvektorer" cite="[IMAX3012.pdf, s. 68]">
              {String.raw`$\va{\mathbf{r}_u}=\partial\mathbf{r}/\partial u$ og $\vb{\mathbf{r}_v}=\partial\mathbf{r}/\partial v$.`}
            </Def>
            <Def term="Regulær parametrisering" cite="[IMAX3012.pdf, s. 68; Forelesning9.pdf, lysbilde 12]">
              {String.raw`$\mathbf{r}_u$ og $\mathbf{r}_v$ er lineært uavhengige i hvert punkt. Alt videre forutsetter dette.`}
            </Def>
            <Def term="Normalvektor og enhetsnormal" cite="[IMAX3012.pdf, s. 69, Def. 1.17]">
              {String.raw`$\vc{\mathbf{n}}=\va{\mathbf{r}_u}\times\vb{\mathbf{r}_v}$, og $\hat{\mathbf{n}}=\mathbf{n}/\|\mathbf{n}\|$.`}
            </Def>
          </div>
        </Columns>
      </Section>

      <Section kind="equation" title="Formler">
        <Gap>kursmaterialet oppgir ingen enheter for parametriske flater. Enhetskolonnen står derfor som «—».</Gap>
        <Eq id="flate" />
        <Eq id="omdr" />
        <Eq id="normal" />
        <CylinderAxis />
        <Eq id="tplan" />
      </Section>

      <Section kind="example" title="Eksempler">
        <Example
          title={String.raw`Omdreiningsflaten $z=x^2+y^2$, $0\le z\le4$`}
          cite="[IMAX3012.pdf, s. 67–68; Forelesning9.pdf, lysbilde 9–10]"
          steps={[
            { title: String.raw`Snitt med $xz$-planet ($y=0$)`, body: String.raw`$z=x^2$, så $x=f(z)=\sqrt z$ for $0\le z\le4$.` },
            { title: String.raw`Roter snittkurven om $z$-aksen`, body: String.raw`Med sylinderkoordinater: $\mathbf{r}(\theta,z)=\sqrt z\cos\theta\,\mathbf{i}+\sqrt z\sin\theta\,\mathbf{j}+z\,\mathbf{k}$.` },
            { title: 'Parameterområde', body: String.raw`$0\le\theta\le2\pi$, $0\le z\le4$.` },
          ]}
        />
        <FadedExample
          title={String.raw`V2026-mai oppgave 12a: parametriser den lukkede sylinderen med radius 3, bunn i $xy$-planet og høyde 5`}
          cite="[26Kont_IMAx3012_LF.pdf, s. 9–10]"
          steps={[
            { body: String.raw`Parametriser bunnen, en disk i $z=0$. Svar: $\mathbf{r}_{\text{bunn}}(r,\varphi)=(r\cos\varphi,r\sin\varphi,0)$, $r\in[0,3]$, $\varphi\in[0,2\pi]$.`, hidden: true },
            { body: String.raw`Parametriser toppen. Svar: samme, men med $z=5$: $(r\cos\varphi,r\sin\varphi,5)$.`, hidden: true },
            { body: String.raw`Parametriser sylinderveggen. Svar: $\mathbf{r}_{\text{vegg}}(h,\varphi)=(3\cos\varphi,3\sin\varphi,h)$, $h\in[0,5]$, $\varphi\in[0,2\pi]$.`, hidden: true },
            { body: String.raw`Regn ut $(\mathbf{r}_{\text{vegg}})_h\times(\mathbf{r}_{\text{vegg}})_\varphi$. Svar: $\mathbf{k}\times3(-\sin\varphi,\cos\varphi,0)=-3(\cos\varphi\,\mathbf{i}+\sin\varphi\,\mathbf{j})$.`, hidden: true },
            { body: String.raw`Peker den ut av sylinderen? Svar: nei. For $\varphi=0$ peker den mot $-\mathbf{i}$, altså inn. Snu fortegnet og normer: $\hat{\mathbf{N}}_{\text{vegg}}=\cos\varphi\,\mathbf{i}+\sin\varphi\,\mathbf{j}$.`, hidden: true },
          ]}
        />
      </Section>

      <Section kind="trap" title="Eksamensfeller">
        <Trap title="Feil akse" cite="[Høst2025_IMAA3012_LF.pdf, s. 4; Forelesning27.pdf, Løsning 13]">
          {String.raw`En sylinder langs $y$-aksen ($x^2+z^2=4$) har $y$ som fri koordinat, altså $(2\cos u,v,2\sin u)$. $(2\cos u,2\sin u,v)$ ligger langs $z$-aksen.`}
        </Trap>
        <Trap title="Radius vs. radius²" cite="[Høst2025_IMAA3012_LF.pdf, s. 4]">
          {String.raw`$x^2+z^2=2^2$ har radius 2. Alternativer med 4 har feil radius.`}
        </Trap>
        <Trap title={String.raw`Kule: polvinkelen bare til $\pi$`} cite="[Forelesning27.pdf, Løsning 5]">
          {String.raw`Med $0\le\varphi\le\pi/2$ får du bare øvre halvkule. Med radius 9 i stedet for 3 har du forvekslet $a$ med $a^2$.`}
        </Trap>
        <Trap title={String.raw`$\mathbf{r}_u\times\mathbf{r}_v$ peker «feil» vei`} cite="[26Kont_IMAx3012_LF.pdf, s. 10]">
          {'Sjekk i ett punkt og snu om nødvendig.'}
        </Trap>
        <Trap title="Polarkoordinatene i feil plan" cite="[IMAX3012.pdf, s. 68]">
          {'For omdreiningsflater må polarplanet stå normalt på rotasjonsaksen.'}
        </Trap>
        <Trap title="Ikke-regulære punkter" cite="[IMAX3012.pdf, s. 107, fotnote a, s. 108]">
          {String.raw`I polens/origos punkt kan $\mathbf{r}_u\times\mathbf{r}_v=\mathbf{0}$. For halvkulen er $u=0$ et dårlig valg av testpunkt.`}
        </Trap>
      </Section>
    </>
  )
}
