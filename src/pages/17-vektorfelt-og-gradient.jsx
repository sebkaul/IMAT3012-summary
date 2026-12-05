import { useState } from 'react'
import {
  Section, MentalModel, Def, Eq, Example, FadedExample, Trap, Gap, Columns, Cite,
  Diagram, Svg, Arrow, Label, M, T, tone,
} from '../components'

// Variable colors (one role each, the whole page):
//   a = f (scalar field)   b = F / ∇f (vector field arrows)   c = r(t) (streamline)   d = p₀ (start point)

export const meta = {
  title: 'Vektorfelt, nabla-operatoren, gradient og strømlinjer',
  topic: 'vektorfelt',
  examWeight: {
    level: 'medium',
    note: 'Gradienten ∇(xyz) inngår i flervalg på 3 av 4 sett (H2025 4, V2026-feb 4, V2026-mai 9); skisse/strømlinjer ikke spurt direkte; grunnlag for potensial (side 20)',
  },
  // PageLayout renders examTasks as plain text, so math is written in Unicode here.
  examTasks: [
    'H2025 task 4: F = yz i + xz j + xy k. Gjenkjenn at F = ∇(xyz), så curl er null og feltet konservativt. [Høst2025_IMAA3012_LF.pdf, s. 2–3]',
    'V2026-feb task 4 / V2026-mai task 9: F = ∇(xyz) i identitetsoppgaver med div og curl (se side 18). [26KontFebruar_IMAx3012_LF.pdf, s. 3; 26Kont_IMAx3012_LF.pdf, s. 6]',
    'Skisse av vektorfelt og strømlinjer er ikke spurt på noen av de fire settene.',
  ],
  buildsOn: ['02-partiellderiverte-og-nivakurver'],
  usedIn: ['18-divergens-curl-laplace', '19-linjeintegral-vektorfelt', '20-konservative-felt-potensial'],
  sources: [
    '[IMAX3012.pdf, s. 74–78]',
    '[Forelesning11.pdf, lysbilde 3–14, 28]',
    '[Forelesning12.pdf, «Et gradientfelt står normalt på nivåkurvene»]',
    '[Høst2025_IMAA3012_LF.pdf, s. 2–3]',
    '[26KontFebruar_IMAx3012_LF.pdf, s. 3]',
    '[26Kont_IMAx3012_LF.pdf, s. 6]',
  ],
  questions: [
    { id: 'p1', kind: 'pretest',
      q: 'Hva er forskjellen på et skalarfelt og et vektorfelt?',
      a: String.raw`Et skalarfelt tilordner et tall til hvert punkt, for eksempel $f(x,y,z)$. Et vektorfelt tilordner en vektor til hvert punkt, for eksempel hastigheten i en elv. [IMAX3012.pdf, s. 74; Forelesning11.pdf, lysbilde 3]` },
    { id: 'p2', kind: 'pretest',
      q: String.raw`Hva er $\nabla(xyz)$?`,
      a: String.raw`$yz\,\mathbf{i}+xz\,\mathbf{j}+xy\,\mathbf{k}$. [Høst2025_IMAA3012_LF.pdf, s. 3; 26Kont_IMAx3012_LF.pdf, s. 6]` },
    { id: 'p3', kind: 'pretest',
      q: String.raw`Hvilke to egenskaper har gradienten $\nabla f$?`,
      a: String.raw`Den peker i retningen der $f$ endrer seg mest, og den står ortogonalt på nivåkurvene til $f$. [IMAX3012.pdf, s. 76; Forelesning11.pdf, lysbilde 11]` },
    { id: 't1',
      q: String.raw`Skisser $\nabla f$ og nivåkurvene for $f=x^2+y^2$.`,
      a: String.raw`Nivåkurvene er sirkler med radius $\sqrt k$, og $\nabla f=2x\,\mathbf{i}+2y\,\mathbf{j}$ peker radielt utover, vinkelrett på sirklene. [IMAX3012.pdf, s. 76, Eks. 2.3]` },
    { id: 't2',
      q: String.raw`Hva er løsningen av $x'=y$, $y'=-\sin x$ med $x(0)=y(0)=0$?`,
      a: String.raw`Den konstante løsningen $\mathbf{r}(t)=(0,0)$, fordi feltet er null der (likevektstilstand). [Forelesning11.pdf, lysbilde 14; IMAX3012.pdf, s. 77]` },
    { id: 't3',
      q: String.raw`Er $\mathbf{F}=y\,\mathbf{i}+x\,\mathbf{j}$ en gradient? Av hvilken funksjon?`,
      a: String.raw`Ja, $\mathbf{F}=\nabla(xy)$. [IMAX3012.pdf, s. 77, Eks. 2.4]` },
    { id: 't4',
      q: 'Hvilke Python-kommandoer brukes til å plotte vektorfelt?',
      a: 'np.meshgrid og plt.quiver. [IMAX3012.pdf, s. 75]' },
  ],
  equations: [
    {
      id: 'nabla', label: 'Nabla og gradient',
      tex: String.raw`\nabla=\frac{\partial}{\partial x}\mathbf{i}+\frac{\partial}{\partial y}\mathbf{j}+\frac{\partial}{\partial z}\mathbf{k},\qquad\vb{\nabla \va{f}}=\frac{\partial \va{f}}{\partial x}\mathbf{i}+\frac{\partial \va{f}}{\partial y}\mathbf{j}+\frac{\partial \va{f}}{\partial z}\mathbf{k}`,
      vars: [
        { sym: String.raw`\va{f}`, desc: 'skalarfelt', unit: '—' },
        { sym: String.raw`\vb{\nabla f}`, desc: 'gradientfelt', unit: '—' },
      ],
      cite: '[IMAX3012.pdf, s. 75–76]',
      check: { status: 'verified', note: String.raw`IMAX3012 s. 75, Def. 2.2 ($\nabla:=\sum_i\frac{\partial}{\partial x_i}\mathbf{e}_i$, med 3D-formen) og s. 76, Def. 2.3 ($\operatorname{grad}f:=\nabla f=\sum_i\frac{\partial f}{\partial x_i}\mathbf{e}_i$). Samme innhold i 3D.` },
    },
    {
      id: 'stromlinje', label: 'Strømlinje (ODE-system)',
      tex: String.raw`\frac{d\vc{\mathbf{r}}}{dt}=\vb{\mathbf{F}}\big(\vc{\mathbf{r}(t)}\big),\qquad\vc{\mathbf{r}}(t_0)=\vd{\mathbf{p}_0}`,
      vars: [
        { sym: String.raw`\vc{\mathbf{r}(t)}`, desc: 'strømlinjen', unit: '—' },
        { sym: String.raw`\vd{\mathbf{p}_0}`, desc: 'startpunkt', unit: '—' },
      ],
      note: String.raw`I 2D: $x'=P(x,y)$, $y'=Q(x,y)$.`,
      cite: '[IMAX3012.pdf, s. 77, (2.1)]',
      check: { status: 'verified', note: String.raw`IMAX3012 s. 77, (2.1): $\frac{d\mathbf{r}}{dt}(t)=\mathbf{v}(\mathbf{r}(t))=P(\mathbf{r}(t))\mathbf{i}+Q(\mathbf{r}(t))\mathbf{j}$, med initialbetingelse gjennom $\mathbf{p}_0$. Samme innhold.` },
    },
  ],
}

// ---- 2D helpers -----------------------------------------------------------------
function frame({ xr, yr, w, h, pad = 30 }) {
  const sx = (w - 2 * pad) / (xr[1] - xr[0]), sy = (h - 2 * pad) / (yr[1] - yr[0])
  return { X: (x) => pad + (x - xr[0]) * sx, Y: (y) => h - pad - (y - yr[0]) * sy, sx, sy, xr, yr, w, h, pad }
}
const pts = (F, list) => list.map(([x, y]) => `${F.X(x)},${F.Y(y)}`).join(' ')
const line = (t, extra = {}) => ({ fill: 'none', stroke: tone(t), strokeWidth: 2, ...extra })
const samp = (f, a, b, n = 60) => Array.from({ length: n + 1 }, (_, i) => f(a + ((b - a) * i) / n))
const grid = (a, b, n) => Array.from({ length: n }, (_, i) => a + ((b - a) * (i + 0.5)) / n)

function Axes2({ F, xl = 'x', yl = 'y', ticks = true }) {
  const x0 = Math.min(Math.max(0, F.xr[0]), F.xr[1]), y0 = Math.min(Math.max(0, F.yr[0]), F.yr[1])
  const xt = ticks ? [F.xr[0], F.xr[1]] : [], yt = ticks ? [F.yr[0], F.yr[1]] : []
  return (
    <g>
      <Arrow x1={F.X(F.xr[0])} y1={F.Y(y0)} x2={F.X(F.xr[1]) + 10} y2={F.Y(y0)} t="muted" head={7} />
      <Arrow x1={F.X(x0)} y1={F.Y(F.yr[0])} x2={F.X(x0)} y2={F.Y(F.yr[1]) - 10} t="muted" head={7} />
      <Label x={F.X(F.xr[1]) + 12} y={F.Y(y0) - 6} t="muted" anchor="end" size={12}>{xl}</Label>
      <Label x={F.X(x0) + 8} y={F.Y(F.yr[1]) - 2} t="muted" anchor="start" size={12}>{yl}</Label>
      {xt.map((v) => <Label key={`x${v}`} x={F.X(v)} y={F.Y(y0) + 16} t="muted" size={11}>{v}</Label>)}
      {yt.map((v) => <Label key={`y${v}`} x={F.X(x0) - 6} y={F.Y(v) + 4} t="muted" anchor="end" size={11}>{v}</Label>)}
    </g>
  )
}

// Quiver: field f(x,y) → [P,Q], arrows of length ∝ |F| (k in data units per field unit), capped.
function Quiver({ F, f, nx, ny, k, max = Infinity, t = 'var-b', width = 1.4 }) {
  const out = []
  for (const x of grid(F.xr[0], F.xr[1], nx)) for (const y of grid(F.yr[0], F.yr[1], ny)) {
    let [p, q] = f(x, y)
    const m = Math.hypot(p, q)
    if (m < 1e-9) { out.push(<circle key={`${x},${y}`} cx={F.X(x)} cy={F.Y(y)} r={1.6} style={{ fill: tone(t) }} />); continue }
    const s = Math.min(k, max / m)
    p *= s; q *= s
    const x1 = F.X(x - p / 2), y1 = F.Y(y - q / 2), x2 = F.X(x + p / 2), y2 = F.Y(y + q / 2)
    const L = Math.hypot(x2 - x1, y2 - y1)
    out.push(<g key={`${x},${y}`} style={{ strokeWidth: width }}><Arrow x1={x1} y1={y1} x2={x2} y2={y2} t={t} head={Math.min(6, Math.max(3, L * 0.4))} /></g>)
  }
  return <g>{out}</g>
}

// ---- Visual 1: river ------------------------------------------------------------
function River() {
  const F = frame({ xr: [0, 8], yr: [-2, 2], w: 460, h: 250, pad: 30 })
  return (
    <Svg w={460} h={250} label="Vannstrøm i en elv: piler i x-retning, lengst ved y = 0 og null ved breddene y = ±2">
      <rect x={F.X(0)} y={F.Y(2) - 8} width={F.X(8) - F.X(0)} height={8} style={{ fill: `color-mix(in srgb, ${tone('muted')} 30%, transparent)` }} />
      <rect x={F.X(0)} y={F.Y(-2)} width={F.X(8) - F.X(0)} height={8} style={{ fill: `color-mix(in srgb, ${tone('muted')} 30%, transparent)` }} />
      <Axes2 F={F} />
      <Quiver F={F} f={(x, y) => [1 - (y * y) / 4, 0]} nx={9} ny={9} k={0.75} />
      <Label x={F.X(8)} y={F.Y(2) - 12} t="muted" anchor="end" size={11}>bredd, y = 2</Label>
      <Label x={F.X(8)} y={F.Y(-2) + 22} t="muted" anchor="end" size={11}>bredd, y = −2</Label>
    </Svg>
  )
}

// ---- Visual 2: gradient ⊥ level curves of x² + 2y² -------------------------------
function GradLevel() {
  const F = frame({ xr: [-2, 2], yr: [-1, 1], w: 440, h: 250, pad: 28 })
  const ks = [0.25, 0.75, 1.5, 2.5, 3.5]
  return (
    <Svg w={440} h={250} label="Nivåkurvene til f = x² + 2y² som ellipser, og gradientpilene (2x, 4y) vinkelrett på dem">
      <defs><clipPath id="gl-clip"><rect x={F.X(-2)} y={F.Y(1)} width={F.X(2) - F.X(-2)} height={F.Y(-1) - F.Y(1)} /></clipPath></defs>
      <g clipPath="url(#gl-clip)">
        {ks.map((k) => <polyline key={k} points={pts(F, samp((t) => [Math.sqrt(k) * Math.cos(t), Math.sqrt(k / 2) * Math.sin(t)], 0, 2 * Math.PI, 90))} style={line('var-a', { strokeWidth: 1.3, opacity: 0.7 })} />)}
      </g>
      <Axes2 F={F} />
      <Quiver F={F} f={(x, y) => [2 * x, 4 * y]} nx={10} ny={6} k={0.09} max={0.36} />
      <Label x={F.X(2)} y={14} t="var-a" anchor="end" size={12}>nivåkurver f = k</Label>
    </Svg>
  )
}

// ---- Visual 3: streamline through origin for F = i + x j ---------------------------
function StreamOrigin() {
  const F = frame({ xr: [-2, 2], yr: [0, 2], w: 400, h: 240, pad: 28 })
  return (
    <Svg w={400} h={240} label="Feltet F = i + x j som små piler, og strømlinjen y = x²/2 gjennom origo">
      <Axes2 F={F} />
      <Quiver F={F} f={(x) => [1, x]} nx={10} ny={5} k={0.16} />
      <polyline points={pts(F, samp((x) => [x, (x * x) / 2], -2, 2, 60))} style={line('var-c', { strokeWidth: 3 })} />
      <circle cx={F.X(0)} cy={F.Y(0)} r={5} style={{ fill: tone('var-d') }} />
      <Label x={F.X(1.75) + 8} y={F.Y(1.3)} t="var-c" anchor="start" size={13}>r(t)</Label>
    </Svg>
  )
}

// ---- Visual 4: gradient field vs not ---------------------------------------------
function GradVsNot() {
  const F1 = frame({ xr: [-2, 2], yr: [-2, 2], w: 260, h: 260, pad: 26 })
  const F2 = frame({ xr: [-2, 2], yr: [-2, 2], w: 260, h: 260, pad: 26 })
  const hyper = []
  for (const c of [-2, -1, -0.4, 0.4, 1, 2]) for (const sgn of [1, -1]) {
    hyper.push(samp((x) => [x, c / x], sgn * 0.12, sgn * 2, 80).filter(([, y]) => Math.abs(y) <= 2.05))
  }
  return (
    <div style={{ width: '100%' }}>
      <Columns>
        <div>
          <Svg w={260} h={260} label="F = y i + x j over hyperblene xy = c, pilene krysser dem vinkelrett">
            <defs><clipPath id="gv-clip"><rect x={F1.X(-2)} y={F1.Y(2)} width={F1.X(2) - F1.X(-2)} height={F1.Y(-2) - F1.Y(2)} /></clipPath></defs>
            <g clipPath="url(#gv-clip)">{hyper.map((h, i) => <polyline key={i} points={pts(F1, h)} style={line('var-a', { strokeWidth: 1.2, opacity: 0.7 })} />)}</g>
            <Axes2 F={F1} ticks={false} />
            <Quiver F={F1} f={(x, y) => [y, x]} nx={8} ny={8} k={0.17} max={0.42} />
          </Svg>
          <p style={{ textAlign: 'center', margin: 0 }}><M>{String.raw`\vb{\mathbf{F}}=y\,\mathbf{i}+x\,\mathbf{j}=\nabla(xy)`}</M></p>
        </div>
        <div>
          <Svg w={260} h={260} label="F = −y i + x j rundt en sirkel: går du hele tiden oppover?">
            <Axes2 F={F2} ticks={false} />
            <Quiver F={F2} f={(x, y) => [-y, x]} nx={8} ny={8} k={0.17} max={0.42} />
            <circle cx={F2.X(0)} cy={F2.Y(0)} r={1.4 * F2.sx} style={line('var-c', { strokeWidth: 2.5, strokeDasharray: '6 4' })} />
          </Svg>
          <p style={{ textAlign: 'center', margin: 0 }}><M>{String.raw`\vb{\mathbf{F}}=-y\,\mathbf{i}+x\,\mathbf{j}`}</M></p>
          <p style={{ textAlign: 'center', margin: 0, fontStyle: 'italic' }}>«går du hele tiden oppover — kan det finnes et slikt terreng?»</p>
        </div>
      </Columns>
    </div>
  )
}

// ---- Interactive: pendulum streamline ----------------------------------------------
const pend = ([x, y]) => [y, -Math.sin(x)]
function rk4(p, h) {
  const k1 = pend(p)
  const k2 = pend([p[0] + (h / 2) * k1[0], p[1] + (h / 2) * k1[1]])
  const k3 = pend([p[0] + (h / 2) * k2[0], p[1] + (h / 2) * k2[1]])
  const k4 = pend([p[0] + h * k3[0], p[1] + h * k3[1]])
  return [p[0] + (h / 6) * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]), p[1] + (h / 6) * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1])]
}
function trace(p0, h, n) {
  const out = [p0]
  let p = p0
  for (let i = 0; i < n; i++) {
    p = rk4(p, h)
    if (Math.abs(p[0]) > 10.5 || Math.abs(p[1]) > 3.6) { out.push(p); break }
    out.push(p)
  }
  return out
}
function Pendulum() {
  const [p0, setP0] = useState([-9, 2])
  const W = 840, H = 460
  const F = frame({ xr: [-10, 10], yr: [-3.5, 3.5], w: W, h: H, pad: 28 })
  const back = trace(p0, -0.02, 1500).reverse()
  const fwd = trace(p0, 0.02, 1500)
  const path = [...back, ...fwd.slice(1)]
  const click = (e) => {
    const svg = e.currentTarget.querySelector('svg') || e.currentTarget
    const r = svg.getBoundingClientRect()
    const vx = ((e.clientX - r.left) / r.width) * W, vy = ((e.clientY - r.top) / r.height) * H
    const x = F.xr[0] + (vx - F.pad) / F.sx, y = F.yr[0] + (H - F.pad - vy) / F.sy
    if (x >= -10 && x <= 10 && y >= -3.5 && y <= 3.5) setP0([Math.round(x * 10) / 10, Math.round(y * 10) / 10])
  }
  const preset = (p, lbl) => (
    <button type="button" onClick={() => setP0(p)} aria-pressed={p0[0] === p[0] && p0[1] === p[1]}
      style={{ padding: '4px 12px', marginRight: 6, borderRadius: 6, border: `1px solid ${tone('var-d')}`, background: p0[0] === p[0] && p0[1] === p[1] ? `color-mix(in srgb, ${tone('var-d')} 18%, transparent)` : 'transparent', color: 'inherit', cursor: 'pointer' }}>
      {lbl}
    </button>
  )
  const eq = Math.hypot(...pend(p0)) < 1e-9
  return (
    <Diagram title="Strømlinje for pendelfeltet F = y i − sin(x) j"
      caption={String.raw`Velg startpunkt $\vd{\mathbf{p}_0}=(x_0,y_0)$ med sliderne, knappene eller ved å klikke i plottet. Strømlinjen løser $x'=y$, $y'=-\sin x$ numerisk (Runge–Kutta 4, steg $0.02$, både fremover og bakover i $t$) og tegnes over pilplottet av feltet. $(0,0)$ er en likevektstilstand: der er feltet null, og strømlinjen er bare punktet.`}
      cite="[IMAX3012.pdf, s. 77–78, Eks. 2.5; Forelesning11.pdf, lysbilde 14]">
      <div style={{ width: '100%' }}>
        <div style={{ marginBottom: 8 }}>{preset([-9, 2], '(−9, 2) fra notatene')}{preset([0, 0], '(0, 0) likevekt')}</div>
        <div className="plot-controls">
          <label><span className="plot-param"><M>{String.raw`\vd{x_0}`}</M> = <strong>{p0[0].toFixed(1)}</strong></span>
            <input type="range" min={-10} max={10} step={0.1} value={p0[0]} onChange={(e) => setP0([Number(e.target.value), p0[1]])} /></label>
          <label><span className="plot-param"><M>{String.raw`\vd{y_0}`}</M> = <strong>{p0[1].toFixed(1)}</strong></span>
            <input type="range" min={-3.5} max={3.5} step={0.1} value={p0[1]} onChange={(e) => setP0([p0[0], Number(e.target.value)])} /></label>
        </div>
        <p style={{ textAlign: 'center' }}><M>{String.raw`\vb{\mathbf{F}}(\vd{\mathbf{p}_0})=(${p0[1].toFixed(2)},\ ${(-Math.sin(p0[0])).toFixed(2)})`}</M>{eq && <span style={{ marginLeft: 8 }}>likevektstilstand</span>}</p>
        <div onClick={click} style={{ cursor: 'crosshair' }}>
          <Svg w={W} h={H} label="Pilplott av pendelfeltet med strømlinjen gjennom valgt startpunkt">
            <Axes2 F={F} />
            <Quiver F={F} f={(x, y) => [y, -Math.sin(x)]} nx={29} ny={15} k={0.2} max={0.6} width={1.2} />
            {!eq && <polyline points={pts(F, path)} style={line('var-c', { strokeWidth: 2.8 })} />}
            <circle cx={F.X(p0[0])} cy={F.Y(p0[1])} r={6} style={{ fill: tone('var-d') }} />
          </Svg>
        </div>
      </div>
    </Diagram>
  )
}

const C = ({ c }) => <Cite>{c}</Cite>

export default function Page() {
  return (
    <>
      <Section kind="intuition" title="En pil i hvert punkt">
        <MentalModel>
          <p><T text={String.raw`Et vektorfelt fester en pil til hvert punkt, som vannhastigheten overalt i en elv: rask midt i elva og null ved bredden. Hver komponent $P,Q,R$ er selv en vanlig skalarfunksjon.`} /> <C c="[IMAX3012.pdf, s. 74; Forelesning11.pdf, lysbilde 3–4]" /></p>
          <p><T text={String.raw`Nabla, $\nabla=(\partial_x,\partial_y,\partial_z)$, er ingen ekte vektor, men du kan regne som om den var det. Brukt på et skalarfelt $\va{f}$ gir den gradientfeltet $\vb{\nabla f}$ med alle de partiellderiverte.`} /> <C c="[IMAX3012.pdf, s. 75; Forelesning11.pdf, lysbilde 7–8]" /> <T text="Gradienten er «bratteste-oppover-pilen» i et terreng, og den står vinkelrett på høydekotene." /> <C c="[Forelesning11.pdf, lysbilde 10]" /></p>
          <p><T text={String.raw`Følger du pilene i et vektorfelt, får du strømlinjer: kurver som overalt har feltet som tangent. Å finne dem er det samme som å løse et system av ODE-er $\vc{\mathbf{r}}'(t)=\vb{\mathbf{F}}(\vc{\mathbf{r}(t)})$.`} /> <C c="[IMAX3012.pdf, s. 77; Forelesning11.pdf, lysbilde 12–13]" /></p>
        </MentalModel>
      </Section>

      <Section kind="definition" title="Begreper">
        <Columns>
          <Diagram title="Vannstrøm i en elv" cite="[Forelesning11.pdf, lysbilde 4]"
            caption={String.raw`Piler i $0\le x\le8$, $-2\le y\le2$, rettet i $+x$-retning. Lengden er størst ved $y=0$ og null ved breddene $y=\pm2$. Formen på hastighetsprofilen mellom breddene er tegnet skjematisk.`}>
            <River />
          </Diagram>
          <div>
            <Def term="Skalarfelt" cite="[IMAX3012.pdf, s. 74]">
              {String.raw`En funksjon som tilordner en skalar til hvert punkt, for eksempel $\va{f}(x,y,z)$.`}
            </Def>
            <Def term="Vektorfelt" cite="[IMAX3012.pdf, s. 74–75, Def. 2.1; Forelesning11.pdf, lysbilde 5]">
              {String.raw`$\vb{\mathbf{F}}(x,y)=P\,\mathbf{i}+Q\,\mathbf{j}$ i 2D og $\mathbf{G}=P\,\mathbf{i}+Q\,\mathbf{j}+R\,\mathbf{k}$ i 3D. Komponentene skrives også $F_1,F_2,F_3$.`}
            </Def>
            <Def term="Plotting i Python" cite="[IMAX3012.pdf, s. 75; Forelesning11.pdf, lysbilde 6]">
              <><code>np.meshgrid</code> og <code>plt.quiver</code>.</>
            </Def>
          </div>
        </Columns>
        <Columns>
          <Def term="Nabla-operatoren" cite="[IMAX3012.pdf, s. 75, Def. 2.2]">
            {String.raw`$\nabla=\sum_{i=1}^n\frac{\partial}{\partial x_i}\mathbf{e}_i$. I 3D er $\nabla=\partial_x\mathbf{i}+\partial_y\mathbf{j}+\partial_z\mathbf{k}$.`}
          </Def>
          <Def term="Gradient" cite="[IMAX3012.pdf, s. 76, Def. 2.3; Forelesning11.pdf, lysbilde 8, 28]">
            {String.raw`$\operatorname{grad}\va{f}=\vb{\nabla f}=\sum_i\frac{\partial f}{\partial x_i}\mathbf{e}_i$. Den tar inn et skalarfelt og gir ut et vektorfelt.`}
          </Def>
        </Columns>
        <Diagram title="Gradient vinkelrett på nivåkurver" cite="[Forelesning11.pdf, lysbilde 10]"
          caption={String.raw`$\va{f}=x^2+2y^2$: ellipser som nivåkurver og pilene $\vb{\nabla f=(2x,4y)}$ vinkelrett på dem overalt. Akser $x\in[-2,2]$, $y\in[-1,1]$. Pilene er skalert ned (og de lengste kuttet) for å få plass.`}>
          <GradLevel />
        </Diagram>
        <Diagram title="Gradientfelt vs. ikke-gradientfelt" cite="[Forelesning12.pdf, «Et gradientfelt står normalt på nivåkurvene»]"
          caption={String.raw`Venstre: $\mathbf{F}=y\,\mathbf{i}+x\,\mathbf{j}$ over hyperblene $xy=c$, der pilene krysser dem vinkelrett. Høyre: $\mathbf{F}=-y\,\mathbf{i}+x\,\mathbf{j}$ rundt en sirkel.`}>
          <GradVsNot />
        </Diagram>
        <Def term="Konservativt felt (forhåndsvisning)" cite="[IMAX3012.pdf, s. 76–77, Def. 2.4]">
          {String.raw`$\vb{\mathbf{F}}=\nabla \va{f}$ for en potensialfunksjon $\va{f}$.`}
        </Def>
        <Columns>
          <Diagram title="Strømlinje gjennom origo" cite="[Forelesning11.pdf, lysbilde 13]"
            caption={String.raw`Feltet $\vb{\mathbf{F}=\mathbf{i}+x\,\mathbf{j}}$ som små piler, og strømlinjen $\vc{y=x^2/2}$ gjennom origo merket $\vc{\mathbf{r}(t)}$. Akser $x\in[-2,2]$, $y\in[0,2]$.`}>
            <StreamOrigin />
          </Diagram>
          <div>
            <Def term="Strømlinje" cite="[IMAX3012.pdf, s. 77, (2.1)]">
              {String.raw`En kurve $\vc{\mathbf{r}(t)}$ med $\vc{\mathbf{r}}'(t)=\vb{\mathbf{F}}(\vc{\mathbf{r}(t)})$ gjennom et gitt startpunkt, som er et førsteordens ODE-system.`}
            </Def>
            <Def term="Likevektstilstand" cite="[IMAX3012.pdf, s. 77; Forelesning11.pdf, lysbilde 14]">
              {String.raw`Et punkt der $\vb{\mathbf{F}}=\mathbf{0}$. Strømlinjen gjennom det er konstant.`}
            </Def>
          </div>
        </Columns>
      </Section>

      <Section kind="equation" title="Formler">
        <Gap>kursmaterialet oppgir ingen enheter for vektorfelt generelt. Enhetskolonnen står derfor som «—».</Gap>
        <Eq id="nabla" />
        <Eq id="stromlinje" />
        <Pendulum />
        <Trap title="Feil i kilden" cite="[IMAX3012.pdf, s. 77–78]">
          {String.raw`Notatene oppgir startpunktet $\mathbf{r}_0=-9\mathbf{i}+2\mathbf{j}$ i teksten, men figurteksten (Figur 2.1) sier $5\mathbf{i}+9\mathbf{j}$.`}
        </Trap>
        <Gap>Jupyter-notatet med den numeriske løsningen ligger ikke i prosjektet.</Gap>
      </Section>

      <Section kind="example" title="Eksempler">
        <Example
          title="Eks. 2.2: gradientene til to funksjoner"
          cite="[IMAX3012.pdf, s. 76; Forelesning11.pdf, lysbilde 9]"
          steps={[
            { title: '(a)', body: String.raw`$f=x^2\cos(5y)$: $f_x=2x\cos(5y)$ og $f_y=-5x^2\sin(5y)$, så $\nabla f=(2x\cos5y,\ -5x^2\sin5y)^\top$.` },
            { title: '(b)', body: String.raw`$f=ze^{-xy}$: $f_x=-yze^{-xy}$, $f_y=-xze^{-xy}$ og $f_z=e^{-xy}$, så $\nabla f=(-yze^{-xy},\ -xze^{-xy},\ e^{-xy})^\top$.` },
          ]}
        />
        <FadedExample
          title={String.raw`Strømlinjen til $\mathbf{F}=\mathbf{i}+x\,\mathbf{j}$ gjennom origo`}
          cite="[Forelesning11.pdf, lysbilde 13]"
          steps={[
            { body: String.raw`Sett opp ODE-systemet: $x'(t)=1$ og $y'(t)=x(t)$, med $x(0)=0$, $y(0)=0$.` },
            { body: String.raw`Løs for $x(t)$. Svar: $x=t$.`, hidden: true },
            { body: String.raw`Sett inn og løs for $y(t)$. Svar: $y'=t\Rightarrow y=\tfrac12t^2$.`, hidden: true },
            { body: String.raw`Eliminer $t$. Svar: $y=\tfrac12x^2$, som stemmer med figuren i forelesningen.`, hidden: true },
          ]}
        />
      </Section>

      <Section kind="trap" title="Eksamensfeller">
        <Trap title="Gradient på et vektorfelt eller divergens på et skalarfelt" cite="[Forelesning11.pdf, lysbilde 28]">
          {String.raw`Sjekk typene først. $\nabla$ tar inn skalarfelt og gir vektorfelt.`}
        </Trap>
        <Trap title="Gjenkjenn gradientfelt" cite="[Høst2025_IMAA3012_LF.pdf, s. 3]">
          {String.raw`$yz\,\mathbf{i}+xz\,\mathbf{j}+xy\,\mathbf{k}=\nabla(xyz)$. Ser du det, slipper du å regne curl.`}
        </Trap>
        <Trap title="Ikke alle felt er gradienter" cite="[Forelesning12.pdf, «Et gradientfelt står normalt på nivåkurvene»]">
          {String.raw`$-y\,\mathbf{i}+x\,\mathbf{j}$ «går oppover hele veien rundt» en sirkel, og det finnes ikke noe slikt terreng.`}
        </Trap>
        <Trap title="Likevekt" cite="[IMAX3012.pdf, s. 77]">
          {String.raw`Der $\mathbf{F}=\mathbf{0}$ er strømlinjen et punkt.`}
        </Trap>
      </Section>
    </>
  )
}
