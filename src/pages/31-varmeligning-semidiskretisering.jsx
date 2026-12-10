import { useState } from 'react'
import {
  Section, MentalModel, Def, Eq, Example, FadedExample, Trap, Gap, Columns, Cite,
  Diagram, Svg, Arrow, Label, M, T, tone,
} from '../components'

// Variable colors (one role each, the whole page):
//   a = U (numeriske verdier)   b = r (gitterforhold)   c = Δt (tidssteg)   d = Δx (romsteg)   e = c (diffusivitet/bølgefart)

export const meta = {
  title: 'Varmeligningen numerisk – semidiskretisering, eksplisitt Euler, stabilitet (og 2D/leapfrog)',
  topic: 'numeriske-metoder',
  examWeight: {
    level: 'high',
    note: 'H2025 12 er et helt langsvar om denne koden: indeksering u[p,q], stabilitetskravet c²dt/dx² < 0.5 (minste N, største m) og å legge til et kildeledd. Ingen av de andre settene har tilsvarende, men eksplisitt tidssteg kommer tilbake i EVM med tid (side 34).',
  },
  examTasks: [
    'H2025 task 12a: indekser u[2,0] og u[5,150] (eller 149). [Høst2025_IMAA3012_LF.pdf, s. 11]',
    'H2025 task 12b: minste N = 46 når m = 20, og største m = 69 når N = 500. [Høst2025_IMAA3012_LF.pdf, s. 11]',
    'H2025 task 12c: legg til kildeleddet i F. LF har feil fortegn (se over). [Høst2025_IMAA3012_LF.pdf, s. 11]',
  ],
  buildsOn: ['13-numerisk-integrasjon', '26-pde-typer-og-klassifisering', '28-varmeligningen-bevaringslov', '29-differanseformler-dirichlet', '30-neumann-fiktivt-punkt'],
  usedIn: ['34-evm-2d-og-tid'],
  sources: [
    '[IMAX3012.pdf, s. 135–137]',
    '[Forelesning22.pdf, lysbilde 3–28]',
    '[25Ord_IMAx3012.pdf, s. 14–15]',
    '[Høst2025_IMAA3012_LF.pdf, s. 10–11]',
  ],
  questions: [
    { id: 'p1', kind: 'pretest',
      q: 'Hva er semidiskretisering?',
      a: String.raw`Du diskretiserer bare i rom og beholder tiden kontinuerlig. Én PDE blir da $M-1$ koblede ODE-er $U_i'(t)$. [IMAX3012.pdf, s. 136; Forelesning22.pdf, lysbilde 11–12]` },
    { id: 'p2', kind: 'pretest',
      q: String.raw`Hva er stabilitetskravet for eksplisitt Euler på $u_t=u_{xx}$?`,
      a: String.raw`$r=\dfrac{\Delta t}{\Delta x^2}\le\dfrac12$. [Forelesning22.pdf, lysbilde 16]` },
    { id: 'p3', kind: 'pretest',
      q: 'Hvorfor kalles skjemaet «eksplisitt»?',
      a: 'Hele høyresiden er kjent fra forrige tidsnivå, så du slipper å løse et likningssystem. [Forelesning22.pdf, lysbilde 13]' },
    { id: 't1',
      q: String.raw`Halverer du $\Delta x$ i eksplisitt Euler for varmeligningen, hva skjer med største lovlige $\Delta t$?`,
      a: String.raw`Den blir en firedel så stor, fordi $\Delta t\le\tfrac12\Delta x^2$. [Forelesning22.pdf, lysbilde 16]` },
    { id: 't2',
      q: String.raw`Hva er $g$ i stabilitetsanalysen, og hvorfor gir $r>\tfrac12$ ustabilitet?`,
      a: String.raw`$g=1-4r\sin^2(k\Delta x/2)$. For $r>\tfrac12$ blir $|1-4r|>1$, så den raskeste moden vokser og skifter fortegn hvert steg, som gir sagtann. [Forelesning22.pdf, lysbilde 15–16]` },
    { id: 't3',
      q: String.raw`Hva sier fempunktsformelen for Laplace ($f=0$) om $U_{ij}$?`,
      a: String.raw`$U_{ij}$ er gjennomsnittet av de fire naboene. [Forelesning22.pdf, lysbilde 7]` },
    { id: 't4',
      q: 'Hva er CFL-kravet for leapfrog i 1D og 2D?',
      a: String.raw`$r=c\Delta t/\Delta x\le1$ i 1D og $r\le1/\sqrt2$ i 2D. [Forelesning22.pdf, lysbilde 25]` },
  ],
  equations: [
    {
      id: 'semi', label: 'Semidiskretisering',
      tex: String.raw`\va{U_i'(t)}=\frac{\va{U_{i+1}(t)}-2\va{U_i(t)}+\va{U_{i-1}(t)}}{\vd{\Delta x}^2},\quad i=1,\dots,M-1`,
      vars: [],
      cite: '[IMAX3012.pdf, s. 136; Forelesning22.pdf, lysbilde 11]',
      check: { status: 'verified', note: 'Forelesning22 lysbilde 11, identisk.' },
    },
    {
      id: 'euler', label: 'Eksplisitt Euler (1D)',
      tex: String.raw`\va{U_i^{n+1}}=\va{U_i^n}+\vb{r}\big(\va{U_{i+1}^n}-2\va{U_i^n}+\va{U_{i-1}^n}\big),\qquad \vb{r}=\frac{\vc{\Delta t}}{\vd{\Delta x}^2}`,
      vars: [
        { sym: String.raw`\va{U_i^n}`, desc: String.raw`$\approx u(x_i,t_n)$`, unit: '—' },
        { sym: String.raw`\vc{\Delta t},\ \vd{\Delta x}`, desc: 'tidssteg og romsteg', unit: String.raw`\text{— (GAP: ingen enheter i materialet)}` },
      ],
      cite: '[Forelesning22.pdf, lysbilde 13]',
      check: { status: 'verified', note: 'Forelesning22 lysbilde 13, identisk.' },
    },
    {
      id: 'stab', label: 'Stabilitet',
      tex: String.raw`\vb{r}=\frac{\vc{\Delta t}}{\vd{\Delta x}^2}\le\frac12\ (1\text{D}),\qquad \vb{r}=\frac{\vc{\Delta t}}{h^2}\le\frac14\ (2\text{D}),\qquad \ve{c}^2\frac{dt}{dx^2}<0.5\ (u_t=\ve{c}^2u_{xx})`,
      vars: [],
      cite: '[Forelesning22.pdf, lysbilde 16–17; Høst2025_IMAA3012_LF.pdf, s. 11]',
      check: { status: 'verified', note: 'Forelesning22 lysbilde 16 (1D) og 17 (2D); H2025 oppgave 12b (side 10 av 14): «c² dt/dx² < 0.5».' },
    },
    {
      id: 'leapfrog', label: 'Leapfrog (bølge)',
      tex: String.raw`\va{U^{n+1}_i}=2\va{U^n_i}-\va{U^{n-1}_i}+\vb{r}^2\big(\va{U^n_{i+1}}-2\va{U^n_i}+\va{U^n_{i-1}}\big),\qquad \vb{r}=\frac{\ve{c}\,\vc{\Delta t}}{\vd{\Delta x}}\le1`,
      vars: [],
      cite: '[Forelesning22.pdf, lysbilde 21, 25]',
      check: { status: 'verified', note: 'Forelesning22 lysbilde 21 (skjema) og 25 (CFL r ≤ 1 i 1D), identisk.' },
    },
  ],
}

// ---- helpers ----------------------------------------------------------------------------------
function frame({ xr, yr, w, h, pad = 30 }) {
  const sx = (w - 2 * pad) / (xr[1] - xr[0]), sy = (h - 2 * pad) / (yr[1] - yr[0])
  return { X: (x) => pad + (x - xr[0]) * sx, Y: (y) => h - pad - (y - yr[0]) * sy, sx, sy, xr, yr, w, h, pad }
}
const line = (t, extra = {}) => ({ fill: 'none', stroke: tone(t), strokeWidth: 2, ...extra })
const tint = (t, p = 14) => `color-mix(in srgb, ${tone(t)} ${p}%, transparent)`

// ---- Visual 1: one PDE becomes M−1 ODEs --------------------------------------------------------------
function OdeLines() {
  const M = 6, F = frame({ xr: [0, 1], yr: [0, 1], w: 420, h: 260, pad: 34 })
  const amp = (x) => Math.sin(Math.PI * x)
  return (
    <Svg w={420} h={260} label="Loddrette linjer i x0 til xM med kurven Ui(t) langs hver linje">
      <Arrow x1={F.X(0) - 10} y1={F.Y(0)} x2={F.X(1) + 20} y2={F.Y(0)} t="muted" head={6} />
      <Arrow x1={F.X(0) - 10} y1={F.Y(0)} x2={F.X(0) - 10} y2={F.Y(1) - 10} t="muted" head={6} />
      <Label x={F.X(1) + 18} y={F.Y(0) + 18} t="ink" size={12}>x</Label>
      <Label x={F.X(0) - 18} y={F.Y(1) - 6} t="ink" size={12}>t</Label>
      {Array.from({ length: M + 1 }, (_, i) => {
        const x = i / M, X0 = F.X(x)
        const inner = i > 0 && i < M
        const pts = Array.from({ length: 41 }, (_, k) => { const t = k / 40; return `${X0 + 26 * amp(x) * Math.exp(-3 * t)},${F.Y(t)}` }).join(' ')
        return (
          <g key={i}>
            <line x1={X0} y1={F.Y(0)} x2={X0} y2={F.Y(1)} style={line(inner ? 'ink' : 'muted', { strokeWidth: inner ? 1.2 : 2, strokeDasharray: inner ? '4 3' : undefined })} />
            {inner && <polyline points={pts} style={line('var-a', { strokeWidth: 2 })} />}
            <Label x={X0} y={F.Y(0) + 18} t="ink" size={12}>{i === 0 ? 'x₀' : i === M ? 'x_M' : `x${'₁₂₃₄₅'[i - 1]}`}</Label>
          </g>
        )
      })}
      <Label x={F.X(3 / 6) + 30} y={F.Y(0.25)} t="var-a" anchor="start" size={12}>U_i(t)</Label>
      <Label x={F.X(0) + 4} y={F.Y(0.55)} t="muted" anchor="start" size={11}>g₀(t)</Label>
      <Label x={F.X(1) - 4} y={F.Y(0.55)} t="muted" anchor="end" size={11}>g₁(t)</Label>
    </Svg>
  )
}

// ---- Visual 2/5: computational molecules ------------------------------------------------------------
function Node({ x, y, label, filled, t = 'var-a' }) {
  return (
    <g>
      <circle cx={x} cy={y} r={9} style={{ fill: filled ? tone(t) : 'var(--bg)', stroke: tone(t), strokeWidth: 2 }} />
      <Label x={x} y={y + 26} t="ink" size={12}>{label}</Label>
    </g>
  )
}
function EulerMolecule() {
  const y0 = 140, y1 = 50, xs = [60, 140, 220]
  return (
    <Svg w={300} h={180} label="Tre verdier på nivå tn gir én ny verdi på nivå tn+1">
      {xs.map((x) => <line key={x} x1={x} y1={y0} x2={140} y2={y1 + 10} style={line('muted', { strokeWidth: 1.5 })} />)}
      <line x1={30} y1={y0} x2={250} y2={y0} style={line('muted', { strokeWidth: 1, strokeDasharray: '3 3' })} />
      <line x1={30} y1={y1} x2={250} y2={y1} style={line('muted', { strokeWidth: 1, strokeDasharray: '3 3' })} />
      <Label x={262} y={y0 + 4} t="ink" anchor="start" size={12}>tₙ</Label>
      <Label x={262} y={y1 + 4} t="ink" anchor="start" size={12}>tₙ₊₁</Label>
      <Node x={60} y={y0} label="Uⁿᵢ₋₁" />
      <Node x={140} y={y0} label="Uⁿᵢ" />
      <Node x={220} y={y0} label="Uⁿᵢ₊₁" />
      <circle cx={140} cy={y1} r={9} style={{ fill: tone('var-a'), stroke: tone('var-a'), strokeWidth: 2 }} />
      <Label x={140} y={y1 - 16} t="ink" size={12}>Uⁿ⁺¹ᵢ</Label>
    </Svg>
  )
}
function FivePoint() {
  const c = 110, d = 60
  return (
    <Svg w={220} h={220} label="Fempunktsstensil: U_ij i midten og fire naboer">
      <line x1={c - d} y1={c} x2={c + d} y2={c} style={line('muted', { strokeWidth: 1.5 })} />
      <line x1={c} y1={c - d} x2={c} y2={c + d} style={line('muted', { strokeWidth: 1.5 })} />
      {[[-1, 0, 'U_{i−1,j}'], [1, 0, 'U_{i+1,j}'], [0, -1, 'U_{i,j+1}'], [0, 1, 'U_{i,j−1}']].map(([dx, dy, l]) => (
        <g key={l}><circle cx={c + dx * d} cy={c + dy * d} r={9} style={{ fill: 'var(--bg)', stroke: tone('var-a'), strokeWidth: 2 }} />
          <Label x={c + dx * d} y={c + dy * d + (dy < 0 ? -16 : 26)} t="ink" size={11}>{l}</Label></g>
      ))}
      <circle cx={c} cy={c} r={10} style={{ fill: tone('var-a') }} />
      <Label x={c + 14} y={c - 10} t="ink" anchor="start" size={11}>U_ij (−4)</Label>
    </Svg>
  )
}
function LeapMolecule() {
  const ys = [160, 100, 40]
  return (
    <Svg w={300} h={200} label="Leapfrog: tre verdier på tn og én på tn−1 gir verdien på tn+1">
      {ys.map((y, k) => (
        <g key={y}><line x1={30} y1={y} x2={250} y2={y} style={line('muted', { strokeWidth: 1, strokeDasharray: '3 3' })} />
          <Label x={262} y={y + 4} t="ink" anchor="start" size={12}>{['tₙ₋₁', 'tₙ', 'tₙ₊₁'][k]}</Label></g>
      ))}
      <line x1={140} y1={ys[0]} x2={140} y2={ys[2]} style={line('muted', { strokeWidth: 1.5 })} />
      <line x1={60} y1={ys[1]} x2={220} y2={ys[1]} style={line('muted', { strokeWidth: 1.5 })} />
      <circle cx={140} cy={ys[0]} r={9} style={{ fill: 'var(--bg)', stroke: tone('var-a'), strokeWidth: 2 }} />
      {[60, 140, 220].map((x) => <circle key={x} cx={x} cy={ys[1]} r={9} style={{ fill: 'var(--bg)', stroke: tone('var-a'), strokeWidth: 2 }} />)}
      <circle cx={140} cy={ys[2]} r={9} style={{ fill: tone('var-a') }} />
      <Label x={152} y={ys[0] + 20} t="ink" anchor="start" size={11}>Uⁿ⁻¹ᵢ</Label>
      <Label x={150} y={ys[2] - 12} t="ink" anchor="start" size={11}>Uⁿ⁺¹ᵢ</Label>
      <path d={`M 120,${ys[0] - 4} C 90,${ys[1]} 90,${ys[1]} 120,${ys[2] + 4}`} style={line('var-b', { strokeWidth: 1.5, strokeDasharray: '4 3' })} />
      <Label x={30} y={ys[1] - 34} t="var-b" anchor="start" size={11}>«hopper over» tₙ</Label>
    </Svg>
  )
}

// ---- Explicit Euler simulation ------------------------------------------------------------------------
const M_PTS = 20
const f0 = (x) => 1 - Math.abs(2 * x - 1) // hat profile: chosen for the visualization (GAP)
function simulate(r, steps) {
  let U = Array.from({ length: M_PTS + 1 }, (_, i) => f0(i / M_PTS))
  const snaps = [U]
  for (let n = 1; n <= steps; n++) {
    const V = U.slice()
    for (let i = 1; i < M_PTS; i++) V[i] = U[i] + r * (U[i + 1] - 2 * U[i] + U[i - 1])
    V[0] = 0; V[M_PTS] = 0
    U = V
    if (n % Math.max(1, Math.round(steps / 5)) === 0) snaps.push(U)
  }
  return { U, snaps }
}
function EulerPlot({ r, steps, w = 360, h = 220 }) {
  const { U, snaps } = simulate(r, steps)
  const F = frame({ xr: [0, 1], yr: [-1.2, 1.2], w, h, pad: 22 })
  const clip = (v) => Math.max(-1.2, Math.min(1.2, v))
  const maxU = Math.max(...U.map(Math.abs))
  return (
    <div style={{ textAlign: 'center' }}>
      <Svg w={w} h={h} label={`Eksplisitt Euler med r = ${r.toFixed(2)}`}>
        <line x1={F.X(0)} y1={F.Y(0)} x2={F.X(1)} y2={F.Y(0)} style={line('muted', { strokeWidth: 1 })} />
        {snaps.slice(0, -1).map((S, k) => <polyline key={k} points={S.map((u, i) => `${F.X(i / M_PTS)},${F.Y(clip(u))}`).join(' ')} style={line('muted', { strokeWidth: 1, opacity: 0.7 })} />)}
        <polyline points={U.map((u, i) => `${F.X(i / M_PTS)},${F.Y(clip(u))}`).join(' ')} style={line('var-a', { strokeWidth: 2.5 })} />
      </Svg>
      <div><M>{String.raw`\vb{r}=${r.toFixed(2)}`}</M> · maks <M>|U|</M> etter {steps} steg: <strong>{maxU < 1e4 ? maxU.toPrecision(3) : maxU.toExponential(1)}</strong></div>
    </div>
  )
}
function Stability() {
  const [r, setR] = useState(0.5)
  const steps = 150
  const btn = (v) => (
    <button key={v} type="button" onClick={() => setR(v)} aria-pressed={r === v}
      style={{ padding: '3px 12px', marginRight: 6, borderRadius: 6, border: '1px solid var(--border)', background: r === v ? tint('muted', 20) : 'transparent', color: 'inherit', cursor: 'pointer' }}>r = {v.toFixed(2)}</button>
  )
  return (
    <Diagram title="Eksplisitt Euler: stabil eller sagtann"
      caption={String.raw`$u_t=u_{xx}$ på $[0,1]$ med $u(0,t)=u(1,t)=0$, $M=20$. Grå kurver er mellomtidspunkter, fargen er siste steg (verdier utenfor $\pm1.2$ er kuttet i figuren). Slider $r\in[0.40,0.60]$; forhåndsvalg $r=0.50$ og $r=0.52$.`}
      cite="[Forelesning22.pdf, lysbilde 15–16]">
      <div style={{ width: '100%' }}>
        <Gap>forelesningen oppgir ikke startprofilen eller antall steg for figuren på lysbilde 15. Her er valgt en «hatt»-profil 1 − |2x − 1| og 150 steg, bare for visualiseringen.</Gap>
        <div style={{ margin: '8px 0' }}>{btn(0.5)}{btn(0.52)}</div>
        <div className="plot-controls">
          <label><span className="plot-param"><M>{String.raw`\vb{r}`}</M> = <strong>{r.toFixed(3)}</strong></span>
            <input type="range" min={0.4} max={0.6} step={0.005} value={r} onChange={(e) => setR(Number(e.target.value))} /></label>
        </div>
        <EulerPlot r={r} steps={steps} w={600} h={240} />
        <p style={{ textAlign: 'center' }}><M>{String.raw`g_{\min}=1-4\vb{r}=${(1 - 4 * r).toFixed(3)}`}</M> · <strong>{Math.abs(1 - 4 * r) <= 1 + 1e-12 ? '|g| ≤ 1: stabil' : '|g| > 1: ustabil'}</strong></p>
      </div>
    </Diagram>
  )
}

const CODE = `c = 0.2;  m = 9;  x = np.linspace(0, 2, m+2)
N = 300;  t = np.linspace(0, 5, N)
F[0]  = c**2 * -a/dx**2
F[-1] = c**2 * -b/dx**2
u[1:-1, i+1] = u[1:-1, i] + dt*(L@u[1:-1, i] - F)`

const C = ({ c }) => <Cite>{c}</Cite>

export default function Page() {
  return (
    <>
      <Section kind="intuition" title="Marsjer fremover i tid">
        <MentalModel>
          <p><T text="Tiden gjør at problemet endrer karakter. I stedet for ett stort koblet system marsjerer du fremover i tid." /> <C c="[Forelesning22.pdf, lysbilde 10]" /> <T text={String.raw`Først diskretiserer du bare i rom med den kjente sentraldifferansen for $u_{xx}$. Da blir $u(x_i,t)$ en funksjon av bare $t$ langs hver loddrette gitterlinje, og PDE-en er blitt et system av ODE-er.`} /> <C c="[IMAX3012.pdf, s. 135–136; Forelesning22.pdf, lysbilde 11–12]" /></p>
          <p><T text={String.raw`Systemet løser du med en ODE-metode. Den enkleste er eksplisitt Euler: ny verdi = gammel verdi + $\vb{r}\cdot$ (diskret $u_{xx}$).`} /> <C c="[Forelesning22.pdf, lysbilde 13]" /> <T text={String.raw`Prisen for at skjemaet er så enkelt, er at $\vc{\Delta t}$ ikke kan velges fritt. Med $\vb{r}=0.50$ blir løsningen glatt, men med $\vb{r}=0.52$ får du en sagtann som dobles hvert steg.`} /> <C c="[Forelesning22.pdf, lysbilde 15]" /></p>
          <p><T text={String.raw`Kravet $\vb{r}\le\tfrac12$ betyr at halverer du $\vd{\Delta x}$, må du dele $\vc{\Delta t}$ på fire. Det er hovedgrunnen til at implisitte metoder ofte brukes i praksis.`} /> <C c="[Forelesning22.pdf, lysbilde 16]" /></p>
        </MentalModel>
      </Section>

      <Section kind="definition" title="Begreper">
        <Def term="Modellproblem" cite="[IMAX3012.pdf, s. 136; Forelesning22.pdf, lysbilde 10]">
          {String.raw`$u_t=u_{xx}$ på $0\le x\le1$, med $u(0,t)=g_0(t)$, $u(1,t)=g_1(t)$ og $u(x,0)=f(x)$, løst fra $t=0$ til $t_{\text{slutt}}$.`}
        </Def>
        <Columns>
          <Diagram title="Én PDE blir M − 1 ODE-er" cite="[Forelesning22.pdf, lysbilde 12]"
            caption={String.raw`Loddrette linjer i $x_0,x_1,\dots,x_M$ med kurven $U_i(t)$ langs hver indre linje. Randlinjene har $g_0(t)$ og $g_1(t)$.`}>
            <OdeLines />
          </Diagram>
          <Def term="Steg 1–3 (semidiskretisering)" cite="[IMAX3012.pdf, s. 136; Forelesning22.pdf, lysbilde 11]">
            {String.raw`Velg $M$, sett $\vd{\Delta x}=1/M$ og $x_i=i\Delta x$. Sentraldifferensier $u_{xx}$ og erstatt $u(x_i,t)$ med $\va{U_i(t)}$. Det gir $U_i'=\frac{U_{i+1}-2U_i+U_{i-1}}{\Delta x^2}$ for $i=1,\dots,M-1$, med $U_0=g_0$, $U_M=g_1$ og $U_i(0)=f(x_i)$.`}
          </Def>
        </Columns>
        <Columns>
          <Diagram title="Regnemolekyl for eksplisitt Euler" cite="[Forelesning22.pdf, lysbilde 14]"
            caption={String.raw`$U^n_{i-1}$, $U^n_i$ og $U^n_{i+1}$ på nivå $t_n$ gir $U^{n+1}_i$ på nivå $t_{n+1}$.`}>
            <EulerMolecule />
          </Diagram>
          <div>
            <Def term="Steg 4 (eksplisitt Euler)" cite="[Forelesning22.pdf, lysbilde 13–14]">
              {String.raw`$U_i^{n+1}=U_i^n+\vb{r}(U_{i+1}^n-2U_i^n+U_{i-1}^n)$ med $\vb{r}=\vc{\Delta t}/\vd{\Delta x}^2$ og $\va{U_i^n}\approx u(x_i,t_n)$. Romindeksen står nede og tidsindeksen oppe.`}
            </Def>
            <Def term="Stabilitet (von Neumann-skisse)" cite="[Forelesning22.pdf, lysbilde 16]">
              {String.raw`Sett inn $U_i^n=g^ne^{ikx_i}$. Det gir $g=1-4\vb{r}\sin^2(k\Delta x/2)$. Verste tilfelle er $g=1-4r$, og kravet $|g|\le1$ gir $\vb{r}\le\tfrac12$.`}
            </Def>
            <Def term={String.raw`Med diffusivitet $c^2$`} cite="[Høst2025_IMAA3012_LF.pdf, s. 10–11]">
              {String.raw`For $u_t=\ve{c}^2u_{xx}$ blir kravet $\ve{c}^2\frac{dt}{dx^2}<0.5$.`}
            </Def>
          </div>
        </Columns>
        <Diagram title="r = 0.50 mot r = 0.52" cite="[Forelesning22.pdf, lysbilde 15]"
          caption="Venstre: glatt og avtagende. Høyre: sagtann som vokser for hvert steg. (Startprofil og antall steg er valgt for visualiseringen; se GAP i interaktiv figur.)">
          <div style={{ width: '100%' }}>
            <Columns>
              <EulerPlot r={0.5} steps={150} />
              <EulerPlot r={0.52} steps={150} />
            </Columns>
          </div>
        </Diagram>
        <Columns>
          <Diagram title="Fempunktsstensil" cite="[Forelesning22.pdf, lysbilde 5]"
            caption={String.raw`$U_{ij}$ i midten og fire naboer.`}>
            <FivePoint />
          </Diagram>
          <div>
            <Def term="2D Poisson, fempunktsformelen" cite="[Forelesning22.pdf, lysbilde 5–8]">
              {String.raw`$U_{i-1,j}+U_{i+1,j}+U_{i,j-1}+U_{i,j+1}-4U_{i,j}=h^2f_{ij}$ når $\Delta x=\Delta y=h$. Den løses iterativt med $U_{ij}=\tfrac14(\text{naboer}-h^2f_{ij})$, mens randen holdes fast.`}
            </Def>
            <Def term="2D varme, eksplisitt" cite="[Forelesning22.pdf, lysbilde 17]">
              {String.raw`$U^{n+1}_{ij}=U^n_{ij}+\vb{r}(\text{fem-punkt})$ med $\vb{r}=\Delta t/h^2\le\tfrac14$. Generelt gjelder $\frac{\Delta t}{\Delta x^2}+\frac{\Delta t}{\Delta y^2}\le\tfrac12$.`}
            </Def>
            <Def term="To veier til stasjonær løsning" cite="[Forelesning22.pdf, lysbilde 18]">
              {String.raw`Tidsutvikle til $U^{n+1}\approx U^n$, som er begrenset av $r\le\tfrac14$, eller iterer direkte på Laplace med Jacobi eller Gauss–Seidel. Begge gir samme svar.`}
            </Def>
          </div>
        </Columns>
        <Columns>
          <Diagram title="Leapfrog-molekyl" cite="[Forelesning22.pdf, lysbilde 22]"
            caption={String.raw`$t_{n-1}$, $t_n$ og $t_{n+1}$. Metoden «hopper over» $t_n$ i midtpunktet.`}>
            <LeapMolecule />
          </Diagram>
          <Def term="Leapfrog for bølgeligningen" cite="[Forelesning22.pdf, lysbilde 20–25]">
            {String.raw`$U^{n+1}_i=2U^n_i-U^{n-1}_i+\vb{r}^2(U^n_{i+1}-2U^n_i+U^n_{i-1})$ med $\vb{r}=\ve{c}\Delta t/\Delta x$. Feilen er $\sim\Delta x^2+\Delta t^2$. Oppstart: $U^1_i=f_i+\Delta t\,g_i+\tfrac{r^2}{2}(f_{i+1}-2f_i+f_{i-1})$. CFL-kravet er $r\le1$ i 1D og $r\le1/\sqrt2$ i 2D.`}
          </Def>
        </Columns>
      </Section>

      <Section kind="equation" title="Formler">
        <Eq id="semi" />
        <Eq id="euler" />
        <Eq id="stab" />
        <Stability />
        <Eq id="leapfrog" />
      </Section>

      <Section kind="example" title="Eksempler">
        <Example
          title={String.raw`H2025 oppgave 12a–b: kode for $u_t=0.04u_{xx}$ på $0\le x\le2$, $0\le t\le5$, $u(x,0)=\sin\pi x$, $u(0,t)=0$, $u(2,t)=10$`}
          cite="[25Ord_IMAx3012.pdf, s. 14; Høst2025_IMAA3012_LF.pdf, s. 10–11]"
          given={<pre style={{ overflowX: 'auto', fontSize: '0.85em', padding: 8, background: tint('muted', 10), borderRadius: 6 }}><code>{CODE}</code></pre>}
          steps={[
            { title: 'Gitter', body: String.raw`linspace(0,2,m+2) gir $m+1=10$ delintervaller, så $\vd{dx}=2/10=0.2$. linspace(0,5,300) gir 299 delintervaller, så $\vc{dt}=5/299\approx0.016722$.` },
            { title: 'i) t = 0, x = 0.4', body: String.raw`$q=0$ (initialrad) og $p=0.4/dx=2$, altså u[2,0].` },
            { title: 'ii) t = 2.5, x = 1', body: String.raw`$q\approx2.5/dt=149.5$, så $q\in\{149,150\}$, og $p=1/dx=5$. Altså u[5,150].` },
            { title: 'b) Stabilitet', body: String.raw`$0.5>\ve{c}^2\frac{dt}{dx^2}=0.04\cdot\frac{5/(N-1)}{(2/(m+1))^2}=0.04\cdot\frac54\cdot\frac{(m+1)^2}{N-1}$, som er ekvivalent med $10>\frac{(m+1)^2}{N-1}$.` },
            { title: 'm = 20', body: String.raw`$N-1>21^2/10=44.1$, så minste $N$ er 46.` },
            { title: 'N = 500', body: String.raw`$(m+1)^2<4990$, så $m<\sqrt{4990}-1\approx69.64$, og største $m$ er 69.` },
          ]}
        />
        <Trap title="Feil i kilden" cite="[Høst2025_IMAA3012_LF.pdf, s. 11]">
          {String.raw`LF skriver $m<\sqrt{4999}-1\simeq69.63$. Riktig er $\sqrt{4990}-1\approx69.64$. Konklusjonen $m=69$ er uendret.`}
        </Trap>
        <FadedExample
          title={String.raw`H2025 oppgave 12c: endre koden slik at den løser $u_t=0.04u_{xx}-5x^2$`}
          cite="[25Ord_IMAx3012.pdf, s. 14–15; Høst2025_IMAA3012_LF.pdf, s. 11]"
          steps={[
            { body: 'Hvilken størrelse i koden bærer inhomogeniteten? Svar: vektoren F, som allerede har randbidragene i F[0] og F[-1] (linje 18–20).', hidden: true },
            { body: String.raw`Høyresiden er L@u - F. Hvilket fortegn må tillegget i F ha for at høyresiden skal få $-5x^2$? Svar: $+5x^2$, fordi -F snur fortegnet.`, hidden: true },
            { body: String.raw`Skriv linja som legges inn etter linje 20. Svar: F += 5*x[1:-1]**2. Bruk bare de indre punktene, siden x har lengde $m+2$.`, hidden: true },
          ]}
        />
        <Trap title="Feil i kilden" cite="[Høst2025_IMAA3012_LF.pdf, s. 11]">
          {String.raw`LF foreslår F+=-5*(x[1,:-1]**2). Fortegnet er feil: med oppdateringen dt*(L@u - F) gir det $+5x^2$ i likningen, ikke $-5x^2$. Indekseringen x[1,:-1] er også feil for en 1D-vektor og skal være x[1:-1]. LF sitt poeng, at x inkluderer randverdier og har lengde $m+2$, er riktig.`}
        </Trap>
      </Section>

      <Section kind="trap" title="Eksamensfeller">
        <Trap title="Antall intervaller i linspace" cite="[Høst2025_IMAA3012_LF.pdf, s. 11]">
          {String.raw`linspace(0,L,n) gir $n-1$ intervaller. Koden bruker $m+2$ punkter, altså $m+1$ intervaller. Tidsaksen har $N$ punkter, altså $N-1$ intervaller.`}
        </Trap>
        <Trap title={String.raw`Glemt $c^2$ i stabilitetskravet`} cite="[Høst2025_IMAA3012_LF.pdf, s. 11]">
          {String.raw`Kravet er $c^2dt/dx^2<0.5$, med $c=0.2$ og $c^2=0.04$.`}
        </Trap>
        <Trap title="Avrunding feil vei" cite="[Høst2025_IMAA3012_LF.pdf, s. 11]">
          {String.raw`$N-1>44.1$ gir $N\ge46$, ikke 45. $m<69.64$ gir $m=69$.`}
        </Trap>
        <Trap title="Fortegn på kildeleddet" cite="[25Ord_IMAx3012.pdf, s. 14]">
          Hold styr på om koden legger til +F eller −F.
        </Trap>
        <Trap title="2D-kravet er strengere" cite="[Forelesning22.pdf, lysbilde 17]">
          {String.raw`$r\le\tfrac14$, ikke $\tfrac12$.`}
        </Trap>
        <Trap title="Leapfrog trenger to tidsnivåer" cite="[Forelesning22.pdf, lysbilde 21, 23]">
          {String.raw`Du må skaffe $U^1$ med oppstartsformelen.`}
        </Trap>
      </Section>
    </>
  )
}
