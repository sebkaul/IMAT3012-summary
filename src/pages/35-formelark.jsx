import { useState } from 'react'
import {
  Section, MentalModel, Def, Eq, Example, FadedExample, Trap, Gap, Columns, Cite,
  Diagram, Svg, Arrow, Label, M, T, tone,
} from '../components'

// Variable colors (one role each, the whole page):
//   a = F (vektorfelt)   b = v / w (vektorfelt nr. 2)   c = f (skalarfelt)   d = r_u, r_v (parametrisering)   e = φ (EVM-størrelse)

export const meta = {
  title: 'Formelarket (Vedlegg A) og Python-formelarket – hva står der, og hva må du kunne selv',
  topic: 'formelark',
  examWeight: {
    level: 'high',
    note: 'LF viser eksplisitt til formelarket i H2025 6, V2026-feb 4 og V2026-mai 9 (identiteter). A.3/A.4/A.5 trengs i nesten alle integral- og flateoppgaver, og Python-arket dekker dblquad/tplquad/sympy (H2025 11, V2026-feb 13, Prøve 3). Å vite hva som står på arket, og hva som mangler, sparer tid på eksamen.',
  },
  examTasks: [
    'H2025 task 6: identiteter. (a) ∇·(∇×F) = 0 er sann, «formelsamlingen gir». [Høst2025_IMAA3012_LF.pdf, s. 3–4]',
    'V2026-feb task 4: ∇·(v×∇(xyz)) = 0 via formelarket. [26KontFebruar_IMAx3012_LF.pdf, s. 3]',
    'V2026-mai task 9: yz + 42xz − 3xy via formelarket. [26Kont_IMAx3012_LF.pdf, s. 6]',
    'H2025 11 / V2026-feb 13 / Prøve 3: dblquad/tplquad/sympy med syntaksen fra Python-arket (se side 13). [Høst2025_IMAA3012_LF.pdf, s. 9]',
  ],
  buildsOn: ['01-vektorer-og-plan', '18-divergens-curl-laplace', '24-divergenssetningen', '25-stokes-teorem', '32-evm-prinsipp', '34-evm-2d-og-tid'],
  usedIn: [],
  sources: [
    '[Formelark_Matte3.pdf, s. 2–9]',
    '[IMAX3012.pdf, s. 153–160]',
    '[formelarkpython.py]',
    '[Høst2025_IMAA3012_LF.pdf, s. 2–4, 9]',
    '[26KontFebruar_IMAx3012_LF.pdf, s. 3]',
    '[26Kont_IMAx3012_LF.pdf, s. 6]',
  ],
  questions: [
    { id: 'p1', kind: 'pretest',
      q: String.raw`Hva sier formelarket om $\nabla\cdot(\mathbf{v}\times\mathbf{w})$?`,
      a: String.raw`$\nabla\cdot(\mathbf{v}\times\mathbf{w})=\mathbf{w}\cdot(\nabla\times\mathbf{v})-\mathbf{v}\cdot(\nabla\times\mathbf{w})$. [Formelark_Matte3.pdf, s. 7]` },
    { id: 'p2', kind: 'pretest',
      q: String.raw`Hva er $dS$ for en graf $z=f(r,\theta)$ i polarkoordinater?`,
      a: String.raw`$dS=\sqrt{(rf_r)^2+f_\theta^2+r^2}\,dr\,d\theta$. [Formelark_Matte3.pdf, s. 6]` },
    { id: 'p3', kind: 'pretest',
      q: 'I hvilken rekkefølge tar dblquad argumentene til integranden?',
      a: 'f = lambda y,x: ..., altså den indre variabelen først, og deretter dblquad(f, a, b, g, h). [formelarkpython.py]' },
    { id: 't1',
      q: String.raw`Hva er $\nabla\times(\nabla\times\mathbf{v})$ ifølge arket?`,
      a: String.raw`$\nabla(\nabla\cdot\mathbf{v})-\nabla^2\mathbf{v}$, der $\nabla^2\mathbf{v}$ tas komponentvis. [Formelark_Matte3.pdf, s. 7]` },
    { id: 't2',
      q: String.raw`Hva er $S_u$ og $S_P$ for en EVM-randcelle med fast verdi $\phi_V$?`,
      a: String.raw`$S_u=\frac{2\Gamma A}{\delta x}\phi_V$ og $S_P=-\frac{2\Gamma A}{\delta x}$, med $a_W=0$. [Formelark_Matte3.pdf, s. 9]` },
    { id: 't3',
      q: 'Hvilken Jacobi-faktor står ikke på arket, men må med i kulekoordinater?',
      a: String.raw`$\rho^2\sin\varphi$. A.3 gir bare koordinatformlene. [Formelark_Matte3.pdf, s. 4; IMAX3012.pdf, s. 156]` },
    { id: 't4',
      q: String.raw`Hvordan lager du $x=[0,\,0.25,\,0.5,\,0.75]$ på tre måter i numpy?`,
      a: 'np.linspace(0,0.75,4), np.linspace(0,1,4,endpoint=False) eller np.arange(0,1,0.25). [formelarkpython.py]' },
    { id: 't5',
      q: String.raw`Hva er $\sin^3x$ uttrykt med enkle vinkler?`,
      a: String.raw`$\frac{3\sin x-\sin3x}{4}$. [Formelark_Matte3.pdf, s. 2]` },
  ],
  equations: [
    {
      id: 'produkt', label: 'Produktregler (A.6)',
      tex: String.raw`\nabla\cdot(\vc{f}\vb{\mathbf{v}})=\vc{f}\,\nabla\cdot\vb{\mathbf{v}}+\vb{\mathbf{v}}\cdot\nabla \vc{f},\qquad \nabla\times(\vc{f}\vb{\mathbf{v}})=\vc{f}\,\nabla\times\vb{\mathbf{v}}+\nabla \vc{f}\times\vb{\mathbf{v}}`,
      vars: [],
      cite: '[Formelark_Matte3.pdf, s. 7]',
      check: { status: 'verified', note: 'Formelark A.6 (trykt s. 7), identisk.' },
    },
    {
      id: 'kryss', label: 'Kryssprodukt (A.6)',
      tex: String.raw`\nabla\cdot(\vb{\mathbf{v}}\times\vb{\mathbf{w}})=\vb{\mathbf{w}}\cdot(\nabla\times\vb{\mathbf{v}})-\vb{\mathbf{v}}\cdot(\nabla\times\vb{\mathbf{w}})`,
      vars: [],
      cite: '[Formelark_Matte3.pdf, s. 7]',
      check: { status: 'verified', note: 'Formelark A.6 (trykt s. 7), identisk.' },
    },
    {
      id: 'flate', label: 'Flateelement (A.5)',
      tex: String.raw`dS=\|\vd{\mathbf{r}_u}\times\vd{\mathbf{r}_v}\|\,dA=\sqrt{(\vd{\mathbf{r}_u}\cdot\vd{\mathbf{r}_u})(\vd{\mathbf{r}_v}\cdot\vd{\mathbf{r}_v})-(\vd{\mathbf{r}_u}\cdot\vd{\mathbf{r}_v})^2}\,dA`,
      vars: [],
      cite: '[Formelark_Matte3.pdf, s. 6, korrigert fortegn]',
      check: { status: 'mismatch', note: String.raw`Formelark A.5 (trykt s. 6) skriver $+(\mathbf{r}_u\cdot\mathbf{r}_v)^2$. Innholdet bruker det korrekte $-$ og har påpekt feilen (se «Feil i kilden»).` },
    },
    {
      id: 'evm', label: 'EVM-sammendrag (A.8)',
      tex: String.raw`a_P\ve{\phi_P}=\sum a_{nb}\ve{\phi_{nb}}+S_u,\qquad a_P=\sum a_{nb}-S_P`,
      vars: [],
      cite: '[Formelark_Matte3.pdf, s. 9]',
      check: { status: 'verified', note: 'Formelark A.8 (trykt s. 9), identisk.' },
    },
  ],
}

// ---- helpers ---------------------------------------------------------------------------------
const line = (t, extra = {}) => ({ fill: 'none', stroke: tone(t), strokeWidth: 2, ...extra })
const tint = (t, p = 14) => `color-mix(in srgb, ${tone(t)} ${p}%, transparent)`

// ---- Visual 1: map of the sheet --------------------------------------------------------------------
const MAP = [
  ['A.1', 'Trigonometri', String.raw`$\sin^2,\ \cos^2,\ \sin^3,\ \cos^3$, dobbel-/halvvinkel, addisjon, spesielle vinkler`],
  ['A.2', 'Areal og volum', String.raw`$\iint_D dA$, $\iiint_E dV$, volum under en graf`],
  ['A.3', 'Koordinater', 'polar, sylinder, kule, kule → sylinder'],
  ['A.4', 'Kurver', String.raw`ellipse, sirkel, grafer, linjestykke, $\hat{\mathbf{t}}=\mathbf{r}'/\|\mathbf{r}'\|$`],
  ['A.5', 'Flateelementer', String.raw`$dS=\|\mathbf{r}_u\times\mathbf{r}_v\|dA$, grafer, polar-grafer`],
  ['A.6', 'Identiteter', 'grad/div/curl kombinert, produktregler, kryssprodukt'],
  ['A.7', 'Teoremene', 'Gauss, Stokes, Green (arbeids- og fluksform)'],
  ['A.8', 'EVM', String.raw`$a_P\phi_P=\sum a_{nb}\phi_{nb}+S_u$, randbidrag, tabell over $a_{nb}$`],
]
function SheetMap() {
  const td = { padding: '5px 10px', borderBottom: '1px solid var(--border)', textAlign: 'left', verticalAlign: 'top' }
  return (
    <div style={{ overflowX: 'auto', width: '100%' }}>
      <table style={{ borderCollapse: 'collapse', width: '100%' }}>
        <tbody>{MAP.map(([k, h, d]) => (
          <tr key={k}><th style={{ ...td, whiteSpace: 'nowrap', background: tint('topic', 10) }}>{k}</th><td style={{ ...td, fontWeight: 600 }}>{h}</td><td style={td}><T text={d} /></td></tr>
        ))}</tbody>
      </table>
    </div>
  )
}

// ---- Visual 2: coordinate systems ----------------------------------------------------------------------
const P3 = ([x, y, z]) => [110 - 44 * x + 70 * y, 150 + 26 * x - 0 * y - 80 * z]
function axes3() {
  const o = P3([0, 0, 0])
  return [[1.4, 0, 0, 'x'], [0, 1.3, 0, 'y'], [0, 0, 1.3, 'z']].map(([x, y, z, l]) => {
    const [ex, ey] = P3([x, y, z])
    return <g key={l}><Arrow x1={o[0]} y1={o[1]} x2={ex} y2={ey} t="muted" head={6} /><Label x={ex + (l === 'x' ? -8 : 8)} y={ey + (l === 'z' ? -4 : 12)} t="ink" size={12}>{l}</Label></g>
  })
}
function Polar() {
  const o = [40, 160], r = 120, th = 0.75, P = [o[0] + r * Math.cos(th), o[1] - r * Math.sin(th)]
  return (
    <Svg w={220} h={200} label="Polarkoordinater: punkt med avstand r og vinkel θ">
      <Arrow x1={o[0]} y1={o[1]} x2={210} y2={o[1]} t="muted" head={6} /><Arrow x1={o[0]} y1={o[1]} x2={o[0]} y2={14} t="muted" head={6} />
      <Label x={206} y={o[1] + 16} t="ink" size={12}>x</Label><Label x={o[0] - 10} y={18} t="ink" size={12}>y</Label>
      <line x1={o[0]} y1={o[1]} x2={P[0]} y2={P[1]} style={line('var-a')} />
      <path d={`M ${o[0] + 36},${o[1]} A 36 36 0 0 0 ${o[0] + 36 * Math.cos(th)},${o[1] - 36 * Math.sin(th)}`} style={line('var-b', { strokeWidth: 1.5 })} />
      <circle cx={P[0]} cy={P[1]} r={4} style={{ fill: tone('ink') }} />
      <Label x={(o[0] + P[0]) / 2 - 8} y={(o[1] + P[1]) / 2 - 6} t="var-a" anchor="end" size={13}>r</Label>
      <Label x={o[0] + 46} y={o[1] - 10} t="var-b" anchor="start" size={13}>θ</Label>
    </Svg>
  )
}
function Cyl() {
  const pt = [0.7, 0.8, 0.9], foot = [pt[0], pt[1], 0], o = P3([0, 0, 0])
  const [px, py] = P3(pt), [fx, fy] = P3(foot), [ax, ay] = P3([0.6, 0, 0])
  const th = Math.atan2(pt[1], pt[0]), [bx, by] = P3([0.6 * Math.cos(th), 0.6 * Math.sin(th), 0])
  return (
    <Svg w={240} h={200} label="Sylinderkoordinater (r, θ, z)">
      {axes3()}
      <line x1={o[0]} y1={o[1]} x2={fx} y2={fy} style={line('var-a')} />
      <line x1={fx} y1={fy} x2={px} y2={py} style={line('var-c', { strokeDasharray: '4 3' })} />
      <path d={`M ${ax},${ay} Q ${(ax + bx) / 2 - 6},${(ay + by) / 2 + 12} ${bx},${by}`} style={line('var-b', { strokeWidth: 1.5 })} />
      <circle cx={px} cy={py} r={4} style={{ fill: tone('ink') }} />
      <Label x={(o[0] + fx) / 2 + 2} y={(o[1] + fy) / 2 + 16} t="var-a" size={13}>r</Label>
      <Label x={(ax + bx) / 2 - 4} y={(ay + by) / 2 + 22} t="var-b" size={13}>θ</Label>
      <Label x={px + 10} y={(py + fy) / 2} t="var-c" anchor="start" size={13}>z</Label>
    </Svg>
  )
}
function Sph() {
  const pt = [0.5, 1.0, 0.8], foot = [pt[0], pt[1], 0], o = P3([0, 0, 0])
  const [px, py] = P3(pt), [fx, fy] = P3(foot), [ax, ay] = P3([0.55, 0, 0])
  const th = Math.atan2(pt[1], pt[0]), [bx, by] = P3([0.55 * Math.cos(th), 0.55 * Math.sin(th), 0])
  const [zx, zy] = P3([0, 0, 0.5]), len = Math.hypot(...pt), [cx, cy] = P3(pt.map((c) => (c / len) * 0.5))
  return (
    <Svg w={240} h={200} label="Kulekoordinater (ρ, φ, θ): φ fra z-aksen, θ i xy-planet">
      {axes3()}
      <line x1={o[0]} y1={o[1]} x2={px} y2={py} style={line('var-a')} />
      <line x1={o[0]} y1={o[1]} x2={fx} y2={fy} style={line('muted', { strokeWidth: 1, strokeDasharray: '4 3' })} />
      <line x1={fx} y1={fy} x2={px} y2={py} style={line('muted', { strokeWidth: 1, strokeDasharray: '4 3' })} />
      <path d={`M ${zx},${zy} Q ${(zx + cx) / 2 + 8},${(zy + cy) / 2 - 8} ${cx},${cy}`} style={line('var-d', { strokeWidth: 1.5 })} />
      <path d={`M ${ax},${ay} Q ${(ax + bx) / 2 - 6},${(ay + by) / 2 + 12} ${bx},${by}`} style={line('var-b', { strokeWidth: 1.5 })} />
      <circle cx={px} cy={py} r={4} style={{ fill: tone('ink') }} />
      <Label x={(o[0] + px) / 2 + 12} y={(o[1] + py) / 2 + 4} t="var-a" anchor="start" size={13}>ρ</Label>
      <Label x={(zx + cx) / 2 + 12} y={(zy + cy) / 2 - 8} t="var-d" anchor="start" size={13}>φ</Label>
      <Label x={(ax + bx) / 2 - 4} y={(ay + by) / 2 + 22} t="var-b" size={13}>θ</Label>
    </Svg>
  )
}

// ---- Visual 3: identity graph -----------------------------------------------------------------------------
function IdGraph() {
  const box = (x, y, l, sub) => (
    <g>
      <rect x={x - 52} y={y - 24} width={104} height={48} rx={8} style={{ fill: tint('muted', 10), stroke: tone('ink'), strokeWidth: 1.5 }} />
      <Label x={x} y={y - 2} t="ink" size={14}>{l}</Label>
      <Label x={x} y={y + 15} t="muted" size={10}>{sub}</Label>
    </g>
  )
  const xs = [70, 230, 390, 550], y = 70
  return (
    <Svg w={620} h={170} label="Kjede: skalar → grad → vektor → curl → vektor → div → skalar. curl∘grad = 0 og div∘curl = 0">
      {box(xs[0], y, 'f', 'skalar')}
      {box(xs[1], y, '∇f', 'vektor')}
      {box(xs[2], y, '∇×v', 'vektor')}
      {box(xs[3], y, '∇·w', 'skalar')}
      {[['grad', 0], ['curl', 1], ['div', 2]].map(([l, i]) => (
        <g key={l}><Arrow x1={xs[i] + 54} y1={y} x2={xs[i + 1] - 56} y2={y} t="ink" head={7} /><Label x={(xs[i] + xs[i + 1]) / 2} y={y - 10} t="ink" size={12}>{l}</Label></g>
      ))}
      <path d={`M ${xs[0]},${y + 26} C ${xs[0]},${y + 80} ${xs[2]},${y + 80} ${xs[2]},${y + 26}`} style={line('trap', { strokeWidth: 1.5, strokeDasharray: '5 3' })} />
      <Label x={(xs[0] + xs[2]) / 2} y={y + 80} t="trap" size={12}>curl ∘ grad = 0</Label>
      <path d={`M ${xs[1]},${y + 26} C ${xs[1]},${y + 96} ${xs[3]},${y + 96} ${xs[3]},${y + 26}`} style={line('trap', { strokeWidth: 1.5, strokeDasharray: '5 3' })} />
      <Label x={(xs[1] + xs[3]) / 2 + 60} y={y + 94} t="trap" size={12}>div ∘ curl = 0</Label>
    </Svg>
  )
}

// ---- Visual 4: on sheet vs must know ---------------------------------------------------------------------------
const ON = [
  String.raw`Trigonometri (A.1)`,
  String.raw`Koordinatformler polar/sylinder/kule (A.3)`,
  String.raw`Standardkurver og $\hat{\mathbf{t}}$ (A.4)`,
  String.raw`$dS$ for parametrisering, graf og polar-graf (A.5)`,
  String.raw`Identiteter for grad/div/curl (A.6)`,
  String.raw`Gauss, Stokes, Green (A.7)`,
  String.raw`EVM: $a_P$, randbidrag, $a_{nb}$-tabell (A.8)`,
  'Python: linspace/arange, meshgrid, quad/dblquad/tplquad, sympy, plotting',
]
const OFF = [
  String.raw`Jacobi-faktorene $r$ og $\rho^2\sin\varphi$`,
  String.raw`Fluksformlene $\iint\mathbf{F}\cdot(\mathbf{r}_u\times\mathbf{r}_v)$ og $\iint(-Pg_x-Qg_y+R)\,dA$`,
  'Tyngdepunkt og treghetsmoment',
  String.raw`Differanseformlene og stabilitetskravet $r\le\tfrac12$`,
  'Typene av randbetingelser',
  String.raw`Klassifiseringen etter $a^2-4b$`,
]
function OnOff() {
  const col = (title, items, t) => (
    <div style={{ flex: '1 1 260px', border: `1.5px solid ${tone(t)}`, borderRadius: 8, padding: '8px 14px', background: tint(t, 6) }}>
      <div style={{ fontWeight: 700, color: tone(t), marginBottom: 4 }}>{title}</div>
      <ul style={{ margin: 0, paddingLeft: 18 }}>{items.map((s) => <li key={s}><T text={s} /></li>)}</ul>
    </div>
  )
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, width: '100%' }}>
      {col('Står på arket', ON, 'var-a')}
      {col('Må kunne selv', OFF, 'trap')}
    </div>
  )
}

// ---- Interactive: identity checker ----------------------------------------------------------------------------
const FIELDS = {
  v26: { label: 'V2026-feb 4 / V2026-mai 9', def: String.raw`\vc{f}=xyz,\quad \va{\mathbf{F}}=\nabla(xyz),\quad \vb{\mathbf{v}}=\mathbf{i}+42\mathbf{j}-3\mathbf{k}`, hasV: true },
  h25: { label: 'H2025 4', def: String.raw`\va{\mathbf{F}}=yz\,\mathbf{i}+xz\,\mathbf{j}+xy\,\mathbf{k}`, hasV: false },
}
const IDS = [
  { id: 'divcurl', label: '∇·(∇×F) = 0', needV: false,
    lhs: [String.raw`\nabla\times\mathbf{F}=(\partial_y(xy)-\partial_z(xz),\ \partial_z(yz)-\partial_x(xy),\ \partial_x(xz)-\partial_y(yz))=(x-x,\ y-y,\ z-z)=\mathbf{0}`, String.raw`\nabla\cdot(\nabla\times\mathbf{F})=\nabla\cdot\mathbf{0}=0`],
    rhs: [String.raw`\nabla\cdot(\nabla\times\mathbf{v})=0\ \text{for alle felt (A.6)}`, String.raw`\Rightarrow\ 0`] },
  { id: 'curlcurl', label: '∇×(∇×F) = ∇(∇·F) − ∇²F', needV: false,
    lhs: [String.raw`\nabla\times\mathbf{F}=\mathbf{0}`, String.raw`\nabla\times(\nabla\times\mathbf{F})=\mathbf{0}`],
    rhs: [String.raw`\nabla\cdot\mathbf{F}=\partial_x(yz)+\partial_y(xz)+\partial_z(xy)=0`, String.raw`\nabla^2\mathbf{F}=(\nabla^2(yz),\nabla^2(xz),\nabla^2(xy))=\mathbf{0}`, String.raw`\nabla(0)-\mathbf{0}=\mathbf{0}`] },
  { id: 'prod', label: '∇·(f v) = f ∇·v + v·∇f', needV: true,
    lhs: [String.raw`f\mathbf{v}=(xyz,\ 42xyz,\ -3xyz)`, String.raw`\nabla\cdot(f\mathbf{v})=yz+42xz-3xy`],
    rhs: [String.raw`\nabla\cdot\mathbf{v}=0\ (\mathbf{v}\text{ konstant}),\quad \nabla f=(yz,\ xz,\ xy)`, String.raw`xyz\cdot0+(1,42,-3)\cdot(yz,xz,xy)=yz+42xz-3xy`] },
  { id: 'cross', label: '∇·(v×F) = F·(∇×v) − v·(∇×F)', needV: true,
    lhs: [String.raw`\mathbf{v}\times\mathbf{F}=(42xy+3xz,\ -3yz-xy,\ xz-42yz)`, String.raw`\nabla\cdot(\mathbf{v}\times\mathbf{F})=(42y+3z)+(-3z-x)+(x-42y)=0`],
    rhs: [String.raw`\nabla\times\mathbf{v}=\mathbf{0}\ (\mathbf{v}\text{ konstant}),\quad \nabla\times\mathbf{F}=\nabla\times\nabla(xyz)=\mathbf{0}`, String.raw`\mathbf{F}\cdot\mathbf{0}-\mathbf{v}\cdot\mathbf{0}=0`] },
]
function IdentityChecker() {
  const [field, setField] = useState('v26')
  const [idk, setIdk] = useState('prod')
  const F = FIELDS[field], I = IDS.find((x) => x.id === idk)
  const blocked = I.needV && !F.hasV
  const btn = (on, txt, fn, disabled) => (
    <button key={txt} type="button" onClick={fn} aria-pressed={on} disabled={disabled}
      style={{ padding: '3px 10px', margin: '0 6px 6px 0', borderRadius: 6, border: '1px solid var(--border)', background: on ? tint('muted', 20) : 'transparent', color: 'inherit', cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.45 : 1 }}>{txt}</button>
  )
  const panel = (title, rows, t) => (
    <div style={{ flex: '1 1 280px', border: `1.5px solid ${tone(t)}`, borderRadius: 8, padding: '8px 12px', overflowX: 'auto' }}>
      <div style={{ fontWeight: 700, color: tone(t), marginBottom: 4 }}>{title}</div>
      {rows.map((r, i) => <div key={i} style={{ margin: '4px 0' }}><M>{r}</M></div>)}
    </div>
  )
  return (
    <Diagram title="Identitetssjekker: komponentvis mot formelarket"
      caption="Velg et felt fra eksamenene og en identitet fra A.6. Venstre side er regnet ut komponentvis, høyre side via identiteten. Identiteter med v krever V2026-feltet."
      cite="[Formelark_Matte3.pdf, s. 7; 26KontFebruar_IMAx3012_LF.pdf, s. 3; 26Kont_IMAx3012_LF.pdf, s. 6; Høst2025_IMAA3012_LF.pdf, s. 3]">
      <div style={{ width: '100%' }}>
        <div><strong>Felt:</strong>{' '}{Object.entries(FIELDS).map(([k, f]) => btn(field === k, f.label, () => { setField(k); if (!f.hasV && I.needV) setIdk('divcurl') }))}</div>
        <div style={{ textAlign: 'center', margin: '4px 0 10px', overflowX: 'auto' }}><M>{F.def}</M></div>
        <div><strong>Identitet:</strong>{' '}{IDS.map((x) => btn(idk === x.id, x.label, () => setIdk(x.id), x.needV && !F.hasV))}</div>
        {blocked ? <p>Denne identiteten krever v.</p> : (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 8 }}>
            {panel('Komponentvis', I.lhs, 'var-a')}
            {panel('Via formelarket', I.rhs, 'var-b')}
          </div>
        )}
      </div>
    </Diagram>
  )
}

const C = ({ c }) => <Cite>{c}</Cite>

const PY = `x = np.linspace(0, 0.75, 4)
x = np.linspace(0, 1, 4, endpoint=False)
x = np.arange(0, 1, 0.25)
I = quad(f, a, b)
# f = lambda y, x: ...
I = dblquad(f, a, b, g, h)
# f = lambda z, y, x: ...;  g,h(x);  q,r(x, y)
I = tplquad(f, a, b, g, h, q, r)`

export default function Page() {
  return (
    <>
      <Section kind="intuition" title="Vit hva som står der, og hva som mangler">
        <MentalModel>
          <p><T text="Vedlegg A er en kompakt oversikt over verktøyene i kurset: trigonometri for polar-, sylinder- og kuleintegraler, tolkninger av areal og volum, koordinatskifter, standardparametriseringer, flateelementer, vektoridentiteter, de tre integralteoremene og et EVM-sammendrag." /> <C c="[Formelark_Matte3.pdf, s. 2–9; IMAX3012.pdf, s. 153–160]" /></p>
          <p><T text="Arket brukes aktivt i fasitene. Flervalgsoppgavene om identiteter løses «fortest ved hjelp av identiteter fra formelarket» i stedet for å regne ut komponentene." /> <C c="[26KontFebruar_IMAx3012_LF.pdf, s. 3; 26Kont_IMAx3012_LF.pdf, s. 6; Høst2025_IMAA3012_LF.pdf, s. 4]" /></p>
          <p><T text={String.raw`Like viktig er det som **ikke** står der. Jacobi-determinantene ($r$, $\rho^2\sin\varphi$), fluksformlene, differanseformlene, stabilitetskravene og bevaringslovutledningen må du kunne selv. Python-arket gir syntaksen for quad/dblquad/tplquad, sympy.integrate og meshgrid, men ingen numerikk for PDE-er.`} /> <C c="[formelarkpython.py]" /> <T text="Arket har også noen feil du bør kjenne til (se «Feil i kilden»)." /></p>
        </MentalModel>
      </Section>

      <Section kind="definition" title="Begreper">
        <Diagram title="Kartet over arket" cite="[Formelark_Matte3.pdf, s. 2–9]" caption="A.1–A.8 med én linje per seksjon.">
          <SheetMap />
        </Diagram>
        <Columns>
          <Def term="A.1 Trigonometri" cite="[Formelark_Matte3.pdf, s. 2]">
            {String.raw`$\sin^2x=\frac{1-\cos2x}2$, $\cos^2x=\frac{1+\cos2x}2$, $\sin^3x=\frac{3\sin x-\sin3x}4$ og $\cos^3x=\frac{3\cos x+\cos3x}4$. I tillegg dobbel- og halvvinkelformler, addisjonsformler og en tabell over spesielle vinkler.`}
          </Def>
          <Def term="A.2 Areal og volum" cite="[Formelark_Matte3.pdf, s. 3]">
            {String.raw`$\text{Areal}=\iint_DdA$ og $\text{Volum}=\iiint_EdV$. Volum under $z=f(x,y)$ er $\iint_Df\,dA$ når $f\ge0$, og tilsvarende for $y=f(x,z)$ og $x=f(y,z)$.`}
          </Def>
        </Columns>
        <Diagram title="Koordinatsystemer" cite="[Formelark_Matte3.pdf, s. 4–5]"
          caption={String.raw`Polar $(r,\theta)$, sylinder $(r,\theta,z)$ og kule $(\rho,\varphi,\theta)$ med vinklene markert.`}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 8, width: '100%' }}>
            <div style={{ textAlign: 'center' }}><Polar /><div><M>{String.raw`(r,\theta)`}</M></div></div>
            <div style={{ textAlign: 'center' }}><Cyl /><div><M>{String.raw`(r,\theta,z)`}</M></div></div>
            <div style={{ textAlign: 'center' }}><Sph /><div><M>{String.raw`(\rho,\varphi,\theta)`}</M></div></div>
          </div>
        </Diagram>
        <Columns>
          <Def term="A.3 Koordinater" cite="[Formelark_Matte3.pdf, s. 4–5]">
            <ul>
              <li><T text={String.raw`Polar: $x=r\cos\theta$, $y=r\sin\theta$, med advarselen «formelen for $\tan^{-1}$ er problematisk».`} /></li>
              <li><T text={String.raw`Sylinder: $(r,\theta,z)$.`} /></li>
              <li><T text={String.raw`Kule: $x=\rho\sin\varphi\cos\theta$, $y=\rho\sin\varphi\sin\theta$, $z=\rho\cos\varphi$, med $0\le\varphi\le\pi$ og $0\le\theta\le2\pi$.`} /></li>
              <li><T text={String.raw`Kule til sylinder: $r=\rho\sin\varphi$ og $z=\rho\cos\varphi$.`} /></li>
            </ul>
          </Def>
          <div>
            <Def term="A.4 Kurver" cite="[Formelark_Matte3.pdf, s. 5–6]">
              {String.raw`Ellipse, sirkel (mot eller med klokka), $y=f(x)$, $x=g(y)$ og linjestykket $(1-t)P_0+tP_1$. Enhetstangenten er $\hat{\mathbf{t}}=\mathbf{r}'/\|\mathbf{r}'\|$.`}
            </Def>
            <Def term="A.5 Flateelementer" cite="[Formelark_Matte3.pdf, s. 6]">
              {String.raw`$dS=\|\vd{\mathbf{r}_u}\times\vd{\mathbf{r}_v}\|\,dA$, for grafer $dS=\sqrt{f_x^2+f_y^2+1}\,dA$, og for polar-grafer $dS=\sqrt{(rf_r)^2+f_\theta^2+r^2}\,dr\,d\theta$.`}
            </Def>
          </div>
        </Columns>
        <Diagram title="Identitetsdiagram" cite="[Formelark_Matte3.pdf, s. 7]"
          caption={String.raw`Nodene grad, curl og div. Kantene $\operatorname{curl}\circ\operatorname{grad}=0$ og $\operatorname{div}\circ\operatorname{curl}=0$ er markert som «null».`}>
          <IdGraph />
        </Diagram>
        <Columns>
          <Def term="A.6 Identiteter" cite="[Formelark_Matte3.pdf, s. 7]">
            <ul>
              <li><T text={String.raw`$\nabla\cdot(\nabla\times\mathbf{v})=0$ og $\nabla\times\nabla f=\mathbf{0}$.`} /></li>
              <li><T text={String.raw`$\nabla\cdot\nabla f=\nabla^2f$.`} /></li>
              <li><T text={String.raw`$\nabla\times(\nabla\times\mathbf{v})=\nabla(\nabla\cdot\mathbf{v})-\nabla^2\mathbf{v}$.`} /></li>
              <li>Produktreglene for grad, div og curl.</li>
              <li><T text={String.raw`Reglene for $\operatorname{div}$ og $\operatorname{curl}$ av $\mathbf{v}\times\mathbf{w}$.`} /></li>
              <li><T text={String.raw`Curl er bare definert i $\mathbb{R}^3$.`} /></li>
            </ul>
          </Def>
          <div>
            <Def term="A.7 Teoremene" cite="[Formelark_Matte3.pdf, s. 8]">
              {String.raw`Gauss, Stokes, og Green på arbeidsform og fluksform ($\oint_C\mathbf{F}\cdot\mathbf{n}\,ds=\iint_D\operatorname{div}\mathbf{F}\,dA$).`}
            </Def>
            <Def term="A.8 EVM" cite="[Formelark_Matte3.pdf, s. 9]">
              <T text={String.raw`$a_P\phi_P=\sum a_{nb}\phi_{nb}+S_u$ og $a_P=\sum a_{nb}-S_P$.`} />
              <ul>
                <li><T text={String.raw`Rand med fast verdi: $S_u=\frac{2\Gamma A}{\delta x}\phi_V$ og $S_P=-\frac{2\Gamma A}{\delta x}$.`} /></li>
                <li><T text={String.raw`Rand med fast fluks: $S_u+S_P\phi_P=q_V$.`} /></li>
                <li><T text={String.raw`En tabell over $a_{nb}$ i 1D, 2D og 3D.`} /></li>
              </ul>
            </Def>
          </div>
        </Columns>
        <Columns>
          <Def term="Python-arket" cite="[formelarkpython.py]">
            <ul>
              <li>np.zeros, np.eye, linspace og arange, inkludert endpoint=False.</li>
              <li>meshgrid.</li>
              <li>quad(f,a,b).</li>
              <li>dblquad(f,a,b,g,h) med f(y,x).</li>
              <li>tplquad(f,a,b,g,h,q,r) med f(z,y,x), der g,h tar x og q,r tar (x,y).</li>
              <li>sympy.integrate (ubestemt og bestemt, nøstet), diff, simplify og subs.</li>
              <li>plot, imshow og plot_surface.</li>
            </ul>
          </Def>
          <Diagram title="Syntaks fra Python-arket" cite="[formelarkpython.py]" caption="Argumentrekkefølgen: integranden tar den innerste variabelen først, grensene for den ytterste kommer først.">
            <pre style={{ overflowX: 'auto', fontSize: '0.82em', padding: 8, background: tint('muted', 10), borderRadius: 6, width: '100%', margin: 0 }}><code>{PY}</code></pre>
          </Diagram>
        </Columns>
        <Diagram title="Arket mot «må kunne selv»" cite="[Formelark_Matte3.pdf; IMAX3012.pdf, s. 153–160]"
          caption="Venstre: det arket gir deg. Høyre: det du må kunne selv.">
          <OnOff />
        </Diagram>
        <Gap>materialet sier ikke eksplisitt hvilke ark (Vedlegg A, formelarkpython.py, eller formelarkene fra Matematikk 1/2) som deles ut på eksamen. Dette er utledet av hva arkene inneholder, og av at LF henviser til «formelarket»/«formelsamlingen».</Gap>
      </Section>

      <Section kind="equation" title="Formler">
        <Gap>formelarket oppgir ingen enheter. Det er en ren formelsamling.</Gap>
        <Eq id="produkt" />
        <Eq id="kryss" />
        <Eq id="flate" />
        <Trap title="Feil i kilden" cite="[Formelark_Matte3.pdf, s. 6]">
          {String.raw`Formelarket skriver Lagrange-identiteten med $+(\mathbf{r}_u\cdot\mathbf{r}_v)^2$. Riktig er $-$, fordi $\|\mathbf{a}\times\mathbf{b}\|^2=\|\mathbf{a}\|^2\|\mathbf{b}\|^2-(\mathbf{a}\cdot\mathbf{b})^2$. Samme seksjon skriver $\iint_Fh(\mathbf{r})\,dS:=\iint_Df(\mathbf{r}(u,v))\|\mathbf{n}\|\,dA$, altså $h$ på venstre side og $f$ på høyre.`}
        </Trap>
        <Eq id="evm" />
        <IdentityChecker />
      </Section>

      <Section kind="example" title="Eksempler">
        <Example
          title={String.raw`V2026-mai oppgave 9: $\nabla\cdot((xyz)\mathbf{v})+\nabla\cdot(\nabla\times\mathbf{F})$ med $\mathbf{v}=\mathbf{i}+42\mathbf{j}-3\mathbf{k}$ og $\mathbf{F}=\nabla(xyz)$`}
          cite="[26Kont_IMAx3012_LF.pdf, s. 6]"
          steps={[
            { title: 'Andre ledd', body: String.raw`A.6 gir $\nabla\cdot(\nabla\times\mathbf{F})=0$, så det andre leddet faller bort.` },
            { title: 'Produktregel', body: String.raw`Produktregelen fra A.6 gir $\nabla\cdot(f\mathbf{v})=f\,\nabla\cdot\mathbf{v}+\mathbf{v}\cdot\nabla f$ med $f=xyz$.` },
            { title: 'v konstant', body: String.raw`$\mathbf{v}$ er konstant, så $\nabla\cdot\mathbf{v}=0$.` },
            { title: 'Svar', body: String.raw`$\mathbf{v}\cdot\nabla(xyz)=1\cdot yz+42\cdot xz-3\cdot xy$. Svaret er alternativ (d), $yz+42xz-3xy$.` },
          ]}
        />
        <FadedExample
          title={String.raw`V2026-feb oppgave 4: $\nabla\cdot(\mathbf{v}\times\mathbf{F})$ med samme $\mathbf{v}$ og $\mathbf{F}=\nabla(xyz)$`}
          cite="[26KontFebruar_IMAx3012_LF.pdf, s. 3]"
          steps={[
            { body: String.raw`Hvilken identitet fra A.6 passer? Svar: $\nabla\cdot(\mathbf{v}\times\mathbf{F})=\mathbf{F}\cdot(\nabla\times\mathbf{v})-\mathbf{v}\cdot(\nabla\times\mathbf{F})$.`, hidden: true },
            { body: String.raw`Hva er $\nabla\times\mathbf{v}$? Svar: $\mathbf{0}$, fordi $\mathbf{v}$ er konstant.`, hidden: true },
            { body: String.raw`Hva er $\nabla\times\mathbf{F}$? Svar: $\nabla\times\nabla(xyz)=\mathbf{0}$ (curl av gradient).`, hidden: true },
            { body: String.raw`Hva blir svaret? Svar: $0$, alternativ (a).`, hidden: true },
          ]}
        />
      </Section>

      <Section kind="trap" title="Eksamensfeller">
        <Trap title="Lagrange-fortegnet på arket" cite="[Formelark_Matte3.pdf, s. 6]">
          {String.raw`Bruk $-(\mathbf{r}_u\cdot\mathbf{r}_v)^2$, ikke $+$.`}
        </Trap>
        <Trap title="Curl i 2D" cite="[Formelark_Matte3.pdf, s. 7; Høst2025_IMAA3012_LF.pdf, s. 2–3]">
          {String.raw`Arket presiserer at curl bare er definert i $\mathbb{R}^3$. H2025 4 hadde distraktoren «rotasjonen er $Q_x-P_y$» for et 3D-felt.`}
        </Trap>
        <Trap title="Divergens av en skalar" cite="[Høst2025_IMAA3012_LF.pdf, s. 4]">
          {String.raw`«$\nabla\cdot(\nabla\cdot\mathbf{F})$» gir ingen mening.`}
        </Trap>
        <Trap title="Argumentrekkefølgen i dblquad/tplquad" cite="[formelarkpython.py]">
          f(y,x) og f(z,y,x). Grensene for den ytterste variabelen kommer først.
        </Trap>
        <Trap title={String.raw`$\tan^{-1}(y/x)$ i feil kvadrant`} cite="[Formelark_Matte3.pdf, s. 4]">
          Arket advarer selv om dette.
        </Trap>
        <Trap title="Feil i kilden" cite="[formelarkpython.py]">
          {String.raw`formelarkpython.py har kommentaren «Integral av x**2», men koden er f = lambda x : x*2, altså $2x$. Riktig er x**2.`}
        </Trap>
        <Trap title="Feil i kilden" cite="[Høst2025_IMAA3012_LF.pdf, s. 4]">
          {String.raw`LF H2025 6 bruker $x^2\mathbf{i}+2xy\,\mathbf{j}$ som eksempel på et divergensfritt felt med $\nabla\times(\nabla\times\mathbf{F})\neq\mathbf{0}$. Men $\nabla\cdot(x^2,2xy,0)=2x+2x=4x\neq0$, så feltet er ikke divergensfritt. Konklusjonen om at påstand (d) er usann står likevel, men moteksempelet er feil.`}
        </Trap>
      </Section>
    </>
  )
}
