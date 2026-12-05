import { useState } from 'react'
import {
  Section, MentalModel, Def, Eq, Example, FadedExample, Trap, Gap, Columns, Cite,
  Diagram, Svg, Arrow, Label, M, T, tone,
} from '../components'

// Variable colors (one role each, the whole page):
//   a = δ (density)   b = centroid (x̂, ŷ, ẑ / x̄, ȳ, z̄)   c = D (distance to the axis)   d = m (mass) / A (area)

export const meta = {
  title: 'Masse, tyngdepunkt (sentroide) og treghetsmoment',
  topic: 'multiple-integraler',
  examWeight: {
    level: 'high',
    note: 'På alle 4 sett: V2026-mai 2 (tyngdepunkt av plant område), Prøve 2025 8 (masse og z̄ for legeme), H2025 11c (z̄ for flate), V2026-feb 13c (treghetsmoment av flate); F27 oppg. 11 og F28 oppg. 29',
  },
  // PageLayout renders examTasks as plain text, so math is written in Unicode here.
  examTasks: [
    'V2026-mai task 2: sentroiden til området mellom x = y² og y = x², svar (9/20, 9/20). [26Kont_IMAx3012_LF.pdf, s. 1–2]',
    'Prøve 2025 task 8a–c: masse m = (π/12)(541 − 37√37), z̄ = (458 + 37√37)/166 ≈ 4.11, og x̄ = ȳ = 0 ved symmetri. [25Prove_IMAx3012_LF.pdf, s. 16–19]',
    'H2025 task 11c: z-koordinaten til tyngdepunktet av en parametrisk flate med dblquad, ≈ 2.832. [Høst2025_IMAA3012_LF.pdf, s. 8–9]',
    'V2026-feb task 13c: treghetsmoment om y-aksen for en flate, ∬_S (x² + z²) dS, med dblquad, ≈ 56.3476. [26KontFebruar_IMAx3012_LF.pdf, s. 16–17]',
  ],
  buildsOn: ['06-anvendelser-dobbeltintegral', '07-polarkoordinater-dobbeltintegral', '09-trippelintegraler-kartesisk', '10-sylinderkoordinater', '11-kulekoordinater'],
  usedIn: ['16-flateintegraler'],
  sources: [
    '[IMAX3012.pdf, s. 45–47, 57–58]',
    '[Forelesning5.pdf, lysbilde 15–22]',
    '[Forelesning7.pdf, lysbilde 3–6]',
    '[Forelesning27.pdf, Oppgave/Løsning 11]',
    '[Forelesning28.pdf, Løsning 29]',
    '[26Kont_IMAx3012_LF.pdf, s. 1–2]',
    '[25Prove_IMAx3012_LF.pdf, s. 16–19]',
    '[Høst2025_IMAA3012_LF.pdf, s. 8–9]',
    '[26KontFebruar_IMAx3012_LF.pdf, s. 16–17]',
  ],
  questions: [
    { id: 'p1', kind: 'pretest',
      q: String.raw`Hva er $\hat x$ for et legeme med tetthet $\delta$ i området $R$?`,
      a: String.raw`$\hat x=\dfrac1m\iiint_Rx\,\delta\,dV$, der $m=\iiint_R\delta\,dV$. [IMAX3012.pdf, s. 46, Def. 1.9]` },
    { id: 'p2', kind: 'pretest',
      q: String.raw`Et område er symmetrisk om $y$-aksen og har konstant tetthet. Hva er $\bar x$?`,
      a: String.raw`$\bar x=0$. [Forelesning27.pdf, Løsning 11; Forelesning28.pdf, Løsning 29]` },
    { id: 'p3', kind: 'pretest',
      q: String.raw`Hva er treghetsmomentet om $z$-aksen?`,
      a: String.raw`$I=\iiint_R(x^2+y^2)\,\delta\,dV$, fordi $x^2+y^2$ er kvadratet av avstanden til aksen. [IMAX3012.pdf, s. 57, Eks. 1.30]` },
    { id: 't1',
      q: String.raw`Hva er sentroiden til tetraederet mellom koordinatplanene og $x+y+z=1$?`,
      a: String.raw`$m=V=\tfrac16$ og $\hat y=6\iiint_Ty\,dV=6\cdot\tfrac1{24}=\tfrac14$. Symmetri gir $(\tfrac14,\tfrac14,\tfrac14)$. [IMAX3012.pdf, s. 47, Eks. 1.21]` },
    { id: 't2',
      q: String.raw`Platen $D$ er symmetrisk om $y$-aksen. Når er $\bar x=0$?`,
      a: String.raw`Når $\delta(-x,y)=\delta(x,y)$. Da er $x\delta$ odde i $x$, og bidragene kansellerer. [Forelesning28.pdf, Løsning 29]` },
    { id: 't3',
      q: String.raw`Hvorfor er treghetsmomentet om $z$-aksen $\iiint(x^2+y^2)\delta\,dV$?`,
      a: String.raw`$x^2+y^2=D^2$ er kvadratet av avstanden til $z$-aksen, og $I=\iiint D^2\delta\,dV$. [IMAX3012.pdf, s. 57]` },
    { id: 't4',
      q: String.raw`Regn ut $I_z$ for $\delta\equiv1$ inne i kulen $x^2+y^2+z^2=4a^2$ og utenfor sylinderen $x^2+y^2=a^2$.`,
      a: String.raw`I sylinderkoordinater: $I=2\int_0^{2\pi}\int_a^{2a}\int_0^{\sqrt{4a^2-r^2}}r^2\cdot r\,dz\,dr\,d\theta=4\pi\int_a^{2a}r^3\sqrt{4a^2-r^2}\,dr=\tfrac{44}5\sqrt3\,\pi a^5$. [IMAX3012.pdf, s. 57–58]` },
  ],
  equations: [
    {
      id: 'masse', label: 'Masse',
      tex: String.raw`\vd{m}=\iiint_R\va{\delta(x,y,z)}\,dV`,
      vars: [
        { sym: String.raw`\va{\delta}`, desc: 'massetetthet', unit: String.raw`\text{masse per volumenhet}` },
        { sym: 'R', desc: 'området legemet fyller', unit: '—' },
      ],
      cite: '[IMAX3012.pdf, s. 45–46]',
      check: { status: 'verified', note: 'IMAX3012 s. 45 og s. 46 (Def. 1.9), identisk.' },
    },
    {
      id: 'tp', label: 'Tyngdepunkt (Def. 1.9)',
      tex: String.raw`\vb{\hat x}=\frac1{\vd{m}}\iiint_Rx\,\va{\delta}\,dV,\quad\vb{\hat y}=\frac1{\vd{m}}\iiint_Ry\,\va{\delta}\,dV,\quad\vb{\hat z}=\frac1{\vd{m}}\iiint_Rz\,\va{\delta}\,dV`,
      vars: [
        { sym: String.raw`\vb{(\hat x,\hat y,\hat z)}`, desc: 'tyngdepunktet', unit: '—' },
        { sym: String.raw`\vd{m}`, desc: 'total masse', unit: '—' },
      ],
      note: String.raw`For en plate: $\bar x=\tfrac1A\iint_Dx\,dA$ og $\bar y=\tfrac1A\iint_Dy\,dA$ når $\delta$ er konstant.`,
      cite: '[IMAX3012.pdf, s. 46; 26Kont_IMAx3012_LF.pdf, s. 1]',
      check: { status: 'verified', note: 'IMAX3012 s. 46, Definisjon 1.9, identisk.' },
    },
    {
      id: 'treghet', label: 'Treghetsmoment og treghetsradius',
      tex: String.raw`I=\iiint_R\vc{D}^2\,\va{\delta}\,dV,\qquad KE=\tfrac12I\Omega^2,\qquad \bar D=\sqrt{I/\vd{m}}`,
      vars: [
        { sym: String.raw`\vc{D}`, desc: String.raw`avstand fra masseelementet til rotasjonsaksen $L$`, unit: '—' },
        { sym: String.raw`\Omega`, desc: 'vinkelhastighet', unit: String.raw`\text{radianer per tidsenhet}` },
        { sym: 'KE', desc: 'kinetisk energi', unit: '—' },
      ],
      note: String.raw`Om $z$-aksen er $D^2=x^2+y^2$, og om $y$-aksen $D^2=x^2+z^2$.`,
      cite: '[IMAX3012.pdf, s. 57; Forelesning7.pdf, lysbilde 4–5; 26KontFebruar_IMAx3012_LF.pdf, s. 16]',
      check: { status: 'verified', note: String.raw`IMAX3012 s. 57: $I=\iiint D^2\delta\,dV$, $KE=\tfrac12I\Omega^2$ og $m\bar D^2=I$, identisk.` },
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
const samp = (f, a, b, n = 60) => Array.from({ length: n + 1 }, (_, i) => f(a + ((b - a) * i) / n))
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
const Star = ({ F, p, t = 'var-b' }) => {
  const [x, y] = F.P(p)
  return <g><circle cx={x} cy={y} r={6} style={{ fill: tone(t) }} /><circle cx={x} cy={y} r={10} style={{ fill: 'none', stroke: tone(t), strokeWidth: 1.5 }} /></g>
}

// ---- 3D helper (only for the cone–paraboloid solid) -------------------------------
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

// ---- Visual 1: region between two parabolas with centroid ---------------------------
function TwoParabolas() {
  const F = frame({ w: 320, h: 300, x: [-0.12, 1.25], y: [-0.12, 1.25] })
  const xs = 0.75
  const region = [...samp((x) => [x, x * x], 0, 1, 40), ...samp((x) => [x, Math.sqrt(x)], 1, 0, 40)]
  return (
    <Svg w={320} h={300} label="Området mellom y = x² og x = y² med en vertikal strimmel og tyngdepunktet (9/20, 9/20) på diagonalen">
      <Axes2 F={F} ticks={[[1, 0, '1'], [0, 1, '1']]} />
      <polygon points={pts(F, region)} style={{ ...area('topic', 22), stroke: tone('topic'), strokeWidth: 2 }} />
      <polyline points={pts(F, [[0, 0], [1.15, 1.15]])} style={line('muted', { strokeWidth: 1, strokeDasharray: '5 4' })} />
      <polygon points={pts(F, [[xs - 0.025, (xs - 0.025) ** 2], [xs + 0.025, (xs + 0.025) ** 2], [xs + 0.025, Math.sqrt(xs + 0.025)], [xs - 0.025, Math.sqrt(xs - 0.025)]])} style={{ ...area('topic', 55), stroke: tone('topic'), strokeWidth: 1 }} />
      <Star F={F} p={[0.45, 0.45]} />
      <Txt F={F} p={[0.45, 0.45]} t="var-b" dx={14} dy={16} anchor="start" size={12}>(9/20, 9/20)</Txt>
      <Txt F={F} p={[1.0, 1.0]} dx={6} dy={-8} anchor="start" size={12}>(1, 1)</Txt>
      <Txt F={F} p={[0.85, 0.72]} t="topic" dx={8} dy={12} anchor="start" size={12}>y = x²</Txt>
      <Txt F={F} p={[0.09, 0.3]} t="topic" dx={-6} anchor="end" size={12}>x = y²</Txt>
      <Txt F={F} p={[1.15, 1.15]} t="muted" dx={-4} dy={-6} anchor="end" size={11}>y = x</Txt>
    </Svg>
  )
}

// ---- Visual 2: parabola region with centroid above the middle ----------------------
function ParabolaCentroid() {
  const F = frame({ w: 320, h: 300, x: [-2.6, 2.6], y: [-0.4, 4.6], equal: false })
  return (
    <Svg w={320} h={300} label="Området mellom y = x² og y = 4 med tyngdepunktet (0, 12/5) over linjen y = 2">
      <Axes2 F={F} ticks={[[-2, 0, '−2'], [2, 0, '2'], [0, 4, '4'], [0, 2, '2']]} />
      <polygon points={pts(F, samp((x) => [x, x * x], -2, 2))} style={{ ...area('topic', 22), stroke: tone('topic'), strokeWidth: 2 }} />
      <polyline points={pts(F, [[-2.5, 2], [2.5, 2]])} style={line('muted', { strokeWidth: 1, strokeDasharray: '5 4' })} />
      <Star F={F} p={[0, 12 / 5]} />
      <Txt F={F} p={[0, 12 / 5]} t="var-b" dx={14} dy={-4} anchor="start" size={12}>(0, 12/5)</Txt>
      <Txt F={F} p={[2.5, 2]} t="muted" dy={-6} anchor="end" size={11}>y = 2</Txt>
      <Txt F={F} p={[1.6, 2.56]} t="topic" dx={10} anchor="start" size={12}>y = x²</Txt>
    </Svg>
  )
}

// ---- Visual 3: cone–paraboloid solid with z̄ -----------------------------------------
const R0 = (-1 + Math.sqrt(37)) / 2
const ZBAR = (458 + 37 * Math.sqrt(37)) / 166
function SolidCentroid() {
  const k = 0.5
  const c = (r, t, z) => [r * Math.cos(t), r * Math.sin(t), k * z]
  const P = fitView({ az: 30, el: 18, pts: [[0, 0, 0], [3.2, 0, 0], [0, 3.2, 0], [0, 0, 9.6 * k], ...samp((t) => c(R0, t, R0), 0, 6.3, 40)], w: 320, h: 300, pad: 20 })
  const ring = (R, z) => samp((t) => c(R, t, z), 0, 2 * Math.PI, 70)
  const gens = [0, 1, 2, 3, 4, 5].map((j) => (j * Math.PI) / 3)
  const [zx, zy] = P([0, 0, k * ZBAR])
  const [ax, ay] = P([0, 0, 0]), [bx, by] = P([0, 0, 9.8 * k])
  return (
    <Svg w={320} h={300} label="Legemet mellom kjeglen z = r og paraboloiden z = 9 − r², med z̄ ≈ 4.11 markert på z-aksen">
      {gens.map((t) => <polyline key={`p${t}`} points={poly3(P, samp((r) => c(r, t, 9 - r * r), 0, R0, 30))} style={line('topic', { strokeWidth: 1 })} />)}
      {gens.map((t) => <polyline key={`c${t}`} points={poly3(P, [[0, 0, 0], c(R0, t, R0)])} style={line('topic', { strokeWidth: 1, strokeDasharray: '4 3' })} />)}
      <polygon points={poly3(P, ring(R0, R0))} style={{ ...area('topic', 16), stroke: tone('topic'), strokeWidth: 1.5 }} />
      <Arrow x1={ax} y1={ay} x2={bx} y2={by} t="muted" head={8} />
      <Label x={bx + 6} y={by + 4} t="muted" anchor="start" size={13}>z</Label>
      <circle cx={zx} cy={zy} r={6} style={{ fill: tone('var-b') }} />
      <Label x={zx - 10} y={zy - 10} t="var-b" anchor="end" size={12}>z̄ ≈ 4.11</Label>
    </Svg>
  )
}

// ---- Visual 4: sphere minus cylinder cross-section ---------------------------------
function SphereMinusCyl() {
  const F = frame({ w: 340, h: 300, x: [-2.5, 2.5], y: [-2.3, 2.5] })
  const right = [...samp((z) => [Math.sqrt(4 - z * z), z], -Math.sqrt(3), Math.sqrt(3), 50), [1, Math.sqrt(3)], [1, -Math.sqrt(3)]]
  const left = right.map(([x, z]) => [-x, z])
  const Q = [1.5, 0.6]
  return (
    <Svg w={340} h={300} label="Tverrsnitt i xz-planet: kulen med radius 2a minus sylinderen med radius a, og avstanden D til z-aksen">
      <Axes2 F={F} yl="z" ticks={[[1, 0, 'a'], [2, 0, '2a'], [-1, 0, '−a'], [-2, 0, '−2a']]} />
      <polyline points={pts(F, samp((t) => [2 * Math.cos(t), 2 * Math.sin(t)], 0, 2 * Math.PI, 90))} style={line('muted', { strokeWidth: 1 })} />
      <polygon points={pts(F, right)} style={{ ...area('topic', 28), stroke: tone('topic'), strokeWidth: 2 }} />
      <polygon points={pts(F, left)} style={{ ...area('topic', 28), stroke: tone('topic'), strokeWidth: 2 }} />
      <polyline points={pts(F, [[1, -2.2], [1, 2.2]])} style={line('muted', { strokeWidth: 1, strokeDasharray: '4 4' })} />
      <polyline points={pts(F, [[-1, -2.2], [-1, 2.2]])} style={line('muted', { strokeWidth: 1, strokeDasharray: '4 4' })} />
      <polyline points={pts(F, [[0, Q[1]], Q])} style={line('var-c', { strokeWidth: 3 })} />
      {(() => { const [x, y] = F.P(Q); return <circle cx={x} cy={y} r={4.5} style={{ fill: tone('ink') }} /> })()}
      <Txt F={F} p={[Q[0] / 2, Q[1]]} t="var-c" dy={-8}>D = r</Txt>
      <Txt F={F} p={[-1, 2.2]} t="muted" dx={-4} anchor="end" size={11}>sylinder r = a</Txt>
      <Txt F={F} p={[1.6, 1.6]} t="muted" dx={6} anchor="start" size={11}>kule ρ = 2a</Txt>
    </Svg>
  )
}

// ---- Interactive: plate with density 1 + c x ---------------------------------------
function DensityPlate() {
  const [c, setC] = useState(1)
  const F = frame({ w: 360, h: 230, x: [-1.4, 1.4], y: [-0.35, 1.35] })
  const N = 24
  const xbar = c / 3
  return (
    <Diagram title={String.raw`Tyngdepunktet til platen $[-1,1]\times[0,1]$ med tetthet $\va{\delta}=1+c\,x$`}
      caption={String.raw`Slider: $c\in[0,1]$. Fargen viser massetettheten, og jo mørkere, jo tyngre. Den stiplede linjen og trekanten markerer $\vb{\bar x}$. $\vb{\bar x}=\tfrac{\iint x(1+cx)\,dA}{\iint(1+cx)\,dA}$. Med $c=0$ er $\bar x=0$, og med $c=1$ er $\bar x=\tfrac13$, som er moteksempelet i kilden: området er symmetrisk, men tettheten er ikke det.`}
      cite="[Forelesning28.pdf, Løsning 29 (a)]">
      <div style={{ width: '100%' }}>
        <div className="plot-controls">
          <label><span className="plot-param"><M>c</M> = <strong>{c.toFixed(2)}</strong></span>
            <input type="range" min={0} max={1} step={0.01} value={c} onChange={(e) => setC(Number(e.target.value))} /></label>
        </div>
        <p style={{ textAlign: 'center' }}><M>{String.raw`\vd{m}=\iint(1+cx)\,dA=2,\qquad \iint x(1+cx)\,dA=\tfrac{2c}3,\qquad \vb{\bar x}=\tfrac{c}{3}=${xbar.toFixed(3)}`}</M></p>
        <Svg w={360} h={230} label="Platen [-1,1]×[0,1] med fargeskala for tettheten og markert tyngdepunkt">
          {Array.from({ length: N }, (_, i) => {
            const x0 = -1 + (2 * i) / N, x1 = x0 + 2 / N, d = 1 + c * ((x0 + x1) / 2)
            return <polygon key={i} points={pts(F, [[x0, 0], [x1, 0], [x1, 1], [x0, 1]])} style={area('var-a', Math.round(10 + 30 * d))} />
          })}
          <polygon points={pts(F, [[-1, 0], [1, 0], [1, 1], [-1, 1]])} style={line('topic', { strokeWidth: 1.5 })} />
          <Axes2 F={F} ticks={[[-1, 0, '−1'], [1, 0, '1']]} />
          <polyline points={pts(F, [[xbar, -0.05], [xbar, 1.08]])} style={line('var-b', { strokeWidth: 2, strokeDasharray: '5 4' })} />
          {(() => { const [x, y] = F.P([xbar, 0]); return <polygon points={`${x},${y - 2} ${x - 7},${y + 11} ${x + 7},${y + 11}`} style={{ fill: tone('var-b') }} /> })()}
          <Txt F={F} p={[xbar, 1.08]} t="var-b" dy={-6}>x̄</Txt>
          <Txt F={F} p={[-1, 1]} t="var-a" dx={4} dy={-8} anchor="start" size={12}>lett</Txt>
          <Txt F={F} p={[1, 1]} t="var-a" dx={-4} dy={-8} anchor="end" size={12}>tung</Txt>
        </Svg>
      </div>
    </Diagram>
  )
}

const C = ({ c }) => <Cite>{c}</Cite>

export default function Page() {
  return (
    <>
      <Section kind="intuition" title="Vektet gjennomsnitt, og avstand i andre">
        <MentalModel>
          <p><T text="Tyngdepunktet er punktet der legemet kan støttes uten å rotere i et konstant tyngdefelt. Momentene om de tre koordinatplanene gjennom det er null." /> <C c="[IMAX3012.pdf, s. 45–46; Forelesning5.pdf, lysbilde 16]" /></p>
          <p><T text={String.raw`I praksis er hver koordinat et **vektet gjennomsnitt**: $\vb{\hat x}$ er gjennomsnittet av $x$ veid med massetettheten $\va{\delta}$. Er tettheten konstant, kanselleres den, og tyngdepunktet blir en ren geometrisk egenskap, sentroiden.`} /> <C c="[IMAX3012.pdf, s. 46; Forelesning5.pdf, lysbilde 21]" /></p>
          <p><T text="Symmetri er det sterkeste verktøyet. Er området **og** tettheten symmetriske om en akse, ligger tyngdepunktet på aksen uten regning." /> <C c="[25Prove_IMAx3012_LF.pdf, s. 19; Forelesning28.pdf, Løsning 29]" /></p>
          <p><T text={String.raw`Treghetsmomentet er «massen for rotasjon». Det veier hvert masseelement med kvadratet av avstanden $\vc{D}$ til aksen, fordi rotasjonsenergien er $\tfrac12I\Omega^2$, analogt med $\tfrac12mv^2$.`} /> <C c="[IMAX3012.pdf, s. 57; Forelesning7.pdf, lysbilde 4–5]" /></p>
        </MentalModel>
      </Section>

      <Section kind="definition" title="Begreper">
        <Columns>
          <Def term="Masseelement og masse" cite="[IMAX3012.pdf, s. 45; Forelesning5.pdf, lysbilde 17]">
            {String.raw`$dm=\va{\delta(x,y,z)}\,dV$ og $\vd{m}=\iiint_R\va{\delta}\,dV$.`}
          </Def>
          <Def term={String.raw`Moment om planet $x=x_0$`} cite="[IMAX3012.pdf, s. 46]">
            {String.raw`$M_{x=x_0}=\iiint_R(x-x_0)\va{\delta}\,dV=M_{x=0}-x_0\vd{m}$, og tilsvarende for $y$ og $z$.`}
          </Def>
        </Columns>
        <Columns>
          <Def term="Tyngdepunkt" cite="[IMAX3012.pdf, s. 46, Def. 1.9]">
            {String.raw`Punktet $\vb{(\hat x,\hat y,\hat z)}$ der $M_{x=\hat x}=M_{y=\hat y}=M_{z=\hat z}=0$.`}
          </Def>
          <Def term="Vektorform" cite="[IMAX3012.pdf, s. 46; Forelesning5.pdf, lysbilde 19]">
            {String.raw`$\vb{\hat{\mathbf{r}}}=\dfrac1{\vd{m}}\iiint_R\va{\delta}\,\mathbf{r}\,dV$, regnet komponentvis.`}
          </Def>
        </Columns>
        <Columns>
          <Diagram title="Område mellom to parabler med tyngdepunkt" cite="[26Kont_IMAx3012_LF.pdf, s. 1–2]"
            caption={String.raw`$y=x^2$ og $x=y^2$ mellom $(0,0)$ og $(1,1)$, med en vertikal strimmel $x^2\le y\le\sqrt x$. Tyngdepunktet $\vb{(\tfrac9{20},\tfrac9{20})}$ ligger på diagonalen $y=x$, fordi området er symmetrisk om den.`}>
            <TwoParabolas />
          </Diagram>
          <div>
            <Def term="Sentroide" cite="[IMAX3012.pdf, s. 46–47; Forelesning5.pdf, lysbilde 21]">
              {String.raw`Tyngdepunktet når $\va{\delta}$ er konstant.`}
            </Def>
            <Def term="Lavere dimensjon" cite="[IMAX3012.pdf, s. 46; 26Kont_IMAx3012_LF.pdf, s. 1]">
              {String.raw`Tilsvarende med arealtetthet og dobbeltintegral (plate), eller linjetetthet og vanlig integral, for eksempel $\vb{\bar x}=\tfrac1{\vd{A}}\iint_Dx\,dA$.`}
            </Def>
            <Def term="Tyngdepunkt utenfor legemet" cite="[Forelesning28.pdf, Løsning 29 (b)]">
              {String.raw`Tyngdepunktet kan ligge i et hull. Halvringen $1\le r\le2$, $0\le\theta\le\pi$ har det i $(0,\tfrac{28}{9\pi})\approx(0,0.99)$.`}
            </Def>
          </div>
        </Columns>
        <Columns>
          <Diagram title="Parabelområde med tyngdepunkt over midten" cite="[Forelesning27.pdf, Løsning 11]"
            caption={String.raw`Området mellom $y=x^2$ og $y=4$ har tyngdepunktet $\vb{(0,\tfrac{12}5)}$, over $y=2$ fordi området er bredest øverst.`}>
            <ParabolaCentroid />
          </Diagram>
          <Diagram title="Legeme med tyngdepunkt" cite="[25Prove_IMAx3012_LF.pdf, s. 17, Figur 4]"
            caption={String.raw`Kjeglen $z=r$ (stiplet) og paraboloiden $z=9-r^2$, med $\vb{\bar z}\approx4.11$ markert på $z$-aksen. $z$ er tegnet i halv skala.`}>
            <SolidCentroid />
          </Diagram>
        </Columns>
        <Columns>
          <Diagram title="Treghetsmoment: kule minus sylinder" cite="[IMAX3012.pdf, s. 57–58, Eks. 1.30; Forelesning7.pdf, lysbilde 6]"
            caption={String.raw`Tverrsnitt i $xz$-planet: kulen med radius $2a$ og sylinderen med radius $a$ fjernet. For ett punkt er avstanden til $z$-aksen $\vc{D=r}$.`}>
            <SphereMinusCyl />
          </Diagram>
          <div>
            <Def term={String.raw`Treghetsmoment om akse $L$`} cite="[IMAX3012.pdf, s. 57; Forelesning7.pdf, lysbilde 5]">
              {String.raw`$I=\iiint_R\vc{D}^2\va{\delta}\,dV$, der $\vc{D}$ er avstanden til $L$.`}
            </Def>
            <Def term="Treghetsradius" cite="[IMAX3012.pdf, s. 57]">
              {String.raw`$\bar D=\big(\tfrac1{\vd{m}}\iiint_R\vc{D}^2\va{\delta}\,dV\big)^{1/2}$, slik at $\vd{m}\bar D^2=I$.`}
            </Def>
          </div>
        </Columns>
      </Section>

      <Section kind="equation" title="Formler">
        <Gap>{String.raw`kursmaterialet oppgir enhet bare for tettheten $\delta$, som masseenhet per volumenhet, uten konkrete SI-enheter.`}</Gap>
        <Eq id="masse" />
        <Eq id="tp" />
        <Eq id="treghet" />
        <DensityPlate />
      </Section>

      <Section kind="example" title="Eksempler">
        <Example
          title={String.raw`V2026-mai oppgave 2: tyngdepunktet til området mellom $x=y^2$ og $y=x^2$`}
          cite="[26Kont_IMAx3012_LF.pdf, s. 1–2]"
          steps={[
            { title: 'Skjæringspunkter', body: String.raw`$(0,0)$ og $(1,1)$. Som y-enkelt område: $0\le x\le1$, $x^2\le y\le\sqrt x$.` },
            { title: 'Areal', body: String.raw`$\vd{A}=\int_0^1(\sqrt x-x^2)\,dx=\big[\tfrac23x^{3/2}-\tfrac13x^3\big]_0^1=\tfrac13$.` },
            { title: String.raw`$\bar x$`, body: String.raw`$3\int_0^1x(\sqrt x-x^2)\,dx=3\big[\tfrac25x^{5/2}-\tfrac14x^4\big]_0^1=\tfrac9{20}$.` },
            { title: String.raw`$\bar y$ uten regning`, body: String.raw`Området er symmetrisk om $y=x$, så $\bar y=\bar x=\tfrac9{20}$. Bare alternativ (f) har $\tfrac9{20}$ som første koordinat.` },
            { title: 'Svar', body: String.raw`$\vb{(\tfrac9{20},\tfrac9{20})}$.` },
          ]}
        />
        <FadedExample
          title={String.raw`Forelesning 27 oppg. 11: tyngdepunktet til området mellom $y=x^2$ og $y=4$`}
          cite="[Forelesning27.pdf, Oppgave/Løsning 11]"
          steps={[
            { body: String.raw`Hva er $\bar x$, og hvorfor? Svar: $0$. Området er symmetrisk om $y$-aksen.`, hidden: true },
            { body: String.raw`Regn ut arealet. Svar: $A=\int_{-2}^2(4-x^2)\,dx=\tfrac{32}3$.`, hidden: true },
            { body: String.raw`Regn ut $\iint y\,dA$. Svar: $\int_{-2}^2\int_{x^2}^4y\,dy\,dx=\int_{-2}^2\tfrac{16-x^4}2\,dx=\tfrac{128}5$.`, hidden: true },
            { body: String.raw`Finn $\bar y$. Svar: $\tfrac{128/5}{32/3}=\tfrac{12}5$.`, hidden: true },
            { body: String.raw`Sjekk av rimelighet: $\bar y>2$ fordi området er bredest øverst.` },
          ]}
        />
      </Section>

      <Section kind="trap" title="Eksamensfeller">
        <Trap title="Glemme å dele på massen eller arealet" cite="[IMAX3012.pdf, s. 46]">
          {String.raw`$\iint x\,dA$ alene er momentet, ikke koordinaten.`}
        </Trap>
        <Trap title="Symmetri krever også symmetrisk tetthet" cite="[Forelesning28.pdf, Løsning 29]">
          {String.raw`$D=[-1,1]\times[0,1]$ med $\delta=1+x$ gir $\bar x=\tfrac13\ne0$. Symmetri om $y$-aksen sier noe om $\bar x$, ikke om $\bar y$.`}
        </Trap>
        <Trap title="Tyngdepunktet kan ligge utenfor området" cite="[Forelesning28.pdf, Løsning 29 (b)]">
          {'For eksempel i hullet i en halvring.'}
        </Trap>
        <Trap title="Riktig avstand i treghetsmomentet" cite="[26KontFebruar_IMAx3012_LF.pdf, s. 16]">
          {String.raw`Om $y$-aksen er $D^2=x^2+z^2$, ikke $x^2+y^2$.`}
        </Trap>
        <Trap title="Tyngdepunkt av en flate" cite="[Høst2025_IMAA3012_LF.pdf, s. 8–9]">
          {String.raw`Bruk $dS$, ikke $dA$. I H2025 11c er $\bar z=\tfrac1A\iint_Sz\,dS$ med $dS=\|\mathbf{N}\|\,du\,dv$.`}
        </Trap>
        <Trap title="Bruk eliminasjon i flervalg" cite="[26Kont_IMAx3012_LF.pdf, s. 2]">
          {'I V2026-mai 2 holder det å regne én koordinat.'}
        </Trap>
      </Section>
    </>
  )
}
