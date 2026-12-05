import { useState } from 'react'
import {
  Section, MentalModel, Def, Eq, Example, FadedExample, Trap, Gap, Columns, Cite,
  Diagram, Svg, Arrow, Label, Plot, M, V, T, tone,
} from '../components'

// Variable colors (one role each, the whole page):
//   a = first vector (v, a, u, r_u)   b = second vector (w, b, v, r_v)
//   c = normal / cross product (n, N)  d = angle α   e = known point P0   f = constant d

export const meta = {
  title: 'Vektorer, prikk- og kryssprodukt, likningen for et plan',
  topic: 'repetisjon',
  examWeight: {
    level: 'medium',
    note: 'Kryssprodukt av tangentvektorer i langsvar på 3 av 4 sett (H2025 11a, V2026-feb 13a, V2026-mai 12b); planlikning ikke spurt direkte på eksamen',
  },
  // PageLayout renders examTasks as plain text, so math is written in Unicode here.
  examTasks: [
    'H2025 task 11a: rᵤ, rᵥ, N = rᵤ × rᵥ og ‖N‖ for r = (v cos u, v sin u, ½v²). Svar: v√(v² + 1). [Høst2025_IMAA3012_LF.pdf, s. 8]',
    'V2026-feb task 13a: samme oppgavetype med r = (v cos u, ½v², v sin u), som gir N = −v² cos u i + v j − v² sin u k. [26KontFebruar_IMAx3012_LF.pdf, s. 16]',
    'V2026-feb task 7 (alternativ løsning): rᵤ × rᵥ for kjegleflaten, og sjekk av at z-komponenten er positiv. [26KontFebruar_IMAx3012_LF.pdf, s. 6–7]',
    'V2026-mai task 12b: normalvektor til sylinderveggen via kryssprodukt, der fortegnet må snus for utadrettet normal. [26Kont_IMAx3012_LF.pdf, s. 10]',
    'Likningen for et plan er ikke spurt direkte på noen av de fire settene. Den øves i repetisjonssettet [Forelesning28.pdf, Oppgave 30].',
  ],
  buildsOn: [],
  usedIn: [
    '02-partiellderiverte-og-nivakurver', '03-integrasjon-og-polar-repetisjon', '06-anvendelser-dobbeltintegral',
    '15-parametriske-flater', '16-flateintegraler', '18-divergens-curl-laplace', '23-fluksintegraler-3d', '35-formelark',
  ],
  sources: [
    '[IMAX3012.pdf, s. 3–5, 9, 12–13, 30, 69, 105]',
    '[Forelesning1.pdf, lysbilde 6–11]',
    '[Forelesning 14.pdf, «Case 2: flaten er parametrisert»]',
    '[Forelesning27.pdf, Løsning 6]',
    '[Forelesning28.pdf, Oppgave/Løsning 30]',
    '[Høst2025_IMAA3012_LF.pdf, s. 7–8]',
    '[26KontFebruar_IMAx3012_LF.pdf, s. 6–7, 16]',
    '[26Kont_IMAx3012_LF.pdf, s. 4, 10]',
  ],
  questions: [
    { id: 'p1', kind: 'pretest',
      q: String.raw`Hvilken vektoroperasjon gir en vektor som står normalt på to gitte vektorer i $\mathbb{R}^3$?`,
      a: String.raw`Vektorproduktet (kryssproduktet) $\mathbf{u}\times\mathbf{v}$, som står ortogonalt på både $\mathbf{u}$ og $\mathbf{v}$. [IMAX3012.pdf, s. 5; Forelesning1.pdf, lysbilde 11]` },
    { id: 'p2', kind: 'pretest',
      q: String.raw`Hva er $\mathbf{v}\cdot\mathbf{w}$ når $\mathbf{v}$ og $\mathbf{w}$ står vinkelrett på hverandre?`,
      a: String.raw`$0$. [IMAX3012.pdf, s. 9]` },
    { id: 'p3', kind: 'pretest',
      q: 'Hvor mye informasjon trengs for å bestemme et plan i rommet entydig?',
      a: String.raw`Ett punkt $P_0$ på planet og én normalvektor $\mathbf{n}$. [IMAX3012.pdf, s. 12]` },
    { id: 't1',
      q: String.raw`Skriv planet gjennom $P_0=(x_0,y_0,z_0)$ med normal $\mathbf{n}=(a,b,c)^\top$ på formen $ax+by+cz=d$. Hva er $d$?`,
      a: String.raw`$d=ax_0+by_0+cz_0$. [IMAX3012.pdf, s. 13]` },
    { id: 't2',
      q: String.raw`Flaten $\mathbf{r}(u,v)=u\,\mathbf{i}+v\,\mathbf{j}+(u^2+v^2)\,\mathbf{k}$. Hva er tangentplanet i $(1,1,2)$?`,
      a: String.raw`$\mathbf{r}_u=(1,0,2)$ og $\mathbf{r}_v=(0,1,2)$ gir $\mathbf{N}=(-2,-2,1)$. Da er $-2(x-1)-2(y-1)+(z-2)=0$, altså $z=2x+2y-2$. [Forelesning28.pdf, Oppgave/Løsning 30]` },
    { id: 't3',
      q: String.raw`Hva er $|\mathbf{u}\times\mathbf{v}|$ for to parallelle vektorer, og hvorfor?`,
      a: String.raw`$0$, fordi $|\mathbf{u}\times\mathbf{v}|=\sin(\alpha)|\mathbf{u}||\mathbf{v}|$ og $\sin 0=\sin\pi=0$. [IMAX3012.pdf, s. 5]` },
    { id: 't4',
      q: String.raw`Du regner ut $\mathbf{r}_u\times\mathbf{r}_v$ for en lukket flate og skal ha utadrettet normal. Hva gjør du?`,
      a: String.raw`Sjekk retningen i ett velvalgt punkt. Peker den inn, bytter du fortegn (eller rekkefølge). [Forelesning 14.pdf, «Bemerkning (lukkede flater)»; 26Kont_IMAx3012_LF.pdf, s. 10]` },
    { id: 't5',
      q: String.raw`Er $\mathbf{u}\times\mathbf{v}$ et tall eller en vektor? Og $\mathbf{u}\cdot\mathbf{v}$?`,
      a: String.raw`$\mathbf{u}\times\mathbf{v}$ er en vektor og $\mathbf{u}\cdot\mathbf{v}$ er et tall. [IMAX3012.pdf, s. 4–5]` },
  ],
  equations: [
    {
      id: 'dot', label: 'Skalarprodukt',
      tex: String.raw`\va{\mathbf{v}}\cdot\vb{\mathbf{w}}=\sum_{i=1}^{n} \va{v_i}\,\vb{w_i}=\cos(\vd{\alpha})\,|\va{\mathbf{v}}|\,|\vb{\mathbf{w}}|`,
      vars: [
        { sym: String.raw`\va{\mathbf{v}},\vb{\mathbf{w}}`, desc: String.raw`vektorer i $\mathbb{R}^n$` },
        { sym: String.raw`\va{v_i},\vb{w_i}`, desc: 'komponent $i$' },
        { sym: String.raw`\vd{\alpha}`, desc: 'vinkel mellom vektorene' },
        { sym: String.raw`|\va{\mathbf{v}}|`, desc: String.raw`lengden til $\mathbf{v}$` },
      ],
      note: String.raw`Gjelder i alle dimensjoner. $=0\iff$ vinkelrette.`,
      cite: '[IMAX3012.pdf, s. 4, 9]',
      check: { status: 'verified', note: String.raw`IMAX3012 s. 4, Def. 0.3 (sum) og geometrisk form (skrevet med $\mathbf{u},\mathbf{v}$); s. 9: $\mathbf{v}\cdot\mathbf{w}=0$ ved vinkelrette.` },
    },
    {
      id: 'det', label: 'Determinant, 2×2 og 3×3 (Sarrus)',
      tex: String.raw`\begin{vmatrix}a&b\\c&d\end{vmatrix}=ad-bc,\qquad \det A=a_{11}a_{22}a_{33}+a_{12}a_{23}a_{31}+a_{13}a_{21}a_{32}-a_{13}a_{22}a_{31}-a_{11}a_{23}a_{32}-a_{12}a_{21}a_{33}`,
      vars: [{ sym: String.raw`a_{ij}`, desc: 'element i rad $i$, kolonne $j$' }],
      note: String.raw`Sarrus gjelder bare for $3\times3$.`,
      cite: '[Forelesning1.pdf, lysbilde 9–10; IMAX3012.pdf, s. 4]',
      check: { status: 'verified', note: 'Forelesning1 lysbilde «Sarrus’ regel» har den eksplisitte 6-ledds formelen; IMAX3012 s. 4 har 2×2-formelen og Sarrus kun grafisk.' },
    },
    {
      id: 'cross', label: 'Vektorprodukt (kryssprodukt)',
      tex: String.raw`\va{\mathbf{a}}\times\vb{\mathbf{b}}=\begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\\va{a_1}&\va{a_2}&\va{a_3}\\\vb{b_1}&\vb{b_2}&\vb{b_3}\end{vmatrix},\qquad |\va{\mathbf{a}}\times\vb{\mathbf{b}}|=\sin(\vd{\alpha})\,|\va{\mathbf{a}}|\,|\vb{\mathbf{b}}|`,
      vars: [
        { sym: String.raw`\va{\mathbf{a}},\vb{\mathbf{b}}`, desc: String.raw`vektorer i $\mathbb{R}^3$` },
        { sym: String.raw`\mathbf{i},\mathbf{j},\mathbf{k}`, desc: 'standardbasis' },
        { sym: String.raw`\vd{\alpha}`, desc: String.raw`vinkel mellom $\mathbf{a}$ og $\mathbf{b}$` },
      ],
      note: String.raw`Bare i $\mathbb{R}^3$. Retningen følger høyrehåndsregelen, så $\mathbf{b}\times\mathbf{a}=-(\mathbf{a}\times\mathbf{b})$.`,
      cite: '[IMAX3012.pdf, s. 5; Forelesning1.pdf, lysbilde 11]',
      check: { status: 'verified', note: String.raw`IMAX3012 s. 5, Def. 0.4 (determinant) og $|\mathbf{u}\times\mathbf{v}|=\sin(\alpha)|\mathbf{u}||\mathbf{v}|$; samme i Forelesning1.` },
    },
    {
      id: 'plane', label: 'Likningen for et plan',
      tex: String.raw`\vc{\mathbf{n}}\cdot\overrightarrow{\ve{P_0}P}=\vc{a}(x-\ve{x_0})+\vc{b}(y-\ve{y_0})+\vc{c}(z-\ve{z_0})=0\iff \vc{a}x+\vc{b}y+\vc{c}z=\vf{d},\quad \vf{d}=\vc{a}\ve{x_0}+\vc{b}\ve{y_0}+\vc{c}\ve{z_0}`,
      vars: [
        { sym: String.raw`\ve{P_0}=(\ve{x_0},\ve{y_0},\ve{z_0})`, desc: 'kjent punkt i planet' },
        { sym: String.raw`P=(x,y,z)`, desc: 'vilkårlig punkt i planet' },
        { sym: String.raw`\vc{\mathbf{n}}=(\vc{a},\vc{b},\vc{c})^\top`, desc: 'normalvektor' },
        { sym: String.raw`\vf{d}`, desc: 'konstant bestemt av $P_0$' },
      ],
      cite: '[IMAX3012.pdf, s. 13, Definisjon 0.9]',
      check: { status: 'verified', note: 'IMAX3012 s. 13, Definisjon 0.9, identisk.' },
    },
    {
      id: 'normal', label: 'Normalvektor fra to vektorer i planet / flaten',
      tex: String.raw`\vc{\mathbf{n}}=\va{\mathbf{u}}\times\vb{\mathbf{v}},\qquad \vc{\mathbf{N}}=\va{\mathbf{r}_u}\times\vb{\mathbf{r}_v}`,
      vars: [
        { sym: String.raw`\va{\mathbf{u}},\vb{\mathbf{v}}`, desc: String.raw`to vektorer i planet, f.eks. $\overrightarrow{AB},\overrightarrow{AC}$` },
        { sym: String.raw`\va{\mathbf{r}_u},\vb{\mathbf{r}_v}`, desc: String.raw`partiellderiverte av flateparametriseringen $\mathbf{r}(u,v)$` },
      ],
      note: String.raw`Brukes når $\mathbf{n}$ ikke er gitt direkte. For flater er $\mathbf{N}$ normal til tangentplanet i punktet.`,
      cite: '[IMAX3012.pdf, s. 13, 69]',
      check: { status: 'verified', note: String.raw`IMAX3012 s. 13 (Bemerkning: $\mathbf{n}=\mathbf{u}\times\mathbf{v}$) og s. 69, Def. 1.17, lign. (1.13), der den heter $\mathbf{n}=\mathbf{r}_u\times\mathbf{r}_v$.` },
    },
  ],
}

// ---- 3D sketch helper: orthographic view, z up --------------------------------
function view({ az = 35, el = 22, s = 60, cx = 0, cy = 0 }) {
  const a = (az * Math.PI) / 180
  const e = (el * Math.PI) / 180
  return ([x, y, z]) => [
    cx + s * (-x * Math.sin(a) + y * Math.cos(a)),
    cy - s * (-x * Math.cos(a) * Math.sin(e) - y * Math.sin(a) * Math.sin(e) + z * Math.cos(e)),
  ]
}
// Same view, scaled and centered so that all `pts` fit in a w×h canvas.
function fitView({ az, el, pts, w, h, pad = 36 }) {
  const P1 = view({ az, el, s: 1 })
  const q = pts.map(P1)
  const xs = q.map((p) => p[0]), ys = q.map((p) => p[1])
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]
  const s = Math.min((w - 2 * pad) / (x1 - x0 || 1), (h - 2 * pad) / (y1 - y0 || 1))
  return view({ az, el, s, cx: w / 2 - (s * (x0 + x1)) / 2, cy: h / 2 - (s * (y0 + y1)) / 2 })
}
const add = (p, q, k = 1) => [p[0] + k * q[0], p[1] + k * q[1], p[2] + k * q[2]]
const poly = (P, pts) => pts.map((p) => P(p).join(',')).join(' ')
function Arrow3({ P, from, vec, k = 1, t, dashed, label, lx = 8, ly = -6 }) {
  const [x1, y1] = P(from)
  const [x2, y2] = P(add(from, vec, k))
  return (
    <g>
      <Arrow x1={x1} y1={y1} x2={x2} y2={y2} t={t} dashed={dashed} />
      {label && <Label x={x2 + lx} y={y2 + ly} t={t} anchor="start">{label}</Label>}
    </g>
  )
}
const fill = (t, pct = 14) => ({ fill: `color-mix(in srgb, ${tone(t)} ${pct}%, transparent)`, stroke: tone(t), strokeWidth: 1.5 })

// ---- Visual 1: plane from point + normal --------------------------------------
function PlaneSketch() {
  const P = fitView({ az: 30, el: 24, w: 460, h: 300, pts: [[-1.4, -1.8, 0], [1.4, -1.8, 0], [1.4, 1.9, 0], [-1.4, 1.9, 0], [0.2, -0.6, 2.1]] })
  const P0 = [0.2, -0.6, 0]
  const Pp = [-0.3, 1.1, 0]
  const n = [0, 0, 1.9]
  const d = [Pp[0] - P0[0], Pp[1] - P0[1], 0]
  const dl = Math.hypot(d[0], d[1])
  const ud = [d[0] / dl, d[1] / dl, 0]
  const e = 0.22
  const sq = [P0, add(P0, ud, e), add(add(P0, ud, e), [0, 0, e]), add(P0, [0, 0, e])]
  return (
    <Svg w={460} h={300} label="Plan bestemt av punktet P0 og normalvektoren n">
      <polygon points={poly(P, [[-1.4, -1.8, 0], [1.4, -1.8, 0], [1.4, 1.9, 0], [-1.4, 1.9, 0]])} style={fill('topic', 12)} />
      <polyline points={poly(P, sq.slice(1))} style={{ fill: 'none', stroke: tone('ink'), strokeWidth: 1.5 }} />
      <Arrow3 P={P} from={P0} vec={d} t="ink" />
      <Arrow3 P={P} from={P0} vec={n} t="var-c" label="n" />
      <circle cx={P(P0)[0]} cy={P(P0)[1]} r={4} style={{ fill: tone('var-e') }} />
      <circle cx={P(Pp)[0]} cy={P(Pp)[1]} r={4} style={{ fill: tone('ink') }} />
      <Label x={P(P0)[0] - 10} y={P(P0)[1] + 22} t="var-e" anchor="end">P₀</Label>
      <Label x={P(Pp)[0] + 8} y={P(Pp)[1] + 20} anchor="start">P</Label>
      <Label x={(P(P0)[0] + P(Pp)[0]) / 2} y={(P(P0)[1] + P(Pp)[1]) / 2 + 24}>P₀P</Label>
    </Svg>
  )
}

// ---- Visual 2: Sarrus' rule ----------------------------------------------------
function SarrusSketch() {
  const cols = 5, dx = 66, dy = 54, x0 = 50, y0 = 50
  const cell = (r, c) => [x0 + c * dx, y0 + r * dy]
  const name = (r, c) => `a${'₁₂₃'[r]}${'₁₂₃'[c % 3]}`
  const plus = [0, 1, 2].map((c) => [cell(0, c), cell(2, c + 2)])
  const minus = [0, 1, 2].map((c) => [cell(2, c), cell(0, c + 2)])
  const shrink = ([[ax, ay], [bx, by]]) => {
    const k = 0.16
    return [ax + (bx - ax) * k, ay + (by - ay) * k, bx - (bx - ax) * k, by - (by - ay) * k]
  }
  return (
    <Svg w={364} h={210} label="Sarrus' regel: kolonne 1 og 2 gjentatt til høyre, diagonaler">
      <rect x={x0 + 2.5 * dx} y={y0 - 34} width={2 * dx} height={2 * dy + 56} rx={8}
        style={{ fill: `color-mix(in srgb, ${tone('muted')} 10%, transparent)`, stroke: 'none' }} />
      {plus.map((p, i) => { const [a, b, c, d] = shrink(p); return <Arrow key={`p${i}`} x1={a} y1={b - 6} x2={c} y2={d - 6} t="ink" head={8} /> })}
      {minus.map((p, i) => { const [a, b, c, d] = shrink(p); return <Arrow key={`m${i}`} x1={a} y1={b - 6} x2={c} y2={d - 6} t="muted" dashed head={8} /> })}
      {[0, 1, 2].map((r) => Array.from({ length: cols }, (_, c) => (
        <text key={`${r}${c}`} x={cell(r, c)[0]} y={cell(r, c)[1]} textAnchor="middle" className="svg-label"
          style={{ fill: tone(c > 2 ? 'muted' : 'ink'), stroke: 'var(--surface)', strokeWidth: 5, paintOrder: 'stroke' }}>
          {name(r, c)}
        </text>
      )))}
      <Label x={x0 + 2 * dx} y={y0 + 2 * dy + 46} t="muted" size={13}>heltrukket = +   ·   stiplet = −</Label>
    </Svg>
  )
}

// ---- Visual 3: geometry of the cross product -----------------------------------
function CrossSketch() {
  const P = fitView({ az: 32, el: 20, w: 420, h: 330, pad: 44, pts: [[0, 0, 0], [1.7, 0.4, 0], [1.7, 2.7, 0], [0, 2.3, 0], [0, 0, 2.3], [0, 0, -1.2], [0, -0.6, 1.35]] })
  const O = [0, 0, 0]
  const u = [1.7, 0.4, 0]
  const v = [0, 2.3, 0]
  const w = [0, 0, 2.1] // u × v points up (drawn shorter than true length)
  const arc = Array.from({ length: 13 }, (_, i) => {
    const a0 = Math.atan2(u[1], u[0]), a1 = Math.PI / 2
    const t = a0 + ((a1 - a0) * i) / 12
    return [0.55 * Math.cos(t), 0.55 * Math.sin(t), 0]
  })
  const ring = Array.from({ length: 25 }, (_, i) => {
    const t = (-0.2 + (1.55 * Math.PI * i) / 24)
    return [0.32 * Math.cos(t), 0.32 * Math.sin(t), 1.35]
  })
  const [rx, ry] = P(ring[ring.length - 1])
  const [qx, qy] = P(ring[ring.length - 3])
  return (
    <Svg w={420} h={330} label="u og v, parallellogrammet de spenner ut, og u×v og v×u">
      <polygon points={poly(P, [O, u, add(u, v), v])} style={fill('topic', 16)} />
      <Arrow3 P={P} from={O} vec={u} t="var-a" label="u" lx={-18} ly={18} />
      <Arrow3 P={P} from={O} vec={v} t="var-b" label="v" lx={6} ly={18} />
      <polyline points={poly(P, arc)} style={{ fill: 'none', stroke: tone('var-d'), strokeWidth: 2 }} />
      <Label x={P(arc[6])[0] + 4} y={P(arc[6])[1] + 20} t="var-d">α</Label>
      <Arrow3 P={P} from={O} vec={w} t="var-c" label="u × v" />
      <Arrow3 P={P} from={O} vec={[0, 0, -1.0]} t="var-c" dashed label="v × u" lx={-52} ly={14} />
      <polyline points={poly(P, ring)} style={{ fill: 'none', stroke: tone('muted'), strokeWidth: 1.5 }} />
      <Arrow x1={qx} y1={qy} x2={rx} y2={ry} t="muted" head={8} />
      <Label x={P([0, 0, 1.35])[0] - 30} y={P([0, 0, 1.35])[1] - 2} t="muted" anchor="end" size={12}>høyrehånd</Label>
      <Label x={P([1.1, 1.75, 0])[0]} y={P([1.1, 1.75, 0])[1] + 5} size={13}>areal</Label>
    </Svg>
  )
}

// ---- Visual 4: tangent vectors and normal on z = x² + y² at (1,1,2) ---------------
function TangentSketch() {
  const P = fitView({ az: -100, el: 52, w: 460, h: 360, pad: 30, pts: [[0.2, 0.2, 0.08], [1.6, 0.2, 2.6], [0.2, 1.6, 2.6], [1.6, 1.6, 5.12], [0, 0, 2.55]] })
  const f = (x, y) => x * x + y * y
  const lines = []
  for (let i = 0; i <= 6; i++) {
    const a = 0.2 + (i * 1.4) / 6
    lines.push(Array.from({ length: 15 }, (_, j) => { const b = 0.2 + (j * 1.4) / 14; return [a, b, f(a, b)] }))
    lines.push(Array.from({ length: 15 }, (_, j) => { const b = 0.2 + (j * 1.4) / 14; return [b, a, f(b, a)] }))
  }
  const sc = 0.55
  const Q = [1, 1, 2]
  const pl = (x, y) => [x, y, 2 * x + 2 * y - 2]
  return (
    <Svg w={460} h={360} label="Flaten z = x² + y² med tangentvektorer og normal i (1,1,2)">
      {lines.map((l, i) => <polyline key={i} points={poly(P, l)} style={{ fill: 'none', stroke: tone('muted'), strokeWidth: 1, opacity: 0.55 }} />)}
      <polygon points={poly(P, [pl(0.55, 0.55), pl(1.45, 0.55), pl(1.45, 1.45), pl(0.55, 1.45)])} style={fill('topic', 22)} />
      <Arrow3 P={P} from={Q} vec={[1, 0, 2]} k={sc} t="var-a" label="rᵤ" lx={-26} ly={4} />
      <Arrow3 P={P} from={Q} vec={[0, 1, 2]} k={sc} t="var-b" label="rᵥ" />
      <Arrow3 P={P} from={Q} vec={[-2, -2, 1]} k={sc} t="var-c" label="N" />
      <circle cx={P(Q)[0]} cy={P(Q)[1]} r={4} style={{ fill: tone('ink') }} />
      <Label x={P(Q)[0] + 10} y={P(Q)[1] + 22} anchor="start" size={13}>(1, 1, 2)</Label>
    </Svg>
  )
}

// ---- Interactive: r(u,v) = (v cos u, v sin u, v²/2) with r_u, r_v, N ----------------
const V_MIN = Math.sqrt(3), V_MAX = 2 * Math.sqrt(2)
const r = (u, v) => [v * Math.cos(u), v * Math.sin(u), (v * v) / 2]
const f2 = (x) => (Math.abs(x) < 5e-3 ? '0' : x.toFixed(2))
const ARROW_K = 0.35
const SURF_PTS = (() => {
  const pts = []
  for (let i = 0; i <= 12; i++) for (let j = 0; j <= 6; j++) {
    const u = (i * Math.PI) / 12, v = V_MIN + ((V_MAX - V_MIN) * j) / 6
    const Q = r(u, v)
    pts.push(Q, add(Q, [v * v * Math.cos(u), v * v * Math.sin(u), -v], ARROW_K), add(Q, [Math.cos(u), Math.sin(u), v], ARROW_K))
  }
  return pts
})()
const FIT_SURFACE = fitView({ az: 20, el: 24, w: 520, h: 380, pad: 24, pts: SURF_PTS })
function SurfaceNormal() {
  const [u, setU] = useState(Math.PI / 3)
  const [v, setV] = useState(2.2)
  const mesh = []
  for (let i = 0; i <= 8; i++) {
    const uu = (i * Math.PI) / 8
    mesh.push(Array.from({ length: 10 }, (_, j) => r(uu, V_MIN + ((V_MAX - V_MIN) * j) / 9)))
  }
  for (let j = 0; j <= 4; j++) {
    const vv = V_MIN + ((V_MAX - V_MIN) * j) / 4
    mesh.push(Array.from({ length: 25 }, (_, i) => r((i * Math.PI) / 24, vv)))
  }
  const ru = [-v * Math.sin(u), v * Math.cos(u), 0]
  const rv = [Math.cos(u), Math.sin(u), v]
  const N = [v * v * Math.cos(u), v * v * Math.sin(u), -v]
  const nN = v * Math.sqrt(v * v + 1)
  const Q = r(u, v)
  const k = ARROW_K
  const P = FIT_SURFACE
  const sliders = [
    { key: 'u', label: String.raw`$u$`, min: 0, max: Math.PI, val: u, set: setU, shown: f2(u) },
    { key: 'v', label: String.raw`$v$`, min: V_MIN, max: V_MAX, val: v, set: setV, shown: f2(v) },
  ]
  return (
    <Diagram
      title={String.raw`Flaten $\mathbf{r}(u,v)=(v\cos u,\ v\sin u,\ \tfrac12v^2)$ med $\mathbf{r}_u$, $\mathbf{r}_v$ og $\mathbf{N}$`}
      caption={String.raw`Slidere: $u\in[0,\pi]$ og $v\in[\sqrt3,\,2\sqrt2]$, verdiene fra H2025 oppgave 11. Pilene er tegnet i felles skala ×${k}.`}
      cite="[Høst2025_IMAA3012_LF.pdf, s. 7–8]"
    >
      <div style={{ width: '100%' }}>
      <div className="plot-controls">
        {sliders.map((s) => (
          <label key={s.key}>
            <span className="plot-param"><T text={s.label} /> = <strong>{s.shown}</strong></span>
            <input type="range" min={s.min} max={s.max} step={(s.max - s.min) / 200} value={s.val}
              onChange={(e) => s.set(Number(e.target.value))} />
          </label>
        ))}
      </div>
      <Columns>
        <Svg w={520} h={380} label="Parametrisk flate med tangentvektorer og normalvektor i valgt punkt">
          {mesh.map((l, i) => <polyline key={i} points={poly(P, l)} style={{ fill: 'none', stroke: tone('muted'), strokeWidth: 1, opacity: 0.55 }} />)}
          <Arrow3 P={P} from={Q} vec={ru} k={k} t="var-a" label="rᵤ" />
          <Arrow3 P={P} from={Q} vec={rv} k={k} t="var-b" label="rᵥ" />
          <Arrow3 P={P} from={Q} vec={N} k={k} t="var-c" label="N" />
          <circle cx={P(Q)[0]} cy={P(Q)[1]} r={4} style={{ fill: tone('ink') }} />
        </Svg>
        <div>
          <p><V c="a"><M>{String.raw`\mathbf{r}_u`}</M></V> <M>{String.raw`=(${f2(ru[0])},\ ${f2(ru[1])},\ ${f2(ru[2])})`}</M></p>
          <p><V c="b"><M>{String.raw`\mathbf{r}_v`}</M></V> <M>{String.raw`=(${f2(rv[0])},\ ${f2(rv[1])},\ ${f2(rv[2])})`}</M></p>
          <p><V c="c"><M>{String.raw`\mathbf{N}`}</M></V> <M>{String.raw`=(${f2(N[0])},\ ${f2(N[1])},\ ${f2(N[2])})`}</M></p>
          <p><M>{String.raw`\|\mathbf{N}\|=v\sqrt{v^2+1}=${f2(nN)}`}</M></p>
        </div>
      </Columns>
      </div>
    </Diagram>
  )
}

const Cites = ({ c }) => <Cite>{c}</Cite>

export default function Page() {
  return (
    <>
      <Section kind="intuition" title="Prikk måler likhet, kryss lager en normal">
        <MentalModel>
          <p><T text={String.raw`Skalarproduktet måler hvor mye to vektorer peker i samme retning: det er $\cos(\vd{\alpha})|\va{\mathbf{u}}||\vb{\mathbf{v}}|$, så det blir null nøyaktig når vektorene står vinkelrett på hverandre.`} /> <Cites c="[IMAX3012.pdf, s. 4, 9]" /></p>
          <p><T text={String.raw`Kryssproduktet gjør det motsatte. Det lager en ny vektor som står vinkelrett på begge, med lengde $\sin(\vd{\alpha})|\va{\mathbf{u}}||\vb{\mathbf{v}}|$, altså arealet av parallellogrammet de spenner ut, og med retning gitt av høyrehåndsregelen.`} /> <Cites c="[IMAX3012.pdf, s. 5, 30]" /></p>
          <p><T text={String.raw`Et plan er alle punkter $P$ der $\overrightarrow{\ve{P_0}P}$ står vinkelrett på normalvektoren, så planlikningen er bare $\overrightarrow{\ve{P_0}P}\cdot\vc{\mathbf{n}}=0$.`} /> <Cites c="[IMAX3012.pdf, s. 12]" /> <T text={String.raw`Har du to vektorer i planet i stedet for $\vc{\mathbf{n}}$, gir kryssproduktet deg $\vc{\mathbf{n}}$.`} /> <Cites c="[IMAX3012.pdf, s. 13]" /></p>
          <p><T text={String.raw`På eksamen dukker dette opp igjen og igjen som $\vc{\mathbf{N}}=\va{\mathbf{r}_u}\times\vb{\mathbf{r}_v}$ for parametriske flater, enten for å finne areal ($\|\vc{\mathbf{N}}\|$) eller fluks (retningen til $\vc{\mathbf{N}}$).`} /> <Cites c="[Høst2025_IMAA3012_LF.pdf, s. 8; 26Kont_IMAx3012_LF.pdf, s. 10]" /></p>
        </MentalModel>
      </Section>

      <Section kind="definition" title="Begreper">
        <Columns>
          <Def term={String.raw`$\mathbb{R}^n$`} cite="[IMAX3012.pdf, s. 3; Forelesning1.pdf, lysbilde 6]">
            {String.raw`$\{(v_1,\dots,v_n): v_1,\dots,v_n\in\mathbb{R}\}$. Vektorer skrives med fet skrift ($\mathbf{v},\mathbf{w}$), og funksjoner med verdier i $\mathbb{R}^n$, $n>1$, skrives $\mathbf{F},\mathbf{f}$.`}
          </Def>
          <Def term="Transponering" cite="[IMAX3012.pdf, s. 3; Forelesning1.pdf, lysbilde 6]">
            {String.raw`$(x_1,\dots,x_n)^\top$ er kolonnevektoren med de samme elementene. Vektorer skrives som regel som radvektorer av plasshensyn.`}
          </Def>
          <Def term="Standardbasis" cite="[IMAX3012.pdf, s. 3–4; Forelesning1.pdf, lysbilde 7]">
            {String.raw`$\mathbf{i}=(1,0)^\top$, $\mathbf{j}=(0,1)^\top$ i $\mathbb{R}^2$, og $\mathbf{i},\mathbf{j},\mathbf{k}$ i $\mathbb{R}^3$.`}
          </Def>
        </Columns>
        <Columns>
          <Def term="Skalarprodukt (prikkprodukt)" cite="[IMAX3012.pdf, s. 4; Forelesning1.pdf, lysbilde 8]">
            {String.raw`$\va{\mathbf{v}}\cdot\vb{\mathbf{w}}=\sum_i \va{v_i}\vb{w_i}=\cos(\vd{\alpha})|\va{\mathbf{v}}||\vb{\mathbf{w}}|$. Resultatet er et **tall**.`}
          </Def>
          <Def term="Ortogonalitet" cite="[IMAX3012.pdf, s. 9]">
            {String.raw`$\va{\mathbf{v}}\perp\vb{\mathbf{w}}\iff\va{\mathbf{v}}\cdot\vb{\mathbf{w}}=0$.`}
          </Def>
        </Columns>

        <Columns>
          <Diagram title="Sarrus' regel" cite="[Forelesning1.pdf, lysbilde 10; IMAX3012.pdf, s. 4]"
            caption={String.raw`Kolonne 1 og 2 gjentatt til høyre. Ned mot høyre (heltrukket, rød i kilden): $+a_{11}a_{22}a_{33}+a_{12}a_{23}a_{31}+a_{13}a_{21}a_{32}$. Opp mot høyre (stiplet, blå i kilden): $-a_{13}a_{22}a_{31}-a_{11}a_{23}a_{32}-a_{12}a_{21}a_{33}$.`}>
            <SarrusSketch />
          </Diagram>
          <Def term="Determinant" cite="[IMAX3012.pdf, s. 4; Forelesning1.pdf, lysbilde 9–10]">
            {String.raw`$2\times2$ regnes som $ad-bc$, og $3\times3$ med Sarrus' regel.`}
          </Def>
        </Columns>

        <Columns>
          <Diagram title="Geometrien til kryssproduktet" cite="[IMAX3012.pdf, s. 5 (tekst; ingen figur), s. 30, Figur 1.6]"
            caption={String.raw`$\va{\mathbf{u}}$ og $\vb{\mathbf{v}}$ fra samme punkt med vinkelen $\vd{\alpha}$. $\vc{\mathbf{u}\times\mathbf{v}}$ står loddrett på begge (høyrehåndsregelen). Det skraverte parallellogrammet har areal $|\mathbf{u}\times\mathbf{v}|=\sin\alpha\,|\mathbf{u}||\mathbf{v}|$. Stiplet: $\mathbf{v}\times\mathbf{u}$ i motsatt retning.`}>
            <CrossSketch />
          </Diagram>
          <div>
            <Def term="Vektorprodukt (kryssprodukt)" cite="[IMAX3012.pdf, s. 5; Forelesning1.pdf, lysbilde 11]">
              {String.raw`$\va{\mathbf{a}}\times\vb{\mathbf{b}}$ regnes som en determinant med $\mathbf{i},\mathbf{j},\mathbf{k}$ i første rad. Resultatet er en **vektor**, ortogonal på $\va{\mathbf{a}}$ og $\vb{\mathbf{b}}$ og orientert etter høyrehåndsregelen.`}
            </Def>
            <Def term="Kryssprodukt i 2D" cite="[IMAX3012.pdf, s. 5]">
              {String.raw`Egentlig bare definert i $\mathbb{R}^3$. $(a,b)^\top$ tolkes som $(a,b,0)^\top$, og produktet peker langs $z$-aksen.`}
            </Def>
          </div>
        </Columns>

        <Columns>
          <Diagram title="Planet bestemt av punkt og normalvektor" cite="[IMAX3012.pdf, s. 12, Figur 6]"
            caption={String.raw`$\overrightarrow{\ve{P_0}P}$ (svart) ligger i planet, og $\vc{\mathbf{n}}$ står vinkelrett på det: $\overrightarrow{\ve{P_0}P}\cdot\vc{\mathbf{n}}=0$.`}>
            <PlaneSketch />
          </Diagram>
          <Def term="Plan" cite="[IMAX3012.pdf, s. 12–13]">
            {String.raw`Bestemt av et punkt $\ve{P_0}=(\ve{x_0},\ve{y_0},\ve{z_0})$ og en normalvektor $\vc{\mathbf{n}}=(\vc{a},\vc{b},\vc{c})^\top$.`}
          </Def>
        </Columns>

        <Columns>
          <Diagram title="Tangentvektorer og normal på en flate" cite="[IMAX3012.pdf, s. 69, Figur 1.24; Forelesning28.pdf, Oppgave 30]"
            caption={String.raw`Flaten $z=x^2+y^2$ i punktet $(1,1,2)$. $\va{\mathbf{r}_u}=(1,0,2)$ og $\vb{\mathbf{r}_v}=(0,1,2)$ ligger i tangentplanet $z=2x+2y-2$ (halvgjennomsiktig), og $\vc{\mathbf{N}}=(-2,-2,1)$ står normalt på det.`}>
            <TangentSketch />
          </Diagram>
          <Def term="Normalvektor til parametrisk flate" cite="[Forelesning 14.pdf, «Case 2: flaten er parametrisert»; IMAX3012.pdf, s. 69]">
            {String.raw`$\vc{\mathbf{N}}=\va{\mathbf{r}_u}\times\vb{\mathbf{r}_v}$. Den er ikke nødvendigvis av lengde 1, og retningen bestemmer orienteringen.`}
          </Def>
        </Columns>
      </Section>

      <Section kind="equation" title="Formler">
        <Gap>kursmaterialet oppgir ingen enheter for dette temaet (ren geometri). Enhetskolonnen står derfor som «—».</Gap>
        <Eq id="dot" />
        <Eq id="det" />
        <Eq id="cross" />
        <Eq id="plane" />
        <Eq id="normal" />
        <SurfaceNormal />
        <Plot
          title={String.raw`$\|\mathbf{N}\|=v\sqrt{v^2+1}$ vokser med $v$`}
          caption={String.raw`Lengden avhenger bare av $v$, så normalen blir lengre utover. $v\in[\sqrt3,\,2\sqrt2]$ som i H2025 oppgave 11.`}
          cite="[Høst2025_IMAA3012_LF.pdf, s. 7–8]"
          x={{ min: V_MIN, max: V_MAX, label: 'v' }}
          y={{ label: '‖N‖', min: 0 }}
          series={[{ key: 'n', label: '‖N‖', fn: (vv) => vv * Math.sqrt(vv * vv + 1), t: 'var-c' }]}
          height={260}
        />
      </Section>

      <Section kind="example" title="Eksempler">
        <Example
          title="Eks. 0.5: planet gjennom tre punkter"
          cite="[IMAX3012.pdf, s. 13]"
          given={String.raw`Finn planet gjennom $A=(1,0,0)$, $B=(0,1,0)$, $C=(0,0,1)$.`}
          steps={[
            { title: 'To vektorer i planet', body: String.raw`$\va{\mathbf{u}}=\overrightarrow{AB}=(-1,1,0)^\top$ og $\vb{\mathbf{v}}=\overrightarrow{AC}=(-1,0,1)^\top$.` },
            { title: 'Normalvektor ved kryssprodukt', body: String.raw`$$\vc{\mathbf{n}}=\begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\-1&1&0\\-1&0&1\end{vmatrix}=(1\cdot1-0\cdot0)\mathbf{i}-\big((-1)\cdot1-0\cdot(-1)\big)\mathbf{j}+\big((-1)\cdot0-1\cdot(-1)\big)\mathbf{k}=(1,1,1)^\top$$` },
            { title: 'Planlikningen', body: String.raw`Med $\ve{P_0}=A$: $1(x-1)+1(y-0)+1(z-0)=0\iff x+y+z=1$.` },
            { title: 'Kontroll', body: String.raw`$A$, $B$ og $C$ oppfyller alle $x+y+z=1$. ✓` },
          ]}
        />
        <FadedExample
          title="H2025 oppgave 11a: normalvektor og lengden av den"
          cite="[Høst2025_IMAA3012_LF.pdf, s. 7–8]"
          given={String.raw`Flaten er $\mathbf{r}(u,v)=(v\cos u,\ v\sin u,\ \tfrac12v^2)$ for $0\le u\le\pi$, $\sqrt3\le v\le2\sqrt2$. Finn $\va{\mathbf{r}_u}$, $\vb{\mathbf{r}_v}$, $\vc{\mathbf{N}}=\va{\mathbf{r}_u}\times\vb{\mathbf{r}_v}$ og $\|\vc{\mathbf{N}}\|$.`}
          steps={[
            { body: String.raw`Deriver komponentvis med hensyn på $u$: $\va{\mathbf{r}_u}=(-v\sin u,\ v\cos u,\ 0)$.` },
            { body: String.raw`Deriver med hensyn på $v$. Svar: $\vb{\mathbf{r}_v}=(\cos u,\ \sin u,\ v)$.`, hidden: true },
            { body: String.raw`Sett opp $$\vc{\mathbf{N}}=\begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\-v\sin u&v\cos u&0\\\cos u&\sin u&v\end{vmatrix}.$$` },
            { body: String.raw`$\mathbf{i}$-komponenten. Svar: $v\cos u\cdot v-0\cdot\sin u=v^2\cos u$.`, hidden: true },
            { body: String.raw`$\mathbf{j}$-komponenten (husk minus foran). Svar: $-\big((-v\sin u)v-0\cdot\cos u\big)=v^2\sin u$.`, hidden: true },
            { body: String.raw`$\mathbf{k}$-komponenten. Svar: $(-v\sin u)\sin u-v\cos u\cos u=-v$.`, hidden: true },
            { body: String.raw`Altså er $\vc{\mathbf{N}}=v^2\cos u\,\mathbf{i}+v^2\sin u\,\mathbf{j}-v\,\mathbf{k}$.` },
            { body: String.raw`Regn ut $\|\vc{\mathbf{N}}\|$ og forenkle. Svar: $\sqrt{v^4(\cos^2u+\sin^2u)+v^2}=\sqrt{v^4+v^2}=v\sqrt{v^2+1}$ (siden $v>0$).`, hidden: true },
          ]}
        />
      </Section>

      <Section kind="trap" title="Eksamensfeller">
        <Trap title={String.raw`Minustegnet på $\mathbf{j}$-leddet`} cite="[IMAX3012.pdf, s. 13]">
          {String.raw`Kofaktorutviklingen gir $-(\dots)\mathbf{j}$, slik Eks. 0.5 viser eksplisitt. Glemmer du det, blir både normalvektoren og planet feil.`}
        </Trap>
        <Trap title="Kryssproduktet kan peke feil vei" cite="[26Kont_IMAx3012_LF.pdf, s. 10; Forelesning 14.pdf, «Bemerkning (lukkede flater)»]">
          {String.raw`I V2026-mai 12b ga $(\mathbf{r}_{\text{vegg}})_h\times(\mathbf{r}_{\text{vegg}})_\varphi$ en normal som pekte **inn** i sylinderen, så fortegnet måtte snus for å få utadrettet normal. Rekkefølgen i kryssproduktet bestemmer retningen. Sjekk i ett velvalgt punkt.`}
        </Trap>
        <Trap title="Rekkefølgen av faktorene" cite="[IMAX3012.pdf, s. 5, 105]">
          {String.raw`$\vb{\mathbf{r}_v}\times\va{\mathbf{r}_u}=-\va{\mathbf{r}_u}\times\vb{\mathbf{r}_v}$. Lengden er den samme (så arealet blir riktig), men fluksen får motsatt fortegn.`}
        </Trap>
        <Trap title="Skalar vs. vektor" cite="[26Kont_IMAx3012_LF.pdf, s. 4; Forelesning27.pdf, Løsning 6]">
          {'Prikkprodukt (og divergens) gir et tall, mens kryssprodukt (og curl) gir en vektor. Eksamensalternativer der en divergens er skrevet som vektor er «helt på jordet» ifølge LF.'}
        </Trap>
        <Trap title="Kryssprodukt i 2D" cite="[IMAX3012.pdf, s. 5]">
          {String.raw`Bare definert i $\mathbb{R}^3$, så legg til $0$ som tredje komponent.`}
        </Trap>
        <Trap title="Normalvektoren er sjelden gitt" cite="[IMAX3012.pdf, s. 13; Forelesning28.pdf, Løsning 30]">
          {String.raw`Oppgaver gir tre punkter eller en flate, og du må lage $\mathbf{n}$ selv med kryssprodukt.`}
        </Trap>
      </Section>
    </>
  )
}
