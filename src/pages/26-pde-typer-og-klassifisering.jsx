import { useState } from 'react'
import {
  Section, MentalModel, Def, Eq, Example, FadedExample, Trap, Gap, Columns, Cite,
  Diagram, Svg, Arrow, Label, M, T, tone,
} from '../components'

// Variable colors (one role each, the whole page):
//   a = a (koeffisient foran u_xy)   b = b (koeffisient foran u_yy)   c = c (bølgefart)
//   d = κ (diffusivitet)   e = f (kilde/sluk)   f = λ (Helmholtz-konstant)

export const meta = {
  title: 'PDE – definisjon, orden, linearitet og klassifisering (elliptisk/parabolsk/hyperbolsk)',
  topic: 'pde',
  examWeight: {
    level: 'medium',
    note: 'Flervalg i alle sett: sjekk om en funksjon løser en PDE (H2025 9, V2026-mai 8) eller finn f i Poisson (V2026-feb 9, Prøve 12). Prøve 13 er initialverdiproblem for bølgeligningen. Ren klassifisering etter a²−4b er ikke gitt direkte på noen av de fire settene, men står i notater og forelesning.',
  },
  // PageLayout renders examTasks as plain text, so math is written in Unicode here.
  examTasks: [
    'H2025 task 9: hvilken funksjon løser u_t = 4u_xx? Svar: (a) e^(−36t) sin(3x). [Høst2025_IMAA3012_LF.pdf, s. 5]',
    'V2026-mai task 8: u_tt − 4u_xx = t sin(x/2). Svar: (a) og (b) er begge riktige. [26Kont_IMAx3012.pdf, s. 8; 26Kont_IMAx3012_LF.pdf, s. 6]',
    'V2026-feb task 9: Poisson, f = 4(x² + 9y² − 1)e^(x² − 3y²). [26KontFebruar_IMAx3012_LF.pdf, s. 9]',
    'Prøve 2025 task 12a: Poisson med u = e^(x² − y²) gir f = 4(x² + y²)e^(x² − y²). [25Prove_IMAx3012_LF.pdf, s. 25]',
    'Prøve 2025 task 13: bølgeligning med f = 2, u(x,0) = sin x og u_t(x,0) = 0. [25Prove_IMAx3012_LF.pdf, s. 27]',
    'V2026-mai task 10: Maxwell er et system av førsteordens lineære PDE-er. Statisk med E = −∇φ gir Poisson. [26Kont_IMAx3012_LF.pdf, s. 7]',
  ],
  buildsOn: ['02-partiellderiverte-og-nivakurver', '18-divergens-curl-laplace'],
  usedIn: ['27-initial-og-randbetingelser', '28-varmeligningen-bevaringslov', '29-differanseformler-dirichlet', '31-varmeligning-semidiskretisering'],
  sources: [
    '[IMAX3012.pdf, s. 118–124]',
    '[Forelsening19.pdf, lysbilde 3–26]',
    '[Høst2025_IMAA3012_LF.pdf, s. 5]',
    '[26KontFebruar_IMAx3012_LF.pdf, s. 9]',
    '[26Kont_IMAx3012.pdf, s. 8]',
    '[26Kont_IMAx3012_LF.pdf, s. 6–7]',
    '[25Prove_IMAx3012_LF.pdf, s. 25, 27]',
  ],
  questions: [
    { id: 'p1', kind: 'pretest',
      q: String.raw`Hva er ordenen til $u_{tt}-c^2u_{xx}+\sin(u)=f(x,t)$, og er den lineær?`,
      a: String.raw`Andre orden. Den er ikke lineær på grunn av $\sin(u)$, men kvasi-lineær fordi den er lineær i de høyeste deriverte. Den er inhomogen. [Forelsening19.pdf, lysbilde 5, 7]` },
    { id: 'p2', kind: 'pretest',
      q: String.raw`Hvilken type er varmeligningen $u_t=\kappa u_{xx}$?`,
      a: String.raw`Parabolsk. Skrevet som $u_{xx}-\tfrac1\kappa u_t=0$ er $a=b=0$, så $a^2-4b=0$. [IMAX3012.pdf, s. 123–124; Forelsening19.pdf, lysbilde 20]` },
    { id: 'p3', kind: 'pretest',
      q: String.raw`Hvordan sjekker du raskest om en gitt $u$ løser en PDE?`,
      a: 'Sett den inn i likningen og se om den er oppfylt. [IMAX3012.pdf, s. 122; Forelsening19.pdf, lysbilde 12]' },
    { id: 't1',
      q: String.raw`Er $u_{xx}+4u_{xy}+4u_{yy}=0$ elliptisk, parabolsk eller hyperbolsk?`,
      a: String.raw`$a=4$ og $b=4$ gir $a^2-4b=16-16=0$, altså parabolsk. [Forelsening19.pdf, lysbilde 25 (oppgave); kriteriet fra lysbilde 19]` },
    { id: 't2',
      q: String.raw`Løser $u=e^{-36t}\sin(3x)$ likningen $u_t=4u_{xx}$?`,
      a: String.raw`Ja. $u_t=-36u$ og $u_{xx}=-9u$, så $4u_{xx}=-36u$. [Høst2025_IMAA3012_LF.pdf, s. 5]` },
    { id: 't3',
      q: String.raw`Hvorfor løser $u=\sinh(y)\sin(x)$ Laplace-likningen?`,
      a: String.raw`$u_{xx}=-u$ og $u_{yy}=+u$, så summen er $0$. [IMAX3012.pdf, s. 122]` },
    { id: 't4',
      q: String.raw`Maxwell-likningene $\nabla\cdot\mathbf{E}=\rho$, $\nabla\times\mathbf{E}=-\mathbf{B}_t$ osv. er et system av hvilken orden?`,
      a: 'Første orden, og lineære. [26Kont_IMAx3012_LF.pdf, s. 7]' },
    { id: 't5',
      q: 'Hvorfor er en generell PDE-løsning «lite nyttig i seg selv»?',
      a: 'Den inneholder vilkårlige funksjoner og gir uendelig mange løsninger. Først initial- og randbetingelser velger ut én. [IMAX3012.pdf, s. 124; Forelsening19.pdf, lysbilde 9]' },
  ],
  equations: [
    {
      id: 'bolge', label: 'Bølgeligningen',
      tex: String.raw`u_{tt}-\vc{c}^2\Delta u=0\qquad(\text{1D: }u_{tt}-\vc{c}^2u_{xx}=0)`,
      vars: [
        { sym: String.raw`\vc{c}`, desc: 'bølgefart', unit: '—' },
        { sym: String.raw`\Delta=\nabla\cdot\nabla`, desc: 'Laplace-operator', unit: '—' },
      ],
      note: 'Typen er hyperbolsk.',
      cite: '[IMAX3012.pdf, s. 120, (3.9)–(3.10); Forelsening19.pdf, lysbilde 14]',
      check: { status: 'verified', note: 'Forelsening19 lysbilde 14 og IMAX3012 (3.9)/(3.10), identisk.' },
    },
    {
      id: 'varme', label: 'Varme-/diffusjonsligningen',
      tex: String.raw`u_t=\vd{\kappa}\Delta u\qquad(\text{1D: }u_t=\vd{\kappa}u_{xx})`,
      vars: [
        { sym: String.raw`\vd{\kappa}`, desc: 'diffusivitetskonstant', unit: '—' },
      ],
      note: 'Typen er parabolsk.',
      cite: '[IMAX3012.pdf, s. 122, (3.17); Forelsening19.pdf, lysbilde 17]',
      check: { status: 'verified', note: String.raw`Forelsening19 lysbilde 17, identisk. IMAX3012 Eks. 3.2 skriver samme likning med $\alpha$ for $\kappa$ (kun notasjon).` },
    },
    {
      id: 'laplace', label: 'Laplace og Poisson',
      tex: String.raw`\Delta u=0,\qquad \Delta u=\ve{f}(x,y,z)`,
      vars: [
        { sym: String.raw`\ve{f}`, desc: 'kilde eller sluk', unit: '—' },
      ],
      note: 'Typen er elliptisk.',
      cite: '[IMAX3012.pdf, s. 122–123, (3.18), (3.20); Forelsening19.pdf, lysbilde 17–18]',
      check: { status: 'verified', note: 'Forelsening19 lysbilde 17–18 og IMAX3012 Eks. 3.3–3.4, identisk.' },
    },
    {
      id: 'helmholtz', label: 'Helmholtz',
      tex: String.raw`\Delta u+\vf{\lambda}u=0`,
      vars: [
        { sym: String.raw`\vf{\lambda}`, desc: 'konstant (separasjonskonstant)', unit: '—' },
      ],
      cite: '[IMAX3012.pdf, s. 123; Forelsening19.pdf, lysbilde 18]',
      check: { status: 'verified', note: 'Forelsening19 lysbilde 18 og IMAX3012 Eks. 3.5, identisk.' },
    },
    {
      id: 'klass', label: 'Klassifiseringskriteriet',
      tex: String.raw`u_{xx}+\va{a}\,u_{xy}+\vb{b}\,u_{yy}=c:\quad \va{a}^2-4\vb{b}\ \begin{cases}<0 & \text{elliptisk}\\ =0 & \text{parabolsk}\\ >0 & \text{hyperbolsk}\end{cases}`,
      vars: [
        { sym: String.raw`\va{a},\vb{b}`, desc: String.raw`koeffisienter etter at $u_{xx}$-koeffisienten er normert til 1`, unit: '—' },
        { sym: 'c', desc: 'alle lavere ordens ledd', unit: '—' },
      ],
      cite: '[IMAX3012.pdf, s. 123, (3.21); Forelsening19.pdf, lysbilde 19]',
      check: { status: 'verified', note: 'Forelsening19 lysbilde 19 og IMAX3012 (3.28), identisk.' },
    },
  ],
}

// ---- helpers ------------------------------------------------------------------------
function frame({ xr, yr, w, h, pad = 30 }) {
  const sx = (w - 2 * pad) / (xr[1] - xr[0]), sy = (h - 2 * pad) / (yr[1] - yr[0])
  return { X: (x) => pad + (x - xr[0]) * sx, Y: (y) => h - pad - (y - yr[0]) * sy, sx, sy, xr, yr, w, h, pad }
}
const line = (t, extra = {}) => ({ fill: 'none', stroke: tone(t), strokeWidth: 2, ...extra })
const samp = (f, a, b, n = 120) => Array.from({ length: n + 1 }, (_, i) => f(a + ((b - a) * i) / n))
const tint = (t, p = 14) => `color-mix(in srgb, ${tone(t)} ${p}%, transparent)`
const path = (F, f, a, b, n) => samp((x) => [F.X(x), F.Y(f(x))], a, b, n).map((p) => p.join(',')).join(' ')
const bump = (x) => Math.exp(-x * x)

function AxesXY({ F, xl = 'x', yl = 'u', t = 'muted' }) {
  const y0 = F.Y(Math.max(F.yr[0], Math.min(F.yr[1], 0))), x0 = F.X(Math.max(F.xr[0], Math.min(F.xr[1], 0)))
  return (
    <g>
      <Arrow x1={F.X(F.xr[0])} y1={y0} x2={F.X(F.xr[1]) + 8} y2={y0} t={t} head={6} />
      <Arrow x1={x0} y1={F.Y(F.yr[0])} x2={x0} y2={F.Y(F.yr[1]) - 8} t={t} head={6} />
      <Label x={F.X(F.xr[1]) + 6} y={y0 + 16} t={t} size={12}>{xl}</Label>
      <Label x={x0 + 8} y={F.Y(F.yr[1]) - 2} t={t} anchor="start" size={12}>{yl}</Label>
    </g>
  )
}

// ---- Visual: three types, three behaviours -------------------------------------------------
function ThreeTypes() {
  const F = frame({ xr: [-5, 5], yr: [0, 1.2], w: 220, h: 150, pad: 16 })
  const G = (s) => (x) => Math.exp(-(x * x) / (s * s)) / s
  return (
    <div style={{ width: '100%' }}>
      <Columns>
        <div style={{ textAlign: 'center' }}>
          <Svg w={220} h={150} label="Hyperbolsk: en puls som går med endelig fart">
            <AxesXY F={F} />
            <polyline points={path(F, (x) => bump(x + 2.5), -5, 5)} style={line('muted', { strokeDasharray: '4 3' })} />
            <polyline points={path(F, (x) => bump(x - 2), -5, 5)} style={line('ink')} />
            <Arrow x1={F.X(-2)} y1={F.Y(1.1)} x2={F.X(1.3)} y2={F.Y(1.1)} t="ink" head={7} />
          </Svg>
          <div><strong>hyperbolsk</strong>: signaler forplanter seg med endelig fart</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <Svg w={220} h={150} label="Parabolsk: en topp som glattes ut">
            <AxesXY F={F} />
            {[0.9, 1.6, 2.6].map((s, i) => <polyline key={s} points={path(F, (x) => 0.95 * G(s)(x) * 0.9 / G(0.9)(0), -5, 5)} style={line(i ? 'muted' : 'ink', { strokeDasharray: i ? '4 3' : undefined })} />)}
          </Svg>
          <div><strong>parabolsk</strong>: alt glattes ut, og det skjer øyeblikkelig overalt</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <Svg w={220} h={150} label="Elliptisk: et område D med u gitt på randen og ingen tid">
            <path d="M40,80 C40,30 110,18 160,34 C205,48 200,110 160,124 C110,140 40,128 40,80 Z" style={{ ...line('ink', { strokeWidth: 3 }), fill: tint('muted', 12) }} />
            <Label x={115} y={84} t="ink" size={15}>D</Label>
            <Label x={185} y={24} t="ink" size={12}>u gitt på ∂D</Label>
          </Svg>
          <div><strong>elliptisk</strong>: ingen tid, en likevektstilstand</div>
        </div>
      </Columns>
    </div>
  )
}

// ---- Visual: travelling waves ---------------------------------------------------------------
function Travelling() {
  const F = frame({ xr: [-5, 5], yr: [0, 1.25], w: 230, h: 150, pad: 16 })
  const T2 = frame({ xr: [-3, 3], yr: [0, 2.2], w: 200, h: 150, pad: 18 })
  return (
    <div style={{ width: '100%' }}>
      <Columns>
        <div style={{ textAlign: 'center' }}>
          <Svg w={230} h={150} label="f(x − ct) skyves mot høyre uten å endre form">
            <AxesXY F={F} />
            <polyline points={path(F, (x) => bump(x + 2), -5, 5)} style={line('muted', { strokeDasharray: '4 3' })} />
            <polyline points={path(F, (x) => bump(x - 2), -5, 5)} style={line('ink')} />
            <Arrow x1={F.X(2.4)} y1={F.Y(1.12)} x2={F.X(4.6)} y2={F.Y(1.12)} t="var-c" head={7} />
            <Label x={F.X(3.5)} y={F.Y(1.12) - 6} t="var-c" size={12}>fart c</Label>
          </Svg>
          <div><M>{String.raw`f(x-\vc{c}t)`}</M> mot høyre</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <Svg w={230} h={150} label="g(x + ct) skyves mot venstre uten å endre form">
            <AxesXY F={F} />
            <polyline points={path(F, (x) => bump(x - 2), -5, 5)} style={line('muted', { strokeDasharray: '4 3' })} />
            <polyline points={path(F, (x) => bump(x + 2), -5, 5)} style={line('ink')} />
            <Arrow x1={F.X(-2.4)} y1={F.Y(1.12)} x2={F.X(-4.6)} y2={F.Y(1.12)} t="var-c" head={7} />
            <Label x={F.X(-3.5)} y={F.Y(1.12) - 6} t="var-c" size={12}>fart c</Label>
          </Svg>
          <div><M>{String.raw`g(x+\vc{c}t)`}</M> mot venstre</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <Svg w={200} h={150} label="I xt-planet: x − ct er konstant langs linjene x = ct + konst">
            <AxesXY F={T2} xl="x" yl="t" />
            {[-2.5, -1.5, -0.5, 0.5].map((k) => <line key={k} x1={T2.X(k)} y1={T2.Y(0)} x2={T2.X(k + 2.2)} y2={T2.Y(2.2)} style={line('var-c', { strokeWidth: 1.5 })} />)}
          </Svg>
          <div><M>{String.raw`x-\vc{c}t=\text{konst}`}</M> langs <M>{String.raw`x=\vc{c}t+\text{konst}`}</M></div>
        </div>
      </Columns>
    </div>
  )
}

// ---- Visual: overview table (cells from the cited slide) -------------------------------------
function Overview() {
  const cell = { padding: '6px 10px', borderBottom: '1px solid var(--border)', verticalAlign: 'top', whiteSpace: 'nowrap' }
  const rows = [
    ['homogen', [String.raw`xu_x+yu_y=0`, String.raw`u_{xx}+u_{yy}=0`], [String.raw`u_{xx}+uu_t=0`], [String.raw`u_{xx}^2-u_{yy}^2=0`]],
    ['inhomogen', [String.raw`xu_x+yu_y=x^2+y^2`], [String.raw`u_{tt}-c^2u_{xx}+\sin u=f`], [String.raw`u_x^2+u_y^2=1`]],
  ]
  return (
    <div style={{ overflowX: 'auto', width: '100%' }}>
      <table style={{ borderCollapse: 'collapse', margin: '0 auto' }}>
        <thead><tr><th style={cell} />{['lineær', 'kvasi-lineær', 'ikke-lineær'].map((h) => <th key={h} style={cell}>{h}</th>)}</tr></thead>
        <tbody>
          {rows.map(([h, ...cols]) => (
            <tr key={h}><th style={cell}>{h}</th>{cols.map((c, i) => <td key={i} style={cell}>{c.map((e) => <div key={e}><M>{e}</M></div>)}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// ---- Interactive (i): classifier in the (a, b)-plane --------------------------------------------
function Classifier() {
  const [a, setA] = useState(4)
  const [b, setB] = useState(4)
  const F = frame({ xr: [-4.4, 4.4], yr: [-4.4, 4.4], w: 320, h: 320, pad: 18 })
  const D = a * a - 4 * b
  const type = Math.abs(D) < 1e-9 ? 'parabolsk' : D < 0 ? 'elliptisk' : 'hyperbolsk'
  const par = samp((x) => [F.X(x), F.Y((x * x) / 4)], -4.2, 4.2, 80)
  const pstr = par.map((p) => p.join(',')).join(' ')
  const above = `${pstr} ${F.X(4.2)},${F.Y(4.4)} ${F.X(-4.2)},${F.Y(4.4)}`
  const below = `${pstr} ${F.X(4.2)},${F.Y(-4.4)} ${F.X(-4.2)},${F.Y(-4.4)}`
  const presets = [
    [4, 4, String.raw`u_{xx}+4u_{xy}+4u_{yy}=0`],
    [1, -2, String.raw`u_{xx}+u_{xy}-2u_{yy}=0`],
    [1, 1, String.raw`u_{xx}+u_{xy}+u_{yy}=0`],
  ]
  const slider = (sym, v, set, t) => (
    <label><span className="plot-param"><M>{`\\${t}{${sym}}`}</M> = <strong>{v.toFixed(2)}</strong></span>
      <input type="range" min={-4} max={4} step={0.25} value={v} onChange={(e) => set(Number(e.target.value))} /></label>
  )
  return (
    <Diagram title="Klassifiseringskart og klassifiserer"
      caption={String.raw`For $u_{xx}+a\,u_{xy}+b\,u_{yy}=c$: parabelen $b=a^2/4$ er parabolsk, området over er elliptisk og området under er hyperbolsk. Laplace ligger i $(0,1)$, varme i $(0,0)$ og bølge i $(0,-1/c^2)$ (et sted på den negative $b$-aksen). Slidere $a,b\in[-4,4]$. Forhåndsvalgene er forelesningens øvingslikninger.`}
      cite="[Forelsening19.pdf, lysbilde 19–20, 25]">
      <div style={{ width: '100%' }}>
        <div style={{ marginBottom: 8 }}>
          {presets.map(([pa, pb, tex]) => (
            <button key={tex} type="button" onClick={() => { setA(pa); setB(pb) }} aria-pressed={a === pa && b === pb}
              style={{ padding: '4px 10px', marginRight: 6, marginBottom: 4, borderRadius: 6, border: '1px solid var(--border)', background: a === pa && b === pb ? tint('muted', 18) : 'transparent', color: 'inherit', cursor: 'pointer' }}>
              <M>{tex}</M>
            </button>
          ))}
        </div>
        <div className="plot-controls">
          {slider('a', a, setA, 'va')}
          {slider('b', b, setB, 'vb')}
        </div>
        <Columns>
          <Svg w={320} h={320} label="(a, b)-planet med parabelen b = a²/4, elliptisk over og hyperbolsk under">
            <polygon points={above} style={{ fill: tint('muted', 8), stroke: 'none' }} />
            <polygon points={below} style={{ fill: tint('muted', 24), stroke: 'none' }} />
            <Arrow x1={F.X(-4.4)} y1={F.Y(0)} x2={F.X(4.4)} y2={F.Y(0)} t="muted" head={6} />
            <Arrow x1={F.X(0)} y1={F.Y(-4.4)} x2={F.X(0)} y2={F.Y(4.4)} t="muted" head={6} />
            <Label x={F.X(4.3)} y={F.Y(0) + 16} t="var-a" size={13}>a</Label>
            <Label x={F.X(0) + 10} y={F.Y(4.3)} t="var-b" anchor="start" size={13}>b</Label>
            <polyline points={pstr} style={line('ink', { strokeWidth: 2.5 })} />
            <Label x={F.X(-2.4)} y={F.Y(3.4)} t="ink" size={13}>elliptisk</Label>
            <Label x={F.X(2.6)} y={F.Y(-2.4)} t="ink" size={13}>hyperbolsk</Label>
            <line x1={F.X(2.4)} y1={F.Y(1.44)} x2={F.X(2.9)} y2={F.Y(0.9)} style={line('ink', { strokeWidth: 1 })} />
            <Label x={F.X(2.9)} y={F.Y(0.9) + 12} t="ink" size={12}>parabolsk</Label>
            <line x1={F.X(0)} y1={F.Y(-0.15)} x2={F.X(0)} y2={F.Y(-4.2)} style={line('ink', { strokeWidth: 4, opacity: 0.35 })} />
            {[[0, 1, 'Laplace'], [0, 0, 'varme']].map(([x, y, l]) => (
              <g key={l}><circle cx={F.X(x)} cy={F.Y(y)} r={4} style={{ fill: tone('ink') }} /><Label x={F.X(x) + (y ? -8 : 8)} y={F.Y(y) + (y ? -6 : 16)} t="ink" anchor={y ? 'end' : 'start'} size={12}>{l}</Label></g>
            ))}
            <Label x={F.X(0) - 8} y={F.Y(-3)} t="ink" anchor="end" size={12}>bølge: (0, −1/c²)</Label>
            <circle cx={F.X(a)} cy={F.Y(b)} r={7} style={{ fill: 'var(--bg)', stroke: tone('ink'), strokeWidth: 3 }} />
          </Svg>
          <div style={{ alignSelf: 'center', textAlign: 'center' }}>
            <p><M>{String.raw`u_{xx}${a >= 0 ? '+' : ''}\va{${a}}\,u_{xy}${b >= 0 ? '+' : ''}\vb{${b}}\,u_{yy}=c`}</M></p>
            <p><M>{String.raw`\va{a}^2-4\vb{b}=${a * a}-4\cdot(${b})=${D}`}</M></p>
            <p style={{ fontSize: '1.2em' }}><strong>{type}</strong></p>
          </div>
        </Columns>
      </div>
    </Diagram>
  )
}

// ---- Interactive (ii): d'Alembert -------------------------------------------------------------
function DAlembert() {
  const [c, setC] = useState(1)
  const [t, setT] = useState(1)
  const F = frame({ xr: [-10, 10], yr: [-0.1, 1.15], w: 620, h: 220, pad: 22 })
  const u = (x) => 0.5 * (bump(x - c * t) + bump(x + c * t))
  return (
    <Diagram title="d'Alembert: én bølgetopp deler seg i to"
      caption={String.raw`$u(x,t)=\tfrac12[\varphi(x-ct)+\varphi(x+ct)]$ med én bølgetopp $\varphi$ (stiplet: $\varphi$ ved $t=0$). Halvdelene går hver sin vei med fart $c$. Slidere $c\in[0.5,3]$ og $t\in[0,3]$.`}
      cite="[Forelsening19.pdf, lysbilde 26]">
      <div style={{ width: '100%' }}>
        <div className="plot-controls">
          <label><span className="plot-param"><M>{String.raw`\vc{c}`}</M> = <strong>{c.toFixed(2)}</strong></span>
            <input type="range" min={0.5} max={3} step={0.05} value={c} onChange={(e) => setC(Number(e.target.value))} /></label>
          <label><span className="plot-param"><M>t</M> = <strong>{t.toFixed(2)}</strong></span>
            <input type="range" min={0} max={3} step={0.05} value={t} onChange={(e) => setT(Number(e.target.value))} /></label>
        </div>
        <Svg w={620} h={220} label="u(x,t) som summen av to halve bølgetopper som går hver sin vei">
          <AxesXY F={F} />
          <polyline points={path(F, bump, -10, 10, 300)} style={line('muted', { strokeDasharray: '4 3' })} />
          <polyline points={path(F, u, -10, 10, 300)} style={line('ink', { strokeWidth: 2.5 })} />
          {c * t > 1.2 && <>
            <Arrow x1={F.X(c * t)} y1={F.Y(0.62)} x2={F.X(c * t + 1.6)} y2={F.Y(0.62)} t="var-c" head={7} />
            <Arrow x1={F.X(-c * t)} y1={F.Y(0.62)} x2={F.X(-c * t - 1.6)} y2={F.Y(0.62)} t="var-c" head={7} />
            <Label x={F.X(c * t)} y={F.Y(0.62) - 8} t="var-c" size={12}>x = ct</Label>
            <Label x={F.X(-c * t)} y={F.Y(0.62) - 8} t="var-c" size={12}>x = −ct</Label>
          </>}
        </Svg>
      </div>
    </Diagram>
  )
}

const C = ({ c }) => <Cite>{c}</Cite>

export default function Page() {
  return (
    <>
      <Section kind="intuition" title="Vilkårlige funksjoner, tre typer">
        <MentalModel>
          <p><T text="En PDE er en relasjon mellom en ukjent funksjon av flere variabler og dens partiellderiverte." /> <C c="[Forelsening19.pdf, lysbilde 4]" /> <T text={String.raw`Den store forskjellen fra ODE-er er at den generelle løsningen inneholder vilkårlige funksjoner, ikke bare konstanter. For eksempel gir $u_{xy}=0$ løsningen $u=f(x)+g(y)$. Derfor trenger du initial- og randbetingelser for å plukke ut én løsning.`} /> <C c="[IMAX3012.pdf, s. 119–120; Forelsening19.pdf, lysbilde 8–9]" /></p>
          <p><T text="Kurset løser ikke PDE-er analytisk. Det beskriver hvordan de oppstår, lærer deg å kjenne igjen typene, og løser dem numerisk." /> <C c="[Forelsening19.pdf, lysbilde 3; IMAX3012.pdf, s. 122]" /></p>
          <p><T text="Klassifiseringen av andreordens likninger (elliptisk/parabolsk/hyperbolsk) har praktisk betydning, fordi en metode som virker for én klasse, ikke nødvendigvis virker for de andre." /> <C c="[IMAX3012.pdf, s. 123; Forelsening19.pdf, lysbilde 19]" /> <T text="De tre typene har hver sin fysiske signatur: hyperbolske signaler går med endelig fart, parabolske utjevnes øyeblikkelig overalt, og elliptiske er likevektstilstander uten tid." /> <C c="[Forelsening19.pdf, lysbilde 20]" /></p>
        </MentalModel>
      </Section>

      <Section kind="definition" title="Begreper">
        <Diagram title="Tre typer, tre oppførsler" cite="[Forelsening19.pdf, lysbilde 20]"
          caption="Hyperbolsk: puls som går med endelig fart. Parabolsk: topp som glattes ut. Elliptisk: område med u gitt på ∂D og ingen tid.">
          <ThreeTypes />
        </Diagram>
        <Columns>
          <Def term="PDE" cite="[Forelsening19.pdf, lysbilde 4]">
            {String.raw`$F(x,y,u,u_x,u_y,u_{xx},u_{xy},u_{yy},\dots)=0$. En løsning må være tilstrekkelig deriverbar og oppfylle likningen.`}
          </Def>
          <div>
            <Def term="Orden" cite="[Forelsening19.pdf, lysbilde 4]">
              Den høyeste ordenen av deriverte som opptrer.
            </Def>
            <Def term="Notasjon" cite="[Forelsening19.pdf, lysbilde 5]">
              {String.raw`$u_x=\partial u/\partial x$ og $u_{xy}=\partial^2u/\partial y\,\partial x$.`}
            </Def>
          </div>
        </Columns>
        <Columns>
          <Def term="Lineær" cite="[IMAX3012.pdf, s. 119; Forelsening19.pdf, lysbilde 6 (Def. 3.1)]">
            Lineær i u og alle dens deriverte, med koeffisienter som bare avhenger av de uavhengige variablene.
          </Def>
          <Def term="Kvasi-lineær" cite="[IMAX3012.pdf, s. 119; Forelsening19.pdf, lysbilde 6]">
            Lineær i de høyeste ordens deriverte.
          </Def>
          <Def term="Homogen/inhomogen" cite="[IMAX3012.pdf, s. 119; Forelsening19.pdf, lysbilde 6]">
            {String.raw`Flytt alle ledd som bare avhenger av de uavhengige variablene til høyre side som $\ve{f}(x,y,\dots)$. Er $f\equiv0$, er likningen homogen, ellers inhomogen.`}
          </Def>
        </Columns>
        <Diagram title="Oversiktstabell" cite="[Forelsening19.pdf, lysbilde 7; IMAX3012.pdf, s. 119, Tabell 3.1]"
          caption="Lineær/kvasi-lineær/ikke-lineær × homogen/inhomogen, med eksempler.">
          <Overview />
        </Diagram>
        <Columns>
          <Def term="Generell løsning (Def. 3.2)" cite="[IMAX3012.pdf, s. 119–120; Forelsening19.pdf, lysbilde 8]">
            {String.raw`Inneholder vilkårlige funksjoner. For $u_{xy}=0$ er den $u=f(x)+g(y)$.`}
          </Def>
          <Def term="Bølgeligningens generelle løsning" cite="[IMAX3012.pdf, s. 120; Forelsening19.pdf, lysbilde 10–11]">
            {String.raw`$u=f(x-\vc{c}t)+g(x+\vc{c}t)$ for vilkårlige $C^2$-funksjoner. $f$ flyttes mot høyre og $g$ mot venstre med fart $\vc{c}$, uten å endre form.`}
          </Def>
        </Columns>
        <Diagram title="Vandrebølger" cite="[Forelsening19.pdf, lysbilde 11]"
          caption={String.raw`$f(x-ct)$ skyves mot høyre og $g(x+ct)$ mot venstre. Formen er uendret, og $x-ct$ er konstant langs $x=ct+\text{konst}$.`}>
          <Travelling />
        </Diagram>
        <Columns>
          <Def term="De klassiske likningene" cite="[IMAX3012.pdf, s. 120–123; Forelsening19.pdf, lysbilde 14–18]">
            {String.raw`Bølge $u_{tt}-\vc{c}^2\Delta u=0$, varme $u_t=\vd{\kappa}\Delta u$, Laplace $\Delta u=0$, Poisson $\Delta u=\ve{f}$ (kilde eller sluk), Helmholtz $\Delta u+\vf{\lambda} u=0$.`}
          </Def>
          <Def term="Klassifisering" cite="[IMAX3012.pdf, s. 123 (fotnote b); Forelsening19.pdf, lysbilde 19]">
            {String.raw`For $u_{xx}+\va{a}\,u_{xy}+\vb{b}\,u_{yy}=c$, med $a,b,c$ som funksjoner av $(x,y,u,u_x,u_y)$, er likningen elliptisk hvis $a^2-4b<0$, parabolsk hvis $=0$ og hyperbolsk hvis $>0$. Typen kan variere fra punkt til punkt.`}
          </Def>
        </Columns>
        <Def term="Bølgeligning fra Maxwell" cite="[IMAX3012.pdf, s. 121; Forelsening19.pdf, lysbilde 15–16]">
          {String.raw`Uten kilder og i vakuum gir $\nabla\times(\nabla\times\cdot)$ og identiteten $\nabla\times(\nabla\times\mathbf{V})=\nabla(\nabla\cdot\mathbf{V})-\nabla^2\mathbf{V}$ at $\frac{1}{c_0^2}\mathbf{E}_{tt}-\nabla^2\mathbf{E}=0$, med $c_0=1/\sqrt{\mu_0\varepsilon_0}$.`}
        </Def>
      </Section>

      <Section kind="equation" title="Formler">
        <Gap>kursmaterialet gir ingen enheter for c, κ eller λ i dette kapitlet, bortsett fra c₀ i m/s.</Gap>
        <Eq id="bolge" />
        <DAlembert />
        <Eq id="varme" />
        <Eq id="laplace" />
        <Eq id="helmholtz" />
        <Eq id="klass" />
        <Classifier />
      </Section>

      <Section kind="example" title="Eksempler">
        <Example
          title={String.raw`V2026-feb oppgave 9: finn $f$ slik at $u=e^{x^2-3y^2}$ løser $u_{xx}+u_{yy}=f$`}
          cite="[26KontFebruar_IMAx3012_LF.pdf, s. 9]"
          steps={[
            { title: 'Førstederiverte', body: String.raw`$u_x=2x\,e^{x^2-3y^2}$ og $u_y=-6y\,e^{x^2-3y^2}$.` },
            { title: 'Andrederiverte', body: String.raw`Med produktregelen: $u_{xx}=(2+4x^2)e^{x^2-3y^2}$ og $u_{yy}=(-6+36y^2)e^{x^2-3y^2}$.` },
            { title: 'Summer', body: String.raw`$\ve{f}=(4x^2+36y^2-4)e^{x^2-3y^2}=4(x^2+9y^2-1)e^{x^2-3y^2}$, alternativ (a).` },
          ]}
        />
        <Trap title="Feil i kilden" cite="[26KontFebruar_IMAx3012_LF.pdf, s. 9]">
          {String.raw`LF skriver $u_x=2xe^{x^2-y^2}$. Eksponenten skal være $x^2-3y^2$, og resten av regningen bruker riktig eksponent.`}
        </Trap>
        <FadedExample
          title={String.raw`Prøve 2025 oppgave 13: finn $f$ slik at $u=\cos(ct)\sin(x)+t^2$ løser $u_{tt}-c^2u_{xx}=f$, og angi initialbetingelser`}
          cite="[25Prove_IMAx3012_LF.pdf, s. 27]"
          steps={[
            { body: String.raw`Hva er $u_{tt}$? Svar: $u_t=-c\sin(ct)\sin x+2t$, så $u_{tt}=-c^2\cos(ct)\sin x+2$.`, hidden: true },
            { body: String.raw`Hva er $u_{xx}$? Svar: $-\cos(ct)\sin x$.`, hidden: true },
            { body: String.raw`Hva blir $f$? Svar: $(-c^2\cos(ct)\sin x+2)-c^2(-\cos(ct)\sin x)=2$.`, hidden: true },
            { body: String.raw`Hva er $u(x,0)$ og $u_t(x,0)$? Svar: $u(x,0)=\sin x$ og $u_t(x,0)=-c\cdot0\cdot\sin x+0=0$.`, hidden: true },
          ]}
        />
      </Section>

      <Section kind="trap" title="Eksamensfeller">
        <Trap title="To riktige svar" cite="[26Kont_IMAx3012.pdf, s. 8; 26Kont_IMAx3012_LF.pdf, s. 6]">
          {String.raw`På V2026-mai 8 ($u_{tt}-4u_{xx}=t\sin(x/2)$) er både $\sin(\tfrac x2)(t-\sin t)$ og $t\sin(\tfrac x2)$ løsninger. LF: «Her har vi bommet litt … to riktige svar». Sjekk alle alternativene, ikke stopp ved første treff.`}
        </Trap>
        <Trap title={String.raw`Feil i kjerneregelen ved $e^{\dots}$`} cite="[26KontFebruar_IMAx3012_LF.pdf, s. 9]">
          {String.raw`$\partial_y e^{x^2-3y^2}$ gir faktoren $-6y$, ikke $-2y$. Selv LF skrev feil eksponent.`}
        </Trap>
        <Trap title="Klassifisering uten normering" cite="[Forelsening19.pdf, lysbilde 20; IMAX3012.pdf, s. 123]">
          {String.raw`Skriv likningen slik at $u_{xx}$ har koeffisient 1 før du leser av $\va{a}$ og $\vb{b}$. Bølgeligningen blir $u_{xx}-\tfrac{1}{c^2}u_{tt}=0$, så $\vb{b}=-1/c^2$.`}
        </Trap>
        <Trap title="Varmeligningen feilklassifisert" cite="[IMAX3012.pdf, s. 123–124]">
          {String.raw`$u_t$ er førsteordens og havner i $c$, ikke i $\vb{b}$. Derfor er $a=b=0$ og likningen parabolsk.`}
        </Trap>
        <Trap title="Lineær kontra kvasi-lineær" cite="[Forelsening19.pdf, lysbilde 5–7]">
          {String.raw`$u\,u_x+u_t=u$ er ikke lineær. Koeffisienten foran $u_x$ avhenger av $u$.`}
        </Trap>
      </Section>
    </>
  )
}
