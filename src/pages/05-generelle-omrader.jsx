import { useState } from 'react'
import {
  Section, MentalModel, Def, Eq, Example, FadedExample, Trap, Gap, Columns, Cite,
  Diagram, Svg, Arrow, Label, M, T, tone,
} from '../components'

// Variable colors (one role each, the whole page):
//   a = x (outer x-limits a, b)   b = y (outer y-limits c, d)
//   c = lower / left boundary curve (g₁, h₁)   d = upper / right boundary curve (g₂, h₂)
//   e = the strip (one slice you integrate along)

export const meta = {
  title: 'Dobbeltintegral over generelle områder – y-enkle/x-enkle områder og bytte av integrasjonsrekkefølge',
  topic: 'multiple-integraler',
  examWeight: {
    level: 'high',
    note: 'Grenser/bytte av rekkefølge på 3 av 4 sett: Prøve 2025 2 (x-enkelt), V2026-mai 11a (bytt dx og dy), V2026-feb 2 (variable grenser); også F27 oppg. 8, 19 og F28 oppg. 28, 37',
  },
  // PageLayout renders examTasks as plain text, so math is written in Unicode here.
  examTasks: [
    'Prøve 2025 task 2: området mellom y + x = 2 og x = y², skrevet som ∫∫ f dx dy. Svar: −2 ≤ y ≤ 1, y² ≤ x ≤ 2 − y. [25Prove_IMAx3012_LF.pdf, s. 1–2]',
    'V2026-mai task 11a: skisse og bytte av dx/dy i ∫₋₁¹ ∫_{x²}^2 1 dy dx, som gir to delintegraler. [26Kont_IMAx3012_LF.pdf, s. 7–8]',
    'V2026-feb task 2: ∫₀¹ ∫_x^{x³} (1/x) dy dx = −2/3. [26KontFebruar_IMAx3012_LF.pdf, s. 2]',
    'V2026-mai task 2 (tyngdepunkt, se side 12): området mellom x = y² og y = x², beskrevet som y-enkelt: 0 ≤ x ≤ 1, x² ≤ y ≤ √x. [26Kont_IMAx3012_LF.pdf, s. 2]',
  ],
  buildsOn: ['04-dobbeltintegral-rektangel'],
  usedIn: ['06-anvendelser-dobbeltintegral', '07-polarkoordinater-dobbeltintegral', '09-trippelintegraler-kartesisk', '13-numerisk-integrasjon', '22-greens-teorem'],
  sources: [
    '[IMAX3012.pdf, s. 24–27]',
    '[Forelesning2.pdf, lysbilde 13–18]',
    '[Forelesning27.pdf, Oppgave/Løsning 8, 19]',
    '[Forelesning28.pdf, Oppgave/Løsning 21d, 28, 37]',
    '[25Prove_IMAx3012_LF.pdf, s. 1–2]',
    '[26Kont_IMAx3012_LF.pdf, s. 2, 7–8]',
    '[26KontFebruar_IMAx3012_LF.pdf, s. 2]',
  ],
  questions: [
    { id: 'p1', kind: 'pretest',
      q: 'I et iterert integral, hvilket integral får de variable grensene?',
      a: 'Alltid det indre. [IMAX3012.pdf, s. 25; Forelesning2.pdf, lysbilde 14]' },
    { id: 'p2', kind: 'pretest',
      q: 'Hva er forskjellen på et y-enkelt og et x-enkelt område?',
      a: String.raw`Et y-enkelt område har $a\le x\le b$ og $g_1(x)\le y\le g_2(x)$ (vertikale snitt). Et x-enkelt område har $c\le y\le d$ og $h_1(y)\le x\le h_2(y)$ (horisontale snitt). [IMAX3012.pdf, s. 25]` },
    { id: 'p3', kind: 'pretest',
      q: 'Kan du bytte integrasjonsrekkefølge uten å endre grensene når området ikke er et rektangel?',
      a: 'Nei. Du må beskrive det samme området «fra den andre siden», med randkurvene løst for den andre variabelen. [Forelesning28.pdf, Løsning 28d]' },
    { id: 't1',
      q: String.raw`Skriv $\iint_Df\,dA$ med $dx\,dy$ for $D:\ 0\le x\le2,\ x^2\le y\le2x$.`,
      a: String.raw`$\int_0^4\int_{y/2}^{\sqrt y}f\,dx\,dy$. [Forelesning28.pdf, Løsning 28a]` },
    { id: 't2',
      q: String.raw`$D:\ 0\le x\le1,\ x^2\le y\le x$. Hvilket integral er riktig med $dx\,dy$?`,
      a: String.raw`$\int_0^1\int_y^{\sqrt y}f\,dx\,dy$, siden $y\le\sqrt y$ på $[0,1]$. Kontroll med $f=1$: begge rekkefølger gir $\tfrac16$. [Forelesning28.pdf, Løsning 37]` },
    { id: 't3',
      q: String.raw`Hvorfor kan du bytte rekkefølge «gratis» over et rektangel, men ikke over $x^2\le y\le2x$?`,
      a: 'Over et rektangel er grensene konstanter. Her avhenger de indre grensene av den ytre variabelen fordi randen er krum, så området må beskrives fra den andre siden. [Forelesning28.pdf, Løsning 28d]' },
    { id: 't4',
      q: String.raw`Hva er $\int_0^1\int_{x^2}^x(x+y)\,dy\,dx$?`,
      a: String.raw`$\tfrac3{20}$. [Forelesning27.pdf, Løsning 8]` },
    { id: 't5',
      q: String.raw`Avgjør fortegnet til $\iint_D(y-2x)\,dA$ over $D:\ x^2\le y\le2x$ uten å regne.`,
      a: String.raw`Negativt, fordi $y\le2x$ i hele $D$. [Forelesning28.pdf, Løsning 28b]` },
  ],
  equations: [
    {
      id: 'yenkel', label: 'Integral over y-enkelt område',
      tex: String.raw`\iint_D f\,dA=\int_{\va{a}}^{\va{b}}\int_{\vc{g_1(x)}}^{\vd{g_2(x)}}f(x,y)\,dy\,dx`,
      vars: [
        { sym: String.raw`\va{a},\va{b}`, desc: String.raw`konstante $x$-grenser`, unit: '—' },
        { sym: String.raw`\vc{g_1(x)},\vd{g_2(x)}`, desc: 'bunn- og toppkurve', unit: '—' },
      ],
      cite: '[IMAX3012.pdf, s. 25]',
      check: { status: 'verified', note: 'IMAX3012 s. 25, «Standard integrasjonsområder», identisk.' },
    },
    {
      id: 'xenkel', label: 'Integral over x-enkelt område',
      tex: String.raw`\iint_D f\,dA=\int_{\vb{c}}^{\vb{d}}\int_{\vc{h_1(y)}}^{\vd{h_2(y)}}f(x,y)\,dx\,dy`,
      vars: [
        { sym: String.raw`\vb{c},\vb{d}`, desc: String.raw`konstante $y$-grenser`, unit: '—' },
        { sym: String.raw`\vc{h_1(y)},\vd{h_2(y)}`, desc: 'venstre og høyre kurve', unit: '—' },
      ],
      cite: '[IMAX3012.pdf, s. 25]',
      check: { status: 'verified', note: 'IMAX3012 s. 25, «Standard integrasjonsområder», identisk.' },
    },
    {
      id: 'bytte', label: 'Bytte av integrasjonsrekkefølge (notatenes eksempel)',
      tex: String.raw`\int_0^3\int_{x^2}^9x^3e^{y^3}\,dy\,dx=\int_0^9\int_0^{\sqrt y}x^3e^{y^3}\,dx\,dy`,
      vars: [{ sym: String.raw`y=x^2`, desc: String.raw`randkurve, løst for $x$: $x=\sqrt y$`, unit: '—' }],
      note: String.raw`Høyresiden kan regnes ut fordi $x^3$ har en antiderivert. $e^{y^3}$ har ingen i $y$.`,
      cite: '[IMAX3012.pdf, s. 26; Forelesning2.pdf, lysbilde 17]',
      check: { status: 'verified', note: 'IMAX3012 s. 26, egenskap (c), identisk.' },
    },
    {
      id: 'additiv', label: 'Additivitet over regulært domene',
      tex: String.raw`\iint_D f\,dA=\sum_{i=1}^n\iint_{D_i}f\,dA,\qquad D=D_1\cup\dots\cup D_n`,
      vars: [{ sym: String.raw`D_i`, desc: 'ikke-overlappende delområder, hver x- og y-enkel', unit: '—' }],
      cite: '[IMAX3012.pdf, s. 26]',
      check: { status: 'verified', note: 'IMAX3012 s. 26, «Regulære domener», identisk.' },
    },
  ],
}

// ---- 2D coordinate frame -------------------------------------------------------
function frame({ w, h, x: [x0, x1], y: [y0, y1], pad = 22, equal = true }) {
  const sx0 = (w - 2 * pad) / (x1 - x0), sy0 = (h - 2 * pad) / (y1 - y0)
  const sx = equal ? Math.min(sx0, sy0) : sx0, sy = equal ? sx : sy0
  const ox = w / 2 - (sx * (x0 + x1)) / 2, oy = h / 2 + (sy * (y0 + y1)) / 2
  return { P: ([x, y]) => [ox + sx * x, oy - sy * y], x0, x1, y0, y1 }
}
const pts = (F, list) => list.map((p) => F.P(p).join(',')).join(' ')
const line = (t, extra = {}) => ({ fill: 'none', stroke: tone(t), strokeWidth: 2, ...extra })
const area = (t, pct = 16) => ({ fill: `color-mix(in srgb, ${tone(t)} ${pct}%, transparent)`, stroke: 'none' })
const samp = (f, a, b, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const t = a + ((b - a) * i) / n; return f(t) })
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
const Dot = ({ F, p, t = 'ink', r = 4.5 }) => { const [x, y] = F.P(p); return <circle cx={x} cy={y} r={r} style={{ fill: tone(t) }} /> }
const Txt = ({ F, p, children, t = 'ink', dx = 0, dy = 0, anchor = 'middle', size = 13 }) => {
  const [x, y] = F.P(p)
  return <Label x={x + dx} y={y + dy} t={t} anchor={anchor} size={size}>{children}</Label>
}

// ---- Visual 1: y-simple vs x-simple ---------------------------------------------
function TypeSketch({ kind }) {
  const F = frame({ w: 320, h: 270, x: [-0.3, 4.4], y: [-0.3, 3.6], pad: 14 })
  if (kind === 'y') {
    const g1 = (x) => 0.5 + 0.25 * Math.sin(1.4 * x) + 0.08 * x, g2 = (x) => 2.2 + 0.6 * Math.sin(0.9 * x + 0.4)
    const a = 0.8, b = 3.8, xs = 2.3
    const lo = samp((x) => [x, g1(x)], a, b), hi = samp((x) => [x, g2(x)], a, b)
    return (
      <Svg w={320} h={270} label="y-enkelt område mellom to kurver med en vertikal strimmel">
        <Axes2 F={F} />
        <polygon points={pts(F, [...lo, ...hi.slice().reverse()])} style={area('topic', 16)} />
        <polyline points={pts(F, [[a, g1(a)], [a, g2(a)]])} style={line('muted', { strokeWidth: 1.2 })} />
        <polyline points={pts(F, [[b, g1(b)], [b, g2(b)]])} style={line('muted', { strokeWidth: 1.2 })} />
        <polyline points={pts(F, lo)} style={line('var-c')} />
        <polyline points={pts(F, hi)} style={line('var-d')} />
        <polygon points={pts(F, [[xs - 0.08, g1(xs - 0.08)], [xs + 0.08, g1(xs + 0.08)], [xs + 0.08, g2(xs + 0.08)], [xs - 0.08, g2(xs - 0.08)]])} style={{ ...area('var-e', 55), stroke: tone('var-e') }} />
        <Txt F={F} p={[b, g1(b)]} t="var-c" dx={4} dy={16} anchor="start">y = g₁(x)</Txt>
        <Txt F={F} p={[b, g2(b)]} t="var-d" dx={-4} dy={-10} anchor="end">y = g₂(x)</Txt>
        <Txt F={F} p={[a, 0]} t="var-a" dy={17}>a</Txt>
        <Txt F={F} p={[b, 0]} t="var-a" dy={17}>b</Txt>
      </Svg>
    )
  }
  const h1 = (y) => 0.6 + 0.35 * Math.sin(1.6 * y), h2 = (y) => 3.2 + 0.5 * Math.sin(1.1 * y + 1)
  const c = 0.6, d = 3.2, ys = 1.9
  const le = samp((y) => [h1(y), y], c, d), ri = samp((y) => [h2(y), y], c, d)
  return (
    <Svg w={320} h={270} label="x-enkelt område mellom to kurver med en horisontal strimmel">
      <Axes2 F={F} />
      <polygon points={pts(F, [...le, ...ri.slice().reverse()])} style={area('topic', 16)} />
      <polyline points={pts(F, [[h1(c), c], [h2(c), c]])} style={line('muted', { strokeWidth: 1.2 })} />
      <polyline points={pts(F, [[h1(d), d], [h2(d), d]])} style={line('muted', { strokeWidth: 1.2 })} />
      <polyline points={pts(F, le)} style={line('var-c')} />
      <polyline points={pts(F, ri)} style={line('var-d')} />
      <polygon points={pts(F, [[h1(ys - 0.08), ys - 0.08], [h2(ys - 0.08), ys - 0.08], [h2(ys + 0.08), ys + 0.08], [h1(ys + 0.08), ys + 0.08]])} style={{ ...area('var-e', 55), stroke: tone('var-e') }} />
      <Txt F={F} p={[h1(d), d]} t="var-c" dx={14} dy={-8} anchor="start">x = h₁(y)</Txt>
      <Txt F={F} p={[h2(c), c]} t="var-d" dx={0} dy={18} anchor="middle">x = h₂(y)</Txt>
      <Txt F={F} p={[0, c]} t="var-b" dx={-7} dy={4} anchor="end">c</Txt>
      <Txt F={F} p={[0, d]} t="var-b" dx={-7} dy={4} anchor="end">d</Txt>
    </Svg>
  )
}

// ---- Visual 2: region between parabola and line (Prøve 2025 2) ---------------------
function ParabolaLine() {
  const F = frame({ w: 400, h: 330, x: [-1, 6], y: [-2.5, 2], pad: 14 })
  const par = samp((y) => [y * y, y], -2.4, 2.0), lin = samp((y) => [2 - y, y], -2.5, 2.0, 2)
  const reg = [...samp((y) => [y * y, y], -2, 1), ...samp((y) => [2 - y, y], 1, -2)]
  const strips = [-1.6, -1.0, -0.4, 0.2, 0.7]
  return (
    <Svg w={400} h={330} label="Område S mellom parabelen x = y² og linjen y + x = 2 med horisontale strimler">
      <Axes2 F={F} ticks={[[1, 0, '1'], [2, 0, '2'], [4, 0, '4'], [0, 1, '1'], [0, -2, '−2']]} />
      <polygon points={pts(F, reg)} style={area('topic', 16)} />
      {strips.map((y) => <polyline key={y} points={pts(F, [[y * y, y], [2 - y, y]])} style={line('var-e', { strokeWidth: 1.6 })} />)}
      <polyline points={pts(F, par)} style={line('var-c')} />
      <polyline points={pts(F, lin)} style={line('var-d')} />
      <Dot F={F} p={[1, 1]} /><Dot F={F} p={[4, -2]} />
      <Txt F={F} p={[1, 1]} dx={8} dy={-8} anchor="start">B = (1, 1)</Txt>
      <Txt F={F} p={[4, -2]} dx={8} dy={4} anchor="start">A = (4, −2)</Txt>
      <Txt F={F} p={[3.8, 1.95]} t="var-c" anchor="start" dy={4}>x = y²</Txt>
      <Txt F={F} p={[2.9, -0.9]} t="var-d" anchor="start" dx={6}>y + x = 2</Txt>
      <Txt F={F} p={[1.9, -0.7]} size={15}>S</Txt>
    </Svg>
  )
}

// ---- Visual 3: switching order gives two subregions (V2026-mai 11a) -----------------
function SplitRegion() {
  const F = frame({ w: 360, h: 300, x: [-1.6, 1.6], y: [-0.3, 2.5], pad: 14 })
  const par = samp((x) => [x, x * x], -1, 1)
  const lowBand = [...samp((x) => [x, x * x], -1, 1), [1, 1], [-1, 1]]
  return (
    <Svg w={360} h={300} label="Område mellom y = x² og y = 2 for −1 ≤ x ≤ 1, delt ved y = 1">
      <Axes2 F={F} ticks={[[-1, 0, '−1'], [1, 0, '1'], [0, 1, '1'], [0, 2, '2']]} />
      <polygon points={pts(F, lowBand)} style={area('topic', 30)} />
      <polygon points={pts(F, [[-1, 1], [1, 1], [1, 2], [-1, 2]])} style={area('topic', 14)} />
      <polyline points={pts(F, par)} style={line('var-c')} />
      <polyline points={pts(F, samp((x) => [x, x * x], -1.45, -1, 10))} style={line('var-c', { strokeWidth: 1, opacity: 0.5 })} />
      <polyline points={pts(F, samp((x) => [x, x * x], 1, 1.45, 10))} style={line('var-c', { strokeWidth: 1, opacity: 0.5 })} />
      <polyline points={pts(F, [[-1, 2], [1, 2]])} style={line('var-d')} />
      <polyline points={pts(F, [[-1, 1], [-1, 2]])} style={line('ink', { strokeWidth: 1.5 })} />
      <polyline points={pts(F, [[1, 1], [1, 2]])} style={line('ink', { strokeWidth: 1.5 })} />
      <polyline points={pts(F, [[-1.4, 1], [1.4, 1]])} style={line('ink', { strokeWidth: 1.5, strokeDasharray: '6 5' })} />
      <Txt F={F} p={[0, 1.5]} size={12}>−1 ≤ x ≤ 1</Txt>
      <Txt F={F} p={[0.55, 0.55]} size={12} anchor="start">−√y ≤ x ≤ √y</Txt>
      <Txt F={F} p={[1.05, 2]} t="var-d" anchor="start" dy={4}>y = 2</Txt>
      <Txt F={F} p={[-1.3, 1.9]} t="var-c" anchor="middle">y = x²</Txt>
      <Txt F={F} p={[1.42, 1]} anchor="start" dy={-4} size={12}>y = 1</Txt>
    </Svg>
  )
}

// ---- Visual 4: regular domain (annulus cut in four) ----------------------------------
function RegularDomain() {
  const F = frame({ w: 320, h: 300, x: [-2.3, 2.3], y: [-2.2, 2.2], pad: 10 })
  const ring = (a0, a1) => [...samp((a) => [2 * Math.cos(a), 2 * Math.sin(a)], a0, a1, 30), ...samp((a) => [Math.cos(a), Math.sin(a)], a1, a0, 30)]
  const q = [[0, Math.PI / 2], [Math.PI / 2, Math.PI], [Math.PI, 1.5 * Math.PI], [1.5 * Math.PI, 2 * Math.PI]]
  const shade = [14, 28, 42, 22]
  return (
    <Svg w={320} h={300} label="Ringformet område delt i fire biter med radielle kutt">
      {q.map(([a0, a1], i) => (
        <g key={i}>
          <polygon points={pts(F, ring(a0, a1))} style={{ ...area('topic', shade[i]), stroke: tone('topic'), strokeWidth: 1.5 }} />
          <Txt F={F} p={[1.5 * Math.cos((a0 + a1) / 2), 1.5 * Math.sin((a0 + a1) / 2)]} dy={-2} size={14}>D{'₁₂₃₄'[i]}</Txt>
          <Txt F={F} p={[1.5 * Math.cos((a0 + a1) / 2), 1.5 * Math.sin((a0 + a1) / 2)]} dy={13} size={10} t="muted">x- og y-enkel</Txt>
        </g>
      ))}
    </Svg>
  )
}

// ---- Interactive: x² ≤ y ≤ 2x, vertical or horizontal slices ---------------------------
function SliceExplorer() {
  const [mode, setMode] = useState('v')
  const [x, setX] = useState(1)
  const [y, setY] = useState(2)
  const F = frame({ w: 360, h: 400, x: [-0.4, 2.6], y: [-0.4, 4.6], pad: 14 })
  const lo = samp((t) => [t, t * t], 0, 2), hi = [[0, 0], [2, 4]]
  const reg = [...samp((t) => [t, 2 * t], 0, 2, 2), ...samp((t) => [t, t * t], 2, 0)]
  const v = mode === 'v'
  const tex = v
    ? String.raw`\int_{\va{0}}^{\va{2}}\int_{\vc{x^2}}^{\vd{2x}}f\,dy\,dx$$ $$x=${x.toFixed(2)}:\ \vc{${(x * x).toFixed(2)}}\le y\le\vd{${(2 * x).toFixed(2)}}`
    : String.raw`\int_{\vb{0}}^{\vb{4}}\int_{\vc{y/2}}^{\vd{\sqrt y}}f\,dx\,dy$$ $$y=${y.toFixed(2)}:\ \vc{${(y / 2).toFixed(2)}}\le x\le\vd{${Math.sqrt(y).toFixed(2)}}`
  return (
    <Diagram title={String.raw`Området $D:\ 0\le x\le2,\ x^2\le y\le2x$, sett fra to sider`}
      caption={String.raw`Kurvene $y=x^2$ og $y=2x$ møtes i $(0,0)$ og $(2,4)$. Med vertikale snitt går $y$ fra $\vc{x^2}$ til $\vd{2x}$; med horisontale snitt går $x$ fra $\vc{y/2}$ til $\vd{\sqrt y}$. Begge rekkefølger gir arealet $\tfrac43$.`}
      cite="[Forelesning28.pdf, Oppgave/Løsning 28]">
      <div style={{ width: '100%' }}>
        <div className="plot-controls">
          <label>
            <span className="plot-param">Snitt</span>
            <span style={{ display: 'flex', gap: 8 }}>
              <button type="button" className="btn" aria-pressed={v} onClick={() => setMode('v')} style={{ fontWeight: v ? 700 : 400 }}>vertikale snitt</button>
              <button type="button" className="btn" aria-pressed={!v} onClick={() => setMode('h')} style={{ fontWeight: !v ? 700 : 400 }}>horisontale snitt</button>
            </span>
          </label>
          {v ? (
            <label>
              <span className="plot-param"><M>{String.raw`\va{x}`}</M> = <strong>{x.toFixed(2)}</strong></span>
              <input type="range" min={0} max={2} step={0.01} value={x} onChange={(e) => setX(Number(e.target.value))} />
            </label>
          ) : (
            <label>
              <span className="plot-param"><M>{String.raw`\vb{y}`}</M> = <strong>{y.toFixed(2)}</strong></span>
              <input type="range" min={0} max={4} step={0.01} value={y} onChange={(e) => setY(Number(e.target.value))} />
            </label>
          )}
        </div>
        <Columns>
          <Svg w={360} h={400} label="Området mellom y = x² og y = 2x med en strimmel">
            <Axes2 F={F} ticks={[[1, 0, '1'], [2, 0, '2'], [0, 2, '2'], [0, 4, '4']]} />
            <polygon points={pts(F, reg)} style={area('topic', 18)} />
            {v
              ? <polyline points={pts(F, [[x, x * x], [x, 2 * x]])} style={line('var-e', { strokeWidth: 6, strokeLinecap: 'round' })} />
              : <polyline points={pts(F, [[y / 2, y], [Math.sqrt(y), y]])} style={line('var-e', { strokeWidth: 6, strokeLinecap: 'round' })} />}
            {v
              ? <polyline points={pts(F, [[x, 0], [x, x * x]])} style={line('muted', { strokeWidth: 1, strokeDasharray: '3 4' })} />
              : <polyline points={pts(F, [[0, y], [y / 2, y]])} style={line('muted', { strokeWidth: 1, strokeDasharray: '3 4' })} />}
            <polyline points={pts(F, lo)} style={line(v ? 'var-c' : 'var-d')} />
            <polyline points={pts(F, hi)} style={line(v ? 'var-d' : 'var-c')} />
            <Dot F={F} p={[0, 0]} /><Dot F={F} p={[2, 4]} />
            <Txt F={F} p={[2, 4]} dx={-8} dy={-4} anchor="end">(2, 4)</Txt>
            <Txt F={F} p={[1.9, 3.3]} t={v ? 'var-c' : 'var-d'} dx={6} anchor="start">{v ? 'y = x²' : 'x = √y'}</Txt>
            <Txt F={F} p={[0.9, 2.0]} t={v ? 'var-d' : 'var-c'} dx={-8} anchor="end">{v ? 'y = 2x' : 'x = y/2'}</Txt>
          </Svg>
          <div>
            <p><T text={'$$' + tex + '$$'} /></p>
            <p><T text={String.raw`Areal ($f=1$): $\tfrac43$ i begge rekkefølger.`} /></p>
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
      <Section kind="intuition" title="Strimler mellom to kurver">
        <MentalModel>
          <p><T text={String.raw`Et ikke-rektangulært område beskrives ved at én variabel går mellom konstanter, mens den andre går mellom to **kurver** som avhenger av den første.`} /> <C c="[IMAX3012.pdf, s. 24–25]" /></p>
          <p><T text={String.raw`For et y-enkelt område tar du vertikale strimler: for hver fast $\va{x}$ går $\vb{y}$ fra bunnkurven $\vc{g_1(x)}$ til toppkurven $\vd{g_2(x)}$. For et x-enkelt område tar du horisontale strimler: for hver fast $\vb{y}$ går $\va{x}$ fra venstre kurve til høyre kurve.`} /> <C c="[IMAX3012.pdf, s. 25, Figur 1.3]" /></p>
          <p>De ytterste grensene må være tall, fordi grensene til et integral bare kan avhenge av variabler som integreres lenger ute. <C c="[Forelesning28.pdf, Løsning 21d]" /></p>
          <p>Å bytte rekkefølge endrer ikke verdien, men kan gjøre en umulig integrand regnbar. Det krever at du tegner området og løser randkurvene for den andre variabelen. <C c="[IMAX3012.pdf, s. 26; Forelesning27.pdf, Løsning 19]" /></p>
          <p>Områder som verken er x- eller y-enkle deles opp i biter som er det (regulære domener), og delintegralene summeres. <C c="[IMAX3012.pdf, s. 26]" /></p>
        </MentalModel>
      </Section>

      <Section kind="definition" title="Begreper">
        <Diagram title="y-enkelt vs. x-enkelt" cite="[IMAX3012.pdf, s. 25, Figur 1.3; Forelesning2.pdf, lysbilde 15]"
          caption={String.raw`Venstre (Type 1): mellom $\vc{y=g_1(x)}$ og $\vd{y=g_2(x)}$ for $\va{a}\le x\le\va{b}$, med én **vertikal** strimmel. Høyre (Type 2): mellom $\vc{x=h_1(y)}$ og $\vd{x=h_2(y)}$ for $\vb{c}\le y\le\vb{d}$, med én **horisontal** strimmel.`}>
          <div style={{ width: '100%' }}>
            <Columns>
              <TypeSketch kind="y" />
              <TypeSketch kind="x" />
            </Columns>
          </div>
        </Diagram>
        <Columns>
          <Def term="y-enkelt område (Type 1)" cite="[IMAX3012.pdf, s. 25; Forelesning2.pdf, lysbilde 14]">
            {String.raw`$D=\{(x,y)\mid \va{a}\le x\le \va{b},\ \vc{g_1(x)}\le y\le \vd{g_2(x)}\}$, med $\iint_D f\,dA:=\int_{\va{a}}^{\va{b}}\int_{\vc{g_1(x)}}^{\vd{g_2(x)}}f\,dy\,dx$.`}
          </Def>
          <Def term="x-enkelt område (Type 2)" cite="[IMAX3012.pdf, s. 25; Forelesning2.pdf, lysbilde 14]">
            {String.raw`$D=\{(x,y)\mid \vb{c}\le y\le \vb{d},\ \vc{h_1(y)}\le x\le \vd{h_2(y)}\}$, med $\iint_D f\,dA:=\int_{\vb{c}}^{\vb{d}}\int_{\vc{h_1(y)}}^{\vd{h_2(y)}}f\,dx\,dy$.`}
          </Def>
        </Columns>
        <Columns>
          <Def term="Terminologi" cite="[IMAX3012.pdf, s. 25, fotnote]">
            {'Andre kilder sier Type 1/Type 2 (Type I/II). Notatene bruker y-enkelt/x-enkelt.'}
          </Def>
          <Def term="Regel for grenser" cite="[Forelesning28.pdf, Løsning 21d]">
            {'De ytterste grensene er alltid konstanter, og hver grense kan bare avhenge av variabler lenger ute.'}
          </Def>
        </Columns>

        <SliceExplorer />

        <Columns>
          <Def term="Linearitet" cite="[IMAX3012.pdf, s. 26; Forelesning2.pdf, lysbilde 16]">
            {String.raw`$\iint_D(f+cg)\,dA=\iint_D f\,dA+c\iint_D g\,dA$.`}
          </Def>
          <Def term="Additivitet" cite="[IMAX3012.pdf, s. 26]">
            {String.raw`$D=D_1\cup D_2$ uten felles punkter gir $\iint_D f=\iint_{D_1}f+\iint_{D_2}f$.`}
          </Def>
          <Def term="Bytte av integrasjonsrekkefølge" cite="[IMAX3012.pdf, s. 26; Forelesning2.pdf, lysbilde 16]">
            {'Endrer ikke verdien, men grensene må finnes på nytt. «Tegn alltid en figur!»'}
          </Def>
        </Columns>
        <Columns>
          <Diagram title="Regulært domene" cite="[IMAX3012.pdf, s. 27, Figur 1.4]"
            caption="Ringformet område med hull, delt i fire biter med radielle kutt. Hver bit er både x- og y-enkel.">
            <RegularDomain />
          </Diagram>
          <Def term="Regulært domene" cite="[IMAX3012.pdf, s. 26, Figur 1.4]">
            {'Kan deles i endelig mange ikke-overlappende delområder som hver er både x-enkle og y-enkle.'}
          </Def>
        </Columns>
      </Section>

      <Section kind="equation" title="Formler">
        <Gap>kursmaterialet oppgir ingen enheter for dette temaet. Enhetskolonnen står derfor som «—».</Gap>
        <Eq id="yenkel" />
        <Eq id="xenkel" />
        <Eq id="bytte" />
        <Eq id="additiv" />
      </Section>

      <Section kind="example" title="Eksempler">
        <Columns>
          <Example
            title={String.raw`V2026-mai oppgave 11a: bytt rekkefølge i $\int_{-1}^1\int_{x^2}^21\,dy\,dx$`}
            cite="[26Kont_IMAx3012_LF.pdf, s. 7–8]"
            steps={[
              { title: 'Les av området', body: String.raw`$-1\le x\le1$, og for hver $x$ går $y$ fra parabelen $\vc{y=x^2}$ opp til linjen $\vd{y=2}$.` },
              { title: 'Tegn', body: String.raw`Området ligger mellom parabelen og $y=2$, avskåret av de vertikale linjene $x=\pm1$. Parabelen treffer $x=\pm1$ i $y=1$.` },
              { title: 'Løs randkurvene for x', body: String.raw`$y=x^2\iff x=\pm\sqrt y$.` },
              { title: 'Del i to bånd', body: String.raw`For $0\le y\le1$ begrenses $x$ av parabelen: $-\sqrt y\le x\le\sqrt y$. For $1\le y\le2$ begrenses $x$ av de vertikale linjene: $-1\le x\le1$.` },
              { title: 'Svar', body: String.raw`$$\int_0^1\int_{-\sqrt y}^{\sqrt y}1\,dx\,dy+\int_1^2\int_{-1}^11\,dx\,dy$$` },
            ]}
          />
          <Diagram title="Bytte rekkefølge gir to delområder" cite="[26Kont_IMAx3012_LF.pdf, s. 7–8]"
            caption={String.raw`Under $y=2$ og over $y=x^2$ for $-1\le x\le1$, delt ved $y=1$ (stiplet). Under: $-\sqrt y\le x\le\sqrt y$. Over: $-1\le x\le1$.`}>
            <SplitRegion />
          </Diagram>
        </Columns>
        <FadedExample
          title={String.raw`Forelesning 27 oppg. 19: $I=\int_0^2\int_{y/2}^1e^{x^2}\,dx\,dy$`}
          cite="[Forelesning27.pdf, Oppgave/Løsning 19]"
          steps={[
            { body: String.raw`Beskriv og skisser området. Svar: $0\le y\le2$ og $\tfrac y2\le x\le1$. Det er trekanten med hjørner $(0,0)$, $(1,0)$ og $(1,2)$.`, hidden: true },
            { body: String.raw`Hvorfor bytte? $e^{x^2}$ har ingen elementær antiderivert i $x$.` },
            { body: String.raw`Skriv området med $x$ ytterst. Svar: $0\le x\le1$ og $0\le y\le2x$.`, hidden: true },
            { body: String.raw`Regn ut det indre integralet. Svar: $\int_0^{2x}e^{x^2}\,dy=2xe^{x^2}$.`, hidden: true },
            { body: String.raw`Regn ut det ytre integralet. Svar: $\int_0^12xe^{x^2}\,dx=\big[e^{x^2}\big]_0^1=e-1$.`, hidden: true },
          ]}
        />
        <Diagram title="Område mellom parabel og linje (Prøve 2025 oppg. 2)" cite="[25Prove_IMAx3012_LF.pdf, s. 1, Figur 1]"
          caption={String.raw`Parabelen $\vc{x=y^2}$ og linjen $\vd{y+x=2}$ krysser i $B=(1,1)$ og $A=(4,-2)$. Horisontale strimler fra $\vc{x=y^2}$ til $\vd{x=2-y}$, så $-2\le y\le1$, $y^2\le x\le2-y$.`}>
          <ParabolaLine />
        </Diagram>
      </Section>

      <Section kind="trap" title="Eksamensfeller">
        <Trap title="Variabel grense i det ytre integralet" cite="[Forelesning28.pdf, Løsning 21d, Løsning 37a]">
          {String.raw`$\int_0^1\int_x^{x^2}f\,dx\,dy$ gir ikke mening, fordi den indre grensen avhenger av $x$, som integreres innerst. Svaret ville blitt en funksjon og ikke et tall.`}
        </Trap>
        <Trap title="Grensene i feil rekkefølge" cite="[Forelesning28.pdf, Løsning 37]">
          {String.raw`$\int_x^{x^2}\dots dy$ med $x^2<x$ på $(0,1)$ gir motsatt fortegn. Med $f=1$ blir svaret $-\tfrac16$ i stedet for $\tfrac16$.`}
        </Trap>
        <Trap title="Negativt svar er ikke nødvendigvis feil" cite="[26KontFebruar_IMAx3012_LF.pdf, s. 2]">
          {String.raw`V2026-feb 2 har $\int_0^1\int_x^{x^3}\tfrac1x\,dy\,dx=-\tfrac23$, fordi $x^3<x$ på $(0,1)$.`}
        </Trap>
        <Trap title={String.raw`Forveksle $y^2\le x$ og $y\le x$`} cite="[Forelesning28.pdf, Løsning 37 (d)]">
          {String.raw`$y^2\le x$ er parabelen speilet om $y=x$, ikke linjen.`}
        </Trap>
        <Trap title="Glemme å dele området" cite="[26Kont_IMAx3012_LF.pdf, s. 8]">
          {String.raw`Når randen skifter karakter, som ved $y=1$ i V2026-mai 11a, trengs to integraler etter byttet.`}
        </Trap>
        <Trap title="Ikke tegne" cite="[Forelesning2.pdf, lysbilde 16; 26Kont_IMAx3012_LF.pdf, s. 7]">
          {'Notatene og forelesningen sier begge «Tegn alltid en figur!», og eksamensoppgavene ber eksplisitt om skisse.'}
        </Trap>
      </Section>
    </>
  )
}
