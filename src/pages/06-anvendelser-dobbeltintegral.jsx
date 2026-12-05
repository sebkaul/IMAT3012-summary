import { useState } from 'react'
import {
  Section, MentalModel, Def, Eq, Example, FadedExample, Trap, Gap, Columns, Cite,
  Diagram, Svg, Arrow, Label, Plot, M, T, tone,
} from '../components'

// Variable colors (one role each, the whole page):
//   a = f_x and T₁ (slope / edge in x)   b = f_y and T₂ (slope / edge in y)
//   c = normal n = T₁ × T₂             d = area element ΔA / dA in the xy-plane
//   e = surface element ΔS / dS        f = average value f̄

export const meta = {
  title: 'Anvendelser av dobbeltintegral – areal, volum, gjennomsnittsverdi og flateareal av grafer',
  topic: 'multiple-integraler',
  examWeight: {
    level: 'medium',
    note: 'Volum/areal inngår i langsvar på 3 av 4 sett (H2025 11d+13d volum, V2026-feb 12a volum, V2026-mai 12c areal av disk); flatearealformelen for grafer øves i F28 oppg. 36; gjennomsnitt som tyngdepunkt i H2025 11c',
  },
  // PageLayout renders examTasks as plain text, so math is written in Unicode here.
  examTasks: [
    'H2025 task 11d: volumet under flaten z = ½r² over polarboksen [√3, 2√2] × [0, π], med tplquad, gir ≈ 21.598. [Høst2025_IMAA3012_LF.pdf, s. 9]',
    'H2025 task 13d: volumet av paraboloiden z = 3 − r² over xy-planet, 9π/2, brukt i Gauss. [Høst2025_IMAA3012_LF.pdf, s. 13–14]',
    'H2025 task 11c: z-koordinaten til tyngdepunktet til en flate som gjennomsnittsverdi (1/A) ∬_S z dS, med dblquad, gir ≈ 2.832. [Høst2025_IMAA3012_LF.pdf, s. 8–9]',
    'V2026-feb task 12a: volumet av kjeglen √(x² + y²) ≤ z ≤ 2, 8π/3. [26KontFebruar_IMAx3012_LF.pdf, s. 15]',
    'Flatearealformelen (1.3) for grafer er ikke spurt direkte. Eksamen bruker den generelle parametriske formen (side 16).',
  ],
  buildsOn: ['01-vektorer-og-plan', '04-dobbeltintegral-rektangel', '05-generelle-omrader'],
  usedIn: ['07-polarkoordinater-dobbeltintegral', '12-tyngdepunkt-og-treghetsmoment', '16-flateintegraler'],
  sources: [
    '[IMAX3012.pdf, s. 22, 27–32, 72]',
    '[Formelark_Matte3.pdf, s. 3, 6]',
    '[Forelesning2.pdf, lysbilde 19–23]',
    '[Forelesning28.pdf, Oppgave/Løsning 36]',
    '[Høst2025_IMAA3012_LF.pdf, s. 8–9, 13–14]',
    '[26KontFebruar_IMAx3012_LF.pdf, s. 15]',
  ],
  questions: [
    { id: 'p1', kind: 'pretest',
      q: String.raw`Hvordan finner du arealet av et område $D$ med et dobbeltintegral?`,
      a: String.raw`Du integrerer konstanten 1: $\text{Areal}=\iint_D1\,dA$. [IMAX3012.pdf, s. 27; Forelesning2.pdf, lysbilde 19]` },
    { id: 'p2', kind: 'pretest',
      q: String.raw`Hva er gjennomsnittsverdien til $f$ over $D$?`,
      a: String.raw`$\bar f=\dfrac{1}{\text{arealet til }D}\iint_D f\,dA$. [IMAX3012.pdf, s. 28, Def. 1.2]` },
    { id: 'p3', kind: 'pretest',
      q: String.raw`Kan arealet av flaten $z=f(x,y)$ over $D$ være mindre enn arealet av $D$?`,
      a: String.raw`Nei. Integranden $\sqrt{1+f_x^2+f_y^2}\ge1$. [Forelesning28.pdf, Løsning 36b]` },
    { id: 't1',
      q: String.raw`Hva er gjennomsnittet av $f=x^2+y^2$ over trekanten med hjørner $(0,0)$, $(1,0)$, $(1,1)$?`,
      a: String.raw`$\bar f=2\int_0^1\int_0^x(x^2+y^2)\,dy\,dx=2\int_0^1\tfrac43x^3\,dx=\tfrac23$. [IMAX3012.pdf, s. 28–29, Eks. 1.6]` },
    { id: 't2',
      q: String.raw`Finn arealet av den delen av $z=2x+2y+1$ som ligger over $[0,1]^2$.`,
      a: String.raw`$g_x=g_y=2$, så integranden er $\sqrt{1+4+4}=3$ og arealet $3\cdot1=3$. [Forelesning28.pdf, Løsning 36c]` },
    { id: 't3',
      q: 'Når er arealet av grafen lik arealet av $D$?',
      a: String.raw`Når $g_x=g_y=0$ overalt, altså når flaten er et horisontalt plan $z=$ konstant. [Forelesning28.pdf, Løsning 36b]` },
    { id: 't4',
      q: String.raw`Utled $\|\mathbf{r}_x\times\mathbf{r}_y\|$ for $\mathbf{r}(x,y)=(x,y,g(x,y))$.`,
      a: String.raw`$\mathbf{r}_x=(1,0,g_x)$ og $\mathbf{r}_y=(0,1,g_y)$, så $\mathbf{r}_x\times\mathbf{r}_y=(-g_x,-g_y,1)$ med lengde $\sqrt{1+g_x^2+g_y^2}$. [Forelesning28.pdf, Løsning 36a]` },
  ],
  equations: [
    {
      id: 'areal', label: 'Areal av område',
      tex: String.raw`\text{Areal}=\iint_D \vd{dA}=\int_a^b\big(g_2(x)-g_1(x)\big)\,dx\quad(\text{y-enkelt})`,
      vars: [{ sym: String.raw`g_1,g_2`, desc: 'bunn- og toppkurve', unit: '—' }],
      cite: '[IMAX3012.pdf, s. 27–28]',
      check: { status: 'verified', note: 'IMAX3012 s. 27 (Areal = ∬ 1·dA) og s. 28 (y-enkelt), identisk.' },
    },
    {
      id: 'volum', label: 'Volum under graf',
      tex: String.raw`V=\iint_D h(x,y)\,\vd{dA},\qquad h\ge0`,
      vars: [
        { sym: String.raw`h(x,y)`, desc: String.raw`høyde over $(x,y)$`, unit: '—' },
        { sym: 'D', desc: String.raw`grunnflate i $xy$-planet`, unit: '—' },
      ],
      cite: '[IMAX3012.pdf, s. 27; Formelark_Matte3.pdf, s. 3]',
      check: { status: 'verified', note: 'IMAX3012 s. 27 (Volum = ∬ h(x,y)·dA); formelarket s. 3 med kravet f ≥ 0.' },
    },
    {
      id: 'snitt', label: 'Gjennomsnittsverdi',
      tex: String.raw`\vf{\bar f}=\frac{1}{\text{Areal}(D)}\iint_D f(x,y)\,\vd{dA}`,
      vars: [{ sym: String.raw`\vf{\bar f}`, desc: String.raw`gjennomsnittet av $f$ over $D$`, unit: '—' }],
      cite: '[IMAX3012.pdf, s. 28, Def. 1.2]',
      check: { status: 'verified', note: 'IMAX3012 s. 28, Definisjon 1.2 («arealet til D» i nevneren), identisk.' },
    },
    {
      id: 'flate', label: 'Arealet av en flate z = f(x, y) (1.3)',
      tex: String.raw`S=\iint_D\sqrt{\left(\va{\frac{\partial f}{\partial x}}\right)^2+\left(\vb{\frac{\partial f}{\partial y}}\right)^2+1}\;\vd{dA}`,
      vars: [
        { sym: String.raw`\va{f_x},\vb{f_y}`, desc: String.raw`partiellderiverte (helning i $x$- og $y$-retning)`, unit: '—' },
        { sym: 'D', desc: String.raw`projeksjonen av flaten ned i $xy$-planet`, unit: '—' },
      ],
      note: String.raw`Krever at $f$ er deriverbar. Den samme formelen kommer ut av den generelle flatearealformelen med $\mathbf{r}=(x,y,f(x,y))$.`,
      cite: '[IMAX3012.pdf, s. 31, 72]',
      check: { status: 'verified', note: 'IMAX3012 s. 31, lign. (1.3), identisk.' },
    },
  ],
}

// ---- 2D frame ------------------------------------------------------------------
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
function Arrow3({ P, from, vec, k = 1, t, label, lx = 6, ly = -6, dashed }) {
  const [x1, y1] = P(from), [x2, y2] = P(add(from, vec, k))
  return <g><Arrow x1={x1} y1={y1} x2={x2} y2={y2} t={t} dashed={dashed} />{label && <Label x={x2 + lx} y={y2 + ly} t={t} anchor="start">{label}</Label>}</g>
}
function Axes3({ P, len = [1, 1, 1], labels = ['x', 'y', 'z'] }) {
  return [[len[0], 0, 0], [0, len[1], 0], [0, 0, len[2]]].map((v, i) => {
    const [x1, y1] = P([0, 0, 0]), [x2, y2] = P(v)
    return <g key={i}><Arrow x1={x1} y1={y1} x2={x2} y2={y2} t="muted" head={8} /><Label x={x2 + (i === 0 ? -10 : 6)} y={y2 + (i === 2 ? -4 : 14)} t="muted" anchor="start" size={13}>{labels[i]}</Label></g>
  })
}

// ---- Visual 1: region between two parabolas ----------------------------------------
function TwoParabolas() {
  const F = frame({ w: 360, h: 330, x: [-3, 3], y: [-0.6, 8.8], pad: 14, equal: false })
  const reg = [...samp((x) => [x, x * x], -2, 2), ...samp((x) => [x, 8 - x * x], 2, -2)]
  const xs = 0.9
  return (
    <Svg w={360} h={330} label="Området mellom y = x² og y = 8 − x² med en vertikal strimmel">
      <Axes2 F={F} ticks={[[-2, 0, '−2'], [2, 0, '2'], [0, 4, '4'], [0, 8, '8']]} />
      <polygon points={pts(F, reg)} style={area('topic', 18)} />
      <polyline points={pts(F, samp((x) => [x, x * x], -2.8, 2.8))} style={line('ink')} />
      <polyline points={pts(F, samp((x) => [x, 8 - x * x], -2.8, 2.8))} style={line('ink')} />
      <polygon points={pts(F, [[xs - 0.07, xs * xs], [xs + 0.07, xs * xs], [xs + 0.07, 8 - xs * xs], [xs - 0.07, 8 - xs * xs]])} style={{ ...area('var-d', 60), stroke: tone('var-d') }} />
      <Txt F={F} p={[2.3, 5.3]} anchor="start" dx={4}>y = x²</Txt>
      <Txt F={F} p={[2.3, 2.7]} anchor="start" dx={4}>y = 8 − x²</Txt>
      <Txt F={F} p={[xs, 8 - xs * xs]} t="var-d" dy={-8} size={12}>8 − x²</Txt>
      <Txt F={F} p={[xs, xs * xs]} t="var-d" dy={16} size={12}>x²</Txt>
    </Svg>
  )
}

// ---- Visual 2: average over a triangle ------------------------------------------------
const TRI_PTS = (() => {
  let s = 7
  const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647 }
  const out = []
  while (out.length < 70) { const x = rnd(), y = rnd(); if (y <= x) out.push([x, y]) }
  return out
})()
function TriangleAverage() {
  const F = frame({ w: 340, h: 300, x: [-0.15, 1.3], y: [-0.15, 1.2], pad: 14 })
  const xs = 0.62
  return (
    <Svg w={340} h={300} label="Trekanten (0,0), (1,0), (1,1) med punkter og en vertikal strimmel">
      <Axes2 F={F} ticks={[[1, 0, '1'], [0, 1, '1']]} />
      <polygon points={pts(F, [[0, 0], [1, 0], [1, 1]])} style={{ ...area('topic', 16), stroke: tone('topic'), strokeWidth: 2 }} />
      {TRI_PTS.map(([x, y], i) => { const [px, py] = F.P([x, y]); return <circle key={i} cx={px} cy={py} r={2.4} style={{ fill: tone('muted') }} /> })}
      <polygon points={pts(F, [[xs - 0.015, 0], [xs + 0.015, 0], [xs + 0.015, xs + 0.015], [xs - 0.015, xs - 0.015]])} style={{ ...area('var-d', 60), stroke: tone('var-d') }} />
      <Txt F={F} p={[xs, xs]} t="var-d" dx={-6} dy={-8} anchor="end" size={12}>0 ≤ y ≤ x</Txt>
      <rect x={F.P([0.02, 1.12])[0]} y={F.P([0.02, 1.12])[1]} width={130} height={28} rx={6} style={{ fill: `color-mix(in srgb, ${tone('var-f')} 12%, var(--surface))`, stroke: tone('var-f') }} />
      <Label x={F.P([0.02, 1.12])[0] + 65} y={F.P([0.02, 1.12])[1] + 19} t="var-f" size={14}>f̄ = 2/3</Label>
    </Svg>
  )
}

// ---- Visual 3: tangent line and slope -----------------------------------------------
function TangentSlope() {
  const F = frame({ w: 360, h: 280, x: [-0.3, 4.3], y: [-0.3, 3.4], pad: 14 })
  const f = (x) => 0.35 + 0.18 * x * x, fp = (x) => 0.36 * x, a = 2
  const P = [a, f(a)], dx = 1.1
  return (
    <Svg w={360} h={280} label="Grafen z = f(x), tangentlinjen i P og en liten trekant med Δx og Δz">
      <Axes2 F={F} yl="z" />
      <polyline points={pts(F, samp((x) => [x, f(x)], 0, 4))} style={line('ink', { strokeWidth: 2.5 })} />
      <polyline points={pts(F, samp((x) => [x, f(a) + fp(a) * (x - a)], 0.6, 4))} style={line('muted', { strokeDasharray: '6 5' })} />
      <polyline points={pts(F, [P, [a + dx, f(a)], [a + dx, f(a) + fp(a) * dx]])} style={line('ink', { strokeWidth: 1.2 })} />
      {(() => { const [x1, y1] = F.P(P), [x2, y2] = F.P([a + dx, f(a) + fp(a) * dx]); return <Arrow x1={x1} y1={y1} x2={x2} y2={y2} t="var-a" /> })()}
      <circle cx={F.P(P)[0]} cy={F.P(P)[1]} r={4.5} style={{ fill: tone('ink') }} />
      <Txt F={F} p={P} dx={-8} dy={-8} anchor="end">P = (a, f(a))</Txt>
      <Txt F={F} p={[a + dx / 2, f(a)]} dy={16} size={12}>Δx</Txt>
      <Txt F={F} p={[a + dx, f(a) + (fp(a) * dx) / 2]} dx={6} anchor="start" size={12}>Δz</Txt>
      <Txt F={F} p={[a + dx, f(a) + fp(a) * dx]} t="var-a" dx={-4} dy={-12} anchor="end">T = i + f′(a) k</Txt>
    </Svg>
  )
}

// ---- Visual 4: ΔS over ΔA --------------------------------------------------------------
function SurfaceElement() {
  const fx = 0.6, fy = 0.35, x0 = 0.6, y0 = 0.6, dx = 0.9, dy = 0.9, z0 = 1.4
  const T1 = [dx, 0, fx * dx], T2 = [0, dy, fy * dy]
  const P0 = [x0, y0, z0]
  const n = [-fx, -fy, 1]
  const P = fitView({ az: 32, el: 30, w: 400, h: 340, pts: [[0, 0, 0], [2.2, 0, 0], [0, 2.2, 0], [0, 0, 3], add(P0, n, 1.1)] })
  const base = [[x0, y0, 0], [x0 + dx, y0, 0], [x0 + dx, y0 + dy, 0], [x0, y0 + dy, 0]]
  const top = [P0, add(P0, T1), add(add(P0, T1), T2), add(P0, T2)]
  return (
    <Svg w={400} h={340} label="Rektangelet ΔA i xy-planet og parallellogrammet ΔS rett over i tangentplanet">
      <Axes3 P={P} len={[2.2, 2.2, 3]} />
      <polygon points={poly3(P, base)} style={{ ...area('var-d', 30), stroke: tone('var-d'), strokeWidth: 2 }} />
      {base.map((b, i) => <polyline key={i} points={poly3(P, [b, top[i]])} style={line('muted', { strokeWidth: 1, strokeDasharray: '3 4' })} />)}
      <polygon points={poly3(P, top)} style={{ ...area('var-e', 28), stroke: tone('var-e'), strokeWidth: 2 }} />
      <Arrow3 P={P} from={P0} vec={T1} t="var-a" label="T₁" lx={-4} ly={18} />
      <Arrow3 P={P} from={P0} vec={T2} t="var-b" label="T₂" />
      <Arrow3 P={P} from={P0} vec={n} k={1.1} t="var-c" label="n = T₁ × T₂" />
      <Label x={P([x0 + dx / 2, y0 + dy / 2, 0])[0]} y={P([x0 + dx / 2, y0 + dy / 2, 0])[1] + 5} t="var-d" size={14}>ΔA</Label>
      <Label x={P(add(add(P0, T1, 0.5), T2, 0.5))[0]} y={P(add(add(P0, T1, 0.5), T2, 0.5))[1] + 5} t="var-e" size={14}>ΔS</Label>
    </Svg>
  )
}

// ---- Visual 5: the plane 3x + 2y + z = 6 in the first octant ------------------------------
function OctantPlane() {
  const A = [2, 0, 0], B = [0, 3, 0], Cc = [0, 0, 6]
  const P = fitView({ az: 30, el: 30, w: 380, h: 340, pts: [[0, 0, 0], [2.6, 0, 0], [0, 3.6, 0], [0, 0, 6.6]] })
  return (
    <Svg w={380} h={340} label="Trekantflaten 3x + 2y + z = 6 i første oktant og projeksjonen på xy-planet">
      <polygon points={poly3(P, [[0, 0, 0], A, B])} style={{ ...area('var-d', 30), stroke: tone('var-d'), strokeWidth: 1.5 }} />
      <Axes3 P={P} len={[2.6, 3.6, 6.6]} />
      <polygon points={poly3(P, [A, B, Cc])} style={{ ...area('var-e', 30), stroke: tone('var-e'), strokeWidth: 1.5, strokeDasharray: '6 4' }} />
      {[[A, '(2, 0, 0)', -64, 16], [B, '(0, 3, 0)', 6, 16], [Cc, '(0, 0, 6)', 8, 4]].map(([p, s, dx, dy]) => (
        <g key={s}><circle cx={P(p)[0]} cy={P(p)[1]} r={3.5} style={{ fill: tone('ink') }} /><Label x={P(p)[0] + dx} y={P(p)[1] + dy} anchor="start" size={12}>{s}</Label></g>
      ))}
      <Label x={P([0.6, 0.9, 0])[0]} y={P([0.6, 0.9, 0])[1] + 4} t="var-d" size={13}>D</Label>
      <Label x={P([0.6, 0.9, 2.3])[0]} y={P([0.6, 0.9, 2.3])[1]} t="var-e" size={13}>S</Label>
    </Svg>
  )
}

// ---- Interactive: area of z = k(2x + 2y + 1) over [0,1]² -----------------------------------
const PK0 = fitView({ az: 125, el: 18, w: 380, h: 340, pts: [[0, 0, 0], [1.4, 0, 0], [0, 1.4, 0], [1, 1, 2.6], [0, 0, 2.6], [1, 1, 0]] })
const PK = ([x, y, z]) => PK0([x, y, z / 4]) // z drawn at ¼ scale
function GraphArea() {
  const [k, setK] = useState(1)
  const g = (x, y) => k * (2 * x + 2 * y + 1)
  const sq = [[0, 0], [1, 0], [1, 1], [0, 1]]
  const S = Math.sqrt(1 + 8 * k * k)
  return (
    <Diagram title={String.raw`Arealet av grafen $z=k\,(2x+2y+1)$ over $[0,1]^2$`}
      caption={String.raw`Slider: $k\in[0,2]$. $\va{g_x}=\vb{g_y}=2k$, så integranden $\sqrt{1+8k^2}$ er konstant og arealet er $\sqrt{1+8k^2}\cdot1$. $k=0\Rightarrow1$, $k=1\Rightarrow3$, $k=2\Rightarrow\sqrt{33}\approx5.74$: å doble $g$ dobler **ikke** arealet. $z$-aksen er tegnet i ¼ skala.`}
      cite="[Forelesning28.pdf, Oppgave/Løsning 36c–d]">
      <div style={{ width: '100%' }}>
        <div className="plot-controls">
          <label>
            <span className="plot-param"><M>k</M> = <strong>{k.toFixed(2)}</strong> → <M>{String.raw`\sqrt{1+8k^2}=${S.toFixed(3)}`}</M>, areal <M>{String.raw`=${S.toFixed(3)}`}</M></span>
            <input type="range" min={0} max={2} step={0.01} value={k} onChange={(e) => setK(Number(e.target.value))} />
          </label>
        </div>
        <Columns>
          <Svg w={380} h={340} label="Planet z = k(2x+2y+1) over enhetskvadratet">
            <polygon points={poly3(PK, sq.map(([x, y]) => [x, y, 0]))} style={{ ...area('var-d', 30), stroke: tone('var-d'), strokeWidth: 1.5 }} />
            <Axes3 P={PK} len={[1.4, 1.4, 10.4]} labels={['x', 'y', 'z (¼ skala)']} />
            {sq.map(([x, y], i) => <polyline key={i} points={poly3(PK, [[x, y, 0], [x, y, g(x, y)]])} style={line('muted', { strokeWidth: 1, strokeDasharray: '3 4' })} />)}
            <polygon points={poly3(PK, sq.map(([x, y]) => [x, y, g(x, y)]))} style={{ ...area('var-e', 30), stroke: tone('var-e'), strokeWidth: 2 }} />
            <Label x={PK([0.5, 0.5, 0])[0]} y={PK([0.5, 0.5, 0])[1] + 5} t="var-d" size={13}>areal 1</Label>
            <Label x={PK([0.5, 0.5, g(0.5, 0.5)])[0]} y={PK([0.5, 0.5, g(0.5, 0.5)])[1] - 8} t="var-e" size={13}>areal {S.toFixed(2)}</Label>
          </Svg>
          <Plot
            x={{ min: 0, max: 2, label: 'k' }}
            y={{ min: 0, max: 6.5, label: 'areal' }}
            series={[{ key: 's', label: String.raw`areal`, fn: (kk) => Math.sqrt(1 + 8 * kk * kk), t: 'var-e' }]}
            marks={[{ x: 1, label: 'k = 1: 3' }, { x: 2, label: 'k = 2: √33' }, { x: k, label: '' }]}
            height={260}
          />
        </Columns>
      </div>
    </Diagram>
  )
}

const C = ({ c }) => <Cite>{c}</Cite>

export default function Page() {
  return (
    <>
      <Section kind="intuition" title="Samme integral, tre svar, og en strukket rute">
        <MentalModel>
          <p><T text={String.raw`Samme dobbeltintegral gir forskjellige ting avhengig av hva du integrerer. Integrerer du 1, summerer du bare små arealer og får arealet av $D$. Integrerer du en høyde $h(x,y)$, summerer du søyler og får et volum.`} /> <C c="[IMAX3012.pdf, s. 27; Formelark_Matte3.pdf, s. 3]" /></p>
          <p><T text={String.raw`Deler du integralet av $f$ på arealet, får du gjennomsnittsverdien, slik at et konstant $\vf{\bar f}$ over hele $D$ gir samme integral.`} /> <C c="[IMAX3012.pdf, s. 28]" /></p>
          <p><T text={String.raw`For arealet av en skrå eller buet flate $z=f(x,y)$ er hver lille rute $\vd{\Delta A}$ i $xy$-planet «strukket» til et parallellogram $\ve{\Delta S}$ i tangentplanet. Det utspennes av $\va{\mathbf{T}_1}=\Delta x(\mathbf{i}+\va{f_x}\mathbf{k})$ og $\vb{\mathbf{T}_2}=\Delta y(\mathbf{j}+\vb{f_y}\mathbf{k})$, og arealet er lengden av kryssproduktet: $\sqrt{\va{f_x}^2+\vb{f_y}^2+1}\,\vd{\Delta A}$.`} /> <C c="[IMAX3012.pdf, s. 29–31]" /> Jo brattere flaten er, jo større er strekkfaktoren.</p>
        </MentalModel>
      </Section>

      <Section kind="definition" title="Begreper">
        <Columns>
          <Diagram title="Område mellom to parabler" cite="[IMAX3012.pdf, s. 28, Eks. 1.5]"
            caption={String.raw`$y=x^2$ (nederst) og $y=8-x^2$ (øverst) skjærer i $x=\pm2$. Strimmelen går fra $x^2$ til $8-x^2$. Volumet i Eks. 1.5 står over dette området.`}>
            <TwoParabolas />
          </Diagram>
          <div>
            <Def term="Areal" cite="[IMAX3012.pdf, s. 27–28; Forelesning2.pdf, lysbilde 19]">
              {String.raw`$\text{Areal}=\iint_D1\,\vd{dA}$. For et y-enkelt område blir det $\int_a^b(g_2(x)-g_1(x))\,dx$.`}
            </Def>
            <Def term="Volum under graf" cite="[IMAX3012.pdf, s. 27; Formelark_Matte3.pdf, s. 3]">
              {String.raw`$\text{Volum}=\iint_Dh(x,y)\,\vd{dA}$, forutsatt $h\ge0$. Tilsvarende for $y=f(x,z)$ over $D$ i $xz$-planet og $x=f(y,z)$ over $D$ i $yz$-planet.`}
            </Def>
            <Def term="Orientert volum" cite="[Formelark_Matte3.pdf, s. 3, fotnote]">
              {String.raw`Dobbeltintegraler måler egentlig **orientert** volum, akkurat som $\int_a^bf\,dx$ måler orientert areal.`}
            </Def>
          </div>
        </Columns>

        <Columns>
          <Diagram title="Gjennomsnitt over trekant" cite="[IMAX3012.pdf, s. 28–29, Eks. 1.6; Forelesning2.pdf, lysbilde 21]"
            caption={String.raw`Trekanten med hjørner $(0,0)$, $(1,0)$, $(1,1)$ og en vertikal strimmel $0\le y\le x$. For $f=x^2+y^2$ er $\vf{\bar f}=2/3$.`}>
            <TriangleAverage />
          </Diagram>
          <Def term="Gjennomsnittsverdi" cite="[IMAX3012.pdf, s. 28, Def. 1.2; Forelesning2.pdf, lysbilde 20]">
            {String.raw`$\vf{\bar f}=\dfrac{\iint_Df\,dA}{\iint_DdA}$.`}
          </Def>
        </Columns>

        <Columns>
          <Diagram title="Tangentlinje og helning" cite="[IMAX3012.pdf, s. 30, Figur 1.5]"
            caption={String.raw`Grafen $z=f(x)$, punktet $P=(a,f(a))$, tangentlinjen (stiplet), trekanten med $\Delta x$ og $\Delta z$, og $\va{\mathbf{T}}=\mathbf{i}+f'(a)\mathbf{k}$.`}>
            <TangentSlope />
          </Diagram>
          <Def term="Tangentvektorer til en graf" cite="[IMAX3012.pdf, s. 29–30]">
            {String.raw`Med $y=b$ fast er $\va{\mathbf{t}_1}=\mathbf{i}+\va{f_x}\mathbf{k}$, og med $x=a$ fast er $\vb{\mathbf{t}_2}=\mathbf{j}+\vb{f_y}\mathbf{k}$.`}
          </Def>
        </Columns>

        <Columns>
          <Diagram title={String.raw`Flateelement $\Delta S$ over $\Delta A$`} cite="[IMAX3012.pdf, s. 31, Figur 1.6]"
            caption={String.raw`$\vd{\Delta A}=\Delta x\Delta y$ i $xy$-planet og parallellogrammet $\ve{\Delta S}$ rett over i tangentplanet, utspent av $\va{\mathbf{T}_1}$ og $\vb{\mathbf{T}_2}$. Normalen $\vc{\mathbf{n}}=\va{\mathbf{T}_1}\times\vb{\mathbf{T}_2}$ peker opp.`}>
            <SurfaceElement />
          </Diagram>
          <div>
            <Def term="Flateelement" cite="[IMAX3012.pdf, s. 30–31, Figur 1.6]">
              {String.raw`$\ve{\Delta S}$ ligger i tangentplanet rett over $\vd{\Delta A}=\Delta x\Delta y$, og arealet er $\|\va{\mathbf{T}_1}\times\vb{\mathbf{T}_2}\|$.`}
            </Def>
            <Def term="Arealelement for graf" cite="[Formelark_Matte3.pdf, s. 6]">
              {String.raw`$\ve{dS}=\sqrt{\va{f_x}^2+\vb{f_y}^2+1}\,\vd{dA}$.`}
            </Def>
          </div>
        </Columns>
      </Section>

      <Section kind="equation" title="Formler">
        <Gap>{String.raw`notatene oppgir ingen enheter for dette temaet. Hvis $x,y,f$ har lengdeenhet, gir integralene areal og volum i fysisk forstand. [IMAX3012.pdf, s. 22]`}</Gap>
        <Eq id="areal" />
        <Eq id="volum" />
        <Eq id="snitt" />
        <Eq id="flate" />
        <GraphArea />
      </Section>

      <Section kind="example" title="Eksempler">
        <Example
          title={String.raw`Eks. 1.5: volumet under $z=16xy+100$ over området mellom $y=x^2$ og $y=8-x^2$`}
          cite="[IMAX3012.pdf, s. 28]"
          steps={[
            { title: 'Skjæringspunkter', body: String.raw`$8-x^2=x^2\iff x=\pm2$, så $-2\le x\le2$.` },
            { title: 'Sett opp', body: String.raw`Som y-enkelt: $V=\int_{-2}^2\int_{x^2}^{8-x^2}(16xy+100)\,dy\,dx$.` },
            { title: 'Indre integral', body: String.raw`$\big[8xy^2+100y\big]_{y=x^2}^{y=8-x^2}=512x-128x^3-200x^2+800$.` },
            { title: 'Ytre integral', body: String.raw`$\big[256x^2-32x^4-\tfrac{200}{3}x^3+800x\big]_{-2}^{2}=\tfrac{6400}{3}$.` },
          ]}
        />
        <Columns>
          <FadedExample
            title={String.raw`Eks. 1.7: arealet av planet $3x+2y+z=6$ i første oktant`}
            cite="[IMAX3012.pdf, s. 31–32; Forelesning2.pdf, lysbilde 23]"
            steps={[
              { body: String.raw`Skriv planet som $z=f(x,y)$ og finn $f_x,f_y$. Svar: $z=6-3x-2y$, så $\va{f_x}=-3$ og $\vb{f_y}=-2$.`, hidden: true },
              { body: String.raw`Finn området $D$, altså projeksjonen i $xy$-planet. Svar: trekanten $0\le x\le2$, $0\le y\le-\tfrac32x+3$.`, hidden: true },
              { body: String.raw`Regn ut integranden. Svar: $\sqrt{9+4+1}=\sqrt{14}$, som er konstant.`, hidden: true },
              { body: String.raw`Da er $S=\sqrt{14}\cdot\text{Areal}(D)$.` },
              { body: String.raw`Regn ut arealet av $D$ og $S$. Svar: $\tfrac12\cdot2\cdot3=3$, så $S=3\sqrt{14}$.`, hidden: true },
            ]}
          />
          <Diagram title={String.raw`Planet $3x+2y+z=6$ i første oktant`} cite="[Forelesning2.pdf, lysbilde 23; IMAX3012.pdf, s. 31, Eks. 1.7]"
            caption={String.raw`Trekantflaten $\ve{S}$ med hjørner $(2,0,0)$, $(0,3,0)$, $(0,0,6)$. Projeksjonen $\vd{D}$ på $xy$-planet er $0\le x\le2$, $0\le y\le3-\tfrac32x$.`}>
            <OctantPlane />
          </Diagram>
        </Columns>
      </Section>

      <Section kind="trap" title="Eksamensfeller">
        <Trap title={String.raw`Volum krever $f\ge0$`} cite="[IMAX3012.pdf, s. 22; Formelark_Matte3.pdf, s. 3]">
          {'Ellers får du orientert volum. Bytter $f$ fortegn, må området deles og absoluttverdiene summeres.'}
        </Trap>
        <Trap title="«Dobbel høyde» gir ikke dobbelt flateareal" cite="[Forelesning28.pdf, Løsning 36d]">
          {String.raw`$g\to2g$ gir integranden $\sqrt{1+4g_x^2+4g_y^2}\ne2\sqrt{1+g_x^2+g_y^2}$. Eksempel: $\sqrt{33}\ne6$.`}
        </Trap>
        <Trap title="Glemme «+1» under rottegnet" cite="[IMAX3012.pdf, s. 31; Forelesning28.pdf, Løsning 36b]">
          {String.raw`Uten den blir et horisontalt plan ($f_x=f_y=0$) til areal 0.`}
        </Trap>
        <Trap title="Gjennomsnitt uten å dele på arealet" cite="[IMAX3012.pdf, s. 28]">
          {String.raw`$\iint_Df\,dA$ alene er ikke gjennomsnittet.`}
        </Trap>
        <Trap title="Volum via tverrsnitt kan være raskere" cite="[Høst2025_IMAA3012_LF.pdf, s. 13–14]">
          {String.raw`H2025 13d regner paraboloidvolumet som $\int_0^3\pi(3-z)\,dz=\tfrac92\pi$ i stedet for et trippelintegral.`}
        </Trap>
      </Section>
    </>
  )
}
