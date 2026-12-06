import { useState } from 'react'
import {
  Section, MentalModel, Def, Eq, Example, FadedExample, Trap, Gap, Columns, Cite,
  Diagram, Svg, Arrow, Label, Mermaid, M, T, tone,
} from '../components'

// Variable colors (one role each, the whole page):
//   a = C (kurven)   b = F (feltet)   c = D, mengden der potensial finnes   d = sirkel rundt hullet / ∮ = 2π   e = f (potensial)

export const meta = {
  title: 'Konservative vektorfelt, stjerneformede mengder og potensialfunksjoner',
  topic: 'vektorfelt',
  examWeight: {
    level: 'high',
    note: 'V2026-feb 8 (har feltet et potensial? punktert rom), H2025 4 (konservativt ⇒ curl 0), Prøve 2025 9 (potensial xy ⇒ ∮ = 0); F27 oppg. 14b og F28 oppg. 23c, 24, 33',
  },
  // PageLayout renders examTasks as plain text, so math is written in Unicode here.
  examTasks: [
    'V2026-feb task 8: har F på ℝ³ \\ {0} et potensial? Svar (c): φ₁ = x sin(yz) + xy − z² − xz. [26KontFebruar_IMAx3012_LF.pdf, s. 8]',
    'H2025 task 4: (yz, xz, xy) = ∇(xyz) er konservativt, så curl = 0. [Høst2025_IMAA3012_LF.pdf, s. 2–3]',
    'Prøve 2025 task 9: F = y i + x j = ∇(xy), så ∮ = 0. [25Prove_IMAx3012_LF.pdf, s. 20]',
  ],
  buildsOn: ['04-dobbeltintegral-rektangel', '17-vektorfelt-og-gradient', '18-divergens-curl-laplace', '19-linjeintegral-vektorfelt'],
  usedIn: ['22-greens-teorem', '25-stokes-teorem'],
  sources: [
    '[IMAX3012.pdf, s. 76–77, 88–94, 102–103]',
    '[Forelesning12.pdf, lysbilde 3–29]',
    '[Forelesning13.pdf, lysbilde 18]',
    '[Forelesning28.pdf, Løsning 23c, 24, 33]',
    '[26KontFebruar_IMAx3012_LF.pdf, s. 8]',
    '[Høst2025_IMAA3012_LF.pdf, s. 2–3]',
    '[25Prove_IMAx3012_LF.pdf, s. 20]',
  ],
  questions: [
    { id: 'p1', kind: 'pretest',
      q: String.raw`Hva betyr det at $\mathbf{F}$ er konservativt?`,
      a: String.raw`Det finnes en funksjon $f$ med $\mathbf{F}=\nabla f$, en potensialfunksjon. [IMAX3012.pdf, s. 76–77, Def. 2.4]` },
    { id: 'p2', kind: 'pretest',
      q: String.raw`$P_y=Q_x$ i hele $D$. Er $\mathbf{F}=P\,\mathbf{i}+Q\,\mathbf{j}$ da sikkert konservativt?`,
      a: String.raw`Bare hvis $D$ er åpen og stjerneformet (og $P,Q$ har kontinuerlige førstepartiellderiverte). [IMAX3012.pdf, s. 90, Teorem 2.4.1; Forelesning12.pdf, lysbilde 8, 12]` },
    { id: 'p3', kind: 'pretest',
      q: 'Hvilken test bruker du i 3D?',
      a: String.raw`$\nabla\times\mathbf{F}=\mathbf{0}$, og på en stjerneformet mengde er den tilstrekkelig. [IMAX3012.pdf, s. 92–93]` },
    { id: 't1',
      q: String.raw`$\mathbf{F}=\dfrac{-y\,\mathbf{i}+x\,\mathbf{j}}{x^2+y^2}$ på det høyre halvplanet $x>0$. Konservativt? Finn potensial.`,
      a: String.raw`Ja. Halvplanet er stjerneformet og $P_y=Q_x$. Potensialet er $f=\arctan(y/x)$, polarvinkelen. [IMAX3012.pdf, s. 91–92, Eks. 2.14]` },
    { id: 't2',
      q: String.raw`$\mathbf{F}$ er glatt på hele $\mathbb{R}^3$ med $\nabla\times\mathbf{F}=\mathbf{0}$. Hva følger?`,
      a: String.raw`$\mathbf{F}=\nabla\varphi$, og $\int_C\mathbf{F}\cdot d\mathbf{r}$ avhenger bare av endepunktene. Det følger ikke at $\nabla\cdot\mathbf{F}=0$ eller at $\mathbf{F}$ er konstant. [Forelesning28.pdf, Løsning 33]` },
    { id: 't3',
      q: String.raw`$\mathbf{F}=P\,\mathbf{i}+Q\,\mathbf{j}$ er glatt i hele planet, og $\oint_C\mathbf{F}\cdot d\mathbf{r}=0$ for alle sirkler. Hva kan du si?`,
      a: String.raw`$Q_x-P_y=0$ overalt (ellers ville Green over en liten disk gitt noe ulik null). Planet er stjerneformet, så $\mathbf{F}$ er konservativt. [Forelesning28.pdf, Løsning 23c]` },
    { id: 't4',
      q: String.raw`Er $\mathbf{F}=x^2y\,\mathbf{i}+xyz\,\mathbf{j}-x^2y^2\,\mathbf{k}$ konservativt?`,
      a: String.raw`Nei. $\nabla\times\mathbf{F}=-(2x^2y+xy)\mathbf{i}+2xy^2\mathbf{j}+(yz-x^2)\mathbf{k}\ne\mathbf{0}$. [IMAX3012.pdf, s. 93, Eks. 2.15]` },
    { id: 't5',
      q: String.raw`Er ringen $1<x^2+y^2<4$ stjerneformet?`,
      a: 'Nei, hullet sperrer. [Forelesning12.pdf, lysbilde 10]' },
  ],
  equations: [
    {
      id: 'potensial', label: 'Konservativt felt og potensial',
      tex: String.raw`\vb{\mathbf{F}}=\nabla \ve{f}\iff\frac{\partial \ve{f}}{\partial x}=P,\ \frac{\partial \ve{f}}{\partial y}=Q\ \Big(,\ \frac{\partial \ve{f}}{\partial z}=R\Big)`,
      vars: [
        { sym: String.raw`\ve{f}`, desc: 'potensialfunksjon, bestemt opp til en konstant', unit: '—' },
      ],
      cite: '[IMAX3012.pdf, s. 76–77, 91, 93]',
      check: { status: 'verified', note: 'IMAX3012 s. 76–77, Def. 2.4 (F = ∇f), og komponentformen på s. 91 (2D) og s. 93 (3D), identisk.' },
    },
    {
      id: 'test2d', label: 'Test i 2D (Teorem 2.4.1)',
      tex: String.raw`\frac{\partial P}{\partial y}=\frac{\partial Q}{\partial x}\ \text{på åpen, stjerneformet }\vc{D}\ \Longrightarrow\ \vb{\mathbf{F}}\text{ konservativt}`,
      vars: [
        { sym: String.raw`\vc{D}`, desc: 'definisjonsmengden', unit: '—' },
      ],
      note: String.raw`Alltid nødvendig. Tilstrekkelig bare på åpen, stjerneformet $D$.`,
      cite: '[IMAX3012.pdf, s. 90]',
      check: { status: 'verified', note: 'IMAX3012 s. 90, Teorem 2.4.1, identisk (krever også kontinuerlige førstepartiellderiverte).' },
    },
    {
      id: 'test3d', label: 'Test i 3D',
      tex: String.raw`\nabla\times\vb{\mathbf{F}}=\mathbf{0}\ \text{på stjerneformet }\vc{D}\ \Longrightarrow\ \vb{\mathbf{F}}\text{ konservativt}`,
      vars: [
        { sym: String.raw`\nabla\times\vb{\mathbf{F}}`, desc: 'rotasjonen', unit: '—' },
      ],
      note: String.raw`Er $\nabla\times\mathbf{F}\ne\mathbf{0}$, finnes intet potensial, så du kan spare deg regningen.`,
      cite: '[IMAX3012.pdf, s. 92–93; Forelesning12.pdf, lysbilde 24]',
      check: { status: 'verified', note: 'IMAX3012 s. 92–93, «Fakta om konservative vektorfelt og rotasjon» (a) og (b), identisk.' },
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
const TAU = 2 * Math.PI
const tint = (t, p = 14) => `color-mix(in srgb, ${tone(t)} ${p}%, transparent)`

function Axes2({ F, xl = 'x', yl = 'y' }) {
  return (
    <g>
      <Arrow x1={F.X(F.xr[0])} y1={F.Y(0)} x2={F.X(F.xr[1]) + 10} y2={F.Y(0)} t="muted" head={7} />
      <Arrow x1={F.X(0)} y1={F.Y(F.yr[0])} x2={F.X(0)} y2={F.Y(F.yr[1]) - 10} t="muted" head={7} />
      <Label x={F.X(F.xr[1]) + 12} y={F.Y(0) - 6} t="muted" anchor="end" size={12}>{xl}</Label>
      <Label x={F.X(0) + 8} y={F.Y(F.yr[1]) - 2} t="muted" anchor="start" size={12}>{yl}</Label>
    </g>
  )
}
function Quiver({ F, f, nx, ny, k, max = Infinity, t = 'var-b', skip }) {
  const out = []
  for (const x of grid(F.xr[0], F.xr[1], nx)) for (const y of grid(F.yr[0], F.yr[1], ny)) {
    if (skip && skip(x, y)) continue
    let [p, q] = f(x, y)
    const m = Math.hypot(p, q)
    if (!(m > 1e-9)) continue
    const s = Math.min(k, max / m)
    p *= s; q *= s
    const x1 = F.X(x - p / 2), y1 = F.Y(y - q / 2), x2 = F.X(x + p / 2), y2 = F.Y(y + q / 2)
    const L = Math.hypot(x2 - x1, y2 - y1)
    out.push(<g key={`${x},${y}`} style={{ strokeWidth: 1.2, opacity: 0.75 }}><Arrow x1={x1} y1={y1} x2={x2} y2={y2} t={t} head={Math.min(6, Math.max(3, L * 0.4))} /></g>)
  }
  return <g>{out}</g>
}
const swirl = (x, y) => { const r2 = x * x + y * y; return [-y / r2, x / r2] }

// ---- Visual 1: star-shaped or not -------------------------------------------------
function StarPanels() {
  const F = frame({ xr: [-1.3, 1.3], yr: [-1.3, 1.3], w: 170, h: 170, pad: 8 })
  const dash = { strokeDasharray: '5 4' }
  const fillD = { fill: tint('var-c', 16) }
  const dot = (p, t = 'ink', r = 4) => <circle cx={F.X(p[0])} cy={F.Y(p[1])} r={r} style={{ fill: tone(t) }} />
  const seg = (p, q, t = 'var-a', extra = {}) => <line x1={F.X(p[0])} y1={F.Y(p[1])} x2={F.X(q[0])} y2={F.Y(q[1])} style={line(t, { strokeWidth: 2, ...extra })} />
  const star = samp((t) => { const r = 0.62 + 0.5 * Math.cos(5 * t); return [r * Math.cos(t + Math.PI / 2), r * Math.sin(t + Math.PI / 2)] }, 0, TAU, 200)
  const panels = [
    { lbl: 'Disk: stjerneformet, hvert punkt er stjernepunkt', ok: true, body: (
      <>
        <circle cx={F.X(0)} cy={F.Y(0)} r={1.1 * F.sx} style={{ ...line('var-c', dash), ...fillD }} />
        {seg([-0.5, 0.3], [0.6, -0.5])}{seg([-0.5, 0.3], [0.3, 0.8])}
        {dot([-0.5, 0.3], 'var-e')}{dot([0.6, -0.5])}{dot([0.3, 0.8])}
      </>) },
    { lbl: 'Stjerne: stjernepunkt i midten, ikke konveks', ok: true, body: (
      <>
        <polygon points={pts(F, star)} style={{ ...line('var-c', dash), ...fillD }} />
        {[0, 1, 2, 3, 4].map((i) => { const a = Math.PI / 2 + (i * TAU) / 5; return <g key={i}>{seg([0, 0], [0.95 * Math.cos(a), 0.95 * Math.sin(a)])}</g> })}
        {dot([0, 0], 'var-e', 5)}
        <Label x={F.X(0) + 8} y={F.Y(0) + 16} t="var-e" anchor="start" size={13}>★</Label>
      </>) },
    { lbl: 'Ring: ikke stjerneformet, hullet sperrer PQ', ok: false, body: (
      <>
        <path d={`M ${F.X(1.15)} ${F.Y(0)} A ${1.15 * F.sx} ${1.15 * F.sx} 0 1 0 ${F.X(-1.15)} ${F.Y(0)} A ${1.15 * F.sx} ${1.15 * F.sx} 0 1 0 ${F.X(1.15)} ${F.Y(0)} M ${F.X(0.5)} ${F.Y(0)} A ${0.5 * F.sx} ${0.5 * F.sx} 0 1 1 ${F.X(-0.5)} ${F.Y(0)} A ${0.5 * F.sx} ${0.5 * F.sx} 0 1 1 ${F.X(0.5)} ${F.Y(0)} Z`}
          style={{ ...fillD, fillRule: 'evenodd', ...line('var-c', dash), fill: tint('var-c', 16) }} />
        {seg([-0.8, 0.15], [0.8, -0.1], 'trap')}
        {dot([-0.8, 0.15])}{dot([0.8, -0.1])}
        <Label x={F.X(-0.8) - 2} y={F.Y(0.15) - 8} anchor="middle" size={12}>P</Label>
        <Label x={F.X(0.8) + 2} y={F.Y(-0.1) + 18} anchor="middle" size={12}>Q</Label>
      </>) },
    { lbl: 'ℝ² \\ {0}: ikke stjerneformet, −P ligger «bak» hullet', ok: false, body: (
      <>
        <rect x={F.X(-1.3)} y={F.Y(1.3)} width={2.6 * F.sx} height={2.6 * F.sy} style={{ fill: tint('var-c', 16) }} />
        {seg([0.7, 0.5], [-0.7, -0.5], 'trap')}
        <circle cx={F.X(0)} cy={F.Y(0)} r={5} style={{ ...line('ink', { strokeWidth: 1.5 }), fill: 'var(--bg)' }} />
        {dot([0.7, 0.5])}{dot([-0.7, -0.5])}
        <Label x={F.X(0.7) + 6} y={F.Y(0.5) - 6} anchor="start" size={12}>P</Label>
        <Label x={F.X(-0.7) - 6} y={F.Y(-0.5) + 16} anchor="end" size={12}>−P</Label>
      </>) },
  ]
  return (
    <div style={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 10 }}>
      {panels.map(({ lbl, ok, body }) => (
        <div key={lbl} style={{ textAlign: 'center' }}>
          <Svg w={170} h={170} label={lbl}>{body}</Svg>
          <div style={{ fontSize: '0.85em', color: ok ? 'inherit' : tone('trap') }}>{lbl}</div>
        </div>
      ))}
    </div>
  )
}

// ---- Visual 2: locally yes, globally no ---------------------------------------------
function LocalGlobal() {
  const F = frame({ xr: [-3, 3], yr: [-3, 3], w: 330, h: 330, pad: 16 })
  const disk = { c: [1.7, 1.2], r: 0.9 }
  return (
    <Svg w={330} h={330} label="Feltet (−y i + x j)/(x²+y²) med hull i origo, en grønn disk uten origo og en oransje sirkel rundt origo">
      <Axes2 F={F} />
      <Quiver F={F} f={swirl} nx={13} ny={13} k={0.6} max={0.38} skip={(x, y) => Math.hypot(x, y) < 0.3} />
      <circle cx={F.X(disk.c[0])} cy={F.Y(disk.c[1])} r={disk.r * F.sx} style={{ ...line('var-c', { strokeWidth: 2.5 }), fill: tint('var-c', 22) }} />
      <circle cx={F.X(0)} cy={F.Y(0)} r={1.25 * F.sx} style={line('var-d', { strokeWidth: 3 })} />
      <Arrow x1={F.X(1.25 * Math.cos(-0.35))} y1={F.Y(1.25 * Math.sin(-0.35))} x2={F.X(1.25 * Math.cos(-0.2))} y2={F.Y(1.25 * Math.sin(-0.2))} t="var-d" head={11} />
      <circle cx={F.X(0)} cy={F.Y(0)} r={5} style={{ ...line('ink', { strokeWidth: 1.5 }), fill: 'var(--bg)' }} />
      <Label x={F.X(disk.c[0])} y={F.Y(disk.c[1] + disk.r) - 8} t="var-c" size={13}>potensial finnes her</Label>
      <Label x={F.X(-0.95)} y={F.Y(-1.55)} t="var-d" size={13} anchor="end">∮ = 2π</Label>
    </Svg>
  )
}

// ---- Visual 3: terrain intuition ------------------------------------------------------
function Terrain() {
  const F = frame({ xr: [-2.2, 2.2], yr: [-2.2, 2.2], w: 260, h: 260, pad: 14 })
  const hyp = []
  for (const c of [-2, -1, -0.35, 0.35, 1, 2]) {
    for (const sgn of [1, -1]) {
      const xs = samp((x) => x, 0.12, 2.2, 60).map((x) => sgn * x).filter((x) => Math.abs(c / x) <= 2.2)
      hyp.push({ c, p: xs.map((x) => [x, c / x]) })
    }
  }
  return (
    <div style={{ width: '100%' }}><Columns>
      <div style={{ textAlign: 'center' }}>
        <Svg w={260} h={260} label="y i + x j vinkelrett på hyperblene xy = c">
          {hyp.map(({ p }, i) => <polyline key={i} points={pts(F, p)} style={line('var-e', { strokeWidth: 1.4, opacity: 0.8 })} />)}
          <Axes2 F={F} />
          <Quiver F={F} f={(x, y) => [y, x]} nx={9} ny={9} k={0.16} max={0.42} />
        </Svg>
        <div style={{ fontSize: '0.9em' }}><T text={String.raw`$\vb{y\,\mathbf{i}+x\,\mathbf{j}}$ står vinkelrett på nivåkurvene $\ve{xy=c}$: konservativt.`} /></div>
      </div>
      <div style={{ textAlign: 'center' }}>
        <Svg w={260} h={260} label="−y i + x j går rundt og rundt">
          <Axes2 F={F} />
          {[0.8, 1.6].map((r) => <circle key={r} cx={F.X(0)} cy={F.Y(0)} r={r * F.sx} style={line('muted', { strokeWidth: 1, strokeDasharray: '3 4' })} />)}
          <Quiver F={F} f={(x, y) => [-y, x]} nx={9} ny={9} k={0.16} max={0.42} />
        </Svg>
        <div style={{ fontSize: '0.9em' }}><T text={String.raw`$\vb{-y\,\mathbf{i}+x\,\mathbf{j}}$ går «oppover» hele veien rundt: ikke konservativt.`} /></div>
      </div>
    </Columns></div>
  )
}

// ---- Visual 4: Method I as a flowchart -------------------------------------------------
const METHOD_CHART = `flowchart TD
  A["1. f = ∫P dx + C(y,z)"] --> B["2. ∂y, sett lik Q<br/>gir C_y"]
  B --> C["3. Integrer<br/>gir C = … + D(z)"]
  C --> D["4. ∂z, sett lik R<br/>gir D′(z)"]
  D --> E["5. Integrer"]
  E --> F["6. Sjekk ∇f = F"]
  B -.-> W["⚠ x i g′(y)?<br/>Ikke konservativt<br/>eller regnefeil"]`

// ---- Interactive: circulation around a movable circle ----------------------------------
function Circulation() {
  const [cx, setCx] = useState(1.5)
  const [cy, setCy] = useState(0.5)
  const [rho, setRho] = useState(1)
  // numerical ∮ F·dr for F = (−y, x)/(x²+y²), circle r(t) = (cx + ρ cos t, cy + ρ sin t)
  const N = 2000
  let I = 0
  for (let i = 0; i < N; i++) {
    const t = ((i + 0.5) * TAU) / N
    const x = cx + rho * Math.cos(t), y = cy + rho * Math.sin(t)
    const [p, q] = swirl(x, y)
    I += (p * -rho * Math.sin(t) + q * rho * Math.cos(t)) * (TAU / N)
  }
  const d = Math.hypot(cx, cy)
  const onCurve = Math.abs(d - rho) < 0.04
  const inside = d < rho
  const t = inside ? 'var-d' : 'var-c'
  const F = frame({ xr: [-3.2, 3.2], yr: [-3.2, 3.2], w: 340, h: 340, pad: 16 })
  const slider = (lbl, v, set, min, max) => (
    <label><span className="plot-param"><M>{lbl}</M> = <strong>{v.toFixed(2)}</strong></span>
      <input type="range" min={min} max={max} step={0.05} value={v} onChange={(e) => set(Number(e.target.value))} /></label>
  )
  return (
    <Diagram title="Sirkulasjonen av F = (−y i + x j)/(x² + y²) rundt en sirkel"
      caption={String.raw`Slidere for sentrum $(c_x,c_y)$ og radius $\rho$. Integralet $\oint\mathbf{F}\cdot d\mathbf{r}$ (mot klokka) regnes numerisk: $2\pi$ når origo er innenfor, $0$ ellers. Går sirkelen gjennom origo, er integralet ikke definert.`}
      cite="[IMAX3012.pdf, s. 90, 102–103, Eks. 2.13, 2.23]">
      <div style={{ width: '100%' }}>
        <div className="plot-controls">
          {slider('c_x', cx, setCx, -2, 2)}
          {slider('c_y', cy, setCy, -2, 2)}
          {slider(String.raw`\rho`, rho, setRho, 0.2, 2.5)}
        </div>
        <Columns>
          <Svg w={340} h={340} label="Feltet med hull i origo og en flyttbar sirkel">
            <Axes2 F={F} />
            <Quiver F={F} f={swirl} nx={13} ny={13} k={0.6} max={0.36} skip={(x, y) => Math.hypot(x, y) < 0.3} />
            <circle cx={F.X(cx)} cy={F.Y(cy)} r={rho * F.sx} style={{ ...line(t, { strokeWidth: 3 }), fill: tint(t, 14) }} />
            <Arrow x1={F.X(cx + rho * Math.cos(-0.3))} y1={F.Y(cy + rho * Math.sin(-0.3))} x2={F.X(cx + rho * Math.cos(-0.1))} y2={F.Y(cy + rho * Math.sin(-0.1))} t={t} head={11} />
            <circle cx={F.X(0)} cy={F.Y(0)} r={5} style={{ ...line('ink', { strokeWidth: 1.5 }), fill: 'var(--bg)' }} />
          </Svg>
          <div style={{ alignSelf: 'center' }}>
            <p style={{ fontSize: '1.2em', textAlign: 'center' }}>
              {onCurve
                ? <T text="Sirkelen går gjennom origo: integralet er ikke definert." />
                : <M>{String.raw`\oint_{\va{C}}\vb{\mathbf{F}}\cdot d\mathbf{r}\approx ${inside ? String.raw`\vd{${I.toFixed(3)}}` : String.raw`\vc{${Math.abs(I) < 5e-4 ? '0.000' : I.toFixed(3)}}`}`}</M>}
            </p>
            <p style={{ textAlign: 'center' }}>
              <T text={inside ? String.raw`Origo er innenfor: $\vd{2\pi\approx 6.283}$.` : String.raw`Origo er utenfor: $\vc{0}$, lokalt finnes et potensial.`} />
            </p>
          </div>
        </Columns>
      </div>
    </Diagram>
  )
}

const C = ({ c }) => <Cite>{c}</Cite>

export default function Page() {
  return (
    <>
      <Section kind="intuition" title="Felt som er gradienten til et terreng">
        <MentalModel>
          <p><T text={String.raw`Tenk på $\ve{f}$ som høyden i et terreng. Da er $\nabla\ve{f}$ pilene som peker brattest oppover. Spørsmålet er om et gitt felt av piler kan være gradienten til et terreng.`} /> <C c="[Forelesning12.pdf, lysbilde 3]" /> <T text={String.raw`Hvis ja, er linjeintegralet bare «høydeforskjell», så det er uavhengig av sti og null rundt enhver lukket kurve.`} /> <C c="[IMAX3012.pdf, s. 88]" /></p>
          <p><T text={String.raw`Det nødvendige kravet er at de blandede partiellderiverte er like: $P_y=Q_x$, eller curl $=\mathbf{0}$ i 3D. Kravet brukes mest baklengs: er det brutt, er feltet ikke konservativt.`} /> <C c="[Forelesning12.pdf, lysbilde 7–8]" /></p>
          <p><T text={String.raw`Er kravet oppfylt, avhenger svaret av mengden. På en åpen, stjerneformet mengde uten hull er feltet konservativt. Rundt et hull, som origo i $\mathbb{R}^2\setminus\{0\}$, kan feltet være lokalt konservativt men globalt ikke, fordi «vinkelen» hopper $2\pi$ etter én runde.`} /> <C c="[IMAX3012.pdf, s. 90–92; Forelesning12.pdf, lysbilde 14–15, 21]" /></p>
          <p><T text={String.raw`Selve potensialet finner du ved å integrere én komponent om gangen, der «konstanten» er en funksjon av de andre variablene.`} /> <C c="[IMAX3012.pdf, s. 91]" /></p>
        </MentalModel>
      </Section>

      <Section kind="definition" title="Begreper">
        <Diagram title="Terreng-intuisjon" cite="[Forelesning12.pdf, lysbilde 6]"
          caption="Venstre: feltet står vinkelrett på nivåkurvene til et terreng. Høyre: feltet går «oppover» hele veien rundt.">
          <Terrain />
        </Diagram>
        <Columns>
          <Def term="Konservativt felt / potensial" cite="[IMAX3012.pdf, s. 76–77; Forelesning12.pdf, lysbilde 4]">
            {String.raw`$\vb{\mathbf{F}}=\nabla\ve{f}$. Potensialet er ikke entydig, siden $\ve{f}+C$ også fungerer.`}
          </Def>
          <Def term="Navnet" cite="[Forelesning12.pdf, lysbilde 5]">
            {String.raw`I fysikken er $\mathbf{F}=-\nabla U$, og summen av kinetisk og potensiell energi er bevart. I matematikk droppes minustegnet.`}
          </Def>
        </Columns>
        <Columns>
          <Def term="Nødvendig betingelse (2D)" cite="[Forelesning12.pdf, lysbilde 7]">
            {String.raw`$\mathbf{F}$ konservativt og $P,Q$ med kontinuerlige førstepartiellderiverte gir $P_y=Q_x$.`}
          </Def>
          <Def term="Åpen mengde" cite="[IMAX3012.pdf, s. 88, Def. 2.12]">
            {'Inneholder ingen av sine randpunkter.'}
          </Def>
        </Columns>
        <Diagram title="Stjerneformet eller ikke?" cite="[Forelesning12.pdf, lysbilde 10]"
          caption={String.raw`Stiplet rand betyr at randen ikke er med. Stjernepunktet $\star$ er markert i indigo, og røde linjestykker viser hvor det stopper.`}>
          <StarPanels />
        </Diagram>
        <Columns>
          <Def term="Stjerneformet mengde" cite="[IMAX3012.pdf, s. 88; Forelesning12.pdf, lysbilde 9]">
            {String.raw`Det finnes et stjernepunkt $\star\in\vc{D}$ slik at linjestykket fra $\star$ til ethvert $P\in\vc{D}$ ligger helt i $\vc{D}$. Konvekse mengder er stjerneformede.`}
          </Def>
          <Def term="Teorem 2.4.1" cite="[IMAX3012.pdf, s. 90]">
            {String.raw`På åpen og stjerneformet $\vc{D}$, med kontinuerlige førstepartiellderiverte og $P_y=Q_x$, er $\vb{\mathbf{F}}$ konservativt.`}
          </Def>
        </Columns>
        <Def term="Fakta" cite="[IMAX3012.pdf, s. 88; Forelesning13.pdf, lysbilde 18]">
          {String.raw`(a) Konservativt gir uavhengig av sti. (b) Åpen, stjerneformet og uavhengig av sti gir konservativt. (c) $\oint=0$ for alle lukkede kurver er ekvivalent med uavhengig av sti.`}
        </Def>
        <Columns>
          <Diagram title="Lokalt ja, globalt nei" cite="[Forelesning12.pdf, lysbilde 15]"
            caption={String.raw`Feltet $(-y\,\mathbf{i}+x\,\mathbf{j})/(x^2+y^2)$ med hull i origo. På den grønne disken (uten origo) finnes et potensial. Rundt den oransje sirkelen er $\oint=2\pi$.`}>
            <LocalGlobal />
          </Diagram>
          <div>
            <Def term="3D" cite="[IMAX3012.pdf, s. 92–93; Forelesning12.pdf, lysbilde 22]">
              {String.raw`(a) Konservativt gir $\nabla\times\mathbf{F}=\mathbf{0}$. (b) Stjerneformet mengde (f.eks. $\mathbb{R}^3$), kontinuerlige førstepartiellderiverte og $\nabla\times\mathbf{F}=\mathbf{0}$ gir konservativt.`}
            </Def>
            <Def term="Irrotasjonell ≠ konservativ" cite="[Forelesning12.pdf, lysbilde 21]">
              {String.raw`$(y\,\mathbf{i}-x\,\mathbf{j})/(x^2+y^2)$ har curl $\mathbf{0}$, men er definert på $\mathbb{R}^3$ uten $z$-aksen, som ikke er stjerneformet.`}
            </Def>
          </div>
        </Columns>
        <Columns>
          <Mermaid title="Metode I som flytdiagram" cite="[Forelesning12.pdf, lysbilde 17–18, 24]" chart={METHOD_CHART}
            caption="Varsel (⚠, rødt i kilden): «x i g′(y) betyr ikke konservativt eller regnefeil»." />
          <div>
            <Def term="Metode I for potensial" cite="[IMAX3012.pdf, s. 91, 94; Forelesning12.pdf, lysbilde 17, 24]">
              {String.raw`Integrer $P$ i $x$ (+ $g(y)$ eller $C(y,z)$), deriver i $y$, sett lik $Q$, løs for $g'$, integrer, og fortsett med $z$.`}
            </Def>
            <Def term="Metode II, «juksemetoden»" cite="[IMAX3012.pdf, s. 94; Forelesning12.pdf, lysbilde 26]">
              {String.raw`Regn ut $\int P\,dx$, $\int Q\,dy$ og $\int R\,dz$, og ta med hvert ledd én gang. Den er ikke sikker, så du må alltid sjekke at $\nabla f=\mathbf{F}$.`}
            </Def>
          </div>
        </Columns>
      </Section>

      <Section kind="equation" title="Formler">
        <Gap>kursmaterialet oppgir ingen enheter for konservative felt og potensialer. Enhetskolonnen står derfor som «—».</Gap>
        <Eq id="potensial" />
        <Eq id="test2d" />
        <Circulation />
        <Eq id="test3d" />
      </Section>

      <Section kind="example" title="Eksempler">
        <Example
          title={String.raw`V2026-feb oppgave 8 / Eks. 2.16: potensial for $\mathbf{F}=(\sin(yz)+y-z)\,\mathbf{i}+(xz\cos(yz)+x)\,\mathbf{j}+(xy\cos(yz)-2z-x)\,\mathbf{k}$`}
          cite="[IMAX3012.pdf, s. 94; 26KontFebruar_IMAx3012_LF.pdf, s. 8]"
          steps={[
            { title: 'Integrer P i x', body: String.raw`$\ve{f}=x\sin(yz)+xy-xz+C(y,z)$.` },
            { title: 'Deriver i y og sett lik Q', body: String.raw`$xz\cos(yz)+x+C_y=xz\cos(yz)+x\Rightarrow C_y=0\Rightarrow C=D(z)$.` },
            { title: 'Deriver i z og sett lik R', body: String.raw`$xy\cos(yz)-x+D'(z)=xy\cos(yz)-2z-x\Rightarrow D'(z)=-2z\Rightarrow D=-z^2$.` },
            { title: 'Sett sammen', body: String.raw`$\ve{f=x\sin(yz)+xy-z^2-xz}$.` },
            { title: 'Sjekk', body: String.raw`$\nabla f=\mathbf{F}$ ✓. På V2026-feb (felt på $\mathbb{R}^3\setminus\{0\}$) er riktig svar (c): «Ja, $\varphi_1$ er et potensial».` },
          ]}
        />
        <Trap title="Feil i kilden" cite="[IMAX3012.pdf, s. 94]">
          {String.raw`Notatenes Metode I for Eks. 2.16 har tre trykkfeil. Steg 1 står som «$x\sin(yz)+xz-xz$»; det skal være $+xy-xz$. Steg 3 står som «$f=xy\sin(yz)+\dots$»; det skal være $x\sin(yz)$. Steg 4 gir «$D_z(z)=2z$»; riktig er $-2z$, og sluttsvaret $D=-z^2$ forutsetter $-2z$.`}
        </Trap>
        <FadedExample
          title={String.raw`Forelesning 28 oppg. 24: $\mathbf{F}=(2xy+z)\,\mathbf{i}+x^2\,\mathbf{j}+x\,\mathbf{k}$`}
          cite="[Forelesning28.pdf, Oppgave/Løsning 24]"
          steps={[
            { body: String.raw`Vis at $\nabla\times\mathbf{F}=\mathbf{0}$. Svar: $(0-0)\mathbf{i}+(1-1)\mathbf{j}+(2x-2x)\mathbf{k}=\mathbf{0}$.`, hidden: true },
            { body: String.raw`Feltet er definert på hele $\mathbb{R}^3$, som er stjerneformet, så det er konservativt.` },
            { body: String.raw`Integrer $P$ i $x$. Svar: $\varphi=x^2y+xz+g(y,z)$.`, hidden: true },
            { body: String.raw`Bruk $\varphi_y=Q$ og $\varphi_z=R$. Svar: $x^2+g_y=x^2\Rightarrow g=g(z)$, og $x+g'(z)=x\Rightarrow g$ er konstant.`, hidden: true },
            { body: String.raw`Regn ut $\int_C\mathbf{F}\cdot d\mathbf{r}$ fra $(0,0,0)$ til $(1,2,3)$. Svar: $\varphi(1,2,3)-\varphi(0,0,0)=2+3=5$.`, hidden: true },
          ]}
        />
      </Section>

      <Section kind="trap" title="Eksamensfeller">
        <Trap title={String.raw`«$P_y=Q_x$, altså konservativt»`} cite="[IMAX3012.pdf, s. 90; Forelesning12.pdf, lysbilde 14]">
          {String.raw`Feil på $\mathbb{R}^2\setminus\{0\}$. Moteksempelet $(-y,x)/(x^2+y^2)$ har $P_y=Q_x$, men $\oint=2\pi$ rundt enhetssirkelen.`}
        </Trap>
        <Trap title="«Ikke stjerneformet, altså ikke konservativt»" cite="[26KontFebruar_IMAx3012_LF.pdf, s. 8; Forelesning12.pdf, lysbilde 29]">
          {String.raw`Også feil. Stjerneformet er tilstrekkelig, ikke nødvendig. Feltet i V2026-feb 8 er definert på det punkterte rommet og har et potensial. Alternativene (a), (b) og (e) er «fine sjekker på om studentene … bare husker halvparten».`}
        </Trap>
        <Trap title="Konstanten er en funksjon" cite="[IMAX3012.pdf, s. 91]">
          {String.raw`$\int P\,dx=\dots+g(y)$ eller $+C(y,z)$, ikke $+C$.`}
        </Trap>
        <Trap title={String.raw`$x$ i $g'(y)$`} cite="[Forelesning12.pdf, lysbilde 18]">
          {'Betyr at feltet ikke er konservativt, eller at du har regnet feil.'}
        </Trap>
        <Trap title="Juksemetoden uten sjekk" cite="[IMAX3012.pdf, s. 94]">
          {String.raw`Forutsetter at samme ledd ser likt ut i alle integralene. Sjekk alltid $\nabla f=\mathbf{F}$.`}
        </Trap>
        <Trap title="Forveksle divergens og potensial" cite="[26KontFebruar_IMAx3012_LF.pdf, s. 8]">
          {'I V2026-feb 8 er alternativ (d) divergensen, ikke et potensial. Alternativ (f) er bare komponentene summert.'}
        </Trap>
        <Trap title="Glemme mengden" cite="[IMAX3012.pdf, s. 92; Forelesning12.pdf, lysbilde 21]">
          {String.raw`Samme formel kan være konservativ på halvplanet og ikke på $\mathbb{R}^2\setminus\{0\}$.`}
        </Trap>
        <Trap title="Feil i kilden" cite="[IMAX3012.pdf, s. 92]">
          {String.raw`I Eks. 2.14 (halvplanet) konkluderer notatene med «$f(x,y)=\arctan(x/y)$». Regningen gir $\arctan(y/x)$, slik fotnoten også sier.`}
        </Trap>
      </Section>
    </>
  )
}
