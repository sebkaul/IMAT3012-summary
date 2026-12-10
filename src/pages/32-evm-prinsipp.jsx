import { useState } from 'react'
import {
  Section, MentalModel, Def, Eq, Example, FadedExample, Trap, Gap, Columns, Cite,
  Diagram, Svg, Arrow, Label, M, D, T, tone,
} from '../components'

// Variable colors (one role each, the whole page):
//   a = φ (transportert størrelse)   b = Γ (diffusjonskoeffisient)   c = S (kilde)   d = A (flateareal)   e = F (flatefluks)

export const meta = {
  title: 'Endeligvolum-metoden (EVM) – prinsipp, notasjon og den diskretiserte likningen',
  topic: 'numeriske-metoder',
  examWeight: {
    level: 'high',
    note: 'EVM er med i tre av fire sett. V2026-feb 5 er flervalg der du leser EVM-kode (antall KV, randverdier, kilde). V2026-mai 13 er langsvar om EVM-stav (side 33). Repetisjonsoppgave 15 i Forelesning27 er også EVM. Denne siden gir prinsippet og aP-likningen som alt annet bygger på.',
  },
  examTasks: [
    'V2026-feb task 5: les EVM-kode. Svar: 5 KV, T_V = 100, T_H = 500, S = 0. [26KontFebruar_IMAx3012_LF.pdf, s. 4]',
    'V2026-mai task 13: EVM-stav (langsvar), se side 33.',
    'Forelesning27, Oppgave 15: EVM med fire celler, se side 33. [Forelesning27.pdf, Løsning 15]',
  ],
  buildsOn: ['21-fluks-2d', '22-greens-teorem', '24-divergenssetningen', '28-varmeligningen-bevaringslov', '29-differanseformler-dirichlet'],
  usedIn: ['33-evm-1d-eksempler', '34-evm-2d-og-tid', '35-formelark'],
  sources: [
    '[IMAX3012.pdf, s. 137–141]',
    '[Forelsening23.pdf, lysbilde 3–25]',
    '[26KontFebruar_IMAx3012.pdf, s. 4]',
    '[26KontFebruar_IMAx3012_LF.pdf, s. 4]',
  ],
  questions: [
    { id: 'p1', kind: 'pretest',
      q: 'Hvilket teorem er det sentrale trinnet i EVM?',
      a: String.raw`Divergenssetningen. Den gjør volumintegralet av $\operatorname{div}(\Gamma\nabla\phi)$ om til fluks gjennom celleoverflaten. [IMAX3012.pdf, s. 138; Forelsening23.pdf, lysbilde 6]` },
    { id: 'p2', kind: 'pretest',
      q: String.raw`Hva er $a_W$, $a_E$ og $a_P$ i 1D?`,
      a: String.raw`$a_W=\Gamma_wA/\delta x_{WP}$, $a_E=\Gamma_eA/\delta x_{PE}$ og $a_P=a_W+a_E-S_P$. [IMAX3012.pdf, s. 141; Forelsening23.pdf, lysbilde 16]` },
    { id: 'p3', kind: 'pretest',
      q: 'Hva er den store fordelen med EVM sammenlignet med endelige differanser?',
      a: 'Bevaring er innebygd. Fluksen over en flate regnes ut én gang og brukes med motsatt fortegn i de to cellene som deler flaten. [Forelsening23.pdf, lysbilde 17, 20]' },
    { id: 't1',
      q: String.raw`Tre like celler med $\Gamma=A=\delta x=1$ og ingen kilde. Midtcellen har $\phi_W=0$ og $\phi_E=6$. Hva er $\phi_P$, og er fluksene like?`,
      a: String.raw`$a_W=a_E=1$ og $a_P=2$ gir $\phi_P=3$. Fluksen er $3$ gjennom begge flatene, som den skal være uten kilde. [Forelsening23.pdf, lysbilde 23. Uten fasit, regnet ut fra formlene.]` },
    { id: 't2',
      q: String.raw`Hva blir $S_u$ og $S_P$ for en konstant kilde $S=q$ i en celle med volum $\Delta V$?`,
      a: String.raw`$S_u=q\,\Delta V$ og $S_P=0$, fordi $\tilde S$ er middelverdien av $S$ ganget med volumet. [Forelsening23.pdf, lysbilde 14–15, 24. Utledet fra definisjonen.]` },
    { id: 't3',
      q: 'Hvorfor er den globale balansen eksakt i EVM også på grove gitter?',
      a: String.raw`Hver indre flatefluks inngår med $+F$ og $-F$ i de to nabocellene, så summen teleskoperer. [Forelsening23.pdf, lysbilde 20]` },
    { id: 't4',
      q: String.raw`Hvilke flater bidrar i 1D når cellen er en boks og $\phi=\phi(x)$?`,
      a: String.raw`Bare øst- og vestflaten. På de andre er $\hat{\mathbf{n}}\cdot\Gamma\nabla\phi=\pm\Gamma\,\partial_y\phi$ eller $\pm\Gamma\,\partial_z\phi=0$. [Forelsening23.pdf, lysbilde 7]` },
  ],
  equations: [
    {
      id: 'balanse', label: 'Integrert balanse over KV (3.38)',
      tex: String.raw`\iint_{\partial KV}\hat{\mathbf{n}}\cdot(\vb{\Gamma}\nabla\va{\phi})\,dS+\iiint_{KV}\vc{S_\phi}\,dV=0`,
      vars: [
        { sym: String.raw`\va{\phi}`, desc: 'transportert størrelse', unit: '—' },
        { sym: String.raw`\vb{\Gamma}`, desc: 'diffusjonskoeffisient', unit: '—' },
        { sym: String.raw`\vc{S_\phi}`, desc: 'kilde', unit: '—' },
      ],
      cite: '[IMAX3012.pdf, s. 138; Forelsening23.pdf, lysbilde 6]',
      check: { status: 'verified', note: 'Forelsening23 lysbilde 6, identisk.' },
    },
    {
      id: 'balanse1d', label: '1D-balanse (3.40)',
      tex: String.raw`\Big(\vb{\Gamma}\vd{A}\frac{\partial\va{\phi}}{\partial x}\Big)_e-\Big(\vb{\Gamma}\vd{A}\frac{\partial\va{\phi}}{\partial x}\Big)_w+\vc{\tilde S}=0`,
      vars: [],
      cite: '[IMAX3012.pdf, s. 140; Forelsening23.pdf, lysbilde 14]',
      check: { status: 'verified', note: 'Forelsening23 lysbilde 14, identisk.' },
    },
    {
      id: 'diskret', label: 'Diskretisert likning',
      tex: String.raw`a_P\va{\phi_P}=a_W\va{\phi_W}+a_E\va{\phi_E}+\vc{S_u},\qquad a_W=\frac{\vb{\Gamma_w}\vd{A}}{\delta x_{WP}},\quad a_E=\frac{\vb{\Gamma_e}\vd{A}}{\delta x_{PE}},\quad a_P=a_W+a_E-\vc{S_P}`,
      vars: [
        { sym: String.raw`\vc{S_u},\ \vc{S_P}`, desc: String.raw`lineær kilde: $\tilde S=S_u+S_P\phi_P$`, unit: '—' },
      ],
      cite: '[IMAX3012.pdf, s. 140–141; Forelsening23.pdf, lysbilde 16]',
      check: { status: 'verified', note: 'Forelsening23 lysbilde 16, identisk.' },
    },
  ],
}

// ---- helpers ----------------------------------------------------------------------------
function frame({ xr, yr, w, h, pad = 30 }) {
  const sx = (w - 2 * pad) / (xr[1] - xr[0]), sy = (h - 2 * pad) / (yr[1] - yr[0])
  return { X: (x) => pad + (x - xr[0]) * sx, Y: (y) => h - pad - (y - yr[0]) * sy, sx, sy, xr, yr, w, h, pad }
}
const line = (t, extra = {}) => ({ fill: 'none', stroke: tone(t), strokeWidth: 2, ...extra })
const tint = (t, p = 14) => `color-mix(in srgb, ${tone(t)} ${p}%, transparent)`

// ---- Visual 1: control volume box ------------------------------------------------------------------
function KvBox() {
  // oblique projection
  const P = ([x, y, z]) => [150 + 90 * x - 40 * y, 160 - 70 * z + 26 * y]
  const v = [[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0], [0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]]
  const pt = (i) => P(v[i]).join(',')
  const face = (ids, fill) => <polygon points={ids.map(pt).join(' ')} style={{ fill, stroke: tone('ink'), strokeWidth: 1.5 }} />
  const arr = (from, vec, t, label, dx = 6, dy = -4) => {
    const [x1, y1] = P(from), [x2, y2] = P([from[0] + vec[0], from[1] + vec[1], from[2] + vec[2]])
    return <g><Arrow x1={x1} y1={y1} x2={x2} y2={y2} t={t} head={8} />{label && <Label x={x2 + dx} y={y2 + dy} t={t} anchor="start" size={12}>{label}</Label>}</g>
  }
  return (
    <Svg w={340} h={240} label="Boksformet kontrollvolum med utadrettede normaler. I 1D bidrar bare flatene med normal ±i">
      {face([0, 3, 7, 4], tint('var-e', 22))}
      {face([0, 1, 5, 4], tint('muted', 10))}
      {face([4, 5, 6, 7], tint('muted', 16))}
      {face([1, 2, 6, 5], tint('var-e', 22))}
      {arr([1, 0.5, 0.5], [0.6, 0, 0], 'var-e', 'n̂ = i')}
      {arr([0, 0.5, 0.5], [-0.6, 0, 0], 'var-e', 'n̂ = −i', -60, -6)}
      {arr([0.5, 0.5, 1], [0, 0, 0.45], 'muted', '0')}
      {arr([0.5, 0, 0.5], [0, -0.7, 0], 'muted', '0', 4, 14)}
      <Label x={P([0.5, 0, 0])[0]} y={P([0.5, 0, 0])[1] + 18} t="ink" size={12}>KV</Label>
    </Svg>
  )
}

// ---- Visual 2: nodes, faces, cells -------------------------------------------------------------------
function NodesFaces() {
  const y = 70
  return (
    <Svg w={560} h={170} label="V og H på celleflater, nodene W, P, E i cellene, flatene w og e midt mellom nodene">
      <line x1={20} y1={y} x2={540} y2={y} style={line('ink', { strokeWidth: 1.5 })} />
      <line x1={40} y1={y - 30} x2={40} y2={y + 30} style={line('ink', { strokeWidth: 3 })} />
      <line x1={500} y1={y - 30} x2={500} y2={y + 30} style={line('ink', { strokeWidth: 3 })} />
      <Label x={40} y={y - 36} t="ink" size={13}>V</Label>
      <Label x={500} y={y - 36} t="ink" size={13}>H</Label>
      <rect x={200} y={y - 22} width={120} height={44} style={{ fill: tint('var-a', 14), stroke: 'none' }} />
      {[200, 320].map((f, k) => (
        <g key={f}><line x1={f} y1={y - 26} x2={f} y2={y + 26} style={line('ink', { strokeWidth: 1.5, strokeDasharray: '4 3' })} />
          <Label x={f} y={y - 32} t="ink" size={13}>{k ? 'e' : 'w'}</Label></g>
      ))}
      {[90, 440].map((f) => <line key={f} x1={f} y1={y - 18} x2={f} y2={y + 18} style={line('muted', { strokeWidth: 1, strokeDasharray: '4 3' })} />)}
      {[[140, 'W'], [260, 'P'], [380, 'E']].map(([x, l]) => (
        <g key={l}><circle cx={x} cy={y} r={7} style={{ fill: tone('var-a') }} /><Label x={x} y={y + 22} t="var-a" size={13}>{l}</Label></g>
      ))}
      {[[140, 260, 'δx_WP', 112], [260, 380, 'δx_PE', 112], [200, 320, 'δx = δx_we', 146]].map(([a, b, l, yy]) => (
        <g key={l}><line x1={a} y1={yy - 10} x2={b} y2={yy - 10} style={line('muted', { strokeWidth: 1 })} />
          <line x1={a} y1={yy - 15} x2={a} y2={yy - 5} style={line('muted', { strokeWidth: 1 })} /><line x1={b} y1={yy - 15} x2={b} y2={yy - 5} style={line('muted', { strokeWidth: 1 })} />
          <Label x={(a + b) / 2} y={yy + 6} t="ink" size={11}>{l}</Label></g>
      ))}
    </Svg>
  )
}

// ---- Visual 3: telescoping sum ------------------------------------------------------------------------
function Telescope() {
  const n = 5, x0 = 40, w = 96, y = 60
  return (
    <Svg w={560} h={130} label="Celler på rad: hver indre flate har +F til venstre og −F til høyre, bare F_e,N og F_w,1 står igjen">
      {Array.from({ length: n }, (_, j) => (
        <rect key={j} x={x0 + j * w} y={y - 24} width={w} height={48} style={{ fill: tint('muted', 10), stroke: tone('ink'), strokeWidth: 1.5 }} />
      ))}
      {Array.from({ length: n + 1 }, (_, k) => {
        const fx = x0 + k * w
        if (k === 0) return <Label key={k} x={fx + 4} y={y + 44} t="var-e" anchor="start" size={12}>−F_w,1</Label>
        if (k === n) return <Label key={k} x={fx - 4} y={y + 44} t="var-e" anchor="end" size={12}>+F_e,N</Label>
        return (
          <g key={k}>
            <Label x={fx - 6} y={y - 30} t="muted" anchor="end" size={11}>+F</Label>
            <Label x={fx + 6} y={y - 30} t="muted" anchor="start" size={11}>−F</Label>
            <line x1={fx - 26} y1={y - 34} x2={fx + 26} y2={y - 34} style={line('muted', { strokeWidth: 1 })} />
          </g>
        )
      })}
      {Array.from({ length: n }, (_, j) => <Label key={j} x={x0 + j * w + w / 2} y={y + 5} t="ink" size={12}>{`S̃${'₁₂₃₄₅'[j]}`}</Label>)}
    </Svg>
  )
}

const TRI = String.raw`\begin{bmatrix}a_{P,1}&-a_{E,1}&&&\\-a_{W,2}&a_{P,2}&-a_{E,2}&&\\&\ddots&\ddots&\ddots&\\&&-a_{W,N-1}&a_{P,N-1}&-a_{E,N-1}\\&&&-a_{W,N}&a_{P,N}\end{bmatrix}\begin{bmatrix}\phi_1\\\phi_2\\\vdots\\\phi_{N-1}\\\phi_N\end{bmatrix}=\begin{bmatrix}S_{u,1}\\S_{u,2}\\\vdots\\S_{u,N-1}\\S_{u,N}\end{bmatrix}`

// ---- Interactive: non-uniform grid -----------------------------------------------------------------------
function NonUniform() {
  const [x1, setX1] = useState(0.2)
  const [x2, setX2] = useState(0.6)
  const [x3, setX3] = useState(0.8)
  const xs = [0, x1, x2, x3, 1]
  const ok = 0 < x1 && x1 < x2 && x2 < x3 && x3 < 1
  // coefficients for inner nodes 1..3
  const rows = [1, 2, 3].map((i) => { const aW = 1 / (xs[i] - xs[i - 1]), aE = 1 / (xs[i + 1] - xs[i]); return { aW, aE, aP: aW + aE } })
  // solve 3x3 tridiagonal: aP φi − aW φ(i−1) − aE φ(i+1) = 0, φ0 = 0, φ4 = 10
  let phi = [0, NaN, NaN, NaN, 10]
  if (ok) {
    const a = rows.map((r) => -r.aW), d = rows.map((r) => r.aP), c = rows.map((r) => -r.aE), b = [0, 0, rows[2].aE * 10]
    for (let i = 1; i < 3; i++) { const m = a[i] / d[i - 1]; d[i] -= m * c[i - 1]; b[i] -= m * b[i - 1] }
    const s = Array(3); s[2] = b[2] / d[2]
    for (let i = 1; i >= 0; i--) s[i] = (b[i] - c[i] * s[i + 1]) / d[i]
    phi = [0, ...s, 10]
  }
  const flux = [0, 1, 2, 3].map((k) => (phi[k + 1] - phi[k]) / (xs[k + 1] - xs[k]))
  const F = frame({ xr: [0, 1], yr: [0, 10.5], w: 420, h: 240, pad: 30 })
  const sl = (l, v, set) => (
    <label><span className="plot-param"><M>{l}</M> = <strong>{v.toFixed(2)}</strong></span>
      <input type="range" min={0.02} max={0.98} step={0.01} value={v} onChange={(e) => set(Number(e.target.value))} /></label>
  )
  const td = { padding: '2px 8px', textAlign: 'right' }
  return (
    <Diagram title="Ujevnt gitter: koeffisienter, løsning og fluks"
      caption={String.raw`Noder i $x=0,\ x_1,\ x_2,\ x_3,\ 1$ (start $0.2,\ 0.6,\ 0.8$), $\phi_0=0$, $\phi_4=10$, $\Gamma=A=1$, ingen kilde. Slidere flytter de tre indre nodene (de må stå i rekkefølge). Fluksen $\Gamma A\Delta\phi/\delta x$ er $10$ gjennom hver flate, og $\phi_i=10x_i$ for alle nodeplasseringer.`}
      cite="[Oppsett: Forelsening23.pdf, lysbilde 18, 21. Verdiene er regnet ut i innholdet; se faded example.]">
      <div style={{ width: '100%' }}>
        <div className="plot-controls">{sl('x_1', x1, setX1)}{sl('x_2', x2, setX2)}{sl('x_3', x3, setX3)}</div>
        {!ok && <p style={{ textAlign: 'center' }}><strong>Nodene må ligge i rekkefølge: 0 &lt; x₁ &lt; x₂ &lt; x₃ &lt; 1.</strong></p>}
        <Columns>
          <Svg w={420} h={240} label="Nodeverdiene φ_i og den rette linja 10x">
            <line x1={F.X(0)} y1={F.Y(0)} x2={F.X(1)} y2={F.Y(0)} style={line('muted', { strokeWidth: 1 })} />
            <line x1={F.X(0)} y1={F.Y(0)} x2={F.X(0)} y2={F.Y(10.5)} style={line('muted', { strokeWidth: 1 })} />
            {[0, 0.5, 1].map((x) => <Label key={x} x={F.X(x)} y={F.Y(0) + 16} t="muted" size={11}>{x}</Label>)}
            {[5, 10].map((y) => <Label key={y} x={F.X(0) - 6} y={F.Y(y) + 4} t="muted" anchor="end" size={11}>{y}</Label>)}
            <line x1={F.X(0)} y1={F.Y(0)} x2={F.X(1)} y2={F.Y(10)} style={line('ink', { strokeWidth: 1, strokeDasharray: '4 3' })} />
            {ok && phi.map((p, i) => (
              <g key={i}><circle cx={F.X(xs[i])} cy={F.Y(p)} r={5.5} style={{ fill: i === 0 || i === 4 ? tone('ink') : tone('var-a') }} />
                {i > 0 && i < 4 && <Label x={F.X(xs[i]) - 8} y={F.Y(p) - 8} t="var-a" anchor="end" size={11}>{p.toFixed(2)}</Label>}</g>
            ))}
            {ok && [0, 1, 2, 3].map((k) => <Label key={k} x={F.X((xs[k] + xs[k + 1]) / 2)} y={F.Y(0) - 8} t="var-e" size={10}>{`F=${flux[k].toFixed(1)}`}</Label>)}
          </Svg>
          <div style={{ alignSelf: 'center', overflowX: 'auto' }}>
            <table style={{ borderCollapse: 'collapse', fontSize: '0.95em' }}>
              <thead><tr><th style={td}>node</th><th style={td}><M>a_W</M></th><th style={td}><M>a_E</M></th><th style={td}><M>a_P</M></th><th style={td}><M>{String.raw`\va{\phi}`}</M></th></tr></thead>
              <tbody>
                {rows.map((r, k) => (
                  <tr key={k}><td style={td}>{k + 1}</td><td style={td}>{r.aW.toFixed(2)}</td><td style={td}>{r.aE.toFixed(2)}</td><td style={td}>{r.aP.toFixed(2)}</td><td style={td}>{ok ? phi[k + 1].toFixed(3) : '—'}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </Columns>
      </div>
    </Diagram>
  )
}

const C = ({ c }) => <Cite>{c}</Cite>

const FDM_EVM = [
  ['Utgangspunkt', 'Taylor', 'bevaringslov over celle'],
  ['Ukjente', 'punktverdier', 'celleverdier'],
  ['Rand', 'på gitterpunkt', 'på celleflate'],
  ['Bevaring', 'ikke garantert', 'eksakt'],
  ['Geometri', 'helst uniform', 'vilkårlige celler'],
]

export default function Page() {
  const cell = { padding: '4px 12px', borderBottom: '1px solid var(--border)', textAlign: 'left' }
  return (
    <>
      <Section kind="intuition" title="Bevaringsloven eksakt over hver celle">
        <MentalModel>
          <p><T text="Endelige differanser approksimerer likningen punkt for punkt. EVM går tilbake til bevaringsloven i integralform og krever at den holder eksakt over hver celle." /> <C c="[Forelsening23.pdf, lysbilde 3]" /> <T text={String.raw`Du integrerer $\operatorname{div}(\vb{\Gamma}\nabla\va{\phi})+\vc{S}=0$ over et kontrollvolum, og divergenssetningen gjør det om til netto diffusiv fluks ut gjennom overflaten pluss produksjon inni, lik null.`} /> <C c="[IMAX3012.pdf, s. 138; Forelsening23.pdf, lysbilde 6]" /></p>
          <p><T text="I 1D med en boksformet celle bidrar bare øst- og vestflaten, så balansen blir: fluks ut øst − fluks inn vest + kilde = 0." /> <C c="[Forelsening23.pdf, lysbilde 7, 14]" /> <T text={String.raw`For å regne ut fluksene antar du lineær variasjon mellom nodene (sentral differensiering). Det gir $a_P\phi_P=a_W\phi_W+a_E\phi_E+S_u$, én likning per celle, og et tridiagonalt system.`} /> <C c="[Forelsening23.pdf, lysbilde 15–16, 19]" /></p>
          <p><T text={String.raw`Fordi den samme flatefluksen inngår med $+$ i én celle og $-$ i nabocellen, kansellerer de indre bidragene når du summerer alle cellene. Den globale balansen holder derfor eksakt, uansett hvor grovt gitteret er.`} /> <C c="[Forelsening23.pdf, lysbilde 20]" /></p>
        </MentalModel>
      </Section>

      <Section kind="definition" title="Begreper">
        <Columns>
          <Def term="Generell transportlikning" cite="[IMAX3012.pdf, s. 137; Forelsening23.pdf, lysbilde 4]">
            {String.raw`$\frac{\partial(\rho\phi)}{\partial t}+\operatorname{div}(\rho\phi\mathbf{u})=\operatorname{div}(\vb{\Gamma}\nabla\va{\phi})+\vc{S_\phi}$. Den sier: vekstrate + netto strømning ut = vekst fra diffusjon + vekst fra kilder.`}
          </Def>
          <Def term="Stasjonær ren diffusjon" cite="[IMAX3012.pdf, s. 138; Forelsening23.pdf, lysbilde 5]">
            {String.raw`Fjern de to leddene til venstre, så står du igjen med $\operatorname{div}(\vb{\Gamma}\nabla\va{\phi})+\vc{S_\phi}=0$.`}
          </Def>
        </Columns>
        <Columns>
          <Diagram title="Kontrollvolum med normal" cite="[IMAX3012.pdf, s. 138, Figur 3.1; Forelsening23.pdf, lysbilde 5]"
            caption={String.raw`En boks KV med $\hat{\mathbf{n}}$ ut. I 1D bidrar bare flatene med $\pm\mathbf{i}$ (farget), og de fire andre flatene gir null.`}>
            <KvBox />
          </Diagram>
          <Def term="Kontrollvolum (KV)" cite="[IMAX3012.pdf, s. 138; Forelsening23.pdf, lysbilde 5–6]">
            {String.raw`En delmengde av rommet med overflate og utadrettet normal $\hat{\mathbf{n}}$, vanligvis en boks. Delene er volumer, ikke punkter. Notatene snakker om volum også i 1D og 2D.`}
          </Def>
        </Columns>
        <Diagram title="Noder, flater og celler" cite="[IMAX3012.pdf, s. 139, Figur 3.2–3.3; Forelsening23.pdf, lysbilde 9–10]"
          caption={String.raw`$V$ og $H$ på celleflater, nodene $W$, $P$, $E$ i cellene, flatene $w$ og $e$ midt mellom nodene, og avstandene $\delta x_{WP}$, $\delta x_{PE}$, $\delta x_{we}$.`}>
          <NodesFaces />
        </Diagram>
        <Columns>
          <Def term="Notasjon" cite="[IMAX3012.pdf, s. 139–140; Forelsening23.pdf, lysbilde 10]">
            {String.raw`Store bokstaver $W$, $P$, $E$ er noder, og små bokstaver $w$, $e$ er celleflater. Avstandene heter $\delta x_{WP}$, $\delta x_{PE}$, $\delta x_{wP}$ og $\delta x_{Pe}$, og cellebredden er $\delta x=\delta x_{we}$.`}
          </Def>
          <Def term="Steg 1, rutenett" cite="[IMAX3012.pdf, s. 139; Forelsening23.pdf, lysbilde 11]">
            {String.raw`(a) Plasser noder mellom $V$ og $H$, (b) legg flatene midt mellom nabonodene, (c) fordel nodene slik at randene faller på celleflater.`}
          </Def>
        </Columns>
        <Columns>
          <Def term="Noder først eller flater først" cite="[Forelsening23.pdf, lysbilde 12–13]">
            {String.raw`På et uniformt gitter er de to like. På et ujevnt gitter ligger noden midt i cellen bare når $x_W+x_E=2x_P$. Alle eksemplene i notatene er uniforme.`}
          </Def>
          <Def term="Steg 2, integrer over KV" cite="[IMAX3012.pdf, s. 140; Forelsening23.pdf, lysbilde 14]">
            {String.raw`$(\vb{\Gamma}\vd{A}\,\partial_x\phi)_e-(\vb{\Gamma}\vd{A}\,\partial_x\phi)_w+\vc{\tilde S}=0$. Her er $\vd{A}$ flatearealet og $\vc{\tilde S}$ middelverdien av $S$ ganget med volumet.`}
          </Def>
        </Columns>
        <Columns>
          <Def term="Sentral differensiering" cite="[IMAX3012.pdf, s. 140; Forelsening23.pdf, lysbilde 15]">
            {String.raw`På uniformt gitter er $\Gamma_e=\frac{\Gamma_P+\Gamma_E}{2}$. Fluksene blir $\Gamma_eA_e\frac{\phi_E-\phi_P}{\delta x_{PE}}$ og $\Gamma_wA_w\frac{\phi_P-\phi_W}{\delta x_{WP}}$. Kilden lineariseres som $\vc{\tilde S}=\vc{S_u}+\vc{S_P}\phi_P$.`}
          </Def>
          <Def term="Steg 3" cite="[Forelsening23.pdf, lysbilde 17, 19]">
            {String.raw`Sett opp $a_P\phi_P=a_W\phi_W+a_E\phi_E+S_u$ i hver node. Celler ved randen modifiseres (side 33), og resultatet er et tridiagonalt system.`}
          </Def>
        </Columns>
        <Diagram title="Tridiagonal struktur" cite="[Forelsening23.pdf, lysbilde 19]"
          caption={String.raw`$a_{P,i}$ på diagonalen og $-a_{W,i}$, $-a_{E,i}$ ved siden av. Første og siste rad er ikke trivielle.`}>
          <div style={{ width: '100%', overflowX: 'auto', textAlign: 'center' }}><D>{TRI}</D></div>
        </Diagram>
        <Diagram title="Teleskopsum" cite="[Forelsening23.pdf, lysbilde 20]"
          caption={String.raw`Celler på rad. Hver indre flate har $+F$ til venstre og $-F$ til høyre (strøket over: de kansellerer), og bare $F_{e,N}$ og $F_{w,1}$ står igjen.`}>
          <Telescope />
        </Diagram>
        <Columns>
          <Def term="Teleskopsum" cite="[Forelsening23.pdf, lysbilde 20]">
            {String.raw`$\sum_j(\ve{F_{e,j}}-\ve{F_{w,j}})=\sum_j\vc{\tilde S_j}$ gir $\ve{F_{e,N}}-\ve{F_{w,1}}=\sum_j\vc{\tilde S_j}$.`}
          </Def>
          <div className="def kind-definition">
            <div className="def-term">FDM og EVM sammenlignet</div>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ borderCollapse: 'collapse' }}>
                <thead><tr><th style={cell} /><th style={cell}>FDM</th><th style={cell}>EVM</th></tr></thead>
                <tbody>{FDM_EVM.map(([a, b, c]) => <tr key={a}><th style={cell}>{a}</th><td style={cell}>{b}</td><td style={cell}>{c}</td></tr>)}</tbody>
              </table>
            </div>
            <Cite>[Forelsening23.pdf, lysbilde 22]</Cite>
          </div>
        </Columns>
      </Section>

      <Section kind="equation" title="Formler">
        <Gap>notatene gir ingen generelle enheter i EVM-avsnittet.</Gap>
        <Eq id="balanse" />
        <Eq id="balanse1d" />
        <Eq id="diskret" />
        <NonUniform />
      </Section>

      <Section kind="example" title="Eksempler">
        <Example
          title={String.raw`V2026-feb oppgave 5: les EVM-koden for $\frac{d}{dx}(k\frac{d\phi}{dx})+S=0$`}
          cite="[26KontFebruar_IMAx3012.pdf, s. 4; 26KontFebruar_IMAx3012_LF.pdf, s. 4]"
          given="Koden har m=5, x=np.random.rand(m+2)*0.5, sortert, med x[0]=0 og x[-1]=0.5. Videre er kA=10, dx=x[1:]-x[:-1], a=100, b=500. Matrisen L bygges av 1/dx-diagonaler, og F[0]=kA/dx[0]*a, F[-1]=kA/dx[-1]*b."
          steps={[
            { title: 'Rutenett', body: String.raw`$m+2=7$ punkter, der første og siste settes til randene 0 og 0.5. Det gir 5 indre noder, altså **5 kontrollvolumer**, ikke 5+2.` },
            { title: 'dx og kA', body: String.raw`$dx$ avhenger av nodeplasseringen og er ikke konstant 0.1. kA=10 betyr $k\cdot A=10$, så $k=10$ bare hvis $A=1$, og det vet vi ikke.` },
            { title: 'Randverdier', body: String.raw`Randverdiene kommer inn via F[0] og F[-1] med a=100 og b=500, så $T_V=100$ og $T_H=500$.` },
            { title: 'Kilde', body: String.raw`F er null for de indre nodene, så $S=0$.` },
          ]}
          result={String.raw`**Svar:** 5 kontrollvolumer, $T_V=100$, $T_H=500$, $S=0$.`}
        />
        <Trap title="Feil i kilden" cite="[26KontFebruar_IMAx3012_LF.pdf, s. 4; 26KontFebruar_IMAx3012.pdf, s. 4]">
          {String.raw`LF lister alternativ d) som «$T_V=100$, $T_H=100$, $S=kA\cdot dx$». Selve eksamen har $T_H=500$ i det alternativet. Det endrer ikke svaret.`}
        </Trap>
        <FadedExample
          title={String.raw`Ujevnt gitter: noder i $x=0,\ 0.2,\ 0.6,\ 0.8,\ 1.0$, $\phi_0=0$, $\phi_4=10$, $\Gamma=A=1$, ingen kilde. Finn $\phi_1,\phi_2,\phi_3$.`}
          cite="[Forelsening23.pdf, lysbilde 18–19, 21. Oppgaven er uten fasit; svarene er regnet ut her og kontrollert ved innsetting.]"
          steps={[
            { body: String.raw`Hva er $\delta x_{WP}$ og $\delta x_{PE}$ for hver indre node? Svar: node 1 har 0.2 og 0.4, node 2 har 0.4 og 0.2, node 3 har 0.2 og 0.2.`, hidden: true },
            { body: String.raw`Regn ut $a_W$, $a_E$ og $a_P$. Svar: node 1 har $(5,\ 2.5,\ 7.5)$, node 2 har $(2.5,\ 5,\ 7.5)$, node 3 har $(5,\ 5,\ 10)$.`, hidden: true },
            { body: String.raw`Sett opp systemet. Svar: $7.5\phi_1=2.5\phi_2$, $7.5\phi_2=2.5\phi_1+5\phi_3$, $10\phi_3=5\phi_2+50$.`, hidden: true },
            { body: String.raw`Løs og regn ut fluksene. Svar: $\phi=(2,\ 6,\ 8)$, altså $10x$, som er eksakt. Fluksen er $10$ gjennom alle fire flatene, slik bevaring krever.`, hidden: true },
          ]}
        />
      </Section>

      <Section kind="trap" title="Eksamensfeller">
        <Trap title="Antall kontrollvolumer" cite="[26KontFebruar_IMAx3012_LF.pdf, s. 4]">
          Randnodene er ikke egne KV. 5 indre noder betyr 5 KV, ikke 5+2.
        </Trap>
        <Trap title="kA er ikke k" cite="[26KontFebruar_IMAx3012_LF.pdf, s. 4]">
          {String.raw`Koden lagrer produktet $k\cdot A$.`}
        </Trap>
        <Trap title="aW og aE bruker nodeavstand, ikke cellebredde" cite="[Forelsening23.pdf, lysbilde 16, 23]">
          {String.raw`$a_W=\Gamma A/\delta x_{WP}$. På et ujevnt gitter er $\delta x_{WP}\neq\delta x_{we}$.`}
        </Trap>
        <Trap title={String.raw`Fortegnet på $S_P$`} cite="[Forelsening23.pdf, lysbilde 24]">
          {String.raw`$a_P=a_W+a_E-S_P$. Med $S_P<0$, for eksempel $S=-\alpha(\phi-\phi_\infty)$, blir $a_P$ større, og det er bra for løsbarheten.`}
        </Trap>
        <Trap title="Randverdien sitter ikke i en node" cite="[Forelsening23.pdf, lysbilde 11]">
          I EVM ligger randen på en celleflate, en halv celle fra randnoden. Det krever egen behandling (side 33).
        </Trap>
      </Section>
    </>
  )
}
