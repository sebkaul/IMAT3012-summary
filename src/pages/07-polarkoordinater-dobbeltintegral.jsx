import { useState } from 'react'
import {
  Section, MentalModel, Def, Eq, Example, FadedExample, Trap, Columns, Cite,
  Diagram, Svg, Arrow, Label, M, T, tone,
} from '../components'

// Variable colors (one role each, the whole page):
//   a = r (distance)   b = θ (angle)   c = r-limits h₁(θ), h₂(θ), g(θ)
//   d = the extra Jacobian factor r in r dr dθ   e = angle limits α, β

export const meta = {
  title: 'Dobbeltintegraler i polarkoordinater – dA = r dr dθ',
  topic: 'multiple-integraler',
  examWeight: {
    level: 'high',
    note: 'Flervalg på 3 av 4 sett: H2025 2 (trekant i polar), V2026-feb 3 (trekant, r0 og α(r)), V2026-mai 1 (halvdisk); pluss Prøve 2025 4 (forskjøvet polar); F27 oppg. 4, 17 og F28 oppg. 27, 39',
  },
  // PageLayout renders examTasks as plain text, so math is written in Unicode here.
  examTasks: [
    'H2025 task 2: trekanten (0,0), (−1,1), (1,1) i polar. Svar: ∫_{π/4}^{3π/4} ∫₀^{1/sin θ} r dr dθ. [Høst2025_IMAA3012_LF.pdf, s. 1–2]',
    'V2026-feb task 3: trekanten (0,0), (5,0), (5,12), der ∫₀^{arctan 2.4} ∫₀^{5/cos φ} splittes med θ innerst. Svar: r₀ = 13, α(r) = arccos(5/r). [26KontFebruar_IMAx3012_LF.pdf, s. 2–3]',
    'V2026-mai task 1: ∬_D y√(x² + y²) dA over øvre halvdisk med radius 2, svar 8. [26Kont_IMAx3012_LF.pdf, s. 1]',
    'Prøve 2025 task 4: polar med forskjøvet origo (se side 08). [25Prove_IMAx3012_LF.pdf, s. 4–5]',
    'V2026-mai task 12c / H2025 task 13c: fluks over disker, regnet i polarkoordinater. [26Kont_IMAx3012_LF.pdf, s. 10; Høst2025_IMAA3012_LF.pdf, s. 13]',
  ],
  buildsOn: ['03-integrasjon-og-polar-repetisjon', '05-generelle-omrader', '06-anvendelser-dobbeltintegral'],
  usedIn: ['08-variabelbytte-jacobi', '10-sylinderkoordinater', '12-tyngdepunkt-og-treghetsmoment', '22-greens-teorem'],
  sources: [
    '[IMAX3012.pdf, s. 32–39]',
    '[Forelsening3.pdf, lysbilde 9–22]',
    '[Forelesning27.pdf, Løsning 4, 17]',
    '[Forelesning28.pdf, Løsning 27, 39]',
    '[Høst2025_IMAA3012_LF.pdf, s. 1–2, 13]',
    '[26KontFebruar_IMAx3012_LF.pdf, s. 2–3]',
    '[26Kont_IMAx3012_LF.pdf, s. 1, 10]',
    '[25Prove_IMAx3012_LF.pdf, s. 4–5]',
  ],
  questions: [
    { id: 'p1', kind: 'pretest',
      q: String.raw`Hva er arealelementet $dA$ i polarkoordinater?`,
      a: String.raw`$dA=r\,dr\,d\theta$. [IMAX3012.pdf, s. 33, Def. 1.3; Forelsening3.pdf, lysbilde 15]` },
    { id: 'p2', kind: 'pretest',
      q: String.raw`Hvordan ser enhetsdisken ut i $(r,\theta)$-planet?`,
      a: String.raw`Som et rektangel: $0\le r\le1$, $0\le\theta\le2\pi$. [IMAX3012.pdf, s. 32; Forelsening3.pdf, lysbilde 13]` },
    { id: 'p3', kind: 'pretest',
      q: 'Når lønner det seg å bytte til polarkoordinater?',
      a: String.raw`Når $D$ er en disk, ring eller sektor sentrert i origo, og/eller integranden inneholder $x^2+y^2$. [Forelsening3.pdf, lysbilde 22]` },
    { id: 't1',
      q: String.raw`Regn ut $\iint_Dxy\,dA$ for $D:\ 1\le x^2+y^2\le9,\ x\ge0,\ y\ge0$.`,
      a: String.raw`$\int_0^{\pi/2}\cos\theta\sin\theta\,d\theta\cdot\int_1^3r^3\,dr=\tfrac12\cdot\tfrac{80}{4}=10$. [Forelesning27.pdf, Løsning 4]` },
    { id: 't2',
      q: String.raw`$D$ er disken med radius 2 om origo. Hva er $\iint_De^{-(x^2+y^2)}\,dA$?`,
      a: String.raw`$2\pi\big[-\tfrac12e^{-r^2}\big]_0^2=\pi(1-e^{-4})$. [Forelesning27.pdf, Løsning 17]` },
    { id: 't3',
      q: String.raw`Skriv $\int_{-1}^1\int_{-\sqrt{1-x^2}}^0\cos(x^2+y^2)\,dy\,dx$ i polarkoordinater.`,
      a: String.raw`Nedre halvdisk: $\int_\pi^{2\pi}\int_0^1r\cos(r^2)\,dr\,d\theta$. [IMAX3012.pdf, s. 37, Eks. 1.15; Forelsening3.pdf, lysbilde 21]` },
    { id: 't4',
      q: String.raw`Finn arealet innenfor kardioiden $r=1+\cos\theta$.`,
      a: String.raw`$\tfrac12\int_0^{2\pi}(1+\cos\theta)^2\,d\theta=\tfrac12(2\pi+0+\pi)=\tfrac{3\pi}2$. Her er $r\ge0$ overalt, så $[0,2\pi]$ er riktig. [Forelesning28.pdf, Løsning 39c]` },
    { id: 't5',
      q: String.raw`Hvorfor holder $\theta\in[0,\pi]$ for sirkelen $x^2+(y-R)^2=R^2$?`,
      a: String.raw`Den ligger i øvre halvplan og tangerer origo. Stråler med $\theta\in(\pi,2\pi)$ peker nedover og treffer den aldri, og $r=2R\sin\theta<0$ der. [IMAX3012.pdf, s. 35]` },
  ],
  equations: [
    {
      id: 'polar', label: 'Dobbeltintegral i polarkoordinater',
      tex: String.raw`\iint_D f(x,y)\,dA=\int_{\ve{\alpha}}^{\ve{\beta}}\int_{\vc{h_1(\theta)}}^{\vc{h_2(\theta)}}f(\va{r}\cos\vb{\theta},\,\va{r}\sin\vb{\theta})\,\vd{r}\,d\va{r}\,d\vb{\theta}`,
      vars: [
        { sym: String.raw`\va{r}`, desc: 'avstand til origo (enhet ikke oppgitt; lengde)', unit: String.raw`\text{GAP}` },
        { sym: String.raw`\vb{\theta}`, desc: String.raw`vinkel fra positiv $x$-akse`, unit: '\\mathrm{rad}' },
        { sym: String.raw`\vc{h_1(\theta)},\vc{h_2(\theta)}`, desc: 'indre og ytre radius som funksjon av vinkelen (enhet ikke oppgitt)', unit: String.raw`\text{GAP}` },
        { sym: String.raw`\ve{\alpha},\ve{\beta}`, desc: 'vinkelgrenser', unit: '\\mathrm{rad}' },
      ],
      note: String.raw`Notatene påpeker at $dA=dr\,d\theta$ er feil også ut fra enhetene: et areal skal ha enhet $\mathrm{m^2}$.`,
      cite: '[IMAX3012.pdf, s. 33]',
      check: { status: 'verified', note: 'IMAX3012 s. 33, «Konverteringsformler Polarkoordinater», identisk.' },
    },
    {
      id: 'jacobi', label: 'Arealelementet (Jacobi for polar)',
      tex: String.raw`dA=\vd{r}\,d\va{r}\,d\vb{\theta},\qquad \frac{\partial(x,y)}{\partial(r,\theta)}=\begin{vmatrix}\cos\theta&-r\sin\theta\\\sin\theta&r\cos\theta\end{vmatrix}=\vd{r}`,
      vars: [{ sym: String.raw`\partial(x,y)/\partial(r,\theta)`, desc: 'Jacobideterminanten (enhet ikke oppgitt)', unit: String.raw`\text{GAP}` }],
      note: String.raw`Omvendt er $\partial(r,\theta)/\partial(x,y)=1/r$. Ikke bland dem.`,
      cite: '[IMAX3012.pdf, s. 38–39; Forelesning28.pdf, Løsning 27]',
      check: { status: 'verified', note: 'IMAX3012 s. 33, Definisjon 1.3 (1.6), og s. 38–39: Jacobimatrisen og determinanten = r.' },
    },
    {
      id: 'kurve', label: 'Areal innenfor en polarkurve',
      tex: String.raw`A=\int_{\ve{\alpha}}^{\ve{\beta}}\int_0^{\vc{g(\theta)}}\vd{r}\,d\va{r}\,d\vb{\theta}=\frac12\int_{\ve{\alpha}}^{\ve{\beta}}\vc{g(\theta)}^2\,d\vb{\theta}`,
      vars: [{ sym: String.raw`\vc{g(\theta)}`, desc: String.raw`polarkurve, $g\ge0$`, unit: '—' }],
      note: String.raw`Forutsetter $g\ge0$ og at hver del av området telles én gang.`,
      cite: '[Forelesning28.pdf, Løsning 39]',
      check: { status: 'verified', note: 'Forelesning28, Løsning 39a, identisk (og «Lærdom» om g ≥ 0).' },
    },
  ],
}

// ---- 2D frame -------------------------------------------------------------------
function frame({ w, h, x: [x0, x1], y: [y0, y1], pad = 20, equal = true }) {
  const sx0 = (w - 2 * pad) / (x1 - x0), sy0 = (h - 2 * pad) / (y1 - y0)
  const sx = equal ? Math.min(sx0, sy0) : sx0, sy = equal ? sx : sy0
  const ox = w / 2 - (sx * (x0 + x1)) / 2, oy = h / 2 + (sy * (y0 + y1)) / 2
  return { P: ([x, y]) => [ox + sx * x, oy - sy * y], x0, x1, y0, y1 }
}
const pts = (F, list) => list.map((p) => F.P(p).join(',')).join(' ')
const line = (t, extra = {}) => ({ fill: 'none', stroke: tone(t), strokeWidth: 2, ...extra })
const area = (t, pct = 16) => ({ fill: `color-mix(in srgb, ${tone(t)} ${pct}%, transparent)`, stroke: 'none' })
const samp = (f, a, b, n = 60) => Array.from({ length: n + 1 }, (_, i) => f(a + ((b - a) * i) / n))
const arc = (r, a0, a1, n = 50) => samp((a) => [r * Math.cos(a), r * Math.sin(a)], a0, a1, n)
function Axes2({ F, xl = 'x', yl = 'y', ticks = [] }) {
  const [ax, ay] = F.P([F.x0, 0]), [bx] = F.P([F.x1, 0]), [cx, cy] = F.P([0, F.y0]), [, dy] = F.P([0, F.y1])
  return (
    <g>
      <Arrow x1={ax} y1={ay} x2={bx} y2={ay} t="muted" head={8} />
      <Arrow x1={cx} y1={cy} x2={cx} y2={dy} t="muted" head={8} />
      <Label x={bx - 4} y={ay + 18} t="muted" anchor="end" size={13}>{xl}</Label>
      <Label x={cx + 8} y={dy + 12} t="muted" anchor="start" size={13}>{yl}</Label>
      {ticks.map(([x, y, s], i) => {
        const [px, py] = F.P([x, y])
        return <Label key={i} x={px + (y === 0 ? 0 : -7)} y={py + (y === 0 ? 17 : 4)} t="muted" anchor={y === 0 ? 'middle' : 'end'} size={12}>{s}</Label>
      })}
    </g>
  )
}
const Txt = ({ F, p, children, t = 'ink', dx = 0, dy = 0, anchor = 'middle', size = 13 }) => {
  const [x, y] = F.P(p)
  return <Label x={x + dx} y={y + dy} t={t} anchor={anchor} size={size}>{children}</Label>
}
const Dot = ({ F, p, t = 'ink', r = 4 }) => { const [x, y] = F.P(p); return <circle cx={x} cy={y} r={r} style={{ fill: tone(t) }} /> }

// ---- Visual 1: the polar area element ----------------------------------------------
function AreaElement() {
  const F = frame({ w: 400, h: 320, x: [-0.2, 3.4], y: [-0.2, 2.6], pad: 10 })
  const r = 2.2, dr = 0.6, t = 0.42, dt = 0.28
  const cell = [...arc(r, t, t + dt, 20), ...arc(r + dr, t + dt, t, 20)]
  return (
    <Svg w={400} h={320} label="Lite polarrektangel mellom r og r+Δr og vinklene θ og θ+Δθ">
      <Axes2 F={F} />
      <polyline points={pts(F, [[0, 0], [3.2 * Math.cos(t), 3.2 * Math.sin(t)]])} style={line('muted', { strokeWidth: 1.3 })} />
      <polyline points={pts(F, [[0, 0], [3.2 * Math.cos(t + dt), 3.2 * Math.sin(t + dt)]])} style={line('muted', { strokeWidth: 1.3 })} />
      <polyline points={pts(F, arc(r, 0.15, 1.0))} style={line('muted', { strokeWidth: 1, strokeDasharray: '4 4' })} />
      <polyline points={pts(F, arc(r + dr, 0.15, 1.0))} style={line('muted', { strokeWidth: 1, strokeDasharray: '4 4' })} />
      <polygon points={pts(F, cell)} style={{ ...area('topic', 35), stroke: tone('topic'), strokeWidth: 2 }} />
      <polyline points={pts(F, arc(0.7, 0, t))} style={line('var-b', { strokeWidth: 1.5 })} />
      <polyline points={pts(F, arc(0.95, t, t + dt))} style={line('var-b', { strokeWidth: 2.5 })} />
      <Txt F={F} p={[0.8 * Math.cos(t / 2), 0.8 * Math.sin(t / 2)]} t="var-b" anchor="start" dx={2}>θ</Txt>
      <Txt F={F} p={[1.05 * Math.cos(t + dt / 2), 1.05 * Math.sin(t + dt / 2)]} t="var-b" anchor="start" dx={4}>Δθ</Txt>
      <Txt F={F} p={[(r + dr / 2) * Math.cos(t), (r + dr / 2) * Math.sin(t)]} t="var-a" dy={18}>Δr</Txt>
      <Txt F={F} p={[(r + dr) * Math.cos(t + dt / 2), (r + dr) * Math.sin(t + dt / 2)]} t="var-d" anchor="start" dx={8}>r Δθ</Txt>
      <Txt F={F} p={[(r + dr / 2) * Math.cos(t + dt / 2), (r + dr / 2) * Math.sin(t + dt / 2)]} dy={5} size={12}>ΔA</Txt>
      <Txt F={F} p={[r * Math.cos(0.95), r * Math.sin(0.95)]} t="muted" anchor="end" dx={-6} size={12}>r</Txt>
      <Txt F={F} p={[(r + dr) * Math.cos(0.95), (r + dr) * Math.sin(0.95)]} t="muted" anchor="start" dx={4} dy={-4} size={12}>r + Δr</Txt>
    </Svg>
  )
}

// ---- Interactive + visual 2: polar box → annular sector -----------------------------
function PolarBox() {
  const [r1, setR1] = useState(1)
  const [r2, setR2] = useState(2)
  const [al, setAl] = useState(Math.PI / 4)
  const [be, setBe] = useState((5 * Math.PI) / 4)
  const lo = Math.min(r1, r2), hi = Math.max(r1, r2), a0 = Math.min(al, be), a1 = Math.max(al, be)
  const A = 0.5 * (hi * hi - lo * lo) * (a1 - a0)
  const L = frame({ w: 300, h: 300, x: [-0.3, 3.4], y: [-0.4, 6.8], pad: 14, equal: false })
  const R = frame({ w: 320, h: 300, x: [-3.3, 3.3], y: [-3.3, 3.3], pad: 10 })
  const sector = [...arc(lo, a0, a1), ...arc(hi, a1, a0)]
  const f = (v) => v.toFixed(2)
  const sl = [
    ['r₁', r1, setR1, 0, 3], ['r₂', r2, setR2, 0, 3], ['α', al, setAl, 0, 2 * Math.PI], ['β', be, setBe, 0, 2 * Math.PI],
  ]
  return (
    <Diagram title={String.raw`Boks i $(r,\theta)$ blir ringsektor i $(x,y)$`}
      caption={String.raw`Slidere: $\va{r_1},\va{r_2}\in[0,3]$ og $\ve{\alpha},\ve{\beta}\in[0,2\pi]$. Startverdiene $1\le r\le2$, $\pi/4\le\theta\le5\pi/4$ er fra Eks. 1.9 i forelesningen. Arealet er $\tfrac12(r_2^2-r_1^2)(\beta-\alpha)$.`}
      cite="[IMAX3012.pdf, s. 36; Forelsening3.pdf, lysbilde 18–19]">
      <div style={{ width: '100%' }}>
        <div className="plot-controls">
          {sl.map(([n, v, set, mn, mx]) => (
            <label key={n}>
              <span className="plot-param">{n} = <strong>{f(v)}</strong></span>
              <input type="range" min={mn} max={mx} step={0.01} value={v} onChange={(e) => set(Number(e.target.value))} />
            </label>
          ))}
        </div>
        <p style={{ textAlign: 'center' }}><M>{String.raw`\text{Areal}=\tfrac12(${f(hi)}^2-${f(lo)}^2)(${f(a1)}-${f(a0)})=${A.toFixed(3)}`}</M></p>
        <Columns>
          <Svg w={300} h={300} label="Rektangel i (r, θ)-planet">
            <Axes2 F={L} xl="r" yl="θ" ticks={[[1, 0, '1'], [2, 0, '2'], [3, 0, '3'], [0, Math.PI, 'π'], [0, 2 * Math.PI, '2π']]} />
            <polygon points={pts(L, [[lo, a0], [hi, a0], [hi, a1], [lo, a1]])} style={{ ...area('topic', 30), stroke: tone('topic'), strokeWidth: 2 }} />
            <polyline points={pts(L, [[lo, -0.1], [lo, a1]])} style={line('var-a', { strokeWidth: 1, strokeDasharray: '3 3' })} />
            <polyline points={pts(L, [[hi, -0.1], [hi, a1]])} style={line('var-a', { strokeWidth: 1, strokeDasharray: '3 3' })} />
            <polyline points={pts(L, [[-0.1, a0], [hi, a0]])} style={line('var-e', { strokeWidth: 1, strokeDasharray: '3 3' })} />
            <polyline points={pts(L, [[-0.1, a1], [hi, a1]])} style={line('var-e', { strokeWidth: 1, strokeDasharray: '3 3' })} />
          </Svg>
          <Svg w={320} h={300} label="Ringsektor i xy-planet">
            <Axes2 F={R} />
            <polyline points={pts(R, arc(lo, 0, 2 * Math.PI, 80))} style={line('muted', { strokeWidth: 1, strokeDasharray: '3 4' })} />
            <polyline points={pts(R, arc(hi, 0, 2 * Math.PI, 80))} style={line('muted', { strokeWidth: 1, strokeDasharray: '3 4' })} />
            <polygon points={pts(R, sector)} style={{ ...area('topic', 30), stroke: tone('topic'), strokeWidth: 2 }} />
            <polyline points={pts(R, [[0, 0], [3.1 * Math.cos(a0), 3.1 * Math.sin(a0)]])} style={line('var-e', { strokeWidth: 1.2 })} />
            <polyline points={pts(R, [[0, 0], [3.1 * Math.cos(a1), 3.1 * Math.sin(a1)]])} style={line('var-e', { strokeWidth: 1.2 })} />
          </Svg>
        </Columns>
      </div>
    </Diagram>
  )
}

// ---- Visual 3: the shifted circle r = 2R sin θ ----------------------------------------
function ShiftedCircle() {
  const F = frame({ w: 340, h: 320, x: [-1.6, 1.6], y: [-0.6, 2.4], pad: 10 })
  const R = 1, th = 1.0, rr = 2 * R * Math.sin(th)
  const P = [rr * Math.cos(th), rr * Math.sin(th)]
  return (
    <Svg w={340} h={320} label="Sirkelen x² + (y − R)² = R² som tangerer origo, med en stråle til punktet P">
      <polygon points={pts(F, [[-1.6, 0], [1.6, 0], [1.6, -0.6], [-1.6, -0.6]])} style={area('muted', 14)} />
      <Axes2 F={F} />
      <polyline points={pts(F, arc(R, 0, 2 * Math.PI, 90).map(([x, y]) => [x, y + R]))} style={line('topic', { strokeWidth: 2.5 })} />
      <polyline points={pts(F, [[0, 0], [2.2 * Math.cos(th), 2.2 * Math.sin(th)]])} style={line('var-b', { strokeWidth: 1.2 })} />
      <polyline points={pts(F, [[0, 0], P])} style={line('var-a', { strokeWidth: 3 })} />
      <polyline points={pts(F, arc(0.35, 0, th))} style={line('var-b', { strokeWidth: 2 })} />
      <Dot F={F} p={[0, R]} /><Dot F={F} p={P} /><Dot F={F} p={[0, 0]} />
      <Txt F={F} p={[0, R]} dx={-8} dy={4} anchor="end">C = (0, R)</Txt>
      <Txt F={F} p={P} dx={8} dy={-4} anchor="start">P</Txt>
      <Txt F={F} p={[0, 0]} dx={-8} dy={16} anchor="end">O</Txt>
      <Txt F={F} p={[0.45, 0.2]} t="var-b" anchor="start">θ</Txt>
      <Txt F={F} p={[P[0] / 2, P[1] / 2]} t="var-a" dx={10} dy={8} anchor="start">r = 2R sin θ</Txt>
      <Txt F={F} p={[0.8, -0.4]} t="muted" size={11}>θ ∈ (π, 2π): treffer aldri</Txt>
    </Svg>
  )
}

// ---- Visual 4: the triangle in polar coordinates (H2025 2) -----------------------------
function PolarTriangle() {
  const F = frame({ w: 340, h: 260, x: [-2.1, 2.1], y: [-0.2, 1.6], pad: 10 })
  const th = 1.15
  const end = [Math.cos(th) / Math.sin(th), 1]
  return (
    <Svg w={340} h={260} label="Trekanten (0,0), (−1,1), (1,1) med strålene π/4 og 3π/4 og linjen y = 1">
      <Axes2 F={F} ticks={[[-1, 0, '−1'], [1, 0, '1'], [0, 1, '1']]} />
      <polygon points={pts(F, [[0, 0], [-1, 1], [1, 1]])} style={{ ...area('topic', 22), stroke: tone('topic'), strokeWidth: 2 }} />
      <polyline points={pts(F, [[0, 0], [1.35, 1.35]])} style={line('var-e', { strokeWidth: 1.3, strokeDasharray: '5 4' })} />
      <polyline points={pts(F, [[0, 0], [-1.35, 1.35]])} style={line('var-e', { strokeWidth: 1.3, strokeDasharray: '5 4' })} />
      <polyline points={pts(F, [[-1.45, 1], [1.45, 1]])} style={line('var-c', { strokeWidth: 2.5 })} />
      <polyline points={pts(F, [[0, 0], end])} style={line('var-a', { strokeWidth: 3 })} />
      <Dot F={F} p={end} />
      <Txt F={F} p={[1.35, 1.35]} t="var-e" anchor="start" dx={4}>θ = π/4</Txt>
      <Txt F={F} p={[-1.3, 1.3]} t="var-e" anchor="end" dx={-4}>θ = 3π/4</Txt>
      <Txt F={F} p={[-2.0, 1]} t="var-c" anchor="start" dy={18}>y = 1:  r = 1/sin θ</Txt>
    </Svg>
  )
}

const C = ({ c }) => <Cite>{c}</Cite>

export default function Page() {
  return (
    <>
      <Section kind="intuition" title="Disker blir rektangler, men hver rute får en ekstra r">
        <MentalModel>
          <p><T text={String.raw`Disker og ringer er kronglete i $x,y$, fordi grensene får kvadratrøtter som $\pm\sqrt{1-x^2}$. I $(\va{r},\vb{\theta})$ blir de derimot rektangler med konstante grenser.`} /> <C c="[IMAX3012.pdf, s. 32; Forelsening3.pdf, lysbilde 12–13]" /></p>
          <p><T text={String.raw`Prisen er at et lite «polarrektangel» mellom $\va{r}$ og $\va{r}+\Delta r$ og vinkler $\vb{\theta}$ og $\vb{\theta}+\Delta\theta$ ikke har areal $\Delta r\Delta\theta$. Siden langs buen er $\vd{r}\Delta\theta$, så arealet blir $\approx \vd{r}\,\Delta r\,\Delta\theta$.`} /> <C c="[IMAX3012.pdf, s. 33, Figur 1.7; Forelsening3.pdf, lysbilde 14]" /></p>
          <p><T text={String.raw`Ekstrafaktoren $\vd{r}$ er Jacobideterminanten for polarkoordinater, og den gjør ofte integralet regnbart: $e^{-x^2}$ har ingen antiderivert, men $\vd{r}e^{-r^2}$ har det.`} /> <C c="[IMAX3012.pdf, s. 33; Forelesning27.pdf, Løsning 17]" /></p>
          <p><T text={String.raw`Når randen ikke er en sirkel om origo, for eksempel en rett linje, blir den ytre grensen for $\va{r}$ en funksjon av $\vb{\theta}$, som $\vc{r=1/\sin\theta}$ for linjen $y=1$.`} /> <C c="[Høst2025_IMAA3012_LF.pdf, s. 2]" /></p>
        </MentalModel>
      </Section>

      <Section kind="definition" title="Begreper">
        <Columns>
          <Diagram title="Arealelementet i polarkoordinater" cite="[IMAX3012.pdf, s. 33, Figur 1.7; Forelsening3.pdf, lysbilde 14]"
            caption={String.raw`To stråler med vinkelavstand $\Delta\theta$ og to buer med radius $r$ og $r+\Delta r$. Feltet $\Delta A$ har sidene $\va{\Delta r}$ (radielt) og $\vd{r}\,\Delta\theta$ (bue).`}>
            <AreaElement />
          </Diagram>
          <div>
            <Def term="Polartransformasjon" cite="[IMAX3012.pdf, s. 32, (1.4)–(1.5)]">
              {String.raw`$x=\va{r}\cos\vb{\theta}$, $y=\va{r}\sin\vb{\theta}$, $x^2+y^2=\va{r}^2$.`}
            </Def>
            <Def term="Arealelement" cite="[IMAX3012.pdf, s. 33, Def. 1.3]">
              {String.raw`$dA=\vd{r}\,d\va{r}\,d\vb{\theta}$. Faktoren $\vd{r}$ kalles Jacobideterminanten for polarkoordinater.`}
            </Def>
            <Def term={String.raw`Hvorfor $r$, geometrisk`} cite="[Forelesning28.pdf, Løsning 27]">
              {String.raw`Polarrektangelet har sider $\Delta r$ langs strålen og $\vd{r}\Delta\theta$ langs sirkelbuen.`}
            </Def>
          </div>
        </Columns>

        <Columns>
          <Def term="Generell form" cite="[IMAX3012.pdf, s. 33; Forelsening3.pdf, lysbilde 16]">
            {String.raw`$\iint_Df\,dA=\int_{\ve{\alpha}}^{\ve{\beta}}\int_{\vc{h_1(\theta)}}^{\vc{h_2(\theta)}}f(r\cos\theta,r\sin\theta)\,\vd{r}\,dr\,d\theta$. Vanligvis avhenger $r$-grensene av $\theta$.`}
          </Def>
          <Def term="Polarboks" cite="[IMAX3012.pdf, s. 36; Forelsening3.pdf, lysbilde 18]">
            {String.raw`En boks $[\va{r_1},\va{r_2}]\times[\ve{\alpha},\ve{\beta}]$ i $(r,\theta)$-planet blir en ringsektor i $xy$-planet.`}
          </Def>
        </Columns>

        <PolarBox />

        <Columns>
          <Def term="Sjekkliste" cite="[Forelsening3.pdf, lysbilde 17]">
            {String.raw`(1) skisser $D$, (2) finn grenser for $r$ og $\theta$, (3) sett inn $x=r\cos\theta$, $y=r\sin\theta$, (4) bytt $dA$ med $\vd{r}\,dr\,d\theta$, (5) regn ut.`}
          </Def>
          <Def term="Areal innenfor polarkurve" cite="[Forelesning28.pdf, Løsning 39]">
            {String.raw`$0\le r\le\vc{g(\theta)}$, $\alpha\le\theta\le\beta$ gir areal $\tfrac12\int_\alpha^\beta \vc{g(\theta)}^2\,d\theta$, forutsatt $g\ge0$ og at hver del telles én gang.`}
          </Def>
        </Columns>

        <Columns>
          <Diagram title={String.raw`Forskjøvet sirkel $r=2R\sin\theta$`} cite="[IMAX3012.pdf, s. 35, Figur 1.9]"
            caption={String.raw`Sirkelen $x^2+(y-R)^2=R^2$ med senter $C=(0,R)$ tangerer origo. En stråle fra $O$ med vinkel $\vb{\theta}$ treffer sirkelen i $P$. Bare $\theta\in[0,\pi]$ treffer sirkelen.`}>
            <ShiftedCircle />
          </Diagram>
          <Diagram title="Trekant i polarkoordinater" cite="[Høst2025_IMAA3012_LF.pdf, s. 1–2]"
            caption={String.raw`Trekanten $(0,0)$, $(-1,1)$, $(1,1)$. Strålene $\ve{\theta=\pi/4}$ og $\ve{\theta=3\pi/4}$, og linjen $y=1$ som blir $\vc{r=1/\sin\theta}$. Én stråle stopper på linjen.`}>
            <PolarTriangle />
          </Diagram>
        </Columns>
      </Section>

      <Section kind="equation" title="Formler">
        <Eq id="polar" />
        <Eq id="jacobi" />
        <Eq id="kurve" />
      </Section>

      <Section kind="example" title="Eksempler">
        <Example
          title={String.raw`V2026-mai oppgave 1: $\iint_Dy\sqrt{x^2+y^2}\,dA$, $D:\ x^2+y^2\le4,\ y\ge0$`}
          cite="[26Kont_IMAx3012_LF.pdf, s. 1]"
          steps={[
            { title: 'Skisser', body: 'Øvre halvdisk med radius 2.' },
            { title: 'Grenser', body: String.raw`$0\le r\le2$, $0\le\varphi\le\pi$.` },
            { title: 'Integranden', body: String.raw`$y=r\sin\varphi$ og $\sqrt{x^2+y^2}=r$, så $f=r^2\sin\varphi$.` },
            { title: 'Arealelement', body: String.raw`$\cdot\,\vd{r}\Rightarrow r^3\sin\varphi$.` },
            { title: 'Regn ut', body: String.raw`$\int_0^\pi\int_0^2\sin\varphi\,r^3\,dr\,d\varphi=4\int_0^\pi\sin\varphi\,d\varphi=-4[\cos\varphi]_0^\pi=8$.` },
          ]}
        />
        <FadedExample
          title={String.raw`H2025 oppgave 2: arealet av trekanten med hjørner $(0,0)$, $(-1,1)$, $(1,1)$ i polarkoordinater`}
          cite="[Høst2025_IMAA3012_LF.pdf, s. 1–2]"
          steps={[
            { body: String.raw`Skisser og finn de rette linjene som avgrenser trekanten. Svar: $y=x$, $y=-x$ og $y=1$.`, hidden: true },
            { body: String.raw`Hvilke vinkler svarer de skrå sidene til? Svar: $y=x$ gir $\theta=\pi/4$, og $y=-x$ med $y>0$ gir $\theta=3\pi/4$.`, hidden: true },
            { body: String.raw`For fast $\theta$, hvor langt går $r$? Skriv $y=1$ i polarform. Svar: $r\sin\theta=1\Rightarrow r=1/\sin\theta$, så $0\le r\le1/\sin\theta$.`, hidden: true },
            { body: String.raw`Sett opp integralet. Svar: $\displaystyle\int_{\pi/4}^{3\pi/4}\int_0^{1/\sin\theta}r\,dr\,d\theta$.`, hidden: true },
            { body: String.raw`**Eliminasjon av alternativer** (LF): trekanten er ikke rotasjonssymmetrisk, så vinkelintervaller over hele $[0,2\pi]$ eller fra $-\pi/4$ er feil. Konstant ytre radius $r=1$ gir en sektor, ikke en trekant.` },
          ]}
        />
      </Section>

      <Section kind="trap" title="Eksamensfeller">
        <Trap title={String.raw`Glemme faktoren $r$`} cite="[IMAX3012.pdf, s. 33; Forelsening3.pdf, lysbilde 22]">
          {String.raw`Den vanligste feilen. $dA=dr\,d\theta$ er feil både geometrisk og enhetsmessig.`}
        </Trap>
        <Trap title={String.raw`Feil begrunnelse for $r$`} cite="[Forelesning28.pdf, Løsning 27]">
          {String.raw`Den kommer fra at buen er $r\Delta\theta$ (eller $\partial(x,y)/\partial(r,\theta)=r$), ikke fra $x^2+y^2=r^2$, og ikke fra $\partial(r,\theta)/\partial(x,y)$, som er $1/r$.`}
        </Trap>
        <Trap title="For stort vinkelintervall" cite="[IMAX3012.pdf, s. 35; Forelesning28.pdf, Løsning 39b]">
          {String.raw`En sirkel som tangerer origo, som $r=2R\sin\theta$, trenger bare $\theta\in[0,\pi]$. Med $r=\cos\theta$ over $[0,2\pi]$ telles arealet to ganger.`}
        </Trap>
        <Trap title="Rette linjer i polarform" cite="[26KontFebruar_IMAx3012_LF.pdf, s. 2–3; Høst2025_IMAA3012_LF.pdf, s. 2]">
          {String.raw`En vertikal linje $x=5$ blir $r=5/\cos\theta$, og en horisontal $y=1$ blir $r=1/\sin\theta$. Grensen for $r$ er da en funksjon av $\theta$.`}
        </Trap>
        <Trap title="Bytte rekkefølge i polar" cite="[26KontFebruar_IMAx3012_LF.pdf, s. 2–3]">
          {String.raw`Hvis du integrerer $\theta$ innerst, må vinkelgrensen bli en funksjon av $r$, som $\alpha(r)=\arccos(5/r)$, og området deles.`}
        </Trap>
        <Trap title="Feil i kilden: Eks. 1.8" cite="[IMAX3012.pdf, s. 32; Forelsening3.pdf, lysbilde 12]">
          {String.raw`I Eks. 1.8 står $\int_{-1}^1\int_{-\sqrt{1-x^2}}^{\sqrt{1-x^2}}f\,dx\,dy$. De indre grensene avhenger av $x$, så differensialene må være $dy\,dx$. Samme feil står i forelesningen.`}
        </Trap>
        <Trap title="Feil i kilden: Eks. 1.10" cite="[IMAX3012.pdf, s. 36]">
          {String.raw`Svaret står som «Areal(D) = π», men regningen rett før gir $R^2\pi$.`}
        </Trap>
        <Trap title="Feil i kilden: Eks. 1.11" cite="[IMAX3012.pdf, s. 36; Forelsening3.pdf, lysbilde 18–19]">
          {String.raw`I notatene er ringen gitt som $1\le x^2+y^2\le2$, som gir $1\le r\le\sqrt2$, men integralet bruker $\int_1^2dr$. Omskrivingen av (a) til $\int_0^{\pi/2}\!\int_1^2r^3\sin(2\theta)$ skifter dessuten vinkelintervall og mister faktoren $\tfrac12$. Forelesningen bruker den konsistente versjonen $1\le r\le2$, $\pi/4\le\theta\le5\pi/4$.`}
        </Trap>
      </Section>
    </>
  )
}
