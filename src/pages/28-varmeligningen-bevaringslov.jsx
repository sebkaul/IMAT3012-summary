import { useState } from 'react'
import {
  Section, MentalModel, Def, Eq, Example, FadedExample, Trap, Gap, Columns, Cite,
  Diagram, Svg, Arrow, Label, Mermaid, M, T, tone,
} from '../components'

// Variable colors (one role each, the whole page):
//   a = ϑ (temperatur)   b = J (varmeflukstetthet)   c = p (kildeeffekt)
//   d = κ (varmeovergangskoeffisient)   e = λ (varmeledningsevne)   f = σ (varmekapasitet per volum)

export const meta = {
  title: 'Varmeligningen fra en bevaringslov – energibalanse, Fourier, konveksjon, dimensjonsløs form',
  topic: 'pde',
  examWeight: {
    level: 'high',
    note: 'Langsvar oppgave 10 (utfylling, 9 poeng) på H2025 og V2026-feb, og oppgave 14 på Prøve 2025. Samme oppskrift hver gang: balanse → Gauss → vilkårlig Ω0 → PDE → Robin/Neumann. V2026-mai 10 (Maxwell) følger samme utfyllingsformat.',
  },
  // PageLayout renders examTasks as plain text, so math is written in Unicode here.
  examTasks: [
    'H2025 task 10: Gauss, «netto fluks ut av kontrollvolumet», «vilkårlig», Robin, Neumann. [Høst2025_IMAA3012_LF.pdf, s. 6–7]',
    'V2026-feb task 10: konveksjon–diffusjon, samme oppskrift. Fasiten mangler, og en formel i LF har feil fortegn. [26KontFebruar_IMAx3012_LF.pdf, s. 10]',
    'Prøve 2025 task 14: Int = c, «vilkårlig», «divergenssetningen», «proporsjonal», v·n̂ = 0, Robin. [25Prove_IMAx3012_LF.pdf, s. 29–32]',
    'Repetisjon (Forelesning27, Oppgave 9): divergenssetningen, netto fluks ut, argumentet med vilkårlig volum, Robin og Neumann. [Forelesning27.pdf, Løsning 9]',
  ],
  buildsOn: ['24-divergenssetningen', '26-pde-typer-og-klassifisering', '27-initial-og-randbetingelser'],
  usedIn: ['31-varmeligning-semidiskretisering', '32-evm-prinsipp', '33-evm-1d-eksempler'],
  sources: [
    '[IMAX3012.pdf, s. 125–130]',
    '[Forelesning20.pdf, lysbilde 3–24]',
    '[Høst2025_IMAA3012_LF.pdf, s. 6–7]',
    '[26KontFebruar_IMAx3012_LF.pdf, s. 10]',
    '[25Prove_IMAx3012_LF.pdf, s. 29–32]',
    '[Forelesning27.pdf, Løsning 9]',
  ],
  questions: [
    { id: 'p1', kind: 'pretest',
      q: String.raw`Hvilket teorem gjør $-\iint_{\Gamma_0}\mathbf{J}\cdot d\mathbf{S}$ om til et volumintegral?`,
      a: "Gauss' teorem (divergenssetningen). [Høst2025_IMAA3012_LF.pdf, s. 6; IMAX3012.pdf, s. 126]" },
    { id: 'p2', kind: 'pretest',
      q: String.raw`Hvorfor kan du gå fra $\iiint_{\Omega_0}(\dots)\,dV=0$ til at integranden er lik $0$?`,
      a: String.raw`$\Omega_0$ er vilkårlig. Var integranden for eksempel positiv i et punkt, ville den ved kontinuitet vært positiv i en liten kule rundt punktet, og integralet over den kula ville vært positivt. [Forelesning20.pdf, lysbilde 8; Forelesning27.pdf, Løsning 9]` },
    { id: 'p3', kind: 'pretest',
      q: 'Hva sier Fouriers lov?',
      a: String.raw`$\mathbf{J}_d=-\lambda\nabla\vartheta$: varme ledes motsatt vei av temperaturgradienten. [IMAX3012.pdf, s. 127; Forelesning20.pdf, lysbilde 10]` },
    { id: 't1',
      q: String.raw`Hva er $\iiint_{\Omega_0}\nabla\cdot\mathbf{J}\,dV$ fysisk?`,
      a: 'Netto varmefluks ut av kontrollvolumet. [Høst2025_IMAA3012_LF.pdf, s. 6]' },
    { id: 't2',
      q: String.raw`Hva skjer med Robin-betingelsen når $\kappa=0$, og når $\kappa\to\infty$?`,
      a: String.raw`$\kappa=0$ gir Neumann $\partial\vartheta/\partial\hat{\mathbf{n}}=0$ (isolert). $\kappa\to\infty$ gir Dirichlet $\vartheta=\vartheta_a$ (perfekt kontakt). [IMAX3012.pdf, s. 128; Forelesning20.pdf, lysbilde 16]` },
    { id: 't3',
      q: String.raw`Hvilken likning oppfyller den stasjonære tilstanden når $f$ og randdata ikke avhenger av $t$?`,
      a: String.raw`Poisson $-\Delta v=f$, eller Laplace når det heller ikke er kilder. [Forelesning20.pdf, lysbilde 20]` },
    { id: 't4',
      q: 'Hva måler Péclet-tallet og Biot-tallet?',
      a: 'Pe måler konveksjon mot konduksjon. Bi måler varmeovergang ved randen mot ledning inni. [IMAX3012.pdf, s. 128; Forelesning20.pdf, lysbilde 19]' },
    { id: 't5',
      q: String.raw`Hvorfor er ikke bevaringsloven $\partial_te+\operatorname{div}\mathbf{J}=p$ nok alene?`,
      a: String.raw`Den har to ukjente, $e$ og $\mathbf{J}$. De må knyttes til temperaturen gjennom grunnleggende relasjoner. [Forelesning20.pdf, lysbilde 9]` },
  ],
  equations: [
    {
      id: 'balanse', label: 'Energibalanse (integralform)',
      tex: String.raw`\frac{d}{dt}\iiint_{\Omega_0}e\,dV=-\iint_{\Gamma_0}\vb{\mathbf{J}}\cdot d\mathbf{S}+\iiint_{\Omega_0}\vc{p}\,dV`,
      vars: [
        { sym: 'e', desc: 'indre energitetthet', unit: String.raw`\text{J/m}^3` },
        { sym: String.raw`\vb{\mathbf{J}}`, desc: 'varmeflukstetthet', unit: String.raw`\text{J/(m}^2\text{s)}` },
        { sym: String.raw`\vc{p}`, desc: 'effekt fra kilder', unit: String.raw`\text{J/(m}^3\text{s)}` },
      ],
      cite: '[IMAX3012.pdf, s. 126; Forelesning20.pdf, lysbilde 6]',
      check: { status: 'verified', note: 'Forelesning20 lysbilde 6, identisk.' },
    },
    {
      id: 'diff', label: 'Bevaringslov på differensialform (3.23)',
      tex: String.raw`\frac{\partial e}{\partial t}+\operatorname{div}\vb{\mathbf{J}}=\vc{p}\quad\text{i }\Omega,\ t>0`,
      vars: [],
      cite: '[IMAX3012.pdf, s. 126; Forelesning20.pdf, lysbilde 7]',
      check: { status: 'verified', note: 'Forelesning20 lysbilde 7, identisk.' },
    },
    {
      id: 'relasjoner', label: 'Grunnleggende relasjoner',
      tex: String.raw`e=e_0+\vf{\sigma}\va{\vartheta},\qquad \vb{\mathbf{J}}=-\ve{\lambda}\nabla\va{\vartheta}+\mathbf{v}e`,
      vars: [
        { sym: String.raw`\va{\vartheta}=T-T_0`, desc: 'temperatur relativt til referanse', unit: String.raw`\text{K}` },
        { sym: String.raw`\vf{\sigma}=\rho c`, desc: 'varmekapasitet per volum', unit: String.raw`\text{J/(m}^3\text{K)}` },
        { sym: String.raw`\ve{\lambda}`, desc: 'varmeledningsevne', unit: String.raw`\text{J/(m}\cdot\text{K}\cdot\text{s)}` },
        { sym: String.raw`\mathbf{v}`, desc: 'konvektiv hastighet', unit: String.raw`\text{m/s}` },
      ],
      cite: '[IMAX3012.pdf, s. 127, (3.24)–(3.26)]',
      check: { status: 'verified', note: 'Forelesning20 lysbilde 9–11 (Def. 3.5, Def. 3.6, J = −λ∇ϑ + ve), identisk.' },
    },
    {
      id: 'varme', label: 'Varmeligningen med konveksjon (3.27)',
      tex: String.raw`\vf{\sigma}\frac{\partial\va{\vartheta}}{\partial t}-\operatorname{div}(\ve{\lambda}\nabla\va{\vartheta})+\operatorname{div}(\vf{\sigma}\mathbf{v}\va{\vartheta})=q,\qquad q=\vc{p}-\operatorname{div}(\mathbf{v}e_0)`,
      vars: [],
      cite: '[IMAX3012.pdf, s. 127; Forelesning20.pdf, lysbilde 12]',
      check: { status: 'verified', note: 'Forelesning20 lysbilde 12, identisk.' },
    },
    {
      id: 'robin', label: 'Robin-rand (3.29)',
      tex: String.raw`\ve{\lambda}\frac{\partial\va{\vartheta}}{\partial\hat{\mathbf{n}}}+\vd{\kappa}(\va{\vartheta}-\vartheta_a)=0\ \text{på }\Gamma`,
      vars: [
        { sym: String.raw`\vd{\kappa}`, desc: 'varmeovergangskoeffisient', unit: String.raw`\text{J/(m}^2\text{sK)}` },
        { sym: String.raw`\vartheta_a`, desc: 'omgivelsestemperatur', unit: String.raw`\text{K}` },
      ],
      cite: '[IMAX3012.pdf, s. 128; Forelesning20.pdf, lysbilde 15]',
      check: { status: 'verified', note: 'Forelesning20 lysbilde 15, identisk.' },
    },
    {
      id: 'dimlos', label: 'Dimensjonsløs form',
      tex: String.raw`\begin{gathered}D\frac{\partial u}{\partial t}-\operatorname{div}(a\nabla u)+\mathbf{b}\cdot\nabla u+cu=f,\quad c=\operatorname{div}\mathbf{b}\\ D=\frac{L^2\sigma_f}{\tau\lambda_f}\frac{\vf{\sigma}}{\sigma_f},\quad a=\frac{\ve{\lambda}}{\lambda_f},\quad \mathbf{b}=\frac{L\vf{\sigma}\mathbf{v}}{\lambda_f},\quad f=\frac{L^2}{\lambda_f\vartheta_f}q\end{gathered}`,
      vars: [],
      cite: '[Forelesning20.pdf, lysbilde 18]',
      check: { status: 'verified', note: String.raw`Forelesning20 lysbilde 18, identisk. (Notatenes $\mathbf{b}$ avviker; se «Feil i kilden» under, flagget i innholdet.)` },
    },
  ],
}

// ---- helpers ----------------------------------------------------------------------------
const line = (t, extra = {}) => ({ fill: 'none', stroke: tone(t), strokeWidth: 2, ...extra })
const samp = (f, a, b, n = 120) => Array.from({ length: n + 1 }, (_, i) => f(a + ((b - a) * i) / n))
const tint = (t, p = 14) => `color-mix(in srgb, ${tone(t)} ${p}%, transparent)`

// ---- Visual 1: control volume --------------------------------------------------------------------
function ControlVolume() {
  const blob = (cx, cy, rx, ry, k, ph) => samp((t) => {
    const r = 1 + k * Math.cos(3 * t + ph)
    return [cx + rx * r * Math.cos(t), cy + ry * r * Math.sin(t)]
  }, 0, 2 * Math.PI, 120)
  const big = blob(170, 130, 140, 100, 0.08, 0.4)
  const cx = 200, cy = 125, rx = 52, ry = 40
  const small = blob(cx, cy, rx, ry, 0, 0)
  const at = (t) => [cx + rx * Math.cos(t), cy + ry * Math.sin(t)]
  const nrm = (t) => { const nx = Math.cos(t) / rx, ny = Math.sin(t) / ry, L = Math.hypot(nx, ny); return [nx / L, ny / L] }
  const str = (pts) => pts.map((p) => p.join(',')).join(' ')
  return (
    <Svg w={340} h={260} label="Området Ω med rand Γ, et lite kontrollvolum Ω0 med rand Γ0, normal n̂ ut og J-piler gjennom Γ0">
      <polygon points={str(big)} style={{ ...line('ink', { strokeWidth: 2.5 }), fill: tint('muted', 8) }} />
      <polygon points={str(small)} style={{ ...line('ink', { strokeWidth: 2 }), fill: tint('muted', 22) }} />
      <ellipse cx={cx} cy={cy} rx={rx} ry={10} style={line('muted', { strokeWidth: 1, strokeDasharray: '3 3' })} />
      <Label x={cx - 6} y={cy - 12} t="ink" size={14}>Ω₀</Label>
      <Label x={90} y={95} t="ink" size={15}>Ω</Label>
      <Label x={300} y={60} t="ink" size={13}>Γ</Label>
      <Label x={cx - rx + 8} y={cy + ry + 12} t="ink" size={12}>Γ₀</Label>
      {(() => { const t = -0.7, [px, py] = at(t), [nx, ny] = nrm(t); return <g><Arrow x1={px} y1={py} x2={px + 40 * nx} y2={py + 40 * ny} t="ink" /><Label x={px + 44 * nx + 4} y={py + 44 * ny} t="ink" anchor="start">n̂</Label></g> })()}
      {[0.25, 1.3, 2.6, 3.6].map((t) => {
        const [px, py] = at(t), [nx, ny] = nrm(t)
        return <Arrow key={t} x1={px - 22 * nx} y1={py - 22 * ny} x2={px + 26 * nx} y2={py + 26 * ny} t="var-b" head={7} />
      })}
      <Label x={cx + rx + 34} y={cy + 30} t="var-b" anchor="start">J</Label>
    </Svg>
  )
}

const CHAIN = `flowchart TD
  A["Integralbalanse for vilkårlig Ω₀"] -->|"Gauss"| B["∭ (∂e/∂t + div J − p) dV = 0"]
  B -->|"Ω₀ vilkårlig"| C["∂e/∂t + div J = p"]
  C -->|"e = e₀ + σϑ, J = −λ∇ϑ + v e"| D["Varmeligning med konveksjon"]`

const HIERARCHY = `flowchart TD
  G["Generell likning: D u_t − div(a∇u) + b·∇u + cu = f"] -->|"konstante koeffisienter, b = 0, c = 0"| H["Varmeligningen: u_t − Δu = f"]
  H -->|"t → ∞"| P["Poisson: −Δv = f"]
  H -->|"t → ∞ og f = 0"| L["Laplace: Δv = 0"]`

// ---- Visual 3: Fourier ---------------------------------------------------------------------------
function Fourier() {
  const n = 24, x0 = 20, w = 260, y = 50
  return (
    <Svg w={420} h={160} label="Varm side og kald side: ∇ϑ peker mot varm, J_d peker mot kald">
      {Array.from({ length: n }, (_, i) => (
        <rect key={i} x={x0 + (i * w) / n} y={y - 18} width={w / n + 0.5} height={36} style={{ fill: tint('var-a', 60 - (55 * i) / (n - 1)), stroke: 'none' }} />
      ))}
      <rect x={x0} y={y - 18} width={w} height={36} style={line('ink', { strokeWidth: 1.5 })} />
      <Label x={x0} y={y - 26} t="ink" anchor="start" size={13}>varm</Label>
      <Label x={x0 + w} y={y - 26} t="ink" anchor="end" size={13}>kald</Label>
      <Arrow x1={x0 + 90} y1={y + 36} x2={x0 + 210} y2={y + 36} t="var-b" />
      <Label x={x0 + 220} y={y + 41} t="var-b" anchor="start" size={13}>J_d = −λ∇ϑ (mot kald)</Label>
      <Arrow x1={x0 + 210} y1={y + 66} x2={x0 + 90} y2={y + 66} t="var-a" />
      <Label x={x0 + 220} y={y + 71} t="var-a" anchor="start" size={13}>∇ϑ (mot varm)</Label>
    </Svg>
  )
}

// ---- Visual 4: Robin between two extremes ---------------------------------------------------------
function RobinScale() {
  const x0 = 40, x1 = 520, y = 60
  return (
    <Svg w={560} h={130} label="Skala for κ: κ = 0 Neumann, 0 < κ < ∞ Robin, κ → ∞ Dirichlet">
      <Arrow x1={x0} y1={y} x2={x1} y2={y} t="var-d" />
      <circle cx={x0} cy={y} r={6} style={{ fill: tone('var-d') }} />
      <Label x={x0} y={y - 14} t="var-d" anchor="start" size={13}>κ = 0</Label>
      <Label x={(x0 + x1) / 2} y={y - 14} t="var-d" size={13}>0 &lt; κ &lt; ∞</Label>
      <Label x={x1} y={y - 14} t="var-d" anchor="end" size={13}>κ → ∞</Label>
      <Label x={x0} y={y + 26} t="ink" anchor="start" size={13}>Neumann: ∂ϑ/∂n̂ = 0</Label>
      <Label x={x0} y={y + 44} t="muted" anchor="start" size={12}>perfekt isolert</Label>
      <Label x={(x0 + x1) / 2} y={y + 26} t="ink" size={13}>Robin</Label>
      <Label x={(x0 + x1) / 2} y={y + 44} t="muted" size={12}>delvis, den generelle</Label>
      <Label x={x1} y={y + 26} t="ink" anchor="end" size={13}>Dirichlet: ϑ = ϑₐ</Label>
      <Label x={x1} y={y + 44} t="muted" anchor="end" size={12}>perfekt kontakt</Label>
    </Svg>
  )
}

// ---- Interactive: Péclet and Biot -------------------------------------------------------------------
function LogScale({ value, label, lo = -4, hi = 4, left, right, t }) {
  const w = 520, x0 = 20, X = (e) => x0 + ((e - lo) / (hi - lo)) * w
  const e = value > 0 ? Math.max(lo, Math.min(hi, Math.log10(value))) : lo
  return (
    <Svg w={560} h={78} label={`${label} på log-skala`}>
      <rect x={X(lo)} y={30} width={X(0) - X(lo)} height={12} style={{ fill: tint('muted', 14), stroke: 'none' }} />
      <rect x={X(0)} y={30} width={X(hi) - X(0)} height={12} style={{ fill: tint('muted', 30), stroke: 'none' }} />
      {Array.from({ length: hi - lo + 1 }, (_, i) => lo + i).map((k) => (
        <g key={k}><line x1={X(k)} y1={42} x2={X(k)} y2={48} style={line('muted', { strokeWidth: 1 })} /><Label x={X(k)} y={62} t="muted" size={10}>{'10' + String(k).split('').map((ch) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[ch] ?? '⁻').join('')}</Label></g>
      ))}
      <Label x={X(lo)} y={22} t="ink" anchor="start" size={12}>{left}</Label>
      <Label x={X(hi)} y={22} t="ink" anchor="end" size={12}>{right}</Label>
      <circle cx={X(e)} cy={36} r={8} style={{ fill: tone(t), stroke: 'var(--bg)', strokeWidth: 2 }} />
    </Svg>
  )
}
function PeBi() {
  const [lL, setlL] = useState(-1) // log10 L
  const [v, setV] = useState(0.01)
  const [ls, setls] = useState(6) // log10 σ_f
  const [ll, setll] = useState(0) // log10 λ_f
  const [k, setK] = useState(10)
  const L = 10 ** lL, s = 10 ** ls, lam = 10 ** ll
  const Pe = (v * s * L) / lam, Bi = (L * k) / lam
  const fmt = (x) => (x === 0 ? '0' : x >= 1e4 || x < 1e-3 ? x.toExponential(2) : x.toPrecision(3))
  const tex = (x) => { if (x === 0) return '0'; if (x >= 999.5 || x < 1e-3) { const [m, e] = x.toExponential(2).split('e'); return `${m}\\cdot10^{${Number(e)}}` } return x.toPrecision(3) }
  const sl = (tex, val, set, min, max, step, show) => (
    <label><span className="plot-param"><M>{tex}</M> = <strong>{show}</strong></span>
      <input type="range" min={min} max={max} step={step} value={val} onChange={(e) => set(Number(e.target.value))} /></label>
  )
  return (
    <Diagram title="Péclet- og Biot-kalkulator"
      caption={String.raw`$\mathrm{Pe}=v_f\sigma_fL/\lambda_f$ (konveksjon mot konduksjon) og $\mathrm{Bi}=L\kappa_f/\lambda_f$ (varmeovergang ved randen mot ledning inni). $L$, $\sigma_f$ og $\lambda_f$ har log-skala; $v_f$ og $\kappa_f$ er lineære fordi intervallene starter i $0$. Formlene er fra forelesningen.`}
      cite="[Forelesning20.pdf, lysbilde 19, 23]">
      <div style={{ width: '100%' }}>
        <Gap>materialet gir ingen tallverdier for disse størrelsene, så intervallene er valgt for visualiseringen: L ∈ [10⁻³, 10] m, v_f ∈ [0, 1] m/s, σ_f ∈ [10⁵, 10⁷] J/(m³K), λ_f ∈ [0.01, 500] J/(m·K·s), κ_f ∈ [0, 10³] J/(m²sK).</Gap>
        <div className="plot-controls">
          {sl('L', lL, setlL, -3, 1, 0.05, `${fmt(L)} m`)}
          {sl('v_f', v, setV, 0, 1, 0.001, `${fmt(v)} m/s`)}
          {sl(String.raw`\vf{\sigma_f}`, ls, setls, 5, 7, 0.05, fmt(s))}
          {sl(String.raw`\ve{\lambda_f}`, ll, setll, -2, Math.log10(500), 0.02, fmt(lam))}
          {sl(String.raw`\vd{\kappa_f}`, k, setK, 0, 1000, 1, fmt(k))}
        </div>
        <p style={{ textAlign: 'center' }}><M>{String.raw`\mathrm{Pe}=\frac{v_f\,\vf{\sigma_f}\,L}{\ve{\lambda_f}}=${tex(Pe)}`}</M>{'  ·  '}
          <strong>{Pe > 1 ? 'konveksjon dominerer' : Pe < 1 ? 'konduksjon dominerer' : 'like store'}</strong></p>
        <LogScale value={Pe} label="Pe" left="konduksjon" right="konveksjon" t="var-b" />
        <p style={{ textAlign: 'center' }}><M>{String.raw`\mathrm{Bi}=\frac{L\,\vd{\kappa_f}}{\ve{\lambda_f}}=${tex(Bi)}`}</M>{'  ·  '}
          <strong>{Bi === 0 ? 'κ = 0: Neumann (isolert)' : Bi === 1 ? 'midt mellom' : Bi < 1 ? 'Robin nærmer seg Neumann' : 'Robin nærmer seg Dirichlet'}</strong></p>
        <LogScale value={Bi} label="Bi" left="mot Neumann (κ → 0)" right="mot Dirichlet (κ → ∞)" t="var-d" />
      </div>
    </Diagram>
  )
}

const C = ({ c }) => <Cite>{c}</Cite>

export default function Page() {
  return (
    <>
      <Section kind="intuition" title="Bevaringslov + materialrelasjoner = PDE">
        <MentalModel>
          <p><T text="Oppskriften har to deler: en bevaringslov (energi, masse eller bevegelsesmengde er bevart) og grunnleggende relasjoner (hvordan materialet oppfører seg)." /> <C c="[IMAX3012.pdf, s. 126; Forelesning20.pdf, lysbilde 3]" /></p>
          <p><T text={String.raw`Først skriver du balansen for et vilkårlig kontrollvolum $\Omega_0$: endring av energi = inn gjennom randen + produsert inni. Minustegnet foran fluksintegralet kommer av at $\hat{\mathbf{n}}$ peker ut.`} /> <C c="[Forelesning20.pdf, lysbilde 4–6]" /> <T text={String.raw`Gauss gjør randintegralet om til et volumintegral, og argumentet om vilkårlig $\Omega_0$ gir den punktvise PDE-en $\partial_te+\operatorname{div}\vb{\mathbf{J}}=\vc{p}$.`} /> <C c="[IMAX3012.pdf, s. 126; Forelesning20.pdf, lysbilde 7–8]" /></p>
          <p><T text={String.raw`Den har to ukjente, $e$ og $\vb{\mathbf{J}}$. De knyttes til temperaturen gjennom $e=e_0+\vf{\sigma}\va{\vartheta}$, Fourier og konveksjon $\mathbf{v}e$, og da kommer varmeligningen med konveksjon ut.`} /> <C c="[Forelesning20.pdf, lysbilde 9–12]" /> <T text="Den samme veien gir konveksjon–diffusjon for konsentrasjon og kontinuitetslikningen for masse. Bytt «varme» med «stoff», og regnestykket er det samme." /> <C c="[Forelesning20.pdf, lysbilde 8, 22; 25Prove_IMAx3012_LF.pdf, s. 29–32]" /></p>
        </MentalModel>
      </Section>

      <Section kind="definition" title="Begreper">
        <Columns>
          <Diagram title="Kontrollvolum" cite="[Forelesning20.pdf, lysbilde 4]"
            caption={String.raw`$\Omega$ med randen $\Gamma$, et lite $\Omega_0$ med rand $\Gamma_0$, $\hat{\mathbf{n}}$ ut og $\mathbf{J}$-piler gjennom $\Gamma_0$.`}>
            <ControlVolume />
          </Diagram>
          <div>
            <Def term="Energiprinsippet" cite="[IMAX3012.pdf, s. 126; Forelesning20.pdf, lysbilde 4]">
              {String.raw`Endringen per tidsenhet av total energi i $\Omega_0$ er lik varmeinnstrømningen gjennom $\Gamma_0$ pluss varmeeffekten fra kilder i $\Omega_0$.`}
            </Def>
            <Def term="Størrelsene" cite="[IMAX3012.pdf, s. 126; Forelesning20.pdf, lysbilde 5]">
              {String.raw`$e$ er indre energitetthet [J/m³]. $\iiint e\,dV$ er total varmemengde [J]. $\vb{\mathbf{J}}$ er varmeflukstetthet [J/(m²s)]. $\iint_{\Gamma_0}\mathbf{J}\cdot d\mathbf{S}$ er netto varmeutstrøm [J/s]. $\vc{p}$ er effekt fra kilder [J/(m³s)].`}
            </Def>
          </div>
        </Columns>
        <Columns>
          <Diagram title="Utledningskjede" cite="[Forelesning20.pdf, lysbilde 6–8, 12]"
            caption={String.raw`Integralbalanse → (Gauss) → $\iiint(\partial_te+\operatorname{div}\mathbf{J}-p)\,dV=0$ → (vilkårlig $\Omega_0$) → $\partial_te+\operatorname{div}\mathbf{J}=p$ → ($e=e_0+\sigma\vartheta$, $\mathbf{J}=-\lambda\nabla\vartheta+\mathbf{v}e$) → varmeligning med konveksjon.`}>
            <Mermaid chart={CHAIN} />
          </Diagram>
          <div>
            <Def term={String.raw`Tolkning av $\iiint_{\Omega_0}\nabla\cdot\mathbf{J}\,dV$`} cite="[Høst2025_IMAA3012_LF.pdf, s. 6]">
              Netto fluks ut av kontrollvolumet.
            </Def>
            <Def term="Lokaliseringsargumentet" cite="[Forelesning20.pdf, lysbilde 8]">
              {String.raw`Er $g$ kontinuerlig og $\iiint_{\Omega_0}g\,dV=0$ for alle $\Omega_0$, så er $g\equiv0$. Anta at $g(P)>0$ og velg $\Omega_0=B_\varepsilon(P)$ for å få en motsigelse.`}
            </Def>
          </div>
        </Columns>
        <Columns>
          <Diagram title="Fourier" cite="[Forelesning20.pdf, lysbilde 10]"
            caption={String.raw`Varm side og kald side, med $\nabla\vartheta$ mot varm og $\mathbf{J}_d$ mot kald.`}>
            <Fourier />
          </Diagram>
          <div>
            <Def term="Grunnleggende relasjon 1 (Def. 3.5)" cite="[IMAX3012.pdf, s. 127; Forelesning20.pdf, lysbilde 9]">
              {String.raw`$e=e_0+\vf{\sigma}(T-T_0)=e_0+\vf{\sigma}\va{\vartheta}$. Her er $\vf{\sigma}=\rho c$ [J/(m³K)] varmekapasitet per volum, $\rho$ [kg/m³] massetetthet og $c$ [J/(kgK)] spesifikk varmekapasitet.`}
            </Def>
            <Def term="Fouriers lov (Def. 3.6)" cite="[IMAX3012.pdf, s. 127; Forelesning20.pdf, lysbilde 10]">
              {String.raw`$\vb{\mathbf{J}_d}=-\ve{\lambda}\nabla\va{\vartheta}$, der $\ve{\lambda}$ [J/(m·K·s)] er varmeledningsevne og $d$ står for diffusjon.`}
            </Def>
          </div>
        </Columns>
        <Def term="Konveksjon" cite="[IMAX3012.pdf, s. 127; Forelesning20.pdf, lysbilde 11]">
          {String.raw`$\mathbf{J}_c=\mathbf{v}e$, der $\mathbf{v}$ [m/s] er konvektiv hastighet. Totalt er $\vb{\mathbf{J}}=-\ve{\lambda}\nabla\va{\vartheta}+\mathbf{v}e$. Ledning flytter energi uten at materialet beveger seg, mens konveksjon flytter energi ved å flytte materialet.`}
        </Def>
        <Diagram title="Robin mellom to ytterpunkter" cite="[Forelesning20.pdf, lysbilde 16]"
          caption={String.raw`$\kappa=0$ (Neumann) ← $0<\kappa<\infty$ (Robin) → $\kappa\to\infty$ (Dirichlet).`}>
          <RobinScale />
        </Diagram>
        <Def term="Rand og initialtilstand" cite="[IMAX3012.pdf, s. 127–128; Forelesning20.pdf, lysbilde 14–16]">
          {String.raw`Initialbetingelsen er $\vartheta(\cdot,0)=\vartheta_i$. Randen modelleres med $\vb{\mathbf{J}}\cdot\hat{\mathbf{n}}=\vd{\kappa}(\vartheta-\vartheta_a)$, som gir Robin når $\mathbf{v}\cdot\hat{\mathbf{n}}=0$. Grensetilfellene er $\vd{\kappa}=0$ (Neumann, isolert) og $\vd{\kappa}\to\infty$ (Dirichlet, perfekt kontakt).`}
        </Def>
        <Columns>
          <Def term="Dimensjonsløs form" cite="[IMAX3012.pdf, s. 128; Forelesning20.pdf, lysbilde 17–19]">
            {String.raw`Skaler med $L,\tau,\vartheta_f,\sigma_f,\lambda_f,v_f$ og del på $\lambda_f\vartheta_f/L^2$. Med $\tau=L^2\sigma_f/\lambda_f$ blir $D=1$. To tall gjenstår: Péclet $\mathrm{Pe}=v_f\sigma_fL/\lambda_f$ måler konveksjon mot konduksjon, og Biot $\mathrm{Bi}=L\kappa_f/\lambda_f$ måler varmeovergang ved randen mot ledning inni.`}
          </Def>
          <div>
            <Def term="Forenklede modeller" cite="[Forelesning20.pdf, lysbilde 20]">
              {String.raw`Konstante koeffisienter med $b=0$ og $c=0$ gir $u_t-\Delta u=f$. Når $t\to\infty$ (stasjonært) får du Poisson $-\Delta v=f$, og uten kilde Laplace $\Delta v=0$.`}
            </Def>
            <Def term="Ikke-lineær likning" cite="[Forelesning20.pdf, lysbilde 21]">
              {String.raw`Når $a=a(u)$, lineariserer du med Newton: $u^{k+1}=u^k+v^k$, der $v^k$ løser en lineær likning.`}
            </Def>
          </div>
        </Columns>
        <Diagram title="Modellhierarki" cite="[Forelesning20.pdf, lysbilde 20]"
          caption="Generell likning → varmeligning → Poisson → Laplace.">
          <Mermaid chart={HIERARCHY} />
        </Diagram>
      </Section>

      <Section kind="equation" title="Formler">
        <Eq id="balanse" />
        <Eq id="diff" />
        <Eq id="relasjoner" />
        <Eq id="varme" />
        <Eq id="robin" />
        <Eq id="dimlos" />
        <Trap title="Feil i kilden" cite="[IMAX3012.pdf, s. 128]">
          {String.raw`Notatene skriver $\mathbf{b}=\frac{\vartheta_f\sigma_fL}{\lambda_f}\frac{\sigma}{\sigma_f}\frac{\mathbf{v}}{v_f}$, altså med en ekstra faktor $\vartheta_f$ og en $1/v_f$ som ikke henger sammen med resten. Når du deler $\operatorname{div}(\sigma\mathbf{v}\vartheta)$ på $\lambda_f\vartheta_f/L^2$, forsvinner $\vartheta_f$. Forelesningens versjon, $\mathbf{b}=L\sigma\mathbf{v}/\lambda_f=\mathrm{Pe}\cdot\sigma\mathbf{v}/(\sigma_fv_f)$, er riktig.`}
        </Trap>
        <PeBi />
      </Section>

      <Section kind="example" title="Eksempler">
        <Example
          title="H2025 oppgave 10: utledning av varmelikningen (utfylling)"
          cite="[Høst2025_IMAA3012_LF.pdf, s. 6–7]"
          steps={[
            { title: 'Balansen', body: String.raw`Start med $\frac{d}{dt}\iiint_{\Omega_0}e\,dV=-\iint_{\Gamma_0}\vb{\mathbf{J}}\cdot d\mathbf{S}+\iiint_{\Omega_0}\vc{p}\,dV$.` },
            { title: "Gauss' teorem", body: String.raw`Gauss' teorem (divergensteoremet) gir $\iiint_{\Omega_0}\big(\tfrac{\partial e}{\partial t}+\nabla\cdot\mathbf{J}-p\big)\,dV=0$.` },
            { title: 'Tolkning', body: String.raw`$\iiint_{\Omega_0}\nabla\cdot\mathbf{J}\,dV$ tolkes som netto fluks ut av kontrollvolumet.` },
            { title: 'Vilkårlig', body: String.raw`$\Omega_0$ er vilkårlig, så $\partial_te+\nabla\cdot\mathbf{J}=p$ i $\Omega$.` },
            { title: 'Homogent og isotropt', body: String.raw`Gir $\partial_t\vartheta-\lambda\nabla^2\vartheta+\nabla\cdot(\vartheta\mathbf{v})=q$. Alle ledd har enhet K s⁻¹.` },
            { title: 'Randen', body: String.raw`Ingen materialstrøm gjennom $\Gamma$ gir Robinbetingelsen $k\,\partial\vartheta/\partial\hat{\mathbf{n}}+h(\vartheta-\vartheta_a)=0$. Med $h=0$ blir det en Neumannbetingelse. Alle ledd har enhet W m⁻².` },
          ]}
        />
        <FadedExample
          title="Prøve 2025 oppgave 14: konveksjon–diffusjon som bevaringslov"
          cite="[25Prove_IMAx3012_LF.pdf, s. 29–32]"
          steps={[
            { body: String.raw`Hva er integranden i «total mengde stoff» $\iiint_{\Omega_0}\text{Int}\,dV$? Svar: $\text{Int}=c$, fordi konsentrasjon ganger volum gir mengde.`, hidden: true },
            { body: String.raw`Hvilke to ting brukes for å gå til differensialform? Svar: at $\Omega_0$ er vilkårlig, og divergenssetningen (Gauss' teorem).`, hidden: true },
            { body: String.raw`Sett inn $\mathbf{j}_c=\mathbf{v}c$ og $\mathbf{j}_d=-\delta\nabla c$. Svar: $\partial_tc-\nabla\cdot(\delta\nabla c)+\nabla\cdot(\mathbf{v}c)=r$ i $\Omega$.`, hidden: true },
            { body: String.raw`Randen: «hastighet som er ___ med $c-c_a$», hva er $\mathbf{v}\cdot\hat{\mathbf{n}}$, og hvilken type rand blir det? Svar: proporsjonal, $0$, Robin.`, hidden: true },
          ]}
        />
      </Section>

      <Section kind="trap" title="Eksamensfeller">
        <Trap title="Minustegnet foran fluksintegralet" cite="[Forelesning20.pdf, lysbilde 6]">
          {String.raw`$\hat{\mathbf{n}}$ peker ut, så positiv fluks betyr at energien inni minker.`}
        </Trap>
        <Trap title="«Liten» i stedet for «vilkårlig»" cite="[Høst2025_IMAA3012_LF.pdf, s. 6]">
          Alternativlisten inneholder både «liten» og «stor». Riktig svar er vilkårlig.
        </Trap>
        <Trap title="Samme symbol, ulik betydning" cite="[IMAX3012.pdf, s. 127; Høst2025_IMAA3012_LF.pdf, s. 7]">
          {String.raw`I notatene er $\lambda$ varmeledningsevne [J/(m·K·s)]. I H2025 er $\lambda=k/(c\rho)$ termisk diffusivitet [m²s⁻¹], og konduktiviteten heter $k$. Les definisjonene i oppgaveteksten.`}
        </Trap>
        <Trap title="Produktregel for divergens" cite="[Forelesning20.pdf, lysbilde 18, 24]">
          {String.raw`$\operatorname{div}(c\mathbf{v})=c\,\nabla\cdot\mathbf{v}+\mathbf{v}\cdot\nabla c$ og $\operatorname{div}(\delta\nabla c)=\delta\Delta c+\nabla\delta\cdot\nabla c$. Det er her fortegnsfeil sniker seg inn.`}
        </Trap>
        <Trap title="Feil i kilden" cite="[26KontFebruar_IMAx3012_LF.pdf, s. 10]">
          {String.raw`LF V2026-feb 10 oppgir $\partial_tc=\delta\Delta c+\nabla c\cdot(\nabla\delta-\mathbf{v})+c\nabla\cdot\mathbf{v}$. Fra $\partial_tc+\operatorname{div}(c\mathbf{v})-\operatorname{div}(\delta\nabla c)=r$ og produktregelen blir det $\partial_tc=\delta\Delta c+\nabla c\cdot(\nabla\delta-\mathbf{v})-c\nabla\cdot\mathbf{v}+r$. Fortegnet foran $c\nabla\cdot\mathbf{v}$ er feil, og kildeleddet $r$ mangler. LF har også tomme svarbokser for utfyllingen.`}
        </Trap>
      </Section>
    </>
  )
}
