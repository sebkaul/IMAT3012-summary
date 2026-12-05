import { useState } from 'react'
import {
  Section, MentalModel, Def, Eq, Example, FadedExample, Trap, Gap, Columns, Cite,
  Diagram, Svg, Arrow, Label, M, T, tone,
} from '../components'

// Variable colors (one role each, the whole page):
//   a = C / r(t) (kurven)   b = F (feltet)   c = komponent langs t̂ / arbeid (gjør arbeid)   d = f (potensial)

export const meta = {
  title: 'Linjeintegral av vektorfelt, arbeid og fundamentalteoremet for linjeintegraler',
  topic: 'vektorfelt',
  examWeight: {
    level: 'high',
    note: 'Flervalg på alle 4 sett: H2025 8 (arbeid rundt sirkel, −8π), V2026-feb 6 (langs y = x²), V2026-mai 6 (via Green), Prøve 2025 9 (konservativt felt rundt sirkel); F27 oppg. 2, 14 og F28 oppg. 24c, 34',
  },
  // PageLayout renders examTasks as plain text, so math is written in Unicode here.
  examTasks: [
    'H2025 task 8: ∮(y i − x j)·dr rundt sirkelen med radius 2, svar −8π. [Høst2025_IMAA3012_LF.pdf, s. 4–5]',
    'V2026-feb task 6: langs y = x², svar 0. [26KontFebruar_IMAx3012_LF.pdf, s. 5]',
    'V2026-mai task 6: arbeid rundt kvadrat via Green, svar 0 (side 22). [26Kont_IMAx3012_LF.pdf, s. 4]',
    'Prøve 2025 task 9: ∮(y i + x j)·dr rundt enhetssirkelen, svar 0 (konservativt). [25Prove_IMAx3012_LF.pdf, s. 20]',
  ],
  buildsOn: ['02-partiellderiverte-og-nivakurver', '14-linjeintegral-skalarfelt', '17-vektorfelt-og-gradient'],
  usedIn: ['20-konservative-felt-potensial', '21-fluks-2d', '22-greens-teorem', '25-stokes-teorem'],
  sources: [
    '[IMAX3012.pdf, s. 84–89, 94, 98]',
    '[Forelesning13.pdf, lysbilde 3–23]',
    '[Forelesning27.pdf, Løsning 14]',
    '[Forelesning28.pdf, Løsning 23b, 24c, 34]',
    '[Høst2025_IMAA3012_LF.pdf, s. 4–5]',
    '[26KontFebruar_IMAx3012_LF.pdf, s. 5]',
    '[26Kont_IMAx3012_LF.pdf, s. 4]',
    '[25Prove_IMAx3012_LF.pdf, s. 20]',
  ],
  questions: [
    { id: 'p1', kind: 'pretest',
      q: String.raw`Er $\int_C\mathbf{F}\cdot d\mathbf{r}$ et tall eller en vektor?`,
      a: 'Et tall. Integranden er et skalarprodukt. [IMAX3012.pdf, s. 85; Forelesning13.pdf, lysbilde 4]' },
    { id: 'p2', kind: 'pretest',
      q: String.raw`Hva skjer med $\int_C\mathbf{F}\cdot d\mathbf{r}$ når du snur retningen på $C$?`,
      a: String.raw`Det skifter fortegn: $\int_{-C}=-\int_C$. [IMAX3012.pdf, s. 85; Forelesning13.pdf, lysbilde 7]` },
    { id: 'p3', kind: 'pretest',
      q: String.raw`Hva er $\int_C\nabla f\cdot d\mathbf{r}$?`,
      a: String.raw`$f(\text{sluttpunkt})-f(\text{startpunkt})$, uansett sti. [IMAX3012.pdf, s. 87, Teorem 2.3.1]` },
    { id: 't1',
      q: String.raw`Regn ut $\int_C\nabla f\cdot d\mathbf{r}$ for $f=\cos(\pi x)+\sin(\pi y)-xyz$ fra $(1,\tfrac12,2)$ til $(2,1,-1)$.`,
      a: String.raw`$f(2,1,-1)-f(1,\tfrac12,2)=(1+0+2)-(-1+1-1)=2$. [IMAX3012.pdf, s. 87]` },
    { id: 't2',
      q: String.raw`$\mathbf{F}=y\,\mathbf{i}+x\,\mathbf{j}$, $C$: $y=x^3$ fra $(0,0)$ til $(1,1)$. Regn ut integralet på to måter.`,
      a: String.raw`Parametrisert: $\int_0^1(x^3+3x^3)\,dx=1$. Med potensial: $\varphi=xy$ gir $1-0=1$. [Forelesning27.pdf, Løsning 14]` },
    { id: 't3',
      q: String.raw`$\mathbf{F}=\mathbf{i}+\mathbf{j}$ og $C$ er linjestykket fra $(0,0)$ til $(3,4)$. Hva er $\int_C$ og $\int_{-C}$?`,
      a: String.raw`$7$ og $-7$. [Forelesning28.pdf, Løsning 34b]` },
    { id: 't4',
      q: String.raw`$\mathbf{F}=(2xy+z)\mathbf{i}+x^2\mathbf{j}+x\,\mathbf{k}$, $C$ vilkårlig fra $(0,0,0)$ til $(1,2,3)$?`,
      a: String.raw`Potensialet $\varphi=x^2y+xz$ gir $2+3=5$. [Forelesning28.pdf, Løsning 24c]` },
    { id: 't5',
      q: String.raw`Hva er arbeidet utført av $\mathbf{F}=-\mathbf{r}/\|\mathbf{r}\|^3$ langs en sirkel om origo?`,
      a: String.raw`$0$. Kraften peker radielt, mens bevegelsen er tangentiell. [IMAX3012.pdf, s. 86]` },
  ],
  equations: [
    {
      id: 'linjeint', label: 'Linjeintegral av vektorfelt (2.2)',
      tex: String.raw`\int_{\va{C}}\vb{\mathbf{F}}\cdot d\mathbf{r}=\int_a^b\vb{\mathbf{F}}\big(\va{\mathbf{r}(t)}\big)\cdot\va{\mathbf{r}'(t)}\,dt=\int_a^b\big(Px'+Qy'+Rz'\big)\,dt`,
      vars: [
        { sym: String.raw`\vb{\mathbf{F}}=(P,Q,R)`, desc: 'vektorfelt (kraft)', unit: '—' },
        { sym: String.raw`\va{\mathbf{r}(t)}`, desc: String.raw`parametrisering av $C$, $a\le t\le b$`, unit: '—' },
        { sym: String.raw`\va{\mathbf{r}'(t)}`, desc: 'hastighetsvektor', unit: '—' },
      ],
      cite: '[IMAX3012.pdf, s. 84–85]',
      check: { status: 'verified', note: String.raw`IMAX3012 s. 84, Def. 2.8 (2.2), og komponentformen med $P x'+Q y'+R z'$ på s. 85, identisk.` },
    },
    {
      id: 'fundamental', label: 'Fundamentalteoremet for linjeintegraler',
      tex: String.raw`\int_C\nabla \vd{f}\cdot d\mathbf{r}=\vd{f}\big(\mathbf{r}(b)\big)-\vd{f}\big(\mathbf{r}(a)\big)`,
      vars: [
        { sym: String.raw`\vd{f}`, desc: 'potensialfunksjon', unit: '—' },
        { sym: String.raw`\mathbf{r}(a),\mathbf{r}(b)`, desc: 'start- og sluttpunkt', unit: '—' },
      ],
      note: String.raw`Bevis via kjerneregelen: $\nabla f\cdot\mathbf{r}'=\tfrac{d}{dt}f(\mathbf{r}(t))$.`,
      cite: '[IMAX3012.pdf, s. 87]',
      check: { status: 'verified', note: 'IMAX3012 s. 87, Teorem 2.3.1, identisk, og beviset via kjerneregelen står rett under.' },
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
function Quiver({ F, f, nx, ny, k, max = Infinity, t = 'var-b' }) {
  const out = []
  for (const x of grid(F.xr[0], F.xr[1], nx)) for (const y of grid(F.yr[0], F.yr[1], ny)) {
    let [p, q] = f(x, y)
    const m = Math.hypot(p, q)
    if (m < 1e-9) continue
    const s = Math.min(k, max / m)
    p *= s; q *= s
    const x1 = F.X(x - p / 2), y1 = F.Y(y - q / 2), x2 = F.X(x + p / 2), y2 = F.Y(y + q / 2)
    const L = Math.hypot(x2 - x1, y2 - y1)
    out.push(<g key={`${x},${y}`} style={{ strokeWidth: 1.2, opacity: 0.75 }}><Arrow x1={x1} y1={y1} x2={x2} y2={y2} t={t} head={Math.min(6, Math.max(3, L * 0.4))} /></g>)
  }
  return <g>{out}</g>
}
// direction arrowhead on a polyline at fraction s
function MidArrow({ F, path, s = 0.5, t = 'var-a', head = 11 }) {
  const i = Math.max(1, Math.round(s * (path.length - 1)))
  const [x1, y1] = path[i - 1], [x2, y2] = path[i]
  return <Arrow x1={F.X(x1)} y1={F.Y(y1)} x2={F.X(x2)} y2={F.Y(y2)} t={t} head={head} />
}

// ---- Visual 1: cart in a force field ----------------------------------------------
function Cart() {
  const F = frame({ xr: [0, 6], yr: [0, 3.4], w: 440, h: 250, pad: 20 })
  const curve = (x) => 0.6 + 0.9 * Math.sin(0.55 * x) + 0.12 * x
  const path = samp((x) => [x, curve(x)], 0.2, 5.8, 80)
  const x0 = 2.6, y0 = curve(x0)
  const d = (curve(x0 + 1e-4) - y0) / 1e-4
  const tn = [1 / Math.hypot(1, d), d / Math.hypot(1, d)]
  const Fv = [1.5, 1.1]
  const along = Fv[0] * tn[0] + Fv[1] * tn[1]
  const Ft = [along * tn[0], along * tn[1]], Fn = [Fv[0] - Ft[0], Fv[1] - Ft[1]]
  const ang = (-Math.atan2(tn[1], tn[0]) * 180) / Math.PI
  return (
    <Svg w={440} h={250} label="Vogn på en kurve: kraften F dekomponert langs tangenten (gjør arbeid) og på tvers (ingen bidrag)">
      <polyline points={pts(F, path)} style={line('var-a', { strokeWidth: 3 })} />
      <MidArrow F={F} path={path} s={0.85} />
      <g transform={`translate(${F.X(x0)},${F.Y(y0)}) rotate(${ang})`}>
        <rect x={-22} y={-20} width={44} height={16} rx={3} style={{ fill: `color-mix(in srgb, ${tone('ink')} 12%, var(--bg))`, stroke: tone('ink'), strokeWidth: 1.5 }} />
        <circle cx={-12} cy={-3} r={4} style={{ fill: tone('ink') }} />
        <circle cx={12} cy={-3} r={4} style={{ fill: tone('ink') }} />
      </g>
      <line x1={F.X(x0 + Ft[0])} y1={F.Y(y0 + Ft[1])} x2={F.X(x0 + Fv[0])} y2={F.Y(y0 + Fv[1])} style={line('muted', { strokeWidth: 1, strokeDasharray: '3 3' })} />
      <line x1={F.X(x0 + Fn[0])} y1={F.Y(y0 + Fn[1])} x2={F.X(x0 + Fv[0])} y2={F.Y(y0 + Fv[1])} style={line('muted', { strokeWidth: 1, strokeDasharray: '3 3' })} />
      <Arrow x1={F.X(x0)} y1={F.Y(y0)} x2={F.X(x0 + Fn[0])} y2={F.Y(y0 + Fn[1])} t="muted" />
      <Arrow x1={F.X(x0)} y1={F.Y(y0)} x2={F.X(x0 + Ft[0])} y2={F.Y(y0 + Ft[1])} t="var-c" />
      <Arrow x1={F.X(x0)} y1={F.Y(y0)} x2={F.X(x0 + Fv[0])} y2={F.Y(y0 + Fv[1])} t="var-b" />
      <Label x={F.X(x0 + Fv[0]) + 6} y={F.Y(y0 + Fv[1])} t="var-b" anchor="start">F</Label>
      <Label x={F.X(x0 + Ft[0]) + 6} y={F.Y(y0 + Ft[1]) + 16} t="var-c" anchor="start" size={12}>langs t̂: gjør arbeid</Label>
      <Label x={F.X(x0 + Fn[0]) - 6} y={F.Y(y0 + Fn[1]) - 4} t="muted" anchor="end" size={12}>på tvers: bidrar 0</Label>
      <Label x={F.X(5.8)} y={F.Y(curve(5.8)) + 20} t="var-a" anchor="end">C</Label>
    </Svg>
  )
}

// ---- Visual 2: orientation matters --------------------------------------------------
function Orientation() {
  const curve = (s) => [0.4 + 3.2 * s, 1 + 0.9 * Math.sin(Math.PI * s)]
  const panel = (rev) => {
    const F = frame({ xr: [0, 4], yr: [0, 2.4], w: 260, h: 180, pad: 16 })
    const path = samp(curve, 0, 1, 60)
    const p = rev ? [...path].reverse() : path
    return (
      <Svg w={260} h={180} label={rev ? 'Samme kurve gjennomløpt motsatt vei, −C' : 'Kurven C i et felt som stort sett drar med'}>
        <Quiver F={F} f={() => [1, 0.15]} nx={7} ny={4} k={0.42} />
        <polyline points={pts(F, p)} style={line('var-a', { strokeWidth: 3 })} />
        <MidArrow F={F} path={p} s={0.3} />
        <MidArrow F={F} path={p} s={0.8} />
        <Label x={F.X(2)} y={F.Y(2.05) - 4} t="var-a">{rev ? '−C' : 'C'}</Label>
      </Svg>
    )
  }
  return (
    <div style={{ width: '100%' }}>
      <Columns>
        <div>{panel(false)}<p style={{ textAlign: 'center', margin: 0 }}><M>{String.raw`\int_{\va{C}}\vb{\mathbf{F}}\cdot d\mathbf{r}>0`}</M></p></div>
        <div>{panel(true)}<p style={{ textAlign: 'center', margin: 0 }}><M>{String.raw`\int_{\va{-C}}\vb{\mathbf{F}}\cdot d\mathbf{r}=-\int_{\va{C}}\vb{\mathbf{F}}\cdot d\mathbf{r}<0`}</M></p></div>
      </Columns>
    </div>
  )
}

// ---- Visual 3: four curve types -----------------------------------------------------
function CurveTypes() {
  const F = frame({ xr: [-1.3, 1.3], yr: [-1.1, 1.1], w: 150, h: 130, pad: 10 })
  const shapes = [
    ['enkel, ikke lukket', samp((s) => [-1.1 + 2.2 * s, 0.5 * Math.sin(3 * s)], 0, 1, 50), false],
    ['enkel og lukket', samp((t) => [1.1 * Math.cos(t), 0.8 * Math.sin(t) + 0.1 * Math.sin(3 * t)], 0, TAU, 80), true],
    ['lukket, ikke enkel (åttetall)', samp((t) => [1.1 * Math.sin(t), 0.8 * Math.sin(t) * Math.cos(t) * 1.6], 0, TAU, 100), true],
    ['verken enkel eller lukket', samp((t) => [-1.1 + 0.55 * t / Math.PI + 0.5 * Math.cos(2 * t + 1), 0.7 * Math.sin(2 * t + 1)], 0, 1.7 * Math.PI, 100), false],
  ]
  return (
    <div style={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 8 }}>
      {shapes.map(([lbl, p, closed]) => (
        <div key={lbl} style={{ textAlign: 'center' }}>
          <Svg w={150} h={130} label={lbl}>
            <polyline points={pts(F, p)} style={line('var-a', { strokeWidth: 2.5 })} />
            {!closed && <><circle cx={F.X(p[0][0])} cy={F.Y(p[0][1])} r={3.5} style={{ fill: tone('var-a') }} /><circle cx={F.X(p[p.length - 1][0])} cy={F.Y(p[p.length - 1][1])} r={3.5} style={{ fill: tone('var-a') }} /></>}
          </Svg>
          <div style={{ fontSize: '0.85em' }}>{lbl}</div>
        </div>
      ))}
    </div>
  )
}

// ---- Visual 4: two paths between the same points -----------------------------------
function TwoPaths() {
  const F = frame({ xr: [0, 4], yr: [0, 2.6], w: 360, h: 230, pad: 20 })
  const A = [0.4, 0.6], B = [3.6, 1.4]
  const c1 = samp((s) => [A[0] + (B[0] - A[0]) * s, A[1] + (B[1] - A[1]) * s + 1.1 * Math.sin(Math.PI * s)], 0, 1, 60)
  const c2 = samp((s) => [A[0] + (B[0] - A[0]) * s, A[1] + (B[1] - A[1]) * s - 0.6 * Math.sin(Math.PI * s)], 0, 1, 60)
  return (
    <Svg w={360} h={230} label="To stier C₁ og C₂ fra A til B, og den lukkede kurven C₁ ∪ (−C₂)">
      <polygon points={pts(F, [...c1, ...[...c2].reverse()])} style={{ fill: `color-mix(in srgb, ${tone('var-a')} 10%, transparent)`, stroke: 'none' }} />
      <polyline points={pts(F, c1)} style={line('var-a', { strokeWidth: 2.5 })} />
      <polyline points={pts(F, c2)} style={line('var-b', { strokeWidth: 2.5 })} />
      <MidArrow F={F} path={c1} s={0.55} />
      <MidArrow F={F} path={c2} s={0.55} t="var-b" />
      {[[A, 'A'], [B, 'B']].map(([p, l]) => <g key={l}><circle cx={F.X(p[0])} cy={F.Y(p[1])} r={5} style={{ fill: tone('ink') }} /><Label x={F.X(p[0]) + (l === 'A' ? -8 : 8)} y={F.Y(p[1]) + 5} anchor={l === 'A' ? 'end' : 'start'}>{l}</Label></g>)}
      <Label x={F.X(2)} y={F.Y(2.25) - 4} t="var-a">C₁</Label>
      <Label x={F.X(2)} y={F.Y(0.4) + 18} t="var-b">C₂</Label>
    </Svg>
  )
}

// ---- Visual 5: gravity along a circle ------------------------------------------------
function Gravity() {
  const F = frame({ xr: [-2, 2], yr: [-2, 2], w: 260, h: 260, pad: 18 })
  const R = 1.35
  const stops = Array.from({ length: 8 }, (_, i) => (i * Math.PI) / 4 + Math.PI / 8)
  return (
    <Svg w={260} h={260} label="Sirkel om origo med radielle kraftpiler inn mot sentrum og tangentielle hastighetspiler, med rett vinkel">
      <circle cx={F.X(0)} cy={F.Y(0)} r={R * F.sx} style={line('var-a', { strokeWidth: 2.5 })} />
      <circle cx={F.X(0)} cy={F.Y(0)} r={5} style={{ fill: tone('ink') }} />
      {stops.map((t) => {
        const p = [R * Math.cos(t), R * Math.sin(t)]
        const inw = [-Math.cos(t), -Math.sin(t)], tg = [-Math.sin(t), Math.cos(t)]
        const sq = 0.12
        const c1 = [p[0] + sq * inw[0], p[1] + sq * inw[1]], c2 = [c1[0] + sq * tg[0], c1[1] + sq * tg[1]], c3 = [p[0] + sq * tg[0], p[1] + sq * tg[1]]
        return (
          <g key={t}>
            <Arrow x1={F.X(p[0])} y1={F.Y(p[1])} x2={F.X(p[0] + 0.55 * inw[0])} y2={F.Y(p[1] + 0.55 * inw[1])} t="var-b" head={7} />
            <Arrow x1={F.X(p[0])} y1={F.Y(p[1])} x2={F.X(p[0] + 0.5 * tg[0])} y2={F.Y(p[1] + 0.5 * tg[1])} t="var-a" head={7} />
            <polyline points={pts(F, [c1, c2, c3])} style={line('muted', { strokeWidth: 1 })} />
          </g>
        )
      })}
    </Svg>
  )
}

// ---- Interactive: work of y i − x j around a circle ---------------------------------
function CircleWork() {
  const [R, setR] = useState(2)
  const [ccw, setCcw] = useState(true)
  const [t, setT] = useState(TAU)
  const sgn = ccw ? 1 : -1
  const integrand = -sgn * R * R
  const acc = integrand * t
  const F = frame({ xr: [-3.3, 3.3], yr: [-3.3, 3.3], w: 330, h: 330, pad: 18 })
  const pos = [R * Math.cos(sgn * t), R * Math.sin(sgn * t)]
  const arc = samp((s) => [R * Math.cos(sgn * s), R * Math.sin(sgn * s)], 0, t, 90)
  const vel = [-sgn * Math.sin(sgn * t), sgn * Math.cos(sgn * t)]
  const Fp = [pos[1], -pos[0]]
  // accumulated plot
  const G = { w: 330, h: 330, pl: 50, pr: 14, pt: 18, pb: 34 }
  const lim = 2 * Math.PI * 9
  const GX = (s) => G.pl + (s / TAU) * (G.w - G.pl - G.pr)
  const GY = (v) => G.pt + ((lim - v) / (2 * lim)) * (G.h - G.pt - G.pb)
  const btn = (v, lbl) => (
    <button type="button" onClick={() => setCcw(v)} aria-pressed={ccw === v}
      style={{ padding: '4px 12px', marginRight: 6, borderRadius: 6, border: `1px solid ${tone('var-a')}`, background: ccw === v ? `color-mix(in srgb, ${tone('var-a')} 18%, transparent)` : 'transparent', color: 'inherit', cursor: 'pointer' }}>
      {lbl}
    </button>
  )
  return (
    <Diagram title="Arbeidet av F = y i − x j rundt sirkelen x² + y² = R²"
      caption={String.raw`Slider $R\in[0.5,3]$, bryter for orientering, og $t\in[0,2\pi]$ flytter punktet. Integranden $\vb{\mathbf{F}}\cdot\va{\mathbf{r}'}$ er konstant ($-R^2$ mot klokka, $+R^2$ med klokka), så integralet vokser lineært i $t$. Fullt omløp mot klokka gir $-2\pi R^2$, og ved $R=2$ blir det $-8\pi$.`}
      cite="[Høst2025_IMAA3012_LF.pdf, s. 4–5]">
      <div style={{ width: '100%' }}>
        <div style={{ marginBottom: 8 }}>{btn(true, 'mot klokka')}{btn(false, 'med klokka')}</div>
        <div className="plot-controls">
          <label><span className="plot-param"><M>R</M> = <strong>{R.toFixed(2)}</strong></span>
            <input type="range" min={0.5} max={3} step={0.05} value={R} onChange={(e) => setR(Number(e.target.value))} /></label>
          <label><span className="plot-param"><M>t</M> = <strong>{t.toFixed(2)}</strong></span>
            <input type="range" min={0} max={TAU} step={0.02} value={t} onChange={(e) => setT(Number(e.target.value))} /></label>
        </div>
        <p style={{ textAlign: 'center' }}><M>{String.raw`\vb{\mathbf{F}}\cdot\va{\mathbf{r}'}=${integrand.toFixed(2)},\qquad \int_0^{t}\vb{\mathbf{F}}\cdot\va{\mathbf{r}'}\,dt=\vc{${acc.toFixed(2)}}\qquad(-8\pi\approx-25.13)`}</M></p>
        <Columns>
          <Svg w={330} h={330} label="Feltet y i − x j, sirkelen med radius R og et bevegelig punkt">
            <Axes2 F={F} />
            <Quiver F={F} f={(x, y) => [y, -x]} nx={11} ny={11} k={0.13} max={0.5} />
            <circle cx={F.X(0)} cy={F.Y(0)} r={R * F.sx} style={line('var-a', { strokeWidth: 1.2, strokeDasharray: '4 3' })} />
            <polyline points={pts(F, arc)} style={line('var-c', { strokeWidth: 3.5 })} />
            <Arrow x1={F.X(pos[0])} y1={F.Y(pos[1])} x2={F.X(pos[0] + 0.8 * vel[0])} y2={F.Y(pos[1] + 0.8 * vel[1])} t="var-a" />
            <Arrow x1={F.X(pos[0])} y1={F.Y(pos[1])} x2={F.X(pos[0] + 0.35 * Fp[0])} y2={F.Y(pos[1] + 0.35 * Fp[1])} t="var-b" />
            <circle cx={F.X(pos[0])} cy={F.Y(pos[1])} r={5.5} style={{ fill: tone('ink') }} />
          </Svg>
          <Svg w={G.w} h={G.h} label="Det akkumulerte integralet som funksjon av t">
            <Arrow x1={G.pl} y1={GY(0)} x2={G.w - 4} y2={GY(0)} t="muted" head={7} />
            <Arrow x1={G.pl} y1={G.h - G.pb} x2={G.pl} y2={6} t="muted" head={7} />
            <Label x={G.w - 6} y={GY(0) - 6} t="muted" anchor="end" size={12}>t</Label>
            {[-50, -25, 25, 50].map((v) => <Label key={v} x={G.pl - 6} y={GY(v) + 4} t="muted" anchor="end" size={11}>{v}</Label>)}
            <Label x={GX(TAU)} y={GY(0) + 16} t="muted" size={11}>2π</Label>
            <line x1={G.pl} y1={GY(-8 * Math.PI)} x2={G.w - G.pr} y2={GY(-8 * Math.PI)} style={line('muted', { strokeWidth: 1, strokeDasharray: '3 4' })} />
            <Label x={G.pl + 6} y={GY(-8 * Math.PI) - 4} t="muted" anchor="start" size={11}>−8π</Label>
            <line x1={GX(0)} y1={GY(0)} x2={GX(TAU)} y2={GY(integrand * TAU)} style={line('var-c', { strokeWidth: 1, strokeDasharray: '3 3' })} />
            <line x1={GX(0)} y1={GY(0)} x2={GX(t)} y2={GY(acc)} style={line('var-c', { strokeWidth: 3 })} />
            <circle cx={GX(t)} cy={GY(acc)} r={5} style={{ fill: tone('var-c') }} />
          </Svg>
        </Columns>
      </div>
    </Diagram>
  )
}

const C = ({ c }) => <Cite>{c}</Cite>

export default function Page() {
  return (
    <>
      <Section kind="intuition" title="Bare kraften langs veien gjør arbeid">
        <MentalModel>
          <p><T text={String.raw`Du dytter en vogn langs en sti gjennom et kraftfelt. Bare den delen av kraften som peker langs bevegelsen gjør arbeid, mens kraft på tvers av stien bidrar null.`} /> <C c="[Forelesning13.pdf, lysbilde 3]" /></p>
          <p><T text={String.raw`Linjeintegralet summerer $\vb{\mathbf{F}}\cdot\va{\mathbf{r}'}\,dt=\vc{\mathbf{F}\cdot\hat{\mathbf{t}}}\,ds$ langs kurven. Fordi $\hat{\mathbf{t}}$ snur når du snur kurven, skifter integralet fortegn. Det skiller det fra $\int f\,ds$.`} /> <C c="[IMAX3012.pdf, s. 85, 94; Forelesning28.pdf, Løsning 34c]" /> <T text="Parametriseringen spiller ingen rolle så lenge orienteringen er den samme." /> <C c="[Forelesning13.pdf, lysbilde 8]" /></p>
          <p><T text={String.raw`Er feltet en gradient, $\vb{\mathbf{F}}=\nabla\vd{f}$, slipper du å parametrisere i det hele tatt: integralet er bare forskjellen i $\vd{f}$ mellom endepunktene, og rundt en lukket kurve blir det 0.`} /> <C c="[IMAX3012.pdf, s. 87; Forelesning13.pdf, lysbilde 13–14]" /></p>
        </MentalModel>
      </Section>

      <Section kind="definition" title="Begreper">
        <Columns>
          <Diagram title="Vogn i kraftfelt" cite="[Forelesning13.pdf, lysbilde 3]"
            caption={String.raw`Kraftpilen $\vb{\mathbf{F}}$ dekomponert i en komponent langs $\hat{\mathbf{t}}$ (grønn, gjør arbeid) og en på tvers (grå, ingen bidrag).`}>
            <Cart />
          </Diagram>
          <div>
            <Def term="Linjeintegral av vektorfelt" cite="[IMAX3012.pdf, s. 84–85, Def. 2.8]">
              {String.raw`$\int_{\va{C}}\vb{\mathbf{F}}\cdot d\mathbf{r}=\int_a^b\vb{\mathbf{F}}(\va{\mathbf{r}(t)})\cdot\va{\mathbf{r}'(t)}\,dt$.`}
            </Def>
            <Def term="Komponentform" cite="[IMAX3012.pdf, s. 85; Forelesning13.pdf, lysbilde 5]">
              {String.raw`$\int_a^b\big(P\,x'+Q\,y'+R\,z'\big)\,dt$, også skrevet $\int_CP\,dx+Q\,dy+R\,dz$.`}
            </Def>
            <Def term="Tangentform" cite="[IMAX3012.pdf, s. 94]">
              {String.raw`$\int_C\mathbf{F}\cdot d\mathbf{r}=\int_C\vc{\mathbf{F}\cdot\hat{\mathbf{t}}}\,ds$.`}
            </Def>
          </div>
        </Columns>
        <Columns>
          <Def term="Oppskrift" cite="[Forelesning13.pdf, lysbilde 5]">
            {String.raw`Parametriser $C$, sett $\mathbf{r}(t)$ inn i $\mathbf{F}$, regn ut $\mathbf{r}'(t)$, ta skalarproduktet og integrer.`}
          </Def>
          <Def term="Arbeid" cite="[IMAX3012.pdf, s. 86, Def. 2.9]">
            {String.raw`$\vc{W}=\int_C\mathbf{F}\cdot d\mathbf{r}$.`}
          </Def>
        </Columns>
        <Diagram title="Orientering teller" cite="[Forelesning13.pdf, lysbilde 8]"
          caption={String.raw`Venstre: kurven $C$ i et felt som stort sett drar med, $\int_C>0$. Høyre: samme kurve gjennomløpt motsatt vei ($-C$), der alle bidrag skifter fortegn. Feltet er tegnet skjematisk.`}>
          <Orientation />
        </Diagram>
        <Columns>
          <Def term="Orientering" cite="[IMAX3012.pdf, s. 85]">
            {String.raw`$\int_{-C}\mathbf{F}\cdot d\mathbf{r}=-\int_C\mathbf{F}\cdot d\mathbf{r}$.`}
          </Def>
          <Def term="Linearitet og oppdeling" cite="[Forelesning13.pdf, lysbilde 7]">
            {String.raw`$\int_C(\lambda\mathbf{F}+\mathbf{G})\cdot d\mathbf{r}=\lambda\int_C\mathbf{F}\cdot d\mathbf{r}+\int_C\mathbf{G}\cdot d\mathbf{r}$, og $\int_{C_1\cup C_2}=\int_{C_1}+\int_{C_2}$.`}
          </Def>
        </Columns>
        <Columns>
          <Diagram title="Gravitasjon langs sirkel" cite="[IMAX3012.pdf, s. 86, Eks. 2.10]"
            caption={String.raw`Radielle kraftpiler $\vb{\mathbf{F}}$ inn mot sentrum og tangentielle hastighetspiler $\va{\mathbf{r}'}$, med rett vinkel. Derfor er $\mathbf{F}\cdot d\mathbf{r}=0$ overalt og $W=0$.`}>
            <Gravity />
          </Diagram>
          <Def term="Fundamentalteoremet for linjeintegraler" cite="[IMAX3012.pdf, s. 87, Teorem 2.3.1]">
            {String.raw`$\int_C\nabla\vd{f}\cdot d\mathbf{r}=\vd{f}(\mathbf{r}(b))-\vd{f}(\mathbf{r}(a))$, når $\nabla f$ er kontinuerlig på $C$.`}
          </Def>
        </Columns>
        <Diagram title="Fire kurvetyper" cite="[IMAX3012.pdf, s. 88, Def. 2.11; Forelesning13.pdf, lysbilde 17]"
          caption="Endepunktene er markert der kurven ikke er lukket.">
          <CurveTypes />
        </Diagram>
        <Columns>
          <Def term="Lukket / enkel kurve" cite="[IMAX3012.pdf, s. 88, 98, Def. 2.11]">
            {String.raw`Lukket betyr at start = slutt, enkel betyr at kurven ikke krysser seg selv. Notasjonen $\oint$ brukes for lukkede kurver.`}
          </Def>
          <Def term="Uavhengig av sti" cite="[IMAX3012.pdf, s. 88, Def. 2.10]">
            {String.raw`Samme verdi for alle kurver i $D$ med samme start- og sluttpunkt.`}
          </Def>
        </Columns>
        <Columns>
          <Diagram title="To stier mellom samme punkter" cite="[Forelesning13.pdf, lysbilde 19]"
            caption={String.raw`Den lukkede kurven $C_1\cup(-C_2)$ gir $\oint=\int_{C_1}-\int_{C_2}$. Altså er $\oint=0$ akkurat når $\int_{C_1}=\int_{C_2}$.`}>
            <TwoPaths />
          </Diagram>
          <Def term="Sirkulasjon" cite="[IMAX3012.pdf, s. 88; Forelesning13.pdf, lysbilde 18–19]">
            {String.raw`$\oint_C\mathbf{F}\cdot d\mathbf{r}=0$ for alle lukkede $C$ $\iff$ integralet er uavhengig av sti.`}
          </Def>
        </Columns>
        <p className="note"><T text="Merk: eksempelnummereringen er forskjøvet. Notatenes Eks. 2.9 (linjestykke) er forelesningens Eks. 2.8, og notatenes Eks. 2.10 (gravitasjon) er forelesningens Eks. 2.9." /> <C c="[IMAX3012.pdf, s. 85–86; Forelesning13.pdf, lysbilde 6, 11]" /></p>
      </Section>

      <Section kind="equation" title="Formler">
        <Gap>kursmaterialet oppgir ingen enheter for linjeintegraler eller arbeid. Enhetskolonnen står derfor som «—».</Gap>
        <Eq id="linjeint" />
        <CircleWork />
        <Eq id="fundamental" />
      </Section>

      <Section kind="example" title="Eksempler">
        <Example
          title={String.raw`H2025 oppgave 8: $\oint_C\mathbf{F}\cdot d\mathbf{r}$ for $\mathbf{F}=y\,\mathbf{i}-x\,\mathbf{j}$, $C$: $x^2+y^2=4$ mot klokka`}
          cite="[Høst2025_IMAA3012_LF.pdf, s. 4–5]"
          steps={[
            { title: 'Parametriser', body: String.raw`$\va{\mathbf{r}(t)}=2\cos t\,\mathbf{i}+2\sin t\,\mathbf{j}$, $0\le t\le2\pi$.` },
            { title: 'Feltet på kurven', body: String.raw`$\vb{\mathbf{F}(\mathbf{r}(t))}=2\sin t\,\mathbf{i}-2\cos t\,\mathbf{j}$.` },
            { title: 'Hastighet', body: String.raw`$\va{\mathbf{r}'(t)}=-2\sin t\,\mathbf{i}+2\cos t\,\mathbf{j}$.` },
            { title: 'Skalarprodukt', body: String.raw`$-4\sin^2t-4\cos^2t=-4$.` },
            { title: 'Integrer', body: String.raw`$\int_0^{2\pi}(-4)\,dt=\vc{-8\pi}$, alternativ (c).` },
          ]}
        />
        <FadedExample
          title={String.raw`V2026-feb oppgave 6: $\int_C\mathbf{F}\cdot d\mathbf{r}$, $\mathbf{F}=2x\,\mathbf{i}-\mathbf{j}$, $C$ = grafen til $y=x^2$, $x\in[-1,1]$, økende $x$`}
          cite="[26KontFebruar_IMAx3012_LF.pdf, s. 5]"
          steps={[
            { body: String.raw`Parametriser $C$ med $x$ som parameter. Svar: $\mathbf{r}(x)=x\,\mathbf{i}+x^2\,\mathbf{j}$, $-1\le x\le1$.`, hidden: true },
            { body: String.raw`Finn $\mathbf{r}'(x)$ og $\mathbf{F}(\mathbf{r}(x))$. Svar: $\mathbf{r}'=\mathbf{i}+2x\,\mathbf{j}$ og $\mathbf{F}=(2x,-1)$.`, hidden: true },
            { body: String.raw`Skalarprodukt og integral. Svar: $\int_{-1}^1(2x-2x)\,dx=0$, alternativ (a).`, hidden: true },
            { body: String.raw`Kontroll: finnes et potensial? Svar: ja, $f=x^2-y$, og $f(1,1)-f(-1,1)=0-0=0$.`, hidden: true },
          ]}
        />
      </Section>

      <Section kind="trap" title="Eksamensfeller">
        <Trap title="Fortegn ved omvendt orientering" cite="[Forelesning28.pdf, Løsning 23b]">
          {String.raw`«Med klokka» gir motsatt fortegn av «mot klokka». F28 oppg. 23b gir $-12\pi$ med klokka.`}
        </Trap>
        <Trap title={String.raw`Forveksle $\int f\,ds$ og $\int\mathbf{F}\cdot d\mathbf{r}$`} cite="[Forelesning28.pdf, Løsning 34c]">
          {'Bare det siste skifter fortegn ved omvendt retning.'}
        </Trap>
        <Trap title="Regne i stedet for å se" cite="[25Prove_IMAx3012_LF.pdf, s. 20]">
          {String.raw`Er $\mathbf{F}$ konservativt (f.eks. $y\,\mathbf{i}+x\,\mathbf{j}=\nabla(xy)$), er $\oint=0$ uten regning. Prøve 2025 9 viser tre veier: parametrisering, potensial og Green.`}
        </Trap>
        <Trap title="Kraft vinkelrett på bevegelsen gjør ikke arbeid" cite="[IMAX3012.pdf, s. 86]">
          {String.raw`Radiell gravitasjon langs en sirkel gir $W=0$.`}
        </Trap>
        <Trap title="Fundamentalteoremet krever et gradientfelt" cite="[IMAX3012.pdf, s. 87]">
          {String.raw`Sjekk først at $\mathbf{F}=\nabla f$ (side 20) før du bruker endepunktene.`}
        </Trap>
        <Trap title="Flervalgsformat" cite="[25Prove_IMAx3012_LF.pdf, s. 20]">
          {'I Prøve 2025 9 skulle bokstaven skrives inn, ikke verdien. LF påpeker selv tvetydigheten.'}
        </Trap>
      </Section>
    </>
  )
}
