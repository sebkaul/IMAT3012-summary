import { useState } from 'react'
import {
  Section, MentalModel, Def, Eq, Example, FadedExample, Trap, Gap, Columns, Cite,
  Diagram, Svg, Arrow, Label, M, D, T, tone,
} from '../components'

// Variable colors (one role each, the whole page):
//   a = T (temperatur)   b = S / S_u / S_P (kilde)   c = δt (tidssteg)   d = δx, δy (avstander)   e = T∞ (omgivelse)   f = n² (ribbeparameter)

export const meta = {
  title: 'EVM videre – T-avhengig kilde, isolert rand, 2D (fem-punkt) og tidsavhengige problemer',
  topic: 'numeriske-metoder',
  examWeight: {
    level: 'medium',
    note: 'Ingen av de fire settene har en egen oppgave om 2D-EVM, tidsavhengig EVM eller ribbe. Isolert rand og tidssteg-tankegangen er likevel direkte forlengelser av V2026-mai 13 og H2025 12, og kodestrukturen her (a-koeffisienter, Su/SP, eksplisitt/implisitt steg) er den samme som i eksamenskodene.',
  },
  examTasks: [
    'Ingen direkte: ingen av de fire settene har en 2D-EVM-oppgave eller en tidsavhengig EVM-oppgave. Nærmeste er V2026-mai 13 (1D-EVM-kode) og H2025 12 (eksplisitt tidssteg med endelige differanser), se side 31 og 33.',
  ],
  buildsOn: ['32-evm-prinsipp', '33-evm-1d-eksempler', '31-varmeligning-semidiskretisering'],
  usedIn: ['35-formelark'],
  sources: [
    '[IMAX3012.pdf, s. 147–152]',
    '[Forelesning25.pdf, lysbilde 3–20]',
    '[Forelesning26.pdf, lysbilde 3–21]',
  ],
  questions: [
    { id: 'p1', kind: 'pretest',
      q: 'Hvordan behandles en isolert ende i EVM?',
      a: String.raw`Fluksleddet på den siden strykes ($a_E=0$), og det kommer ikke noe randbidrag til $S_u$ eller $S_P$. [Forelesning25.pdf, lysbilde 8]` },
    { id: 'p2', kind: 'pretest',
      q: String.raw`Hvordan skrives sluket $-n^2(T_P-T_\infty)\delta x$ på formen $S_u+S_PT_P$?`,
      a: String.raw`$S_u=n^2\delta x\,T_\infty$ og $S_P=-n^2\delta x$. [Forelesning25.pdf, lysbilde 6]` },
    { id: 'p3', kind: 'pretest',
      q: String.raw`Hva er $a_P$ i 2D-EVM?`,
      a: String.raw`$a_P=a_W+a_E+a_S+a_N-S_P$. [IMAX3012.pdf, s. 150; Forelesning25.pdf, lysbilde 18]` },
    { id: 't1',
      q: String.raw`$S(T)=S_0-\beta T^2$. Hva blir $S_u$ og $S_P$ etter linearisering rundt $T^*$?`,
      a: String.raw`$S\approx S_0+\beta T^{*2}-2\beta T^*T$, så $S_u=(S_0+\beta T^{*2})\cdot$ volum og $S_P=-2\beta T^*\cdot$ volum. Med volum 0.2 blir det $S_u=(1000+0.1T^{*2})\cdot0.2$ og $S_P=-0.04T^*$. [Forelesning25.pdf, lysbilde 12–13]` },
    { id: 't2',
      q: String.raw`Hvorfor er runde 1 i iterasjonen lik løsningen uten avkjøling når $T^*=0$?`,
      a: String.raw`Med $T^*=0$ er $S_P=0$ og $S_u=S_0\cdot$ volum, så sluket forsvinner. [Forelesning25.pdf, lysbilde 14]` },
    { id: 't3',
      q: 'Når gir 2D-EVM og endelige differanser samme system?',
      a: String.raw`Når $k\equiv1$ og $S\equiv0$ på et uniformt gitter. Da er begge fem-punkts stencilen. [Forelesning25.pdf, lysbilde 19; Forelesning26.pdf, lysbilde 6]` },
    { id: 't4',
      q: 'Hva er fordelen og ulempen med implisitt tidssteg?',
      a: String.raw`Det er stabilt for alle $\delta t$, men hvert steg krever at du løser et lineært system. [Forelesning26.pdf, lysbilde 7, 13]` },
    { id: 't5',
      q: 'I platekoden, hva gjør K[P,P] -= SP?',
      a: String.raw`Den legger kildeleddet $-S_P$ (tapet) inn på diagonalen, slik at $a_P=\sum a_{nb}-S_P$. [Forelesning26.pdf, lysbilde 18]` },
  ],
  equations: [
    {
      id: 'ribbe', label: 'Ribbe, indre noder',
      tex: String.raw`a_W=a_E=\frac1{\vd{\delta x}},\quad \vb{S_P}=-\vf{n^2}\vd{\delta x},\quad \vb{S_u}=\vf{n^2}\vd{\delta x}\,\ve{T_\infty},\quad a_P=a_W+a_E-\vb{S_P}`,
      vars: [
        { sym: String.raw`\vf{n^2}=hO/(kA)`, desc: 'ribbeparameter', unit: String.raw`\text{m}^{-2}` },
        { sym: 'h', desc: 'varmeovergangskoeffisient', unit: String.raw`\text{— (GAP)}` },
        { sym: 'O', desc: 'omkrets', unit: String.raw`\text{m}` },
      ],
      cite: '[Forelesning25.pdf, lysbilde 5–6]',
      check: { status: 'verified', note: 'Forelesning25 lysbilde 6, identisk.' },
    },
    {
      id: 'linear', label: 'Linearisering av ikke-lineær kilde',
      tex: String.raw`\vb{S(T)}\approx\underbrace{\vb{S(T^*)}-\Big(\tfrac{\partial S}{\partial T}\Big)_{T^*}T^*}_{\to \vb{S_u}}+\underbrace{\Big(\tfrac{\partial S}{\partial T}\Big)_{T^*}}_{\to \vb{S_P}}\va{T}`,
      vars: [],
      cite: '[Forelesning25.pdf, lysbilde 11]',
      check: { status: 'verified', note: 'Forelesning25 lysbilde 11, identisk.' },
    },
    {
      id: 'evm2d', label: '2D-EVM',
      tex: String.raw`\begin{gathered}a_P\va{T_P}=a_W\va{T_W}+a_E\va{T_E}+a_S\va{T_S}+a_N\va{T_N}+\vb{S_u}\\ a_W=\frac{k_wA_w}{\vd{\delta x}},\quad a_E=\frac{k_eA_e}{\vd{\delta x}},\quad a_S=\frac{k_sA_s}{\vd{\delta y}},\quad a_N=\frac{k_nA_n}{\vd{\delta y}},\quad a_P=a_W+a_E+a_S+a_N-\vb{S_P}\end{gathered}`,
      vars: [],
      cite: '[IMAX3012.pdf, s. 150; Forelesning25.pdf, lysbilde 18]',
      check: { status: 'verified', note: 'Forelesning25 lysbilde 18, identisk.' },
    },
    {
      id: 'tid', label: 'Eksplisitt og implisitt tidssteg',
      tex: String.raw`\va{T^{n+1}_P}=\va{T^n_P}+\frac{\vc{\delta t}}{|KV|}\Big[\textstyle\sum_{nb}a_{nb}\va{T^n_{nb}}-a_P\va{T^n_P}\Big]\qquad\text{(implisitt: alle }T\text{ på nivå }n+1)`,
      vars: [
        { sym: '|KV|', desc: 'cellevolum', unit: '—' },
        { sym: String.raw`\vc{\delta t}`, desc: 'tidssteg', unit: '—' },
      ],
      cite: '[Forelesning26.pdf, lysbilde 6–7]',
      check: { status: 'verified', note: String.raw`Forelesning26 lysbilde 6 (eksplisitt) og 7 (implisitt, stabilitet δt(1/δx²+1/δy²) ≤ ½), identisk.` },
    },
    {
      id: 'kode', label: 'Kodeform (plate-eksempelet)',
      tex: String.raw`\va{T^{n+1}}=\va{T^n}+\frac{\vc{\delta t}}{V}\big(\vb{S_u}-K\va{T^n}\big),\qquad \Big(I+\frac{\vc{\delta t}}{V}K\Big)\va{T^{n+1}}=\va{T^n}+\frac{\vc{\delta t}}{V}\vb{S_u}`,
      vars: [],
      cite: '[Forelesning26.pdf, lysbilde 18–20]',
      check: { status: 'verified', note: 'Forelesning26 lysbilde 19 (linje 42) og 20 (linje 44–47), samme som koden.' },
    },
  ],
}

// ---- helpers ---------------------------------------------------------------------------------
function frame({ xr, yr, w, h, pad = 30 }) {
  const sx = (w - 2 * pad) / (xr[1] - xr[0]), sy = (h - 2 * pad) / (yr[1] - yr[0])
  return { X: (x) => pad + (x - xr[0]) * sx, Y: (y) => h - pad - (y - yr[0]) * sy, sx, sy, xr, yr, w, h, pad }
}
const line = (t, extra = {}) => ({ fill: 'none', stroke: tone(t), strokeWidth: 2, ...extra })
const tint = (t, p = 14) => `color-mix(in srgb, ${tone(t)} ${p}%, transparent)`

// ---- Visual 1: fin -------------------------------------------------------------------------------------
function Fin() {
  const x0 = 70, w = 88, y = 80, n = 5
  return (
    <Svg w={560} h={180} label="Ribbe med fem celler: T_V ved roten, varmetap til T∞ langs siden og isolert spiss">
      <rect x={20} y={20} width={50} height={120} style={{ fill: tint('muted', 30), stroke: tone('ink'), strokeWidth: 1.5 }} />
      <Label x={45} y={154} t="ink" size={12}>vegg</Label>
      <rect x={x0} y={y - 20} width={w * n} height={40} style={{ fill: tint('var-a', 12), stroke: tone('ink'), strokeWidth: 1.5 }} />
      {Array.from({ length: n - 1 }, (_, k) => <line key={k} x1={x0 + (k + 1) * w} y1={y - 20} x2={x0 + (k + 1) * w} y2={y + 20} style={line('ink', { strokeWidth: 1, strokeDasharray: '4 3' })} />)}
      {Array.from({ length: n }, (_, k) => (
        <g key={k}>
          <circle cx={x0 + (k + 0.5) * w} cy={y} r={5} style={{ fill: tone('var-a') }} />
          <Label x={x0 + (k + 0.5) * w} y={y + 14} t="ink" size={11}>{k + 1}</Label>
          <Arrow x1={x0 + (k + 0.5) * w} y1={y - 22} x2={x0 + (k + 0.5) * w} y2={y - 48} t="var-e" head={6} />
          <Arrow x1={x0 + (k + 0.5) * w} y1={y + 22} x2={x0 + (k + 0.5) * w} y2={y + 48} t="var-e" head={6} />
        </g>
      ))}
      <Label x={x0 + 2.5 * w} y={y - 56} t="var-e" size={12}>varmetap til T∞</Label>
      <Label x={x0 - 4} y={y - 28} t="var-a" anchor="end" size={12}>T_V</Label>
      <line x1={x0 + n * w + 6} y1={y - 26} x2={x0 + n * w + 6} y2={y + 26} style={line('ink', { strokeWidth: 4 })} />
      <Label x={x0 + n * w + 12} y={y + 4} t="ink" anchor="start" size={11}>isolert</Label>
    </Svg>
  )
}

// ---- Visual 2: numeric vs analytic fin -----------------------------------------------------------------
const FIN_NUM = [64.22, 36.91, 26.50, 22.60, 21.30]
const FIN_EX = [68.53, 37.87, 26.61, 22.54, 21.22]
function FinPlot() {
  const F = frame({ xr: [0, 1], yr: [0, 100], w: 460, h: 250, pad: 36 })
  const ex = (x) => 20 + 80 * Math.cosh(5 * (1 - x)) / Math.cosh(5)
  const curve = Array.from({ length: 101 }, (_, i) => `${F.X(i / 100)},${F.Y(ex(i / 100))}`).join(' ')
  return (
    <Svg w={460} h={250} label="Numerisk ribbeløsning (punkter) mot analytisk (kurve)">
      <line x1={F.X(0)} y1={F.Y(0)} x2={F.X(1)} y2={F.Y(0)} style={line('muted', { strokeWidth: 1 })} />
      <line x1={F.X(0)} y1={F.Y(0)} x2={F.X(0)} y2={F.Y(100)} style={line('muted', { strokeWidth: 1 })} />
      {[0, 0.5, 1].map((x) => <Label key={x} x={F.X(x)} y={F.Y(0) + 16} t="muted" size={11}>{x}</Label>)}
      {[20, 50, 100].map((v) => <Label key={v} x={F.X(0) - 6} y={F.Y(v) + 4} t="muted" anchor="end" size={11}>{v}</Label>)}
      <line x1={F.X(0)} y1={F.Y(20)} x2={F.X(1)} y2={F.Y(20)} style={line('var-e', { strokeWidth: 1, strokeDasharray: '3 3' })} />
      <Label x={F.X(1)} y={F.Y(20) + 14} t="var-e" anchor="end" size={11}>T∞ = 20</Label>
      <polyline points={curve} style={line('ink', { strokeWidth: 1.5, strokeDasharray: '5 3' })} />
      {FIN_NUM.map((t, i) => (
        <g key={i}><circle cx={F.X(0.1 + 0.2 * i)} cy={F.Y(t)} r={5} style={{ fill: tone('var-a') }} />
          {i < 2 && <Label x={F.X(0.1 + 0.2 * i) + 8} y={F.Y(t) + 4} t="var-a" anchor="start" size={11}>{`${t} / ${FIN_EX[i]}`}</Label>}</g>
      ))}
      <Label x={F.X(0.5)} y={F.Y(0) - 8} t="muted" size={11}>x (m)</Label>
    </Svg>
  )
}

// ---- Visual 3: 2D cell ------------------------------------------------------------------------------------
function Cell2D() {
  const c = 150, d = 90, h = 45
  const node = (x, y, l) => <g><circle cx={x} cy={y} r={7} style={{ fill: tone('var-a') }} /><Label x={x + 10} y={y - 8} t="var-a" anchor="start" size={13}>{l}</Label></g>
  return (
    <Svg w={300} h={300} label="2D-celle: P med naboene W, E, N, S, flatene w, e, n, s og avstandene δx, δy">
      <rect x={c - h} y={c - h} width={2 * h} height={2 * h} style={{ fill: tint('var-a', 14), stroke: tone('ink'), strokeWidth: 1.5 }} />
      {node(c, c, 'P')}{node(c - d, c, 'W')}{node(c + d, c, 'E')}{node(c, c - d, 'N')}{node(c, c + d, 'S')}
      <Label x={c - h - 6} y={c + 20} t="ink" anchor="end" size={12}>w</Label>
      <Label x={c + h + 6} y={c + 20} t="ink" anchor="start" size={12}>e</Label>
      <Label x={c - 20} y={c - h + 16} t="ink" size={12}>n</Label>
      <Label x={c - 20} y={c + h - 6} t="ink" size={12}>s</Label>
      <line x1={c - h} y1={c - h - 22} x2={c + h} y2={c - h - 22} style={line('var-d', { strokeWidth: 1.5 })} />
      <Label x={c + h + 6} y={c - h - 18} t="var-d" anchor="start" size={12}>δx</Label>
      <line x1={c + h + 22} y1={c - h} x2={c + h + 22} y2={c + h} style={line('var-d', { strokeWidth: 1.5 })} />
      <Label x={c + h + 26} y={c + h + 4} t="var-d" anchor="start" size={12}>δy</Label>
    </Svg>
  )
}
function FivePoint() {
  const c = 110, d = 60
  return (
    <Svg w={220} h={220} label="Fem-punkts stencil">
      <line x1={c - d} y1={c} x2={c + d} y2={c} style={line('muted', { strokeWidth: 1.5 })} />
      <line x1={c} y1={c - d} x2={c} y2={c + d} style={line('muted', { strokeWidth: 1.5 })} />
      {[[-1, 0, 'a_W'], [1, 0, 'a_E'], [0, -1, 'a_N'], [0, 1, 'a_S']].map(([dx, dy, l]) => (
        <g key={l}><circle cx={c + dx * d} cy={c + dy * d} r={9} style={{ fill: 'var(--bg)', stroke: tone('var-a'), strokeWidth: 2 }} />
          <Label x={c + dx * d + (dx ? 0 : 16)} y={c + dy * d + (dy < 0 ? -14 : dy > 0 ? 26 : 26)} t="ink" anchor={dx ? 'middle' : 'start'} size={12}>{l}</Label></g>
      ))}
      <circle cx={c} cy={c} r={10} style={{ fill: tone('var-a') }} />
      <Label x={c + 14} y={c - 10} t="ink" anchor="start" size={12}>a_P</Label>
    </Svg>
  )
}

// ---- Heat pulse ---------------------------------------------------------------------------------------------
function stepExplicit(T, r) {
  const n = T.length
  return T.map((t, i) => {
    const l = i > 0 ? T[i - 1] - t : 0, rr = i < n - 1 ? T[i + 1] - t : 0
    return t + r * (l + rr)
  })
}
function stepImplicit(T, r) {
  const n = T.length
  const sub = Array(n).fill(-r), sup = Array(n).fill(-r), diag = T.map((_, i) => 1 + r * ((i > 0) + (i < n - 1)))
  const b = T.slice(), d = diag.slice()
  for (let i = 1; i < n; i++) { const m = sub[i] / d[i - 1]; d[i] -= m * sup[i - 1]; b[i] -= m * b[i - 1] }
  const x = Array(n); x[n - 1] = b[n - 1] / d[n - 1]
  for (let i = n - 2; i >= 0; i--) x[i] = (b[i] - sup[i] * x[i + 1]) / d[i]
  return x
}
const T0 = [0, 0, 4, 0, 0]
function Bars({ T, w = 220, h = 90, ymax = 4, label }) {
  const bw = (w - 20) / T.length
  const signed = T.some((t) => t < -1e-9)
  const base = signed ? h / 2 + 10 : h - 4, span = signed ? h / 2 - 14 : h - 18
  const Y = (v) => base - (Math.max(-ymax, Math.min(ymax, v)) / ymax) * span
  return (
    <Svg w={w} h={h + 24} label={label}>
      <line x1={10} y1={Y(0)} x2={w - 10} y2={Y(0)} style={line('muted', { strokeWidth: 1 })} />
      {T.map((t, i) => {
        const y = Y(t), y0 = Y(0)
        return (
          <g key={i}>
            <rect x={10 + i * bw + 4} y={Math.min(y, y0)} width={bw - 8} height={Math.max(1, Math.abs(y0 - y))} style={{ fill: Math.abs(t) > ymax ? tone('trap') : tone('var-a') }} />
            <Label x={10 + i * bw + bw / 2} y={h + 18} t="ink" size={10}>{Math.abs(t) < 1e3 ? +t.toFixed(3) : t.toExponential(1)}</Label>
          </g>
        )
      })}
    </Svg>
  )
}
function PulseStatic() {
  const rows = [['n = 0', T0], ['n = 1', [0, 1, 2, 1, 0]], ['n = 2', [0.25, 1, 1.5, 1, 0.25]]]
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 12 }}>
      {rows.map(([l, T]) => (
        <div key={l} style={{ textAlign: 'center' }}>
          <Bars T={T} label={`Varmepuls ${l}`} />
          <div><M>{l}</M> · <M>{String.raw`\textstyle\sum T_i=${T.reduce((a, b) => a + b, 0)}`}</M></div>
        </div>
      ))}
    </div>
  )
}
function PulseInteractive() {
  const [impl, setImpl] = useState(false)
  const [r, setR] = useState(0.25)
  const [n, setN] = useState(1)
  let T = T0
  for (let k = 0; k < n; k++) T = impl ? stepImplicit(T, r) : stepExplicit(T, r)
  const sum = T.reduce((a, b) => a + b, 0)
  const b = (on, txt, fn) => (
    <button type="button" onClick={fn} aria-pressed={on}
      style={{ padding: '3px 12px', marginRight: 6, borderRadius: 6, border: '1px solid var(--border)', background: on ? tint('muted', 20) : 'transparent', color: 'inherit', cursor: 'pointer' }}>{txt}</button>
  )
  const maxAbs = Math.max(...T.map(Math.abs))
  return (
    <Diagram title="Varmepuls interaktivt: eksplisitt mot implisitt EVM"
      caption={String.raw`$T^0=(0,0,4,0,0)$ på fem celler med isolerte ender. Bryter mellom eksplisitt og implisitt EVM, slider $r=\delta t/\delta x^2\in[0.05,1]$ og en teller for antall steg. $\sum T_i$ er alltid 4. Den eksplisitte varianten blir ustabil for $r>\tfrac12$; den implisitte forblir stabil. Referanser: eksplisitt med $r=\tfrac14$ (to steg) og implisitt $T^1=(0.098,0.488,2.829,0.488,0.098)$. Stolper utenfor skalaen er røde.`}
      cite="[Forelesning26.pdf, lysbilde 7, 9–13]">
      <div style={{ width: '100%' }}>
        <div style={{ marginBottom: 8 }}>{b(!impl, 'Eksplisitt', () => setImpl(false))}{b(impl, 'Implisitt', () => setImpl(true))}</div>
        <div className="plot-controls">
          <label><span className="plot-param"><M>{String.raw`r=\vc{\delta t}/\vd{\delta x}^2`}</M> = <strong>{r.toFixed(2)}</strong></span>
            <input type="range" min={0.05} max={1} step={0.01} value={r} onChange={(e) => setR(Number(e.target.value))} /></label>
        </div>
        <div style={{ margin: '8px 0' }}>
          Steg <M>n</M> = <strong>{n}</strong>{' '}
          {b(false, '− 1', () => setN(Math.max(0, n - 1)))}{b(false, '+ 1', () => setN(Math.min(200, n + 1)))}{b(false, '+ 10', () => setN(Math.min(200, n + 10)))}{b(false, 'Nullstill', () => setN(0))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'center' }}><Bars T={T} w={460} h={180} label={`Varmepuls etter ${n} steg`} /></div>
        <p style={{ textAlign: 'center' }}>
          <M>{String.raw`\textstyle\sum T_i=${Math.abs(sum) < 1e6 ? sum.toFixed(4) : sum.toExponential(2)}`}</M> · maks <M>|T|</M> = <strong>{maxAbs < 1e4 ? maxAbs.toFixed(3) : maxAbs.toExponential(1)}</strong>
          {!impl && r > 0.5 && <> · <strong>r &gt; ½: eksplisitt er ustabil</strong></>}
        </p>
      </div>
    </Diagram>
  )
}

const C = ({ c }) => <Cite>{c}</Cite>

const FIN_M = String.raw`\begin{bmatrix}20&-5&&&\\-5&15&-5&&\\&-5&15&-5&\\&&-5&15&-5\\&&&-5&10\end{bmatrix}\mathbf{T}=\begin{bmatrix}1100\\100\\100\\100\\100\end{bmatrix}`

export default function Page() {
  return (
    <>
      <Section kind="intuition" title="Samme maskineri, fire utvidelser">
        <MentalModel>
          <p><T text={String.raw`Det samme maskineriet fra 1D-EVM, $a_P\va{T_P}=\sum a_{nb}\va{T_{nb}}+\vb{S_u}$, tåler tre utvidelser.`} /> <C c="[Forelesning25.pdf, lysbilde 3, 18; Forelesning26.pdf, lysbilde 6]" /></p>
          <p><T text={String.raw`**(1) Kilde som avhenger av $T$:** er den lineær, deler du den i $\vb{S_u}+\vb{S_P}T_P$. Er den ikke-lineær, lineariserer du rundt siste estimat og itererer (Newton).`} /> <C c="[Forelesning25.pdf, lysbilde 6, 11–14]" /></p>
          <p><T text="**(2) Isolert rand:** her er EVM enklere enn endelige differanser. Du stryker fluksleddet og trenger ingen fiktive punkter." /> <C c="[Forelesning25.pdf, lysbilde 8]" /></p>
          <p><T text={String.raw`**(3) 2D:** cellen får fire naboer ($W,E,N,S$) og fire flater, og du får fem-punkts stencilen. For $k\equiv1$ og $S\equiv0$ er systemet identisk med endelige differanser.`} /> <C c="[Forelesning25.pdf, lysbilde 16–19]" /></p>
          <p><T text={String.raw`**(4) Tid:** bruk fremoverdifferanse i tid og diskretiser høyresiden med EVM. Det eksplisitte skjemaet har den samme stabilitetsgrensen som før. Det implisitte er stabilt for alle $\vc{\delta t}$, men krever en lineær løsning per steg. Begge bevarer totalmengden eksakt.`} /> <C c="[Forelesning26.pdf, lysbilde 4–7, 11, 13]" /></p>
        </MentalModel>
      </Section>

      <Section kind="definition" title="Begreper">
        <Diagram title="Ribbe" cite="[Forelesning25.pdf, lysbilde 4]"
          caption={String.raw`Fem celler med $T_V$ ved roten, varmetap til $T_\infty$ langs siden og isolert spiss.`}>
          <Fin />
        </Diagram>
        <Columns>
          <Def term="Ribbelikning (Eks. 3.13)" cite="[IMAX3012.pdf, s. 147–148; Forelesning25.pdf, lysbilde 4–5]">
            {String.raw`$\frac{\partial}{\partial x}(kA\frac{\partial T}{\partial x})-hO(T-\ve{T_\infty})=0$. Med konstante $k,A$ blir den $T''-\vf{n^2}(T-\ve{T_\infty})=0$, der $\vf{n^2}=hO/(kA)$.`}
          </Def>
          <Def term="Analytisk løsning" cite="[Forelesning25.pdf, lysbilde 5]">
            {String.raw`$\frac{T-T_\infty}{T_V-T_\infty}=\frac{\cosh(n(L-x))}{\cosh(nL)}$.`}
          </Def>
        </Columns>
        <Columns>
          <Def term="Sluk på standardform" cite="[Forelesning25.pdf, lysbilde 5–6]">
            {String.raw`$\vb{S_u}=\vf{n^2}\vd{\delta x}\,\ve{T_\infty}$ og $\vb{S_P}=-\vf{n^2}\vd{\delta x}$. $S_P<0$ betyr at sluket fjerner mer varme jo varmere cellen er.`}
          </Def>
          <Def term="Node 1 (Dirichlet) med sluk" cite="[Forelesning25.pdf, lysbilde 7]">
            {String.raw`To bidrag til $S_P$ legges sammen: $S_P=-(n^2\delta x+2/\delta x)$ og $S_u=n^2\delta x\,T_\infty+\frac{2}{\delta x}T_V$.`}
          </Def>
        </Columns>
        <Columns>
          <Def term="Node 5 (isolert)" cite="[Forelesning25.pdf, lysbilde 8–9]">
            {String.raw`$a_E=0$, og $S_u$, $S_P$ kommer bare fra sluket. Diagonalen blir derfor 10, ikke 15.`}
          </Def>
          <Def term="Ikke-lineær kilde" cite="[Forelesning25.pdf, lysbilde 11, 13–14]">
            {String.raw`$S(T)\approx\big[S(T^*)-S'(T^*)T^*\big]+S'(T^*)\,T$, der første ledd gir $S_u$ og $S'(T^*)$ gir $S_P$. Iterasjonen er: gjett $T^*$, regn ut $S_u$ og $S_P$, løs, sett $T^*\leftarrow T$ og gjenta. Konvergensen er kvadratisk (Newton).`}
          </Def>
        </Columns>
        <Diagram title="Numerisk mot analytisk ribbe" cite="[Forelesning25.pdf, lysbilde 10]"
          caption="Numerisk 64.22, 36.91, 26.50, 22.60, 21.30 (punkter) mot analytisk 68.53, 37.87, 26.61, 22.54, 21.22 (stiplet). Avviket er størst ved roten (6.3 %).">
          <FinPlot />
        </Diagram>
        <Columns>
          <Diagram title="2D-celle" cite="[IMAX3012.pdf, s. 149, Figur 3.6; Forelesning25.pdf, lysbilde 16]"
            caption={String.raw`$P$ med $W$, $E$, $N$, $S$, flatene $w$, $e$, $n$, $s$ og avstandene $\delta x$, $\delta y$.`}>
            <Cell2D />
          </Diagram>
          <Diagram title="Fem-punkts stencil" cite="[IMAX3012.pdf, s. 150, Figur 3.7; Forelesning25.pdf, lysbilde 19]"
            caption={String.raw`$a_P$ i midten koblet til $a_W$, $a_E$, $a_N$, $a_S$.`}>
            <FivePoint />
          </Diagram>
        </Columns>
        <Columns>
          <Def term="2D-notasjon" cite="[IMAX3012.pdf, s. 149; Forelesning25.pdf, lysbilde 16–17]">
            {String.raw`Noder $W,E,N,S$ og flater $w,e,n,s$. Flatearealene er $A_w=A_e=\vd{\delta y}$ (ganger dybden) og $A_n=A_s=\vd{\delta x}$.`}
          </Def>
          <Def term="2D-randceller" cite="[IMAX3012.pdf, s. 150; Forelesning25.pdf, lysbilde 20]">
            {String.raw`Sett koeffisienten på randsiden til null og legg randfluksen inn i $S_u$ og $S_P$. Hjørneceller har to render og får dermed to kuttede koblinger.`}
          </Def>
        </Columns>
        <Columns>
          <Def term="Tid, grunnform" cite="[IMAX3012.pdf, s. 151; Forelesning26.pdf, lysbilde 4]">
            {String.raw`$T^{n+1}=T^n+\vc{\delta t}\,(T^n_{xx}+T^n_{yy})$. Bare venstresiden tilhører $t_{n+1}$, så høyresiden kan diskretiseres med endelige differanser eller med EVM.`}
          </Def>
          <Def term="Eksplisitt EVM" cite="[Forelesning26.pdf, lysbilde 6]">
            {String.raw`$T^{n+1}_P=T^n_P+\frac{\delta t}{|KV|}\big[a_WT^n_W+a_ET^n_E+a_ST^n_S+a_NT^n_N-a_PT^n_P\big]$. På et uniformt gitter er $\delta t\,a_W/|KV|=\delta t/\delta x^2$, altså samme skjema som endelige differanser.`}
          </Def>
        </Columns>
        <Columns>
          <Def term="Stabilitet og implisitt skjema" cite="[Forelesning26.pdf, lysbilde 7]">
            {String.raw`Det eksplisitte krever $\vc{\delta t}(1/\vd{\delta x}^2+1/\vd{\delta y}^2)\le\tfrac12$. Det implisitte, med høyresiden på nivå $n+1$, er stabilt for alle $\vc{\delta t}$.`}
          </Def>
          <Def term="Betingelsene" cite="[Forelesning26.pdf, lysbilde 8]">
            {String.raw`Initialbetingelsen brukes én gang for å fylle $T^0$. Randbetingelsene brukes i hvert tidssteg, med de samme modifiserte koeffisientene som i det stasjonære tilfellet.`}
          </Def>
        </Columns>
        <Columns>
          <Diagram title="Varmepuls med isolerte ender" cite="[Forelesning26.pdf, lysbilde 10–12]"
            caption={String.raw`$T^0=(0,0,4,0,0)$, $T^1=(0,1,2,1,0)$, $T^2=(0.25,1,1.5,1,0.25)$, med summen 4 på hvert nivå. Endelige differanser gir i stedet sum 4.5 ved $n=2$.`}>
            <PulseStatic />
          </Diagram>
          <Def term="Bevaringstest" cite="[Forelesning26.pdf, lysbilde 11–13]">
            {String.raw`Med isolerte render er $\sum_iT_i^{n+1}=\sum_iT_i^n$ eksakt, både eksplisitt og implisitt. Endelige differanser med fiktive punkter gir ikke dette automatisk.`}
          </Def>
        </Columns>
      </Section>

      <Section kind="equation" title="Formler">
        <Eq id="ribbe" />
        <Gap>enhet for varmeovergangskoeffisienten h er ikke oppgitt i materialet.</Gap>
        <Eq id="linear" />
        <Eq id="evm2d" />
        <Eq id="tid" />
        <p><T text={String.raw`Stabilitet for eksplisitt: $\vc{\delta t}\big(\tfrac1{\vd{\delta x}^2}+\tfrac1{\vd{\delta y}^2}\big)\le\tfrac12$.`} /> <C c="[Forelesning26.pdf, lysbilde 7]" /></p>
        <Eq id="kode" />
        <p><T text={String.raw`Her er $K$ matrisen med $a_P$ (inkludert $-S_P$) på diagonalen og $-a_{nb}$ utenfor.`} /> <C c="[Forelesning26.pdf, lysbilde 18–20]" /></p>
        <PulseInteractive />
      </Section>

      <Section kind="example" title="Eksempler">
        <Example
          title={String.raw`Eks. 3.13, ribbe: $n^2=25$ m⁻², $L=1$ m, $T_V=100$ °C, $T_\infty=20$ °C, isolert spiss, 5 KV med $\delta x=0.2$`}
          cite="[IMAX3012.pdf, s. 147–148; Forelesning25.pdf, lysbilde 4–10]"
          steps={[
            { title: 'Indre noder', body: String.raw`$a_W=a_E=1/0.2=5$, $S_P=-25\cdot0.2=-5$, $S_u=5\cdot20=100$ og $a_P=15$.` },
            { title: 'Node 1', body: String.raw`$a_W=0$, $a_E=5$, $S_P=-(5+10)=-15$, $S_u=100+10T_V=1100$ og $a_P=20$.` },
            { title: 'Node 5 (isolert)', body: String.raw`$a_W=5$, $a_E=0$, $S_P=-5$, $S_u=100$ og $a_P=10$.` },
            { title: 'Systemet', body: <div style={{ overflowX: 'auto' }}><D>{FIN_M}</D></div> },
            { title: 'Løsning', body: String.raw`$T=(64.22,\ 36.91,\ 26.50,\ 22.60,\ 21.30)$ mot analytisk $(68.53,\ 37.87,\ 26.61,\ 22.54,\ 21.22)$. Avviket er 6.3 % ved roten, der profilen er brattest.` },
          ]}
          result="Systemet og den analytiske løsningen er løst på nytt, med de samme tallene."
        />
        <Trap title="Feil i kilden" cite="[IMAX3012.pdf, s. 148]">
          <ul>
            <li><T text={String.raw`Node 1 har $S_P=-2n^2\delta x-\frac2{\delta x}$. Riktig er $-n^2\delta x-\frac2{\delta x}=-15$, som tabellen deres selv bruker.`} /></li>
            <li><T text={String.raw`Likningen for node 5 skriver $\frac{T_P-T_V}{\delta x/2}$. Den skal være $\frac{T_P-T_W}{\delta x}$.`} /></li>
            <li><T text="Siste rad i koeffisienttabellen er merket node «6», men skal være node 5." /></li>
          </ul>
          Tallene i løsningen er riktige.
        </Trap>
        <FadedExample
          title={String.raw`Varmepuls: 5 like celler på $[0,1]$, $k=A=1$, isolerte ender, $T^0=(0,0,4,0,0)$, $r=\delta t/\delta x^2=\tfrac14$`}
          cite="[Forelesning26.pdf, lysbilde 9–13]"
          steps={[
            { body: String.raw`Hvilke formler gjelder for indre celler og for endecellene? Svar: indre celler: $T_i^{n+1}=T_i^n+r(T_{i-1}^n-2T_i^n+T_{i+1}^n)$. Endecellene: $T_1^{n+1}=T_1^n+r(T_2^n-T_1^n)$ og tilsvarende for $T_5$.`, hidden: true },
            { body: String.raw`Ta ett steg. Svar: $T^1=(0,1,2,1,0)$.`, hidden: true },
            { body: String.raw`Ta ett steg til. Svar: $T^2=(0.25,1,1.5,1,0.25)$, og summen er fortsatt 4.`, hidden: true },
            { body: String.raw`Hva gir det implisitte skjemaet for $T^1$? Svar: løs $\begin{bmatrix}1.25&-0.25&&&\\-0.25&1.5&-0.25&&\\&\ddots&\ddots&\ddots&\\&&&-0.25&1.25\end{bmatrix}T^1=T^0$, som gir $T^1=(0.098,0.488,2.829,0.488,0.098)$. Kolonnesummene er 1, så summen er bevart.`, hidden: true },
          ]}
        />
      </Section>

      <Section kind="trap" title="Eksamensfeller">
        <Trap title="Diagonalen i den isolerte randcellen" cite="[Forelesning25.pdf, lysbilde 9]">
          {String.raw`Den er $a_W-S_P$ (10 i ribbeeksempelet), ikke $2a_W-S_P$.`}
        </Trap>
        <Trap title={String.raw`To bidrag til $S_P$ i en Dirichlet-celle med sluk`} cite="[Forelesning25.pdf, lysbilde 7]">
          {String.raw`Legg sammen $-n^2\delta x$ og $-2/\delta x$.`}
        </Trap>
        <Trap title="2D-flukser i feil retning" cite="[Forelesning25.pdf, lysbilde 17]">
          {String.raw`n- og s-flatene bruker $\partial/\partial y$ og $\delta y$, ikke $\partial/\partial x$.`}
        </Trap>
        <Trap title={String.raw`Eksplisitt skjema med for stor $\delta t$`} cite="[Forelesning26.pdf, lysbilde 7]">
          {String.raw`Grensen er $\delta t(1/\delta x^2+1/\delta y^2)\le\tfrac12$, altså $r\le\tfrac14$ i 2D.`}
        </Trap>
        <Trap title="Hjørneceller" cite="[Forelesning25.pdf, lysbilde 20]">
          De har to kuttede koblinger og to randbidrag.
        </Trap>
        <Trap title="Feil i kilden" cite="[IMAX3012.pdf, s. 149]">
          {String.raw`Notatene skriver $\Gamma_nA_n\big(\frac{\partial\phi}{\partial x}\big)_n$ og $\Gamma_sA_s\big(\frac{\partial\phi}{\partial x}\big)_s$. Det skal være $\partial\phi/\partial y$, som forelesningen og notatenes egen (3.57) med $\delta y_{PN}$ og $\delta y_{SP}$ viser.`}
        </Trap>
        <Gap>notatenes A.8 «Sammendrag: Endelig volum metode» (s. 160) er ikke lest i sin helhet. Den behandles på side 35.</Gap>
      </Section>
    </>
  )
}
