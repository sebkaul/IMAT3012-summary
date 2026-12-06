import { useState } from 'react'
import {
  Section, MentalModel, Def, Eq, Example, FadedExample, Trap, Gap, Columns, Cite,
  Diagram, Svg, Arrow, Label, M, T, tone,
} from '../components'

// Variable colors (one role each, the whole page):
//   a = C / r(t) (kurven)   b = F (feltet)   c = t̂ og F·t̂ (arbeid)   d = n̂ og F·n̂ (fluks)   e = D (området)

export const meta = {
  title: 'Fluks gjennom en kurve i planet – normalvektor, orientering og fluksintegral',
  topic: 'vektorfelt',
  examWeight: {
    level: 'low',
    note: '2D-fluks er ikke spurt direkte på noen av de 4 settene; begrepet brukes i Greens teorem på fluksform (side 22) og i endelig-volum-metoden (side 32)',
  },
  examTasks: [
    'Fluks i 2D er ikke spurt direkte på H2025, V2026-feb, V2026-mai eller Prøve 2025.',
    'Begrepet går igjen i Greens teorem på fluksform (side 22) og i fluksbalansen i endelig-volum-metoden (side 32–33).',
  ],
  buildsOn: ['14-linjeintegral-skalarfelt', '19-linjeintegral-vektorfelt'],
  usedIn: ['22-greens-teorem', '23-fluksintegraler-3d', '32-evm-prinsipp'],
  sources: [
    '[IMAX3012.pdf, s. 94–97]',
    '[Forelesning 14.pdf, lysbilde 3–14]',
  ],
  questions: [
    { id: 'p1', kind: 'pretest',
      q: String.raw`Hva er forskjellen på $\int_C\mathbf{F}\cdot\hat{\mathbf{t}}\,ds$ og $\int_C\mathbf{F}\cdot\hat{\mathbf{n}}\,ds$?`,
      a: 'Det første måler bidraget langs kurven (arbeid/sirkulasjon). Det andre måler bidraget gjennom kurven (fluks). [Forelesning 14.pdf, lysbilde 4]' },
    { id: 'p2', kind: 'pretest',
      q: String.raw`Gitt $\mathbf{r}(t)=x(t)\mathbf{i}+y(t)\mathbf{j}$, hvilken normalvektor bruker kurset?`,
      a: String.raw`$\mathbf{n}=y'(t)\,\mathbf{i}-x'(t)\,\mathbf{j}$, som peker til høyre sett i kurvens retning. [IMAX3012.pdf, s. 95, Def. 2.13]` },
    { id: 'p3', kind: 'pretest',
      q: String.raw`Hvilken vei peker $\hat{\mathbf{n}}$ for en positivt orientert randkurve?`,
      a: 'Ut av området. [IMAX3012.pdf, s. 96]' },
    { id: 't1',
      q: String.raw`Hvorfor står $\mathbf{n}=y'\mathbf{i}-x'\mathbf{j}$ normalt på kurven?`,
      a: String.raw`Fordi $\mathbf{n}\cdot\mathbf{r}'=y'x'-x'y'=0$. [Forelesning 14.pdf, lysbilde 5]` },
    { id: 't2',
      q: String.raw`Skriv fluksen og arbeidet langs $C$ i differensialform.`,
      a: String.raw`Arbeid: $\int_CP\,dx+Q\,dy$. Fluks: $\int_CP\,dy-Q\,dx$. [Forelesning 14.pdf, lysbilde 8]` },
    { id: 't3',
      q: String.raw`Hvilket felt har sirkulasjon lik fluksen til $\mathbf{F}=P\mathbf{i}+Q\mathbf{j}$?`,
      a: String.raw`Det kvart-dreide feltet $\mathbf{G}=-Q\,\mathbf{i}+P\,\mathbf{j}$. [Forelesning 14.pdf, lysbilde 8]` },
    { id: 't4',
      q: String.raw`Hvorfor er fluksen av $(x\mathbf{i}+y\mathbf{j})/(x^2+y^2)$ gjennom alle sirkler om origo lik $2\pi$?`,
      a: String.raw`$|\mathbf{F}|=1/r$ avtar nøyaktig like raskt som omkretsen $2\pi r$ vokser, så produktet er konstant $2\pi$. Feltet er en punktkilde i origo med styrke $2\pi$. [IMAX3012.pdf, s. 97]` },
  ],
  equations: [
    {
      id: 'normal', label: 'Normalvektor og enhetsnormal (2.4)',
      tex: String.raw`\vd{\mathbf{n}(t)}=\va{y'(t)}\,\mathbf{i}-\va{x'(t)}\,\mathbf{j},\qquad\vd{\hat{\mathbf{n}}}=\frac{\vd{\mathbf{n}}}{\sqrt{\va{x'(t)}^2+\va{y'(t)}^2}}`,
      vars: [
        { sym: String.raw`\va{x(t),y(t)}`, desc: String.raw`parametrisering av $C$`, unit: '—' },
        { sym: String.raw`\vd{\hat{\mathbf{n}}}`, desc: 'enhetsnormal, peker til høyre', unit: '—' },
      ],
      cite: '[IMAX3012.pdf, s. 95]',
      check: { status: 'verified', note: 'IMAX3012 s. 95, Def. 2.13 og (2.4), identisk. Kilden har bare småtrykkfeil i nevneren («|n]», «(y′(t)²)»), uten betydning for formelen.' },
    },
    {
      id: 'fluks', label: 'Fluksintegral i 2D',
      tex: String.raw`\int_{\va{C}}\vb{\mathbf{F}}\cdot\vd{\hat{\mathbf{n}}}\,ds=\int_a^b\Big(\vb{P}\big(\va{\mathbf{r}(t)}\big)\,\va{y'(t)}-\vb{Q}\big(\va{\mathbf{r}(t)}\big)\,\va{x'(t)}\Big)\,dt`,
      vars: [
        { sym: String.raw`\vb{P},\vb{Q}`, desc: String.raw`komponentene til $\mathbf{F}$`, unit: '—' },
        { sym: String.raw`ds=\|\mathbf{r}'\|dt`, desc: 'buelengde-element, kansellerer mot normeringen', unit: '—' },
      ],
      cite: '[IMAX3012.pdf, s. 95, Def. 2.14; Forelesning 14.pdf, lysbilde 7]',
      check: { status: 'verified', note: 'IMAX3012 s. 95, Def. 2.14, identisk.' },
    },
  ],
}

// ---- 2D helpers -----------------------------------------------------------------
function frame({ xr, yr, w, h, pad = 30 }) {
  const sx = (w - 2 * pad) / (xr[1] - xr[0]), sy = (h - 2 * pad) / (yr[1] - yr[0])
  return { X: (x) => pad + (x - xr[0]) * sx, Y: (y) => h - pad - (y - yr[0]) * sy, sx, sy, xr, yr, w, h, pad }
}
const pts = (F, list) => list.map(([x, y]) => `${F.X(x)},${F.Y(y)}`).join(' ')
const line = (t, extra = {}) => ({ fill: 'none', stroke: tone(t), strokeWidth: 2, ...extra })
const samp = (f, a, b, n = 60) => Array.from({ length: n + 1 }, (_, i) => f(a + ((b - a) * i) / n))
const grid = (a, b, n) => Array.from({ length: n }, (_, i) => a + ((b - a) * (i + 0.5)) / n)
const TAU = 2 * Math.PI
const tint = (t, p = 14) => `color-mix(in srgb, ${tone(t)} ${p}%, transparent)`

function Quiver({ F, f, nx, ny, k, max = Infinity, t = 'var-b', skip }) {
  const out = []
  for (const x of grid(F.xr[0], F.xr[1], nx)) for (const y of grid(F.yr[0], F.yr[1], ny)) {
    if (skip && skip(x, y)) continue
    let [p, q] = f(x, y)
    const m = Math.hypot(p, q)
    if (!(m > 1e-9)) continue
    const s = Math.min(k, max / m)
    p *= s; q *= s
    const x1 = F.X(x - p / 2), y1 = F.Y(y - q / 2), x2 = F.X(x + p / 2), y2 = F.Y(y + q / 2)
    const L = Math.hypot(x2 - x1, y2 - y1)
    out.push(<g key={`${x},${y}`} style={{ strokeWidth: 1.2, opacity: 0.7 }}><Arrow x1={x1} y1={y1} x2={x2} y2={y2} t={t} head={Math.min(6, Math.max(3, L * 0.4))} /></g>)
  }
  return <g>{out}</g>
}
function MidArrow({ F, path, s = 0.5, t = 'var-a', head = 11 }) {
  const i = Math.max(1, Math.round(s * (path.length - 1)))
  const [x1, y1] = path[i - 1], [x2, y2] = path[i]
  return <Arrow x1={F.X(x1)} y1={F.Y(y1)} x2={F.X(x2)} y2={F.Y(y2)} t={t} head={head} />
}

// ---- Visual 1: tangent vs normal --------------------------------------------------
function TangentNormal() {
  const curve = (s) => [0.3 + 3.4 * s, 1.5 + 0.5 * Math.sin(Math.PI * s)]
  const path = samp(curve, 0, 1, 80)
  const s0 = 0.3
  const p0 = curve(s0), p1 = curve(s0 + 1e-4)
  const tl = Math.hypot(p1[0] - p0[0], p1[1] - p0[1])
  const tn = [(p1[0] - p0[0]) / tl, (p1[1] - p0[1]) / tl]
  const nn = [tn[1], -tn[0]] // to the right of the direction
  const Fv = [1.1, -0.7]
  const panel = (normal) => {
    const F = frame({ xr: [0, 4], yr: [0.5, 3.07], w: 280, h: 190, pad: 14 })
    const u = normal ? nn : tn
    const comp = Fv[0] * u[0] + Fv[1] * u[1]
    const proj = [comp * u[0], comp * u[1]]
    const t = normal ? 'var-d' : 'var-c'
    return (
      <Svg w={280} h={190} label={normal ? 'Normalen n̂ og komponenten F·n̂ (fluks)' : 'Tangenten t̂ og komponenten F·t̂ (arbeid)'}>
        <polyline points={pts(F, path)} style={line('var-a', { strokeWidth: 3 })} />
        <MidArrow F={F} path={path} s={0.9} />
        <Label x={F.X(0.3) - 4} y={F.Y(1.5) + 18} t="var-a">C</Label>
        <line x1={F.X(p0[0] + proj[0])} y1={F.Y(p0[1] + proj[1])} x2={F.X(p0[0] + Fv[0])} y2={F.Y(p0[1] + Fv[1])} style={line('muted', { strokeWidth: 1, strokeDasharray: '3 3' })} />
        <Arrow x1={F.X(p0[0])} y1={F.Y(p0[1])} x2={F.X(p0[0] + Fv[0])} y2={F.Y(p0[1] + Fv[1])} t="var-b" />
        <Arrow x1={F.X(p0[0])} y1={F.Y(p0[1])} x2={F.X(p0[0] + 0.75 * u[0])} y2={F.Y(p0[1] + 0.75 * u[1])} t="ink" head={7} />
        <Arrow x1={F.X(p0[0])} y1={F.Y(p0[1])} x2={F.X(p0[0] + proj[0])} y2={F.Y(p0[1] + proj[1])} t={t} />
        <circle cx={F.X(p0[0])} cy={F.Y(p0[1])} r={4} style={{ fill: tone('ink') }} />
        <Label x={F.X(p0[0] + Fv[0]) + 6} y={F.Y(p0[1] + Fv[1]) + 4} t="var-b" anchor="start">F</Label>
        <Label x={F.X(p0[0] + 0.75 * u[0]) + (normal ? 8 : -2)} y={F.Y(p0[1] + 0.75 * u[1]) - 8} t="ink" anchor={normal ? 'start' : 'end'}>{normal ? 'n̂' : 't̂'}</Label>
      </Svg>
    )
  }
  return (
    <div style={{ width: '100%' }}>
      <Columns>
        <div style={{ textAlign: 'center' }}>{panel(false)}<div><T text={String.raw`$\vc{\mathbf{F}\cdot\hat{\mathbf{t}}}$ gir arbeid`} /></div></div>
        <div style={{ textAlign: 'center' }}>{panel(true)}<div><T text={String.raw`$\vd{\mathbf{F}\cdot\hat{\mathbf{n}}}$ gir fluks`} /></div></div>
      </Columns>
    </div>
  )
}

// ---- Visual 2: which normal? -----------------------------------------------------
function WhichNormal() {
  const F = frame({ xr: [-1.6, 1.6], yr: [-1.4, 1.4], w: 250, h: 220, pad: 12 })
  const open = samp((s) => [-1.3 + 2.6 * s, -0.3 + 0.7 * Math.sin(Math.PI * s)], 0, 1, 60)
  const i0 = 30
  const p = open[i0], q = open[i0 + 1]
  const L = Math.hypot(q[0] - p[0], q[1] - p[1])
  const tn = [(q[0] - p[0]) / L, (q[1] - p[1]) / L]
  const right = [tn[1], -tn[0]], left = [-tn[1], tn[0]]
  const blob = (t) => [1.15 * Math.cos(t) + 0.15 * Math.cos(2 * t), 0.95 * Math.sin(t)]
  const loop = samp(blob, 0, TAU, 120)
  const normals = [0.3, 1.4, 2.5, 3.6, 4.7, 5.7].map((t) => {
    const a = blob(t), b = blob(t + 1e-4)
    const l = Math.hypot(b[0] - a[0], b[1] - a[1])
    const tt = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
    return [a, [tt[1], -tt[0]]]
  })
  return (
    <div style={{ width: '100%' }}>
      <Columns>
        <div style={{ textAlign: 'center' }}>
          <Svg w={250} h={220} label="(a) En åpen kurve med to normaler; Normal 1 peker til høyre i gåretningen">
            <polyline points={pts(F, open)} style={line('var-a', { strokeWidth: 3 })} />
            <MidArrow F={F} path={open} s={0.85} />
            <Arrow x1={F.X(p[0])} y1={F.Y(p[1])} x2={F.X(p[0] + 0.6 * right[0])} y2={F.Y(p[1] + 0.6 * right[1])} t="var-d" />
            <Arrow x1={F.X(p[0])} y1={F.Y(p[1])} x2={F.X(p[0] + 0.6 * left[0])} y2={F.Y(p[1] + 0.6 * left[1])} t="muted" />
            <Label x={F.X(p[0] + 0.6 * right[0])} y={F.Y(p[1] + 0.6 * right[1]) + 18} t="var-d" anchor="middle" size={13}>Normal 1 (høyre)</Label>
            <Label x={F.X(p[0] + 0.6 * left[0]) + 6} y={F.Y(p[1] + 0.6 * left[1]) + 4} t="muted" anchor="start" size={13}>Normal 2</Label>
            <Label x={F.X(1.3) + 6} y={F.Y(-0.3) + 4} t="var-a" anchor="start">C</Label>
          </Svg>
          <div style={{ fontSize: '0.9em' }}>(a) to normaler</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <Svg w={250} h={220} label="(b) En lukket randkurve mot klokka rundt D, med n̂ ut">
            <polygon points={pts(F, loop)} style={{ ...line('var-a', { strokeWidth: 3 }), fill: tint('var-e', 14) }} />
            <MidArrow F={F} path={loop} s={0.2} />
            <MidArrow F={F} path={loop} s={0.7} />
            {normals.map(([a, n], i) => <Arrow key={i} x1={F.X(a[0])} y1={F.Y(a[1])} x2={F.X(a[0] + 0.38 * n[0])} y2={F.Y(a[1] + 0.38 * n[1])} t="var-d" head={7} />)}
            <Label x={F.X(0)} y={F.Y(0) + 6} t="var-e" size={16}>D</Label>
          </Svg>
          <div style={{ fontSize: '0.9em' }}><T text={String.raw`(b) mot klokka, $\vd{\hat{\mathbf{n}}}$ peker ut`} /></div>
        </div>
      </Columns>
    </div>
  )
}

// ---- Visual 3: source, sink, constant ---------------------------------------------
function SourceSink() {
  const F = frame({ xr: [-1.6, 1.6], yr: [-1.6, 1.6], w: 170, h: 170, pad: 6 })
  const R = 0.95
  const fields = [
    ['radielt ut: fluks > 0', (x, y) => [x, y]],
    ['radielt inn: fluks < 0', (x, y) => [-x, -y]],
    ['konstant: netto 0', () => [1, 0.3]],
  ]
  return (
    <div style={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 8 }}>
      {fields.map(([lbl, f]) => (
        <div key={lbl} style={{ textAlign: 'center' }}>
          <Svg w={170} h={170} label={lbl}>
            <Quiver F={F} f={f} nx={7} ny={7} k={0.25} max={0.36} />
            <circle cx={F.X(0)} cy={F.Y(0)} r={R * F.sx} style={line('var-a', { strokeWidth: 2.5 })} />
          </Svg>
          <div style={{ fontSize: '0.9em' }}>{lbl}</div>
        </div>
      ))}
    </div>
  )
}

// ---- Visual 4: work and flux side by side (table as picture) ----------------------
function WorkFluxTable() {
  const cell = { padding: '8px 10px', borderBottom: `1px solid ${tint('muted', 30)}`, verticalAlign: 'middle' }
  const rows = [
    ['måler', 'bidrag langs kurven', 'bidrag gjennom kurven'],
    ['integrand', String.raw`$\mathbf{F}\cdot\vc{\hat{\mathbf{t}}}\,ds$`, String.raw`$\mathbf{F}\cdot\vd{\hat{\mathbf{n}}}\,ds$`],
    ['i differensialer', String.raw`$P\,dx+Q\,dy$`, String.raw`$P\,dy-Q\,dx$`],
    ['med parameter', String.raw`$\int_a^b(P\,x'+Q\,y')\,dt$`, String.raw`$\int_a^b(P\,y'-Q\,x')\,dt$`],
  ]
  return (
    <div style={{ width: '100%', overflowX: 'auto' }}>
      <table style={{ borderCollapse: 'collapse', margin: '0 auto', minWidth: 300 }}>
        <thead>
          <tr>
            <th style={cell} />
            <th style={{ ...cell, color: tone('var-c') }}>Arbeid / sirkulasjon</th>
            <th style={{ ...cell, color: tone('var-d') }}>Fluks</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([h, a, b]) => (
            <tr key={h}>
              <th style={{ ...cell, textAlign: 'left', fontWeight: 600 }}>{h}</th>
              <td style={{ ...cell, background: tint('var-c', 8) }}><T text={a} /></td>
              <td style={{ ...cell, background: tint('var-d', 8) }}><T text={b} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// ---- Interactive: flux of a point source through a circle ---------------------------
function PointSource() {
  const [a, setA] = useState(1)
  const F = frame({ xr: [-3.3, 3.3], yr: [-3.3, 3.3], w: 340, h: 340, pad: 14 })
  const src = (x, y) => { const r2 = x * x + y * y; return [x / r2, y / r2] }
  const nN = 12
  return (
    <Diagram title="Fluksen av F = (x i + y j)/(x² + y²) ut av sirkelen med radius a"
      caption={String.raw`Slider $a\in[0.2,3]$. Normalene $\hat{\mathbf{n}}$ peker ut, og pilenes lengde følger $\mathbf{F}\cdot\hat{\mathbf{n}}=1/a$. Omkretsen er $2\pi a$, så fluksen er alltid $2\pi$, uavhengig av $a$.`}
      cite="[IMAX3012.pdf, s. 97, Eks. 2.18]">
      <div style={{ width: '100%' }}>
        <div className="plot-controls">
          <label><span className="plot-param"><M>a</M> = <strong>{a.toFixed(2)}</strong></span>
            <input type="range" min={0.2} max={3} step={0.05} value={a} onChange={(e) => setA(Number(e.target.value))} /></label>
        </div>
        <Columns>
          <Svg w={340} h={340} label="Punktkilde i origo med en sirkel og utadrettede normaler">
            <Quiver F={F} f={src} nx={13} ny={13} k={0.5} max={0.38} skip={(x, y) => Math.hypot(x, y) < 0.25} />
            <circle cx={F.X(0)} cy={F.Y(0)} r={a * F.sx} style={{ ...line('var-a', { strokeWidth: 3 }), fill: tint('var-e', 10) }} />
            {Array.from({ length: nN }, (_, i) => {
              const t = (i * TAU) / nN + 0.2
              const L = Math.min(1.6, 1 / a) * 0.55
              return <Arrow key={i} x1={F.X(a * Math.cos(t))} y1={F.Y(a * Math.sin(t))} x2={F.X((a + L) * Math.cos(t))} y2={F.Y((a + L) * Math.sin(t))} t="var-d" head={7} />
            })}
            <circle cx={F.X(0)} cy={F.Y(0)} r={4} style={{ fill: tone('ink') }} />
          </Svg>
          <div style={{ alignSelf: 'center', textAlign: 'center' }}>
            <p><M>{String.raw`\vd{\mathbf{F}\cdot\hat{\mathbf{n}}}=\frac1a=${(1 / a).toFixed(3)}`}</M></p>
            <p><M>{String.raw`\text{omkrets}=2\pi a=${(TAU * a).toFixed(3)}`}</M></p>
            <p style={{ fontSize: '1.2em' }}><M>{String.raw`\text{fluks}=\frac1a\cdot2\pi a=\vd{${(TAU).toFixed(3)}}=2\pi`}</M></p>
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
      <Section kind="intuition" title="Hvor mye strømmer gjennom porten?">
        <MentalModel>
          <p><T text="Tenk på kurven som en port i en vannstrøm. Fluksen er hvor mye vann som passerer gjennom porten per tidsenhet, mens vann som renner langs gjerdet ikke teller." /> <C c="[Forelesning 14.pdf, lysbilde 3]" /></p>
          <p><T text={String.raw`Matematisk bytter du ut enhetstangenten $\vc{\hat{\mathbf{t}}}$ i arbeidsintegralet med en enhetsnormal $\vd{\hat{\mathbf{n}}}$. Normalen får du ved å bytte om komponentene i tangenten og sette minus på den ene.`} /> <C c="[Forelesning 14.pdf, lysbilde 5]" /></p>
          <p><T text={String.raw`Det finnes alltid to normaler, så du må velge en. Standardvalget er den som peker til høyre i gåretningen. For en randkurve som går mot klokka er det den som peker ut av området, og da betyr positiv fluks netto utstrømning.`} /> <C c="[IMAX3012.pdf, s. 95–96; Forelesning 14.pdf, lysbilde 6, 10]" /></p>
          <p><T text={String.raw`Normeringen $1/\|\mathbf{r}'\|$ i $\hat{\mathbf{n}}$ kansellerer mot $ds=\|\mathbf{r}'\|dt$, så du trenger aldri regne ut farten.`} /> <C c="[Forelesning 14.pdf, lysbilde 7]" /></p>
        </MentalModel>
      </Section>

      <Section kind="definition" title="Begreper">
        <Diagram title="Tangent vs. normal" cite="[Forelesning 14.pdf, lysbilde 4]"
          caption={String.raw`Samme kurve $C$ og samme felt $\mathbf{F}$. Venstre: komponenten langs $\hat{\mathbf{t}}$ gir arbeid. Høyre: komponenten langs $\hat{\mathbf{n}}$ gir fluks.`}>
          <TangentNormal />
        </Diagram>
        <Columns>
          <Def term="Normalvektor til kurve" cite="[IMAX3012.pdf, s. 95, Def. 2.13; Forelesning 14.pdf, lysbilde 5]">
            {String.raw`$\vd{\mathbf{n}(t)}=\va{y'(t)}\,\mathbf{i}-\va{x'(t)}\,\mathbf{j}$. Den står normalt fordi $\mathbf{n}\cdot\mathbf{r}'=y'x'-x'y'=0$.`}
          </Def>
          <Def term="Enhetsnormal" cite="[IMAX3012.pdf, s. 95, (2.4)]">
            {String.raw`$\vd{\hat{\mathbf{n}}}=\dfrac{y'\,\mathbf{i}-x'\,\mathbf{j}}{\sqrt{x'^2+y'^2}}$.`}
          </Def>
        </Columns>
        <Diagram title="Hvilken normal?" cite="[IMAX3012.pdf, s. 95, Figur 2.7; Forelesning 14.pdf, lysbilde 6]"
          caption={String.raw`(a) En åpen kurve har to normaler; «Normal 1» peker til høyre i gåretningen. (b) En lukket randkurve mot klokka rundt $D$, der $\hat{\mathbf{n}}$ peker ut.`}>
          <WhichNormal />
        </Diagram>
        <Columns>
          <Def term="Standardorientering i 2D" cite="[IMAX3012.pdf, s. 96; Forelesning 14.pdf, lysbilde 6]">
            {String.raw`$\vd{\hat{\mathbf{n}}}$ peker til høyre sett i kurvens retning. Er $C$ randkurven til et enkelt lukket område $\ve{D}$, parametriseres den slik at $\ve{D}$ ligger til venstre (positiv orientering), og da peker $\vd{\hat{\mathbf{n}}}$ ut av $\ve{D}$.`}
          </Def>
          <Def term="Orientering" cite="[IMAX3012.pdf, s. 96]">
            {String.raw`Velger du $\hat{\mathbf{n}}_2=-\hat{\mathbf{n}}$, skifter fluksen fortegn. Valget er vilkårlig, men må være kjent.`}
          </Def>
        </Columns>
        <Columns>
          <Def term="Fluksintegral" cite="[IMAX3012.pdf, s. 95, Def. 2.14]">
            {String.raw`$\int_C\vb{\mathbf{F}}\cdot\vd{\hat{\mathbf{n}}}\,ds=\int_a^b\big(\vb{P}\,y'-\vb{Q}\,x'\big)\,dt$.`}
          </Def>
          <Def term="I differensialer" cite="[Forelesning 14.pdf, lysbilde 8]">
            {String.raw`Arbeid er $P\,dx+Q\,dy$, fluks er $P\,dy-Q\,dx$.`}
          </Def>
        </Columns>
        <Diagram title="Arbeid og fluks side om side" cite="[Forelesning 14.pdf, lysbilde 8]">
          <WorkFluxTable />
        </Diagram>
        <Def term="Kobling arbeid–fluks" cite="[Forelesning 14.pdf, lysbilde 8]">
          {String.raw`Fluksen av $\mathbf{F}=P\mathbf{i}+Q\mathbf{j}$ er sirkulasjonen til det kvart-dreide feltet $\mathbf{G}=-Q\,\mathbf{i}+P\,\mathbf{j}$. Det gir to versjoner av Greens teorem.`}
        </Def>
        <Diagram title="Kilde, sluk og konstant felt" cite="[Forelesning 14.pdf, lysbilde 11]"
          caption="En sirkel i tre felt: radielt ut gir fluks > 0, radielt inn gir fluks < 0, og et konstant felt gir like mye inn som ut, netto 0.">
          <SourceSink />
        </Diagram>
        <Def term="Fysisk tolkning" cite="[IMAX3012.pdf, s. 96–97; Forelesning 14.pdf, lysbilde 10]">
          {String.raw`For en strømtetthet $\mathbf{J}$ (tank med dybde 1) er $\int_C\mathbf{J}\cdot\hat{\mathbf{n}}\,ds$ total massestrøm per tidsenhet over $C$. For et konstant felt over et linjestykke med lengde $L$ er den $(\mathbf{J}\cdot\hat{\mathbf{n}})L$. $\mathbf{J}$ kalles flukstetthet.`}
        </Def>
        <p className="note"><T text="Merk: eksempelnummereringen er forskjøvet. Notatenes Eks. 2.17 (linje) er forelesningens Eks. 2.16, og notatenes Eks. 2.18 (sirkel) er forelesningens Eks. 2.17." /> <C c="[IMAX3012.pdf, s. 96–97; Forelesning 14.pdf, lysbilde 9, 12]" /></p>
      </Section>

      <Section kind="equation" title="Formler">
        <Gap>kursmaterialet oppgir ingen enheter for fluks i 2D. Den fysiske tolkningen er massestrøm per tidsenhet, men uten SI-enhet. [IMAX3012.pdf, s. 96–97]</Gap>
        <Eq id="normal" />
        <Eq id="fluks" />
        <PointSource />
      </Section>

      <Section kind="example" title="Eksempler">
        <Example
          title={String.raw`Eks. 2.18: fluksen av $\mathbf{F}=\dfrac{x\,\mathbf{i}+y\,\mathbf{j}}{x^2+y^2}$ ut av sirkelen med radius $a$`}
          cite="[IMAX3012.pdf, s. 97; Forelesning 14.pdf, lysbilde 12]"
          steps={[
            { title: '(a) Geometrisk', body: String.raw`Feltet peker radielt utover, $\mathbf{F}=\tfrac1r\hat{\mathbf{r}}$, altså i samme retning som $\hat{\mathbf{n}}$. Dermed er $\vd{\mathbf{F}\cdot\hat{\mathbf{n}}}=|\mathbf{F}|=1/a$ på sirkelen.` },
            { title: 'Integrer', body: String.raw`Fluks $=\int_C\tfrac1a\,ds=\tfrac1a\cdot2\pi a=2\pi$.` },
            { title: '(b) Parametrisering', body: String.raw`$x=a\cos t$, $y=a\sin t$, så $P\,y'-Q\,x'=\dfrac{a\cos t\cdot a\cos t+a\sin t\cdot a\sin t}{a^2}=1$.` },
            { title: 'Integrer', body: String.raw`Fluks $=\int_0^{2\pi}1\,dt=\vd{2\pi}$.` },
            { title: 'Tolkning', body: String.raw`En punktkilde i origo med styrke $2\pi$. Fluksen er den samme gjennom alle sirkler om origo.` },
          ]}
        />
        <FadedExample
          title={String.raw`Eks. 2.17: fluksen av $\mathbf{F}=2\,\mathbf{i}$ gjennom linjestykket fra $3\mathbf{i}$ til $3\mathbf{j}$, standardorientering`}
          cite="[IMAX3012.pdf, s. 96; Forelesning 14.pdf, lysbilde 9]"
          steps={[
            { body: String.raw`Parametriser. Svar: $\mathbf{r}(t)=3(1-t)\,\mathbf{i}+3t\,\mathbf{j}$, $t\in[0,1]$.`, hidden: true },
            { body: String.raw`Finn $\mathbf{r}'$ og $\mathbf{n}=y'\mathbf{i}-x'\mathbf{j}$. Svar: $\mathbf{r}'=(-3,3)$, så $\mathbf{n}=(3,3)$.`, hidden: true },
            { body: String.raw`Sett opp $\int(P\,y'-Q\,x')\,dt$. Svar: $P=2$, $Q=0$, så $\int_0^12\cdot3\,dt=6$.`, hidden: true },
            { body: String.raw`Hva blir svaret med motsatt normal? Svar: $-6$.`, hidden: true },
          ]}
        />
      </Section>

      <Section kind="trap" title="Eksamensfeller">
        <Trap title="Feil normal" cite="[IMAX3012.pdf, s. 95–96]">
          {String.raw`$\mathbf{n}=y'\mathbf{i}-x'\mathbf{j}$ peker til høyre. $-y'\mathbf{i}+x'\mathbf{j}$ peker til venstre og gir motsatt fortegn.`}
        </Trap>
        <Trap title="Randkurve med feil orientering" cite="[IMAX3012.pdf, s. 96]">
          {String.raw`Med klokka peker $\hat{\mathbf{n}}$ inn, og positiv fluks betyr da innstrømning.`}
        </Trap>
        <Trap title={String.raw`Regne ut $\|\mathbf{r}'\|$ unødvendig`} cite="[Forelesning 14.pdf, lysbilde 7]">
          {String.raw`Faktoren kansellerer. Bruk $P\,y'-Q\,x'$ direkte.`}
        </Trap>
        <Trap title="Forveksle med sirkulasjon" cite="[Forelesning 14.pdf, lysbilde 11]">
          {'Det roterende feltet gir stor sirkulasjon og null fluks, mens det radielle gir det motsatte.'}
        </Trap>
      </Section>
    </>
  )
}
