import { useState } from 'react'
import {
  Section, MentalModel, Def, Eq, Example, FadedExample, Trap, Gap, Columns, Cite,
  Diagram, Svg, Arrow, Label, M, T, tone,
} from '../components'

// Variable colors (one role each, the whole page):
//   a = u (new variable 1)   b = v (new variable 2)   e = Jacobian |∂(x,y)/∂(u,v)| (area stretch factor)

export const meta = {
  title: 'Variabelbytte i dobbeltintegraler – transformasjoner og Jacobideterminanten',
  topic: 'multiple-integraler',
  examWeight: {
    level: 'low',
    note: 'Generelt variabelbytte spurt direkte kun i Prøve 2025 4 (forskjøvet polar); Jacobi-ideen bærer polar/sylinder/kule (side 07, 10, 11) og flateareal (side 16); begrunnelse for faktoren r i F28 oppg. 27',
  },
  // PageLayout renders examTasks as plain text, so math is written in Unicode here.
  examTasks: [
    'Prøve 2025 task 4: finn S for den forskjøvne polartransformasjonen. Svar: 0 ≤ u ≤ 2, 0 ≤ v ≤ π. [25Prove_IMAx3012_LF.pdf, s. 4–5]',
    'Generelt variabelbytte (utover polar, sylinder og kule) er ikke spurt på de tre ordinære/kont-settene.',
  ],
  buildsOn: ['03-integrasjon-og-polar-repetisjon', '07-polarkoordinater-dobbeltintegral'],
  usedIn: ['10-sylinderkoordinater', '11-kulekoordinater', '16-flateintegraler'],
  sources: [
    '[IMAX3012.pdf, s. 37–40, 71–72]',
    '[Forelsening4.pdf, lysbilde 3–10]',
    '[Forelesning28.pdf, Løsning 27, 39]',
    '[25Prove_IMAx3012_LF.pdf, s. 4–5]',
  ],
  questions: [
    { id: 'p1', kind: 'pretest',
      q: 'Hvilken énvariabelregel er variabelbytte for dobbeltintegraler en generalisering av?',
      a: String.raw`Substitusjonsregelen $\int_a^bf(g(x))g'(x)\,dx=\int_c^df(u)\,du$. [IMAX3012.pdf, s. 37; Forelsening4.pdf, lysbilde 3]` },
    { id: 'p2', kind: 'pretest',
      q: 'Hva blir Jacobideterminanten for polarkoordinater?',
      a: String.raw`$\partial(x,y)/\partial(r,\theta)=r$. [IMAX3012.pdf, s. 38–39; Forelsening4.pdf, lysbilde 7]` },
    { id: 'p3', kind: 'pretest',
      q: String.raw`Hvis $\partial(u,v)/\partial(x,y)=3u^2v^2$, hva er $\partial(x,y)/\partial(u,v)$?`,
      a: String.raw`$1/(3u^2v^2)$. Inverse transformasjoner har inverse Jacobideterminanter. [IMAX3012.pdf, s. 39–40, Eks. 1.17]` },
    { id: 't1',
      q: String.raw`Finn arealet av området mellom $y=x^2$, $y=2x^2$, $x=y^2$, $x=3y^2$.`,
      a: String.raw`Med $u=y/x^2\in[1,2]$ og $v=x/y^2\in[1,3]$: $\iint\tfrac1{3u^2v^2}\,du\,dv=\tfrac13\cdot\tfrac12\cdot\tfrac23=\tfrac19$. [IMAX3012.pdf, s. 39–40, Eks. 1.17]` },
    { id: 't2',
      q: String.raw`Vis at Jacobideterminanten for polarkoordinater er $r$.`,
      a: String.raw`$\begin{vmatrix}\cos\theta&-r\sin\theta\\\sin\theta&r\cos\theta\end{vmatrix}=r\cos^2\theta+r\sin^2\theta=r$. [Forelsening4.pdf, lysbilde 7]` },
    { id: 't3',
      q: String.raw`Hvilken begrunnelse for faktoren $r$ i $dA=r\,dr\,d\theta$ er riktig: «$\partial(r,\theta)/\partial(x,y)=r$» eller «polarrektangelet har sider $\Delta r$ og $r\Delta\theta$»?`,
      a: String.raw`Den andre. $\partial(r,\theta)/\partial(x,y)=1/r$. [Forelesning28.pdf, Løsning 27]` },
    { id: 't4',
      q: 'Hvorfor gjør vi ofte transformasjonen slik at det nye området blir et rektangel?',
      a: 'Da blir grensene konstante og iterasjonen enkel. [IMAX3012.pdf, s. 39]' },
  ],
  equations: [
    {
      id: 'jac', label: 'Jacobideterminanten',
      tex: String.raw`\ve{\frac{\partial(x,y)}{\partial(u,v)}}=\begin{vmatrix}\dfrac{\partial x}{\partial \va{u}}&\dfrac{\partial x}{\partial \vb{v}}\\[2mm]\dfrac{\partial y}{\partial \va{u}}&\dfrac{\partial y}{\partial \vb{v}}\end{vmatrix}`,
      vars: [
        { sym: String.raw`x=g(\va{u},\vb{v}),\ y=h(\va{u},\vb{v})`, desc: 'transformasjonen', unit: '—' },
        { sym: String.raw`x_u,x_v,y_u,y_v`, desc: 'partiellderiverte', unit: '—' },
      ],
      cite: '[IMAX3012.pdf, s. 38, Def. 1.5]',
      check: { status: 'verified', note: 'IMAX3012 s. 38, Definisjon 1.5, identisk.' },
    },
    {
      id: 'bytte', label: 'Variabelbytte for dobbeltintegraler (1.7)',
      tex: String.raw`\iint_R f(x,y)\,dA=\iint_S f\big(g(\va{u},\vb{v}),h(\va{u},\vb{v})\big)\left|\ve{\frac{\partial(x,y)}{\partial(u,v)}}\right|d\va{u}\,d\vb{v}`,
      vars: [
        { sym: 'R', desc: String.raw`område i $xy$-planet`, unit: '—' },
        { sym: 'S', desc: String.raw`tilsvarende område i $uv$-planet`, unit: '—' },
        { sym: String.raw`\left|\ve{\partial(x,y)/\partial(u,v)}\right|`, desc: 'arealskaleringsfaktor', unit: '—' },
      ],
      note: String.raw`Forutsetter en én-til-én, kontinuerlig deriverbar transformasjon. I én variabel blir Jacobien bare $g'(x)$.`,
      cite: '[Forelsening4.pdf, lysbilde 6; IMAX3012.pdf, s. 38]',
      check: { status: 'mismatch', note: String.raw`Forelsening4 lysbilde 6 har absoluttverdien $\left|\partial(x,y)/\partial(u,v)\right|$, men skriver $dA$ i stedet for $du\,dv$ på høyresiden. IMAX3012 s. 38, lign. (1.7), har $du\,dv$, men **ingen** absoluttverdi rundt Jacobien.` },
    },
    {
      id: 'invers', label: 'Invers Jacobi',
      tex: String.raw`\ve{\frac{\partial(x,y)}{\partial(u,v)}}=\frac{1}{\partial(u,v)/\partial(x,y)}`,
      vars: [{ sym: String.raw`\partial(u,v)/\partial(x,y)`, desc: 'Jacobien til den inverse avbildningen', unit: '—' }],
      note: String.raw`Brukes når $u,v$ er gitt som funksjoner av $x,y$.`,
      cite: '[IMAX3012.pdf, s. 39–40]',
      check: { status: 'verified', note: 'IMAX3012 s. 40 (Eks. 1.17) inneholder relasjonen, men linjen har et gjentatt midtledd (se «Feil i kilden» under eksamensfeller).' },
    },
  ],
}

// ---- 2D frame -------------------------------------------------------------------
function frame({ w, h, x: [x0, x1], y: [y0, y1], pad = 16, equal = true }) {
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

// ---- Visual 1: S in the uv-plane maps to R in the xy-plane (schematic) -----------
const MAP = ([u, v]) => [0.6 + u * 0.9 + 0.25 * Math.sin(1.6 * v), 0.4 + v * 0.75 + 0.18 * u * u]
function MappingSketch() {
  const L = frame({ w: 260, h: 240, x: [-0.3, 2.6], y: [-0.3, 2.4] })
  const Rf = frame({ w: 280, h: 240, x: [-0.3, 3.3], y: [-0.3, 3.1] })
  const n = 5, U = 2, V = 2
  const gl = []
  for (let i = 0; i <= n; i++) { const u = (U * i) / n; gl.push(samp((v) => [u, v], 0, V, 20)) }
  for (let j = 0; j <= n; j++) { const v = (V * j) / n; gl.push(samp((u) => [u, v], 0, U, 20)) }
  const cell = [[0.8, 0.8], [1.2, 0.8], [1.2, 1.2], [0.8, 1.2]]
  const cellImg = [...samp((u) => [u, 0.8], 0.8, 1.2, 8), ...samp((v) => [1.2, v], 0.8, 1.2, 8), ...samp((u) => [u, 1.2], 1.2, 0.8, 8), ...samp((v) => [0.8, v], 1.2, 0.8, 8)].map(MAP)
  return (
    <div style={{ width: '100%' }}>
      <Columns>
        <Svg w={260} h={240} label="Rektangelet S i uv-planet med rutenett">
          <Axes2 F={L} xl="u" yl="v" />
          <polygon points={pts(L, [[0, 0], [U, 0], [U, V], [0, V]])} style={area('topic', 14)} />
          {gl.map((g, i) => <polyline key={i} points={pts(L, g)} style={line('topic', { strokeWidth: 1 })} />)}
          <polygon points={pts(L, cell)} style={{ ...area('var-e', 55), stroke: tone('var-e') }} />
          <Txt F={L} p={[1.0, 1.0]} dy={-22} t="var-e" size={12}>du dv</Txt>
          <Txt F={L} p={[1.0, 2.25]} size={14}>S</Txt>
        </Svg>
        <Svg w={280} h={240} label="Det krumme bildet R i xy-planet med deformerte ruter">
          <Axes2 F={Rf} />
          {gl.map((g, i) => <polyline key={i} points={pts(Rf, g.map(MAP))} style={line('topic', { strokeWidth: 1 })} />)}
          <polygon points={pts(Rf, cellImg)} style={{ ...area('var-e', 55), stroke: tone('var-e') }} />
          <Txt F={Rf} p={MAP([1.0, 1.2])} dy={-14} t="var-e" size={12}>areal ≈ |J| du dv</Txt>
          <Txt F={Rf} p={MAP([1.0, 2.0])} dy={-10} size={14}>R</Txt>
        </Svg>
      </Columns>
    </div>
  )
}

// ---- Interactive + visual 2: ellipse as stretched disk ------------------------------
function EllipseStretch() {
  const [a, setA] = useState(2)
  const [b, setB] = useState(1)
  const L = frame({ w: 240, h: 240, x: [-1.3, 1.3], y: [-1.3, 1.3] })
  const Rf = frame({ w: 360, h: 260, x: [-3.2, 3.2], y: [-3.2, 3.2] })
  const disk = samp((t) => [Math.cos(t), Math.sin(t)], 0, 2 * Math.PI, 90)
  const grid = []
  for (const c of [-0.5, 0, 0.5]) { const s = Math.sqrt(1 - c * c); grid.push([[c, -s], [c, s]], [[-s, c], [s, c]]) }
  return (
    <Diagram title="Ellipse som strukket disk"
      caption={String.raw`Enhetsdisken $\va{u}^2+\vb{v}^2<1$ (areal $\pi$) til venstre og ellipsen $x^2/a^2+y^2/b^2<1$ (areal $\pi ab$) til høyre, med $x=a\va{u}$, $y=b\vb{v}$ og $\ve{|J|=ab}$. Slider-området $[0.5,3]$ er valgt her, fordi kursmaterialet ikke gir tallverdier.`}
      cite="[IMAX3012.pdf, s. 39, Eks. 1.16; Forelsening4.pdf, lysbilde 8]">
      <div style={{ width: '100%' }}>
        <div className="plot-controls">
          <label><span className="plot-param"><M>a</M> = <strong>{a.toFixed(2)}</strong></span>
            <input type="range" min={0.5} max={3} step={0.01} value={a} onChange={(e) => setA(Number(e.target.value))} /></label>
          <label><span className="plot-param"><M>b</M> = <strong>{b.toFixed(2)}</strong></span>
            <input type="range" min={0.5} max={3} step={0.01} value={b} onChange={(e) => setB(Number(e.target.value))} /></label>
        </div>
        <p style={{ textAlign: 'center' }}><M>{String.raw`\ve{|J|}=ab=${(a * b).toFixed(2)},\qquad \text{Areal}=\pi ab=${(Math.PI * a * b).toFixed(3)}`}</M></p>
        <Columns>
          <Svg w={240} h={240} label="Enhetsdisken i uv-planet">
            <Axes2 F={L} xl="u" yl="v" />
            <polygon points={pts(L, disk)} style={{ ...area('topic', 22), stroke: tone('topic'), strokeWidth: 2 }} />
            {grid.map((g, i) => <polyline key={i} points={pts(L, g)} style={line('topic', { strokeWidth: 0.8 })} />)}
            <Txt F={L} p={[0, -1.15]} size={12}>areal π</Txt>
          </Svg>
          <Svg w={360} h={260} label="Ellipsen i xy-planet">
            <Axes2 F={Rf} />
            <polygon points={pts(Rf, disk.map(([u, v]) => [a * u, b * v]))} style={{ ...area('topic', 22), stroke: tone('topic'), strokeWidth: 2 }} />
            {grid.map((g, i) => <polyline key={i} points={pts(Rf, g.map(([u, v]) => [a * u, b * v]))} style={line('topic', { strokeWidth: 0.8 })} />)}
            <Txt F={Rf} p={[a, 0]} dx={4} dy={-6} anchor="start" size={12}>a</Txt>
            <Txt F={Rf} p={[0, b]} dx={6} dy={-6} anchor="start" size={12}>b</Txt>
          </Svg>
        </Columns>
      </div>
    </Diagram>
  )
}

// ---- Visual 3: region between four parabolas -----------------------------------------
function FourParabolas() {
  const F = frame({ w: 360, h: 320, x: [-0.58, 1.15], y: [-0.05, 1.0], pad: 18 })
  // Region: 1 ≤ y/x² ≤ 2, 1 ≤ x/y² ≤ 3. Boundary via the (u,v) rectangle: x = 1/(u^(2/3) v^(1/3)), y = 1/(u^(1/3) v^(2/3))
  const inv = ([u, v]) => [1 / (Math.cbrt(u * u) * Math.cbrt(v)), 1 / (Math.cbrt(u) * Math.cbrt(v * v))]
  const edge = [...samp((u) => [u, 1], 1, 2, 20), ...samp((v) => [2, v], 1, 3, 20), ...samp((u) => [u, 3], 2, 1, 20), ...samp((v) => [1, v], 3, 1, 20)].map(inv)
  const I = frame({ w: 104, h: 104, x: [0, 2.9], y: [0, 3.4], pad: 12 })
  return (
    <Svg w={360} h={320} label="Det krumme området D mellom fire parabler, og rektangelet i uv-planet">
      <Axes2 F={F} ticks={[[1, 0, '1'], [0, 1, '1']]} />
      <polyline points={pts(F, samp((x) => [x, x * x], 0, 1))} style={line('muted', { strokeWidth: 1.4 })} />
      <polyline points={pts(F, samp((x) => [x, 2 * x * x], 0, Math.SQRT1_2))} style={line('muted', { strokeWidth: 1.4 })} />
      <polyline points={pts(F, samp((y) => [y * y, y], 0, 1))} style={line('muted', { strokeWidth: 1.4 })} />
      <polyline points={pts(F, samp((y) => [3 * y * y, y], 0, 0.58))} style={line('muted', { strokeWidth: 1.4 })} />
      <polygon points={pts(F, edge)} style={{ ...area('topic', 45), stroke: tone('topic'), strokeWidth: 2 }} />
      <Txt F={F} p={[0.95, 0.9]} t="muted" anchor="end" size={11}>y = x²</Txt>
      <Txt F={F} p={[0.68, 0.93]} t="muted" anchor="end" size={11}>y = 2x²</Txt>
      <Txt F={F} p={[0.98, 0.99]} t="muted" anchor="start" dx={-10} dy={-6} size={11}>x = y²</Txt>
      <Txt F={F} p={[1.0, 0.58]} t="muted" anchor="end" size={11}>x = 3y²</Txt>
      <g transform="translate(8, 40)">
        <rect x={0} y={0} width={104} height={104} rx={6} style={{ fill: 'var(--surface)', stroke: tone('muted') }} />
        <Axes2 F={I} xl="u" yl="v" ticks={[[1, 0, '1'], [2, 0, '2'], [0, 1, '1'], [0, 3, '3']]} />
        <polygon points={pts(I, [[1, 1], [2, 1], [2, 3], [1, 3]])} style={{ ...area('topic', 45), stroke: tone('topic'), strokeWidth: 1.5 }} />
      </g>
    </Svg>
  )
}

// ---- Visual 4: shifted half disk (Prøve 2025 4) ---------------------------------------
function ShiftedHalfDisk() {
  const F = frame({ w: 340, h: 300, x: [-2.8, 2.8], y: [-0.4, 5.6] })
  const v = 1.0
  const P = [2 * Math.cos(v), 3 + 2 * Math.sin(v)]
  return (
    <Svg w={340} h={300} label="Sirkelen x² + (y−3)² = 4 med øvre halvdel skravert og nytt origo i (0,3)">
      <Axes2 F={F} ticks={[[2, 0, '2'], [-2, 0, '−2']]} />
      <polyline points={pts(F, samp((t) => [2 * Math.cos(t), 3 + 2 * Math.sin(t)], 0, 2 * Math.PI, 90))} style={line('muted', { strokeWidth: 1.5 })} />
      <polygon points={pts(F, samp((t) => [2 * Math.cos(t), 3 + 2 * Math.sin(t)], 0, Math.PI, 60))} style={{ ...area('topic', 30), stroke: tone('topic'), strokeWidth: 2 }} />
      <polyline points={pts(F, [[-2.6, 3], [2.6, 3]])} style={line('muted', { strokeWidth: 1, strokeDasharray: '4 4' })} />
      <polyline points={pts(F, [[0, 3], P])} style={line('var-a', { strokeWidth: 2.5 })} />
      <polyline points={pts(F, samp((t) => [0.5 * Math.cos(t), 3 + 0.5 * Math.sin(t)], 0, v, 20))} style={line('var-b', { strokeWidth: 2 })} />
      <circle cx={F.P([0, 3])[0]} cy={F.P([0, 3])[1]} r={4} style={{ fill: tone('ink') }} />
      <Txt F={F} p={[0, 3]} dx={-6} dy={16} anchor="end" size={12}>(0, 3)</Txt>
      <Txt F={F} p={[P[0] / 2, 3 + (P[1] - 3) / 2]} t="var-a" dx={-10} anchor="end">u</Txt>
      <Txt F={F} p={[0.6, 3.2]} t="var-b" anchor="start">v</Txt>
      <Txt F={F} p={[2.4, 3]} t="muted" dy={-6} anchor="start" size={11}>y = 3</Txt>
    </Svg>
  )
}

const C = ({ c }) => <Cite>{c}</Cite>

export default function Page() {
  return (
    <>
      <Section kind="intuition" title="Små ruter strekkes, og Jacobien måler hvor mye">
        <MentalModel>
          <p><T text={String.raw`En transformasjon $x=g(\va{u},\vb{v})$, $y=h(\va{u},\vb{v})$ flytter et område $S$ i $uv$-planet over på $R$ i $xy$-planet. Underveis blir små ruter $d\va{u}\,d\vb{v}$ strukket eller krympet.`} /> <C c="[IMAX3012.pdf, s. 38; Forelsening4.pdf, lysbilde 4]" /></p>
          <p><T text={String.raw`Jacobideterminanten er den lokale strekkfaktoren for areal, så du må gange integranden med den for å telle arealet riktig. Det er akkurat hvor $g'(x)$ kommer fra i én variabel.`} /> <C c="[Forelsening4.pdf, lysbilde 6]" /> <T text={String.raw`Polarkoordinater er bare ett spesialtilfelle, med faktor $r$.`} /> <C c="[Forelsening4.pdf, lysbilde 7]" /></p>
          <p><T text={String.raw`Trikset er å velge en transformasjon som gjør et vanskelig område til et rektangel, som en ellipse til en disk eller fire parabler til en boks. Ofte er det enklest å definere $\va{u},\vb{v}$ som funksjoner av $x,y$ og så invertere Jacobien.`} /> <C c="[IMAX3012.pdf, s. 39]" /></p>
        </MentalModel>
      </Section>

      <Section kind="definition" title="Begreper">
        <Diagram title={String.raw`$S$ i $uv$-planet avbildes på $R$ i $xy$-planet`} cite="[IMAX3012.pdf, s. 38; Forelsening4.pdf, lysbilde 4]"
          caption={String.raw`Skjematisk: rektangelet $S$ med rutenett (venstre) og det krumme bildet $R$ der rutene er deformerte (høyre). Én rute $d\va{u}\,d\vb{v}$ og bildet av den er fremhevet: areal $\approx\ve{|J|}\,du\,dv$.`}>
          <MappingSketch />
        </Diagram>
        <Columns>
          <Def term="Transformasjon" cite="[IMAX3012.pdf, s. 38, Def. 1.4; Forelsening4.pdf, lysbilde 4]">
            {String.raw`Et sett likninger $x=g(\va{u},\vb{v})$, $y=h(\va{u},\vb{v})$. $g,h$ antas kontinuerlig deriverbare, og man ønsker vanligvis at avbildningen er én-til-én (bijektiv) mellom $S$ og $R$.`}
          </Def>
          <Def term="Jacobideterminant" cite="[IMAX3012.pdf, s. 38, Def. 1.5; Forelsening4.pdf, lysbilde 5]">
            {String.raw`$\ve{\dfrac{\partial(x,y)}{\partial(u,v)}}=\begin{vmatrix}x_u&x_v\\y_u&y_v\end{vmatrix}$. Strekene betyr determinant.`}
          </Def>
        </Columns>
        <Columns>
          <Def term="Variabelbytteformelen (1.7)" cite="[Forelsening4.pdf, lysbilde 6; IMAX3012.pdf, s. 38]">
            {String.raw`$\iint_Rf\,dA=\iint_Sf(g,h)\left|\ve{\dfrac{\partial(x,y)}{\partial(u,v)}}\right|du\,dv$.`}
          </Def>
          <Def term="Invers Jacobi" cite="[IMAX3012.pdf, s. 39–40]">
            {String.raw`$\dfrac{\partial(x,y)}{\partial(u,v)}=1\Big/\dfrac{\partial(u,v)}{\partial(x,y)}$.`}
          </Def>
        </Columns>
        <Columns>
          <Def term="Sunnhetssjekk" cite="[Forelsening4.pdf, lysbilde 7]">
            {String.raw`Den generelle teorien gir nøyaktig samme $dA=r\,dr\,d\theta$ som det geometriske argumentet.`}
          </Def>
          <Def term="Kobling til flateintegraler" cite="[IMAX3012.pdf, s. 71–72]">
            {String.raw`$\|\mathbf{r}_u\times\mathbf{r}_v\|=\sqrt{\det(J^\top J)}$ er den naturlige generaliseringen av $|\partial(x,y)/\partial(u,v)|$ når avbildningen går fra 2D inn i 3D.`}
          </Def>
        </Columns>
        <Columns>
          <Diagram title="Område mellom fire parabler" cite="[IMAX3012.pdf, s. 39, Eks. 1.17; Forelsening4.pdf, lysbilde 9]"
            caption={String.raw`$y=x^2$, $y=2x^2$, $x=y^2$, $x=3y^2$ avgrenser det lille krumme området $D$. Innfelt: rektangelet $1\le\va{u}\le2$, $1\le\vb{v}\le3$ i $uv$-planet, med $u=y/x^2$, $v=x/y^2$.`}>
            <FourParabolas />
          </Diagram>
          <Diagram title="Forskjøvet halvdisk" cite="[25Prove_IMAx3012_LF.pdf, s. 5, Figur 2]"
            caption={String.raw`Sirkelen $x^2+(y-3)^2=4$ med øvre halvdel (over $y=3$) skravert. Nytt «origo» i $(0,3)$, med $\va{u}$ som radius og $\vb{v}$ som vinkel.`}>
            <ShiftedHalfDisk />
          </Diagram>
        </Columns>
      </Section>

      <Section kind="equation" title="Formler">
        <Gap>kursmaterialet oppgir ingen enheter for dette temaet. Enhetskolonnen står derfor som «—».</Gap>
        <Eq id="jac" />
        <Eq id="bytte" />
        <Eq id="invers" />
        <EllipseStretch />
        <Gap>{String.raw`kursmaterialet gir ingen konkrete tallverdier for $a,b$. Slider-området $[0.5,3]$ er valgt i siden.`}</Gap>
      </Section>

      <Section kind="example" title="Eksempler">
        <Example
          title={String.raw`Eks. 1.16: arealet av ellipsen $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}<1$`}
          cite="[IMAX3012.pdf, s. 39; Forelsening4.pdf, lysbilde 8]"
          steps={[
            { title: 'Velg transformasjon', body: String.raw`$x=a\va{u}$, $y=b\vb{v}$. Da er ellipsen $E$ bildet av enhetsdisken $D:\ u^2+v^2<1$ (én-til-én for $a,b>0$).` },
            { title: 'Jacobi', body: String.raw`$\ve{\dfrac{\partial(x,y)}{\partial(u,v)}}=\begin{vmatrix}a&0\\0&b\end{vmatrix}=ab$.` },
            { title: 'Variabelbytte', body: String.raw`$\text{Areal}(E)=\iint_E dx\,dy=\iint_D ab\,du\,dv=ab\cdot\text{Areal}(D)$.` },
            { title: 'Svar', body: String.raw`$ab\cdot\pi=\pi ab$.` },
          ]}
        />
        <FadedExample
          title={String.raw`Prøve 2025 oppgave 4: nytt integrasjonsområde for halvsirkelen innenfor $x^2+(y-3)^2=4$ over $y=3$`}
          cite="[25Prove_IMAx3012_LF.pdf, s. 4–5]"
          given={String.raw`Transformasjonen er $\mathbf{r}(u,v)=u\cos v\,\mathbf{i}+(u\sin v+3)\,\mathbf{j}$.`}
          steps={[
            { body: String.raw`Tolk transformasjonen: $x=\va{u}\cos\vb{v}$ og $y=\va{u}\sin\vb{v}+3$. Det er polarkoordinater med origo flyttet til $(0,3)$, der $u$ er radius og $v$ er vinkel.` },
            { body: String.raw`Sett inn i sirkellikningen. Hva blir randen? Svar: $u^2\cos^2v+u^2\sin^2v=4\Rightarrow u=2$.`, hidden: true },
            { body: String.raw`Hvilke $u$-verdier dekker innsiden? Svar: $0\le u\le2$.`, hidden: true },
            { body: String.raw`«Over linjen $y=3$» betyr $u\sin v\ge0$. Hvilke $v$? Svar: $0\le v\le\pi$.`, hidden: true },
            { body: String.raw`**Svar**: $S=\{(u,v)\mid0\le u\le2,\ 0\le v\le\pi\}$, alternativ (a).` },
            { body: String.raw`Hva blir $|\partial(x,y)/\partial(u,v)|$? Svar: $u$, samme som for vanlige polarkoordinater, fordi forskyvningen $+3$ forsvinner ved derivasjon.`, hidden: true },
          ]}
        />
      </Section>

      <Section kind="trap" title="Eksamensfeller">
        <Trap title="Feil retning på Jacobien" cite="[Forelesning28.pdf, Løsning 27 (a); IMAX3012.pdf, s. 39–40]">
          {String.raw`$\partial(r,\theta)/\partial(x,y)=1/r$, ikke $r$. Bruk alltid $\partial(\text{gamle})/\partial(\text{nye})$ i formelen, eller inverter.`}
        </Trap>
        <Trap title="Glemme absoluttverdien" cite="[Forelsening4.pdf, lysbilde 6–7]">
          {String.raw`Formelen bruker $\big|\partial(x,y)/\partial(u,v)\big|$. For polarkoordinater er $|r|=r$ fordi $r\ge0$.`}
        </Trap>
        <Trap title="Velge alternativ som bare «ser likt ut»" cite="[25Prove_IMAx3012_LF.pdf, s. 4–5]">
          {'I Prøve 4 er (c) bare sirkellikningen skrevet om i $u,v$, ikke det nye området. Sett transformasjonen inn i randlikningene.'}
        </Trap>
        <Trap title="Ikke-bijektiv transformasjon" cite="[IMAX3012.pdf, s. 38, fotnote; Forelesning28.pdf, Løsning 39b]">
          {String.raw`Hvis $S$ dekker $R$ flere ganger, telles arealet flere ganger, som $r=\cos\theta$ over $[0,2\pi]$.`}
        </Trap>
        <Trap title="Feil i kilden: Eks. 1.17" cite="[IMAX3012.pdf, s. 39–40]">
          {String.raw`I Eks. 1.17 står linjen «$\frac{\partial(x,y)}{\partial(u,v)}=\frac{1}{\partial(u,v)/\partial(x,y)}=\frac{\partial(x,y)}{\partial(u,v)}=\frac{1}{3u^2v^2}$», der midtleddet er en gjentakelse. Mellomregningen $3/(x^2y^2)\cdot\dots$ er også rotete. Riktig er $\partial(u,v)/\partial(x,y)=3/(x^2y^2)=3u^2v^2$ (fordi $uv=1/(xy)$), og dermed $\partial(x,y)/\partial(u,v)=1/(3u^2v^2)$.`}
        </Trap>
      </Section>
    </>
  )
}
