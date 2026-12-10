import { useState } from 'react'
import {
  Section, MentalModel, Def, Eq, Example, FadedExample, Trap, Columns, Cite,
  Diagram, Svg, Label, M, D, T, tone,
} from '../components'

// Variable colors (one role each, the whole page):
//   a = T (temperatur)   b = k (varmeledningsevne)   c = q / S (kilde)   d = δx / d (avstander)   e = A (areal)

export const meta = {
  title: 'EVM i 1D – randceller, kildeledd og gjennomregnede stav-eksempler',
  topic: 'numeriske-metoder',
  examWeight: {
    level: 'high',
    note: 'V2026-mai 13 er et helt langsvar: skisse med P/W/E/w/e/δx, M og b fra koeffisienttabellen, og en endring i EVM-koden. V2026-feb 5 er flervalg om kode med randverdier inn via F[0] og F[-1]. Forelesning27 oppgave 15 har samme oppsett.',
  },
  examTasks: [
    'V2026-mai task 13: skisse, M og b fra tabellen, og en kodeendring. [26Kont_IMAx3012_LF.pdf, s. 10–12]',
    'V2026-feb task 5: EVM-kode med 5 KV, T_V = 100, T_H = 500 og S = 0 (side 32). [26KontFebruar_IMAx3012_LF.pdf, s. 4]',
    'Forelesning27 Oppgave 15: T = (125, 175, 225, 275). [Forelesning27.pdf, Løsning 15]',
  ],
  buildsOn: ['27-initial-og-randbetingelser', '28-varmeligningen-bevaringslov', '30-neumann-fiktivt-punkt', '32-evm-prinsipp'],
  usedIn: ['34-evm-2d-og-tid'],
  sources: [
    '[IMAX3012.pdf, s. 141–148]',
    '[Forelesning24.pdf, lysbilde 3–23]',
    '[26Kont_IMAx3012_LF.pdf, s. 10–12]',
    '[26KontFebruar_IMAx3012_LF.pdf, s. 4]',
    '[Forelesning27.pdf, Oppgave 15, Løsning 15]',
    '[Forelesning26.pdf, lysbilde 9]',
  ],
  questions: [
    { id: 'p1', kind: 'pretest',
      q: String.raw`Hva er $S_u$ og $S_P$ for randcellen til venstre med kjent $T_V$ på et uniformt gitter?`,
      a: String.raw`$S_u=\frac{2kA}{\delta x}T_V$ og $S_P=-\frac{2kA}{\delta x}$, med $a_W=0$. [IMAX3012.pdf, s. 143; Forelesning24.pdf, lysbilde 7]` },
    { id: 'p2', kind: 'pretest',
      q: 'Hvorfor kommer faktoren 2 inn?',
      a: String.raw`Avstanden fra randnoden til randflaten er $\delta x/2$, ikke $\delta x$. Generelt er det $kA/d$, der $d$ er avstanden fra noden til randen. [Forelesning24.pdf, lysbilde 6, 8]` },
    { id: 'p3', kind: 'pretest',
      q: String.raw`Hva er $S_u$ fra en konstant kilde $q$ i en celle?`,
      a: String.raw`$S_u=qA\,\delta x$, altså $q$ ganget med cellevolumet. [Forelesning24.pdf, lysbilde 13]` },
    { id: 't1',
      q: String.raw`Eks. 3.12: plate med $k=0.5$, $A=1$, $q=10^6$ W/m³, $\delta x=0.004$ m. Hva er $kA/\delta x$, $2kA/\delta x$ og $qA\delta x$?`,
      a: '125 W/K, 250 W/K og 4000 W. [Forelesning24.pdf, lysbilde 15]' },
    { id: 't2',
      q: 'Hvorfor er feilen i Eks. 3.12 lik (4 °C) i alle nodene?',
      a: String.raw`For en parabel er sentraldifferansen for $T''$ eksakt i de indre nodene. Feilen kommer fra randfluksen over $\delta x/2$ og forplanter seg uendret innover. Feilen går mot null som $\delta x^2$. [Forelesning24.pdf, lysbilde 17, 23. Delspørsmålene står i forelesningen uten fasit.]` },
    { id: 't3',
      q: String.raw`Kilden $S=1200x^2$ W/m³ på $[0,1]$ med fem celler. Hva er $S_u$ i celle 5 integrert, og hva er den med midtpunktregel?`,
      a: String.raw`$400(1^3-0.8^3)=195.2$ W integrert, og $194.4$ W med midtpunktregel. [Forelesning24.pdf, lysbilde 19]` },
    { id: 't4',
      q: 'Hvordan ser randcellen ut for en isolert ende?',
      a: String.raw`Ingen fluks inn eller ut, så $a_W=0$ og ingen randkilde. Cellen kobles bare til sin indre nabo. [Forelesning26.pdf, lysbilde 9]` },
  ],
  equations: [
    {
      id: 'indre', label: 'Indre noder',
      tex: String.raw`a_P\va{T_P}=a_W\va{T_W}+a_E\va{T_E}+S_u,\qquad a_W=a_E=\frac{\vb{k}\ve{A}}{\vd{\delta x}},\quad a_P=a_W+a_E-S_P`,
      vars: [
        { sym: String.raw`\vb{k}`, desc: 'varmeledningsevne', unit: String.raw`\text{W/(m·K)}` },
        { sym: String.raw`\ve{A}`, desc: 'tverrsnittsareal', unit: String.raw`\text{m}^2` },
        { sym: String.raw`\vd{\delta x}`, desc: 'cellebredde', unit: String.raw`\text{m}` },
        { sym: String.raw`a_W,\ a_E`, desc: 'koeffisienter', unit: String.raw`\text{W/K}` },
      ],
      cite: '[IMAX3012.pdf, s. 143; Forelesning24.pdf, lysbilde 5, 15]',
      check: { status: 'verified', note: 'Forelesning24 lysbilde 5, identisk.' },
    },
    {
      id: 'rand', label: String.raw`Randnode (venstre, kjent T_V, uniformt gitter)`,
      tex: String.raw`a_W=0,\quad a_E=\frac{\vb{k}\ve{A}}{\vd{\delta x}},\quad S_u=\frac{2\vb{k}\ve{A}}{\vd{\delta x}}\va{T_V}\ (+\,\vc{q}\ve{A}\vd{\delta x}),\quad S_P=-\frac{2\vb{k}\ve{A}}{\vd{\delta x}}`,
      vars: [],
      cite: '[IMAX3012.pdf, s. 143, (3.47); Forelesning24.pdf, lysbilde 7, 14]',
      check: { status: 'verified', note: 'Forelesning24 lysbilde 7 og 14; IMAX (3.47) (PDF-side 145).' },
    },
    {
      id: 'randgen', label: 'Randnode, generelt gitter',
      tex: String.raw`S_P=-\frac{\vb{k}\ve{A}}{\vd{d}},\qquad S_u=\frac{\vb{k}\ve{A}}{\vd{d}}\va{T_V}`,
      vars: [
        { sym: String.raw`\vd{d}`, desc: 'avstand fra randflaten til randnoden', unit: String.raw`\text{m}` },
      ],
      cite: '[Forelesning24.pdf, lysbilde 8]',
      check: { status: 'verified', note: 'Forelesning24 lysbilde 8, identisk.' },
    },
    {
      id: 'kilde', label: 'Kilde integrert over celle',
      tex: String.raw`S_u=\ve{A}\int_{x_w}^{x_e}\vc{S(x)}\,dx\qquad(\text{konstant }\vc{q}:\ S_u=\vc{q}\ve{A}\,\vd{\delta x})`,
      vars: [],
      cite: '[Forelesning24.pdf, lysbilde 13, 19]',
      check: { status: 'verified', note: 'Forelesning24 lysbilde 13 (konstant q) og 19 (integrert), identisk.' },
    },
  ],
}

// ---- helpers ------------------------------------------------------------------------------
function frame({ xr, yr, w, h, pad = 30 }) {
  const sx = (w - 2 * pad) / (xr[1] - xr[0]), sy = (h - 2 * pad) / (yr[1] - yr[0])
  return { X: (x) => pad + (x - xr[0]) * sx, Y: (y) => h - pad - (y - yr[0]) * sy, sx, sy, xr, yr, w, h, pad }
}
const line = (t, extra = {}) => ({ fill: 'none', stroke: tone(t), strokeWidth: 2, ...extra })
const tint = (t, p = 14) => `color-mix(in srgb, ${tone(t)} ${p}%, transparent)`

// ---- Visual 1: rod with five cells -----------------------------------------------------------------
function Rod() {
  const x0 = 50, w = 92, y = 70, n = 5
  return (
    <Svg w={560} h={170} label="Stav med fem celler: T_V og T_H på endeflatene, noder 1–5 midt i cellene">
      <rect x={x0} y={y - 26} width={w * n} height={52} style={{ fill: tint('var-a', 10), stroke: tone('ink'), strokeWidth: 1.5 }} />
      {Array.from({ length: n - 1 }, (_, k) => <line key={k} x1={x0 + (k + 1) * w} y1={y - 26} x2={x0 + (k + 1) * w} y2={y + 26} style={line('ink', { strokeWidth: 1, strokeDasharray: '4 3' })} />)}
      <line x1={x0} y1={y - 36} x2={x0} y2={y + 36} style={line('ink', { strokeWidth: 3 })} />
      <line x1={x0 + n * w} y1={y - 36} x2={x0 + n * w} y2={y + 36} style={line('ink', { strokeWidth: 3 })} />
      <Label x={x0} y={y - 42} t="var-a" size={13}>T_V</Label>
      <Label x={x0 + n * w} y={y - 42} t="var-a" size={13}>T_H</Label>
      {Array.from({ length: n }, (_, k) => (
        <g key={k}><circle cx={x0 + (k + 0.5) * w} cy={y} r={6} style={{ fill: tone('var-a') }} />
          <Label x={x0 + (k + 0.5) * w} y={y + 20} t="ink" size={12}>{k + 1}</Label></g>
      ))}
      {/* node 2 labels */}
      <Label x={x0 + 0.5 * w} y={y - 10} t="muted" size={11}>W</Label>
      <Label x={x0 + 1.5 * w} y={y - 10} t="muted" size={11}>P</Label>
      <Label x={x0 + 2.5 * w} y={y - 10} t="muted" size={11}>E</Label>
      <Label x={x0 + w} y={y - 32} t="muted" size={11}>w</Label>
      <Label x={x0 + 2 * w} y={y - 32} t="muted" size={11}>e</Label>
      <line x1={x0 + w} y1={y + 44} x2={x0 + 2 * w} y2={y + 44} style={line('var-d', { strokeWidth: 1.5 })} />
      <line x1={x0 + w} y1={y + 38} x2={x0 + w} y2={y + 50} style={line('var-d', { strokeWidth: 1.5 })} />
      <line x1={x0 + 2 * w} y1={y + 38} x2={x0 + 2 * w} y2={y + 50} style={line('var-d', { strokeWidth: 1.5 })} />
      <Label x={x0 + 1.5 * w} y={y + 64} t="var-d" size={12}>δx</Label>
    </Svg>
  )
}

// ---- Visual 2: boundary cell -----------------------------------------------------------------------
function BoundaryCell() {
  const V = 40, P = 150, E = 330, y = 60
  const dim = (a, b, yy, l) => (
    <g><line x1={a} y1={yy} x2={b} y2={yy} style={line('var-d', { strokeWidth: 1.5 })} />
      <line x1={a} y1={yy - 6} x2={a} y2={yy + 6} style={line('var-d', { strokeWidth: 1.5 })} />
      <line x1={b} y1={yy - 6} x2={b} y2={yy + 6} style={line('var-d', { strokeWidth: 1.5 })} />
      <Label x={(a + b) / 2} y={yy + 18} t="var-d" size={12}>{l}</Label></g>
  )
  return (
    <Svg w={380} h={150} label="Randflaten V, avstanden δx/2 (generelt d) til P og δx til E">
      <line x1={V} y1={y} x2={370} y2={y} style={line('ink', { strokeWidth: 1.5 })} />
      <line x1={V} y1={y - 30} x2={V} y2={y + 30} style={line('ink', { strokeWidth: 3 })} />
      <line x1={260} y1={y - 22} x2={260} y2={y + 22} style={line('ink', { strokeWidth: 1, strokeDasharray: '4 3' })} />
      <Label x={V} y={y - 36} t="var-a" size={13}>V (T_V kjent)</Label>
      <Label x={260} y={y - 28} t="muted" size={11}>e</Label>
      <circle cx={P} cy={y} r={7} style={{ fill: tone('var-a') }} /><Label x={P} y={y - 14} t="var-a" size={13}>P</Label>
      <circle cx={E} cy={y} r={7} style={{ fill: tone('var-a') }} /><Label x={E} y={y - 14} t="var-a" size={13}>E</Label>
      {dim(V, P, y + 40, 'δx/2  (generelt d)')}
      {dim(P, E, y + 40 + 0, '')}
      <Label x={(P + E) / 2} y={y + 58} t="var-d" size={12}>δx</Label>
    </Svg>
  )
}

// ---- Coefficient table (V2026-mai 13) --------------------------------------------------------------
const COEF = [
  ['1', '0', '100', String.raw`200T_V`, '−200', '300'],
  ['2', '100', '100', '0', '0', '200'],
  ['3', '100', '100', '0', '0', '200'],
  ['4', '100', '100', '0', '0', '200'],
  ['5', '100', '0', String.raw`200T_H`, '−200', '300'],
]
function CoefTable() {
  const td = { padding: '4px 8px', borderBottom: '1px solid var(--border)', textAlign: 'right' }
  return (
    <div style={{ overflowX: 'auto', width: '100%' }}>
      <table style={{ borderCollapse: 'collapse', margin: '0 auto' }}>
        <thead><tr>{['node', 'a_W', 'a_E', 'S_u', 'S_P', 'a_P'].map((h) => <th key={h} style={td}>{h === 'node' ? h : <M>{h}</M>}</th>)}</tr></thead>
        <tbody>{COEF.map((r) => (
          <tr key={r[0]} style={{ background: r[0] === '1' || r[0] === '5' ? tint('var-a', 10) : undefined }}>
            {r.map((c, i) => <td key={i} style={td}>{i === 3 ? <M>{c}</M> : c}</td>)}
          </tr>
        ))}</tbody>
      </table>
    </div>
  )
}

// ---- Eks. 3.12 solver --------------------------------------------------------------------------------
const L = 0.02, K = 0.5, A = 1, TV = 100, TH = 200
function solve(q, N) {
  const dx = L / N, a = K * A / dx
  const sub = [], diag = [], sup = [], b = []
  for (let i = 0; i < N; i++) {
    const aW = i === 0 ? 0 : a, aE = i === N - 1 ? 0 : a, SP = i === 0 || i === N - 1 ? -2 * a : 0
    sub.push(-aW); sup.push(-aE); diag.push(aW + aE - SP)
    b.push(q * A * dx + (i === 0 ? 2 * a * TV : 0) + (i === N - 1 ? 2 * a * TH : 0))
  }
  for (let i = 1; i < N; i++) { const m = sub[i] / diag[i - 1]; diag[i] -= m * sup[i - 1]; b[i] -= m * b[i - 1] }
  const T = Array(N); T[N - 1] = b[N - 1] / diag[N - 1]
  for (let i = N - 2; i >= 0; i--) T[i] = (b[i] - sup[i] * T[i + 1]) / diag[i]
  return T.map((t, i) => ({ x: (i + 0.5) * dx, t }))
}
const exact = (q, x) => ((TH - TV) / L + q / (2 * K) * (L - x)) * x + TV

function Eks312({ interactive = true }) {
  const [q, setQ] = useState(1e6)
  const [N, setN] = useState(5)
  const pts = solve(q, N)
  const errs = pts.map((p) => p.t - exact(q, p.x))
  const tmax = Math.max(TH, ...pts.map((p) => p.t), ...Array.from({ length: 21 }, (_, i) => exact(q, (i / 20) * L))) + 20
  const F = frame({ xr: [0, L], yr: [0, Math.max(300, tmax)], w: 560, h: 280, pad: 40 })
  const curve = Array.from({ length: 101 }, (_, i) => { const x = (i / 100) * L; return `${F.X(x)},${F.Y(exact(q, x))}` }).join(' ')
  const btn = (n) => (
    <button key={n} type="button" onClick={() => setN(n)} aria-pressed={N === n}
      style={{ padding: '3px 12px', marginRight: 6, borderRadius: 6, border: '1px solid var(--border)', background: N === n ? tint('muted', 20) : 'transparent', color: 'inherit', cursor: 'pointer' }}>N = {n}</button>
  )
  const emin = Math.min(...errs), emax = Math.max(...errs)
  return (
    <div style={{ width: '100%' }}>
      {interactive && (
        <>
          <div style={{ marginBottom: 8 }}>{[5, 10, 20].map(btn)}</div>
          <div className="plot-controls">
            <label><span className="plot-param"><M>{String.raw`\vc{q}`}</M> = <strong>{(q / 1e6).toFixed(2)}·10⁶ W/m³</strong></span>
              <input type="range" min={0} max={2e6} step={5e4} value={q} onChange={(e) => setQ(Number(e.target.value))} /></label>
          </div>
        </>
      )}
      <div style={{ display: 'flex', justifyContent: 'center' }}>
      <Svg w={560} h={280} label="Numerisk løsning (punkter) mot analytisk løsning (kurve) for Eks. 3.12">
        <line x1={F.X(0)} y1={F.Y(0)} x2={F.X(L)} y2={F.Y(0)} style={line('muted', { strokeWidth: 1 })} />
        <line x1={F.X(0)} y1={F.Y(0)} x2={F.X(0)} y2={F.Y(F.yr[1])} style={line('muted', { strokeWidth: 1 })} />
        {[0, 0.01, 0.02].map((x) => <Label key={x} x={F.X(x)} y={F.Y(0) + 16} t="muted" size={11}>{x}</Label>)}
        {[100, 200, 300].filter((v) => v <= F.yr[1]).map((v) => <Label key={v} x={F.X(0) - 6} y={F.Y(v) + 4} t="muted" anchor="end" size={11}>{v}</Label>)}
        <Label x={F.X(L) - 4} y={F.Y(0) - 8} t="muted" anchor="end" size={11}>x (m)</Label>
        <Label x={F.X(0) + 6} y={F.Y(F.yr[1]) + 4} t="muted" anchor="start" size={11}>T (°C)</Label>
        <polyline points={curve} style={line('ink', { strokeWidth: 1.5, strokeDasharray: '5 3' })} />
        {pts.map((p, i) => <circle key={i} cx={F.X(p.x)} cy={F.Y(p.t)} r={N > 10 ? 3.5 : 5} style={{ fill: tone('var-a') }} />)}
        {N === 5 && pts.map((p, i) => <Label key={i} x={F.X(p.x)} y={F.Y(p.t) - 10} t="var-a" size={11}>{p.t.toFixed(0)}</Label>)}
      </Svg>
      </div>
      <p style={{ textAlign: 'center' }}>
        Avvik numerisk − analytisk: <strong>{Math.abs(emax - emin) < 0.01 ? `${emax.toFixed(2)} °C i alle ${N} nodene` : `${emin.toFixed(2)} til ${emax.toFixed(2)} °C`}</strong>
      </p>
    </div>
  )
}

const C = ({ c }) => <Cite>{c}</Cite>

const M5 = String.raw`M=\begin{bmatrix}300&-100&0&0&0\\-100&200&-100&0&0\\0&-100&200&-100&0\\0&0&-100&200&-100\\0&0&0&-100&300\end{bmatrix},\qquad \mathbf{b}=\begin{bmatrix}200T_V\\0\\0\\0\\200T_H\end{bmatrix}`

export default function Page() {
  return (
    <>
      <Section kind="intuition" title="Randen blir en kilde">
        <MentalModel>
          <p><T text={String.raw`Den generelle EVM-likningen fra side 32 er uendret: $\vb{k}$ tar plassen til $\Gamma$, og $\va{T}$ tar plassen til $\phi$.`} /> <C c="[Forelesning24.pdf, lysbilde 3]" /> <T text={String.raw`I de indre cellene er $a_W=a_E=\vb{k}\ve{A}/\vd{\delta x}$ og $a_P=a_W+a_E$.`} /> <C c="[IMAX3012.pdf, s. 142–143; Forelesning24.pdf, lysbilde 5]" /></p>
          <p><T text="Det nye er randcellene. Randnoden har ingen nabo på utsiden, randflaten ligger bare en halv cellebredde unna, og randtemperaturen er kjent." /> <C c="[Forelesning24.pdf, lysbilde 6]" /> <T text={String.raw`Trikset er å kutte koblingen utover ($a_W=0$) og legge randfluksen inn som en **kilde**, $S_u+S_PT_P$ med $S_u=\frac{2kA}{\delta x}T_V$ og $S_P=-\frac{2kA}{\delta x}$.`} /> <C c="[IMAX3012.pdf, s. 143; Forelesning24.pdf, lysbilde 7]" /></p>
          <p><T text={String.raw`Er løsningen lineær (ingen kilde), blir EVM eksakt. Med konstant kilde er løsningen en parabel, og da får du en konstant feil som går mot null som $\vd{\delta x}^2$.`} /> <C c="[Forelesning24.pdf, lysbilde 10, 17]" /></p>
        </MentalModel>
      </Section>

      <Section kind="definition" title="Begreper">
        <Diagram title="Stav med fem celler" cite="[IMAX3012.pdf, s. 142, Figur 3.4; Forelesning24.pdf, lysbilde 4; 26Kont_IMAx3012_LF.pdf, s. 11, Figur 1]"
          caption={String.raw`$T_V$ og $T_H$ på endeflatene, noder 1–5 midt i cellene og $\delta x$ markert. For node 2 er $W$, $P$, $E$, $w$ og $e$ merket.`}>
          <Rod />
        </Diagram>
        <Columns>
          <Def term="Styrelikning" cite="[Forelesning24.pdf, lysbilde 3]">
            {String.raw`$\frac{\partial}{\partial x}\big(\vb{k}\frac{\partial \va{T}}{\partial x}\big)+\vc{S}=0$, der $\vb{k}$ er varmeledningsevne.`}
          </Def>
          <Def term="Indre noder" cite="[IMAX3012.pdf, s. 143, (3.44); Forelesning24.pdf, lysbilde 5]">
            {String.raw`$a_W=a_E=\vb{k}\ve{A}/\vd{\delta x}$, $a_P=a_W+a_E$, og $S_u=S_P=0$ uten kilde.`}
          </Def>
        </Columns>
        <Columns>
          <Diagram title="Randcellen" cite="[Forelesning24.pdf, lysbilde 6, 8]"
            caption={String.raw`Randflaten $V$, $\delta x/2$ (eller generelt $d$) til $P$ og $\delta x$ til $E$.`}>
            <BoundaryCell />
          </Diagram>
          <div>
            <Def term="Randnode med kjent randtemperatur (Dirichlet)" cite="[IMAX3012.pdf, s. 143, (3.45)–(3.47); Forelesning24.pdf, lysbilde 6–7]">
              {String.raw`Balansen er $kA\frac{T_E-T_P}{\delta x}-kA\frac{T_P-T_V}{\delta x/2}=0$, som gir $\frac{3kA}{\delta x}T_P=\frac{kA}{\delta x}T_E+\frac{2kA}{\delta x}T_V$.`}
            </Def>
            <Def term="Generelt gitter" cite="[Forelesning24.pdf, lysbilde 8]">
              {String.raw`$S_P=-kA/\vd{d}$ og $S_u=(kA/\vd{d})T_V$, der $\vd{d}$ er avstanden fra randflaten til randnoden. Bruker du faktoren 2 på et ujevnt gitter uten å tenke, får du feil avstand.`}
            </Def>
          </div>
        </Columns>
        <Columns>
          <Def term="Konstant kilde" cite="[Forelesning24.pdf, lysbilde 13–14]">
            {String.raw`$\iiint_{KV}\vc{q}\,dV=\vc{q}\ve{A}\vd{\delta x}$ gir $S_u=qA\delta x$ i alle celler. I randcellene blir det $S_u=\frac{2kA}{\delta x}T_V+qA\delta x$.`}
          </Def>
          <Def term="Romvarierende kilde" cite="[Forelesning24.pdf, lysbilde 19, 21]">
            {String.raw`$S_u=\ve{A}\int_{x_w}^{x_e}\vc{S(x)}\,dx$. Bruker du midtpunktverdien $S(x_P)A\delta x$ i stedet, legger du inn litt for lite energi (396 W mot 400 W i eksempelet).`}
          </Def>
        </Columns>
        <Columns>
          <Def term="Energiregnskap" cite="[Forelesning24.pdf, lysbilde 21]">
            Teleskoperingen garanterer at fluksen ut gjennom endene er lik den kilden du faktisk la inn.
          </Def>
          <Def term="Isolert ende (Neumann)" cite="[Forelesning26.pdf, lysbilde 9]">
            {String.raw`Ingen fluks gjennom randen, så randcellen får verken $S_u$ eller $S_P$ fra randen og bare sin indre nabo. Eksempel: $T_1^{n+1}=T_1^n+r(T_2^n-T_1^n)$.`}
          </Def>
        </Columns>
        <Columns>
          <Diagram title="Koeffisienttabell" cite="[Forelesning24.pdf, lysbilde 9; 26Kont_IMAx3012_LF.pdf, s. 10]"
            caption={String.raw`Kolonnene $a_W$, $a_E$, $S_u$, $S_P$, $a_P$ per node, her med $kA/\delta x=100$ (V2026-mai 13). Randcellene er markert.`}>
            <CoefTable />
          </Diagram>
          <Def term="Systemform" cite="[26Kont_IMAx3012_LF.pdf, s. 11–12]">
            {String.raw`$-a_WT_W+a_PT_P-a_ET_E=S_u$ i hver node gir $M\mathbf{T}=\mathbf{b}$, der $M$ er tridiagonal med $a_P$ på diagonalen og $-a_W$, $-a_E$ ved siden av.`}
          </Def>
        </Columns>
        <Diagram title="Parabel med kilde (Eks. 3.12)" cite="[Forelesning24.pdf, lysbilde 16–17]"
          caption="Numerisk løsning 150, 218, 254, 258, 230 (punkter) mot analytisk 146, 214, 250, 254, 226 (stiplet). Konstant avvik på 4 °C.">
          <Eks312 interactive={false} />
        </Diagram>
      </Section>

      <Section kind="equation" title="Formler">
        <Eq id="indre" />
        <Eq id="rand" />
        <Eq id="randgen" />
        <Eq id="kilde" />
        <Trap title="Feil i kilden" cite="[IMAX3012.pdf, s. 143]">
          {String.raw`Notatene (3.45) skriver $\frac{T_P-T_V}{\partial x/2}$ i stedet for $\delta x/2$. I (3.46) mangler $A$ i leddet $\frac{k}{\delta x}T_E$. Formlene i (3.47) er likevel riktige.`}
        </Trap>
        <Diagram title="Eks. 3.12 interaktivt: kilde og gitter"
          caption={String.raw`Plate med $L=0.02$ m, $k=0.5$ W/(m·K), $T_V=100$ °C og $T_H=200$ °C. Slider for kilde $q\in[0,\,2\cdot10^6]$ W/m³ og knapper for antall celler $N\in\{5,10,20\}$. Punktene er EVM, den stiplede kurven er $T(x)=\big[\frac{T_H-T_V}{L}+\frac{q}{2k}(L-x)\big]x+T_V$. Referansen $q=10^6$, $N=5$ er fra forelesningen.`}
          cite="[Forelesning24.pdf, lysbilde 12–17]">
          <Eks312 />
        </Diagram>
      </Section>

      <Section kind="example" title="Eksempler">
        <Example
          title={String.raw`V2026-mai oppgave 13: stav med $L=0.5$ m, $Ak=10$ W/°C, 5 noder med fast $\delta x$, ingen kilde`}
          cite="[26Kont_IMAx3012_LF.pdf, s. 10–12]"
          steps={[
            { title: 'Tabellen', body: String.raw`Tabellen gir $kA/\delta x=100$, så $\delta x=0.1$. Indre noder har $(a_W,a_E,a_P)=(100,100,200)$. Node 1 har $(0,100,300)$ med $S_u=200T_V$, og node 5 har $(100,0,300)$ med $S_u=200T_H$.` },
            { title: 'Likninger', body: String.raw`Bruk $-a_WT_W+a_PT_P-a_ET_E=S_u$ for hver node: $300T_1-100T_2=200T_V$, $-100T_1+200T_2-100T_3=0$, $-100T_2+200T_3-100T_4=0$, $-100T_3+200T_4-100T_5=0$ og $-100T_4+300T_5=200T_H$.` },
            { title: 'M og b', body: <div style={{ overflowX: 'auto' }}><D>{M5}</D></div> },
            { title: 'c) Kodeendring', body: String.raw`Bytt ut de tilfeldige nodene i koden med x = np.array([0,0.05,0.15,0.25,0.35,0.45,0.5]). Det gir celle-sentrerte noder og randavstanden $\delta x/2$.` },
            { title: 'Løsning', body: String.raw`Med $T_V=100$ og $T_H=500$ blir løsningen $T=140,\ 220,\ 300,\ 380,\ 460$, som er lik den eksakte $800x+100$. [Forelesning24.pdf, lysbilde 10]` },
          ]}
        />
        <Trap title="Feil i kilden" cite="[26Kont_IMAx3012_LF.pdf, s. 11]">
          {String.raw`LF skriver relasjonen som «$-a_W/T_W+a_PT_P-a_ET_E=S^u$». Skråstreken er en skrivefeil og skal være $-a_WT_W$. Selve likningene i LF er riktige.`}
        </Trap>
        <FadedExample
          title={String.raw`Forelesning27, Oppgave 15: stav med $L=0.4$ m, $kA=5$ W·m/K, $T_A=100$ °C, $T_B=300$ °C, 4 like KV, ingen kilde`}
          cite="[Forelesning27.pdf, Oppgave 15, Løsning 15]"
          steps={[
            { body: String.raw`Hva er $\delta x$ og $a=kA/\delta x$? Svar: $\delta x=0.1$ m og $a=50$ W/K.`, hidden: true },
            { body: String.raw`Fyll ut tabellen. Svar: node 1 har $a_W=0$, $a_E=50$, $S_u=100T_A=10\,000$, $S_P=-100$, $a_P=150$. Nodene 2–3 har $(50,50,0,0,100)$. Node 4 har $a_W=50$, $a_E=0$, $S_u=100T_B=30\,000$, $S_P=-100$, $a_P=150$.`, hidden: true },
            { body: String.raw`Sett opp og løs $M\mathbf{T}=\mathbf{b}$. Svar: $\begin{bmatrix}150&-50&0&0\\-50&100&-50&0\\0&-50&100&-50\\0&0&-50&150\end{bmatrix}\mathbf{T}=[10\,000,0,0,30\,000]^T$ gir $\mathbf{T}=(125,175,225,275)$.`, hidden: true },
            { body: String.raw`Sammenlign med den eksakte løsningen. Svar: $T=100+500x$ i $x=0.05,0.15,0.25,0.35$ gir de samme tallene. Uten kilde er den eksakte løsningen lineær, og fluksapproksimasjonen er eksakt.`, hidden: true },
          ]}
        />
      </Section>

      <Section kind="trap" title="Eksamensfeller">
        <Trap title="Faktor 2 glemt i randcellen" cite="[Forelesning24.pdf, lysbilde 7]">
          {String.raw`$S_P=-2kA/\delta x$, ikke $-kA/\delta x$, fordi avstanden er $\delta x/2$.`}
        </Trap>
        <Trap title="Faktor 2 på ujevnt gitter" cite="[Forelesning24.pdf, lysbilde 8]">
          {String.raw`Der må du bruke $kA/d$ med den faktiske avstanden $d$.`}
        </Trap>
        <Trap title="Fortegn i M" cite="[26Kont_IMAx3012_LF.pdf, s. 12]">
          {String.raw`Utenfor diagonalen står $-a_W$ og $-a_E$, ikke $+a_W$ og $+a_E$.`}
        </Trap>
        <Trap title="aP i randcellen" cite="[Forelesning24.pdf, lysbilde 9]">
          {String.raw`$a_P=a_W+a_E-S_P=0+100+200=300$, ikke $200$.`}
        </Trap>
        <Trap title="Kilde i randcellen glemt" cite="[Forelesning24.pdf, lysbilde 14]">
          {String.raw`Med kilde blir $S_u=\frac{2kA}{\delta x}T_V+qA\delta x$. Begge leddene skal med.`}
        </Trap>
        <Trap title="«5+2 kontrollvolumer»" cite="[26KontFebruar_IMAx3012_LF.pdf, s. 4]">
          Randpunktene i koden er ikke celler.
        </Trap>
      </Section>
    </>
  )
}
