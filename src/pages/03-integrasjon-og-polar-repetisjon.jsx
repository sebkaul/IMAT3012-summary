import { useState } from 'react'
import {
  Section, MentalModel, Def, Eq, Example, FadedExample, Trap, Gap, Columns, Cite,
  Diagram, Svg, Arrow, Label, M, T, tone,
} from '../components'

// Variable colors (one role each, the whole page):
//   a = r (distance)   b = θ (angle)   c = x   d = y
//   e = f (the factor you differentiate)   f = g' / g (the factor you integrate)

export const meta = {
  title: 'Énvariabelintegrasjon, polarkoordinater og Python-grunnlag',
  topic: 'repetisjon',
  examWeight: {
    level: 'medium',
    note: 'Polarkurve → kartesisk direkte spurt i V2026-mai 3; substitusjon og trig-identiteter brukes i nesten alle regneoppgaver (f.eks. H2025 13c, V2026-feb 13b); Python (sympy/scipy) i langsvar på alle 4 sett',
  },
  // PageLayout renders examTasks as plain text, so math is written in Unicode here.
  examTasks: [
    'V2026-mai task 3: identifiser kurven r = 2 cos θ. Svar: sirkel. [26Kont_IMAx3012_LF.pdf, s. 2–3]',
    'H2025 task 13c: substitusjonen u = r² i fluksintegral over disk. [Høst2025_IMAA3012_LF.pdf, s. 13]',
    'V2026-feb task 13b: ∫ v√(1 + v²) dv = ⅓(1 + v²)^(3/2) (implisitt substitusjon). [26KontFebruar_IMAx3012_LF.pdf, s. 16]',
    'Prøve 2025 task 3a: integral med sympy.integrate, ∫₀¹ ∫_y^(y²+1) x y² dx dy = 71/210. [25Prove_IMAx3012_LF.pdf, s. 2–3]  ⚠ FEIL I KILDEN: LF skriver svaret som 72/210 = 0.33809…, men 0.33809… = 71/210 (siden 72/210 = 0.342857). Desimaltallet stemmer med 71/210. [25Prove_IMAx3012_LF.pdf, s. 3]',
    'Delvis integrasjon er ikke spurt isolert, men inngår i regneoppgaver.',
  ],
  buildsOn: ['01-vektorer-og-plan'],
  usedIn: ['04-dobbeltintegral-rektangel', '07-polarkoordinater-dobbeltintegral', '08-variabelbytte-jacobi', '10-sylinderkoordinater', '13-numerisk-integrasjon', '14-linjeintegral-skalarfelt'],
  sources: [
    '[IMAX3012.pdf, s. 14–17, 35, 153]',
    '[Formelark_Matte3.pdf, s. 2, 4]',
    '[formelarkpython.py]',
    '[Forelesning1.pdf, lysbilde 17–18, 20]',
    '[Forelesning28.pdf, Løsning 39]',
    '[26Kont_IMAx3012_LF.pdf, s. 2–3]',
    '[Høst2025_IMAA3012_LF.pdf, s. 13]',
    '[26KontFebruar_IMAx3012_LF.pdf, s. 16]',
    '[25Prove_IMAx3012_LF.pdf, s. 2–3]',
  ],
  questions: [
    { id: 'p1', kind: 'pretest',
      q: String.raw`Hva er $\int x\cos(x)\,dx$?`,
      a: String.raw`$x\sin(x)+\cos(x)+C$ (delvis integrasjon med $f=x$, $g'=\cos x$). [IMAX3012.pdf, s. 15, Eks. 0.6]` },
    { id: 'p2', kind: 'pretest',
      q: String.raw`Hvordan går du fra polarkoordinater $(r,\theta)$ til kartesiske?`,
      a: String.raw`$x=r\cos\theta$, $y=r\sin\theta$. [IMAX3012.pdf, s. 16, Def. 0.14]` },
    { id: 'p3', kind: 'pretest',
      q: String.raw`Hva slags kurve er $r=2\cos\theta$?`,
      a: String.raw`En sirkel med sentrum $(1,0)$ og radius 1. [26Kont_IMAx3012_LF.pdf, s. 2–3]` },
    { id: 't1',
      q: String.raw`Regn ut $\int 2x\cos(x^2)\,dx$.`,
      a: String.raw`Med $u=x^2$ og $du=2x\,dx$: $\int\cos u\,du=\sin(x^2)+C$. [IMAX3012.pdf, s. 15, Eks. 0.7]` },
    { id: 't2',
      q: String.raw`Hvilket punkt er $[-2,\tfrac\pi2]$ i polarkoordinater?`,
      a: String.raw`Samme som $[2,\tfrac{3\pi}2]$, altså $(0,-2)$. [IMAX3012.pdf, s. 16]` },
    { id: 't3',
      q: String.raw`Kurven $r=\cos\theta$: hva er riktig areal, og over hvilket $\theta$-intervall?`,
      a: String.raw`$\tfrac12\int_{-\pi/2}^{\pi/2}\cos^2\theta\,d\theta=\tfrac\pi4$. Over $[0,2\pi]$ telles sirkelen to ganger. [Forelesning28.pdf, Løsning 39]` },
    { id: 't4',
      q: 'Hvordan regner du ut et bestemt integral av $x^2$ fra 0 til 1 i sympy?',
      a: '`sp.integrate(x*x, (x,0,1))`. [formelarkpython.py]' },
  ],
  equations: [
    {
      id: 'bestemt', label: 'Bestemt integral og fundamentalteoremet',
      tex: String.raw`\int_a^b f(x)\,dx=\lim_{n\to\infty}\sum_{i=1}^n f(x_i^*)\Delta x=F(b)-F(a)`,
      vars: [
        { sym: String.raw`\Delta x`, desc: 'bredde på delintervall', unit: '—' },
        { sym: String.raw`x_i^*`, desc: 'valgt punkt i delintervall $i$', unit: '—' },
        { sym: 'F', desc: String.raw`antiderivert, $F'=f$`, unit: '—' },
      ],
      note: String.raw`$f$ kontinuerlig på $[a,b]$.`,
      cite: '[IMAX3012.pdf, s. 14]',
      check: { status: 'verified', note: 'IMAX3012 s. 14: Definisjon 0.10 (Riemannsum) og fundamentalteoremet i teksten under.' },
    },
    {
      id: 'delvis', label: 'Delvis integrasjon',
      tex: String.raw`\int \ve{f(x)}\,\vf{g'(x)}\,dx=\ve{f(x)}\,\vf{g(x)}-\int \ve{f'(x)}\,\vf{g(x)}\,dx`,
      vars: [
        { sym: String.raw`\ve{f}`, desc: 'faktoren som blir enklere ved derivasjon', unit: '—' },
        { sym: String.raw`\vf{g'}`, desc: 'faktoren du kan integrere', unit: '—' },
      ],
      cite: '[IMAX3012.pdf, s. 15]',
      check: { status: 'verified', note: 'IMAX3012 s. 15, Definisjon 0.11, identisk.' },
    },
    {
      id: 'subst', label: 'Substitusjon',
      tex: String.raw`\int f\big(u(x)\big)u'(x)\,dx=\int f(u)\,du,\qquad du=u'(x)\,dx`,
      vars: [{ sym: String.raw`u(x)`, desc: 'ny variabel', unit: '—' }],
      note: String.raw`Ved bestemt integral må også grensene skiftes til $u$-verdier.`,
      cite: '[IMAX3012.pdf, s. 15; Høst2025_IMAA3012_LF.pdf, s. 13]',
      check: { status: 'verified', note: 'IMAX3012 s. 15, Definisjon 0.12, identisk.' },
    },
    {
      id: 'polar', label: 'Polar ↔ kartesisk',
      tex: String.raw`\vc{x}=\va{r}\cos\vb{\theta},\quad \vd{y}=\va{r}\sin\vb{\theta},\quad \va{r}=\sqrt{\vc{x}^2+\vd{y}^2},\quad \tan\vb{\theta}=\frac{\vd{y}}{\vc{x}}`,
      vars: [
        { sym: String.raw`\va{r}`, desc: 'avstand til origo', unit: '—' },
        { sym: String.raw`\vb{\theta}`, desc: String.raw`vinkel fra positiv $x$-akse, mot klokka`, unit: 'rad' },
      ],
      note: String.raw`Formelarket advarer: «Husk at formelen for $\tan^{-1}$ er problematisk!» [Formelark_Matte3.pdf, s. 4]`,
      cite: '[IMAX3012.pdf, s. 16, Def. 0.14; Formelark_Matte3.pdf, s. 4]',
      check: { status: 'verified', note: String.raw`IMAX3012 s. 16, Definisjon 0.14, identisk. Formelarket s. 4 skriver $x^2+y^2=r^2$ og $\theta=\tan^{-1}(y/x)$ med OBS-advarselen.` },
    },
    {
      id: 'trig', label: 'Utvalgte trig-identiteter (formelarket)',
      tex: String.raw`\sin^2x=\frac{1-\cos2x}{2},\quad \cos^2x=\frac{1+\cos2x}{2},\quad \sin2x=2\sin x\cos x,\quad \sin^3x=\frac{3\sin x-\sin3x}{4}`,
      vars: [{ sym: 'x', desc: 'vinkel', unit: 'rad' }],
      note: 'Brukes til å integrere trig-potenser i polar-, sylinder- og kulekoordinater.',
      cite: '[Formelark_Matte3.pdf, s. 2; IMAX3012.pdf, s. 153]',
      check: { status: 'verified', note: 'Formelark s. 2, A.1 Trigonometriske identiteter, alle fire identiske.' },
    },
  ],
}

// ---- 2D coordinate frame with equal scaling ----------------------------------
function frame({ w, h, x: [x0, x1], y: [y0, y1], pad = 24 }) {
  const s = Math.min((w - 2 * pad) / (x1 - x0), (h - 2 * pad) / (y1 - y0))
  const ox = w / 2 - (s * (x0 + x1)) / 2, oy = h / 2 + (s * (y0 + y1)) / 2
  return { P: ([x, y]) => [ox + s * x, oy - s * y], s, x0, x1, y0, y1 }
}
const pts = (F, list) => list.map((p) => F.P(p).join(',')).join(' ')
const line = (t, extra = {}) => ({ fill: 'none', stroke: tone(t), strokeWidth: 2, ...extra })
function Axes2({ F, xl = 'x', yl = 'y' }) {
  const [ax, ay] = F.P([F.x0, 0]), [bx] = F.P([F.x1, 0]), [cx, cy] = F.P([0, F.y0]), [, dy] = F.P([0, F.y1])
  return (
    <g>
      <Arrow x1={ax} y1={ay} x2={bx} y2={ay} t="muted" head={8} />
      <Arrow x1={cx} y1={cy} x2={cx} y2={dy} t="muted" head={8} />
      <Label x={bx - 4} y={ay + 20} t="muted" anchor="end" size={13}>{xl}</Label>
      <Label x={cx + 8} y={dy + 12} t="muted" anchor="start" size={13}>{yl}</Label>
    </g>
  )
}
const Dot = ({ F, p, t = 'ink', r = 4.5 }) => { const [x, y] = F.P(p); return <circle cx={x} cy={y} r={r} style={{ fill: tone(t) }} /> }
const arc = (rad, a0, a1, n = 40) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + ((a1 - a0) * i) / n; return [rad * Math.cos(a), rad * Math.sin(a)] })

// ---- Visual 1: Riemann sum with an n slider ------------------------------------
const fR = (x) => 1.2 + 0.9 * Math.sin(1.3 * x - 0.6) + 0.25 * x
function RiemannSketch() {
  const [n, setN] = useState(8)
  const a = 0.5, b = 4.5
  const F = frame({ w: 460, h: 300, x: [-0.2, 5.2], y: [-0.5, 3.4], pad: 18 })
  const dx = (b - a) / n
  const mark = Math.floor(n / 2)
  const curve = Array.from({ length: 101 }, (_, i) => { const x = a - 0.3 + ((b - a + 0.6) * i) / 100; return [x, fR(x)] })
  return (
    <Diagram title="Riemannsum som rektangler"
      caption={String.raw`$[a,b]$ delt i $n$ delintervaller med bredde $\Delta x$; høyden er $f(x_i^*)$ (her: midtpunktet). Ett rektangel er markert. $A\approx\sum f(x_i^*)\Delta x\to\int_a^b f\,dx$ når $n\to\infty$. Slideren endrer $n$.`}
      cite="[IMAX3012.pdf, s. 14; Forelesning1.pdf, lysbilde 20]">
      <div style={{ width: '100%' }}>
        <div className="plot-controls">
          <label>
            <span className="plot-param"><M>n</M> = <strong>{n}</strong></span>
            <input type="range" min={2} max={40} step={1} value={n} onChange={(e) => setN(Number(e.target.value))} />
          </label>
        </div>
        <Svg w={460} h={300} label="Graf med rektangler under, ett markert med bredde Δx og høyde f(x_i*)">
          <Axes2 F={F} yl="f(x)" />
          {Array.from({ length: n }, (_, i) => {
            const x0 = a + i * dx, xs = x0 + dx / 2, h = fR(xs)
            const [px, py] = F.P([x0, h]), [qx, qy] = F.P([x0 + dx, 0])
            const hi = i === mark
            return <rect key={i} x={px} y={py} width={qx - px} height={qy - py}
              style={{ fill: `color-mix(in srgb, ${tone(hi ? 'ink' : 'topic')} ${hi ? 22 : 18}%, transparent)`, stroke: tone(hi ? 'ink' : 'topic'), strokeWidth: hi ? 2 : 1 }} />
          })}
          <polyline points={pts(F, curve)} style={line('ink', { strokeWidth: 2.5 })} />
          {(() => {
            const x0 = a + mark * dx, xs = x0 + dx / 2
            const [l] = F.P([x0, 0]), [r, by] = F.P([x0 + dx, 0]), [mx, my] = F.P([xs, fR(xs)])
            return (
              <g>
                <Label x={(l + r) / 2} y={by + 18} t="ink" size={13}>Δx</Label>
                <circle cx={mx} cy={my} r={4} style={{ fill: tone('ink') }} />
                <Label x={mx} y={my - 12} t="ink" size={13}>f(xᵢ*)</Label>
              </g>
            )
          })()}
          <Label x={F.P([a, 0])[0]} y={F.P([a, 0])[1] + 18} t="muted" size={13}>a</Label>
          <Label x={F.P([b, 0])[0]} y={F.P([b, 0])[1] + 18} t="muted" size={13}>b</Label>
        </Svg>
      </div>
    </Diagram>
  )
}

// ---- Visual 2: a point in polar and Cartesian coordinates ------------------------
function PolarPointSketch() {
  const F = frame({ w: 400, h: 330, x: [-0.4, 4.4], y: [-0.4, 3.4], pad: 16 })
  const r = 3.2, th = 0.72
  const P = [r * Math.cos(th), r * Math.sin(th)]
  return (
    <Svg w={400} h={330} label="Punktet P med kartesiske koordinater (x1, y1) og polarkoordinater [r, θ]">
      {[1, 2, 3, 4].map((rr) => <polyline key={rr} points={pts(F, arc(rr, 0, Math.PI / 2))} style={line('muted', { strokeWidth: 1, opacity: 0.5 })} />)}
      {[1, 2, 3, 4, 5].map((k) => { const a = (k * Math.PI) / 12; return <polyline key={k} points={pts(F, [[0, 0], [4.2 * Math.cos(a), 4.2 * Math.sin(a)]])} style={line('muted', { strokeWidth: 1, opacity: 0.5 })} /> })}
      <Axes2 F={F} />
      <polyline points={pts(F, [[P[0], 0], P, [0, P[1]]])} style={line('muted', { strokeDasharray: '4 4', strokeWidth: 1.5 })} />
      <polyline points={pts(F, [[0, 0], P])} style={line('var-a', { strokeWidth: 3 })} />
      <polyline points={pts(F, arc(0.9, 0, th))} style={line('var-b', { strokeWidth: 2.5 })} />
      <Dot F={F} p={P} r={5} />
      <Label x={F.P([1.6 * Math.cos(th), 1.6 * Math.sin(th)])[0] - 8} y={F.P([1.6 * Math.cos(th), 1.6 * Math.sin(th)])[1] - 6} t="var-a" anchor="end">r</Label>
      <Label x={F.P([1.05, 0.33])[0] + 4} y={F.P([1.05, 0.33])[1] + 4} t="var-b" anchor="start">θ</Label>
      <Label x={F.P(P)[0] + 8} y={F.P(P)[1] - 8} anchor="start" size={13}>P[r, θ] = P(x₁, y₁)</Label>
      <Label x={F.P([P[0], 0])[0]} y={F.P([P[0], 0])[1] + 18} t="var-c" size={13}>x₁</Label>
      <Label x={F.P([0, P[1]])[0] - 8} y={F.P([0, P[1]])[1] + 4} t="var-d" anchor="end" size={13}>y₁</Label>
      <Label x={F.P([0, 0])[0] - 6} y={F.P([0, 0])[1] + 16} anchor="end" size={13}>O</Label>
      <Label x={F.P([3.6, 0])[0]} y={F.P([3.6, 0])[1] - 8} t="muted" size={12}>polaraksen</Label>
    </Svg>
  )
}

// ---- Visual 3 + interactive: tracing r = a cos θ --------------------------------
function PolarTrace() {
  const [th, setTh] = useState(1.0)
  const [a, setA] = useState(2)
  const F = frame({ w: 420, h: 360, x: [-1.0, 2.6], y: [-1.4, 1.4], pad: 20 })
  const N = 160
  const pos = [], neg = []
  for (let i = 0; i <= N; i++) {
    const t = (th * i) / N, r = a * Math.cos(t), p = [r * Math.cos(t), r * Math.sin(t)]
    if (t <= Math.PI / 2 || t >= (3 * Math.PI) / 2) pos.push(p)
    else neg.push(p)
  }
  const r = a * Math.cos(th)
  const P = [r * Math.cos(th), r * Math.sin(th)]
  const ray = [Math.cos(th), Math.sin(th)]
  const full = arc(a / 2, 0, 2 * Math.PI, 80).map(([x, y]) => [x + a / 2, y])
  const negR = r < 0
  return (
    <Diagram title={String.raw`Polarkurven $\va{r}=a\cos\vb{\theta}$ tegnes ut`}
      caption={String.raw`Sirkelen $(x-1)^2+y^2=1$ for $a=2$ (V2026-mai 3), eller $a=1$ (Forelesning 28 oppg. 39b). $\vb{\theta}=0$ gir $(a,0)$, og $\vb{\theta}=\pi/2$ gir origo. For $\vb{\theta}\in(\pi/2,3\pi/2)$ er $\va{r}<0$: punktet havner på **motsatt side** av origo (stiplet stråle) og tegner sirkelen en gang til (stiplet spor).`}
      cite="[26Kont_IMAx3012_LF.pdf, s. 2–3; Forelesning28.pdf, Løsning 39]">
      <div style={{ width: '100%' }}>
        <div className="plot-controls">
          <label>
            <span className="plot-param"><M>{String.raw`\vb{\theta}`}</M> = <strong>{th.toFixed(2)}</strong> → <M>{String.raw`\va{r}=${r.toFixed(2)}`}</M>{negR ? ' (r < 0)' : ''}</span>
            <input type="range" min={0} max={2 * Math.PI} step={0.01} value={th} onChange={(e) => setTh(Number(e.target.value))} />
          </label>
          <label>
            <span className="plot-param"><M>a</M> = <strong>{a}</strong></span>
            <input type="range" min={1} max={2} step={1} value={a} onChange={(e) => setA(Number(e.target.value))} />
          </label>
        </div>
        <Svg w={420} h={360} label="Punktet på r = a cos θ beveger seg langs sirkelen når θ øker">
          <Axes2 F={F} />
          <polyline points={pts(F, full)} style={line('muted', { strokeWidth: 1, strokeDasharray: '3 4' })} />
          <polyline points={pts(F, pos)} style={line('topic', { strokeWidth: 4 })} />
          {neg.length > 1 && <polyline points={pts(F, neg)} style={line('var-a', { strokeWidth: 4, strokeDasharray: '8 5' })} />}
          <polyline points={pts(F, [[0, 0], [2.4 * ray[0], 2.4 * ray[1]]])} style={line('var-b', { strokeWidth: 1.2 })} />
          {negR && <polyline points={pts(F, [[0, 0], P])} style={line('var-a', { strokeWidth: 2.5, strokeDasharray: '6 4' })} />}
          {!negR && <polyline points={pts(F, [[0, 0], P])} style={line('var-a', { strokeWidth: 2.5 })} />}
          <Dot F={F} p={P} r={6} />
          <Dot F={F} p={[a, 0]} t="muted" r={3.5} />
          <Label x={F.P([a, 0])[0] + 6} y={F.P([a, 0])[1] + 18} t="muted" anchor="start" size={12}>θ = 0</Label>
          <Label x={F.P([0, 0])[0] - 6} y={F.P([0, 0])[1] - 8} t="muted" anchor="end" size={12}>θ = π/2</Label>
        </Svg>
      </div>
    </Diagram>
  )
}

// ---- Visual 4: trig table on the unit circle --------------------------------------
const TRIG = [
  [0, '0', '(1, 0)'], [Math.PI / 6, 'π/6', '(√3/2, 1/2)'], [Math.PI / 4, 'π/4', '(√2/2, √2/2)'],
  [Math.PI / 3, 'π/3', '(1/2, √3/2)'], [Math.PI / 2, 'π/2', '(0, 1)'], [Math.PI, 'π', '(−1, 0)'], [(3 * Math.PI) / 2, '3π/2', '(0, −1)'],
]
function UnitCircle() {
  const F = frame({ w: 440, h: 400, x: [-1.9, 2.3], y: [-1.45, 1.55], pad: 10 })
  return (
    <Svg w={440} h={400} label="Enhetssirkel med (cos x, sin x) for standardvinkler">
      <Axes2 F={F} />
      <polyline points={pts(F, arc(1, 0, 2 * Math.PI, 90))} style={line('topic', { strokeWidth: 2 })} />
      {TRIG.map(([a, name, val]) => {
        const p = [Math.cos(a), Math.sin(a)]
        const onAxis = Math.abs(p[0]) < 0.01 || Math.abs(p[1]) < 0.01
        const lp = onAxis ? F.P([p[0] + (Math.abs(p[0]) < 0.01 ? 0.08 : 0.06 * Math.sign(p[0])), p[1] + (Math.abs(p[1]) < 0.01 ? 0.1 : 0.06 * Math.sign(p[1]))]) : F.P([1.12 * p[0], 1.12 * p[1]])
        const anchor = onAxis ? (p[0] < -0.5 ? 'end' : 'start') : 'start'
        const dy = onAxis ? (p[1] < -0.5 ? 16 : p[1] > 0.5 ? -4 : -4) : 4
        return (
          <g key={name}>
            <polyline points={pts(F, [[0, 0], p])} style={line('muted', { strokeWidth: 1 })} />
            <Dot F={F} p={p} r={4} />
            <Label x={lp[0]} y={lp[1] + dy} anchor={anchor} size={12}>{name}: {val}</Label>
          </g>
        )
      })}
      <Label x={F.P([-1.85, 1.45])[0]} y={F.P([-1.85, 1.45])[1]} t="muted" anchor="start" size={12}>punkt = (cos x, sin x);  2π = 0</Label>
    </Svg>
  )
}

const C = ({ c }) => <Cite>{c}</Cite>

export default function Page() {
  return (
    <>
      <Section kind="intuition" title="Tynne rektangler, og et punkt med avstand og vinkel">
        <MentalModel>
          <p><T text={String.raw`Et bestemt integral er en uendelig sum av uendelig tynne rektangler, $\lim_{n\to\infty}\sum f(x_i^*)\Delta x$. Den samme Riemannsum-ideen bygges direkte ut til dobbelt- og trippelintegraler, og til numerisk integrasjon i Python.`} /> <C c="[IMAX3012.pdf, s. 14, 18]" /></p>
          <p>I praksis regner vi med en antiderivert via analysens fundamentalteorem, og de to triksene som gjør vanskelige integrander håndterbare er delvis integrasjon og substitusjon. <C c="[IMAX3012.pdf, s. 14–15]" /></p>
          <p><T text={String.raw`Polarkoordinater beskriver et punkt med avstand $\va{r}$ og vinkel $\vb{\theta}$ i stedet for $\vc{x},\vd{y}$. De er naturlige for sirkler og disker, men ikke entydige: samme punkt har mange navn.`} /> <C c="[IMAX3012.pdf, s. 15–16]" /></p>
          <p><T text={String.raw`Trig-identitetene i formelarket er det du bruker for å integrere $\sin^2$, $\cos^2$ og lignende, som dukker opp i alle polar-, sylinder- og kuleberegninger.`} /> <C c="[Formelark_Matte3.pdf, s. 2]" /></p>
        </MentalModel>
      </Section>

      <Section kind="definition" title="Begreper">
        <Columns>
          <RiemannSketch />
          <div>
            <Def term="Riemannsum" cite="[IMAX3012.pdf, s. 14]">
              {String.raw`$\sum_{i=1}^n f(x_i^*)\Delta x$, der $[a,b]$ er delt i $n$ intervaller med bredde $\Delta x$ og $x_i^*$ er et punkt i hvert av dem.`}
            </Def>
            <Def term="Bestemt integral" cite="[IMAX3012.pdf, s. 14, Def. 0.10]">
              {String.raw`$\int_a^b f(x)\,dx:=\lim_{n\to\infty}\sum_{i=1}^n f(x_i^*)\Delta x$, for kontinuerlig $f$.`}
            </Def>
            <Def term="Analysens fundamentalteorem" cite="[IMAX3012.pdf, s. 14]">
              {String.raw`$\int_a^b f\,dx=F(b)-F(a)$ når $F'=f$.`}
            </Def>
            <Def term="Linearitet" cite="[IMAX3012.pdf, s. 14]">
              {String.raw`$\int(f+g)=\int f+\int g$ og $\int kf=k\int f$.`}
            </Def>
          </div>
        </Columns>

        <Columns>
          <Def term="Delvis integrasjon" cite="[IMAX3012.pdf, s. 15, Def. 0.11]">
            {String.raw`$\int \ve{f}\vf{g'}\,dx=\ve{f}\vf{g}-\int \ve{f'}\vf{g}\,dx$.`}
          </Def>
          <Def term="Substitusjon" cite="[IMAX3012.pdf, s. 15, Def. 0.12]">
            {String.raw`$\int f(u(x))u'(x)\,dx=\int f(u)\,du$.`}
          </Def>
        </Columns>

        <Columns>
          <Diagram title="Punkt i polar- og kartesiske koordinater" cite="[IMAX3012.pdf, s. 16, Figur 7]"
            caption={String.raw`Polaraksen langs positiv $x$-akse, $OP$ med lengde $\va{r}$, vinkelbuen $\vb{\theta}$, og polarnettet (grå sirkler og stråler) oppå det kartesiske systemet.`}>
            <PolarPointSketch />
          </Diagram>
          <div>
            <Def term={String.raw`Polarkoordinater $P[\va{r},\vb{\theta}]$`} cite="[IMAX3012.pdf, s. 16, Def. 0.13]">
              {String.raw`$\va{r}$ er avstanden fra origo, $\vb{\theta}$ er vinkelen fra polaraksen (positiv $x$-akse) målt mot klokka.`}
            </Def>
            <Def term="Ikke-entydighet" cite="[IMAX3012.pdf, s. 16]">
              {String.raw`$[r,\theta_1]=[r,\theta_2]$ hvis $\theta_1=\theta_2\pm2\pi n$, og $[-r,\theta]=[r,\theta+\pi]$.`}
            </Def>
            <Def term="Python-forkunnskaper" cite="[IMAX3012.pdf, s. 17; Forelesning1.pdf, lysbilde 18]">
              <><code>def</code>/<code>lambda</code>-funksjoner, NumPy, og et miljø som JupyterHub eller VS Code.</>
            </Def>
          </div>
        </Columns>

        <PolarTrace />
      </Section>

      <Section kind="equation" title="Formler">
        <Gap>kursmaterialet oppgir ingen enheter for dette temaet. Enhetskolonnen står derfor som «—».</Gap>
        <Eq id="bestemt" />
        <Eq id="delvis" />
        <Eq id="subst" />
        <Eq id="polar" />
        <Eq id="trig" />
        <Diagram title="Trig-tabell på enhetssirkelen" cite="[Formelark_Matte3.pdf, s. 2]"
            caption={String.raw`$(\cos x,\sin x)$ for $x=0,\tfrac\pi6,\tfrac\pi4,\tfrac\pi3,\tfrac\pi2,\pi,\tfrac{3\pi}2,2\pi$, slik tabellen i formelarket gir dem.`}>
          <UnitCircle />
        </Diagram>
      </Section>

      <Section kind="example" title="Eksempler">
        <Example
          title={String.raw`V2026-mai oppgave 3: hva slags kurve er $r=2\cos\theta$?`}
          cite="[26Kont_IMAx3012_LF.pdf, s. 2–3]"
          steps={[
            { title: 'Gang med r', body: String.raw`Multipliser med $\va{r}$ på begge sider: $\va{r}^2=2\va{r}\cos\vb{\theta}$.` },
            { title: 'Bytt til x og y', body: String.raw`Bytt ut med $\va{r}^2=\vc{x}^2+\vd{y}^2$ og $\vc{x}=\va{r}\cos\vb{\theta}$: $\vc{x}^2+\vd{y}^2=2\vc{x}$.` },
            { title: 'Fullfør kvadratet', body: String.raw`$x^2-2x+y^2=0\iff(x-1)^2+y^2=1$.` },
            { title: 'Svar', body: String.raw`En sirkel med sentrum $(1,0)$ og radius 1.` },
          ]}
        />
        <FadedExample
          title="H2025 oppgave 13c (delregning): substitusjon i et polarintegral"
          cite="[Høst2025_IMAA3012_LF.pdf, s. 13]"
          given={String.raw`Regn ut $\Phi_1=-2\pi\int_0^{\sqrt3}\big(4+e^{r^2/3}\big)r\,dr$.`}
          steps={[
            { body: String.raw`Del opp med linearitet: $\int_0^{\sqrt3}4r\,dr+\int_0^{\sqrt3}e^{r^2/3}r\,dr$.` },
            { body: String.raw`Regn ut det første leddet. Svar: $[2r^2]_0^{\sqrt3}=6$.`, hidden: true },
            { body: String.raw`Velg substitusjon for det andre leddet og finn $du$. Svar: $u=r^2$, $du=2r\,dr$, så $r\,dr=\tfrac12du$.`, hidden: true },
            { body: String.raw`Skift grensene. Svar: $r=0\to u=0$ og $r=\sqrt3\to u=3$.`, hidden: true },
            { body: String.raw`Regn ut $\tfrac12\int_0^3e^{u/3}\,du$. Svar: $\tfrac12\cdot3(e-1)=\tfrac32(e-1)$.`, hidden: true },
            { body: String.raw`Sett sammen: $\Phi_1=-2\pi\big(6+\tfrac32e-\tfrac32\big)=-\pi(9+3e)\approx-53.89$.` },
          ]}
        />
      </Section>

      <Section kind="trap" title="Eksamensfeller">
        <Trap title={String.raw`Negativ $r$ i polarkurver`} cite="[Forelesning28.pdf, Løsning 39]">
          {String.raw`For $r=\cos\theta$ er $r<0$ når $\theta\in(\tfrac\pi2,\tfrac{3\pi}2)$, og punktet havner på samme sirkel en gang til. En student som integrerer over $[0,2\pi]$ teller arealet to ganger ($\tfrac\pi2$ i stedet for $\tfrac\pi4$).`}
        </Trap>
        <Trap title={String.raw`$\theta=\tan^{-1}(y/x)$ gir feil kvadrant`} cite="[Formelark_Matte3.pdf, s. 4]">
          {String.raw`Formelarket advarer eksplisitt om at formelen er problematisk. Sjekk fortegnene til $x$ og $y$.`}
        </Trap>
        <Trap title="Glemme å skifte grenser ved substitusjon" cite="[Høst2025_IMAA3012_LF.pdf, s. 13]">
          {String.raw`I H2025 13c blir $r\in[0,\sqrt3]$ til $u\in[0,3]$.`}
        </Trap>
        <Trap title={String.raw`Integrere $\sin^2$ uten halvvinkelformel`} cite="[IMAX3012.pdf, s. 35; Formelark_Matte3.pdf, s. 2]">
          {String.raw`Bruk $\sin^2x=\tfrac{1-\cos2x}{2}$ fra formelarket, slik notatene gjør i Eks. 1.10.`}
        </Trap>
        <Trap title="Polarkoordinater er ikke entydige" cite="[IMAX3012.pdf, s. 16]">
          {String.raw`$[-r,\theta]=[r,\theta+\pi]$.`}
        </Trap>
      </Section>
    </>
  )
}
