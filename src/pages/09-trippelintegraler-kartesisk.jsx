import { useState } from 'react'
import {
  Section, MentalModel, Def, Eq, Example, FadedExample, Trap, Gap, Columns, Cite,
  Diagram, Svg, Arrow, Label, M, T, tone,
} from '../components'

// Variable colors (one role each, the whole page):
//   a = x (outer variable / slice position)   c = u₁, u₂ (floor and ceiling surfaces)
//   d = g₁, g₂ (boundary curves of the shadow D)   e = a, b (constant outer limits)

export const meta = {
  title: 'Trippelintegraler i kartesiske koordinater – bokser og x/y/z-enkle områder',
  topic: 'multiple-integraler',
  examWeight: {
    level: 'high',
    note: 'Direkte iterert trippelintegral i H2025 5; volum over boks via Gauss i Prøve 2025 10; lese av kartesisk område før konvertering i V2026-mai 11b–c; F27 oppg. 1, 12 og F28 oppg. 21, 31',
  },
  // PageLayout renders examTasks as plain text, so math is written in Unicode here.
  examTasks: [
    'H2025 task 5: ∫₀² ∫₀ˣ ∫₀^{x+y} 8e^{x+y+z} dz dy dx = e⁸ − 6e⁴ + 8e² − 3, alternativ (f). [Høst2025_IMAA3012_LF.pdf, s. 3]',
    'Prøve 2025 task 10: med Gauss blir fluksen ut av boksen [0,5]×[0,5]×[0,3] et trippelintegral av ∇·F = 3 over boksen, altså 3·5·5·3 = 225. [25Prove_IMAx3012_LF.pdf, s. 21]',
    'V2026-mai task 11b–c: les av området fra kartesiske grenser (kvartkule og tetraeder x + y + z ≤ 1) før bytte til kulekoordinater (se side 11). [26Kont_IMAx3012_LF.pdf, s. 7–9]',
  ],
  buildsOn: ['04-dobbeltintegral-rektangel', '05-generelle-omrader'],
  usedIn: ['10-sylinderkoordinater', '11-kulekoordinater', '12-tyngdepunkt-og-treghetsmoment', '13-numerisk-integrasjon', '24-divergenssetningen'],
  sources: [
    '[IMAX3012.pdf, s. 42–45]',
    '[Forelesning5.pdf, lysbilde 3–14]',
    '[Forelesning27.pdf, Oppgave/Løsning 1, 12]',
    '[Forelesning28.pdf, Oppgave/Løsning 21, 31]',
    '[Høst2025_IMAA3012_LF.pdf, s. 3]',
    '[26Kont_IMAx3012_LF.pdf, s. 7–9]',
    '[25Prove_IMAx3012_LF.pdf, s. 21]',
  ],
  questions: [
    { id: 'p1', kind: 'pretest',
      q: String.raw`Hva er volumet av et område $E\subseteq\mathbb{R}^3$ som trippelintegral?`,
      a: String.raw`$V=\iiint_E1\,dV$. [IMAX3012.pdf, s. 45; Forelesning5.pdf, lysbilde 13]` },
    { id: 'p2', kind: 'pretest',
      q: 'Hva betyr det at et område er z-enkelt?',
      a: String.raw`$(x,y)$ ligger i et område $D$ i $xy$-planet, og $z$ går fra en bunnflate $u_1(x,y)$ til en toppflate $u_2(x,y)$. [IMAX3012.pdf, s. 43, Def. 1.7]` },
    { id: 'p3', kind: 'pretest',
      q: String.raw`Gir $\int_0^1\int_0^x\int_0^yf\,dx\,dy\,dz$ mening?`,
      a: String.raw`Nei. Etter det innerste $x$-integralet er $x$ borte, men den midterste grensen refererer fortsatt til $x$. [Forelesning28.pdf, Løsning 21d]` },
    { id: 't1',
      q: String.raw`Regn ut $\int_0^1\int_0^x\int_0^{x+y}2z\,dz\,dy\,dx$.`,
      a: String.raw`Innerst $(x+y)^2$, så $\tfrac73x^3$, ytterst $\tfrac7{12}$. [Forelesning27.pdf, Løsning 1]` },
    { id: 't2',
      q: String.raw`Hva er volumet av $E:\ 0\le z\le y\le x\le1$, uten å integrere?`,
      a: String.raw`$\tfrac16$. Enhetskuben deles i $3!=6$ like store områder etter rekkefølgen av koordinatene. [Forelesning28.pdf, Løsning 21b]` },
    { id: 't3',
      q: String.raw`Skriv $I=\int_0^1\int_0^x\int_0^yf\,dz\,dy\,dx$ med rekkefølgen $dx\,dy\,dz$.`,
      a: String.raw`$\int_0^1\int_z^1\int_y^1f\,dx\,dy\,dz$. [Forelesning28.pdf, Løsning 21c]` },
    { id: 't4',
      q: String.raw`Regn ut $\iiint_B8xyz\,dV$ for $B=[2,3]\times[1,2]\times[0,1]$.`,
      a: String.raw`$15$. [IMAX3012.pdf, s. 42–43, Eks. 1.18]` },
    { id: 't5',
      q: String.raw`Hvilket av $\iiint_Bx^2$, $\iiint_B(1+z)$, $\iiint_B|xy|$ og $\iiint_Bxy^2$ er 0 når $B$ er enhetskulen?`,
      a: String.raw`$\iiint_Bxy^2\,dV$, som er odde i $x$. [Forelesning28.pdf, Løsning 31]` },
  ],
  equations: [
    {
      id: 'boks', label: 'Trippelintegral over boks',
      tex: String.raw`\iiint_B f\,dV=\int_r^s\int_c^d\int_a^b f(x,y,z)\,dx\,dy\,dz`,
      vars: [{ sym: String.raw`B=[a,b]\times[c,d]\times[r,s]`, desc: 'boks', unit: '—' }],
      note: 'Rekkefølgen kan velges fritt.',
      cite: '[IMAX3012.pdf, s. 42]',
      check: { status: 'verified', note: 'IMAX3012 s. 42, Definisjon 1.6, identisk.' },
    },
    {
      id: 'zenkel', label: 'z-enkelt område med y-enkel skygge',
      tex: String.raw`\iiint_E f\,dV=\int_{\ve{a}}^{\ve{b}}\int_{\vd{g_1(x)}}^{\vd{g_2(x)}}\int_{\vc{u_1(x,y)}}^{\vc{u_2(x,y)}}f(x,y,z)\,dz\,dy\,d\va{x}`,
      vars: [
        { sym: String.raw`\vc{u_1},\vc{u_2}`, desc: 'bunn- og toppflate', unit: '—' },
        { sym: String.raw`\vd{g_1},\vd{g_2}`, desc: String.raw`randkurver for skyggen $D$`, unit: '—' },
        { sym: String.raw`\ve{a},\ve{b}`, desc: String.raw`konstante $x$-grenser`, unit: '—' },
      ],
      cite: '[IMAX3012.pdf, s. 45]',
      check: { status: 'verified', note: 'IMAX3012 s. 45, identisk.' },
    },
    {
      id: 'volum', label: 'Volum',
      tex: String.raw`V=\iiint_E 1\,dV`,
      vars: [{ sym: 'E', desc: 'området', unit: '—' }],
      cite: '[IMAX3012.pdf, s. 45]',
      check: { status: 'verified', note: 'IMAX3012 s. 45, «Tolkning som Volum», identisk.' },
    },
  ],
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
const line = (t, extra = {}) => ({ fill: 'none', stroke: tone(t), strokeWidth: 2, ...extra })
const area = (t, pct = 16) => ({ fill: `color-mix(in srgb, ${tone(t)} ${pct}%, transparent)`, stroke: 'none' })
const samp = (f, a, b, n = 60) => Array.from({ length: n + 1 }, (_, i) => f(a + ((b - a) * i) / n))
const Txt3 = ({ P, p, children, t = 'ink', dx = 0, dy = 0, anchor = 'middle', size = 13 }) => {
  const [x, y] = P(p)
  return <Label x={x + dx} y={y + dy} t={t} anchor={anchor} size={size}>{children}</Label>
}

// ---- Interactive + visual 1: tetrahedron and the slice T(x) ----------------------
const O = [0, 0, 0], X1 = [1, 0, 0], Y1 = [0, 1, 0], Z1 = [0, 0, 1]
function SliceTetra() {
  const [x, setX] = useState(0.35)
  const P = fitView({ az: 50, el: 22, pts: [O, [1.25, 0, 0], [0, 1.25, 0], [0, 0, 1.2]], w: 340, h: 300 })
  const g = (s) => (1 - s) ** 3 / 6
  const acc = (1 - (1 - x) ** 4) / 24
  // 2D graph of the slice integral g(x)
  const W = 300, H = 220, pl = 46, pr = 14, pt = 16, pb = 34
  const X = (s) => pl + (s * (W - pl - pr)), Y = (v) => H - pb - (v / (1 / 6)) * (H - pt - pb)
  const curve = samp((s) => [X(s), Y(g(s))], 0, 1)
  const fill = [[X(0), Y(0)], ...samp((s) => [X(s), Y(g(s))], 0, x, 40), [X(x), Y(0)]]
  return (
    <Diagram title={String.raw`Snittmetoden for $\iiint_Ty\,dV$ over tetraederet`}
      caption={String.raw`Slider: $\va{x}\in[0,1]$. Venstre: tetraederet med hjørner $(0,0,0)$, $(1,0,0)$, $(0,1,0)$, $(0,0,1)$ og snittet $T(x)$: $0\le y\le1-x$, $0\le z\le1-x-y$. Høyre: snittintegralet $\tfrac16(1-x)^3$, der det skraverte arealet er den akkumulerte summen, som går mot $\tfrac1{24}$.`}
      cite="[IMAX3012.pdf, s. 43–44, Eks. 1.19; Forelesning5.pdf, lysbilde 9]">
      <div style={{ width: '100%' }}>
        <div className="plot-controls">
          <label><span className="plot-param"><M>{String.raw`\va{x}`}</M> = <strong>{x.toFixed(2)}</strong></span>
            <input type="range" min={0} max={1} step={0.01} value={x} onChange={(e) => setX(Number(e.target.value))} /></label>
        </div>
        <p style={{ textAlign: 'center' }}><M>{String.raw`\iint_{T(\va{x})}y\,dA=\tfrac16(1-\va{x})^3=${g(x).toFixed(4)},\qquad \int_0^{\va{x}}\tfrac16(1-s)^3\,ds=${acc.toFixed(4)}\ \to\ \tfrac1{24}\approx0.0417`}</M></p>
        <Columns>
          <Svg w={340} h={300} label="Tetraederet med et skravert snitt T(x) normalt på x-aksen">
            <Axes3 P={P} len={[1.25, 1.25, 1.2]} />
            <polygon points={poly3(P, [O, Y1, Z1])} style={area('topic', 10)} />
            <polygon points={poly3(P, [O, X1, Y1])} style={area('topic', 10)} />
            <polygon points={poly3(P, [[x, 0, 0], [x, 1 - x, 0], [x, 0, 1 - x]])} style={{ ...area('var-a', 45), stroke: tone('var-a'), strokeWidth: 2 }} />
            <polygon points={poly3(P, [X1, Y1, Z1])} style={{ ...area('topic', 12), stroke: tone('topic'), strokeWidth: 1.5 }} />
            {[[O, X1], [O, Y1], [O, Z1]].map(([p, q], i) => <polyline key={i} points={poly3(P, [p, q])} style={line('topic', { strokeWidth: 1.5 })} />)}
            <Txt3 P={P} p={[0.5, 0.5, 0]} t="muted" dy={16} size={12}>y = 1 − x</Txt3>
            <Txt3 P={P} p={[0.33, 0.33, 0.34]} dx={50} dy={-34} anchor="start" size={12}>z = 1 − x − y</Txt3>
            <Txt3 P={P} p={[x, (1 - x) / 3, (1 - x) / 3]} t="var-a" dy={4}>T(x)</Txt3>
          </Svg>
          <Svg w={W} h={H} label="Graf av snittintegralet (1−x)³/6 med skravert areal opp til x">
            <polygon points={fill.map((p) => p.join(',')).join(' ')} style={area('var-a', 30)} />
            <polyline points={curve.map((p) => p.join(',')).join(' ')} style={line('topic')} />
            <Arrow x1={pl} y1={Y(0)} x2={W - 4} y2={Y(0)} t="muted" head={8} />
            <Arrow x1={pl} y1={Y(0)} x2={pl} y2={pt - 6} t="muted" head={8} />
            <polyline points={`${X(x)},${Y(0)} ${X(x)},${Y(g(x))}`} style={line('var-a', { strokeWidth: 1.5 })} />
            <Label x={X(x)} y={Y(0) + 16} t="var-a" size={12}>x</Label>
            <Label x={X(1)} y={Y(0) + 16} t="muted" size={12}>1</Label>
            <Label x={pl - 6} y={Y(1 / 6) + 4} t="muted" anchor="end" size={12}>1/6</Label>
            <Label x={X(0.32)} y={Y(g(0.32)) - 10} t="topic" anchor="start" size={12}>(1 − x)³ / 6</Label>
          </Svg>
        </Columns>
      </div>
    </Diagram>
  )
}

// ---- Visual 2: floor and ceiling over the shadow D ---------------------------------
function FloorCeiling() {
  const a = 0.4, b = 2.2
  const g1 = (x) => 0.4 + 0.25 * Math.sin(1.6 * x), g2 = (x) => 1.6 + 0.35 * Math.cos(1.3 * x)
  const u1 = (x, y) => 0.5 + 0.15 * x + 0.1 * y, u2 = (x, y) => 2.0 + 0.25 * Math.sin(1.5 * x) + 0.2 * y
  const bnd = [...samp((x) => [x, g1(x)], a, b, 30), ...samp((x) => [x, g2(x)], b, a, 30)]
  const lift = (f) => bnd.map(([x, y]) => [x, y, f(x, y)])
  const P = fitView({ az: 62, el: 30, pts: [[0, 0, 0], [2.7, 0, 0], [0, 2.4, 0], [0, 0, 2.9], ...lift(u2)], w: 360, h: 330, pad: 26 })
  const xp = 1.5, yp = 1.1
  const corners = [[a, g1(a)], [b, g1(b)], [b, g2(b)], [a, g2(a)]]
  return (
    <Svg w={360} h={330} label="Legeme med bunnflate u₁ og toppflate u₂ over skyggen D i xy-planet">
      <Axes3 P={P} len={[2.7, 2.4, 2.9]} />
      <polygon points={poly3(P, bnd.map(([x, y]) => [x, y, 0]))} style={{ ...area('topic', 20), stroke: tone('topic'), strokeWidth: 1.5 }} />
      {corners.map(([x, y], i) => <polyline key={i} points={poly3(P, [[x, y, 0], [x, y, u2(x, y)]])} style={line('muted', { strokeWidth: 1, strokeDasharray: '4 4' })} />)}
      <polygon points={poly3(P, lift(u1))} style={{ ...area('var-c', 14), stroke: tone('var-c'), strokeWidth: 1.5 }} />
      <polygon points={poly3(P, lift(u2))} style={{ ...area('var-c', 22), stroke: tone('var-c'), strokeWidth: 2 }} />
      <polyline points={poly3(P, samp((x) => [x, g1(x), 0], a, b, 30))} style={line('var-d', { strokeWidth: 2.5 })} />
      <polyline points={poly3(P, samp((x) => [x, g2(x), 0], a, b, 30))} style={line('var-d', { strokeWidth: 2.5 })} />
      {(() => { const [x1, y1] = P([xp, yp, u1(xp, yp)]), [x2, y2] = P([xp, yp, u2(xp, yp)]); return <Arrow x1={x1} y1={y1} x2={x2} y2={y2} t="var-a" head={9} /> })()}
      <polyline points={poly3(P, [[xp, yp, 0], [xp, yp, u1(xp, yp)]])} style={line('var-a', { strokeWidth: 1, strokeDasharray: '2 3' })} />
      <Txt3 P={P} p={[1.9, 1.0, 0]} t="topic" dy={5} size={14}>D</Txt3>
      <Txt3 P={P} p={[b, g1(b), u1(b, g1(b))]} t="var-c" anchor="end" dx={-6} dy={4} size={12}>z = u₁(x,y)</Txt3>
      <Txt3 P={P} p={[a, g2(a), u2(a, g2(a))]} t="var-c" anchor="start" dx={6} dy={-6} size={12}>z = u₂(x,y)</Txt3>
      <Txt3 P={P} p={[1.8, g1(1.8), 0]} t="var-d" anchor="end" dx={-6} dy={14} size={12}>y = g₁(x)</Txt3>
      <Txt3 P={P} p={[1.3, g2(1.3), 0]} t="var-d" anchor="start" dx={8} dy={10} size={12}>y = g₂(x)</Txt3>
      <Txt3 P={P} p={[a, 0, 0]} t="var-e" dx={-10} dy={10} size={12}>a</Txt3>
      <Txt3 P={P} p={[b, 0, 0]} t="var-e" dx={-10} dy={10} size={12}>b</Txt3>
      <polyline points={poly3(P, [[a, 0, 0], [a, g1(a), 0]])} style={line('var-e', { strokeWidth: 1, strokeDasharray: '3 3' })} />
      <polyline points={poly3(P, [[b, 0, 0], [b, g1(b), 0]])} style={line('var-e', { strokeWidth: 1, strokeDasharray: '3 3' })} />
    </Svg>
  )
}

// ---- Visual 3: paraboloid along the y-axis -----------------------------------------
function ParaboloidY() {
  // Solid between y = 2x² + 2z² and y = 8; shadow x² + z² ≤ 4 in the xz-plane
  const P = fitView({ az: -25, el: 16, pts: [[-2.4, 0, -2.4], [2.4, 0, 2.4], [0, 9.3, 0], [2.4, 8, 2.4], [-2.4, 8, -2.4]], w: 360, h: 300, pad: 20 })
  const ring = (y) => samp((t) => [Math.sqrt(y / 2) * Math.cos(t), y, Math.sqrt(y / 2) * Math.sin(t)], 0, 2 * Math.PI, 70)
  const shadow = samp((t) => [2 * Math.cos(t), 0, 2 * Math.sin(t)], 0, 2 * Math.PI, 70)
  return (
    <Svg w={360} h={300} label="Fast legeme mellom paraboloiden y = 2x² + 2z² og planet y = 8, med skyggen x² + z² ≤ 4 i xz-planet">
      <polygon points={poly3(P, shadow)} style={{ ...area('var-d', 22), stroke: tone('var-d'), strokeWidth: 1.5, strokeDasharray: '5 4' }} />
      {[[[-2.4, 0, 0], [2.6, 0, 0], 'x'], [[0, 0, 0], [0, 9.3, 0], 'y'], [[0, 0, -2.4], [0, 0, 2.6], 'z']].map(([p, q, l]) => {
        const [x1, y1] = P(p), [x2, y2] = P(q)
        return <g key={l}><Arrow x1={x1} y1={y1} x2={x2} y2={y2} t="muted" head={8} /><Label x={x2 + 6} y={y2 + 4} t="muted" anchor="start" size={13}>{l}</Label></g>
      })}
      {[0.5, 2, 4.5].map((y) => <polyline key={y} points={poly3(P, ring(y))} style={line('topic', { strokeWidth: 1 })} />)}
      {[0, Math.PI / 2, Math.PI, 1.5 * Math.PI].map((t) => <polyline key={t} points={poly3(P, samp((r) => [r * Math.cos(t), 2 * r * r, r * Math.sin(t)], 0, 2, 30))} style={line('topic', { strokeWidth: 1.5 })} />)}
      <polygon points={poly3(P, ring(8))} style={{ ...area('topic', 25), stroke: tone('topic'), strokeWidth: 2 }} />
      {[0, Math.PI / 2, Math.PI, 1.5 * Math.PI].map((t) => <polyline key={`s${t}`} points={poly3(P, [[2 * Math.cos(t), 0, 2 * Math.sin(t)], [2 * Math.cos(t), 8, 2 * Math.sin(t)]])} style={line('muted', { strokeWidth: 0.8, strokeDasharray: '2 4' })} />)}
      <Txt3 P={P} p={[0, 8, 2]} dx={8} dy={-8} anchor="start" size={12}>y = 8</Txt3>
      <Txt3 P={P} p={[0, 4.5, 1.5]} dy={-12} t="topic" size={12}>y = 2x² + 2z²</Txt3>
      <Txt3 P={P} p={[2, 0, -1]} dx={8} dy={14} anchor="start" t="var-d" size={12}>x² + z² ≤ 4</Txt3>
    </Svg>
  )
}

// ---- Visual 4: one of six equal regions in the unit cube --------------------------
function SixRegions() {
  const P = fitView({ az: 40, el: 22, pts: [[0, 0, 0], [1.3, 0, 0], [0, 1.3, 0], [0, 0, 1.3], [1, 1, 1]], w: 300, h: 280 })
  const c = [[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0], [0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]]
  const edges = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]]
  // 0 ≤ z ≤ y ≤ x ≤ 1: tetrahedron (0,0,0), (1,0,0), (1,1,0), (1,1,1)
  const A = [0, 0, 0], B = [1, 0, 0], Cc = [1, 1, 0], D = [1, 1, 1]
  return (
    <Svg w={300} h={280} label="Enhetskuben med tetraederet 0 ≤ z ≤ y ≤ x ≤ 1 fremhevet">
      <Axes3 P={P} len={[1.3, 1.3, 1.3]} />
      {edges.map(([i, j], k) => <polyline key={k} points={poly3(P, [c[i], c[j]])} style={line('muted', { strokeWidth: 1, strokeDasharray: '4 3' })} />)}
      {[[A, B, Cc], [A, B, D], [B, Cc, D], [A, Cc, D]].map((f, i) => <polygon key={i} points={poly3(P, f)} style={{ ...area('topic', 22), stroke: tone('topic'), strokeWidth: 1.5 }} />)}
      <Txt3 P={P} p={[0.75, 0.6, 0.3]} dx={0} dy={4} size={12}>vol = 1/6</Txt3>
      <Txt3 P={P} p={[1, 1, 1]} dx={8} dy={-4} anchor="start" size={11} t="muted">(1,1,1)</Txt3>
    </Svg>
  )
}

const C = ({ c }) => <Cite>{c}</Cite>

export default function Page() {
  return (
    <>
      <Section kind="intuition" title="Gulv, tak og skygge">
        <MentalModel>
          <p><T text={String.raw`Et trippelintegral er den samme Riemannsum-ideen én dimensjon høyere: små bokser $\Delta x\Delta y\Delta z$ ganget med $f$ og summert.`} /> <C c="[IMAX3012.pdf, s. 42; Forelesning5.pdf, lysbilde 3]" /> <T text="Over en boks er grensene konstante, og rekkefølgen kan velges fritt (Fubini)." /> <C c="[IMAX3012.pdf, s. 42, Def. 1.6]" /></p>
          <p><T text={String.raw`For generelle områder tenker du «gulv og tak». For hvert punkt $(x,y)$ i skyggen $D$ i $xy$-planet går $z$ fra bunnflaten $\vc{u_1}$ til toppflaten $\vc{u_2}$. Deretter beskriver du $D$ som et vanlig y- eller x-enkelt område.`} /> <C c="[IMAX3012.pdf, s. 43–45; Forelesning5.pdf, lysbilde 7–8]" /></p>
          <p><T text="Grensene kan da avhenge av alle variabler som integreres lenger ute, mens de ytterste grensene alltid er tall." /> <C c="[Forelesning28.pdf, Løsning 21d]" /> <T text="Med integrand 1 får du volum, og med en tetthet får du masse." /> <C c="[IMAX3012.pdf, s. 45]" /></p>
        </MentalModel>
      </Section>

      <Section kind="definition" title="Begreper">
        <Columns>
          <Diagram title="Gulv og tak for z-enkelt område" cite="[IMAX3012.pdf, s. 45; Forelesning5.pdf, lysbilde 8]"
            caption={String.raw`Skjematisk legeme med bunnflate $\vc{z=u_1(x,y)}$ og toppflate $\vc{z=u_2(x,y)}$. Den vertikale pilen går fra gulv til tak. Skyggen $D$ i $xy$-planet har grensene $\ve{x=a}$, $\ve{x=b}$, $\vd{y=g_1(x)}$, $\vd{y=g_2(x)}$.`}>
            <FloorCeiling />
          </Diagram>
          <div>
            <Def term="Trippelintegral" cite="[IMAX3012.pdf, s. 42; Forelesning5.pdf, lysbilde 3]">
              {String.raw`$\iiint_Ef\,dV:=\lim\sum_i\sum_j\sum_kf(x^*_{ijk},y^*_{ijk},z^*_{ijk})\Delta x\Delta y\Delta z$.`}
            </Def>
            <Def term="Boks" cite="[IMAX3012.pdf, s. 42, Def. 1.6; Forelesning5.pdf, lysbilde 4]">
              {String.raw`For $B=[a,b]\times[c,d]\times[r,s]$ er $\iiint_Bf\,dV=\int_r^s\int_c^d\int_a^bf\,dx\,dy\,dz$, og rekkefølgen er fri.`}
            </Def>
            <Def term="z-enkelt område" cite="[IMAX3012.pdf, s. 43, Def. 1.7]">
              {String.raw`$E=\{(x,y,z)\mid(x,y)\in D,\ \vc{u_1(x,y)}\le z\le\vc{u_2(x,y)}\}$, med $\iiint_Ef\,dV=\iint_D\Big[\int_{u_1}^{u_2}f\,dz\Big]dA$.`}
            </Def>
          </div>
        </Columns>
        <Columns>
          <Def term="x-enkelt / y-enkelt område" cite="[IMAX3012.pdf, s. 44, Def. 1.8; Forelesning5.pdf, lysbilde 10]">
            {String.raw`Tilsvarende med $(y,z)\in D$ og $u_1(y,z)\le x\le u_2(y,z)$, eller $(x,z)\in D$ og $u_1(x,z)\le y\le u_2(x,z)$.`}
          </Def>
          <Def term="Terminologi" cite="[IMAX3012.pdf, s. 43, fotnote]">
            {'Andre kilder sier Type 1/2/3 (Type I/II/III).'}
          </Def>
        </Columns>
        <Columns>
          <Def term="Full kjede av variable grenser" cite="[IMAX3012.pdf, s. 45; Forelesning5.pdf, lysbilde 8]">
            {String.raw`Når $D$ er y-enkelt, er $E=\{\ve{a}\le x\le\ve{b},\ \vd{g_1(x)}\le y\le\vd{g_2(x)},\ \vc{u_1(x,y)}\le z\le\vc{u_2(x,y)}\}$.`}
          </Def>
          <Def term="Snittmetoden" cite="[IMAX3012.pdf, s. 43–44]">
            {String.raw`For fast $\va{x}$ er snittet $T(x)$ et 2D-område, og $\iint_{T(x)}f\,dA$ er en funksjon av $x$ som så integreres. I praksis gjøres alt i ett trinn.`}
          </Def>
        </Columns>
        <p className="note"><T text="**Merk**: eksempelnummereringen i forelesningen er forskjøvet med 1 i forhold til notatene. Notatenes Eks. 1.18 (boks) er forelesningens Eks. 1.19, og notatenes Eks. 1.19 (tetraeder) er forelesningens Eks. 1.20." /> <C c="[IMAX3012.pdf, s. 42–43; Forelesning5.pdf, lysbilde 5, 9]" /></p>

        <SliceTetra />

        <Columns>
          <Diagram title="Paraboloid langs y-aksen" cite="[Forelesning5.pdf, lysbilde 12; IMAX3012.pdf, s. 45, Eks. 1.20]"
            caption={String.raw`Det faste legemet mellom $y=2x^2+2z^2$ og planet $y=8$, med $x,z\in[-2,2]$ og $y\in[0,8]$. Det er y-enkelt, med skygge $\vd{x^2+z^2\le4}$ i $xz$-planet.`}>
            <ParaboloidY />
          </Diagram>
          <Diagram title="Seks like områder i enhetskuben" cite="[Forelesning28.pdf, Løsning 21b]"
            caption={String.raw`Enhetskuben $[0,1]^3$ deles etter rekkefølgen av koordinatene. Området $0\le z\le y\le x\le1$ er fremhevet og har $\text{vol}=1/6$.`}>
            <SixRegions />
          </Diagram>
        </Columns>
      </Section>

      <Section kind="equation" title="Formler">
        <Gap>kursmaterialet oppgir ingen enheter for trippelintegraler generelt. Enhetskolonnen står derfor som «—».</Gap>
        <Eq id="boks" />
        <Eq id="zenkel" />
        <Eq id="volum" />
      </Section>

      <Section kind="example" title="Eksempler">
        <Example
          title={String.raw`Eks. 1.19: $\iiint_Ty\,dV$, $T$ = tetraederet med hjørner $(0,0,0)$, $(1,0,0)$, $(0,1,0)$, $(0,0,1)$`}
          cite="[IMAX3012.pdf, s. 43–44]"
          steps={[
            { title: 'Gulv og tak', body: String.raw`$0\le z\le1-x-y$. **Skygge**: trekanten $0\le x\le1$, $0\le y\le1-x$.` },
            { title: String.raw`Snittintegral for fast $x$`, body: String.raw`$\int_0^{1-x}\int_0^{1-x-y}y\,dz\,dy=\int_0^{1-x}y(1-x-y)\,dy$.` },
            { title: 'Regn ut', body: String.raw`$(1-x)\tfrac12(1-x)^2-\tfrac13(1-x)^3=\tfrac16(1-x)^3$.` },
            { title: 'Ytre integral', body: String.raw`$\int_0^1\tfrac16(1-x)^3\,dx=\tfrac16\cdot\tfrac14=\tfrac1{24}$.` },
          ]}
        />
        <FadedExample
          title={String.raw`Forelesning 27 oppg. 12: tetraederet $T$ i første oktant under $x+2y+z=2$`}
          cite="[Forelesning27.pdf, Oppgave/Løsning 12]"
          steps={[
            { body: String.raw`Hva er gulv og tak for $z$? Svar: $0\le z\le2-x-2y$.`, hidden: true },
            { body: String.raw`Hva er skyggen i $xy$-planet? Svar: trekanten $x+2y\le2$, altså $0\le x\le2$, $0\le y\le\tfrac{2-x}2$.`, hidden: true },
            { body: String.raw`Sett opp: $\iiint_Tf\,dV=\int_0^2\int_0^{(2-x)/2}\int_0^{2-x-2y}f\,dz\,dy\,dx$.` },
            { body: String.raw`Med $f=1$: regn ut det midterste integralet. Svar: $\int_0^{(2-x)/2}(2-x-2y)\,dy=\tfrac{(2-x)^2}{4}$.`, hidden: true },
            { body: String.raw`Regn ut volumet. Svar: $\int_0^2\tfrac{(2-x)^2}{4}\,dx=\tfrac23$.`, hidden: true },
            { body: String.raw`**Kontroll**: med akseavsnitt 2, 1, 2 er $V=\tfrac16\cdot2\cdot1\cdot2=\tfrac23$. ✓` },
          ]}
        />
      </Section>

      <Section kind="trap" title="Eksamensfeller">
        <Trap title="Grenser som avhenger av en variabel som allerede er integrert bort" cite="[Forelesning28.pdf, Løsning 21d]">
          {'Gir en funksjon i stedet for et tall. Regel: de ytterste grensene er konstanter.'}
        </Trap>
        <Trap title="Feil rekkefølge ved omskriving" cite="[Forelesning28.pdf, Løsning 21c]">
          {String.raw`For $0\le z\le y\le x\le1$ med $z$ ytterst blir det $\int_0^1\int_z^1\int_y^1f\,dx\,dy\,dz$. Les kjeden baklengs.`}
        </Trap>
        <Trap title="Symmetri sparer regning" cite="[Forelesning28.pdf, Løsning 31]">
          {String.raw`Over enhetskulen er $\iiint xy^2\,dV=0$ fordi integranden er odde i $x$ og området er symmetrisk. Både området og integranden må være symmetriske.`}
        </Trap>
        <Trap title="Velg riktig «enkel»-retning" cite="[IMAX3012.pdf, s. 45, Eks. 1.20; Forelesning5.pdf, lysbilde 12]">
          {String.raw`Legemet mellom $y=2x^2+2z^2$ og $y=8$ er naturlig y-enkelt, ikke z-enkelt.`}
        </Trap>
        <Trap title="Tegn skyggen" cite="[26Kont_IMAx3012_LF.pdf, s. 7–8]">
          {'Oppgaver ber om skisse av integrasjonsområdet før omskriving.'}
        </Trap>
      </Section>
    </>
  )
}
