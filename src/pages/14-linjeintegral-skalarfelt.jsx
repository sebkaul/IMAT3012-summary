import { useState } from 'react'
import {
  Section, MentalModel, Def, Eq, Example, FadedExample, Trap, Gap, Columns, Cite,
  Diagram, Svg, Arrow, Label, M, T, tone,
} from '../components'

// Variable colors (one role each, the whole page):
//   a = t (parameter)   b = ‖r′(t)‖ / ds (speed, arc-length element)   c = f (function along the curve)

export const meta = {
  title: 'Parametrisering av kurver, buelengde og linjeintegral av funksjoner',
  topic: 'kurver-og-flater',
  examWeight: {
    level: 'high',
    note: 'Flervalg på 2 av 4 sett: H2025 1 (kurvelengde, helix) og V2026-feb 1 (parametrisering av hel ellipse); parametrisering av kurver brukes i alle linjeintegral-/Stokes-oppgaver; F27 oppg. 7 og F28 oppg. 22, 34',
  },
  // PageLayout renders examTasks as plain text, so math is written in Unicode here.
  examTasks: [
    'H2025 task 1: lengden av (a sin t, bt, a cos t) er 2π√(a² + b²). [Høst2025_IMAA3012_LF.pdf, s. 1]',
    'V2026-feb task 1: hvilken parametrisering gir en hel ellipse? Svar: (4 cos t, sin t), t ∈ (0, 2π]. [26KontFebruar_IMAx3012_LF.pdf, s. 1]',
    'Parametrisering av kurver inngår også i arbeidsintegraler (H2025 8, V2026-feb 6) og randkurver i Stokes (V2026-feb 7, Prøve 11). Se side 19 og 25.',
  ],
  buildsOn: ['02-partiellderiverte-og-nivakurver', '03-integrasjon-og-polar-repetisjon'],
  usedIn: ['15-parametriske-flater', '19-linjeintegral-vektorfelt', '21-fluks-2d', '25-stokes-teorem'],
  sources: [
    '[IMAX3012.pdf, s. 60–65]',
    '[Formelark_Matte3.pdf, s. 5–6]',
    '[Forelsening8.pdf, lysbilde 3–19]',
    '[Forelesning27.pdf, Løsning 7]',
    '[Forelesning28.pdf, Løsning 22, 34]',
    '[Høst2025_IMAA3012_LF.pdf, s. 1]',
    '[26KontFebruar_IMAx3012_LF.pdf, s. 1]',
  ],
  questions: [
    { id: 'p1', kind: 'pretest',
      q: String.raw`Hva er buelengden til en kurve $\mathbf{r}(t)$, $t\in[a,b]$?`,
      a: String.raw`$L=\int_a^b\|\mathbf{r}'(t)\|\,dt$. [IMAX3012.pdf, s. 61, Def. 1.14]` },
    { id: 'p2', kind: 'pretest',
      q: String.raw`Endrer $\int_Cf\,ds$ verdi hvis du snur retningen på $C$?`,
      a: String.raw`Nei. $ds>0$ uansett retning. [IMAX3012.pdf, s. 62; Forelsening8.pdf, lysbilde 13]` },
    { id: 'p3', kind: 'pretest',
      q: String.raw`Gir $\mathbf{r}(t)=(\cos2t,\sin2t)$, $t\in[0,2\pi]$, buelengde $2\pi$?`,
      a: String.raw`Nei, $4\pi$, fordi sirkelen gjennomløpes to ganger. [Forelesning28.pdf, Løsning 22]` },
    { id: 't1',
      q: String.raw`Hva er lengden av $\mathbf{r}(t)=3\cos t\,\mathbf{i}+3\sin t\,\mathbf{j}+4t\,\mathbf{k}$, $t\in[0,2\pi]$?`,
      a: String.raw`$\|\mathbf{r}'\|=\sqrt{9+16}=5$, så $L=10\pi$. [Forelesning27.pdf, Løsning 7]` },
    { id: 't2',
      q: String.raw`$C$ er linjestykket fra $(0,0)$ til $(3,4)$. Regn ut $\int_C(x+y)\,ds$ og $\int_{-C}(x+y)\,ds$.`,
      a: String.raw`Begge er $\tfrac{35}2$: $\int_0^17t\cdot5\,dt$ og $\int_0^1(7-7t)\cdot5\,dt$. [Forelesning28.pdf, Løsning 34a]` },
    { id: 't3',
      q: String.raw`Hva er $\int_C1\,ds$ geometrisk?`,
      a: String.raw`Lengden av $C$. [Forelesning28.pdf, Løsning 34d]` },
    { id: 't4',
      q: String.raw`Finn buelengden til sirkelen $r=a$ via polarformelen.`,
      a: String.raw`$f'=0$, så $L=\int_0^{2\pi}a\,d\theta=2\pi a$. [IMAX3012.pdf, s. 65, Eks. 1.33]` },
    { id: 't5',
      q: String.raw`$C$ består av tre deler $C_1,C_2,C_3$. Hvordan regner du $\int_Cf\,ds$?`,
      a: String.raw`$\sum_{i=1}^3\int_{C_i}f\,ds$. For $f=4x^3$ i Eks. 1.34 blir summen 9. [IMAX3012.pdf, s. 65]` },
  ],
  equations: [
    {
      id: 'linje', label: 'Linjeintegral av funksjon',
      tex: String.raw`\int_C\vc{f}\,\vb{ds}=\int_a^b\vc{f\big(\mathbf{r}(t)\big)}\,\vb{\|\mathbf{r}'(\va{t})\|}\,d\va{t}`,
      vars: [
        { sym: String.raw`\mathbf{r}(\va{t})`, desc: String.raw`parametrisering, $t\in[a,b]$, $a<b$`, unit: '—' },
        { sym: String.raw`\vb{\|\mathbf{r}'(t)\|}`, desc: 'fart', unit: '—' },
        { sym: String.raw`\vc{f}`, desc: 'skalarfunksjon langs kurven', unit: '—' },
      ],
      cite: '[IMAX3012.pdf, s. 61]',
      check: { status: 'verified', note: 'IMAX3012 s. 61, Definisjon 1.13, identisk.' },
    },
    {
      id: 'bue', label: 'Buelengde',
      tex: String.raw`L=\int_a^b\vb{\|\mathbf{r}'(t)\|}\,d\va{t}=\int_a^b\sqrt{x'(t)^2+y'(t)^2+z'(t)^2}\,d\va{t}`,
      vars: [{ sym: String.raw`x',y',z'`, desc: 'komponentene av fartsvektoren', unit: '—' }],
      cite: '[IMAX3012.pdf, s. 61–62]',
      check: { status: 'mismatch', note: String.raw`IMAX3012 s. 61 (Def. 1.14) gir $L=\int_a^b\|\mathbf{r}'(t)\|\,dt$, identisk. Men den utskrevne 3D-formen på s. 62 har $(z(t))^2$ i stedet for $(z'(t))^2$. Innholdet bruker den rettede formen og har påpekt feilen (se «Feil i kilden»).` },
    },
    {
      id: 'polar', label: 'Buelengde for polarkurve r = f(θ)',
      tex: String.raw`L=\int_\alpha^\beta\sqrt{f(\theta)^2+f'(\theta)^2}\,d\theta=\int_\alpha^\beta\sqrt{r^2+\left(\frac{dr}{d\theta}\right)^2}d\theta`,
      vars: [{ sym: String.raw`f(\theta)`, desc: 'radius som funksjon av vinkel', unit: '—' }],
      note: String.raw`Utledes med $x=f\cos\theta$, $y=f\sin\theta$, der kryssleddene kansellerer.`,
      cite: '[IMAX3012.pdf, s. 63–64; Forelsening8.pdf, lysbilde 17]',
      check: { status: 'verified', note: 'IMAX3012 s. 64, «Buelengde for kurver på polarform», identisk.' },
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
function Axes2({ F, xl = 'x', yl = 'y' }) {
  const [ax, ay] = F.P([F.x0, 0]), [bx] = F.P([F.x1, 0]), [cx, cy] = F.P([0, F.y0]), [, dy] = F.P([0, F.y1])
  return (
    <g>
      <Arrow x1={ax} y1={ay} x2={bx} y2={ay} t="muted" head={8} />
      <Arrow x1={cx} y1={cy} x2={cx} y2={dy} t="muted" head={8} />
      <Label x={bx - 4} y={ay + 18} t="muted" anchor="end" size={13}>{xl}</Label>
      <Label x={cx + 8} y={dy + 12} t="muted" anchor="start" size={13}>{yl}</Label>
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
function Axes3({ P, len = [1, 1, 1], labels = ['x', 'y', 'z'] }) {
  return [[len[0], 0, 0], [0, len[1], 0], [0, 0, len[2]]].map((v, i) => {
    const [x1, y1] = P([0, 0, 0]), [x2, y2] = P(v)
    return <g key={i}><Arrow x1={x1} y1={y1} x2={x2} y2={y2} t="muted" head={8} /><Label x={x2 + (i === 0 ? -10 : 6)} y={y2 + (i === 2 ? -4 : 14)} t="muted" anchor="start" size={13}>{labels[i]}</Label></g>
  })
}
const Txt3 = ({ P, p, children, t = 'ink', dx = 0, dy = 0, anchor = 'middle', size = 13 }) => {
  const [x, y] = P(p)
  return <Label x={x + dx} y={y + dy} t={t} anchor={anchor} size={size}>{children}</Label>
}

// ---- Visual 1: the line integral as a fence ----------------------------------------
function Fence() {
  const r = (t) => [0.4 + 2.2 * t, 0.5 + 1.6 * t - 0.9 * t * t * 1.4 + 0.6 * Math.sin(3 * t)]
  const f = (t) => 1.0 + 0.6 * Math.sin(4 * t + 0.5) + 0.5 * t
  const N = 12
  const P = fitView({ az: 28, el: 24, pts: [[0, 0, 0], [3, 0, 0], [0, 2, 0], [0, 0, 2.5], ...samp((t) => [...r(t), f(t)], 0, 1, 20)], w: 340, h: 290 })
  const hi = 6
  return (
    <Svg w={340} h={290} label="Kurven C i xy-planet med vertikale paneler opp til f(r(t)); ett panel er fremhevet">
      <Axes3 P={P} len={[3, 2, 2.5]} />
      {Array.from({ length: N }, (_, i) => {
        const t0 = i / N, t1 = (i + 1) / N, tm = (t0 + t1) / 2
        const [a, b] = r(t0), [c, d] = r(t1), h = f(tm)
        return <polygon key={i} points={poly3(P, [[a, b, 0], [c, d, 0], [c, d, h], [a, b, h]])} style={{ ...area('var-c', i === hi ? 45 : 14), stroke: tone('var-c'), strokeWidth: i === hi ? 1.8 : 0.6 }} />
      })}
      <polyline points={poly3(P, samp((t) => [...r(t), f(t)], 0, 1, 60))} style={line('var-c', { strokeWidth: 1.5 })} />
      <polyline points={poly3(P, samp((t) => [...r(t), 0], 0, 1, 60))} style={line('ink', { strokeWidth: 2.5 })} />
      {(() => { const tm = (hi + 0.5) / N; return <Txt3 P={P} p={[...r(tm), f(tm)]} t="var-c" dy={-10} size={12}>f(r(tᵢ*))</Txt3> })()}
      {(() => { const tm = (hi + 0.5) / N; return <Txt3 P={P} p={[...r(tm), 0]} t="var-b" dy={18} size={12}>Δsᵢ</Txt3> })()}
      <Txt3 P={P} p={[...r(1), 0]} dx={8} dy={6} anchor="start" size={13}>C</Txt3>
    </Svg>
  )
}

// ---- Visual 2: C and −C -----------------------------------------------------------
function Orientation() {
  const F = frame({ w: 340, h: 200, x: [-0.2, 4.2], y: [-0.4, 2.4], pad: 10 })
  const c = (t) => [0.3 + 1.4 * t, 1.6 + 0.4 * Math.sin(Math.PI * t)]
  const c2 = (t) => [2.4 + 1.4 * t, 1.6 + 0.4 * Math.sin(Math.PI * t)]
  const arrowAt = (fn, tt, rev) => {
    const a = F.P(fn(rev ? tt + 0.05 : tt - 0.05)), b = F.P(fn(tt))
    return <Arrow x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} t="ink" head={9} />
  }
  return (
    <Svg w={340} h={200} label="Samme kurvestykke to ganger: P til Q merket C og Q til P merket −C">
      <polyline points={pts(F, samp(c, 0, 1, 40))} style={line('ink')} />
      <polyline points={pts(F, samp(c2, 0, 1, 40))} style={line('ink')} />
      {arrowAt(c, 0.98, false)}
      {arrowAt(c2, 0.02, true)}
      <Txt F={F} p={c(0)} dy={18} size={12}>P</Txt><Txt F={F} p={c(1)} dy={18} size={12}>Q</Txt>
      <Txt F={F} p={c2(0)} dy={18} size={12}>P</Txt><Txt F={F} p={c2(1)} dy={18} size={12}>Q</Txt>
      <Txt F={F} p={c(0.5)} dy={-12}>C</Txt>
      <Txt F={F} p={c2(0.5)} dy={-12}>−C</Txt>
      <text x={F.P([2.05, 0.7])[0]} y={F.P([2.05, 0.7])[1]} textAnchor="middle" style={{ fill: tone('ink'), fontSize: 15 }}>∫<tspan fontSize={10} dy={4}>C</tspan><tspan dy={-4}> f ds = ∫</tspan><tspan fontSize={10} dy={4}>−C</tspan><tspan dy={-4}> f ds</tspan></text>
      <Txt F={F} p={[2.05, 0.1]} t="muted" size={11}>for vektorfelt skifter fortegnet</Txt>
    </Svg>
  )
}

// ---- Visual 3: arc length in polar form --------------------------------------------
function PolarArc() {
  const F = frame({ w: 320, h: 260, x: [-0.3, 3.4], y: [-0.3, 2.8], pad: 10 })
  const th = 0.55, dth = 0.22, r = 2.4, dr = 0.45
  const A = [r * Math.cos(th), r * Math.sin(th)]
  const B = [r * Math.cos(th + dth), r * Math.sin(th + dth)]
  const Pp = [(r + dr) * Math.cos(th + dth), (r + dr) * Math.sin(th + dth)]
  return (
    <Svg w={320} h={260} label="Kurveutsnitt mellom θ og θ+dθ: radiell komponent dr, tangentiell r dθ og ds som hypotenus">
      <Axes2 F={F} />
      <polyline points={pts(F, [[0, 0], [3.2 * Math.cos(th), 3.2 * Math.sin(th)]])} style={line('muted', { strokeWidth: 1, strokeDasharray: '4 4' })} />
      <polyline points={pts(F, [[0, 0], [3.2 * Math.cos(th + dth), 3.2 * Math.sin(th + dth)]])} style={line('muted', { strokeWidth: 1, strokeDasharray: '4 4' })} />
      <polyline points={pts(F, samp((t) => [r * Math.cos(t), r * Math.sin(t)], 0.25, 1.1, 40))} style={line('muted', { strokeWidth: 1, strokeDasharray: '2 4' })} />
      <polyline points={pts(F, samp((t) => [(r - 0.6 + 2.2 * (t - 0.3)) * Math.cos(t), (r - 0.6 + 2.2 * (t - 0.3)) * Math.sin(t)], 0.3, 1.0, 40))} style={line('topic', { strokeWidth: 2 })} />
      <polyline points={pts(F, samp((t) => [r * Math.cos(t), r * Math.sin(t)], th, th + dth, 12))} style={line('var-a', { strokeWidth: 3 })} />
      <polyline points={pts(F, [B, Pp])} style={line('var-c', { strokeWidth: 3 })} />
      <polyline points={pts(F, [A, Pp])} style={line('var-b', { strokeWidth: 3 })} />
      <polyline points={pts(F, samp((t) => [0.55 * Math.cos(t), 0.55 * Math.sin(t)], th, th + dth, 10))} style={line('ink', { strokeWidth: 1.5 })} />
      <Txt F={F} p={[0.7 * Math.cos(th + dth / 2), 0.7 * Math.sin(th + dth / 2)]} anchor="start" size={12}>dθ</Txt>
      <Txt F={F} p={[(r / 2) * Math.cos(th) + 0.1, (r / 2) * Math.sin(th)]} dy={14} size={12}>r</Txt>
      <Txt F={F} p={[(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]} t="var-a" dx={-8} anchor="end" size={12}>r dθ</Txt>
      <Txt F={F} p={[(B[0] + Pp[0]) / 2, (B[1] + Pp[1]) / 2]} t="var-c" dx={-8} dy={-4} anchor="end" size={12}>dr</Txt>
      <Txt F={F} p={[(A[0] + Pp[0]) / 2, (A[1] + Pp[1]) / 2]} t="var-b" dx={8} anchor="start" size={12}>ds</Txt>
      <Txt F={F} p={Pp} dx={6} dy={-4} anchor="start" size={12}>P</Txt>
      <Txt F={F} p={[0, 0]} dx={-8} dy={14} size={12}>O</Txt>
    </Svg>
  )
}

// ---- Visual 4: helix and its shadow -------------------------------------------------
function Helix() {
  const P = fitView({ az: 30, el: 18, pts: [[3.3, 3.3, 0], [-3.3, -3.3, 0], [3.3, -3.3, 0], [-3.3, 3.3, 0], [0, 0, 8 * Math.PI / 3]], w: 320, h: 320, pad: 18 })
  const k = 1 / 3 // z at one third scale (caption says so)
  return (
    <Svg w={320} h={320} label="Helixen (3 cos t, 3 sin t, 4t) med skyggen i xy-planet stiplet">
      <Axes3 P={P} len={[3.6, 3.6, 3.2]} />
      <polyline points={poly3(P, samp((t) => [3 * Math.cos(t), 3 * Math.sin(t), 0], 0, 2 * Math.PI, 80))} style={line('muted', { strokeWidth: 1.5, strokeDasharray: '5 4' })} />
      <polyline points={poly3(P, samp((t) => [3 * Math.cos(t), 3 * Math.sin(t), k * 4 * t], 0, 2 * Math.PI, 120))} style={line('topic', { strokeWidth: 2.5 })} />
      <Txt3 P={P} p={[3, 0, k * 8 * Math.PI]} dx={10} anchor="start" t="topic" size={12}>lengde 10π</Txt3>
      <Txt3 P={P} p={[0, -3, 0]} dx={-10} dy={14} anchor="end" t="muted" size={12}>omkrets 6π</Txt3>
    </Svg>
  )
}

// ---- Interactive: going round once or twice ------------------------------------------
function Laps() {
  const [k, setK] = useState(1)
  const [T, setT] = useState(Math.PI)
  const F = frame({ w: 280, h: 280, x: [-1.4, 1.4], y: [-1.4, 1.4] })
  const L = k * T
  const laps = (k * T) / (2 * Math.PI)
  const pos = [Math.cos(k * T), Math.sin(k * T)]
  const trace = samp((t) => [(1 + 0.06 * (k * t) / (2 * Math.PI)) * Math.cos(k * t), (1 + 0.06 * (k * t) / (2 * Math.PI)) * Math.sin(k * t)], 0, T, 200)
  return (
    <Diagram title={String.raw`$\mathbf{r}_k(t)=(\cos kt,\sin kt)$: én eller to runder`}
      caption={String.raw`Slidere: $k\in\{1,2\}$ og $\va{T}\in[0,2\pi]$. Den tegnede veien er dratt litt utover for hver runde, så to runder synes. Akkumulert lengde er $\int_0^T\vb{\|\mathbf{r}_k'\|}\,dt=kT$. Ved $T=2\pi$ gir $k=1$ lengden $2\pi$ og $k=2$ lengden $4\pi$.`}
      cite="[Forelesning28.pdf, Oppgave/Løsning 22]">
      <div style={{ width: '100%' }}>
        <div className="plot-controls">
          <label><span className="plot-param"><M>k</M> = <strong>{k}</strong></span>
            <input type="range" min={1} max={2} step={1} value={k} onChange={(e) => setK(Number(e.target.value))} /></label>
          <label><span className="plot-param"><M>{String.raw`\va{T}`}</M> = <strong>{T.toFixed(2)}</strong></span>
            <input type="range" min={0} max={2 * Math.PI} step={0.01} value={T} onChange={(e) => setT(Number(e.target.value))} /></label>
        </div>
        <p style={{ textAlign: 'center' }}><M>{String.raw`\vb{\|\mathbf{r}_k'\|}=${k},\qquad \text{runder}=${laps.toFixed(2)},\qquad \int_0^{\va{T}}\vb{\|\mathbf{r}_k'\|}\,dt=kT=${L.toFixed(3)}`}</M></p>
        <Svg w={280} h={280} label="Enhetssirkelen med punktet som beveger seg og veien det har gått">
          <Axes2 F={F} />
          <polyline points={pts(F, samp((t) => [Math.cos(t), Math.sin(t)], 0, 2 * Math.PI, 80))} style={line('muted', { strokeWidth: 1, strokeDasharray: '3 4' })} />
          <polyline points={pts(F, trace)} style={line('var-b', { strokeWidth: 3 })} />
          {(() => { const [x, y] = F.P(pos); return <circle cx={x} cy={y} r={6} style={{ fill: tone('ink') }} /> })()}
        </Svg>
      </div>
    </Diagram>
  )
}

const C = ({ c }) => <Cite>{c}</Cite>

export default function Page() {
  return (
    <>
      <Section kind="intuition" title="En reise langs kurven, og et gjerde over den">
        <MentalModel>
          <p><T text={String.raw`En kurve er en punktmengde, og en parametrisering $\mathbf{r}(\va{t})$ er en «reise» gjennom den. $\mathbf{r}'(t)$ er fartsvektoren og $\vb{\|\mathbf{r}'(t)\|}$ er farten.`} /> <C c="[IMAX3012.pdf, s. 60; Forelsening8.pdf, lysbilde 4–6]" /></p>
          <p><T text={String.raw`Buelengden er fart ganger tid, summert: $\int\vb{\|\mathbf{r}'\|}\,dt$. Den måler veien som faktisk tilbakelegges, så hvis parametriseringen går rundt to ganger, telles lengden to ganger.`} /> <C c="[Forelesning28.pdf, Løsning 22]" /></p>
          <p><T text={String.raw`Linjeintegralet $\int_C\vc{f}\,\vb{ds}$ er arealet av et «gjerde» som står på kurven, med høyde $\vc{f(\mathbf{r}(t))}$ og bredde $\vb{\Delta s}$ per panel.`} /> <C c="[Forelsening8.pdf, lysbilde 7]" /> <T text={String.raw`Fordi $ds$ alltid er positiv, bryr integralet seg ikke om retningen. Det skiller det fra linjeintegralet av vektorfelt (side 19).`} /> <C c="[IMAX3012.pdf, s. 61–62]" /></p>
        </MentalModel>
      </Section>

      <Section kind="definition" title="Begreper">
        <Columns>
          <Diagram title="Linjeintegralet som et gjerde" cite="[Forelsening8.pdf, lysbilde 7; IMAX3012.pdf, s. 61, Figur 1.20]"
            caption={String.raw`Kurven $C$ i $xy$-planet med vertikale paneler opp til $\vc{f(\mathbf{r}(t))}$. Ett panel er fremhevet med bredde $\vb{\Delta s_i}$ og høyde $\vc{f(\mathbf{r}(t_i^*))}$: $\int_Cf\,ds\approx\sum f(\mathbf{r}(t_i^*))\Delta s_i$.`}>
            <Fence />
          </Diagram>
          <div>
            <Def term="Kurve og parametrisering" cite="[IMAX3012.pdf, s. 60, Def. 1.12]">
              {String.raw`$C\subseteq\mathbb{R}^n$ er bildet av en deriverbar $\mathbf{r}:[a,b]\to\mathbb{R}^n$.`}
            </Def>
            <Def term="Tangentvektor" cite="[IMAX3012.pdf, s. 60]">
              {String.raw`$\mathbf{r}'(t)=\lim_{h\to0}\dfrac{\mathbf{r}(t+h)-\mathbf{r}(t)}h$, derivert komponentvis.`}
            </Def>
            <Def term="Enhetstangentvektor" cite="[Formelark_Matte3.pdf, s. 6, Def. A.1]">
              {String.raw`$\hat{\mathbf{t}}=\mathbf{r}'/\|\mathbf{r}'\|$, krever $\mathbf{r}'\ne\mathbf{0}$.`}
            </Def>
            <Def term="Buelengde-element" cite="[IMAX3012.pdf, s. 60, 62; Forelsening8.pdf, lysbilde 10]">
              {String.raw`$\vb{ds}=\vb{\|\mathbf{r}'(t)\|}\,dt$. I 2D er $\|\mathbf{r}'\|=\sqrt{x'^2+y'^2}$, i 3D $\sqrt{x'^2+y'^2+z'^2}$.`}
            </Def>
          </div>
        </Columns>
        <Columns>
          <Def term="Linjeintegral av funksjon" cite="[IMAX3012.pdf, s. 61, Def. 1.13]">
            {String.raw`$\int_C\vc{f}\,ds=\int_a^b\vc{f(\mathbf{r}(t))}\vb{\|\mathbf{r}'(t)\|}\,dt$.`}
          </Def>
          <Def term="Buelengde" cite="[IMAX3012.pdf, s. 61, Def. 1.14]">
            {String.raw`$L(C)=\int_C1\,ds$.`}
          </Def>
        </Columns>
        <Columns>
          <Diagram title={String.raw`$C$ og $-C$`} cite="[Forelsening8.pdf, lysbilde 13]"
            caption={String.raw`Samme kurvestykke to ganger: $P\to Q$ er $C$, og $Q\to P$ er $-C$. $\int_Cf\,ds=\int_{-C}f\,ds$. For vektorfelt skifter fortegnet.`}>
            <Orientation />
          </Diagram>
          <div>
            <Def term={String.raw`Omvendt orientering $-C$`} cite="[IMAX3012.pdf, s. 62, Def. 1.15]">
              {String.raw`Samme punkter, men fra $Q$ til $P$. $\int_{-C}f\,ds=\int_Cf\,ds$.`}
            </Def>
            <Def term="Uavhengig av parametrisering" cite="[IMAX3012.pdf, s. 63; Forelesning28.pdf, Løsning 22]">
              {String.raw`Integralet er det samme for alle parametriseringer som gjennomløper kurven **nøyaktig én gang**. Enhver glatt parametrisering med $\mathbf{r}'\ne\mathbf{0}$ er gyldig, og farten trenger ikke være 1.`}
            </Def>
            <Def term="Stykkevis glatte kurver" cite="[IMAX3012.pdf, s. 65]">
              {String.raw`$\int_{C_1\cup C_2}f\,ds=\int_{C_1}f\,ds+\int_{C_2}f\,ds$.`}
            </Def>
          </div>
        </Columns>
        <Columns>
          <Diagram title="Buelengde i polarform" cite="[IMAX3012.pdf, s. 64, Figur 1.21]"
            caption={String.raw`Et kurveutsnitt mellom $\theta$ og $\theta+d\theta$. Den radielle komponenten $\vc{dr}$ og den tangentielle $\va{r\,d\theta}$ står vinkelrett på hverandre, og $\vb{ds}$ er hypotenusen: $ds^2=(r\,d\theta)^2+dr^2$.`}>
            <PolarArc />
          </Diagram>
          <Diagram title="Helix og buelengde" cite="[Forelesning27.pdf, Løsning 7; Høst2025_IMAA3012_LF.pdf, s. 1]"
            caption={String.raw`$\mathbf{r}(t)=(3\cos t,3\sin t,4t)$, $t\in[0,2\pi]$, med skyggen i $xy$-planet (sirkel med omkrets $6\pi$) stiplet. Lengden er $10\pi$. $z$ er tegnet i en tredjedels skala.`}>
            <Helix />
          </Diagram>
        </Columns>
        <Def term="Standardparametriseringer (formelark A.4)" cite="[Formelark_Matte3.pdf, s. 5, Tabell A.1]">
          {String.raw`Sirkel $(r\cos t,r\sin t)$, ellipse $(a\cos t,b\sin t)$, $t\in[0,2\pi]$ mot klokka. Linje fra $P_0$ til $P_1$: $(1-t)P_0+tP_1$. Graf $y=f(x)$: $(t,f(t))$.`}
        </Def>
      </Section>

      <Section kind="equation" title="Formler">
        <Gap>kursmaterialet oppgir ingen enheter for buelengde og linjeintegraler. Enhetskolonnen står derfor som «—».</Gap>
        <Eq id="linje" />
        <Eq id="bue" />
        <Laps />
        <Eq id="polar" />
      </Section>

      <Section kind="example" title="Eksempler">
        <Example
          title={String.raw`H2025 oppgave 1: lengden av $\mathbf{r}(t)=(a\sin t,\ bt,\ a\cos t)$, $t\in[0,2\pi]$`}
          cite="[Høst2025_IMAA3012_LF.pdf, s. 1]"
          steps={[
            { title: 'Deriver', body: String.raw`$\mathbf{r}'(t)=(a\cos t,\ b,\ -a\sin t)$.` },
            { title: 'Fart', body: String.raw`$\vb{\|\mathbf{r}'\|}=\sqrt{a^2\cos^2t+b^2+a^2\sin^2t}=\sqrt{a^2+b^2}$, som er konstant.` },
            { title: 'Integrer', body: String.raw`$L=\int_0^{2\pi}\sqrt{a^2+b^2}\,dt=2\pi\sqrt{a^2+b^2}$, alternativ (b).` },
          ]}
        />
        <FadedExample
          title={String.raw`Eks. 1.32: $\int_C(x^2+4y)\,ds$ langs linjen fra $(2,-1)$ til $(5,3)$, og langs den omvendte veien`}
          cite="[IMAX3012.pdf, s. 63; Forelsening8.pdf, lysbilde 15]"
          steps={[
            { body: String.raw`Parametriser $C_1$. Svar: $\mathbf{r}(t)=(1-t)(2,-1)+t(5,3)=(2+3t,\,-1+4t)$, $t\in[0,1]$.`, hidden: true },
            { body: String.raw`Finn $\|\mathbf{r}'\|$. Svar: $\|(3,4)\|=5$.`, hidden: true },
            { body: String.raw`Sett inn og forenkle integranden. Svar: $(2+3t)^2+4(-1+4t)=28t+9t^2$.`, hidden: true },
            { body: String.raw`Regn ut. Svar: $\int_0^1(28t+9t^2)\cdot5\,dt=5(14+3)=85$.`, hidden: true },
            { body: String.raw`Gjenta for $C_2$: $(5-3t,\,3-4t)$. Svar: $\int_0^1(37-46t+9t^2)\cdot5\,dt=85$. Samme verdi, fordi $ds>0$.`, hidden: true },
          ]}
        />
        <Trap title="Feil i kilden: Eks. 1.32" cite="[IMAX3012.pdf, s. 63; Forelsening8.pdf, lysbilde 15]">
          {String.raw`Notatene skriver integranden som $x^2+y$ i oppgaveteksten, men regner med $x^2+4y$. Forelesningen bruker $x^2+4y$ hele veien.`}
        </Trap>
      </Section>

      <Section kind="trap" title="Eksamensfeller">
        <Trap title="Halv parametrisering" cite="[26KontFebruar_IMAx3012_LF.pdf, s. 1]">
          {String.raw`$(4\cos t,\sin t)$ med $t\in(-\pi/2,\pi/2]$ oppfyller ellipselikningen, men dekker bare halve ellipsen.`}
        </Trap>
        <Trap title="Dobbelt gjennomløp" cite="[Forelesning28.pdf, Løsning 22]">
          {'Buelengde er uavhengig av parametriseringen **bare** når kurven gjennomløpes nøyaktig én gang.'}
        </Trap>
        <Trap title="Dobbel fart gir ikke halv lengde" cite="[Forelesning28.pdf, Løsning 22 (b)]">
          {'Dobbel fart over like lang tid gir dobbelt så lang vei.'}
        </Trap>
        <Trap title="Skyggen er ikke kurven" cite="[Forelesning27.pdf, Løsning 7]">
          {String.raw`For helixen $(3\cos t,3\sin t,4t)$ er $6\pi$ bare omkretsen av sirkelen i $xy$-planet. Riktig lengde er $10\pi$.`}
        </Trap>
        <Trap title="Fortegn" cite="[Forelesning28.pdf, Løsning 34c]">
          {String.raw`$\int_Cf\,ds$ skifter **ikke** fortegn ved omvendt retning, mens $\int_C\mathbf{F}\cdot d\mathbf{r}$ gjør det.`}
        </Trap>
        <Trap title={String.raw`Glemme $\|\mathbf{r}'\|$`} cite="[IMAX3012.pdf, s. 61]">
          {'Uten farten integrerer du over parameteren, ikke over kurven.'}
        </Trap>
        <Trap title="Feil i kilden: 3D-formelen for farten" cite="[IMAX3012.pdf, s. 62]">
          {String.raw`I notatenes 3D-formel står $\|\mathbf{r}'(t)\|=\sqrt{(x')^2+(y')^2+(z(t))^2}$. Det siste leddet skal være $(z'(t))^2$.`}
        </Trap>
        <Trap title="Feil i kilden: Eks. 1.31" cite="[IMAX3012.pdf, s. 63]">
          {String.raw`I Eks. 1.31 står $\sqrt{r^2(-\sin t)^2+(\cos t)^2}$. Faktoren $r^2$ mangler foran $\cos^2t$, men svaret $2\pi r$ er riktig.`}
        </Trap>
      </Section>
    </>
  )
}
