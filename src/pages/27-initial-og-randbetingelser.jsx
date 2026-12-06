import { useState } from 'react'
import {
  Section, MentalModel, Def, Eq, Example, FadedExample, Trap, Gap, Columns, Cite,
  Diagram, Svg, Arrow, Label, Mermaid, M, T, tone,
} from '../components'

// Variable colors (one role each, the whole page):
//   a = u (den ukjente)   b = n̂ (utadrettet normal)   c = g (foreskrevet funksjon)   d = a (Robin-koeffisient)
//   e = T_V (venstre ende)   f = T_H (høyre ende)

export const meta = {
  title: 'Initial- og randbetingelser – Cauchy, Dirichlet, Neumann, Robin',
  topic: 'pde',
  examWeight: {
    level: 'medium',
    note: 'Små utfyllingspoeng i alle fire sett: H2025 10 (Robin, Neumann ved h=0), V2026-feb 10 (Cauchy, Robin), V2026-mai 10 (Neumann), Prøve 14 (Robin, v·n=0). Prøve 13 ber i tillegg om å formulere u(x,0) og u_t(x,0). Lett å score, lett å bomme på navnet.',
  },
  // PageLayout renders examTasks as plain text, so math is written in Unicode here.
  examTasks: [
    'H2025 task 10: Robin for k ∂ϑ/∂n̂ + h(ϑ − ϑ_a) = 0, og Neumann ved h = 0. [Høst2025_IMAA3012_LF.pdf, s. 7]',
    'V2026-feb task 10: initialbetingelsen c(x,y,z,0) = c_i (Cauchy) og Robin-randen. Fasiten mangler (se GAP). [26KontFebruar_IMAx3012_LF.pdf, s. 10]',
    'V2026-mai task 10: ∂u/∂n̂ = −f for Poisson er en Neumannbetingelse. [26Kont_IMAx3012_LF.pdf, s. 7]',
    'Prøve 2025 task 13: u(x,0) = sin x, u_t(x,0) = 0. [25Prove_IMAx3012_LF.pdf, s. 27–28]',
    'Prøve 2025 task 14: v·n̂ = 0, «proporsjonal», Robin. [25Prove_IMAx3012_LF.pdf, s. 32]',
  ],
  buildsOn: ['26-pde-typer-og-klassifisering', '02-partiellderiverte-og-nivakurver'],
  usedIn: ['28-varmeligningen-bevaringslov', '29-differanseformler-dirichlet', '30-neumann-fiktivt-punkt', '33-evm-1d-eksempler'],
  sources: [
    '[IMAX3012.pdf, s. 124–125]',
    '[Forelsening19.pdf, lysbilde 21–25]',
    '[Forelesning20.pdf, lysbilde 15]',
    '[Høst2025_IMAA3012_LF.pdf, s. 7]',
    '[26KontFebruar_IMAx3012_LF.pdf, s. 10]',
    '[26Kont_IMAx3012_LF.pdf, s. 7]',
    '[25Prove_IMAx3012_LF.pdf, s. 27–28, 30, 32]',
    '[Forelesning27.pdf, Løsning 9, Løsning 15]',
  ],
  questions: [
    { id: 'p1', kind: 'pretest',
      q: String.raw`Hva kalles en betingelse som gir $u(x,0)$ og/eller $u_t(x,0)$?`,
      a: 'En Cauchy-betingelse, også kalt initialbetingelse. [IMAX3012.pdf, s. 124, Def. 3.3; Forelsening19.pdf, lysbilde 21]' },
    { id: 'p2', kind: 'pretest',
      q: String.raw`Hvilken randbetingelse er $\dfrac{\partial u}{\partial\hat{\mathbf{n}}}=0$, og hva betyr den for varmeligningen?`,
      a: 'Neumann. Randen er helt isolert, så ingen varme strømmer gjennom den. [Forelsening19.pdf, lysbilde 24]' },
    { id: 'p3', kind: 'pretest',
      q: String.raw`Hvilken type er $k\,\dfrac{\partial\vartheta}{\partial\hat{\mathbf{n}}}+h(\vartheta-\vartheta_a)=0$?`,
      a: 'Robin. [Høst2025_IMAA3012_LF.pdf, s. 7]' },
    { id: 't1',
      q: String.raw`Hva betyr Neumann $\partial c/\partial\hat{\mathbf{n}}=0$ fysisk?`,
      a: 'Ingen fluks gjennom randen. [Forelesning27.pdf, Løsning 9]' },
    { id: 't2',
      q: String.raw`En stav på $0\le x\le L$ har begge ender holdt på $0^\circ$. Hvilken type randbetingelse er det?`,
      a: String.raw`Dirichlet: $u(0,t)=u(L,t)=0$. [Forelsening19.pdf, lysbilde 24–25. Oppgaven står på lysbilde 25 uten løsning, og svaret følger direkte av definisjonen.]` },
    { id: 't3',
      q: String.raw`Venstre ende av staven er isolert. Hva blir betingelsen, når $\hat{\mathbf{n}}=-\mathbf{i}$ der?`,
      a: String.raw`$\partial u/\partial\hat{\mathbf{n}}=-u_x(0,t)=0$, altså $u_x(0,t)=0$ (Neumann). [Def. 3.4: IMAX3012.pdf, s. 125; oppgaven: Forelsening19.pdf, lysbilde 25. Utledet fra definisjonen, ingen fasit.]` },
    { id: 't4',
      q: 'Hva skiller en Robin-betingelse fra en Neumann-betingelse?',
      a: String.raw`Robin foreskriver $\partial u/\partial\hat{\mathbf{n}}+au$, altså en kombinasjon av verdien og den normalderiverte. Neumann foreskriver bare $\partial u/\partial\hat{\mathbf{n}}$. [IMAX3012.pdf, s. 125; Forelesning27.pdf, Løsning 9]` },
  ],
  equations: [
    {
      id: 'normal', label: 'Normalderivert',
      tex: String.raw`\frac{\partial \va{u}}{\partial\vb{\hat{\mathbf{n}}}}=\vb{\hat{\mathbf{n}}}\cdot\nabla \va{u}`,
      vars: [
        { sym: String.raw`\vb{\hat{\mathbf{n}}}`, desc: String.raw`enhetsnormal ut av $D$`, unit: '—' },
      ],
      cite: '[IMAX3012.pdf, s. 125]',
      check: { status: 'verified', note: 'IMAX3012 Def. 3.4 og Forelsening19 lysbilde 23, identisk.' },
    },
    {
      id: 'tre', label: "De tre randbetingelsene på ∂D",
      tex: String.raw`\text{Dirichlet: }\va{u}=\vc{g},\qquad \text{Neumann: }\frac{\partial \va{u}}{\partial\vb{\hat{\mathbf{n}}}}=\vc{g},\qquad \text{Robin: }\frac{\partial \va{u}}{\partial\vb{\hat{\mathbf{n}}}}+\vd{a}\,\va{u}=\vc{g}`,
      vars: [
        { sym: String.raw`\vc{g}`, desc: 'foreskrevet funksjon på randen', unit: '—' },
        { sym: String.raw`\vd{a}`, desc: 'koeffisient i Robin', unit: '—' },
      ],
      note: String.raw`Notatene sier bare at verdiene er «foreskrevet» og gir ikke $g$ noe symbol. $g$ er en notasjon brukt her.`,
      cite: '[IMAX3012.pdf, s. 125]',
      check: { status: 'verified', note: String.raw`Forelsening19 lysbilde 24: «u foreskrevet», «$\partial u/\partial\hat{\mathbf{n}}$ foreskrevet», «$\partial u/\partial\hat{\mathbf{n}}+au$ foreskrevet». Samme innhold; $g$ er innholdets notasjon.` },
    },
    {
      id: 'robinc', label: 'Robin for konveksjon–diffusjon (Prøve 14)',
      tex: String.raw`\delta\frac{\partial c}{\partial\vb{\hat{\mathbf{n}}}}+\kappa(c-c_a)=0\quad\text{på }\Gamma`,
      vars: [
        { sym: 'c', desc: 'konsentrasjon', unit: String.raw`\text{mol/m}^3` },
        { sym: String.raw`\delta`, desc: 'diffusjonskoeffisient', unit: String.raw`\text{m}^2\text{/s}` },
        { sym: String.raw`\kappa`, desc: 'overgangskoeffisient (enhet slik LF oppgir)', unit: String.raw`\text{mol/(m}^2\cdot\text{s)}` },
        { sym: 'c_a', desc: String.raw`konsentrasjon utenfor $\Omega$`, unit: String.raw`\text{mol/m}^3` },
      ],
      note: String.raw`Forutsetning: $\mathbf{v}\cdot\hat{\mathbf{n}}=0$, altså transport bare inne i $\Omega$.`,
      cite: '[25Prove_IMAx3012_LF.pdf, s. 32]',
      check: { status: 'verified', note: '25Prove LF (pdf-side 31 og 33): δ ∂c/∂n̂ + κ(c − c_a) = 0 på Γ, identisk.' },
    },
    {
      id: 'robinv', label: 'Robin for varme (H2025 10)',
      tex: String.raw`k\frac{\partial\vartheta}{\partial\vb{\hat{\mathbf{n}}}}+h(\vartheta-\vartheta_a)=0\ \text{på }\Gamma`,
      vars: [
        { sym: 'h', desc: 'varmeoverføringskoeffisient', unit: String.raw`\text{W m}^{-2}\text{ K}^{-1}` },
        { sym: 'k', desc: 'termisk konduktivitet', unit: String.raw`\text{J m}^{-1}\text{ s}^{-1}\text{ K}^{-1}` },
      ],
      note: String.raw`Alle ledd har enhet W m⁻². Med $h=0$ blir dette en Neumann-betingelse.`,
      cite: '[Høst2025_IMAA3012_LF.pdf, s. 7]',
      check: { status: 'verified', note: 'Høst2025 LF «Side 7 av 14»: likning, enheter og h = 0 → Neumann, identisk.' },
    },
  ],
}

// ---- helpers ---------------------------------------------------------------------------
function frame({ xr, yr, w, h, pad = 30 }) {
  const sx = (w - 2 * pad) / (xr[1] - xr[0]), sy = (h - 2 * pad) / (yr[1] - yr[0])
  return { X: (x) => pad + (x - xr[0]) * sx, Y: (y) => h - pad - (y - yr[0]) * sy, sx, sy, xr, yr, w, h, pad }
}
const line = (t, extra = {}) => ({ fill: 'none', stroke: tone(t), strokeWidth: 2, ...extra })
const samp = (f, a, b, n = 120) => Array.from({ length: n + 1 }, (_, i) => f(a + ((b - a) * i) / n))
const tint = (t, p = 14) => `color-mix(in srgb, ${tone(t)} ${p}%, transparent)`

// ---- Visual 1: region with outward normal ------------------------------------------------------
function OutwardNormal() {
  // blob boundary r(θ) = 1 + 0.18 cos 3θ; normal at θ0
  const R = (th) => 1 + 0.18 * Math.cos(3 * th)
  const cx = 115, cy = 125, s = 78
  const pt = (th) => [cx + s * R(th) * Math.cos(th), cy - s * R(th) * Math.sin(th)]
  const pts = samp(pt, 0, 2 * Math.PI, 120).map((p) => p.join(',')).join(' ')
  const th0 = 0.35
  const [px, py] = pt(th0)
  const e = 1e-4, [ax, ay] = pt(th0 - e), [bx, by] = pt(th0 + e)
  const tx = bx - ax, ty = by - ay, L = Math.hypot(tx, ty)
  let nx = ty / L, ny = -tx / L
  if (nx * (px - cx) + ny * (py - cy) < 0) { nx = -nx; ny = -ny } // make it point out of D
  return (
    <Svg w={320} h={240} label="Området D med randen ∂D og enhetsnormalen n̂ som peker ut">
      <polygon points={pts} style={{ ...line('ink', { strokeWidth: 2.5 }), fill: tint('muted', 12) }} />
      <Label x={cx - 10} y={cy + 6} t="ink" size={16}>D</Label>
      <Label x={pt(2.3)[0] - 14} y={pt(2.3)[1] - 6} t="ink" anchor="end" size={13}>∂D</Label>
      <Arrow x1={px} y1={py} x2={px + 70 * nx} y2={py + 70 * ny} t="var-b" />
      <circle cx={px} cy={py} r={4} style={{ fill: tone('ink') }} />
      <Label x={px + 76 * nx + 4} y={py + 76 * ny} t="var-b" anchor="start">n̂ (ut)</Label>
      <Label x={px + 10} y={py + 60} t="var-a" anchor="start" size={12}>∂u/∂n̂ = stigning</Label>
      <Label x={px + 10} y={py + 76} t="var-a" anchor="start" size={12}>langs pilen</Label>
    </Svg>
  )
}

// ---- Visual 2: three boundary types on a rod ------------------------------------------------------
function RodEnds() {
  const row = (y, kind) => {
    const x0 = 110, x1 = 300
    return (
      <g key={kind}>
        <rect x={x0} y={y - 9} width={x1 - x0} height={18} rx={3} style={{ ...line('ink', { strokeWidth: 1.5 }), fill: tint('muted', 14) }} />
        <Label x={x1 + 10} y={y + 5} t="ink" anchor="start" size={12}>x = L</Label>
        {kind === 'Dirichlet' && <g>
          <rect x={x0 - 26} y={y - 30} width={10} height={44} rx={5} style={{ ...line('ink', { strokeWidth: 1.5 }), fill: 'var(--bg)' }} />
          <circle cx={x0 - 21} cy={y + 18} r={7} style={{ fill: tone('trap') }} />
          <line x1={x0 - 16} y1={y} x2={x0} y2={y} style={line('ink', { strokeWidth: 1.5 })} />
          <Label x={x0 - 36} y={y + 5} t="ink" anchor="end" size={12}>fast T</Label>
        </g>}
        {kind === 'Neumann' && <g>
          {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={x0 - 4} y1={y - 16 + i * 8} x2={x0 - 14} y2={y - 8 + i * 8} style={line('ink', { strokeWidth: 1.5 })} />)}
          <line x1={x0 - 3} y1={y - 18} x2={x0 - 3} y2={y + 18} style={line('ink', { strokeWidth: 4 })} />
          <Label x={x0 - 22} y={y + 5} t="ink" anchor="end" size={12}>isolert</Label>
        </g>}
        {kind === 'Robin' && <g>
          {[-8, 0, 8].map((d) => <path key={d} d={`M${x0 - 4},${y + d} c -6,-4 -10,4 -16,0 s -10,-4 -16,0`} style={line('ink', { strokeWidth: 1.5 })} />)}
          <Label x={x0 - 42} y={y + 5} t="ink" anchor="end" size={12}>T∞</Label>
        </g>}
        <Label x={x0 + (x1 - x0) / 2} y={y - 16} t="ink" size={13}>{kind}</Label>
      </g>
    )
  }
  return (
    <Svg w={360} h={240} label="Staven 0 ≤ x ≤ L med tre varianter av venstre ende: termometer med fast T (Dirichlet), isolasjon (Neumann 0), varmetap til T∞ (Robin)">
      {row(50, 'Dirichlet')}
      {row(125, 'Neumann')}
      {row(200, 'Robin')}
    </Svg>
  )
}

// ---- Visual 3: Cauchy data ------------------------------------------------------------------------
function CauchyData() {
  const A = frame({ xr: [-1, 7.3], yr: [-2.2, 0.8], w: 260, h: 190, pad: 16 })
  const B = frame({ xr: [-0.3, 7.3], yr: [-1.3, 1.3], w: 260, h: 190, pad: 18 })
  return (
    <div style={{ width: '100%' }}>
      <Columns>
        <div style={{ textAlign: 'center' }}>
          <Svg w={260} h={190} label="Halvplanet y < 0 med y som tidsakse og data på linjen y = 0">
            <rect x={A.X(-1)} y={A.Y(0)} width={A.X(7.3) - A.X(-1)} height={A.Y(-2.2) - A.Y(0)} style={{ fill: tint('muted', 14), stroke: 'none' }} />
            <Arrow x1={A.X(-1)} y1={A.Y(0)} x2={A.X(7.3)} y2={A.Y(0)} t="var-c" head={7} />
            <Arrow x1={A.X(0)} y1={A.Y(-2.2)} x2={A.X(0)} y2={A.Y(0.8)} t="muted" head={7} />
            <Label x={A.X(7.1)} y={A.Y(0) - 8} t="ink" size={12}>x</Label>
            <Label x={A.X(0) + 8} y={A.Y(0.6)} t="ink" anchor="start" size={12}>y («tid»)</Label>
            <Label x={A.X(3.6)} y={A.Y(-1.2)} t="ink" size={14}>y &lt; 0</Label>
            <Label x={A.X(3.6)} y={A.Y(0) - 8} t="var-c" size={12}>data på y = 0</Label>
          </Svg>
          <div>halvplanet <M>y&lt;0</M></div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <Svg w={260} h={190} label="Ved y = 0: u = 0 og helningen u_y = sin x">
            <Arrow x1={B.X(-0.3)} y1={B.Y(0)} x2={B.X(7.3)} y2={B.Y(0)} t="muted" head={6} />
            <line x1={B.X(0)} y1={B.Y(0)} x2={B.X(2 * Math.PI)} y2={B.Y(0)} style={line('var-a', { strokeWidth: 4 })} />
            <polyline points={samp((x) => [B.X(x), B.Y(Math.sin(x))], 0, 2 * Math.PI).map((p) => p.join(',')).join(' ')} style={line('var-c', { strokeDasharray: '5 3' })} />
            <Label x={B.X(4.7)} y={B.Y(0) - 8} t="var-a" size={12}>u(x,0) = 0</Label>
            <Label x={B.X(1.6)} y={B.Y(1) - 6} t="var-c" size={12}>u_y(x,0) = sin x</Label>
            <Label x={B.X(7.1)} y={B.Y(0) + 16} t="ink" size={12}>x</Label>
          </Svg>
          <div>verdi og helning langs <M>y=0</M></div>
        </div>
      </Columns>
    </div>
  )
}

const ROBIN_CHART = `flowchart LR
  A["Robin: k ∂ϑ/∂n̂ + h(ϑ − ϑ_a) = 0"] -->|"h = 0 (perfekt isolert)"| B["Neumann: ∂ϑ/∂n̂ = 0"]`

// ---- Interactive: rod with Dirichlet ends ---------------------------------------------------------
const BC = {
  D: { name: 'Dirichlet', tex: (s, v) => String.raw`T(${s})=${v}` },
  N: { name: 'Neumann', tex: (s, v, n) => String.raw`\frac{\partial T}{\partial\hat{\mathbf{n}}}(${s})=${n}T_x(${s})\ \text{foreskrevet}` },
  R: { name: 'Robin', tex: (s, v, n) => String.raw`${n}T_x(${s})+\vd{a}\,T(${s})\ \text{foreskrevet}` },
}
function Rod() {
  const [TV, setTV] = useState(100)
  const [TH, setTH] = useState(300)
  const [L, setL] = useState(0.4)
  const [left, setLeft] = useState('D')
  const [right, setRight] = useState('D')
  const F = frame({ xr: [0, 1.05], yr: [0, 520], w: 600, h: 260, pad: 34 })
  const both = left === 'D' && right === 'D'
  const Tx = (x) => TV + ((TH - TV) * x) / L
  const nodes = [1, 3, 5, 7].map((k) => (k * L) / 8)
  const preset = () => { setTV(100); setTH(300); setL(0.4); setLeft('D'); setRight('D') }
  const pick = (val, set, side) => (
    <span style={{ marginRight: 16 }}>
      {side}:{' '}
      {Object.keys(BC).map((k) => (
        <button key={k} type="button" onClick={() => set(k)} aria-pressed={val === k}
          style={{ padding: '3px 10px', marginRight: 4, marginBottom: 4, borderRadius: 6, border: '1px solid var(--border)', background: val === k ? tint('muted', 20) : 'transparent', color: 'inherit', cursor: 'pointer' }}>
          {BC[k].name}
        </button>
      ))}
    </span>
  )
  const sl = (sym, t, v, set, min, max, step, fmt = (x) => x.toFixed(0)) => (
    <label><span className="plot-param"><M>{t ? `\\${t}{${sym}}` : sym}</M> = <strong>{fmt(v)}</strong></span>
      <input type="range" min={min} max={max} step={step} value={v} onChange={(e) => set(Number(e.target.value))} /></label>
  )
  return (
    <Diagram title="Stav med Dirichlet i begge ender"
      caption={String.raw`Ingen kilde og Dirichlet i begge ender gir den lineære stasjonære løsningen $T(x)=T_V+(T_H-T_V)\,x/L$. Slidere $T_V,T_H\in[0,500]$ og $L\in[0.1,1]$. Forhåndsvalget $T_V=100$, $T_H=300$, $L=0.4$ gir $T=100+500x$ med nodeverdiene $125,175,225,275$ i $x=0.05,0.15,0.25,0.35$. For Neumann og Robin vises bare formelen, ingen løsningskurve, fordi materialet ikke har noen for disse tilfellene.`}
      cite="[Forelesning27.pdf, Løsning 15c; Forelsening19.pdf, lysbilde 24–25]">
      <div style={{ width: '100%' }}>
        <div style={{ marginBottom: 6 }}>
          {pick(left, setLeft, 'x = 0')}
          {pick(right, setRight, 'x = L')}
          <button type="button" onClick={preset} style={{ padding: '3px 10px', borderRadius: 6, border: '1px solid var(--border)', background: 'transparent', color: 'inherit', cursor: 'pointer' }}>forhåndsvalg (Løsning 15c)</button>
        </div>
        <div className="plot-controls">
          {sl('T_V', 've', TV, setTV, 0, 500, 5)}
          {sl('T_H', 'vf', TH, setTH, 0, 500, 5)}
          {sl('L', null, L, setL, 0.1, 1, 0.01, (x) => x.toFixed(2))}
        </div>
        <Svg w={600} h={260} label="Temperaturprofilen T(x) langs staven">
          <Arrow x1={F.X(0)} y1={F.Y(0)} x2={F.X(1.05)} y2={F.Y(0)} t="muted" head={6} />
          <Arrow x1={F.X(0)} y1={F.Y(0)} x2={F.X(0)} y2={F.Y(520)} t="muted" head={6} />
          <Label x={F.X(1.04)} y={F.Y(0) + 18} t="ink" size={12}>x</Label>
          <Label x={F.X(0) + 8} y={F.Y(505)} t="ink" anchor="start" size={12}>T</Label>
          {[100, 200, 300, 400, 500].map((v) => <Label key={v} x={F.X(0) - 6} y={F.Y(v) + 4} t="muted" anchor="end" size={11}>{v}</Label>)}
          <rect x={F.X(0)} y={F.Y(0) + 4} width={F.X(L) - F.X(0)} height={10} style={{ fill: tint('muted', 30), stroke: 'none' }} />
          <Label x={F.X(L)} y={F.Y(0) + 28} t="ink" size={12}>{`L = ${L.toFixed(2)}`}</Label>
          {both && <>
            <line x1={F.X(0)} y1={F.Y(TV)} x2={F.X(L)} y2={F.Y(TH)} style={line('var-a', { strokeWidth: 3 })} />
            {nodes.map((x) => (
              <g key={x}>
                <circle cx={F.X(x)} cy={F.Y(Tx(x))} r={4.5} style={{ fill: tone('var-a') }} />
                <Label x={F.X(x)} y={F.Y(Tx(x)) - 10} t="var-a" size={11}>{Tx(x).toFixed(0)}</Label>
              </g>
            ))}
          </>}
          <circle cx={F.X(0)} cy={F.Y(TV)} r={6} style={{ fill: left === 'D' ? tone('var-e') : 'var(--bg)', stroke: tone('var-e'), strokeWidth: 2 }} />
          <circle cx={F.X(L)} cy={F.Y(TH)} r={6} style={{ fill: right === 'D' ? tone('var-f') : 'var(--bg)', stroke: tone('var-f'), strokeWidth: 2 }} />
          {!both && <Label x={F.X(0.55)} y={F.Y(470)} t="ink" size={13}>ingen løsningskurve i materialet for dette tilfellet</Label>}
        </Svg>
        <Columns>
          <p style={{ textAlign: 'center' }}><M>{left === 'D' ? String.raw`T(0)=\ve{${TV}}` : BC[left].tex('0', TV, '-')}</M></p>
          <p style={{ textAlign: 'center' }}><M>{right === 'D' ? String.raw`T(L)=\vf{${TH}}` : BC[right].tex('L', TH, '+')}</M></p>
        </Columns>
        {both && <p style={{ textAlign: 'center' }}><M>{String.raw`T(x)=\ve{${TV}}+(\vf{${TH}}-\ve{${TV}})\,\frac{x}{${L.toFixed(2)}}`}</M></p>}
      </div>
    </Diagram>
  )
}

const C = ({ c }) => <Cite>{c}</Cite>

export default function Page() {
  return (
    <>
      <Section kind="intuition" title="Betingelsene plukker ut én løsning">
        <MentalModel>
          <p><T text="En PDE har uendelig mange løsninger fordi den generelle løsningen inneholder vilkårlige funksjoner. Tilleggsbetingelser er det som plukker ut den ene løsningen du er ute etter." /> <C c="[IMAX3012.pdf, s. 124; Forelsening19.pdf, lysbilde 21]" /> <T text={String.raw`Det er to slags betingelser. Initialbetingelser låser tilstanden ved $t=0$, og randbetingelser låser oppførselen på $\partial D$ for alle $t$.`} /> <C c="[IMAX3012.pdf, s. 124–125]" /></p>
          <p><T text={String.raw`Randbetingelsene finnes i tre varianter som du skiller på hva som er foreskrevet: $\va{u}$ selv (Dirichlet), den normalderiverte $\partial \va{u}/\partial\vb{\hat{\mathbf{n}}}$ (Neumann), eller en kombinasjon $\partial \va{u}/\partial\vb{\hat{\mathbf{n}}}+\vd{a}\va{u}$ (Robin).`} /> <C c="[IMAX3012.pdf, s. 125; Forelsening19.pdf, lysbilde 24]" /> <T text="For varme betyr det: fast temperatur, gitt varmestrøm, og varmetap i takt med temperaturforskjellen." /> <C c="[Forelsening19.pdf, lysbilde 24]" /></p>
          <p><T text={String.raw`På eksamen dukker dette opp i slutten av hver bevaringslovutledning. Antar du at fluksen ut er proporsjonal med $(u-u_a)$, får du Robin. Setter du proporsjonalitetskonstanten til null, får du Neumann.`} /> <C c="[Høst2025_IMAA3012_LF.pdf, s. 7; 25Prove_IMAx3012_LF.pdf, s. 32]" /></p>
        </MentalModel>
      </Section>

      <Section kind="definition" title="Begreper">
        <Columns>
          <Diagram title="Cauchy-data" cite="[IMAX3012.pdf, s. 124; Forelsening19.pdf, lysbilde 22]"
            caption={String.raw`Halvplanet $y<0$ med «tidsaksen» $y$. Ved $y=0$ er $u=0$, og helningen $u_y$ er $\sin x$.`}>
            <CauchyData />
          </Diagram>
        </Columns>
        <Columns>
          <Def term="Initialbetingelse / Cauchy-betingelse (Def. 3.3)" cite="[IMAX3012.pdf, s. 124; Forelsening19.pdf, lysbilde 21]">
            {String.raw`Oppgir $u(x,0)$ og/eller $u_t(x,0)$. Å finne løsningen kalles Cauchy-problemet eller initialverdiproblemet.`}
          </Def>
          <Def term="Hvorfor entydighet" cite="[IMAX3012.pdf, s. 124]">
            Finnes det flere løsninger, kan ikke likningen forutsi hvordan systemet utvikler seg. Notatene sier at Cauchy-betingelsene er nødvendige og tilstrekkelige for en entydig løsning, men beviser det ikke.
          </Def>
        </Columns>
        <Columns>
          <Diagram title="Område med utadrettet normal" cite="[Forelsening19.pdf, lysbilde 24]"
            caption={String.raw`Området $D$ med randen $\partial D$ og $\hat{\mathbf{n}}$ som peker ut. $\partial u/\partial\hat{\mathbf{n}}$ er stigningen langs pilen.`}>
            <OutwardNormal />
          </Diagram>
          <div>
            <Def term="Randverdiproblem" cite="[IMAX3012.pdf, s. 125; Forelsening19.pdf, lysbilde 23]">
              {String.raw`Likningen løses i $D$ med foreskrevne verdier på $\partial D$. Ligger randen i uendeligheten, må du i stedet angi grenseoppførselen.`}
            </Def>
            <Def term="Normalderivert (Def. 3.4)" cite="[IMAX3012.pdf, s. 125; Forelsening19.pdf, lysbilde 23]">
              {String.raw`$\dfrac{\partial \va{u}}{\partial\vb{\hat{\mathbf{n}}}}=\vb{\hat{\mathbf{n}}}\cdot\nabla \va{u}$, der $\vb{\hat{\mathbf{n}}}$ er enhetsnormalen som peker ut av $D$.`}
            </Def>
          </div>
        </Columns>
        <Columns>
          <Diagram title="Tre randtyper på en stav" cite="[Forelsening19.pdf, lysbilde 24–25]"
            caption={String.raw`Staven $0\le x\le L$. Venstre ende har tre varianter: termometer med fast $T$ (Dirichlet), isolasjon (Neumann 0) eller varmetap til $T_\infty$ (Robin).`}>
            <RodEnds />
          </Diagram>
          <div>
            <Def term="Dirichlet" cite="[IMAX3012.pdf, s. 125; Forelsening19.pdf, lysbilde 24]">
              {String.raw`$\va{u}$ er foreskrevet i hvert punkt på $\partial D$. For varme betyr det at randen holdes på gitt temperatur.`}
            </Def>
            <Def term="Neumann" cite="[IMAX3012.pdf, s. 125; Forelsening19.pdf, lysbilde 24; Forelesning27.pdf, Løsning 9]">
              {String.raw`$\partial \va{u}/\partial\vb{\hat{\mathbf{n}}}$ er foreskrevet på $\partial D$, altså gitt varmestrøm. $\partial u/\partial\hat{\mathbf{n}}=0$ betyr isolert rand.`}
            </Def>
            <Def term="Robin" cite="[IMAX3012.pdf, s. 125; Forelsening19.pdf, lysbilde 24; Forelesning27.pdf, Løsning 9]">
              {String.raw`$\partial \va{u}/\partial\vb{\hat{\mathbf{n}}}+\vd{a}\,\va{u}$ er foreskrevet på $\partial D$. Randen avgir varme i takt med temperaturforskjellen, som er en kombinasjon av verdien og den normalderiverte.`}
            </Def>
          </div>
        </Columns>
        <Def term="Robin fra bevaringslov" cite="[Forelesning20.pdf, lysbilde 15]">
            {String.raw`Med $\mathbf{v}\cdot\hat{\mathbf{n}}=0$ (ingen materialstrøm gjennom randen) blir $\mathbf{J}\cdot\hat{\mathbf{n}}=-\lambda\,\partial\vartheta/\partial\hat{\mathbf{n}}$. Satt lik $\kappa(\vartheta-\vartheta_a)$ gir det $\lambda\,\partial\vartheta/\partial\hat{\mathbf{n}}+\kappa(\vartheta-\vartheta_a)=0$.`}
          </Def>
        <Diagram title="Robin → Neumann" cite="[Høst2025_IMAA3012_LF.pdf, s. 7]"
            caption={String.raw`$k\,\partial\vartheta/\partial\hat{\mathbf{n}}+h(\vartheta-\vartheta_a)=0$, og med $h=0$ (perfekt isolert) blir det $\partial\vartheta/\partial\hat{\mathbf{n}}=0$.`}>
            <Mermaid chart={ROBIN_CHART} />
          </Diagram>
      </Section>

      <Section kind="equation" title="Formler">
        <Gap>enheter oppgis bare for de konkrete utledningene i eksamensoppgavene, ikke for de generelle definisjonene.</Gap>
        <Eq id="normal" />
        <Eq id="tre" />
        <Rod />
        <Eq id="robinc" />
        <Eq id="robinv" />
      </Section>

      <Section kind="example" title="Eksempler">
        <Example
          title={String.raw`Eks. 3.6: vis at $u=\sinh(y)\sin(x)$ løser Cauchy-problemet $\Delta u=0$ på $y<0$, med $u(x,0)=0$ og $u_y(x,0)=\sin x$`}
          cite="[IMAX3012.pdf, s. 124–125; Forelsening19.pdf, lysbilde 22]"
          steps={[
            { title: 'Likningen', body: String.raw`$u_{xx}=-u$ og $u_{yy}=+u$, så $\Delta u=0$. Dette er vist i Eks. 3.3.` },
            { title: 'Første betingelse', body: String.raw`$\sinh 0=0$ gir $u(x,0)=0$.` },
            { title: 'Andre betingelse', body: String.raw`$u_y=\cosh(y)\sin x$, og $\cosh0=1$ gir $u_y(x,0)=\sin x$.` },
            { title: 'Konklusjon', body: String.raw`Alle tre kravene er oppfylt, så $u$ løser Cauchy-problemet. Her spiller $y$ rollen som «tid».` },
          ]}
        />
        <FadedExample
          title="Prøve 2025 oppgave 14, slutten: randbetingelsen for konveksjon–diffusjon"
          cite="[25Prove_IMAx3012_LF.pdf, s. 30, 32]"
          steps={[
            { body: String.raw`Fluksen ut er proporsjonal med $c-c_a$. Hva er $(\mathbf{j}_c+\mathbf{j}_d)\cdot\hat{\mathbf{n}}$? Svar: $\kappa(c-c_a)$.`, hidden: true },
            { body: String.raw`«Transport skjer kun inne i $\Omega$». Hva er da $\mathbf{v}\cdot\hat{\mathbf{n}}$? Svar: $0$.`, hidden: true },
            { body: String.raw`Sett inn $\mathbf{j}_c=\mathbf{v}c$ og $\mathbf{j}_d=-\delta\nabla c$. Svar: $(\mathbf{v}c-\delta\nabla c)\cdot\hat{\mathbf{n}}=-\delta\,\partial c/\partial\hat{\mathbf{n}}$.`, hidden: true },
            { body: String.raw`Hvilken type randbetingelse er resultatet? Svar: $\delta\,\partial c/\partial\hat{\mathbf{n}}+\kappa(c-c_a)=0$, som er Robin.`, hidden: true },
          ]}
        />
      </Section>

      <Section kind="trap" title="Eksamensfeller">
        <Trap title="Cauchy blandet med randbetingelser" cite="[26KontFebruar_IMAx3012_LF.pdf, s. 10; IMAX3012.pdf, s. 124]">
          {String.raw`En betingelse ved $t=0$ er en Cauchy-betingelse (initialbetingelse), ikke Dirichlet, selv om den foreskriver $u$. Dette ble spurt om i V2026-feb 10.`}
        </Trap>
        <Trap title="Neumann kalt Robin, eller omvendt" cite="[Høst2025_IMAA3012_LF.pdf, s. 7]">
          {String.raw`Inneholder uttrykket både $u$ og $\partial u/\partial\hat{\mathbf{n}}$, er det Robin. Faller $u$-leddet bort ($h=0$ eller $\kappa=0$), er det Neumann.`}
        </Trap>
        <Trap title="Normalen feil vei" cite="[IMAX3012.pdf, s. 125]">
          {String.raw`$\hat{\mathbf{n}}$ peker ut av $D$ per definisjon, og fortegnet i Robin avhenger av det.`}
        </Trap>
        <Trap title={String.raw`Glemt $\mathbf{v}\cdot\hat{\mathbf{n}}=0$`} cite="[Forelesning20.pdf; 25Prove_IMAx3012_LF.pdf, s. 32]">
          Uten den antakelsen forsvinner ikke konveksjonsleddet fra randfluksen.
        </Trap>
        <Trap title="Fiktive navn i alternativlistene" cite="[Høst2025_IMAA3012_LF.pdf, s. 7; 26Kont_IMAx3012_LF.pdf, s. 7]">
          «Stokesbetingelse» finnes ikke i kurset. Den står som distraktor på H2025, V2026-feb og V2026-mai.
        </Trap>
        <Gap>{String.raw`LF for V2026-feb 10 (s. 10) har tomme svarbokser. De riktige utfyllingene (Cauchy-betingelse, antakelsen bak $\mathbf{v}\cdot\hat{\mathbf{n}}=0$, og hva den normalderiverte beskriver) står ikke i noen fasit. Den identiske Prøve 14 gir Robin og $\mathbf{v}\cdot\hat{\mathbf{n}}=0$.`}</Gap>
      </Section>
    </>
  )
}
