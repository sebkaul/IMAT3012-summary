import { useState } from 'react'
import {
  Section, MentalModel, Def, Eq, Example, FadedExample, Trap, Gap, Columns, Cite,
  Diagram, Svg, Arrow, Label, M, T, tone,
} from '../components'

// Variable colors (one role each, the whole page):
//   a = start point p / P        b = end point q / Q        c = direction vector d = r'(t)
//   d = partial derivatives (f_x, f_y)   e = tangent direction t   f = normal direction n

export const meta = {
  title: 'Kontinuitet, partiellderiverte, linjestykker, tangenter og nivåkurver',
  topic: 'repetisjon',
  examWeight: {
    level: 'medium',
    note: 'Partiellderivasjon er kjernen i PDE-flervalget på alle 4 sett (H2025 9, V2026-feb 9, V2026-mai 8, Prøve 12–13); parametrisering av linjestykke/graf i linjeintegraler (V2026-feb 6); kontinuitet og nivåkurver ikke spurt direkte',
  },
  // PageLayout renders examTasks as plain text, so math is written in Unicode here.
  examTasks: [
    'H2025 task 9: hvilken funksjon løser uₜ = 4uₓₓ? Partiellderiver hvert alternativ. Svar: e^(−36t) sin(3x). [Høst2025_IMAA3012_LF.pdf, s. 5]',
    'V2026-feb task 6: linjeintegral langs grafen y = x², x ∈ [−1, 1], parametrisert som r(x) = x i + x² j. [26KontFebruar_IMAx3012_LF.pdf, s. 5]',
    'V2026-feb task 9: finn f slik at u = e^(x² − 3y²) løser Poisson. Svar: 4(x² + 9y² − 1) e^(x² − 3y²). [26KontFebruar_IMAx3012_LF.pdf, s. 9]',
    'V2026-mai task 8: hvilken funksjon løser bølgeligningen uₜₜ − 4uₓₓ = t sin(x/2)? (a) og (b) er begge riktige ifølge LF. [26Kont_IMAx3012_LF.pdf, s. 5–6]',
    'Prøve 2025 task 12: Poisson-inhomogenitet for e^(x² − y²) og 1/√(x² − y²). [25Prove_IMAx3012_LF.pdf, s. 25–26]',
    'Kontinuitet og nivåkurver er ikke spurt direkte på noen av de fire settene.',
  ],
  buildsOn: ['01-vektorer-og-plan'],
  usedIn: ['14-linjeintegral-skalarfelt', '17-vektorfelt-og-gradient', '19-linjeintegral-vektorfelt', '26-pde-typer-og-klassifisering', '27-initial-og-randbetingelser'],
  sources: [
    '[IMAX3012.pdf, s. 5–12]',
    '[Formelark_Matte3.pdf, s. 5, Tabell A.1]',
    '[Forelesning1.pdf, lysbilde 12–16]',
    '[Forelesning11.pdf, «Gradienten står normalt på nivåkurvene», «Eksempel 2.3»]',
    '[Forelesning12.pdf, «Et gradientfelt står normalt på nivåkurvene»]',
    '[Forelesning28.pdf, Løsning 34]',
    '[Høst2025_IMAA3012_LF.pdf, s. 5]',
    '[26KontFebruar_IMAx3012_LF.pdf, s. 5, 9]',
    '[26Kont_IMAx3012_LF.pdf, s. 5–6]',
    '[25Prove_IMAx3012_LF.pdf, s. 25–26]',
  ],
  questions: [
    { id: 'p1', kind: 'pretest',
      q: String.raw`Er $f(x,y)=\dfrac{2xy}{x^2+y^2}$ (med $f(0,0)=0$) kontinuerlig i origo?`,
      a: String.raw`Nei. Langs $y=x$ er $f=1$, og langs $y=0$ er $f=0$, så grensen avhenger av retningen. [IMAX3012.pdf, s. 6, Eks. 0.1]` },
    { id: 'p2', kind: 'pretest',
      q: String.raw`Hvordan parametriserer du linjestykket fra $P$ til $Q$?`,
      a: String.raw`$\mathbf{r}(t)=\mathbf{p}+t(\mathbf{q}-\mathbf{p})$, $t\in[0,1]$. [IMAX3012.pdf, s. 7, Def. 0.6]` },
    { id: 'p3', kind: 'pretest',
      q: String.raw`Hvilken retning har vektoren $(f_x,f_y)$ i forhold til nivåkurvene til $f$?`,
      a: String.raw`Den står normalt (vinkelrett) på nivåkurvene. [IMAX3012.pdf, s. 11]` },
    { id: 't1',
      q: String.raw`Hvorfor er $f(x,y)=\dfrac{2xy}{x^2+y^2}$ ikke kontinuerlig i origo?`,
      a: String.raw`Langs $y=x$ er $f=1$, men langs $y=0$ er $f=0$. Grensen avhenger av retningen og eksisterer derfor ikke. [IMAX3012.pdf, s. 6]` },
    { id: 't2',
      q: String.raw`Nivåkurvene til $f=x^2+y^2$ er sirkler. Hva er radien til nivåkurven $f=c$?`,
      a: String.raw`$\sqrt c$. [IMAX3012.pdf, s. 11]` },
    { id: 't3',
      q: String.raw`Hvorfor står $\mathbf{F}=y\,\mathbf{i}+x\,\mathbf{j}$ normalt på kurvene $xy=c$?`,
      a: String.raw`$\mathbf{F}=\nabla(xy)$ er et gradientfelt, og gradienten står normalt på nivåkurvene. [Forelesning12.pdf, «Et gradientfelt står normalt på nivåkurvene»]` },
    { id: 't4',
      q: String.raw`Finn $f$ slik at $u=e^{x^2-y^2}$ løser $u_{xx}+u_{yy}=f$.`,
      a: String.raw`$u_{xx}=(2+4x^2)e^{x^2-y^2}$ og $u_{yy}=(-2+4y^2)e^{x^2-y^2}$, så $f=4(x^2+y^2)e^{x^2-y^2}$. [25Prove_IMAx3012_LF.pdf, s. 25]` },
    { id: 't5',
      q: 'Har en funksjon med partiellderiverte i et punkt alltid en derivert der?',
      a: 'Nei. En flervariabelfunksjon er ikke nødvendigvis deriverbar selv om den har partiellderiverte. [IMAX3012.pdf, s. 6]' },
  ],
  equations: [
    {
      id: 'kont', label: 'Kontinuitet (ε–δ)',
      tex: String.raw`\|\mathbf{x}-\mathbf{a}\|<\delta\ \Longrightarrow\ |f(\mathbf{x})-f(\mathbf{a})|<\epsilon`,
      vars: [
        { sym: String.raw`\mathbf{a}`, desc: 'punktet vi sjekker', unit: '—' },
        { sym: String.raw`\epsilon,\delta`, desc: 'vilkårlig små positive tall', unit: '—' },
      ],
      note: String.raw`Må gjelde for alle baner inn mot $\mathbf{a}$.`,
      cite: '[IMAX3012.pdf, s. 5]',
      check: { status: 'verified', note: 'IMAX3012 s. 5, Definisjon 0.5, identisk.' },
    },
    {
      id: 'linje', label: 'Parametrisering av et linjestykke',
      tex: String.raw`\mathbf{r}(t)=\va{\mathbf{p}}+t(\vb{\mathbf{q}}-\va{\mathbf{p}})=\va{\mathbf{p}}+t\,\vc{\mathbf{d}},\quad t\in[0,1],\qquad \mathbf{r}'(t)=\vc{\mathbf{d}}`,
      vars: [
        { sym: String.raw`\va{\mathbf{p}},\vb{\mathbf{q}}`, desc: 'stedvektorer til start- og sluttpunkt', unit: '—' },
        { sym: String.raw`\vc{\mathbf{d}}`, desc: String.raw`retningsvektor $=\mathbf{q}-\mathbf{p}$`, unit: '—' },
        { sym: 't', desc: 'parameter', unit: '—' },
      ],
      note: String.raw`$t\in\mathbb{R}$ gir hele linjen. Formen fungerer også for loddrette linjer og i flere dimensjoner. I formelarket står den som $x=(1-t)x_0+tx_1$ osv. [Formelark_Matte3.pdf, s. 5, Tabell A.1]`,
      cite: '[IMAX3012.pdf, s. 7, Def. 0.6]',
      check: { status: 'verified', note: String.raw`IMAX3012 s. 7, Definisjon 0.6 ($\mathbf{r}(t)=\mathbf{p}+t(\mathbf{q}-\mathbf{p})$), $d:=\mathbf{q}-\mathbf{p}$ og $\mathbf{r}'(t)=\mathbf{d}$ i teksten under.` },
    },
    {
      id: 'tangent', label: 'Tangentlinje og normallinje',
      tex: String.raw`y=f(x_0)+f'(x_0)(x-x_0),\qquad y=f(x_0)-\frac{1}{f'(x_0)}(x-x_0)`,
      vars: [
        { sym: String.raw`x_0`, desc: 'tangeringspunkt', unit: '—' },
        { sym: String.raw`f'(x_0)`, desc: 'stigningstall', unit: '—' },
      ],
      note: String.raw`Normallinjen krever $f'(x_0)\neq0$. Retningsvektorene er $\ve{\mathbf{t}}=(1,f'(x_0))^\top$ og $\vf{\mathbf{n}}=(-f'(x_0),1)^\top$, med $\ve{\mathbf{t}}\cdot\vf{\mathbf{n}}=0$.`,
      cite: '[IMAX3012.pdf, s. 9, Def. 0.7]',
      check: { status: 'verified', note: String.raw`IMAX3012 s. 9: Definisjon 0.7 (tangent), normallinjen og $\mathbf{t},\mathbf{n}$ i teksten under, identisk.` },
    },
    {
      id: 'kjede', label: 'Endring av f langs en kurve (forsmak på kjerneregelen)',
      tex: String.raw`\frac{d}{dt}f\big(x(t),y(t)\big)=\vd{f_x}\,x'(t)+\vd{f_y}\,y'(t)`,
      vars: [
        { sym: String.raw`(x(t),y(t))`, desc: 'parametrisert kurve', unit: '—' },
        { sym: String.raw`\vd{f_x},\vd{f_y}`, desc: 'partiellderiverte', unit: '—' },
      ],
      note: String.raw`Langs en nivåkurve er venstresiden 0, så $(\vd{f_x},\vd{f_y})\cdot(x',y')=0$.`,
      cite: '[IMAX3012.pdf, s. 11]',
      check: { status: 'verified', note: 'IMAX3012 s. 11, identisk.' },
    },
  ],
}

// ---- 2D coordinate frame with equal scaling ----------------------------------
function frame({ w, h, x: [x0, x1], y: [y0, y1], pad = 28 }) {
  const s = Math.min((w - 2 * pad) / (x1 - x0), (h - 2 * pad) / (y1 - y0))
  const ox = w / 2 - (s * (x0 + x1)) / 2
  const oy = h / 2 + (s * (y0 + y1)) / 2
  const P = ([x, y]) => [ox + s * x, oy - s * y]
  return { P, s, x0, x1, y0, y1 }
}
const pts = (F, list) => list.map((p) => F.P(p).join(',')).join(' ')
const line = (t, extra = {}) => ({ fill: 'none', stroke: tone(t), strokeWidth: 2, ...extra })
function Axes2({ F, xl = 'x', yl = 'y', ticks = [] }) {
  const [ax, ay] = F.P([F.x0, 0]), [bx] = F.P([F.x1, 0])
  const [cx, cy] = F.P([0, F.y0]), [, dy] = F.P([0, F.y1])
  return (
    <g>
      <Arrow x1={ax} y1={ay} x2={bx} y2={ay} t="muted" head={8} />
      <Arrow x1={cx} y1={cy} x2={cx} y2={dy} t="muted" head={8} />
      <Label x={bx - 4} y={ay + 20} t="muted" anchor="end" size={13}>{xl}</Label>
      <Label x={cx + 8} y={dy + 12} t="muted" anchor="start" size={13}>{yl}</Label>
      {ticks.map(([x, y, s], i) => {
        const [px, py] = F.P([x, y])
        return <Label key={i} x={px + (y === 0 ? 0 : -8)} y={py + (y === 0 ? 18 : 4)} t="muted" anchor={y === 0 ? 'middle' : 'end'} size={12}>{s}</Label>
      })}
    </g>
  )
}
function Vec({ F, from, vec, k = 1, t, label, lx = 6, ly = -6, dashed }) {
  const [x1, y1] = F.P(from)
  const [x2, y2] = F.P([from[0] + k * vec[0], from[1] + k * vec[1]])
  return (
    <g>
      <Arrow x1={x1} y1={y1} x2={x2} y2={y2} t={t} dashed={dashed} />
      {label && <Label x={x2 + lx} y={y2 + ly} t={t} anchor="start">{label}</Label>}
    </g>
  )
}
const Dot = ({ F, p, t = 'ink', r = 4.5 }) => { const [x, y] = F.P(p); return <circle cx={x} cy={y} r={r} style={{ fill: tone(t) }} /> }

// ---- 3D sketch helper: orthographic view, z up ---------------------------------
function view({ az = 35, el = 22, s = 60, cx = 0, cy = 0 }) {
  const a = (az * Math.PI) / 180, e = (el * Math.PI) / 180
  return ([x, y, z]) => [
    cx + s * (-x * Math.sin(a) + y * Math.cos(a)),
    cy - s * (-x * Math.cos(a) * Math.sin(e) - y * Math.sin(a) * Math.sin(e) + z * Math.cos(e)),
  ]
}
function fitView({ az, el, pts: list, w, h, pad = 30 }) {
  const q = list.map(view({ az, el, s: 1 }))
  const xs = q.map((p) => p[0]), ys = q.map((p) => p[1])
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]
  const s = Math.min((w - 2 * pad) / (x1 - x0 || 1), (h - 2 * pad) / (y1 - y0 || 1))
  return view({ az, el, s, cx: w / 2 - (s * (x0 + x1)) / 2, cy: h / 2 - (s * (y0 + y1)) / 2 })
}
const poly3 = (P, list) => list.map((p) => P(p).join(',')).join(' ')

// ---- Visual 1: continuity along two paths -------------------------------------
function ContinuitySketch() {
  const F = frame({ w: 400, h: 330, x: [-2, 2.2], y: [-1.6, 2] })
  const diag = [[-1.5, -1.5], [1.9, 1.9]]
  return (
    <Svg w={400} h={330} label="To baner inn mot origo: langs y = x er f = 1, langs y = 0 er f = 0">
      <Axes2 F={F} />
      <polyline points={pts(F, diag)} style={line('topic', { strokeWidth: 3 })} />
      <polyline points={pts(F, [[-1.9, 0], [2.0, 0]])} style={line('ink', { strokeWidth: 3 })} />
      <Vec F={F} from={[1.6, 1.6]} vec={[-1.2, -1.2]} t="topic" />
      <Vec F={F} from={[-1.4, -1.4]} vec={[1.0, 1.0]} t="topic" />
      <Vec F={F} from={[1.8, 0]} vec={[-1.3, 0]} t="ink" />
      <Vec F={F} from={[-1.8, 0]} vec={[1.3, 0]} t="ink" />
      <Dot F={F} p={[0, 0]} r={6} t="trap" />
      <Label x={F.P([1.7, 1.7])[0] - 8} y={F.P([1.7, 1.7])[1] + 4} t="topic" anchor="end">y = x:  f = 1</Label>
      <Label x={F.P([1.3, 0])[0]} y={F.P([1.3, 0])[1] - 12} anchor="middle">y = 0:  f = 0</Label>
      <Label x={F.P([0, 0])[0] + 10} y={F.P([0, 0])[1] + 24} t="trap" anchor="start" size={13}>(0, 0)</Label>
    </Svg>
  )
}

// ---- Visual 2: parametrized line segment with t slider -------------------------
function SegmentSketch() {
  const [t, setT] = useState(0.5)
  const F = frame({ w: 420, h: 340, x: [-0.3, 5.6], y: [-0.3, 4.6], pad: 22 })
  const p = [1, 1], d = [4, 3]
  const r = [p[0] + t * d[0], p[1] + t * d[1]]
  return (
    <Diagram title={String.raw`Linjestykket $\mathbf{r}(t)=(1+4t,\ 1+3t)$ fra $P$ til $Q$`}
      caption={String.raw`Fra $\va{P}=(1,1)$ ($t=0$) til $\vb{Q}=(5,4)$ ($t=1$). $\vc{\mathbf{d}}=(4,3)$ tegnet fra $P$. Grå prikk: midtpunktet $(3,\,2.5)$ for $t=\tfrac12$. Slideren flytter punktet $\mathbf{r}(t)$, $t\in[0,1]$.`}
      cite="[IMAX3012.pdf, s. 8, Figur 1]">
      <div style={{ width: '100%' }}>
        <div className="plot-controls">
          <label>
            <span className="plot-param"><M>t</M> = <strong>{t.toFixed(2)}</strong> → <M>{String.raw`\mathbf{r}(t)=(${r[0].toFixed(2)},\ ${r[1].toFixed(2)})`}</M></span>
            <input type="range" min={0} max={1} step={0.01} value={t} onChange={(e) => setT(Number(e.target.value))} />
          </label>
        </div>
        <Svg w={420} h={340} label="Linjestykke fra P=(1,1) til Q=(5,4) med retningsvektor d=(4,3)">
          <Axes2 F={F} ticks={[[1, 0, '1'], [2, 0, '2'], [3, 0, '3'], [4, 0, '4'], [5, 0, '5'], [0, 1, '1'], [0, 2, '2'], [0, 3, '3'], [0, 4, '4']]} />
          <polyline points={pts(F, [p, [5, 4]])} style={line('topic', { strokeWidth: 5, opacity: 0.35 })} />
          <Vec F={F} from={p} vec={d} t="var-c" label="d = (4, 3)" lx={-120} ly={-14} />
          <Dot F={F} p={[3, 2.5]} t="muted" r={5} />
          <Dot F={F} p={p} t="var-a" r={6} />
          <Dot F={F} p={[5, 4]} t="var-b" r={6} />
          <Dot F={F} p={r} t="ink" r={5} />
          <Label x={F.P(p)[0] + 8} y={F.P(p)[1] + 20} t="var-a" anchor="start">P, t = 0</Label>
          <Label x={F.P([5, 4])[0] - 6} y={F.P([5, 4])[1] + 22} t="var-b" anchor="end">Q, t = 1</Label>
          <Label x={F.P([3, 2.5])[0] + 10} y={F.P([3, 2.5])[1] + 18} t="muted" anchor="start" size={12}>t = ½</Label>
        </Svg>
      </div>
    </Diagram>
  )
}

// ---- Visual 3: tangent and normal to f(x)=x³−x at (1,0) -------------------------
function TangentSketch() {
  const F = frame({ w: 400, h: 430, x: [-2.2, 2.4], y: [-2.6, 2.6], pad: 18 })
  const f = (x) => x ** 3 - x
  const curve = []
  for (let i = 0; i <= 200; i++) { const x = -2 + (4 * i) / 200; const y = f(x); if (Math.abs(y) <= 2.5) curve.push([x, y]) }
  const clipY = (g, xa, xb) => { const out = []; for (let i = 0; i <= 50; i++) { const x = xa + ((xb - xa) * i) / 50; const y = g(x); if (Math.abs(y) <= 2.5) out.push([x, y]) } return out }
  const tan = clipY((x) => 2 * x - 2, -2, 2.3)
  const nor = clipY((x) => -0.5 * x + 0.5, -2.1, 2.3)
  const e = 0.18, u = [1 / Math.sqrt(5), 2 / Math.sqrt(5)], v = [-2 / Math.sqrt(5), 1 / Math.sqrt(5)]
  const sq = [[1 + e * u[0], e * u[1]], [1 + e * u[0] + e * v[0], e * u[1] + e * v[1]], [1 + e * v[0], e * v[1]]]
  return (
    <Svg w={400} h={430} label="Grafen til x³ − x med tangent og normal i (1, 0)">
      <Axes2 F={F} ticks={[[-2, 0, '−2'], [-1, 0, '−1'], [2, 0, '2'], [0, 1, '1'], [0, 2, '2'], [0, -1, '−1'], [0, -2, '−2']]} />
      <polyline points={pts(F, curve)} style={line('topic', { strokeWidth: 2.5 })} />
      <polyline points={pts(F, tan)} style={line('var-e')} />
      <polyline points={pts(F, nor)} style={line('var-f', { strokeDasharray: '6 5' })} />
      <polyline points={pts(F, sq)} style={line('ink', { strokeWidth: 1.5 })} />
      <Vec F={F} from={[1, 0]} vec={[1, 2]} k={0.55} t="var-e" label="t = (1, 2)" lx={-92} ly={-2} />
      <Vec F={F} from={[1, 0]} vec={[-2, 1]} k={0.55} t="var-f" label="n = (−2, 1)" lx={-118} ly={-6} />
      <Dot F={F} p={[1, 0]} />
      <Label x={F.P([1, 0])[0] + 8} y={F.P([1, 0])[1] + 20} anchor="start" size={13}>(1, 0)</Label>
      <Label x={F.P([-1.6, 2.2])[0]} y={F.P([-1.6, 2.2])[1]} t="topic" anchor="start" size={13}>f(x) = x³ − x</Label>
    </Svg>
  )
}

// ---- Visual 4 + interactive: surface and level curves of x² + y² -----------------
const F3 = fitView({ az: 30, el: 26, w: 360, h: 340, pad: 20, pts: [[-2.1, -2.1, 0], [2.1, 2.1, 0], [2.1, -2.1, 0], [-2.1, 2.1, 0], [-2, -2, 4], [2, 2, 4], [2, -2, 4], [-2, 2, 4]] })
function LevelCurves() {
  const [c, setC] = useState(2)
  const R = Math.sqrt(c)
  const ring = (rad, z) => Array.from({ length: 61 }, (_, i) => { const a = (2 * Math.PI * i) / 60; return [rad * Math.cos(a), rad * Math.sin(a), z] })
  const meridians = Array.from({ length: 12 }, (_, k) => {
    const a = (2 * Math.PI * k) / 12
    return Array.from({ length: 16 }, (_, i) => { const rr = (2 * i) / 15; return [rr * Math.cos(a), rr * Math.sin(a), rr * rr] })
  })
  const F = frame({ w: 360, h: 340, x: [-2.3, 2.3], y: [-2.3, 2.3], pad: 16 })
  const circ = (rad) => Array.from({ length: 81 }, (_, i) => { const a = (2 * Math.PI * i) / 80; return [rad * Math.cos(a), rad * Math.sin(a)] })
  const p = [R / Math.SQRT2, R / Math.SQRT2]
  const g = [2 * p[0], 2 * p[1]]
  const tdir = [-Math.SQRT1_2, Math.SQRT1_2]
  return (
    <Diagram title={String.raw`Flaten $z=x^2+y^2$ og nivåkurven $x^2+y^2=c$`}
      caption={String.raw`Venstre: paraboloiden, skåret av planet $z=c$. Høyre: nivåkurvene $c=1,2,4$ (grå) og valgt $c$ (farget, radius $\sqrt c$). I punktet $(\sqrt{c/2},\sqrt{c/2})$: $(\vd{f_x},\vd{f_y})=(2x,2y)$ peker radielt utover, og tangenten (stiplet) står vinkelrett på den. Slider $c\in[1,4]$ (figur 4 viser $c=1,2,4$). Ved $c=2$ er punktet $P=(1,1)$ og pilen $(2,2)$.`}
      cite="[IMAX3012.pdf, s. 11–12, Eks. 0.4, Figur 3–5]">
      <div style={{ width: '100%' }}>
        <div className="plot-controls">
          <label>
            <span className="plot-param"><M>c</M> = <strong>{c.toFixed(2)}</strong> → punkt <M>{String.raw`(${p[0].toFixed(2)},\ ${p[1].toFixed(2)})`}</M>, <M>{String.raw`(\vd{f_x},\vd{f_y})=(${g[0].toFixed(2)},\ ${g[1].toFixed(2)})`}</M></span>
            <input type="range" min={1} max={4} step={0.01} value={c} onChange={(e) => setC(Number(e.target.value))} />
          </label>
        </div>
        <Columns>
          <Svg w={360} h={340} label="Paraboloiden z = x² + y² skåret med planet z = c">
            {[0.5, 1, 1.5, 2].map((rr) => <polyline key={rr} points={poly3(F3, ring(rr, rr * rr))} style={line('muted', { strokeWidth: 1, opacity: 0.6 })} />)}
            {meridians.map((m, i) => <polyline key={i} points={poly3(F3, m)} style={line('muted', { strokeWidth: 1, opacity: 0.6 })} />)}
            <polygon points={poly3(F3, [[-2, -2, c], [2, -2, c], [2, 2, c], [-2, 2, c]])}
              style={{ fill: `color-mix(in srgb, ${tone('topic')} 10%, transparent)`, stroke: tone('topic'), strokeWidth: 1, strokeDasharray: '4 4' }} />
            <polyline points={poly3(F3, ring(R, c))} style={line('topic', { strokeWidth: 3 })} />
            <polyline points={poly3(F3, ring(R, 0))} style={line('topic', { strokeWidth: 2, strokeDasharray: '5 4' })} />
            <Label x={F3([2, -2, c])[0] + 6} y={F3([2, -2, c])[1] + 4} t="topic" anchor="start" size={13}>z = c</Label>
            <Label x={F3([0, 2.1, 0])[0]} y={F3([0, 2.1, 0])[1] + 28} t="muted" size={12}>projeksjon ned i xy-planet</Label>
          </Svg>
          <Svg w={360} h={340} label="Nivåkurver x² + y² = c med gradient og tangent i et punkt">
            <Axes2 F={F} />
            {[1, 2, 4].map((cc) => <polyline key={cc} points={pts(F, circ(Math.sqrt(cc)))} style={line('muted', { strokeWidth: 1.2 })} />)}
            <polyline points={pts(F, circ(R))} style={line('topic', { strokeWidth: 3 })} />
            <polyline points={pts(F, [[p[0] - 0.9 * tdir[0], p[1] - 0.9 * tdir[1]], [p[0] + 0.9 * tdir[0], p[1] + 0.9 * tdir[1]]])} style={line('var-e', { strokeDasharray: '6 5' })} />
            <Vec F={F} from={p} vec={g} k={0.35} t="var-d" label={<>(f<tspan baselineShift="sub" fontSize="11">x</tspan>, f<tspan baselineShift="sub" fontSize="11">y</tspan>)</>} lx={-4} ly={-8} />
            <Dot F={F} p={p} />
            <Label x={F.P(p)[0] - 10} y={F.P(p)[1] + 4} anchor="end" size={13}>{c.toFixed(1) === '2.0' ? 'P = (1, 1)' : ''}</Label>
          </Svg>
        </Columns>
      </div>
    </Diagram>
  )
}

// ---- Visual 5: gradient fields cross level curves at right angles ----------------
function FieldPanel({ kind }) {
  const F = frame({ w: 300, h: 300, x: [-2.2, 2.2], y: [-2.2, 2.2], pad: 14 })
  const curves = []
  if (kind === 'hyp') {
    for (const c of [-2, -1, -0.4, 0.4, 1, 2]) {
      for (const sgn of [1, -1]) {
        const seg = []
        for (let i = 0; i <= 60; i++) { const x = sgn * (0.12 + (2.1 * i) / 60); const y = c / x; if (Math.abs(y) <= 2.2) seg.push([x, y]) }
        curves.push(seg)
      }
    }
  } else {
    for (const c of [0.5, 1.5, 3]) curves.push(Array.from({ length: 81 }, (_, i) => { const a = (2 * Math.PI * i) / 80; return [Math.sqrt(c) * Math.cos(a), Math.sqrt(c / 2) * Math.sin(a)] }))
  }
  const field = kind === 'hyp' ? ([x, y]) => [y, x] : ([x, y]) => [2 * x, 4 * y]
  const arrows = []
  for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) {
    const q = [i * 0.5, j * 0.5]
    const v = field(q)
    const n = Math.hypot(v[0], v[1])
    if (n < 1e-9) continue
    arrows.push({ q, v: [(0.32 * v[0]) / n, (0.32 * v[1]) / n] })
  }
  return (
    <Svg w={300} h={300} label={kind === 'hyp' ? 'Feltet F = y i + x j over hyperblene xy = c' : 'Gradienten (2x, 4y) over ellipsene x² + 2y² = c'}>
      {curves.map((cv, i) => <polyline key={i} points={pts(F, cv)} style={line('muted', { strokeWidth: 1.3 })} />)}
      {arrows.map(({ q, v }, i) => {
        const [x1, y1] = F.P([q[0] - v[0] / 2, q[1] - v[1] / 2]), [x2, y2] = F.P([q[0] + v[0] / 2, q[1] + v[1] / 2])
        return <Arrow key={i} x1={x1} y1={y1} x2={x2} y2={y2} t="var-d" head={6} />
      })}
    </Svg>
  )
}

const C = ({ c }) => <Cite>{c}</Cite>

export default function Page() {
  return (
    <>
      <Section kind="intuition" title="Alle veier inn, og vektoren som står på konturene">
        <MentalModel>
          <p>I flere variabler kan du nærme deg et punkt fra uendelig mange retninger og baner, og kontinuitet krever at grensen er den samme langs alle. Én avvikende retning er derfor nok til å motbevise kontinuitet, men mange like retninger beviser den ikke. <C c="[IMAX3012.pdf, s. 5–6; Forelesning1.pdf, lysbilde 13, 15]" /></p>
          <p>En partiellderivert er vanlig derivasjon der de andre variablene holdes som konstanter. <C c="[IMAX3012.pdf, s. 6]" /></p>
          <p><T text={String.raw`Et linjestykke parametriseres ved å la $t$ «gli» fra 0 til 1, og retningsvektoren $\vc{\mathbf{d}}=\vb{\mathbf{q}}-\va{\mathbf{p}}$ er da selve fartsvektoren $\mathbf{r}'(t)$.`} /> <C c="[IMAX3012.pdf, s. 7]" /></p>
          <p><T text={String.raw`Langs en nivåkurve endres ikke $f$, så $(\vd{f_x},\vd{f_y})\cdot(x'(t),y'(t))=0$. Altså står vektoren av partiellderiverte vinkelrett på tangenten, og den peker dit $f$ vokser mest. Denne vektoren er gradienten.`} /> <C c="[IMAX3012.pdf, s. 11; Forelesning11.pdf, «Gradienten står normalt på nivåkurvene»]" /></p>
        </MentalModel>
      </Section>

      <Section kind="definition" title="Begreper">
        <Columns>
          <Diagram title="Kontinuitet langs to baner" cite="[IMAX3012.pdf, s. 6, Eks. 0.1; Forelesning1.pdf, lysbilde 14]"
            caption={String.raw`$f(x,y)=\dfrac{2xy}{x^2+y^2}$. Langs $y=x$ (farget) er $f=1$, langs $y=0$ (svart) er $f=0$. **Grensen eksisterer ikke ⇒ ikke kontinuerlig.**`}>
            <ContinuitySketch />
          </Diagram>
          <div>
            <Def term={String.raw`Kontinuitet i $\mathbf{a}$`} cite="[IMAX3012.pdf, s. 5, Def. 0.5; Forelesning1.pdf, lysbilde 12]">
              {String.raw`$\lim_{\mathbf{x}\to\mathbf{a}}f(\mathbf{x})=f(\mathbf{a})$. Presist: for alle $\epsilon>0$ finnes $\delta>0$ slik at $\|\mathbf{x}-\mathbf{a}\|<\delta\Rightarrow|f(\mathbf{x})-f(\mathbf{a})|<\epsilon$.`}
            </Def>
            <Def term="Falsifisere vs. bevise kontinuitet" cite="[IMAX3012.pdf, s. 6; Forelesning1.pdf, lysbilde 15]">
              {'Ulike grenser langs to retninger viser at $f$ **ikke** er kontinuerlig. Like grenser langs mange retninger er **ikke** nok til å vise kontinuitet.'}
            </Def>
          </div>
        </Columns>

        <Columns>
          <Def term="Partiellderiverte" cite="[IMAX3012.pdf, s. 6; Forelesning1.pdf, lysbilde 16]">
            {String.raw`$\dfrac{\partial f}{\partial x},\dfrac{\partial f}{\partial y},\dots$, også skrevet $\vd{f_x}:=\dfrac{\partial f}{\partial x}$, $\vd{f_y}:=\dfrac{\partial f}{\partial y}$.`}
          </Def>
          <Def term="Deriverbarhet" cite="[IMAX3012.pdf, s. 6; Forelesning1.pdf, lysbilde 16]">
            {'En flervariabelfunksjon er ikke nødvendigvis deriverbar selv om den har partiellderiverte.'}
          </Def>
        </Columns>

        <Columns>
          <SegmentSketch />
          <div>
            <Def term="Parametrisering" cite="[IMAX3012.pdf, s. 7]">
              {'Å beskrive punktene i en mengde som verdiene til en funksjon av én (eller flere) parametre.'}
            </Def>
            <Def term="Retningsvektor / fartsvektor" cite="[IMAX3012.pdf, s. 7]">
              {String.raw`$\vc{\mathbf{d}}=\vb{\mathbf{q}}-\va{\mathbf{p}}=\mathbf{r}'(t)$.`}
            </Def>
          </div>
        </Columns>

        <Columns>
          <Diagram title="Tangent og normal" cite="[IMAX3012.pdf, s. 9–10, Figur 2]"
            caption={String.raw`$f(x)=x^3-x$ på $[-2,2]$, tangenten $y=2x-2$ og normalen $y=-\tfrac12x+\tfrac12$ (stiplet) gjennom $(1,0)$, med rett vinkel. Pilene: $\ve{\mathbf{t}}=(1,2)$ og $\vf{\mathbf{n}}=(-2,1)$.`}>
            <TangentSketch />
          </Diagram>
          <div>
            <Def term="Tangentlinje" cite="[IMAX3012.pdf, s. 9, Def. 0.7]">
              {String.raw`Linjen gjennom $(x_0,f(x_0))$ med stigningstall $f'(x_0)$ og retningsvektor $\ve{\mathbf{t}}=(1,f'(x_0))^\top$.`}
            </Def>
            <Def term="Normallinje" cite="[IMAX3012.pdf, s. 9]">
              {String.raw`Står vinkelrett på tangenten, med retningsvektor $\vf{\mathbf{n}}=(-f'(x_0),1)^\top$ og stigningstall $-1/f'(x_0)$.`}
            </Def>
          </div>
        </Columns>

        <Columns>
          <Def term="Nivåkurve (konturlinje)" cite="[IMAX3012.pdf, s. 10–11, Def. 0.8]">
            {String.raw`$\{(x,y): f(x,y)=c\}$. Den fås ved å skjære grafen med planet $z=c$ og projisere ned i $xy$-planet, analogt med høydekoter på et kart.`}
          </Def>
          <Def term="Gradient (forhåndsvisning)" cite="[IMAX3012.pdf, s. 11; Forelesning11.pdf, «Eksempel 2.3»]">
            {String.raw`Vektoren $(\vd{f_x},\vd{f_y})$. Den står ortogonalt på nivåkurvene og peker i retningen der $f$ endrer seg mest.`}
          </Def>
        </Columns>
        <LevelCurves />

        <Diagram title="Gradientfelt står vinkelrett på nivåkurvene"
          caption={String.raw`Venstre: $\mathbf{F}=y\,\mathbf{i}+x\,\mathbf{j}=\nabla(xy)$ over hyperblene $xy=c$. Høyre: $\nabla f=(2x,4y)$ over ellipsene $x^2+2y^2=c$. Pilene (normalisert lengde) krysser konturene (grå) i rett vinkel.`}
          cite="[Forelesning12.pdf, «Et gradientfelt står normalt på nivåkurvene»; Forelesning11.pdf, «Gradienten står normalt på nivåkurvene»]">
          <div style={{ width: '100%' }}>
            <Columns>
              <FieldPanel kind="hyp" />
              <FieldPanel kind="ell" />
            </Columns>
          </div>
        </Diagram>
      </Section>

      <Section kind="equation" title="Formler">
        <Gap>kursmaterialet oppgir ingen enheter for dette temaet. Enhetskolonnen står derfor som «—».</Gap>
        <Eq id="kont" />
        <Eq id="linje" />
        <Eq id="tangent" />
        <Eq id="kjede" />
      </Section>

      <Section kind="example" title="Eksempler">
        <Example
          title={String.raw`Eks. 0.3: tangent og normal til $f(x)=x^3-x$ i $x_0=1$`}
          cite="[IMAX3012.pdf, s. 9–10]"
          steps={[
            { title: 'Punktet', body: String.raw`$f(1)=1-1=0$, så tangeringspunktet er $(1,0)$.` },
            { title: 'Deriver', body: String.raw`$f'(x)=3x^2-1$, så $f'(1)=2$.` },
            { title: 'Tangentlinjen', body: String.raw`$y=0+2(x-1)=2x-2$, med retningsvektor $\ve{\mathbf{t}}=(1,2)^\top$.` },
            { title: 'Normal via skalarprodukt', body: String.raw`Krev $\ve{\mathbf{t}}\cdot\vf{\mathbf{n}}=a+2b=0$. Med $b=1$ blir $a=-2$, så $\vf{\mathbf{n}}=(-2,1)^\top$ og stigningstallet er $-\tfrac12$. Normallinjen er $y=-\tfrac12x+\tfrac12$.` },
            { title: 'Kontroll', body: String.raw`$\ve{\mathbf{t}}\cdot\vf{\mathbf{n}}=-2+2=0$. ✓` },
          ]}
        />
        <FadedExample
          title={String.raw`Eks. 0.2: parametrisering av linjestykket fra $P=(1,1)$ til $Q=(5,4)$`}
          cite="[IMAX3012.pdf, s. 8]"
          steps={[
            { body: String.raw`Finn retningsvektoren. Svar: $\vc{\mathbf{d}}=\vb{\mathbf{q}}-\va{\mathbf{p}}=(5,4)-(1,1)=(4,3)$.`, hidden: true },
            { body: String.raw`Sett opp parametriseringen. Svar: $\mathbf{r}(t)=(1,1)+t(4,3)=(1+4t,\,1+3t)$, $t\in[0,1]$.`, hidden: true },
            { body: String.raw`Kontroller endepunktene: $\mathbf{r}(0)=(1,1)=\va{P}$ og $\mathbf{r}(1)=(5,4)=\vb{Q}$. ✓` },
            { body: String.raw`Finn punktet for $t=\tfrac12$. Svar: $(1+2,\,1+1.5)=(3,\,2.5)$, som er midtpunktet, altså gjennomsnittet av $P$ og $Q$.`, hidden: true },
          ]}
        />
      </Section>

      <Section kind="trap" title="Eksamensfeller">
        <Trap title="Kontinuitet «bevist» med noen få retninger" cite="[IMAX3012.pdf, s. 6; Forelesning1.pdf, lysbilde 15]">
          {String.raw`Samme grense langs $x$-aksen, $y$-aksen og $y=x$ beviser ingenting. Det må gjelde for alle baner.`}
        </Trap>
        <Trap title="Feil faktor fra kjerneregelen i Poisson-oppgaver" cite="[26KontFebruar_IMAx3012_LF.pdf, s. 9]">
          <p><T text={String.raw`For $u=e^{x^2-3y^2}$ er $u_y=-6y\,e^{x^2-3y^2}$. Faktoren fra eksponenten må med i **hver** derivasjon, og produktregelen gir $u_{yy}=(-6+36y^2)e^{x^2-3y^2}$.`} /></p>
          <p><strong>Feil i kilden:</strong> <T text={String.raw`i LF-en for V2026-feb oppgave 9 står $u_x=2xe^{x^2-y^2}$. Riktig er $2xe^{x^2-3y^2}$, mens sluttsvaret er riktig.`} /> <C c="[26KontFebruar_IMAx3012_LF.pdf, s. 9]" /></p>
        </Trap>
        <Trap title="Parameterintervallet" cite="[IMAX3012.pdf, s. 7]">
          {String.raw`$t\in[0,1]$ gir linjestykket, mens $t\in\mathbb{R}$ gir hele linjen. Feil intervall gir feil linjeintegral.`}
        </Trap>
        <Trap title="Retningen på linjestykket" cite="[Forelesning28.pdf, Løsning 34]">
          {String.raw`«Fra $(5,3)$ til $(2,-1)$» krever $\va{\mathbf{p}}=(5,3)$. For linjeintegraler av vektorfelt skifter svaret fortegn hvis du snur.`}
        </Trap>
        <Trap title="Normalens stigningstall" cite="[IMAX3012.pdf, s. 9]">
          {String.raw`Det er $-1/f'(x_0)$, ikke $-f'(x_0)$.`}
        </Trap>
      </Section>
    </>
  )
}
