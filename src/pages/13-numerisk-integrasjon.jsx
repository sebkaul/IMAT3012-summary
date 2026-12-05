import { useState } from 'react'
import {
  Section, MentalModel, Def, Eq, Example, FadedExample, Trap, Gap, Columns, Cite,
  Diagram, Svg, Arrow, Label, M, T, tone,
} from '../components'

// Variable colors (one role each, the whole page):
//   a = n (subintervals per axis)   b = midpoints (xᵢ*, yⱼ*)   c = corners p, q, r (s) and edge vectors u, v (w)
//   d = avg (centroid of a triangle/tetrahedron)   e = ΔA / ΔV (piece size)

export const meta = {
  title: 'Numerisk integrasjon i Python – midtpunktregel, dblquad/tplquad og Delaunay-triangulering',
  topic: 'multiple-integraler',
  examWeight: {
    level: 'high',
    note: 'Delaunay-kode på 3 av 4 sett (V2026-feb 11, 9 poeng; V2026-mai 7; Prøve 2025 5); dblquad/tplquad/sympy i langsvar på alle 4 (H2025 11b–d, V2026-feb 13b–d, Prøve 2025 3); F27 oppg. 10, F28 oppg. 25',
  },
  // PageLayout renders examTasks as plain text, so math is written in Unicode here.
  examTasks: [
    'V2026-feb task 11a–c (9 p.): endre Delaunay-koden til (a) rektangelet [1,2]×[−1,1], (b) enhetsdisken og (c) en 3D-kube med f = x² + y² + z². [26KontFebruar_IMAx3012_LF.pdf, s. 11–13]',
    'V2026-mai task 7: les Delaunay-kode og avgjør hva som regnes ut. Svar: volum av sylinder med radius 1 og høyde 2. [26Kont_IMAx3012_LF.pdf, s. 4–5]',
    'Prøve 2025 task 5: utvid 2D-Delaunay til 3D for ∫₀^{2π} ∫₀² ∫₀⁴ r dz dr dθ (sylindervolum 16π), med punkter på randen i (b). [25Prove_IMAx3012_LF.pdf, s. 5–9]',
    'Prøve 2025 task 3a–c: sympy.integrate (71/210), dblquad (≈ 0.74717) og tplquad (≈ 0). [25Prove_IMAx3012_LF.pdf, s. 2–4]',
    'H2025 task 11b–d / V2026-feb task 13b–d: areal med sympy, tyngdepunkt eller treghetsmoment med dblquad, volum med tplquad. [Høst2025_IMAA3012_LF.pdf, s. 8–9; 26KontFebruar_IMAx3012_LF.pdf, s. 16–17]',
    'Prøve 2025 task 6: vektet gjennomsnitt av celledata med overlapp og hjørnevekter 0.075². GAP: oppgaven bygger på øving 3 (oppg. 12–13), som ikke ligger i prosjektet. [25Prove_IMAx3012_LF.pdf, s. 10–13]',
  ],
  buildsOn: ['03-integrasjon-og-polar-repetisjon', '04-dobbeltintegral-rektangel', '05-generelle-omrader', '09-trippelintegraler-kartesisk', '10-sylinderkoordinater'],
  usedIn: ['16-flateintegraler', '31-varmeligning-semidiskretisering'],
  sources: [
    '[IMAX3012.pdf, s. 40–42, 58–59]',
    '[Forelsening4.pdf, lysbilde 11–24 (Del 2)]',
    '[Forelesning7.pdf, lysbilde 7–18 (Del 2)]',
    '[formelarkpython.py]',
    '[Forelesning27.pdf, Løsning 10]',
    '[Forelesning28.pdf, Løsning 25]',
    '[26KontFebruar_IMAx3012_LF.pdf, s. 8, 11–13, 16–17]',
    '[26Kont_IMAx3012_LF.pdf, s. 4–5]',
    '[25Prove_IMAx3012_LF.pdf, s. 2–13]',
    '[Høst2025_IMAA3012_LF.pdf, s. 8–9]',
  ],
  questions: [
    { id: 'p1', kind: 'pretest',
      q: 'I hvilken rekkefølge tar funksjonen i `dblquad(f, a, b, g, h)` argumentene sine?',
      a: '`f(y, x)`: den indre variabelen først. `a, b` er de ytre grensene (for `x`), og `g, h` er grensefunksjonene for `y`. [Forelsening4.pdf, «scipy.integrate.dblquad: syntaks»; Forelesning27.pdf, Løsning 10]' },
    { id: 'p2', kind: 'pretest',
      q: String.raw`Hvor mye mindre blir feilen i midtpunktregelen når du dobler $n$?`,
      a: String.raw`Omtrent fire ganger mindre, fordi feilen er $O(1/n^2)$. [Forelsening4.pdf, «Nøyaktighet», «Konvergens»]` },
    { id: 'p3', kind: 'pretest',
      q: String.raw`Hva er arealet av en trekant med kantvektorer $\mathbf{u}$ og $\mathbf{v}$?`,
      a: String.raw`$\tfrac12\lvert\det[\mathbf{u}\ \mathbf{v}]\rvert$, som i koden er ${'`'}dA = np.abs(1/2*np.linalg.det(Muv))${'`'}. [26KontFebruar_IMAx3012_LF.pdf, s. 12]` },
    { id: 't1',
      q: String.raw`For hvilken $f$ gir midtpunktregelen eksakt svar for alle $n$: $3+x-2y$, $x^2$, $xy^2$ eller $e^{x+y}$?`,
      a: String.raw`$f=3+x-2y$. Lineære ledd integreres eksakt per rute. $x^2$ gir feilen $h^2/12$ per rute, og $e^{x+y}$ underestimeres fordi den er konveks. [Forelesning28.pdf, Løsning 25]` },
    { id: 't2',
      q: String.raw`Skriv ${'`'}tplquad${'`'}-kallet for $\iiint_Ty\,dV$ over tetraederet $0\le x\le1$, $0\le y\le1-x$, $0\le z\le1-x-y$.`,
      a: String.raw`${'`'}integrate.tplquad(lambda z,y,x: y, 0, 1, 0, lambda x: 1-x, 0, lambda x,y: 1-x-y)${'`'}, som skal gi $\tfrac1{24}$. [Forelesning7.pdf, «Eksempel: sjekk mot Eksempel 1.20»]` },
    { id: 't3',
      q: String.raw`En Delaunay-kode bruker ${'`'}pts${'`'} med tre kolonner, beholder punktene med $x^2+y^2<1$ og lar $z\in[0,2]$. Hva regnes ut med $f=1$?`,
      a: 'Volumet av en sylinder med radius 1 og høyde 2. [26Kont_IMAx3012_LF.pdf, s. 5]' },
    { id: 't4',
      q: String.raw`Hvilke linjer endres når 2D-Delaunay-koden skal integrere $x^2+y^2+z^2$ over $[0,1]^3$?`,
      a: '`rand(N,3)`; `s = pts[tri.simplices[:,3]]`; `avg = 1/4*(p+q+r+s)`; `z = avg[:,2]`; `w = s-p`; `Muv = column_stack((u,v,w)).reshape(n,3,3)`; `dA = abs(1/6*det(Muv))`. [26KontFebruar_IMAx3012_LF.pdf, s. 13]' },
    { id: 't5',
      q: 'Hvorfor brukes `r = R*np.sqrt(u)` når man trekker tilfeldige punkter i en sylinder?',
      a: 'For å få punktene uniformt fordelt over disken, slik kommentaren i LF sier («uniformt fordelt»). GAP: kildene forklarer ikke hvorfor √u gir uniform fordeling. [25Prove_IMAx3012_LF.pdf, s. 6]' },
  ],
  equations: [
    {
      id: 'midt', label: 'Midtpunktregelen (2D)',
      tex: String.raw`\iint_Rf\,dA\approx\sum_{i=1}^{\va{n}}\sum_{j=1}^{\va{m}}f(\vb{x_i^*},\vb{y_j^*})\,\Delta x\,\Delta y,\qquad\Delta x=\tfrac{b-a}{\va{n}},\ \Delta y=\tfrac{d-c}{\va{m}}`,
      vars: [
        { sym: String.raw`(\vb{x_i^*},\vb{y_j^*})`, desc: String.raw`midtpunktet i rute $(i,j)$`, unit: '—' },
        { sym: String.raw`\va{n},\va{m}`, desc: 'antall delintervaller per akse', unit: '—' },
      ],
      note: String.raw`Feilen er $O(1/n^2)$. I 3D har summen tre indekser og leddet $\Delta x\Delta y\Delta z$.`,
      cite: '[Forelsening4.pdf; Forelesning7.pdf, «Fra grenseverdi til midtpunktregel»]',
      check: { status: 'verified', note: 'Forelsening4, «Midtpunktregelen for dobbeltintegraler», identisk.' },
    },
    {
      id: 'det', label: 'Trekantareal og tetraedervolum',
      tex: String.raw`\ve{\Delta A}=\tfrac12\big\lvert\det[\vc{\mathbf{u}}\ \vc{\mathbf{v}}]\big\rvert,\qquad\ve{\Delta V}=\tfrac16\big\lvert\det[\vc{\mathbf{u}}\ \vc{\mathbf{v}}\ \vc{\mathbf{w}}]\big\rvert`,
      vars: [{ sym: String.raw`\vc{\mathbf{u}=q-p,\ \mathbf{v}=r-p,\ \mathbf{w}=s-p}`, desc: String.raw`kantvektorer fra hjørnet $p$`, unit: '—' }],
      cite: '[26KontFebruar_IMAx3012_LF.pdf, s. 12–13; 25Prove_IMAx3012_LF.pdf, s. 7]',
      check: { status: 'verified', note: 'LF V2026-feb s. 12: `dA = np.abs(1/2*np.linalg.det(Muv))`. 3D-varianten med 1/6 i oppg. 11c.' },
    },
    {
      id: 'delaunay', label: 'Delaunay-integralet',
      tex: String.raw`\iint_Df\,dA\approx\sum_{\text{trekanter}}f(\vd{\text{tyngdepunkt}})\,\ve{\Delta A},\qquad \vd{\text{tyngdepunkt}}=\tfrac13(\vc{p}+\vc{q}+\vc{r})`,
      vars: [{ sym: String.raw`\vc{p,q,r}`, desc: 'trekantens hjørner', unit: '—' }],
      note: String.raw`I 3D: tyngdepunkt $\tfrac14(p+q+r+s)$ og $\Delta V$ i stedet for $\Delta A$.`,
      cite: '[26KontFebruar_IMAx3012_LF.pdf, s. 8, 12–13]',
      check: { status: 'verified', note: 'LF V2026-feb s. 12: `avg = 1/3 * (p + q + r)` og `svar = np.sum(dA*f)`.' },
    },
  ],
}

// ---- 2D frame -------------------------------------------------------------------
function frame({ w, h, x: [x0, x1], y: [y0, y1], pad = 18, equal = true }) {
  const sx0 = (w - 2 * pad) / (x1 - x0), sy0 = (h - 2 * pad) / (y1 - y0)
  const sx = equal ? Math.min(sx0, sy0) : sx0, sy = equal ? sx : sy0
  const ox = w / 2 - (sx * (x0 + x1)) / 2, oy = h / 2 + (sy * (y0 + y1)) / 2
  return { P: ([x, y]) => [ox + sx * x, oy - sy * y], x0, x1, y0, y1 }
}
const pts = (F, list) => list.map((p) => F.P(p).join(',')).join(' ')
const line = (t, extra = {}) => ({ fill: 'none', stroke: tone(t), strokeWidth: 2, ...extra })
const area = (t, pct = 16) => ({ fill: `color-mix(in srgb, ${tone(t)} ${pct}%, transparent)`, stroke: 'none' })
const Txt = ({ F, p, children, t = 'ink', dx = 0, dy = 0, anchor = 'middle', size = 13 }) => {
  const [x, y] = F.P(p)
  return <Label x={x + dx} y={y + dy} t={t} anchor={anchor} size={size}>{children}</Label>
}
const Dot = ({ F, p, t = 'ink', r = 3.5 }) => { const [x, y] = F.P(p); return <circle cx={x} cy={y} r={r} style={{ fill: tone(t) }} /> }

// ---- Visual 1: grid with midpoints -------------------------------------------------
function MidGrid() {
  const F = frame({ w: 320, h: 250, x: [-0.3, 4.4], y: [-0.4, 3.2] })
  const a = 0, b = 4, c = 0, d = 3, n = 4, m = 3
  const cells = []
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) cells.push([i, j])
  return (
    <Svg w={320} h={250} label="Rektangelet [a,b]×[c,d] med rutenett og et midtpunkt i hver rute">
      {cells.map(([i, j]) => <polygon key={`${i}-${j}`} points={pts(F, [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]])} style={{ ...area('topic', i === 2 && j === 1 ? 35 : 10), stroke: tone('topic'), strokeWidth: 1 }} />)}
      {cells.map(([i, j]) => <Dot key={`d${i}-${j}`} F={F} p={[i + 0.5, j + 0.5]} t="var-b" />)}
      <Txt F={F} p={[2.5, 1.5]} t="var-b" dy={-8} size={11}>(xᵢ*, yⱼ*)</Txt>
      <Txt F={F} p={[2.5, 1]} dy={14} size={11}>Rᵢⱼ</Txt>
      <Txt F={F} p={[a, c]} t="muted" dy={16} size={12}>a</Txt>
      <Txt F={F} p={[b, c]} t="muted" dy={16} size={12}>b</Txt>
      <Txt F={F} p={[a, c]} t="muted" dx={-8} dy={4} anchor="end" size={12}>c</Txt>
      <Txt F={F} p={[a, d]} t="muted" dx={-8} dy={4} anchor="end" size={12}>d</Txt>
      <Txt F={F} p={[0.5, 3]} t="muted" dy={-6} size={11}>Δx</Txt>
      <Txt F={F} p={[4, 2.5]} t="muted" dx={6} anchor="start" size={11}>Δy</Txt>
    </Svg>
  )
}

// ---- Visual 2: convergence (log-log) ----------------------------------------------
function Convergence() {
  const W = 340, H = 270, pl = 54, pr = 14, pt = 28, pb = 40
  const sup = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '-': '⁻' }
  const pow = (b, k) => b + String(k).split('').map((ch) => sup[ch]).join('')
  const lx = (n) => Math.log2(n), ly = (e) => Math.log10(e)
  const X = (n) => pl + ((lx(n) - 1) / 6) * (W - pl - pr), Y = (e) => pt + ((0 - ly(e)) / 4) * (H - pt - pb)
  const data = [[2, 0.6667], [8, 0.0417], [32, 0.0026], [128, 0.00016]]
  const ref = (n) => 0.6667 * (2 / n) ** 2
  return (
    <Svg w={W} h={H} label="Log-log-plott av absolutt feil mot n, med referanselinje med stigning −2">
      {[0, -1, -2, -3, -4].map((k) => <g key={k}><polyline points={`${pl},${Y(10 ** k)} ${W - pr},${Y(10 ** k)}`} style={line('muted', { strokeWidth: 0.5, strokeDasharray: '2 4' })} /><Label x={pl - 6} y={Y(10 ** k) + 4} t="muted" anchor="end" size={11}>{pow(10, k)}</Label></g>)}
      {[1, 2, 3, 4, 5, 6, 7].map((k) => <Label key={k} x={X(2 ** k)} y={H - pb + 16} t="muted" size={11}>{pow(2, k)}</Label>)}
      <polyline points={`${pl},${H - pb} ${W - pr},${H - pb}`} style={line('muted', { strokeWidth: 1 })} />
      <polyline points={`${pl},${pt} ${pl},${H - pb}`} style={line('muted', { strokeWidth: 1 })} />
      <polyline points={`${X(2)},${Y(ref(2))} ${X(128)},${Y(ref(128))}`} style={line('muted', { strokeWidth: 1.5, strokeDasharray: '6 4' })} />
      <polyline points={data.map(([n, e]) => `${X(n)},${Y(e)}`).join(' ')} style={line('topic')} />
      {data.map(([n, e]) => <circle key={n} cx={X(n)} cy={Y(e)} r={4.5} style={{ fill: tone('topic') }} />)}
      <Label x={X(16)} y={Y(ref(16)) - 12} t="muted" anchor="start" size={11}>stigning −2</Label>
      <Label x={(W + pl) / 2} y={H - 6} t="var-a" size={12}>n</Label>
      <Label x={pl} y={pt - 12} t="muted" size={11}>feil</Label>
    </Svg>
  )
}

// ---- Visual 3: Delaunay triangulation (computed in the page, brute force) ----------
const DPTS = [[0.15, 0.2], [0.55, 0.85], [0.9, 0.35], [1.3, 0.7], [1.45, 0.1], [1.85, 0.55], [2.2, 0.9], [2.35, 0.25], [2.8, 0.6], [0.7, 0.05]]
function delaunay(P) {
  const tris = []
  const n = P.length
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) for (let k = j + 1; k < n; k++) {
    const [ax, ay] = P[i], [bx, by] = P[j], [cx, cy] = P[k]
    const d = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by))
    if (Math.abs(d) < 1e-12) continue
    const ux = ((ax * ax + ay * ay) * (by - cy) + (bx * bx + by * by) * (cy - ay) + (cx * cx + cy * cy) * (ay - by)) / d
    const uy = ((ax * ax + ay * ay) * (cx - bx) + (bx * bx + by * by) * (ax - cx) + (cx * cx + cy * cy) * (bx - ax)) / d
    const r2 = (ax - ux) ** 2 + (ay - uy) ** 2
    if (P.every((q, l) => l === i || l === j || l === k || (q[0] - ux) ** 2 + (q[1] - uy) ** 2 > r2 - 1e-12)) tris.push([i, j, k])
  }
  return tris
}
const DTRIS = delaunay(DPTS)
function DelaunayPlot() {
  const F = frame({ w: 380, h: 200, x: [-0.15, 3.15], y: [-0.2, 1.2] })
  const hi = DTRIS.find((t) => t.includes(3) && t.includes(5)) || DTRIS[0]
  const [p, q, r] = hi.map((i) => DPTS[i])
  const avg = [(p[0] + q[0] + r[0]) / 3, (p[1] + q[1] + r[1]) / 3]
  const [ax, ay] = F.P(avg)
  const arrow = (from, to, t) => { const [x1, y1] = F.P(from), [x2, y2] = F.P(to); return <Arrow x1={x1} y1={y1} x2={x2} y2={y2} t={t} head={7} /> }
  return (
    <Svg w={380} h={200} label="10 punkter i [0,3]×[0,1] forbundet til trekanter, med én trekant p, q, r, kantvektorene u og v og tyngdepunktet avg">
      <polygon points={pts(F, [[0, 0], [3, 0], [3, 1], [0, 1]])} style={line('muted', { strokeWidth: 1, strokeDasharray: '4 4' })} />
      {DTRIS.map((t, i) => <polygon key={i} points={pts(F, t.map((k) => DPTS[k]))} style={{ ...area('topic', 10), stroke: tone('topic'), strokeWidth: 1 }} />)}
      <polygon points={pts(F, [p, q, r])} style={{ ...area('topic', 35), stroke: tone('topic'), strokeWidth: 2 }} />
      {arrow(p, q, 'var-c')}
      {arrow(p, r, 'var-c')}
      {DPTS.map((d, i) => <Dot key={i} F={F} p={d} />)}
      <g stroke={tone('var-d')} strokeWidth={2.5}><line x1={ax - 5} y1={ay - 5} x2={ax + 5} y2={ay + 5} /><line x1={ax - 5} y1={ay + 5} x2={ax + 5} y2={ay - 5} /></g>
      <Txt F={F} p={p} t="var-c" dx={-6} dy={-6} anchor="end" size={12}>p</Txt>
      <Txt F={F} p={q} t="var-c" dx={6} dy={-6} anchor="start" size={12}>q</Txt>
      <Txt F={F} p={r} t="var-c" dx={6} dy={14} anchor="start" size={12}>r</Txt>
      <Txt F={F} p={avg} t="var-d" dx={8} dy={4} anchor="start" size={11}>avg</Txt>
      <Txt F={F} p={[3, 1]} t="muted" dy={-6} anchor="end" size={11}>[0,3]×[0,1]</Txt>
    </Svg>
  )
}

// ---- Visual 4: 2D → 3D code diff --------------------------------------------------
const DIFF = [
  ['pts = np.random.rand(N,2)', 'pts = np.random.rand(N,3)'],
  ['p, q, r = …simplices[:,0..2]', 'p, q, r, s = …simplices[:,0..3]'],
  ['avg = 1/3*(p+q+r)', 'avg = 1/4*(p+q+r+s)'],
  ['Muv = …reshape(n,2,2)', 'Muvw = …reshape(n,3,3)'],
  ['dA = np.abs(1/2*det(Muv))', 'dV = np.abs(1/6*det(Muvw))'],
]
function CodeDiff() {
  const cell = { padding: '6px 10px', fontFamily: 'var(--font-mono, monospace)', fontSize: 13, borderBottom: `1px solid ${tone('muted')}`, background: `color-mix(in srgb, ${tone('topic')} 10%, transparent)` }
  return (
    <div style={{ width: '100%', overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead><tr><th style={{ textAlign: 'left', padding: '4px 10px' }}>2D</th><th style={{ textAlign: 'left', padding: '4px 10px' }}>3D</th></tr></thead>
        <tbody>{DIFF.map(([a, b]) => <tr key={a}><td style={cell}>{a}</td><td style={cell}>{b}</td></tr>)}</tbody>
      </table>
    </div>
  )
}

// ---- Interactive: midpoint rule for h = 2 − x² − y² on [−1, 1]² -------------------
const NS = [2, 4, 8, 16, 32, 64, 128]
function MidpointSlider() {
  const [k, setK] = useState(0)
  const n = NS[k]
  const h = (x, y) => 2 - x * x - y * y
  const dx = 2 / n
  let sum = 0
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) sum += h(-1 + (i + 0.5) * dx, -1 + (j + 0.5) * dx) * dx * dx
  const exact = 16 / 3
  const F = frame({ w: 300, h: 300, x: [-1.2, 1.2], y: [-1.2, 1.2] })
  const shown = Math.min(n, 32)
  const ddx = 2 / shown
  return (
    <Diagram title={String.raw`Midtpunktregelen for $h(x,y)=2-x^2-y^2$ på $[-1,1]^2$`}
      caption={String.raw`Slider: $\va{n}\in\{2,4,8,16,32,64,128\}$. Fargen i hver rute er $h$ i midtpunktet. For $n>32$ tegnes rutenettet med 32 ruter per akse, men summen bruker $n$. Eksakt verdi er $\tfrac{16}3$, og kildens tabell gir $6.0000$, $5.3750$, $5.3359$ og $5.3335$ for $n=2,8,32,128$.`}
      cite="[Forelsening4.pdf, «Midtpunktregelen i Python», «Nøyaktighet»]">
      <div style={{ width: '100%' }}>
        <div className="plot-controls">
          <label><span className="plot-param"><M>{String.raw`\va{n}`}</M> = <strong>{n}</strong></span>
            <input type="range" min={0} max={NS.length - 1} step={1} value={k} onChange={(e) => setK(Number(e.target.value))} /></label>
        </div>
        <p style={{ textAlign: 'center' }}><M>{String.raw`\sum h(\vb{x_i^*},\vb{y_j^*})\,\Delta x\,\Delta y=${sum.toFixed(4)},\qquad \bigl|\,\text{feil}\,\bigr|=\bigl|${sum.toFixed(4)}-\tfrac{16}3\bigr|=${Math.abs(sum - exact).toFixed(5)}`}</M></p>
        <Svg w={300} h={300} label="Rutenett på [-1,1]² farget etter h i midtpunktet">
          {Array.from({ length: shown * shown }, (_, idx) => {
            const i = idx % shown, j = Math.floor(idx / shown)
            const x0 = -1 + i * ddx, y0 = -1 + j * ddx
            const v = h(x0 + ddx / 2, y0 + ddx / 2)
            return <polygon key={idx} points={pts(F, [[x0, y0], [x0 + ddx, y0], [x0 + ddx, y0 + ddx], [x0, y0 + ddx]])} style={{ ...area('topic', Math.round(8 + 30 * (v - 0.5))), stroke: tone('topic'), strokeWidth: shown > 16 ? 0.3 : 0.8 }} />
          })}
          {n <= 8 && Array.from({ length: n * n }, (_, idx) => <Dot key={`m${idx}`} F={F} p={[-1 + ((idx % n) + 0.5) * dx, -1 + (Math.floor(idx / n) + 0.5) * dx]} t="var-b" r={n <= 4 ? 4 : 2.5} />)}
          <Txt F={F} p={[-1, -1]} t="muted" dy={16} size={12}>−1</Txt>
          <Txt F={F} p={[1, -1]} t="muted" dy={16} size={12}>1</Txt>
        </Svg>
      </div>
    </Diagram>
  )
}

const C = ({ c }) => <Cite>{c}</Cite>
const Code = ({ children }) => <code>{children}</code>

export default function Page() {
  return (
    <>
      <Section kind="intuition" title="Riemannsum med endelig n, på tre måter">
        <MentalModel>
          <p><T text={String.raw`Numerisk integrasjon er Riemannsummen der du stopper på en endelig $\va{n}$ i stedet for å ta grensen. Del området i småbiter, evaluer $f$ i ett punkt per bit, gang med bitens størrelse og summer.`} /> <C c="[Forelsening4.pdf, «Repetisjon: dobbeltintegralet som grenseverdi»]" /> Kursets tre verktøy gjør dette på hver sin måte:</p>
          <ol>
            <li><T text={String.raw`**Midtpunktregelen på et gitter**:`} /> <Code>np.meshgrid</Code><T text=", rektangulære ruter, $f$ i midtpunktet. Den er enkel, men krever en boks, så andre former må maskeres eller transformeres." /> <C c="[Forelsening4.pdf; Forelesning7.pdf, «Hva med områder som ikke er bokser?»]" /></li>
            <li><Code>scipy.integrate.dblquad</Code>/<Code>tplquad</Code><T text=": ferdige og presise rutiner der du bare gir integrand og grenser. Fellen er argumentrekkefølgen." /> <C c="[Forelsening4.pdf; Forelesning7.pdf]" /></li>
            <li><T text="**Delaunay-triangulering**" /> (<Code>scipy.spatial.Delaunay</Code>)<T text={String.raw`: strø punkter i området og la Delaunay binde dem sammen til trekanter (2D) eller tetraedre (3D). Evaluer $f$ i tyngdepunktet til hver bit, og gang med arealet $\tfrac12\lvert\det\rvert$ eller volumet $\tfrac16\lvert\det\rvert$.`} /> <C c="[26KontFebruar_IMAx3012_LF.pdf, s. 12–13; 25Prove_IMAx3012_LF.pdf, s. 6–7]" /></li>
          </ol>
          <p><T text="Eksamen ber typisk om å **endre** en gitt kode: flytte eller skalere punktene til et nytt område, bytte integrand, eller gå fra 2D til 3D." /> <C c="[26KontFebruar_IMAx3012_LF.pdf, s. 11–13]" /></p>
        </MentalModel>
      </Section>

      <Section kind="definition" title="Begreper">
        <Columns>
          <Diagram title="Gitter med midtpunkter" cite="[Forelsening4.pdf, «Gitter for numerisk integrasjon»; IMAX3012.pdf, s. 42, Figur 1.13]"
            caption={String.raw`Rektangelet $[a,b]\times[c,d]$ med rutenett $\Delta x\times\Delta y$. Hver rute $R_{ij}$ har en prikk i midtpunktet $\vb{(x_i^*,y_j^*)}$.`}>
            <MidGrid />
          </Diagram>
          <div>
            <Def term="Midtpunktregelen (2D)" cite="[Forelsening4.pdf, «Midtpunktregelen»]">
              {String.raw`$\iint_Rf\,dA\approx\sum_{i,j}f(\vb{x_i^*},\vb{y_j^*})\Delta x\Delta y$, der $(x_i^*,y_j^*)$ er midtpunktet i hver rute.`}
            </Def>
            <Def term="Feilorden" cite="[Forelsening4.pdf, «Konvergens»; Forelesning7.pdf, «Konvergens»]">
              {String.raw`$O(1/n^2)$, en rett linje med stigning $-2$ i log-log-plott. I 3D koster hver dobling av $n$ $2^3=8$ ganger så mange punkter.`}
            </Def>
            <Def term={String.raw`Eksakt for lineære $f$`} cite="[Forelesning28.pdf, Løsning 25; Forelsening4.pdf, «Regneeksempel for hånd»]">
              {String.raw`Midtpunktregelen gir eksakt svar for $f=a+bx+cy$ (og for $f=xy$), fordi $x-x_i$ er odde om midtpunktet.`}
            </Def>
          </div>
        </Columns>
        <Columns>
          <Diagram title="Konvergens av midtpunktregelen" cite="[Forelsening4.pdf, «Konvergens: feil vs. antall gitterpunkter»]"
            caption={String.raw`Log-log: $\va{n}$ fra $2^1$ til $2^7$ mot absolutt feil. Datapunktene $(2,0.6667)$, $(8,0.0417)$, $(32,0.0026)$ og $(128,0.00016)$ ligger på referanselinjen med stigning $-2$.`}>
            <Convergence />
          </Diagram>
          <div>
            <Def term="np.meshgrid" cite="[Forelsening4.pdf, «NumPy: å lage et gitter»; Forelesning7.pdf, «NumPy: Indeksering»]">
              <p><T text="Lager 2D- eller 3D-koordinatmatriser fra 1D-vektorer. I 3D bør du bruke" /> <Code>indexing=&apos;ij&apos;</Code> <T text="så indeksene $(i,j,k)$ henger naturlig sammen." /></p>
            </Def>
            <Def term="Ikke-bokser" cite="[Forelesning7.pdf, «Hva med områder som ikke er bokser?»]">
              <p><T text="To strategier. (1) Masker gitteret, altså sett $f=0$ utenfor" /> (<Code>np.where</Code>)<T text=". (2) Bytt koordinatsystem først, som nesten alltid er å foretrekke." /></p>
            </Def>
            <Def term="sympy.integrate" cite="[formelarkpython.py]">
              <p><T text="Symbolsk, ett integral om gangen fra innerst til ytterst, for eksempel" /> <Code>sp.integrate(f, (y, 0, x))</Code>.</p>
            </Def>
          </div>
        </Columns>
        <Columns>
          <Def term="dblquad(f, a, b, g, h)" cite="[Forelsening4.pdf, «dblquad: syntaks»]">
            {String.raw`Beregner $\int_a^b\int_{g(x)}^{h(x)}f(y,x)\,dy\,dx$.`}
          </Def>
          <Def term="tplquad(f, a, b, g, h, u, v)" cite="[Forelesning7.pdf, «SciPy: tplquad», «OBS: rekkefølgen»]">
            <p><T text={String.raw`Beregner $\int_a^b\int_{g(x)}^{h(x)}\int_{u(x,y)}^{v(x,y)}f(z,y,x)\,dz\,dy\,dx$.`} /> <Code>f</Code> tar <Code>(z, y, x)</Code>, <Code>g, h</Code> tar <Code>x</Code>, og <Code>u, v</Code> tar <Code>(x, y)</Code>.</p>
          </Def>
        </Columns>
        <Columns>
          <Diagram title="Delaunay-triangulering av punkter" cite="[26KontFebruar_IMAx3012_LF.pdf, s. 8, 12]"
            caption={String.raw`10 punkter i $[0,3]\times[0,1]$ forbundet til trekanter (faste punkter her, triangulert i siden). Én trekant har hjørnene $\vc{p,q,r}$, kantvektorene $\vc{\mathbf u=q-p}$ og $\vc{\mathbf v=r-p}$, og tyngdepunktet $\vd{\texttt{avg}}$ (kryss). Trianguleringen dekker bare det **konvekse skallet** av punktene, ikke hele rektangelet (stiplet).`}>
            <DelaunayPlot />
          </Diagram>
          <div>
            <Def term="Delaunay-integrasjon (2D)" cite="[26KontFebruar_IMAx3012_LF.pdf, s. 8, 12]">
              <p><T text="Punktene" /> <Code>pts</Code> <T text="trianguleres, og hjørnene" /> <Code>p, q, r</Code> <T text="hentes med" /> <Code>pts[tri.simplices[:,k]]</Code><T text=". Deretter" /> <Code>avg = (p+q+r)/3</Code>, <Code>u = q-p</Code>, <Code>v = r-p</Code> <T text="og" /> <Code>dA = |½ det[u v]|</Code><T text=", som gir" /> <Code>svar = sum(dA*f(avg))</Code>.</p>
            </Def>
            <Def term="Delaunay-integrasjon (3D)" cite="[26KontFebruar_IMAx3012_LF.pdf, s. 13; 25Prove_IMAx3012_LF.pdf, s. 6–7]">
              <p><T text="Fire hjørner" /> <Code>p, q, r, s</Code>, <Code>avg = (p+q+r+s)/4</Code> <T text="og" /> <Code>dV = |det[u v w]|/6</Code>.</p>
            </Def>
          </div>
        </Columns>
        <Gap>Delaunay-metoden er ikke gjennomgått i forelesningslysbildene eller notatene i prosjektet. Den kjennes bare fra eksamenskoden og LF-ene (antakelig fra Jupyter-notatene eller en øving, som ikke er lastet opp).</Gap>
        <Diagram title="Fra 2D- til 3D-Delaunay-kode" cite="[26KontFebruar_IMAx3012_LF.pdf, s. 13]"
          caption="De fem linjene som endres når 2D-koden skal bli 3D.">
          <CodeDiff />
        </Diagram>
      </Section>

      <Section kind="equation" title="Formler">
        <Gap>kursmaterialet oppgir ingen enheter for numerisk integrasjon. Enhetskolonnen står derfor som «—».</Gap>
        <Eq id="midt" />
        <MidpointSlider />
        <Eq id="det" />
        <Eq id="delaunay" />
      </Section>

      <Section kind="example" title="Eksempler">
        <Example
          title={String.raw`Midtpunktregelen for hånd: $\iint_R(x+y)\,dA$, $R=[0,2]\times[0,2]$, med 2×2-gitter`}
          cite="[Forelsening4.pdf, «Regneeksempel for hånd»]"
          steps={[
            { body: String.raw`$\Delta x=\Delta y=1$. Midtpunktene er $(0.5,0.5)$, $(0.5,1.5)$, $(1.5,0.5)$, $(1.5,1.5)$.` },
            { body: String.raw`Funksjonsverdier: $1,\ 2,\ 2,\ 3$.` },
            { body: String.raw`Sum: $(1+2+2+3)\cdot(1\cdot1)=8$.` },
            { body: String.raw`Eksakt: $\int_0^2\int_0^2(x+y)\,dy\,dx=\int_0^2(2x+2)\,dx=8$.` },
            { body: String.raw`Midtpunktregelen er eksakt her fordi $f$ er lineær. For krumme funksjoner er den ikke det.` },
          ]}
        />
        <FadedExample
          title={String.raw`V2026-feb oppgave 11a: endre Delaunay-koden til å regne ut $\int_{-1}^1\int_1^2\sin(x^2+y^2)\,dx\,dy$`}
          cite="[26KontFebruar_IMAx3012_LF.pdf, s. 8, 11–12]"
          given={String.raw`Originalkoden har ${'`'}pts = np.random.rand(10,2)${'`'}, ${'`'}pts[:,0] *= 3.0${'`'} og ${'`'}f = x*x*y${'`'}, altså punkter i $[0,3]\times[0,1]$.`}
          steps={[
            { body: String.raw`Hvilket område trengs? Svar: $1\le x\le2$ og $-1\le y\le1$.`, hidden: true },
            { body: String.raw`Hvordan flytter du $x$-koordinatene fra $[0,1]$ til $[1,2]$? Svar: ${'`'}pts[:,0] += 1.0${'`'}, som erstatter ${'`'}*= 3.0${'`'}.`, hidden: true },
            { body: String.raw`Hvordan skalerer du $y$-koordinatene fra $[0,1]$ til $[-1,1]$? Svar: ${'`'}pts[:,1] = pts[:,1]*2.0 - 1.0${'`'} (ny linje).`, hidden: true },
            { body: String.raw`Hvilken linje bytter integranden? Svar: ${'`'}f = np.sin(x**2+y**2)${'`'}.`, hidden: true },
            { body: 'Resten (`Delaunay`, `avg`, `u`, `v`, `Muv`, `dA`, `svar`) er uendret.' },
            { body: String.raw`(11b) Hvordan integrerer du over enhetsdisken? Svar: skaler til $[-1,1]^2$ med ${'`'}pts = pts*2.0 - 1.0${'`'}, og fjern punktene utenfor med ${'`'}pts = pts[pts[:,0]**2 + pts[:,1]**2 <= 1]${'`'}.`, hidden: true },
          ]}
        />
      </Section>

      <Section kind="trap" title="Eksamensfeller">
        <Trap title={<><code>dblquad</code> kaller alltid <code>f(y, x)</code></>} cite="[Forelesning27.pdf, Løsning 10; Forelsening4.pdf, «OBS: rekkefølgen»]">
          <p><Code>lambda x, y:</Code> <T text="bytter rollene og gir stille et feil svar. Grensene må være **funksjoner**" /> (<Code>lambda x: x**2</Code>)<T text=", ikke uttrykk med en udefinert" /> <Code>x</Code><T text=". Snudde grenser gir motsatt fortegn." /></p>
        </Trap>
        <Trap title={<><code>tplquad</code>: to fallgruver samtidig</>} cite="[Forelesning7.pdf, «OBS: rekkefølgen på argumentene»]">
          <p><Code>f(z, y, x)</Code><T text=", og" /> <Code>u, v</Code> tar <Code>(x, y)</Code><T text=", ikke" /> <Code>(y, x)</Code>.</p>
        </Trap>
        <Trap title="Glemme Jacobien i numerikk" cite="[Høst2025_IMAA3012_LF.pdf, s. 9]">
          <p><T text="I sylinderkoordinater må integranden inneholde $r$. I LF-en er det" /> <Code>velt = lambda z,y,x: x</Code>.</p>
        </Trap>
        <Trap title="Funksjonen tar to argumenter, men bruker bare ett" cite="[26KontFebruar_IMAx3012_LF.pdf, s. 17]">
          <p><Code>lambda y,x: (y**3)*np.sqrt(1+y**2)</Code> <T text="er riktig selv om" /> <Code>x</Code> <T text="ikke inngår." /></p>
        </Trap>
        <Trap title="Delaunay dekker bare det konvekse skallet" cite="[25Prove_IMAx3012_LF.pdf, s. 7–9]">
          {'Tilfeldige punkter når ikke randen, så området blir underestimert. Prøve 2025 5b legger derfor inn punkter på topp, bunn og sidevegg. For ikke-konvekse områder blir det ekstra galt.'}
        </Trap>
        <Trap title="2D → 3D" cite="[26KontFebruar_IMAx3012_LF.pdf, s. 13]">
          <p><T text="Alle fem stedene må endres samtidig: dimensjon," /> <Code>s</Code>, <Code>/4</Code>, <Code>reshape(n,3,3)</Code> <T text="og" /> <Code>1/6</Code>.</p>
        </Trap>
        <Trap title="Gjenkjenne figuren fra koden" cite="[26Kont_IMAx3012_LF.pdf, s. 5]">
          <p><Code>pts</Code> <T text={String.raw`med 3 kolonner betyr 3D. Et filter $x^2+y^2<1$ med fri $z$ betyr sylinder, ikke kule.`} /></p>
        </Trap>
      </Section>
    </>
  )
}
