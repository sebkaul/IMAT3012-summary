import { useState } from 'react'
import {
  Section, MentalModel, Def, Eq, Example, FadedExample, Trap, Gap, Columns, Cite,
  Diagram, Svg, Label, M, D, T, tone,
} from '../components'

// Variable colors (one role each, the whole page):
//   a = U_i (numeriske verdier)   b = h (steglengde)   c = p(x)   d = q(x)   e = r(x)

export const meta = {
  title: 'Endelige differanser – differanseformler, Dirichlet-RVP og iterative løsere',
  topic: 'numeriske-metoder',
  examWeight: {
    level: 'low',
    note: 'Ingen av de fire settene ber om å sette opp et Dirichlet-RVP med differanser. Differanseformlene er likevel grunnlaget for varmelikningskoden og stabilitetskravet i H2025 12 (side 31), og tridiagonal-strukturen går igjen i EVM (V2026-mai 13, side 33). Jacobi og Gauss–Seidel er bare i forelesningen, ikke på eksamen.',
  },
  // PageLayout renders examTasks as plain text, so math is written in Unicode here.
  examTasks: [
    'Ingen direkte: ingen av H2025, V2026-feb, V2026-mai eller Prøve 2025 ber om et differanse-RVP. Formelen (U_{i+1} − 2U_i + U_{i−1})/h² brukes i varmelikningskoden i H2025 12 (side 31).',
  ],
  buildsOn: ['26-pde-typer-og-klassifisering', '27-initial-og-randbetingelser'],
  usedIn: ['30-neumann-fiktivt-punkt', '31-varmeligning-semidiskretisering', '32-evm-prinsipp'],
  sources: [
    '[IMAX3012.pdf, s. 130–134]',
    '[Forelesning21.pdf, lysbilde 3–19, 27–29]',
    '[Forelesning27.pdf, Løsning 15]',
  ],
  questions: [
    { id: 'p1', kind: 'pretest',
      q: String.raw`Hva er sentraldifferansen for $f'(x)$, og hvor stor er feilen?`,
      a: String.raw`$\frac{f(x+h)-f(x-h)}{2h}$, med feil $\sim h^2$. Fremover- og bakoverdifferanse har feil $\sim h$. [Forelesning21.pdf, lysbilde 4, 6]` },
    { id: 'p2', kind: 'pretest',
      q: String.raw`Hvilken formel brukes for $f''(x)$?`,
      a: String.raw`$\frac{f(x+h)-2f(x)+f(x-h)}{h^2}$, med feil $\sim h^2$. [IMAX3012.pdf, s. 131; Forelesning21.pdf, lysbilde 6]` },
    { id: 'p3', kind: 'pretest',
      q: String.raw`Hvordan ser første og siste rad i $A$ ut med Dirichlet-betingelser?`,
      a: String.raw`De er trivielle: $[1,0,\dots]$ og $[\dots,0,1]$, med $b_0=u_a$ og $b_N=u_b$. [Forelesning21.pdf, lysbilde 9]` },
    { id: 't1',
      q: String.raw`Hva er $v$, $d$, $w$ og $b_i$ for $u''-4u=x^2$, $u(0)=0$, $u(1)=1$, $N=4$?`,
      a: String.raw`$p=0$, $q=-4$ og $r=x^2$, så $v=w=1$, $d=-2-4h^2=-2.25$ og $b_i=h^2x_i^2=0.0625\,x_i^2$. [Oppgaven: Forelesning21.pdf, lysbilde 27. Formlene: lysbilde 9. Ingen fasit, utledet fra formlene.]` },
    { id: 't2',
      q: String.raw`Halverer du $h$, hvor mye mindre blir feilen i sentraldifferansen og i fremoverdifferansen?`,
      a: String.raw`Omtrent 4 ganger mindre ($\sim h^2$) og omtrent 2 ganger mindre ($\sim h$). [Forelesning21.pdf, lysbilde 6, 27]` },
    { id: 't3',
      q: String.raw`$u''=0$ på $[0,1]$ med $u(0)=0$, $u(1)=1$. Treffer differanseløsningen den eksakte løsningen?`,
      a: String.raw`Ja. For lineær $u$ er $u''$-formelen eksakt. Tilsvarende i EVM: uten kilde er den eksakte løsningen lineær, og tilnærmingen blir eksakt. [Forelesning21.pdf, lysbilde 28; Forelesning27.pdf, Løsning 15c]` },
    { id: 't4',
      q: String.raw`Hvorfor må alle $U_i$ i et RVP løses samtidig?`,
      a: String.raw`$u$ er gitt i begge endepunktene, ikke $u$ og $u'$ i ett av dem. Derfor kan du ikke marsjere fra venstre. [Forelesning21.pdf, lysbilde 7]` },
  ],
  equations: [
    {
      id: 'diff', label: 'Differanseformler',
      tex: String.raw`\begin{gathered}f'(x)\approx\frac{f(x+\vb{h})-f(x)}{\vb{h}},\quad\frac{f(x)-f(x-\vb{h})}{\vb{h}},\quad\frac{f(x+\vb{h})-f(x-\vb{h})}{2\vb{h}};\\ f''(x)\approx\frac{f(x+\vb{h})-2f(x)+f(x-\vb{h})}{\vb{h}^2}\end{gathered}`,
      vars: [
        { sym: String.raw`\vb{h}`, desc: 'steglengde', unit: '—' },
      ],
      note: String.raw`Feilene er henholdsvis $\sim h$, $\sim h$, $\sim h^2$ og $\sim h^2$.`,
      cite: '[IMAX3012.pdf, s. 131; Forelesning21.pdf, lysbilde 4, 6]',
      check: { status: 'verified', note: 'Forelesning21 lysbilde 4 og 6, identisk (inkl. feilordenene).' },
    },
    {
      id: 'rvp', label: 'Diskretisering av RVP',
      tex: String.raw`\frac{\va{U_{i+1}}-2\va{U_i}+\va{U_{i-1}}}{\vb{h}^2}+\vc{p(x_i)}\frac{\va{U_{i+1}}-\va{U_{i-1}}}{2\vb{h}}+\vd{q(x_i)}\va{U_i}=\ve{r(x_i)},\quad i=1,\dots,N-1`,
      vars: [],
      cite: '[IMAX3012.pdf, s. 132; Forelesning21.pdf, lysbilde 8]',
      check: { status: 'verified', note: 'Forelesning21 lysbilde 8, identisk.' },
    },
    {
      id: 'koeff', label: String.raw`Koeffisientene i A = tridiag{v, d, w} (etter multiplikasjon med h²)`,
      tex: String.raw`v_i=1-\tfrac{\vb{h}}2\vc{p(x_i)},\qquad d_i=-2+\vb{h}^2\vd{q(x_i)},\qquad w_i=1+\tfrac{\vb{h}}2\vc{p(x_i)},\qquad b_i=\vb{h}^2\ve{r(x_i)}`,
      vars: [],
      cite: '[IMAX3012.pdf, s. 132–134; Forelesning21.pdf, lysbilde 9]',
      check: { status: 'verified', note: 'Forelesning21 lysbilde 9, identisk.' },
    },
    {
      id: 'iter', label: 'Jacobi og Gauss–Seidel',
      tex: String.raw`\va{U_i^{(m+1)}}=\frac{1}{d_i}\Big(\vb{h}^2\ve{r(x_i)}-v_i\va{U_{i-1}^{(\ast)}}-w_i\va{U_{i+1}^{(m)}}\Big)`,
      vars: [],
      note: String.raw`$(\ast)=(m)$ gir Jacobi, og $(\ast)=(m+1)$ gir Gauss–Seidel.`,
      cite: '[Forelesning21.pdf, lysbilde 15–17]',
      check: { status: 'verified', note: 'Forelesning21 lysbilde 16 (Jacobi) og 17 (Gauss–Seidel), samme formler.' },
    },
  ],
}

// ---- helpers --------------------------------------------------------------------------
function frame({ xr, yr, w, h, pad = 30 }) {
  const sx = (w - 2 * pad) / (xr[1] - xr[0]), sy = (h - 2 * pad) / (yr[1] - yr[0])
  return { X: (x) => pad + (x - xr[0]) * sx, Y: (y) => h - pad - (y - yr[0]) * sy, sx, sy, xr, yr, w, h, pad }
}
const line = (t, extra = {}) => ({ fill: 'none', stroke: tone(t), strokeWidth: 2, ...extra })
const samp = (f, a, b, n = 120) => Array.from({ length: n + 1 }, (_, i) => f(a + ((b - a) * i) / n))
const tint = (t, p = 14) => `color-mix(in srgb, ${tone(t)} ${p}%, transparent)`
const pts = (F, f, a, b, n) => samp((x) => [F.X(x), F.Y(f(x))], a, b, n).map((p) => p.join(',')).join(' ')

// ---- Visual 1: three secants against the tangent ------------------------------------------------
function Secants() {
  const f = (x) => 0.18 * x ** 3 + 0.6, df = (x) => 0.54 * x ** 2
  const x0 = 1.2, h = 0.8
  const F = frame({ xr: [-0.1, 2.5], yr: [0, 3.4], w: 380, h: 280, pad: 26 })
  const seg = (a, b, t, extra) => {
    const m = (f(b) - f(a)) / (b - a), L = (x) => f(a) + m * (x - a)
    return <line x1={F.X(a - 0.35)} y1={F.Y(L(a - 0.35))} x2={F.X(b + 0.35)} y2={F.Y(L(b + 0.35))} style={line(t, extra)} />
  }
  const tan = (x) => f(x0) + df(x0) * (x - x0)
  return (
    <Svg w={380} h={280} label="En kurve med tangent i x og fremover-, bakover- og sentralsekant gjennom x − h, x og x + h">
      <polyline points={pts(F, f, -0.1, 2.3)} style={line('ink', { strokeWidth: 2.5 })} />
      <line x1={F.X(0.3)} y1={F.Y(tan(0.3))} x2={F.X(2.2)} y2={F.Y(tan(2.2))} style={line('ink', { strokeWidth: 1.5, strokeDasharray: '2 3' })} />
      {seg(x0, x0 + h, 'muted', { strokeWidth: 1.5, strokeDasharray: '6 4' })}
      {seg(x0 - h, x0, 'muted', { strokeWidth: 1.5, strokeDasharray: '6 4' })}
      {seg(x0 - h, x0 + h, 'topic', { strokeWidth: 2.5 })}
      {[x0 - h, x0, x0 + h].map((x) => (
        <g key={x}>
          <circle cx={F.X(x)} cy={F.Y(f(x))} r={4} style={{ fill: tone('ink') }} />
          <line x1={F.X(x)} y1={F.Y(f(x))} x2={F.X(x)} y2={F.Y(0)} style={line('muted', { strokeWidth: 1, strokeDasharray: '2 3' })} />
        </g>
      ))}
      <line x1={F.X(-0.1)} y1={F.Y(0)} x2={F.X(2.5)} y2={F.Y(0)} style={line('muted', { strokeWidth: 1 })} />
      <Label x={F.X(x0 - h)} y={F.Y(0) + 16} t="ink" size={12}>x − h</Label>
      <Label x={F.X(x0)} y={F.Y(0) + 16} t="ink" size={12}>x</Label>
      <Label x={F.X(x0 + h)} y={F.Y(0) + 16} t="ink" size={12}>x + h</Label>
      <Label x={F.X(2.3)} y={F.Y(3.15)} t="muted" anchor="end" size={12}>fremover</Label>
      <Label x={F.X(0.1)} y={F.Y(0.95)} t="muted" anchor="start" size={12}>bakover</Label>
      <Label x={F.X(0.0)} y={F.Y(1.9)} t="topic" anchor="start" size={12}>sentral (nesten ∥ tangent)</Label>
      <Label x={F.X(2.05)} y={F.Y(tan(2.05)) + 16} t="ink" anchor="start" size={12}>tangent</Label>
    </Svg>
  )
}

// ---- Visual 2: grid and stencil -------------------------------------------------------------------
function GridStencil() {
  const N = 8, x0 = 30, x1 = 530, y = 50, X = (i) => x0 + ((x1 - x0) * i) / N, s = 4
  return (
    <Svg w={560} h={110} label="Gitterpunktene x0 til xN, der x0 og xN er kjente randpunkter, med tre-punkts-stensilen i−1, i, i+1 markert">
      <rect x={X(s - 1) - 14} y={y - 20} width={X(s + 1) - X(s - 1) + 28} height={40} rx={10} style={{ fill: tint('topic', 16), stroke: tone('topic'), strokeWidth: 1.5 }} />
      <line x1={x0} y1={y} x2={x1} y2={y} style={line('ink', { strokeWidth: 1.5 })} />
      {Array.from({ length: N + 1 }, (_, i) => {
        const known = i === 0 || i === N
        return <circle key={i} cx={X(i)} cy={y} r={6} style={{ fill: known ? tone('ink') : 'var(--bg)', stroke: tone(known ? 'ink' : 'var-a'), strokeWidth: 2 }} />
      })}
      <Label x={X(0)} y={y + 30} t="ink" size={12}>x₀ = a</Label>
      <Label x={X(N)} y={y + 30} t="ink" size={12}>x_N = b</Label>
      <Label x={X(s - 1)} y={y + 30} t="topic" size={12}>i − 1</Label>
      <Label x={X(s)} y={y + 30} t="topic" size={12}>i</Label>
      <Label x={X(s + 1)} y={y + 30} t="topic" size={12}>i + 1</Label>
      <Label x={(X(1) + X(2)) / 2} y={y - 10} t="var-b" size={12}>h</Label>
      <Label x={X(0)} y={y - 28} t="ink" size={11}>kjent u_a</Label>
      <Label x={X(N)} y={y - 28} t="ink" size={11}>kjent u_b</Label>
    </Svg>
  )
}

// ---- Visual 4: Jacobi vs Gauss–Seidel stencil --------------------------------------------------------
function JacobiGS() {
  const row = (y, name, leftNew) => (
    <g key={name}>
      <Label x={12} y={y + 5} t="ink" anchor="start" size={13}>{name}</Label>
      {[0, 1, 2].map((k) => {
        const isNew = k === 1 || (k === 0 && leftNew)
        return (
          <g key={k}>
            <circle cx={150 + k * 60} cy={y} r={14} style={{ fill: isNew ? tone('var-b') : 'var(--bg)', stroke: tone('ink'), strokeWidth: 1.5 }} />
            <Label x={150 + k * 60} y={y + 32} t="ink" size={11}>{['U_{i−1}', 'U_i', 'U_{i+1}'][k]}</Label>
          </g>
        )
      })}
    </g>
  )
  return (
    <Svg w={420} h={170} label="Jacobi: begge naboer fra U^(m). Gauss–Seidel: venstre nabo fra U^(m+1), høyre fra U^(m)">
      {row(40, 'Jacobi', false)}
      {row(115, 'Gauss–Seidel', true)}
      <circle cx={330} cy={30} r={8} style={{ fill: tone('var-b'), stroke: tone('ink'), strokeWidth: 1.5 }} />
      <Label x={344} y={34} t="ink" anchor="start" size={11}>U^(m+1)</Label>
      <circle cx={330} cy={56} r={8} style={{ fill: 'var(--bg)', stroke: tone('ink'), strokeWidth: 1.5 }} />
      <Label x={344} y={60} t="ink" anchor="start" size={11}>U^(m)</Label>
    </Svg>
  )
}

// ---- Interactive: Eks. 3.7 for several N --------------------------------------------------------------
const UB = Math.exp(-3) + 2 * Math.E - 5
const exact = (x) => Math.exp(-3 * x) + 2 * Math.exp(x) - 3 * x - 2
function solve37(N) {
  const h = 1 / N, n = N - 1
  const a = Array(n).fill(1 - h), d = Array(n).fill(-2 - 3 * h * h), c = Array(n).fill(1 + h)
  const b = Array.from({ length: n }, (_, k) => 9 * (k + 1) * h * h * h)
  b[0] -= (1 - h) * 1
  b[n - 1] -= (1 + h) * UB
  // Thomas algorithm
  for (let i = 1; i < n; i++) { const m = a[i] / d[i - 1]; d[i] -= m * c[i - 1]; b[i] -= m * b[i - 1] }
  const U = Array(n)
  U[n - 1] = b[n - 1] / d[n - 1]
  for (let i = n - 2; i >= 0; i--) U[i] = (b[i] - c[i] * U[i + 1]) / d[i]
  return [1, ...U, UB]
}
function Eks37() {
  const [N, setN] = useState(4)
  const U = solve37(N)
  const xs = U.map((_, i) => i / N)
  const err = U.map((u, i) => Math.abs(u - exact(xs[i])))
  const maxErr = Math.max(...err)
  const at = (x) => err[Math.round(x * N)]
  const F = frame({ xr: [0, 1], yr: [-0.05, 1.05], w: 420, h: 280, pad: 30 })
  return (
    <Diagram title="Eks. 3.7: U_i mot eksakt løsning"
      caption={String.raw`$u''+2u'-3u=9x$, $u(0)=1$, $u(1)=e^{-3}+2e-5$. Velg $N\in\{4,8,16,32\}$. Punktene er $U_i$, kurven er $u=e^{-3x}+2e^x-3x-2$. Referanse: $N=4$ gir feil $0.0028,\ 0.0050,\ 0.0044$ og $N=8$ gir $0.00073,\ 0.0013,\ 0.0011$ i $x=0.25,\,0.5,\,0.75$.`}
      cite="[Forelesning21.pdf, lysbilde 10–12]">
      <div style={{ width: '100%' }}>
        <div style={{ marginBottom: 8 }}>
          <M>N</M>:{' '}
          {[4, 8, 16, 32].map((n) => (
            <button key={n} type="button" onClick={() => setN(n)} aria-pressed={N === n}
              style={{ padding: '3px 12px', marginRight: 6, borderRadius: 6, border: '1px solid var(--border)', background: N === n ? tint('muted', 20) : 'transparent', color: 'inherit', cursor: 'pointer' }}>{n}</button>
          ))}
        </div>
        <Columns>
          <Svg w={420} h={280} label="Numeriske verdier U_i som punkter og den eksakte løsningen som kurve">
            <line x1={F.X(0)} y1={F.Y(0)} x2={F.X(1)} y2={F.Y(0)} style={line('muted', { strokeWidth: 1 })} />
            <line x1={F.X(0)} y1={F.Y(-0.05)} x2={F.X(0)} y2={F.Y(1.05)} style={line('muted', { strokeWidth: 1 })} />
            {[0, 0.25, 0.5, 0.75, 1].map((x) => <Label key={x} x={F.X(x)} y={F.Y(0) + 16} t="muted" size={11}>{x}</Label>)}
            {[0.5, 1].map((y) => <Label key={y} x={F.X(0) - 6} y={F.Y(y) + 4} t="muted" anchor="end" size={11}>{y}</Label>)}
            <polyline points={pts(F, exact, 0, 1, 200)} style={line('ink', { strokeWidth: 2 })} />
            {U.map((u, i) => <circle key={i} cx={F.X(xs[i])} cy={F.Y(u)} r={N > 16 ? 3 : 5} style={{ fill: i === 0 || i === N ? tone('ink') : tone('var-a') }} />)}
            <Label x={F.X(0.55)} y={F.Y(0.62)} t="ink" anchor="start" size={12}>eksakt u(x)</Label>
            <Label x={F.X(0.55)} y={F.Y(0.72)} t="var-a" anchor="start" size={12}>● U_i</Label>
          </Svg>
          <div style={{ alignSelf: 'center' }}>
            <p><M>{String.raw`\vb{h}=${(1 / N).toString()}`}</M></p>
            <table style={{ borderCollapse: 'collapse' }}>
              <thead><tr><th style={{ padding: '2px 10px' }}><M>x</M></th><th style={{ padding: '2px 10px' }}>feil</th></tr></thead>
              <tbody>
                {[0.25, 0.5, 0.75].map((x) => <tr key={x}><td style={{ padding: '2px 10px' }}>{x}</td><td style={{ padding: '2px 10px' }}>{at(x).toPrecision(2)}</td></tr>)}
              </tbody>
            </table>
            <p>maks feil: <strong>{maxErr.toPrecision(2)}</strong></p>
          </div>
        </Columns>
      </div>
    </Diagram>
  )
}

const C = ({ c }) => <Cite>{c}</Cite>

const MATRIX = String.raw`\begin{bmatrix}1&0&0&0&0\\0.75&-2.1875&1.25&0&0\\0&0.75&-2.1875&1.25&0\\0&0&0.75&-2.1875&1.25\\0&0&0&0&1\end{bmatrix}\begin{bmatrix}U_0\\U_1\\U_2\\U_3\\U_4\end{bmatrix}=\begin{bmatrix}1.000000\\0.140625\\0.281250\\0.421875\\0.486351\end{bmatrix}`

export default function Page() {
  return (
    <>
      <Section kind="intuition" title="Bytt funksjonen med tall i gitterpunkter">
        <MentalModel>
          <p><T text={String.raw`De fleste PDE-er og randverdiproblemer har ingen løsning du kan skrive ned som formel. Derfor gir du opp funksjonen $u$ og nøyer deg med tall $\va{U_i}\approx u(x_i)$ i endelig mange punkter. Til gjengjeld får du et lineært likningssystem.`} /> <C c="[Forelesning21.pdf, lysbilde 3]" /></p>
          <p><T text={String.raw`Oppskriften har fire steg: diskretiser domenet, erstatt deriverte med differanser i hvert gitterpunkt, bytt $u(x_i)$ med $\va{U_i}$, og løs systemet.`} /> <C c="[IMAX3012.pdf, s. 132; Forelesning21.pdf, lysbilde 3]" /> <T text="Approksimasjonen skjer bare i steg (b), der du kaster feilleddet. Resten av regningen er eksakt." /> <C c="[Forelesning21.pdf, lysbilde 8]" /></p>
          <p><T text={String.raw`Fordi bare naboene $i-1$, $i$ og $i+1$ er med, blir matrisen tridiagonal. Randbetingelsene havner i første og siste rad.`} /> <C c="[Forelesning21.pdf, lysbilde 9]" /> <T text={String.raw`Sentraldifferanser gir feil $\sim \vb{h}^2$, så en dobling av $N$ gir omtrent en firedel så stor feil.`} /> <C c="[Forelesning21.pdf, lysbilde 12]" /></p>
        </MentalModel>
      </Section>

      <Section kind="definition" title="Begreper">
        <Def term="Endelig differansemetode" cite="[Forelesning21.pdf, lysbilde 3]">
          (a) diskretiser, (b) erstatt deriverte med differanser i hvert gitterpunkt, (c) erstatt den eksakte løsningen med approksimasjoner, (d) løs systemet.
        </Def>
        <Columns>
          <Diagram title="Tre sekanter mot tangenten" cite="[Forelesning21.pdf, lysbilde 5]"
            caption={String.raw`En kurve gjennom $x-h$, $x$ og $x+h$, med tangent (prikket), fremover- og bakoverssekant (stiplet) og sentralsekant (heltrukken). Sentralsekanten er nesten parallell med tangenten.`}>
            <Secants />
          </Diagram>
          <div>
            <Def term="Fremover-, bakover- og sentraldifferanse" cite="[IMAX3012.pdf, s. 131; Forelesning21.pdf, lysbilde 4–5]">
              De to første kommer rett fra definisjonen av den deriverte. Den tredje er gjennomsnittet av dem og den sekanten som er nærmest parallell med tangenten.
            </Def>
            <Def term="Nøyaktighet (uten bevis)" cite="[Forelesning21.pdf, lysbilde 6; IMAX3012.pdf, s. 131–132, fotnote 6]">
              {String.raw`Fremover og bakover $\sim \vb{h}$, sentral $\sim \vb{h}^2$, formelen for $f''$ $\sim \vb{h}^2$. Feilestimater er utenfor pensum.`}
            </Def>
          </div>
        </Columns>
        <Diagram title="Gitter og stensil" cite="[Forelesning21.pdf, lysbilde 7–8]"
          caption={String.raw`Punktene $x_0,\dots,x_N$ der $x_0$ og $x_N$ er kjente randpunkter (fylt). Tre-punkts-stensilen $(i-1,i,i+1)$ er markert.`}>
          <GridStencil />
        </Diagram>
        <Columns>
          <Def term="To-punkts randverdiproblem (RVP)" cite="[IMAX3012.pdf, s. 131; Forelesning21.pdf, lysbilde 7]">
            {String.raw`$u''+\vc{p(x)}u'+\vd{q(x)}u=\ve{r(x)}$ på $[a,b]$ med $u(a)=u_a$ og $u(b)=u_b$. Du kjenner $u$ i begge ender og kan ikke «marsjere» fra venstre, så alle ukjente må finnes samtidig.`}
          </Def>
          <Def term="Gitter" cite="[IMAX3012.pdf, s. 132]">
            {String.raw`$\vb{h}=(b-a)/N$ og $x_i=a+i\vb{h}$ for $i=0,\dots,N$.`}
          </Def>
        </Columns>
        <Def term="Tridiagonal matrise" cite="[IMAX3012.pdf, s. 132–134; Forelesning21.pdf, lysbilde 9]">
          {String.raw`$A=\operatorname{tridiag}\{v,d,w\}$ med $v_i=1-\tfrac h2\vc{p(x_i)}$, $d_i=-2+h^2\vd{q(x_i)}$ og $w_i=1+\tfrac h2\vc{p(x_i)}$. Høyresiden er $b=[u_a,h^2\ve{r(x_1)},\dots,h^2\ve{r(x_{N-1})},u_b]^T$.`}
        </Def>
        <Diagram title="Matrisestruktur" cite="[Forelesning21.pdf, lysbilde 9, 11]"
          caption={String.raw`$(N+1)\times(N+1)$ tridiagonal med trivielle første og siste rader. Tallverdiene er for $N=4$ i Eks. 3.7.`}>
          <div style={{ width: '100%', overflowX: 'auto', textAlign: 'center' }}><D>{MATRIX}</D></div>
        </Diagram>
        <Columns>
          <Def term="Iterative løsere" cite="[Forelesning21.pdf, lysbilde 14–15]">
            {String.raw`En direkte løsning skalerer dårlig. Et $100\times100$-gitter i 2D gir $10^4$ rader og $10^8$ matriseelementer, nesten alle null. Iterasjon løser likningen for $\va{U_i}$ gang på gang, uten å bygge $A$.`}
          </Def>
          <Def term="Start og stopp" cite="[Forelesning21.pdf, lysbilde 18]">
            {String.raw`En hvilken som helst startgjetning kan brukes, gjerne $0$ eller lineær interpolasjon. Stopp når $\max_i|U_i^{(m+1)}-U_i^{(m)}|<\text{toleranse}$. Konvergens avhenger av $A$.`}
          </Def>
        </Columns>
        <Columns>
          <Diagram title="Jacobi kontra Gauss–Seidel" cite="[Forelesning21.pdf, lysbilde 17]"
            caption={String.raw`Fylt betyr $U^{(m+1)}$ (rød på lysbildet), hvit betyr $U^{(m)}$.`}>
            <JacobiGS />
          </Diagram>
          <div>
            <Def term="Jacobi" cite="[Forelesning21.pdf, lysbilde 16]">
              Begge naboene hentes fra forrige iterasjon. Metoden er enkel og kan vektoriseres, men er tregest.
            </Def>
            <Def term="Gauss–Seidel" cite="[Forelesning21.pdf, lysbilde 17, 19]">
              {String.raw`Bruker oppdaterte verdier straks de finnes, altså venstre nabo fra $U^{(m+1)}$. Den konvergerer som regel omtrent dobbelt så raskt.`}
            </Def>
          </div>
        </Columns>
      </Section>

      <Section kind="equation" title="Formler">
        <Gap>dette avsnittet er rent matematisk og har ingen fysiske enheter. Enhetskolonnen står derfor som «—».</Gap>
        <Eq id="diff" />
        <Eq id="rvp" />
        <Eq id="koeff" />
        <Eks37 />
        <Eq id="iter" />
      </Section>

      <Section kind="example" title="Eksempler">
        <Example
          title={String.raw`Eks. 3.7: $u''+2u'-3u=9x$, $u(0)=1$, $u(1)=e^{-3}+2e-5=0.486351$, $N=4$`}
          cite="[IMAX3012.pdf, s. 132–133; Forelesning21.pdf, lysbilde 10–12]"
          steps={[
            { title: 'Koeffisienter', body: String.raw`Les av: $\vc{p}\equiv2$, $\vd{q}\equiv-3$ og $\ve{r}=9x$. Det gir $v=1-h$, $d=-2-3h^2$, $w=1+h$ og $b_i=9x_ih^2$.` },
            { title: 'Tall', body: String.raw`Med $\vb{h}=0.25$ er $v=0.75$, $d=-2.1875$ og $w=1.25$. Høyresidene er $b_1=0.140625$, $b_2=0.28125$ og $b_3=0.421875$.` },
            { title: '3×3-system', body: String.raw`Flytt de kjente randverdiene over til høyre side: $\begin{bmatrix}-2.1875&1.25&0\\0.75&-2.1875&1.25\\0&0.75&-2.1875\end{bmatrix}\begin{bmatrix}U_1\\U_2\\U_3\end{bmatrix}=\begin{bmatrix}0.140625-0.75\cdot1\\0.28125\\0.421875-1.25\cdot0.486351\end{bmatrix}=\begin{bmatrix}-0.609375\\0.28125\\-0.186064\end{bmatrix}$.` },
            { title: 'Løsning', body: String.raw`$\va{U_1}=0.293176$, $\va{U_2}=0.025557$ og $\va{U_3}=0.093820$. Den eksakte løsningen gir $0.290417$, $0.020573$ og $0.089400$.` },
            { title: 'N = 8', body: String.raw`Feilen blir omtrent fire ganger mindre, som forventet når feilen er $\sim h^2$.` },
          ]}
        />
        <Trap title="Feil i kilden" cite="[IMAX3012.pdf, s. 133]">
          {String.raw`Notatene oppgir siste element i $3\times3$-høyresiden som $-0.188313$. Riktig er $0.421875-1.25\cdot0.486351=-0.186064$. Med $-0.186064$ får du nøyaktig de $U$-verdiene notatene oppgir, mens $-0.188313$ ville gitt $(0.29373,\,0.02652,\,0.09518)$. Selve løsningen i notatene er altså riktig.`}
        </Trap>
        <FadedExample
          title={String.raw`Eks. 3.8 (bare i forelesningen): $u''=0$ på $[0,2]$, $u(0)=20$, $u(2)=50$, $N=10$, $U^{(0)}=0$, toleranse $10^{-8}$`}
          cite="[Forelesning21.pdf, lysbilde 19]"
          steps={[
            { body: String.raw`Hva blir $v_i$, $d_i$, $w_i$ og $r(x_i)$? Svar: $v=w=1$, $d=-2$ og $r=0$.`, hidden: true },
            { body: String.raw`Hva blir oppdateringsformelen? Svar: $U_i=\tfrac12(U_{i-1}+U_{i+1})$.`, hidden: true },
            { body: String.raw`Hva er den eksakte løsningen? Svar: den rette linja $u=20+15x$.`, hidden: true },
            { body: 'Hvilken metode konvergerer raskest, og med hvor mye? Svar: Jacobi trenger 398 iterasjoner og Gauss–Seidel 201, omtrent dobbelt så raskt. Arbeidet per iterasjon er omtrent likt.', hidden: true },
          ]}
        />
      </Section>

      <Section kind="trap" title="Eksamensfeller">
        <Trap title="Fortegn på v og w" cite="[Forelesning21.pdf, lysbilde 9]">
          {String.raw`$p$-leddet gir $-\tfrac h2p$ under diagonalen og $+\tfrac h2p$ over. Det følger av $U_{i+1}-U_{i-1}$.`}
        </Trap>
        <Trap title={String.raw`Glemt å multiplisere med $h^2$`} cite="[IMAX3012.pdf, s. 132]">
          {String.raw`Da blir $d=-2+h^2q$ feil, og høyresiden må være $h^2r(x_i)$, ikke $r(x_i)$.`}
        </Trap>
        <Trap title="Randverdiene ikke flyttet over" cite="[IMAX3012.pdf, s. 133]">
          {String.raw`I det reduserte systemet må $v_1u_a$ og $w_{N-1}u_b$ trekkes fra høyresiden.`}
        </Trap>
        <Trap title="Liten diagonal" cite="[Forelesning21.pdf, lysbilde 28–29]">
          {String.raw`Når $h^2q=-2$ blir $d_i=0$. Da bryter iterasjonen sammen, og $A$ kan bli singulær, som i eksempelet $u''+100u=0$.`}
        </Trap>
        <Trap title="Jacobi og Gauss–Seidel byttet om" cite="[Forelesning21.pdf, lysbilde 17]">
          Gauss–Seidel bruker den ferske venstre naboen.
        </Trap>
        <Gap>notatene henviser til et Jupyter-notat for implementeringen («Se JuPyter notat»). Det finnes ikke blant prosjektfilene. [IMAX3012.pdf, s. 134]</Gap>
      </Section>
    </>
  )
}
