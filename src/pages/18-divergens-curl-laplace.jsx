import { useState } from 'react'
import {
  Section, MentalModel, Def, Eq, Example, FadedExample, Trap, Gap, Columns, Cite,
  Diagram, Svg, Arrow, Label, M, T, tone,
} from '../components'

// Variable colors (one role each, the whole page):
//   a = ∇·F (divergens)   b = ∇×F (curl)   c = Δf (Laplace)   d = F (feltet / pilene)

export const meta = {
  title: 'Divergens, rotasjon (curl), Laplace-operatoren og identiteter',
  topic: 'vektorfelt',
  examWeight: {
    level: 'high',
    note: 'Flervalg på alle 3 ordinære/kont-sett, ofte 2–3 oppgaver per sett: H2025 3, 4, 6; V2026-feb 4; V2026-mai 5, 9; div/curl også som delsteg i Gauss/Stokes-langsvar (V2026-feb 12b, Prøve 2025 11); F27 oppg. 6, 18 og F28 oppg. 24, 33',
  },
  // PageLayout renders examTasks as plain text, so math is written in Unicode here.
  examTasks: [
    'H2025 task 3: ∇·(x², y², z²) = 2x + 2y + 2z. [Høst2025_IMAA3012_LF.pdf, s. 2]',
    'H2025 task 4: F = (yz, xz, xy) er konservativt, så curl er null. [Høst2025_IMAA3012_LF.pdf, s. 2–3]',
    'H2025 task 6: hvilket utsagn er sant? Svar: ∇·(∇×F) = 0. [Høst2025_IMAA3012_LF.pdf, s. 3–4]',
    'V2026-feb task 4: ∇·(v × ∇(xyz)) = 0. [26KontFebruar_IMAx3012_LF.pdf, s. 3]',
    'V2026-mai task 5: ∇·(2x+2y, 2y+2z, 2x+2y) = 4. [26Kont_IMAx3012_LF.pdf, s. 3–4]',
    'V2026-mai task 9: identitetsoppgaven over, med svar yz + 42xz − 3xy. [26Kont_IMAx3012_LF.pdf, s. 6]',
    'V2026-feb task 12b / Prøve 2025 task 11: curl og div som delsteg i Gauss/Stokes-langsvar (side 24–25). [26KontFebruar_IMAx3012_LF.pdf, s. 15; 25Prove_IMAx3012_LF.pdf, s. 22]',
  ],
  buildsOn: ['01-vektorer-og-plan', '17-vektorfelt-og-gradient'],
  usedIn: ['20-konservative-felt-potensial', '22-greens-teorem', '24-divergenssetningen', '25-stokes-teorem', '26-pde-typer-og-klassifisering', '35-formelark'],
  sources: [
    '[IMAX3012.pdf, s. 78–84, 93, 98, 158]',
    '[Formelark_Matte3.pdf, s. 7]',
    '[Forelesning11.pdf, lysbilde 15–30]',
    '[Forelesning27.pdf, Løsning 6, 18]',
    '[Forelesning28.pdf, Løsning 33]',
    '[Høst2025_IMAA3012_LF.pdf, s. 2–4]',
    '[26KontFebruar_IMAx3012_LF.pdf, s. 3, 15]',
    '[26Kont_IMAx3012_LF.pdf, s. 3–4, 6]',
    '[25Prove_IMAx3012_LF.pdf, s. 22]',
  ],
  questions: [
    { id: 'p1', kind: 'pretest',
      q: 'Er divergensen til et vektorfelt et tall (skalarfelt) eller en vektor?',
      a: 'Et skalarfelt. Curl derimot er et vektorfelt. [Forelesning11.pdf, lysbilde 16, 20, 28]' },
    { id: 'p2', kind: 'pretest',
      q: String.raw`Hva er $\nabla\cdot(\nabla\times\mathbf{F})$?`,
      a: String.raw`Alltid $0$. [IMAX3012.pdf, s. 82; Formelark_Matte3.pdf, s. 7]` },
    { id: 'p3', kind: 'pretest',
      q: String.raw`Hva er $\nabla\cdot(x^2\,\mathbf{i}+y^2\,\mathbf{j}+z^2\,\mathbf{k})$?`,
      a: String.raw`$2x+2y+2z$. [Høst2025_IMAA3012_LF.pdf, s. 2]` },
    { id: 't1',
      q: String.raw`Hva er divergensen til $\mathbf{F}=xy\,\mathbf{i}+yz\,\mathbf{j}+zx\,\mathbf{k}$?`,
      a: String.raw`$y+z+x$. [Forelesning27.pdf, Løsning 6]` },
    { id: 't2',
      q: String.raw`Hva er $\nabla\times\mathbf{F}$ for $\mathbf{F}=yz\,\mathbf{i}+x^2\,\mathbf{j}+xy\,\mathbf{k}$?`,
      a: String.raw`$(x-0)\mathbf{i}+(y-y)\mathbf{j}+(2x-z)\mathbf{k}=x\,\mathbf{i}+(2x-z)\mathbf{k}$. [Forelesning27.pdf, Løsning 18]` },
    { id: 't3',
      q: String.raw`$\mathbf{F}=\dfrac{y\,\mathbf{i}-x\,\mathbf{j}}{x^2+y^2}$ har sirkulære strømlinjer, men $\nabla\times\mathbf{F}=\mathbf{0}$. Hvorfor er det ingen selvmotsigelse?`,
      a: 'Rotasjonen er rundt origo, som ikke er med i definisjonsmengden. Rundt alle punkter som er med, er den lokale rotasjonen null. [Forelesning11.pdf, lysbilde 24; IMAX3012.pdf, s. 82]' },
    { id: 't4',
      q: String.raw`For hvilken eksponent $n$ er $\mathbf{F}=\tfrac C{r^n}\hat{\mathbf{r}}$ divergensfritt i $\mathbb{R}^3$?`,
      a: String.raw`$n=d-1=2$, altså formen til Coulombs lov og Newtons gravitasjonslov. [IMAX3012.pdf, s. 80]` },
    { id: 't5',
      q: String.raw`Er $\nabla\times(\nabla\times\mathbf{F})=\mathbf{0}$ når $\nabla\cdot\mathbf{F}=0$?`,
      a: String.raw`Nei. Da er $\nabla\times(\nabla\times\mathbf{F})=-\Delta\mathbf{F}$, som ikke trenger være null. Moteksempel: $x^2\mathbf{i}+2xy\mathbf{j}$. [Høst2025_IMAA3012_LF.pdf, s. 4]` },
  ],
  equations: [
    {
      id: 'div', label: 'Divergens',
      tex: String.raw`\va{\nabla\cdot\mathbf{F}}=\frac{\partial P}{\partial x}+\frac{\partial Q}{\partial y}+\frac{\partial R}{\partial z}`,
      vars: [{ sym: 'P,Q,R', desc: String.raw`komponentene til $\vd{\mathbf{F}}$`, unit: '—' }],
      note: 'Resultatet er et skalarfelt.',
      cite: '[IMAX3012.pdf, s. 79]',
      check: { status: 'verified', note: 'IMAX3012 s. 79, Def. 2.5 og 3D-formen rett under, identisk.' },
    },
    {
      id: 'curl', label: 'Curl (rotasjon)',
      tex: String.raw`\vb{\nabla\times\mathbf{F}}=\begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\\partial_x&\partial_y&\partial_z\\P&Q&R\end{vmatrix}=(R_y-Q_z)\mathbf{i}+(P_z-R_x)\mathbf{j}+(Q_x-P_y)\mathbf{k}`,
      vars: [{ sym: 'P,Q,R', desc: String.raw`komponentene til $\vd{\mathbf{F}}$`, unit: '—' }],
      note: String.raw`Bare i $\mathbb{R}^3$. Resultatet er et vektorfelt.`,
      cite: '[IMAX3012.pdf, s. 81]',
      check: { status: 'verified', note: 'IMAX3012 s. 81, Def. 2.6, identisk komponentform.' },
    },
    {
      id: 'laplace', label: 'Laplace',
      tex: String.raw`\vc{\Delta f}=\nabla\cdot\nabla f=\frac{\partial^2f}{\partial x^2}+\frac{\partial^2f}{\partial y^2}+\frac{\partial^2f}{\partial z^2}`,
      vars: [{ sym: 'f', desc: 'skalarfelt', unit: '—' }],
      cite: '[IMAX3012.pdf, s. 82]',
      check: { status: 'verified', note: String.raw`IMAX3012 s. 82, Def. 2.7: $\Delta f:=\nabla^2f:=\operatorname{div}(\nabla f)$ med 3D-formen, identisk.` },
    },
    {
      id: 'identiteter', label: 'Identiteter (formelarket A.6)',
      tex: String.raw`\begin{gathered}\nabla\cdot(\nabla\times\mathbf{v})=0,\qquad\nabla\times(\nabla f)=\mathbf{0},\qquad\nabla\times(\nabla\times\mathbf{v})=\nabla(\nabla\cdot\mathbf{v})-\nabla^2\mathbf{v}\\\nabla\cdot(f\mathbf{v})=f\,\nabla\cdot\mathbf{v}+\mathbf{v}\cdot\nabla f,\qquad\nabla\cdot(\mathbf{v}\times\mathbf{w})=\mathbf{w}\cdot(\nabla\times\mathbf{v})-\mathbf{v}\cdot(\nabla\times\mathbf{w})\end{gathered}`,
      vars: [{ sym: String.raw`\nabla^2\mathbf{v}`, desc: 'komponentvis Laplace', unit: '—' }],
      note: String.raw`Den første identiteten for $\nabla\times\nabla f$ krever kontinuerlige andrederiverte. Regler med kryssprodukt gjelder bare i $\mathbb{R}^3$.`,
      cite: '[Formelark_Matte3.pdf, s. 7; IMAX3012.pdf, s. 82, 158]',
      check: { status: 'verified', note: 'Formelark_Matte3 A.6 (trykket s. 7): alle fem står der, identiske (nabla-kolonnen).' },
    },
  ],
}

// ---- 2D helpers -----------------------------------------------------------------
function frame({ xr, yr, w, h, pad = 30 }) {
  const sx = (w - 2 * pad) / (xr[1] - xr[0]), sy = (h - 2 * pad) / (yr[1] - yr[0])
  return { X: (x) => pad + (x - xr[0]) * sx, Y: (y) => h - pad - (y - yr[0]) * sy, sx, sy, xr, yr, w, h, pad }
}
const line = (t, extra = {}) => ({ fill: 'none', stroke: tone(t), strokeWidth: 2, ...extra })
const grid = (a, b, n) => Array.from({ length: n }, (_, i) => a + ((b - a) * (i + 0.5)) / n)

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
function Quiver({ F, f, nx, ny, k, max = Infinity, t = 'var-d', skip }) {
  const out = []
  for (const x of grid(F.xr[0], F.xr[1], nx)) for (const y of grid(F.yr[0], F.yr[1], ny)) {
    if (skip && skip(x, y)) continue
    let [p, q] = f(x, y)
    const m = Math.hypot(p, q)
    if (m < 1e-9) continue
    const s = Math.min(k, max / m)
    p *= s; q *= s
    const x1 = F.X(x - p / 2), y1 = F.Y(y - q / 2), x2 = F.X(x + p / 2), y2 = F.Y(y + q / 2)
    const L = Math.hypot(x2 - x1, y2 - y1)
    out.push(<g key={`${x},${y}`} style={{ strokeWidth: 1.3 }}><Arrow x1={x1} y1={y1} x2={x2} y2={y2} t={t} head={Math.min(6, Math.max(3, L * 0.4))} /></g>)
  }
  return <g>{out}</g>
}

// Paddle wheel: centre (cx, cy) in px, radius r px, rotation angle a (rad, math orientation)
function Wheel({ cx, cy, r = 16, a = 0, t = 'ink' }) {
  const spokes = [0, 1, 2, 3].map((i) => a + (i * Math.PI) / 2)
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} style={{ fill: `color-mix(in srgb, ${tone(t)} 10%, var(--bg))`, stroke: tone(t), strokeWidth: 1.5 }} />
      {spokes.map((s, i) => <line key={i} x1={cx} y1={cy} x2={cx + r * Math.cos(s)} y2={cy - r * Math.sin(s)} style={{ stroke: tone(i === 0 ? 'var-b' : t), strokeWidth: i === 0 ? 3 : 1.5 }} />)}
      <circle cx={cx} cy={cy} r={2.5} style={{ fill: tone(t) }} />
    </g>
  )
}

// ---- Visual 1: source and sink ----------------------------------------------------
function SourceSink() {
  const panel = (sgn, lbl) => {
    const F = frame({ xr: [-2, 2], yr: [-2, 2], w: 250, h: 250, pad: 24 })
    return (
      <div>
        <Svg w={250} h={250} label={lbl}>
          {Array.from({ length: 8 }, (_, i) => (i * Math.PI) / 4).map((t) => <line key={t} x1={F.X(0)} y1={F.Y(0)} x2={F.X(2 * Math.cos(t))} y2={F.Y(2 * Math.sin(t))} style={line('muted', { strokeWidth: 1, strokeDasharray: '4 3' })} />)}
          <Axes2 F={F} />
          <Quiver F={F} f={(x, y) => [sgn * x, sgn * y]} nx={8} ny={8} k={0.2} max={0.42} />
          <circle cx={F.X(0)} cy={F.Y(0)} r={4} style={{ fill: tone('var-a') }} />
        </Svg>
      </div>
    )
  }
  return (
    <div style={{ width: '100%' }}>
      <Columns>
        <div>{panel(1, 'F = x i + y j med piler ut fra origo: kilde')}<p style={{ textAlign: 'center', margin: 0 }}><M>{String.raw`\vd{\mathbf{F}}=x\,\mathbf{i}+y\,\mathbf{j},\quad\va{\nabla\cdot\mathbf{F}=2>0}`}</M> (kilde)</p></div>
        <div>{panel(-1, 'F = −x i − y j med piler inn mot origo: sluk')}<p style={{ textAlign: 'center', margin: 0 }}><M>{String.raw`\vd{\mathbf{F}}=-x\,\mathbf{i}-y\,\mathbf{j},\quad\va{\nabla\cdot\mathbf{F}=-2<0}`}</M> (sluk)</p></div>
      </Columns>
    </div>
  )
}

// ---- Fields for the paddle wheel --------------------------------------------------
const FIELDS = {
  f1: { f: (x, y) => [-y, x], curl: () => 2, omega: () => 1, tex: String.raw`\mathbf{F}_1=-y\,\mathbf{i}+x\,\mathbf{j}` },
  f2: { f: (x, y) => { const r2 = x * x + y * y; return [y / r2, -x / r2] }, curl: () => 0, omega: (x, y) => -1 / (x * x + y * y), tex: String.raw`\mathbf{F}_2=\dfrac{y\,\mathbf{i}-x\,\mathbf{j}}{x^2+y^2}` },
}

// ---- Visual 2: paddle wheel, static --------------------------------------------------
function WheelPanels() {
  const F = frame({ xr: [-2, 2], yr: [-2, 2], w: 250, h: 250, pad: 24 })
  const R = 1.3
  const stops = [0, 1, 2, 3].map((i) => Math.PI / 4 + (i * Math.PI) / 2)
  const p1 = (
    <Svg w={250} h={250} label="F₁ = −y i + x j: hjulet snurrer om egen akse mens det følger sirkelen">
      <Axes2 F={F} />
      <Quiver F={F} f={FIELDS.f1.f} nx={8} ny={8} k={0.17} max={0.42} />
      <circle cx={F.X(0)} cy={F.Y(0)} r={R * F.sx} style={line('muted', { strokeWidth: 1, strokeDasharray: '4 3' })} />
      {stops.map((s) => <Wheel key={s} cx={F.X(R * Math.cos(s))} cy={F.Y(R * Math.sin(s))} a={s} />)}
    </Svg>
  )
  const p2 = (
    <Svg w={250} h={250} label="F₂ = (y i − x j)/(x² + y²): hjulet følger sirkelen uten å snurre, origo er ikke med">
      <Axes2 F={F} />
      <Quiver F={F} f={FIELDS.f2.f} nx={8} ny={8} k={0.3} max={0.42} skip={(x, y) => x * x + y * y < 0.1} />
      <circle cx={F.X(0)} cy={F.Y(0)} r={R * F.sx} style={line('muted', { strokeWidth: 1, strokeDasharray: '4 3' })} />
      {stops.map((s) => <Wheel key={s} cx={F.X(R * Math.cos(s))} cy={F.Y(R * Math.sin(s))} a={Math.PI / 2} />)}
      <circle cx={F.X(0)} cy={F.Y(0)} r={5} style={{ fill: 'var(--bg)', stroke: tone('trap'), strokeWidth: 2 }} />
    </Svg>
  )
  return (
    <div style={{ width: '100%' }}>
      <Columns>
        <div>{p1}<p style={{ textAlign: 'center', margin: 0 }}><M>{String.raw`\vd{${FIELDS.f1.tex}}`}</M>: <T text={String.raw`curl $\ne\mathbf{0}$`} /></p></div>
        <div>{p2}<p style={{ textAlign: 'center', margin: 0 }}><M>{String.raw`\vd{${FIELDS.f2.tex}}`}</M>: <T text={String.raw`$\vb{\nabla\times\mathbf{F}=\mathbf{0}}$`} /></p></div>
      </Columns>
    </div>
  )
}

// ---- Visual 3: operator in/out table ---------------------------------------------
function OperatorTable() {
  const cell = { padding: '6px 10px', borderBottom: '1px solid var(--line, rgba(127,127,127,.25))', textAlign: 'left' }
  const rows = [
    ['Gradient', String.raw`\nabla f`, 'skalar', 'vektor'],
    ['Divergens', String.raw`\va{\nabla\cdot\mathbf{F}}`, 'vektor', 'skalar'],
    ['Curl', String.raw`\vb{\nabla\times\mathbf{F}}`, 'vektor (kun 3D)', 'vektor'],
    ['Laplace', String.raw`\vc{\Delta f}`, 'skalar', 'skalar'],
  ]
  const bad = [String.raw`\nabla\times(\nabla\cdot\mathbf{F})`, String.raw`\nabla\cdot(\nabla\cdot\mathbf{F})`]
  return (
    <div style={{ width: '100%', overflowX: 'auto' }}>
      <table style={{ borderCollapse: 'collapse', width: '100%' }}>
        <thead><tr><th style={cell}>Operator</th><th style={cell}>Skrivemåte</th><th style={cell}>Inn</th><th style={cell}>Ut</th></tr></thead>
        <tbody>
          {rows.map(([n, tex, i, o]) => <tr key={n}><td style={cell}>{n}</td><td style={cell}><M>{tex}</M></td><td style={cell}>{i}</td><td style={cell}>{o}</td></tr>)}
          {bad.map((tex) => (
            <tr key={tex}><td style={{ ...cell, color: tone('trap'), fontWeight: 700 }}>✗ ugyldig</td><td style={cell} colSpan={3}><M>{tex}</M> <span style={{ color: tone('trap') }}>gir ikke mening</span></td></tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// ---- Visual 4: identities as a picture ---------------------------------------------
function IdentityGrid() {
  const ids = [
    [String.raw`\nabla\cdot(\nabla\times\mathbf{v})=0`, 'curl-felt har ingen spredning'],
    [String.raw`\nabla\times\nabla f=\mathbf{0}`, 'gradientfelt har ingen rotasjon'],
    [String.raw`\nabla\cdot\nabla f=\Delta f`, 'div av grad er Laplace'],
    [String.raw`\nabla\cdot(f\mathbf{v})=f\,\nabla\cdot\mathbf{v}+\mathbf{v}\cdot\nabla f`, 'produktregel'],
    [String.raw`\nabla(fg)=f\nabla g+g\nabla f`, 'produktregel'],
    [String.raw`\nabla\times(f\mathbf{v})=f(\nabla\times\mathbf{v})+(\nabla f)\times\mathbf{v}`, 'produktregel'],
    [String.raw`\nabla\cdot(\mathbf{v}\times\mathbf{w})=\mathbf{w}\cdot(\nabla\times\mathbf{v})-\mathbf{v}\cdot(\nabla\times\mathbf{w})`, 'kun i $\\mathbb{R}^3$'],
  ]
  return (
    <div style={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 8 }}>
      {ids.map(([tex, why]) => (
        <div key={tex} style={{ border: `1.5px solid ${tone('equation')}`, borderRadius: 8, padding: '8px 10px', overflowX: 'auto' }}>
          <M>{tex}</M>
          <div style={{ fontSize: '0.85em', color: tone('muted') }}><T text={why} /></div>
        </div>
      ))}
    </div>
  )
}

// ---- Interactive: paddle wheel in F1 or F2 -----------------------------------------
function PaddleWheel() {
  const [key, setKey] = useState('f1')
  const [x0, setX0] = useState(1.2)
  const [y0, setY0] = useState(0.4)
  const [t, setT] = useState(0)
  const fld = FIELDS[key]
  let px = x0, py = y0
  if (key === 'f2' && Math.hypot(px, py) < 0.4) { const s = 0.4 / (Math.hypot(px, py) || 1); px = (px || 0.4) * s; py *= s }
  const r = Math.hypot(px, py), th = Math.atan2(py, px)
  const ang = th + fld.omega(px, py) * t
  const wx = r * Math.cos(ang), wy = r * Math.sin(ang)
  const spin = (fld.curl(px, py) / 2) * t
  const F = frame({ xr: [-2.2, 2.2], yr: [-2.2, 2.2], w: 460, h: 460, pad: 24 })
  const btn = (k, lbl) => (
    <button key={k} type="button" onClick={() => setKey(k)} aria-pressed={key === k}
      style={{ padding: '4px 12px', marginRight: 6, borderRadius: 6, border: `1px solid ${tone('var-d')}`, background: key === k ? `color-mix(in srgb, ${tone('var-d')} 18%, transparent)` : 'transparent', color: 'inherit', cursor: 'pointer' }}>
      {lbl}
    </button>
  )
  return (
    <Diagram title="Skovlhjul i to felt"
      caption={String.raw`Velg felt og startposisjon $(x_0,y_0)$ for hjulet (for $\mathbf{F}_2$ holdes det minst $0.4$ fra origo). Slideren $t$ lar hjulet flyte med strømmen langs sirkelen gjennom startpunktet. Hjulet dreier om egen akse med vinkel $\tfrac12(Q_x-P_y)\,t$; den tykke eiken viser dreiningen. I $\mathbf{F}_1$ snurrer hjulet, i $\mathbf{F}_2$ peker eiken hele tiden samme vei.`}
      cite="[Forelesning11.pdf, lysbilde 23–24]">
      <div style={{ width: '100%' }}>
        <div style={{ marginBottom: 8 }}>{btn('f1', 'F₁ = −y i + x j')}{btn('f2', 'F₂ = (y i − x j)/(x² + y²)')}</div>
        <div className="plot-controls">
          <label><span className="plot-param"><M>x_0</M> = <strong>{x0.toFixed(1)}</strong></span>
            <input type="range" min={-2} max={2} step={0.1} value={x0} onChange={(e) => setX0(Number(e.target.value))} /></label>
          <label><span className="plot-param"><M>y_0</M> = <strong>{y0.toFixed(1)}</strong></span>
            <input type="range" min={-2} max={2} step={0.1} value={y0} onChange={(e) => setY0(Number(e.target.value))} /></label>
          <label><span className="plot-param"><M>t</M> = <strong>{t.toFixed(2)}</strong></span>
            <input type="range" min={0} max={2 * Math.PI} step={0.02} value={t} onChange={(e) => setT(Number(e.target.value))} /></label>
        </div>
        <p style={{ textAlign: 'center' }}><M>{String.raw`\vd{${fld.tex}},\qquad \vb{(\nabla\times\mathbf{F})\cdot\mathbf{k}=Q_x-P_y=${fld.curl(px, py)}}`}</M></p>
        <Svg w={460} h={460} label="Feltet med skovlhjulet som flyter med strømmen">
          <Axes2 F={F} />
          <Quiver F={F} f={fld.f} nx={11} ny={11} k={key === 'f1' ? 0.13 : 0.25} max={0.36} skip={key === 'f2' ? (x, y) => x * x + y * y < 0.12 : undefined} />
          <circle cx={F.X(0)} cy={F.Y(0)} r={r * F.sx} style={line('muted', { strokeWidth: 1, strokeDasharray: '4 3' })} />
          {key === 'f2' && <circle cx={F.X(0)} cy={F.Y(0)} r={5} style={{ fill: 'var(--bg)', stroke: tone('trap'), strokeWidth: 2 }} />}
          <Wheel cx={F.X(wx)} cy={F.Y(wy)} r={20} a={Math.PI / 2 + spin} />
        </Svg>
      </div>
    </Diagram>
  )
}

const C = ({ c }) => <Cite>{c}</Cite>

export default function Page() {
  return (
    <>
      <Section kind="intuition" title="Spredning, snurring og Laplace">
        <MentalModel>
          <p><T text={String.raw`Tenk på $\vd{\mathbf{F}}$ som hastighetsfeltet til en væske. **Divergensen** $\va{\nabla\cdot\mathbf{F}}$ måler hvor raskt et lite volum ekspanderer, per volumenhet. Positiv betyr kilde (væsken strømmer ut), negativ betyr sluk (den komprimeres).`} /> <C c="[IMAX3012.pdf, s. 79; Forelesning11.pdf, lysbilde 18–19]" /></p>
          <p><T text={String.raw`**Curl** $\vb{\nabla\times\mathbf{F}}$ måler om et lite skovlhjul plassert i strømmen snurrer om sin egen akse, og retningen til curl er rotasjonsaksen.`} /> <C c="[IMAX3012.pdf, s. 81; Forelesning11.pdf, lysbilde 22]" /> <T text="At væsken går i sirkel rundt et punkt, betyr ikke at curl er ulik null. Det som teller, er lokal snurring." /> <C c="[Forelesning11.pdf, lysbilde 23–24]" /></p>
          <p><T text={String.raw`**Laplace** $\vc{\Delta f}=\nabla\cdot\nabla f$ er divergensen av gradienten og blir byggesteinen i varme-, bølge- og Poissonligningen.`} /> <C c="[IMAX3012.pdf, s. 82, 84]" /> <T text={String.raw`De to viktigste identitetene sier at gradientfelt ikke har rotasjon og at curl-felt ikke har spredning: $\nabla\times\nabla f=\mathbf{0}$ og $\nabla\cdot(\nabla\times\mathbf{F})=0$.`} /> <C c="[IMAX3012.pdf, s. 82]" /></p>
        </MentalModel>
      </Section>

      <Section kind="definition" title="Begreper">
        <Diagram title="Kilde og sluk" cite="[IMAX3012.pdf, s. 80, Figur 2.2; Forelesning11.pdf, lysbilde 18]"
          caption={String.raw`Venstre: piler ut fra origo, $\nabla\cdot\mathbf{F}=2>0$ (kilde). Høyre: piler inn, $-2<0$ (sluk). Strømlinjene er rette stråler (stiplet).`}>
          <SourceSink />
        </Diagram>
        <Columns>
          <Def term="Divergens" cite="[IMAX3012.pdf, s. 79, Def. 2.5; Forelesning11.pdf, lysbilde 16]">
            {String.raw`$\operatorname{div}\mathbf{F}=\va{\nabla\cdot\mathbf{F}}=\sum_i\partial F_i/\partial x_i$. I 2D er den $P_x+Q_y$, i 3D $P_x+Q_y+R_z$.`}
          </Def>
          <Def term="Fysisk tolkning av divergens" cite="[IMAX3012.pdf, s. 79; Forelesning11.pdf, lysbilde 19]">
            {String.raw`$\dfrac1{V(0)}\dfrac{dV}{dt}\Big|_{t=0}\approx\va{\operatorname{div}\mathbf{F}(\mathbf{x}_0)}$ for et lite område $W\to\mathbf{x}_0$ som flyter med strømmen.`}
          </Def>
        </Columns>
        <Columns>
          <Def term="Curl (rotasjon)" cite="[IMAX3012.pdf, s. 81, Def. 2.6; Forelesning11.pdf, lysbilde 20–21]">
            {String.raw`$\vb{\nabla\times\mathbf{F}}=(R_y-Q_z)\mathbf{i}+(P_z-R_x)\mathbf{j}+(Q_x-P_y)\mathbf{k}$, som regnes enklest som en determinant. Curl er bare definert i 3D.`}
          </Def>
          <div>
            <Def term="Irrotasjonelt" cite="[IMAX3012.pdf, s. 81]">
              {String.raw`$\vb{\nabla\times\mathbf{F}}=\mathbf{0}$, altså snurrer ikke skovlhjulet rundt sin egen akse.`}
            </Def>
            <Def term="2D-curl" cite="[IMAX3012.pdf, s. 98]">
              {String.raw`For $\mathbf{F}=P\mathbf{i}+Q\mathbf{j}$, tolket som 3D-felt med $R=0$, er $\vb{(\nabla\times\mathbf{F})\cdot\mathbf{k}}=Q_x-P_y$. Det er integranden i Greens teorem.`}
            </Def>
          </div>
        </Columns>
        <Diagram title="Skovlhjulet: matematisk vs. hverdagslig rotasjon" cite="[Forelesning11.pdf, lysbilde 23; IMAX3012.pdf, s. 83, Figur 2.3–2.4]"
          caption={String.raw`Hjulet tegnet i fire posisjoner langs sirkelen. Venstre: eiken (tykk) dreier seg med, hjulet snurrer om egen akse, så curl er ikke null. Høyre: hjulet følger sirkelen rundt origo uten å snurre, $\nabla\times\mathbf{F}=\mathbf{0}$. Origo (åpen ring) er ikke med i definisjonsmengden.`}>
          <WheelPanels />
        </Diagram>
        <Columns>
          <Def term="Laplace-operatoren" cite="[IMAX3012.pdf, s. 82, Def. 2.7]">
            {String.raw`$\vc{\Delta f}=\nabla^2f=\operatorname{div}(\nabla f)=f_{xx}+f_{yy}\,(+f_{zz})$. Den tar inn et skalarfelt og gir ut et skalarfelt.`}
          </Def>
          <Def term="Laplace i polarkoordinater" cite="[IMAX3012.pdf, s. 84; Forelesning11.pdf, lysbilde 27]">
            {String.raw`$\vc{\Delta f}=f_{rr}+\tfrac1rf_r+\tfrac1{r^2}f_{\theta\theta}$. Operatorene ser annerledes ut i andre koordinatsystemer.`}
          </Def>
        </Columns>
        <Columns>
          <Def term="Harmonisk funksjon" cite="[Forelesning11.pdf, lysbilde 29]">
            {String.raw`$\vc{\Delta f}=0$, for eksempel $e^x\cos y$.`}
          </Def>
          <Def term="Sentralsymmetriske felt" cite="[IMAX3012.pdf, s. 80, Eks. 2.7]">
            {String.raw`$\mathbf{F}=\tfrac C{r^n}\hat{\mathbf{r}}$ i $\mathbb{R}^d$ har $\va{\nabla\cdot\mathbf{F}}=(d-n-1)\tfrac C{r^{n+1}}$. Divergensen er null nøyaktig når $n=d-1$, som er $1/r^2$ i 3D (Coulomb og Newton).`}
          </Def>
        </Columns>
        <Columns>
          <Diagram title="Inn og ut av operatorene" cite="[Forelesning11.pdf, lysbilde 28]"
            caption="Fire operatorer med hva de tar inn og gir ut. Ugyldige kombinasjoner er markert med rødt kryss.">
            <OperatorTable />
          </Diagram>
          <Def term="Typesjekk" cite="[Forelesning11.pdf, lysbilde 28; Høst2025_IMAA3012_LF.pdf, s. 4]">
            {String.raw`grad gir skalar→vektor, div vektor→skalar, curl vektor→vektor (kun 3D), og $\Delta$ skalar→skalar. $\nabla\times(\nabla\cdot\mathbf{F})$ og $\nabla\cdot(\nabla\cdot\mathbf{F})$ gir ikke mening.`}
          </Def>
        </Columns>
      </Section>

      <Section kind="equation" title="Formler">
        <Gap>kursmaterialet oppgir ingen enheter for div, curl og Laplace generelt. Enhetskolonnen står derfor som «—».</Gap>
        <Eq id="div" />
        <Eq id="curl" />
        <PaddleWheel />
        <Trap title="Feil i kilden" cite="[Forelesning11.pdf, lysbilde 23]">
          {String.raw`Lysbildet oppgir $\nabla\times\mathbf{F}=-\mathbf{k}$ for $\mathbf{F}=-y\,\mathbf{i}+x\,\mathbf{j}$, men $Q_x-P_y=1-(-1)=2$, altså $\nabla\times\mathbf{F}=2\mathbf{k}$.`}
        </Trap>
        <Eq id="laplace" />
        <Eq id="identiteter" />
        <Diagram title="Identiteter" cite="[Formelark_Matte3.pdf, s. 7]"
          caption="Identitetene fra formelarket A.6 samlet som kort.">
          <IdentityGrid />
        </Diagram>
      </Section>

      <Section kind="example" title="Eksempler">
        <Example
          title={String.raw`V2026-mai oppgave 9: $\nabla\cdot((xyz)\mathbf{v})+\nabla\cdot(\nabla\times\mathbf{F})$ med $\mathbf{v}=\mathbf{i}+42\mathbf{j}-3\mathbf{k}$ og $\mathbf{F}=\nabla(xyz)$`}
          cite="[26Kont_IMAx3012_LF.pdf, s. 6]"
          steps={[
            { title: 'Andre ledd', body: String.raw`$\nabla\cdot(\nabla\times\mathbf{F})=0$ for alle felt, så leddet forsvinner.` },
            { title: 'Første ledd, produktregelen', body: String.raw`$\nabla\cdot(f\mathbf{v})=f\,\nabla\cdot\mathbf{v}+\mathbf{v}\cdot\nabla f$ med $f=xyz$.` },
            { body: String.raw`$\mathbf{v}$ er konstant, så $\nabla\cdot\mathbf{v}=0$.` },
            { body: String.raw`$\nabla(xyz)=(yz,xz,xy)$, så $\mathbf{v}\cdot\nabla f=yz+42xz-3xy$.` },
            { title: 'Svar', body: String.raw`$yz+42xz-3xy$, alternativ (d).` },
          ]}
        />
        <FadedExample
          title={String.raw`Eks. 2.6 / 2.15: div og curl av $\mathbf{F}=x^2y\,\mathbf{i}+xyz\,\mathbf{j}-x^2y^2\,\mathbf{k}$`}
          cite="[IMAX3012.pdf, s. 79, 93; Forelesning11.pdf, lysbilde 17]"
          steps={[
            { body: String.raw`Regn ut $\nabla\cdot\mathbf{F}$. Svar: $\partial_x(x^2y)+\partial_y(xyz)+\partial_z(-x^2y^2)=2xy+xz+0$.`, hidden: true },
            { body: String.raw`$\mathbf{i}$-komponenten av curl, $R_y-Q_z$. Svar: $-2x^2y-xy$.`, hidden: true },
            { body: String.raw`$\mathbf{j}$-komponenten, $P_z-R_x$. Svar: $0-(-2xy^2)=2xy^2$.`, hidden: true },
            { body: String.raw`$\mathbf{k}$-komponenten, $Q_x-P_y$. Svar: $yz-x^2$.`, hidden: true },
            { body: String.raw`Altså $\nabla\times\mathbf{F}=-(2x^2y+xy)\mathbf{i}+2xy^2\mathbf{j}+(yz-x^2)\mathbf{k}\neq\mathbf{0}$, så feltet er ikke konservativt (side 20).` },
          ]}
        />
      </Section>

      <Section kind="trap" title="Eksamensfeller">
        <Trap title="Divergens som vektor" cite="[26Kont_IMAx3012_LF.pdf, s. 4; Forelesning27.pdf, Løsning 6]">
          {'Svaralternativer der divergensen er en vektor er «helt på jordet».'}
        </Trap>
        <Trap title="Meningsløse kombinasjoner" cite="[Høst2025_IMAA3012_LF.pdf, s. 4]">
          {String.raw`$\nabla\cdot(\nabla\cdot\mathbf{F})$ gir ikke mening, fordi man ikke kan ta divergens av en divergens.`}
        </Trap>
        <Trap title="«Divergensfritt ⇒ konstant rotasjon» er usant" cite="[Høst2025_IMAA3012_LF.pdf, s. 3]">
          {String.raw`$\nabla\cdot(\nabla\times\mathbf{F})=0$ gjelder alltid, men $\nabla\times\mathbf{F}$ trenger ikke være konstant. Moteksempel: $x^3\mathbf{i}+2xy\mathbf{j}$.`}
        </Trap>
        <Trap title="«Konservativt ⇒ divergensfritt» er usant" cite="[Høst2025_IMAA3012_LF.pdf, s. 4]">
          {String.raw`$\nabla\cdot\nabla\varphi=\Delta\varphi$, og for $\varphi=x^2+y^2+z^2$ er den $6\ne0$.`}
        </Trap>
        <Trap title="«Curl-fritt ⇒ divergensfritt» er usant" cite="[Forelesning28.pdf, Løsning 33]">
          {String.raw`$(2x,0,0)=\nabla(x^2)$ har curl $\mathbf{0}$, men divergens 2.`}
        </Trap>
        <Trap title="Bruk identitetene i stedet for å regne" cite="[26KontFebruar_IMAx3012_LF.pdf, s. 3]">
          {String.raw`$\nabla\cdot(\mathbf{v}\times\nabla(xyz))=0$ følger direkte av $\nabla\times\mathbf{v}=\mathbf{0}$ og $\nabla\times\nabla=\mathbf{0}$.`}
        </Trap>
        <Trap title={String.raw`Fortegn i $\mathbf{j}$-komponenten`} cite="[IMAX3012.pdf, s. 81]">
          {String.raw`Den er $P_z-R_x$, ikke $R_x-P_z$, og determinanten gir minus foran $\mathbf{j}$.`}
        </Trap>
      </Section>
    </>
  )
}
