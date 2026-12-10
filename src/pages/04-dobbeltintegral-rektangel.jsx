import { useState } from 'react'
import {
  Section, MentalModel, Def, Eq, Example, FadedExample, Trap, Gap, Columns, Cite,
  Diagram, Svg, Arrow, Label, Mermaid, M, T, tone,
} from '../components'

// Variable colors (one role each, the whole page):
//   a = x (and its limits a, b)   b = y (and its limits c, d)   c = height f(x_i*, y_j*)
//   d = area element ΔA / dA      e = water height h            f = depth h − z

export const meta = {
  title: 'Dobbeltintegral over rektangel – Riemannsum og Fubinis teorem',
  topic: 'multiple-integraler',
  examWeight: {
    level: 'medium',
    note: 'Rektangelintegral spurt direkte i Prøve 2025 3b (dblquad) og som delsteg i V2026-mai 6 (etter Green); Fubini/iterasjon er grunnmuren i alle integraloppgaver',
  },
  // PageLayout renders examTasks as plain text, so math is written in Unicode here.
  examTasks: [
    'Prøve 2025 task 3b: ∫₀¹ ∫₋₁¹ sin⁴(x + y²) dy dx med scipy.dblquad. Svar ≈ 0.7471718459. [25Prove_IMAx3012_LF.pdf, s. 2–3]',
    'V2026-mai task 6: arbeidsintegral rundt kvadratet [−1, 1]², som via Green blir ∬_K (2x + 2y) dA = 0. [26Kont_IMAx3012_LF.pdf, s. 4]',
    'Prøve 2025 task 10 (trippel over boks, se side 09): Gauss gir 3·5·5·3 = 225. [25Prove_IMAx3012_LF.pdf, s. 21]',
  ],
  buildsOn: ['03-integrasjon-og-polar-repetisjon'],
  usedIn: ['05-generelle-omrader', '06-anvendelser-dobbeltintegral', '09-trippelintegraler-kartesisk', '13-numerisk-integrasjon', '20-konservative-felt-potensial', '22-greens-teorem'],
  sources: [
    '[IMAX3012.pdf, s. 18–24, 40–41, 91]',
    '[Formelark_Matte3.pdf, s. 3]',
    '[formelarkpython.py]',
    '[Forelesning1.pdf, lysbilde 20–24]',
    '[Forelesning2.pdf, lysbilde 3–12]',
    '[Forelesning27.pdf, Løsning 10]',
    '[25Prove_IMAx3012_LF.pdf, s. 2–3, 21]',
    '[26Kont_IMAx3012_LF.pdf, s. 4]',
  ],
  questions: [
    { id: 'p1', kind: 'pretest',
      q: 'Hvorfor har et dobbeltintegral to integraltegn?',
      a: String.raw`$xy$-planet har to retninger, så vi må integrere langs to variable. [IMAX3012.pdf, s. 19; Forelesning1.pdf, lysbilde 24]` },
    { id: 'p2', kind: 'pretest',
      q: String.raw`Spiller rekkefølgen $dx\,dy$ eller $dy\,dx$ noen rolle for verdien over et rektangel?`,
      a: 'Nei, ikke for verdien (Fubini). Men den ene rekkefølgen kan gi enklere regning. [IMAX3012.pdf, s. 22–23]' },
    { id: 'p3', kind: 'pretest',
      q: String.raw`Hva er $\int(x-ye^x)\,dx$?`,
      a: String.raw`$\tfrac12x^2-ye^x+h(y)$. «Konstanten» er en funksjon av den andre variabelen. [IMAX3012.pdf, s. 24, Eks. 1.3]` },
    { id: 't1',
      q: String.raw`Hva er $\int(2x\cos^2(y)+xy)\,dy$?`,
      a: String.raw`$xy+x\sin y\cos y+\tfrac12xy^2+g(x)$. [IMAX3012.pdf, s. 24, Eks. 1.3]` },
    { id: 't2',
      q: String.raw`Hvorfor kan du skrive $\iint_R xe^{x^2+y}\,dA$ som et produkt av to integraler, men ikke $\iint_D xe^{x^2+y}\,dA$ når $D$ er en trekant?`,
      a: 'Produktformelen krever et rektangel med konstante grenser. Med variable grenser er den indre grensen avhengig av den ytre variabelen. [IMAX3012.pdf, s. 23]' },
    { id: 't3',
      q: String.raw`Hvilket \`dblquad\`-kall integrerer $xy^2$ over $0\le x\le1$, $x^2\le y\le x$, og hva blir svaret?`,
      a: String.raw`\`dblquad(lambda y, x: x*y**2, 0, 1, lambda x: x**2, lambda x: x)\`, med svar $\tfrac1{40}=0.025$. [Forelesning27.pdf, Oppgave/Løsning 10]` },
    { id: 't4',
      q: 'Hvordan kommer det doble integralet inn i demningsproblemet?',
      a: String.raw`Trykket varierer med dybden, $p=k(h-z)$, så kraften på hvert lille $\Delta A$ er $k(h-z)\Delta A$. Summen over veggen gir $\iint_D k(h-z)\,dz\,dy$. [IMAX3012.pdf, s. 20–21]` },
  ],
  equations: [
    {
      id: 'riemann', label: 'Dobbeltintegral som grense av Riemannsum',
      tex: String.raw`\iint_R f(\va{x},\vb{y})\,\vd{dA}=\lim_{n,m\to\infty}\sum_{i=1}^n\sum_{j=1}^m \vc{f(x_i^*,y_j^*)}\,\vd{\Delta A}`,
      vars: [
        { sym: String.raw`R=[\va{a},\va{b}]\times[\vb{c},\vb{d}]`, desc: 'rektangulært område', unit: '—' },
        { sym: String.raw`(x_i^*,y_j^*)`, desc: String.raw`valgt punkt i rute $(i,j)$`, unit: '—' },
        { sym: String.raw`\vd{\Delta A}=\Delta x\Delta y`, desc: 'areal av én rute', unit: '—' },
      ],
      note: String.raw`**GAP:** ingen enheter oppgitt i det generelle tilfellet. Volum i fysisk forstand krever at $f$, $dx$, $dy$ har lengdeenhet og $f\ge0$.`,
      cite: '[IMAX3012.pdf, s. 22]',
      check: { status: 'verified', note: 'IMAX3012 s. 22, Definisjon 1.1 (med dA = dx dy), og s. 21 (n, m → ∞).' },
    },
    {
      id: 'fubini', label: 'Fubinis teorem',
      tex: String.raw`\iint_R f\,\vd{dA}=\int_{\va{a}}^{\va{b}}\!\left(\int_{\vb{c}}^{\vb{d}} f(\va{x},\vb{y})\,d\vb{y}\right)d\va{x}=\int_{\vb{c}}^{\vb{d}}\!\left(\int_{\va{a}}^{\va{b}} f(\va{x},\vb{y})\,d\va{x}\right)d\vb{y}`,
      vars: [
        { sym: String.raw`\va{a},\va{b}`, desc: String.raw`grenser for $x$`, unit: '—' },
        { sym: String.raw`\vb{c},\vb{d}`, desc: String.raw`grenser for $y$`, unit: '—' },
      ],
      note: String.raw`Krever at $f$ er kontinuerlig på $R$.`,
      cite: '[IMAX3012.pdf, s. 22, Teorem 1.1]',
      check: { status: 'verified', note: 'IMAX3012 s. 22, Teorem 1.1, identisk.' },
    },
    {
      id: 'produkt', label: 'Produktintegrand',
      tex: String.raw`\iint_R g(\va{x})h(\vb{y})\,\vd{dA}=\left(\int_{\va{a}}^{\va{b}} g(\va{x})\,d\va{x}\right)\left(\int_{\vb{c}}^{\vb{d}} h(\vb{y})\,d\vb{y}\right)`,
      vars: [{ sym: 'g,h', desc: 'funksjoner av én variabel', unit: '—' }],
      note: 'Bare over rektangel (konstante grenser).',
      cite: '[IMAX3012.pdf, s. 23]',
      check: { status: 'verified', note: 'IMAX3012 s. 23, identisk.' },
    },
    {
      id: 'demning', label: 'Kraft fra vanntrykk på demning',
      tex: String.raw`F=\iint_D k(\ve{h}-z)\,dz\,dy,\qquad k=\rho g`,
      vars: [
        { sym: 'k', desc: String.raw`proporsjonalitetskonstant, $=\rho g$ (enhet ikke oppgitt)`, unit: String.raw`\text{GAP}` },
        { sym: String.raw`\rho`, desc: 'massetetthet til vannet (enhet ikke oppgitt)', unit: String.raw`\text{GAP}` },
        { sym: 'g', desc: 'tyngdeakselerasjon', unit: String.raw`9.81\ \mathrm{m/s^2}` },
        { sym: String.raw`\ve{h}`, desc: 'vannhøyde (enhet ikke oppgitt)', unit: String.raw`\text{GAP}` },
        { sym: 'z', desc: 'høyde over bunnen (enhet ikke oppgitt)', unit: String.raw`\text{GAP}` },
        { sym: 'D', desc: String.raw`demningens utstrekning i $zy$-planet`, unit: '—' },
      ],
      note: String.raw`Trykket er $p=k\,d$ med dybde $\vf{d=h-z}$, og kraften på et lite areal er $\Delta F=k(\ve{h}-z)\vd{\Delta A}$.`,
      cite: '[IMAX3012.pdf, s. 19–21, fotnote 1]',
      check: { status: 'verified', note: String.raw`IMAX3012 s. 21 ($F=\iint_D k(h-z)\,dz\,dy$), s. 20 lign. (1.1) $p=kd$ og fotnote 1 ($k=\rho g$, $g=9.81\ \mathrm{m/s^2}$).` },
    },
  ],
}

// ---- 3D sketch helper: orthographic view, z up ---------------------------------
const AZ = 35, EL = 24
function view({ az = AZ, el = EL, s = 60, cx = 0, cy = 0 }) {
  const a = (az * Math.PI) / 180, e = (el * Math.PI) / 180
  return ([x, y, z]) => [
    cx + s * (-x * Math.sin(a) + y * Math.cos(a)),
    cy - s * (-x * Math.cos(a) * Math.sin(e) - y * Math.sin(a) * Math.sin(e) + z * Math.cos(e)),
  ]
}
function fitView({ az = AZ, el = EL, pts: list, w, h, pad = 24 }) {
  const q = list.map(view({ az, el, s: 1 }))
  const xs = q.map((p) => p[0]), ys = q.map((p) => p[1])
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]
  const s = Math.min((w - 2 * pad) / (x1 - x0 || 1), (h - 2 * pad) / (y1 - y0 || 1))
  return view({ az, el, s, cx: w / 2 - (s * (x0 + x1)) / 2, cy: h / 2 - (s * (y0 + y1)) / 2 })
}
const poly = (P, list) => list.map((p) => P(p).join(',')).join(' ')
const line = (t, extra = {}) => ({ fill: 'none', stroke: tone(t), strokeWidth: 1.5, ...extra })
const mix = (t, pct) => `color-mix(in srgb, ${tone(t)} ${pct}%, var(--surface))`
const depth = ([x, y, z]) => {
  const a = (AZ * Math.PI) / 180, e = (EL * Math.PI) / 180
  return x * Math.cos(a) * Math.cos(e) + y * Math.sin(a) * Math.cos(e) + z * Math.sin(e)
}

const hf = (x, y) => 2 - x * x - y * y
const BOX = [[-1, -1, 0], [1, -1, 0], [1, 1, 0], [-1, 1, 0], [-1, -1, 2], [1, 1, 2], [1, -1, 2], [-1, 1, 2]]
const W = 460, H = 360
const PV = fitView({ w: W, h: H, pts: [...BOX, [-1.35, 0, 0], [0, 1.35, 0], [0, 0, 2.5]] })

function Axes3({ P }) {
  const ax = [[[-1, -1, 0], [1.35, -1, 0], 'x'], [[-1, -1, 0], [-1, 1.35, 0], 'y'], [[-1, -1, 0], [-1, -1, 2.45], 'h(x, y)']]
  return ax.map(([a, b, l]) => {
    const [x1, y1] = P(a), [x2, y2] = P(b)
    return <g key={l}><Arrow x1={x1} y1={y1} x2={x2} y2={y2} t="muted" head={8} /><Label x={x2 + 6} y={y2 - 4} t="muted" anchor="start" size={13}>{l}</Label></g>
  })
}

// ---- Visual 1: volume under h = 2 − x² − y² ---------------------------------------
function SurfaceSketch() {
  const N = 14
  const cells = []
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
    const x0 = -1 + (2 * i) / N, x1 = x0 + 2 / N, y0 = -1 + (2 * j) / N, y1 = y0 + 2 / N
    const q = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(([x, y]) => [x, y, hf(x, y)])
    const zc = hf((x0 + x1) / 2, (y0 + y1) / 2)
    cells.push({ q, d: depth([(x0 + x1) / 2, (y0 + y1) / 2, zc]), zc })
  }
  cells.sort((a, b) => a.d - b.d)
  return (
    <Svg w={W} h={H} label="Grafen til h(x,y) = 2 − x² − y² over kvadratet [−1,1]×[−1,1]">
      <polygon points={poly(PV, BOX.slice(0, 4))} style={{ fill: mix('muted', 12), stroke: tone('muted'), strokeWidth: 1 }} />
      <Axes3 P={PV} />
      {cells.map((c, i) => (
        <polygon key={i} points={poly(PV, c.q)} style={{ fill: mix('topic', 18 + 40 * (c.zc / 2)), stroke: tone('topic'), strokeWidth: 0.5 }} />
      ))}
    </Svg>
  )
}

// ---- Interactive + visual 2: Riemann columns ----------------------------------------
function RiemannColumns() {
  const [n, setN] = useState(4)
  const dx = 2 / n
  const cols = []
  let sum = 0
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const x0 = -1 + i * dx, y0 = -1 + j * dx
    const z = hf(x0 + dx / 2, y0 + dx / 2)
    sum += z * dx * dx
    cols.push({ i, j, x0, y0, z, d: depth([x0 + dx / 2, y0 + dx / 2, z / 2]) })
  }
  cols.sort((a, b) => a.d - b.d)
  const hi = { i: n - 1, j: Math.floor(n / 2) }
  const box = ({ x0, y0, z, i, j }) => {
    const x1 = x0 + dx, y1 = y0 + dx
    const isHi = i === hi.i && j === hi.j
    const t = isHi ? 'var-c' : 'topic'
    const sw = n > 16 ? 0.3 : 0.8
    return (
      <g key={`${i}-${j}`}>
        <polygon points={poly(PV, [[x1, y0, 0], [x1, y1, 0], [x1, y1, z], [x1, y0, z]])} style={{ fill: mix(t, 45), stroke: tone(t), strokeWidth: sw }} />
        <polygon points={poly(PV, [[x0, y1, 0], [x1, y1, 0], [x1, y1, z], [x0, y1, z]])} style={{ fill: mix(t, 30), stroke: tone(t), strokeWidth: sw }} />
        <polygon points={poly(PV, [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]])} style={{ fill: mix(t, 18), stroke: tone(t), strokeWidth: sw }} />
      </g>
    )
  }
  const h = cols.find((c) => c.i === hi.i && c.j === hi.j)
  const lab = PV([h.x0 + dx, h.y0, h.z])
  return (
    <Diagram title={String.raw`Dobbel Riemannsum for $h(x,y)=2-(x^2+y^2)$ over $[-1,1]^2$`}
      caption={String.raw`Slider: antall ruter $n=m\in\{1,\dots,30\}$. Hver søyle har grunnflate $\vd{\Delta A}=\Delta x\,\Delta y$ og høyde $\vc{f(x_i^*,y_j^*)}$ (her midtpunktet), så $\Delta V_{ij}=f(x_i^*,y_j^*)\Delta x\Delta y$. Én søyle er fremhevet. Eksakt verdi $16/3\approx5.333$; midtpunktregelen gir $6.0000$ ($n=2$), $5.3750$ ($n=8$), $5.3359$ ($n=32$), $5.3335$ ($n=128$).`}
      cite="[IMAX3012.pdf, s. 18–19, 40–41, Figur 1.11–1.12; Forelsening4.pdf, lysbilde 16]">
      <div style={{ width: '100%' }}>
        <div className="plot-controls">
          <label>
            <span className="plot-param"><M>{String.raw`n=m`}</M> = <strong>{n}</strong> → <M>{String.raw`\sum\sum f\,\Delta A=${sum.toFixed(4)}`}</M> (eksakt <M>{String.raw`16/3\approx5.3333`}</M>)</span>
            <input type="range" min={1} max={30} step={1} value={n} onChange={(e) => setN(Number(e.target.value))} />
          </label>
        </div>
        <Svg w={W} h={H} label="Søyler over et gitter av ruter under flaten h(x,y)">
          <polygon points={poly(PV, BOX.slice(0, 4))} style={{ fill: mix('muted', 12), stroke: tone('muted'), strokeWidth: 1 }} />
          <Axes3 P={PV} />
          {cols.map(box)}
          <line x1={lab[0]} y1={lab[1]} x2={W - 150} y2={48} style={line('var-c', { strokeWidth: 1, strokeDasharray: '3 3' })} />
          <Label x={W - 150} y={40} t="var-c" anchor="middle" size={13}>ΔVᵢⱼ = f(xᵢ*, yⱼ*) Δx Δy</Label>
        </Svg>
      </div>
    </Diagram>
  )
}

// ---- Visual 3: water pressure on a dam ----------------------------------------------
function DamSketch() {
  const wx = 300, base = 270, top = 60, hy = 90, zA = 200, dA = 26
  return (
    <Svg w={470} h={310} label="Reservoar med vannhøyde h, et lite areal ΔA på veggen i høyde z, og trykkpil">
      <rect x={30} y={hy} width={wx - 30} height={base - hy} style={{ fill: mix('topic', 22), stroke: 'none' }} />
      <line x1={30} y1={hy} x2={wx} y2={hy} style={line('topic', { strokeWidth: 2 })} />
      <polygon points={`${wx},${top} ${wx + 30},${top} ${wx + 90},${base} ${wx},${base}`} style={{ fill: mix('muted', 30), stroke: tone('ink'), strokeWidth: 2 }} />
      <line x1={20} y1={base} x2={420} y2={base} style={line('ink', { strokeWidth: 2 })} />
      <rect x={wx - 8} y={zA - dA / 2} width={8} height={dA} style={{ fill: tone('var-d') }} />
      <Label x={wx + 16} y={zA + 5} t="var-d" anchor="start" size={14}>ΔA</Label>
      <Arrow x1={wx - 110} y1={zA} x2={wx - 12} y2={zA} t="topic" />
      <Label x={wx - 112} y={zA - 10} t="topic" anchor="start" size={13}>p = k d</Label>
      <line x1={60} y1={base} x2={60} y2={hy} style={line('var-e', { strokeWidth: 2 })} />
      <Label x={52} y={(base + hy) / 2} t="var-e" anchor="end" size={14}>h</Label>
      <line x1={150} y1={base} x2={150} y2={zA} style={line('ink', { strokeWidth: 1.5, strokeDasharray: '4 4' })} />
      <Label x={156} y={(base + zA) / 2 + 4} anchor="start" size={14}>z</Label>
      <line x1={110} y1={hy} x2={110} y2={zA} style={line('var-f', { strokeWidth: 2.5 })} />
      <Label x={104} y={(hy + zA) / 2 + 4} t="var-f" anchor="end" size={14}>d = h − z</Label>
      <line x1={100} y1={zA} x2={wx} y2={zA} style={line('muted', { strokeWidth: 1, strokeDasharray: '2 4' })} />
      <Label x={wx + 50} y={top - 10} t="muted" size={13}>demning</Label>
      <Label x={110} y={hy - 10} t="topic" size={13}>vannflate</Label>
      <Label x={wx + 100} y={base - 30} anchor="start" size={13}>F = p · A</Label>
    </Svg>
  )
}

const ITER_CHART = `flowchart TD
  A["Indre integral:<br/>hold x fast,<br/>integrer over y"] --> B["Resultat:<br/>en funksjon av x"]
  B --> C["Ytre integral:<br/>integrer over x"]
  C --> D["Et tall"]
  S["Som partiellderivasjon:<br/>den andre variabelen<br/>er en konstant"] -.- A`

const C = ({ c }) => <Cite>{c}</Cite>

export default function Page() {
  return (
    <>
      <Section kind="intuition" title="Søyler under en flate, én variabel om gangen">
        <MentalModel>
          <p><T text={String.raw`Del rektangelet $R=[\va{a},\va{b}]\times[\vb{c},\vb{d}]$ i små ruter med areal $\vd{\Delta A}=\Delta x\,\Delta y$. Over hver rute står en søyle med høyde $\vc{f(x_i^*,y_j^*)}$, og summen av søylevolumene er en dobbel Riemannsum. Når rutene krymper mot null, får du volumet under grafen.`} /> <C c="[IMAX3012.pdf, s. 19, 21–22; Forelesning2.pdf, lysbilde 6]" /></p>
          <p>Grenseverdien er ubrukelig for hånd, men Fubinis teorem sier at du kan integrere én variabel om gangen og holde den andre konstant, akkurat som ved partiellderivasjon. <C c="[IMAX3012.pdf, s. 22–23; Forelesning2.pdf, lysbilde 9–10]" /></p>
          <p><T text={String.raw`Hvis integranden er et produkt $g(\va{x})h(\vb{y})$, faller integralet helt fra hverandre i to énvariabelintegraler.`} /> <C c="[IMAX3012.pdf, s. 23; Forelesning2.pdf, lysbilde 12]" /></p>
          <p><T text={String.raw`Samme idé, en sum av $f\cdot\vd{\Delta A}$, gir også fysiske størrelser som kraften av vanntrykk på en demning.`} /> <C c="[IMAX3012.pdf, s. 19–21; Forelesning2.pdf, lysbilde 3–4]" /></p>
        </MentalModel>
      </Section>

      <Section kind="definition" title="Begreper">
        <Columns>
          <Diagram title="Volum under en flate" cite="[IMAX3012.pdf, s. 18, Figur 1.1; Forelesning1.pdf, lysbilde 22]"
            caption={String.raw`Grafen til $h(x,y)=2-x^2-y^2$ over $[-1,1]\times[-1,1]$, $z\in[0,2]$. Mørkere farge = høyere verdi.`}>
            <SurfaceSketch />
          </Diagram>
          <div>
            <Def term="Dobbel Riemannsum" cite="[IMAX3012.pdf, s. 21]">
              {String.raw`$\sum_{i=1}^n\sum_{j=1}^m \vc{f(x_i^*,y_j^*)}\vd{\Delta A}$.`}
            </Def>
            <Def term="Dobbeltintegral over rektangel" cite="[IMAX3012.pdf, s. 22, Def. 1.1; Forelesning2.pdf, lysbilde 7]">
              {String.raw`$\iint_R f\,\vd{dA}:=\lim_{n,m\to\infty}\sum_i\sum_j \vc{f(x_i^*,y_j^*)}\vd{\Delta A}$. Området står under integraltegnet, og det er ingen grenser på tegnene.`}
            </Def>
            <Def term="Differensialareal" cite="[IMAX3012.pdf, s. 22]">
              {String.raw`$\vd{dA}=d\va{x}\,d\vb{y}$.`}
            </Def>
            <Def term="Volumtolkning" cite="[IMAX3012.pdf, s. 22; Forelesning2.pdf, lysbilde 8]">
              {String.raw`$\iint_R f\,dA$ er volumet under grafen **hvis** $f\ge0$. Bytter $f$ fortegn, må området deles og absoluttverdiene av delintegralene summeres.`}
            </Def>
          </div>
        </Columns>

        <RiemannColumns />

        <Columns>
          <Mermaid title="Iterasjon som «skiver»" cite="[Forelesning2.pdf, lysbilde 10]" chart={ITER_CHART}
            caption="Indre integral gir en funksjon av den ytre variabelen; ytre integral gir et tall." />
          <div>
            <Def term="Itererte integraler" cite="[IMAX3012.pdf, s. 22–23]">
              {String.raw`$\int_{\va{a}}^{\va{b}}\!\int_{\vb{c}}^{\vb{d}} f\,d\vb{y}\,d\va{x}$. De indre grensene hører til det indre differensialet.`}
            </Def>
            <Def term="Fubinis teorem" cite="[IMAX3012.pdf, s. 22, Teorem 1.1]">
              {String.raw`For kontinuerlig $f$ på $R$ er begge integrasjonsrekkefølgene like.`}
            </Def>
            <Def term="Produktfunksjon" cite="[IMAX3012.pdf, s. 23]">
              {String.raw`$f(x,y)=g(x)h(y)$ gir $\iint_R f\,dA=\big(\int_a^b g\,dx\big)\big(\int_c^d h\,dy\big)$.`}
            </Def>
            <Def term="Ubestemt integral i én variabel" cite="[IMAX3012.pdf, s. 24, Eks. 1.3]">
              {'Den andre variabelen er konstant, og integrasjonskonstanten blir en funksjon av den.'}
            </Def>
          </div>
        </Columns>

        <Diagram title="Vanntrykk på demning" cite="[IMAX3012.pdf, s. 20, Figur 1.2; Forelesning2.pdf, lysbilde 3]"
          caption={String.raw`Reservoar med vannhøyde $\ve{h}$, et lite areal $\vd{\Delta A}$ på veggen i høyde $z$, dybden $\vf{h-z}$ og trykkpilen mot veggen. $p=kd$ og $F=p\cdot A$.`}>
          <DamSketch />
        </Diagram>
      </Section>

      <Section kind="equation" title="Formler">
        <Eq id="riemann" />
        <Eq id="fubini" />
        <Eq id="produkt" />
        <Eq id="demning" />
        <Gap>{String.raw`enhetene for $k$, $\rho$, $h$ og $z$ i demningsformelen er ikke oppgitt i kursmaterialet (bare $g=9.81\ \mathrm{m/s^2}$).`}</Gap>
      </Section>

      <Section kind="example" title="Eksempler">
        <Example
          title={String.raw`Eks. 1.2: $\iint_R xe^{x^2+y}\,dA$, $R=[-1,0]\times[0,1]$`}
          cite="[IMAX3012.pdf, s. 24]"
          steps={[
            { title: 'Skriv som produkt', body: String.raw`$e^{x^2+y}=e^{x^2}e^y$, så $f=\big(xe^{x^2}\big)\big(e^y\big)$.` },
            { title: 'Del opp', body: String.raw`$\left(\int_{-1}^0xe^{x^2}\,dx\right)\left(\int_0^1e^y\,dy\right)$.` },
            { title: 'Første faktor', body: String.raw`$\left[\tfrac12e^{x^2}\right]_{-1}^0=\tfrac12(1-e)$.` },
            { title: 'Andre faktor', body: String.raw`$[e^y]_0^1=e-1$.` },
            { title: 'Produkt', body: String.raw`$\tfrac12(1-e)(e-1)=-\tfrac12(e-1)^2\approx-1.4762$.` },
          ]}
        />
        <FadedExample
          title={String.raw`V2026-mai oppgave 6 (delsteg): $\iint_K(2x+2y)\,dA$, $K=[-1,1]\times[-1,1]$`}
          cite="[26Kont_IMAx3012_LF.pdf, s. 4]"
          given="Integralet oppstår når arbeidsintegralet rundt kvadratet gjøres om med Greens teorem."
          steps={[
            { body: String.raw`Skriv som iterert integral: $\int_{-1}^1\int_{-1}^1(2x+2y)\,dx\,dy$.` },
            { body: String.raw`Indre integral, med $y$ holdt konstant. Svar: $\big[x^2+2xy\big]_{x=-1}^{x=1}=(1+2y)-(1-2y)=4y$.`, hidden: true },
            { body: String.raw`Ytre integral. Svar: $\int_{-1}^14y\,dy=0$.`, hidden: true },
            { body: String.raw`Kunne du sett svaret uten å regne? Svar: ja. Både $x$ og $y$ er odde over et område som er symmetrisk om origo, så bidragene kansellerer.`, hidden: true },
          ]}
        />
        <Trap title="Feil i kilden (LF V2026-mai 6)" cite="[26Kont_IMAx3012_LF.pdf, s. 4]">
          {String.raw`I LF-en mangler $dy$ og et likhetstegn mellom $\int_{-1}^1[x^2+2xy]_{-1}^1\,dy$ og $\int_{-1}^14y\,dy$. Regningen og svaret (0) er likevel riktig.`}
        </Trap>
      </Section>

      <Section kind="trap" title="Eksamensfeller">
        <Trap title="Volum er ikke alltid integralet" cite="[IMAX3012.pdf, s. 22; Formelark_Matte3.pdf, s. 3]">
          {String.raw`Hvis $f$ bytter fortegn, gir $\iint f\,dA$ **orientert** volum og ikke fysisk volum.`}
        </Trap>
        <Trap title="Integrasjonskonstanten er en funksjon" cite="[IMAX3012.pdf, s. 24, 91]">
          {String.raw`$\int(\dots)\,dy=\dots+g(x)$, ikke $+C$. Dette blir avgjørende når du skal finne potensialfunksjoner (side 20).`}
        </Trap>
        <Trap title="Produktregelen for integraler gjelder bare med konstante grenser" cite="[IMAX3012.pdf, s. 23]">
          {String.raw`Over ikke-rektangulære områder kan du ikke splitte $g(x)h(y)$.`}
        </Trap>
        <Trap title="dblquad-rekkefølgen" cite="[Forelesning27.pdf, Løsning 10; formelarkpython.py]">
          <>Funksjonen må være <code>lambda y, x: ...</code> (indre variabel først), og de ytre grensene gis før de indre. <code>lambda x, y</code> gir stille feil svar.</>
        </Trap>
        <Trap title="Fubini krever kontinuitet" cite="[IMAX3012.pdf, s. 23]">
          {'Notatene presiserer at alle integrandene er kontinuerlige før de itereres.'}
        </Trap>
      </Section>
    </>
  )
}
