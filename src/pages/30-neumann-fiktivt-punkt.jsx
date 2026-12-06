import { useState } from 'react'
import {
  Section, MentalModel, Def, Eq, Example, FadedExample, Trap, Gap, Columns, Cite,
  Diagram, Svg, Label, M, D, T, tone,
} from '../components'

// Variable colors (one role each, the whole page):
//   a = U_i (numeriske verdier)   b = h (steglengde)   c = u'_a (gitt derivert i randen)   d = U_{-1} (fiktivt punkt)

export const meta = {
  title: 'Neumann- og Robin-rand i differansemetoden – fiktivt punkt',
  topic: 'numeriske-metoder',
  examWeight: {
    level: 'low',
    note: 'Ingen eksamensoppgave i de fire settene ber om fiktivt punkt i en endelig differansemetode. Neumann på eksamen dukker opp som begrep (side 27) og i EVM med isolert rand (side 33). Denne siden gir regneverktøyet bak.',
  },
  examTasks: [
    'Ingen direkte: ingen av H2025, V2026-feb, V2026-mai eller Prøve 2025 har fiktivt punkt i en endelig differansemetode. Neumann-randen på eksamen dukker opp i utfyllingsoppgavene (side 27–28) og i EVM (side 33).',
  ],
  buildsOn: ['27-initial-og-randbetingelser', '29-differanseformler-dirichlet'],
  usedIn: ['31-varmeligning-semidiskretisering', '33-evm-1d-eksempler'],
  sources: [
    '[IMAX3012.pdf, s. 134–135]',
    '[Forelesning21.pdf, lysbilde 20–26, 28, 30]',
  ],
  questions: [
    { id: 'p1', kind: 'pretest',
      q: String.raw`Med $u'(a)=u'_a$ gitt, hvorfor holder ikke systemet fra Dirichlet-tilfellet lenger?`,
      a: String.raw`$u(a)$ er ikke kjent, så $U_0$ blir en ukjent, og det mangler én likning. Du trenger en differanseformel også i $x_0=a$. [IMAX3012.pdf, s. 134; Forelesning21.pdf, lysbilde 21]` },
    { id: 'p2', kind: 'pretest',
      q: String.raw`Hvorfor ikke bare bruke $\frac{U_1-U_0}{h}=u'_a$?`,
      a: 'Det virker, men er bare førsteordens. Da står den dårligste formelen i hele oppsettet nettopp på randen. [Forelesning21.pdf, lysbilde 21; IMAX3012.pdf, s. 134]' },
    { id: 'p3', kind: 'pretest',
      q: String.raw`Hvilke rader i $A$ endres når du bruker fiktivt punkt?`,
      a: 'Bare første rad. Matrisen er fortsatt tridiagonal. [Forelesning21.pdf, lysbilde 23]' },
    { id: 't1',
      q: String.raw`Hvorfor beholder fiktivt punkt nøyaktigheten $\sim h^2$?`,
      a: 'Fordi sentraldifferanser er brukt både i PDE-en og i randbetingelsen. [IMAX3012.pdf, s. 135; Forelesning21.pdf, lysbilde 23]' },
    { id: 't2',
      q: String.raw`Hvorfor ikke bruke en andreordens tre-punkts formel med $x_0$, $x_1$ og $x_2$ i stedet?`,
      a: 'Den ødelegger den tridiagonale strukturen. [IMAX3012.pdf, s. 134]' },
    { id: 't3',
      q: String.raw`$u''=0$ på $[0,1]$, $u'(0)=1$, $u(1)=1$, $N=4$, fiktivt punkt. Treffer svaret den eksakte løsningen $u=x$?`,
      a: String.raw`Ja. For lineær $u$ er både $u''$-formelen og sentraldifferansen for $u'$ eksakte. [Oppgaven: Forelesning21.pdf, lysbilde 28. Ingen fasit; svaret er utledet fra feilordenen.]` },
    { id: 't4',
      q: String.raw`Hvordan håndteres $u'(a)+cu(a)=v_a$?`,
      a: String.raw`Som Neumann: $\frac{U_1-U_{-1}}{2h}+cU_0=v_a$. Løs for $U_{-1}$ og sett inn. Bare første rad endres. [Forelesning21.pdf, lysbilde 26]` },
  ],
  equations: [
    {
      id: 'sentral', label: 'Sentral rand-differanse',
      tex: String.raw`\frac{\va{U_1}-\vd{U_{-1}}}{2\vb{h}}=\vc{u'_a}\quad\Rightarrow\quad \vd{U_{-1}}=\va{U_1}-2\vb{h}\vc{u'_a}`,
      vars: [
        { sym: String.raw`\vd{U_{-1}}`, desc: String.raw`verdi i det fiktive punktet $x_{-1}=a-h$`, unit: '—' },
        { sym: String.raw`\vc{u'_a}`, desc: String.raw`gitt derivert i $x=a$`, unit: '—' },
      ],
      cite: '[Forelesning21.pdf, lysbilde 22–23]',
      check: { status: 'verified', note: 'Forelesning21 lysbilde 22 (sentraldifferansen) og 23 (løst for U₋₁), identisk.' },
    },
    {
      id: 'modrand', label: 'Modifisert randlikning',
      tex: String.raw`\frac{2\va{U_1}-2\va{U_0}-2\vb{h}\vc{u'_a}}{\vb{h}^2}+p(x_0)\,\vc{u'_a}+q(x_0)\,\va{U_0}=r(x_0)`,
      vars: [],
      cite: '[IMAX3012.pdf, s. 134; Forelesning21.pdf, lysbilde 23]',
      check: { status: 'verified', note: 'Forelesning21 lysbilde 23, identisk.' },
    },
    {
      id: 'rad', label: 'Ganget med h², for p ≡ 2, q ≡ −3, r(0) = 0',
      tex: String.raw`(-2-3\vb{h}^2)\,\va{U_0}+2\,\va{U_1}=(2\vb{h}-2\vb{h}^2)\,\vc{u'_a}`,
      vars: [],
      cite: '[IMAX3012.pdf, s. 135; Forelesning21.pdf, lysbilde 24]',
      check: { status: 'verified', note: 'Forelesning21 lysbilde 24, identisk.' },
    },
  ],
}

// ---- helpers ---------------------------------------------------------------------------
function frame({ xr, yr, w, h, pad = 30 }) {
  const sx = (w - 2 * pad) / (xr[1] - xr[0]), sy = (h - 2 * pad) / (yr[1] - yr[0])
  return { X: (x) => pad + (x - xr[0]) * sx, Y: (y) => h - pad - (y - yr[0]) * sy, sx, sy, xr, yr, w, h, pad }
}
const line = (t, extra = {}) => ({ fill: 'none', stroke: tone(t), strokeWidth: 2, ...extra })
const tint = (t, p = 14) => `color-mix(in srgb, ${tone(t)} ${p}%, transparent)`

// ---- Visual 1: grid with fictitious point ------------------------------------------------------------
function FictGrid() {
  const X = (i) => 70 + (i + 1) * 110, y = 70
  return (
    <Svg w={560} h={140} label="Gitter med fiktivt punkt x−1 utenfor randen x0 = a, og punktene x1, x2, x3 med avstand h. Den sentrale stensilen rundt x0 er markert">
      <rect x={X(-1) - 18} y={y - 22} width={X(1) - X(-1) + 36} height={44} rx={12} style={{ fill: tint('topic', 14), stroke: tone('topic'), strokeWidth: 1.5 }} />
      <line x1={X(-1)} y1={y} x2={X(0)} y2={y} style={line('ink', { strokeWidth: 1.5, strokeDasharray: '5 4' })} />
      <line x1={X(0)} y1={y} x2={X(3) + 30} y2={y} style={line('ink', { strokeWidth: 1.5 })} />
      <line x1={X(0)} y1={y - 40} x2={X(0)} y2={y + 40} style={line('ink', { strokeWidth: 3 })} />
      <circle cx={X(-1)} cy={y} r={7} style={{ fill: 'var(--bg)', stroke: tone('var-d'), strokeWidth: 2, strokeDasharray: '3 2' }} />
      {[0, 1, 2, 3].map((i) => <circle key={i} cx={X(i)} cy={y} r={7} style={{ fill: 'var(--bg)', stroke: tone('var-a'), strokeWidth: 2 }} />)}
      <Label x={X(-1)} y={y + 38} t="var-d" size={13}>x₋₁ = a − h</Label>
      <Label x={X(-1)} y={y - 30} t="var-d" size={12}>fiktivt punkt</Label>
      <Label x={X(0) + 6} y={y - 30} t="ink" anchor="start" size={12}>randen</Label>
      <Label x={X(0) + 6} y={y + 38} t="ink" anchor="start" size={13}>x₀ = a</Label>
      {[1, 2, 3].map((i) => <Label key={i} x={X(i)} y={y + 38} t="ink" size={13}>{`x${'₁₂₃'[i - 1]}`}</Label>)}
      <Label x={(X(1) + X(2)) / 2} y={y - 8} t="var-b" size={13}>h</Label>
    </Svg>
  )
}

function Elim() {
  const box = { border: `1.5px solid ${tone('ink')}`, borderRadius: 8, padding: '8px 12px', background: 'var(--bg)', overflowX: 'auto', maxWidth: '100%' }
  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
        <div style={box}><div style={{ fontSize: '0.85em' }}>PDE i <M>x_0</M></div><M>{String.raw`\frac{U_1-2U_0+\vd{U_{-1}}}{h^2}+p(x_0)\frac{U_1-\vd{U_{-1}}}{2h}+q(x_0)U_0=r(x_0)`}</M></div>
        <strong style={{ fontSize: '1.4em' }}>+</strong>
        <div style={box}><div style={{ fontSize: '0.85em' }}>rand</div><M>{String.raw`\vd{U_{-1}}=U_1-2h\vc{u'_a}`}</M></div>
      </div>
      <div style={{ fontSize: '0.9em' }}>↓ sett inn, <M>{String.raw`\cancel{\vd{U_{-1}}}`}</M> strykes</div>
      <div style={{ ...box, borderWidth: 2.5 }}><div style={{ fontSize: '0.85em' }}>modifisert randlikning</div><M>{String.raw`\frac{2U_1-2U_0-2h\vc{u'_a}}{h^2}+p(x_0)\vc{u'_a}+q(x_0)U_0=r(x_0)`}</M></div>
    </div>
  )
}

const DIR = String.raw`\left[\begin{array}{ccccc}\mathbf{1}&\mathbf{0}&\mathbf{0}&\mathbf{0}&\mathbf{0}\\0.75&-2.1875&1.25&0&0\\0&0.75&-2.1875&1.25&0\\0&0&0.75&-2.1875&1.25\\0&0&0&0&1\end{array}\right]`
const NEU = String.raw`\left[\begin{array}{ccccc}\mathbf{-2.1875}&\mathbf{2}&\mathbf{0}&\mathbf{0}&\mathbf{0}\\0.75&-2.1875&1.25&0&0\\0&0.75&-2.1875&1.25&0\\0&0&0.75&-2.1875&1.25\\0&0&0&0&1\end{array}\right]`

// ---- Interactive: forward difference vs fictitious point -------------------------------------------------
function solveTri(a, d, c, b) {
  const n = d.length, dd = [...d], bb = [...b]
  for (let i = 1; i < n; i++) { const m = a[i] / dd[i - 1]; dd[i] -= m * c[i - 1]; bb[i] -= m * bb[i - 1] }
  const x = Array(n); x[n - 1] = bb[n - 1] / dd[n - 1]
  for (let i = n - 2; i >= 0; i--) x[i] = (bb[i] - c[i] * x[i + 1]) / dd[i]
  return x
}
function Toggle() {
  const [mode, setMode] = useState('fikt')
  const N = 4, h = 1 / N
  // unknowns U0..U3, U4 = 1
  const a = [0, 1, 1, 1], d = [mode === 'fikt' ? -2 : -1, -2, -2, -2], c = [mode === 'fikt' ? 2 : 1, 1, 1, 1]
  const b = [mode === 'fikt' ? 2 * h * h : 0, 2 * h * h, 2 * h * h, 2 * h * h - 1]
  const U = [...solveTri(a, d, c, b), 1]
  const F = frame({ xr: [0, 1], yr: [-0.05, 1.05], w: 380, h: 260, pad: 30 })
  const curve = Array.from({ length: 101 }, (_, i) => i / 100).map((x) => `${F.X(x)},${F.Y(x * x)}`).join(' ')
  const btn = (k, l) => (
    <button key={k} type="button" onClick={() => setMode(k)} aria-pressed={mode === k}
      style={{ padding: '4px 12px', marginRight: 6, borderRadius: 6, border: '1px solid var(--border)', background: mode === k ? tint('muted', 20) : 'transparent', color: 'inherit', cursor: 'pointer' }}>{l}</button>
  )
  return (
    <Diagram title="Fremoverdifferanse eller fiktivt punkt i randen"
      caption={String.raw`$u''=2$ på $[0,1]$, $u'(0)=0$, $u(1)=1$, eksakt løsning $u=x^2$, $N=4$. Fremoverdifferanse gir $U=(0.25,\,0.25,\,0.375,\,0.625,\,1)$. Fiktivt punkt gir $U=(0,\,0.0625,\,0.25,\,0.5625,\,1)$, som er eksakt. Oppgaven er fra forelesningen; verdiene er regnet ut i innholdet fordi materialet ikke har fasit.`}
      cite="[Forelesning21.pdf, lysbilde 30]">
      <div style={{ width: '100%' }}>
        <div style={{ marginBottom: 8 }}>{btn('frem', 'fremoverdifferanse U₁ − U₀ = 0')}{btn('fikt', 'fiktivt punkt')}</div>
        <Columns>
          <Svg w={380} h={260} label="U_i som punkter mot den eksakte løsningen u = x²">
            <line x1={F.X(0)} y1={F.Y(0)} x2={F.X(1)} y2={F.Y(0)} style={line('muted', { strokeWidth: 1 })} />
            <line x1={F.X(0)} y1={F.Y(-0.05)} x2={F.X(0)} y2={F.Y(1.05)} style={line('muted', { strokeWidth: 1 })} />
            {[0, 0.25, 0.5, 0.75, 1].map((x) => <Label key={x} x={F.X(x)} y={F.Y(0) + 16} t="muted" size={11}>{x}</Label>)}
            {[0.5, 1].map((y) => <Label key={y} x={F.X(0) - 6} y={F.Y(y) + 4} t="muted" anchor="end" size={11}>{y}</Label>)}
            <polyline points={curve} style={line('ink', { strokeWidth: 2 })} />
            <polyline points={U.map((u, i) => `${F.X(i * h)},${F.Y(u)}`).join(' ')} style={line('var-a', { strokeWidth: 1, strokeDasharray: '3 3' })} />
            {U.map((u, i) => <circle key={i} cx={F.X(i * h)} cy={F.Y(u)} r={5} style={{ fill: i === N ? tone('ink') : tone('var-a') }} />)}
            <Label x={F.X(0.08)} y={F.Y(0.9)} t="ink" anchor="start" size={12}>eksakt u = x²</Label>
            <Label x={F.X(0.08)} y={F.Y(0.8)} t="var-a" anchor="start" size={12}>● U_i</Label>
          </Svg>
          <div style={{ alignSelf: 'center' }}>
            <p><M>{mode === 'fikt' ? String.raw`-2U_0+2U_1=0.125` : String.raw`U_1-U_0=0`}</M> <span style={{ fontSize: '0.9em' }}>(første rad)</span></p>
            <p><M>{String.raw`\va{U}=(${U.map((u) => +u.toFixed(4)).join(',\\,')})`}</M></p>
            <p>feil i <M>x=0</M>: <strong>{Math.abs(U[0]).toFixed(4)}</strong></p>
            <p style={{ fontSize: '0.9em' }}>{mode === 'fikt' ? 'sentraldifferanse overalt: eksakt for u = x²' : 'førsteordens på randen: feil ∼ h'}</p>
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
      <Section kind="intuition" title="Lat som løsningen fortsetter forbi randen">
        <MentalModel>
          <p><T text={String.raw`Med Neumann i venstre ende er $\va{U_0}$ ukjent, og du trenger en likning til i $x_0$.`} /> <C c="[Forelesning21.pdf, lysbilde 21]" /> <T text={String.raw`En fremoverdifferanse gir den likningen, men den har bare feil $\sim \vb{h}$. En tre-punkts formel med $x_0,x_1,x_2$ ville vært bedre, men ødelegger den tridiagonale strukturen.`} /> <C c="[IMAX3012.pdf, s. 134]" /></p>
          <p><T text={String.raw`Trikset er å late som om løsningen fortsetter forbi randen til et fiktivt punkt $x_{-1}=a-h$. Da kan du bruke sentraldifferanser både for PDE-en og for randbetingelsen i $x_0$.`} /> <C c="[Forelesning21.pdf, lysbilde 22]" /> <T text={String.raw`Du løser randbetingelsen for $\vd{U_{-1}}$ og setter inn i PDE-likningen i $x_0$. Da forsvinner det fiktive punktet, bare første rad endres, og nøyaktigheten $\sim h^2$ holder helt ut til randen.`} /> <C c="[Forelesning21.pdf, lysbilde 23; IMAX3012.pdf, s. 134–135]" /></p>
          <p><T text="Robin-betingelser behandles på samme måte. Huskeregelen: Dirichlet gir en triviell rad, mens Neumann og Robin gir en ikke-triviell første rad, men samme struktur." /> <C c="[Forelesning21.pdf, lysbilde 26]" /></p>
        </MentalModel>
      </Section>

      <Section kind="definition" title="Begreper">
        <Diagram title="Gitter med fiktivt punkt" cite="[Forelesning21.pdf, lysbilde 22]"
          caption={String.raw`Punktene $x_{-1}$ (stiplet, fiktivt), $x_0=a$ (randen), $x_1$, $x_2$, $x_3$, avstand $h$. Den sentrale stensilen rundt $x_0$ er markert.`}>
          <FictGrid />
        </Diagram>
        <Columns>
          <Def term="RVP med Neumann i venstre ende" cite="[IMAX3012.pdf, s. 134; Forelesning21.pdf, lysbilde 21]">
            {String.raw`$u''+p(x)u'+q(x)u=r(x)$ på $[a,b]$, med $u'(a)=\vc{u'_a}$ og $u(b)=u_b$.`}
          </Def>
          <Def term="Første forsøk med fremoverdifferanse" cite="[IMAX3012.pdf, s. 134]">
            {String.raw`$\frac{U_1-U_0}{h}=\vc{u'_a}$, som er første orden.`}
          </Def>
        </Columns>
        <Columns>
          <Def term="Fiktivt punkt" cite="[Forelesning21.pdf, lysbilde 22, 26]">
            {String.raw`$x_{-1}=a-h$ med en tilhørende ukjent $\vd{U_{-1}}$. Det er bare et regneverktøy og dukker aldri opp i det ferdige systemet.`}
          </Def>
          <Def term={String.raw`To likninger i $x_0$`} cite="[IMAX3012.pdf, s. 134; Forelesning21.pdf, lysbilde 23]">
            {String.raw`PDE-diskretiseringen $\frac{U_1-2U_0+\vd{U_{-1}}}{h^2}+p(x_0)\frac{U_1-\vd{U_{-1}}}{2h}+q(x_0)U_0=r(x_0)$ og randbetingelsen $\frac{U_1-\vd{U_{-1}}}{2h}=\vc{u'_a}$.`}
          </Def>
        </Columns>
        <Diagram title="Eliminasjon" cite="[Forelesning21.pdf, lysbilde 23]"
          caption={String.raw`(PDE i $x_0$) + (rand: $U_{-1}=U_1-2hu'_a$) gir den modifiserte randlikningen, der $U_{-1}$ er strøket over.`}>
          <Elim />
        </Diagram>
        <Columns>
          <Def term="Modifisert randlikning" cite="[IMAX3012.pdf, s. 134; Forelesning21.pdf, lysbilde 23]">
            {String.raw`Når du eliminerer $\vd{U_{-1}}=U_1-2h\vc{u'_a}$, får du $\frac{2U_1-2U_0-2h\vc{u'_a}}{h^2}+p(x_0)\vc{u'_a}+q(x_0)U_0=r(x_0)$.`}
          </Def>
          <div>
            <Def term="Nøyaktighet" cite="[IMAX3012.pdf, s. 135; Forelesning21.pdf, lysbilde 23]">
              {String.raw`Siden sentraldifferanser er brukt overalt, er approksimasjonen like god som med Dirichlet, altså $\sim \vb{h}^2$.`}
            </Def>
            <Def term={String.raw`Robin, $u'(a)+cu(a)=v_a$`} cite="[Forelesning21.pdf, lysbilde 26]">
              {String.raw`Samme metode. Diskretiser med $\frac{U_1-U_{-1}}{2h}$, løs for $U_{-1}$ og sett inn. Igjen endres bare første rad.`}
            </Def>
          </div>
        </Columns>
        <Diagram title="Matrise før og etter" cite="[Forelesning21.pdf, lysbilde 11, 25]"
          caption={String.raw`Dirichlet: første rad er $[1,0,0,0,0]$. Neumann: første rad er $[-2.1875,\ 2,\ 0,0,0]$ (uthevet). Resten er identisk.`}>
          <div style={{ width: '100%' }}>
            <Columns>
              <div style={{ textAlign: 'center', overflowX: 'auto' }}><strong>Dirichlet</strong><D>{DIR}</D></div>
              <div style={{ textAlign: 'center', overflowX: 'auto' }}><strong>Neumann (fiktivt punkt)</strong><D>{NEU}</D></div>
            </Columns>
          </div>
        </Diagram>
      </Section>

      <Section kind="equation" title="Formler">
        <Gap>dette avsnittet er rent matematisk og har ingen enheter.</Gap>
        <Eq id="sentral" />
        <Eq id="modrand" />
        <Eq id="rad" />
        <Toggle />
      </Section>

      <Section kind="example" title="Eksempler">
        <Example
          title={String.raw`$u''+2u'-3u=9x$, $u'(0)=-4$, $u(1)=e^{-3}+2e-5=0.48635073$, $N=4$ (notatenes Eks. 3.8 = lysbildenes Eks. 3.9)`}
          cite="[Forelesning21.pdf, lysbilde 24–25; IMAX3012.pdf, s. 135]"
          steps={[
            { title: 'Randlikningen', body: String.raw`Ganget med $h^2$: $2U_1-2U_0-2h\vc{u'_a}+2h^2\vc{u'_a}-3h^2U_0=0$, som gir $(-2-3h^2)U_0+2U_1=(2h-2h^2)\vc{u'_a}$.` },
            { title: 'Første rad', body: String.raw`Med $\vb{h}=0.25$ blir første rad $[-2.1875,\ 2,\ 0,0,0]$ og høyresiden $(0.5-0.125)(-4)=-1.5$.` },
            { title: 'Resten', body: String.raw`De indre radene er uendret: $0.75\,U_{i-1}-2.1875\,U_i+1.25\,U_{i+1}=9h^2x_i$, som gir $0.140625$, $0.28125$ og $0.421875$. Siste rad er $U_4=0.48635073$.` },
            { title: 'Løsning', body: String.raw`$\va{U_0}=0.92103219$, $\va{U_1}=0.25737896$, $\va{U_2}=0.01029386$ og $\va{U_3}=0.08858688$. Systemet er løst på nytt med samme resultat.` },
            { title: 'Feil i randpunktet', body: String.raw`Sammenlignet med den eksakte løsningen $u(0)=1$ er feilen i randpunktet $U_0$ med $N=4$ omtrent $0.079$. Det er tydelig større enn feilen i de indre punktene. [Eksaktverdien er regnet ut fra $u=e^{-3x}+2e^x-3x-2$, Forelesning21.pdf, lysbilde 10.]` },
          ]}
        />
        <Trap title="Feil i kilden" cite="[IMAX3012.pdf, s. 135]">
          {String.raw`Notatenes Eks. 3.8 oppgir $u_b=-2e^{-3}+e-5$ og eksakt løsning $u=e^{-3x}-2e^x-3x-2$. Begge har feil fortegn og koeffisienter. $-2e^{-3}+e-5\approx-2.38$, ikke $0.486$, og $u'(0)$ blir $-3-2-3=-8\neq-4$. Riktig er $u_b=e^{-3}+2e-5$ og $u=e^{-3x}+2e^x-3x-2$, som i Eks. 3.7 og på lysbilde 24. Talløsningen i notatene stemmer.`}
        </Trap>
        <FadedExample
          title={String.raw`$u''=2$ på $[0,1]$, $u'(0)=0$, $u(1)=1$, eksakt $u=x^2$, $N=4$`}
          cite="[Forelesning21.pdf, lysbilde 30. Oppgaven er uten fasit; svarene er regnet ut og kontrollert mot u = x².]"
          steps={[
            { body: String.raw`Hva er $v,d,w$ og $b_i$ i de indre punktene? Svar: $p=q=0$ og $r=2$, så $v=w=1$, $d=-2$ og $b_i=2h^2=0.125$.`, hidden: true },
            { body: String.raw`Sett opp den modifiserte randlikningen med $u'_a=0$. Svar: $\frac{2U_1-2U_0}{h^2}=2$, altså $-2U_0+2U_1=0.125$.`, hidden: true },
            { body: String.raw`Løs med $U_4=1$. Svar: $U=(0,\,0.0625,\,0.25,\,0.5625)$, som er eksakt.`, hidden: true },
            { body: String.raw`Hva gir fremoverdifferansen $U_1-U_0=0$? Svar: $U=(0.25,\,0.25,\,0.375,\,0.625)$. Feilen i $x=0$ er 0.25, i tråd med at feilen er $\sim h$.`, hidden: true },
          ]}
        />
      </Section>

      <Section kind="trap" title="Eksamensfeller">
        <Trap title={String.raw`Fortegn i $U_{-1}$`} cite="[Forelesning21.pdf, lysbilde 23]">
          {String.raw`Fra $\frac{U_1-U_{-1}}{2h}=u'_a$ følger $U_{-1}=U_1-2hu'_a$, ikke $+2hu'_a$.`}
        </Trap>
        <Trap title={String.raw`Glemt $p$-leddet`} cite="[Forelesning21.pdf, lysbilde 24]">
          {String.raw`$p(x_0)\frac{U_1-U_{-1}}{2h}$ blir $p(x_0)u'_a$ og havner på høyresiden etter at du har multiplisert med $h^2$, som $2h^2u'_a$-leddet i eksempelet.`}
        </Trap>
        <Trap title="Fremoverdifferanse på randen" cite="[IMAX3012.pdf, s. 134]">
          {String.raw`Den er lov, men gir feil $\sim h$ og ødelegger nøyaktigheten. Bruk fiktivt punkt.`}
        </Trap>
        <Trap title="Neumann mot Dirichlet i første rad" cite="[Forelesning21.pdf, lysbilde 21, 26]">
          {String.raw`Med Neumann er $U_0$ en ukjent og første rad er ikke-triviell. Behandler du den som Dirichlet, mangler det én likning.`}
        </Trap>
      </Section>
    </>
  )
}
