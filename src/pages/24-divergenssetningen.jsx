import { useState } from 'react'
import {
  Section, MentalModel, Def, Eq, Example, FadedExample, Trap, Gap, Columns, Cite,
  Diagram, Svg, Arrow, Label, M, T, tone,
} from '../components'

// Variable colors (one role each, the whole page):
//   a = S = ∂V (randflaten)   b = F (feltet)   c = V (volumet)   d = n̂ (normalen ut)   e = div F (kildetetthet)

export const meta = {
  title: "Divergenssetningen (Gauss' teorem) – lukking, gradientversjon og anvendelser",
  topic: 'integralteoremer',
  examWeight: {
    level: 'high',
    note: 'Langsvar i alle fire sett: H2025 13d (Φ2 via Gauss), V2026-feb 12d (S1 via Gauss), V2026-mai 12 (kontroll 135π), Prøve 2025 10 (boks, 225). Brukes i tillegg i alle utledninger av bevaringslover (H2025 10, V2026-feb 10, Prøve 14).',
  },
  // PageLayout renders examTasks as plain text, so math is written in Unicode here.
  examTasks: [
    'H2025 task 13b, d: ∇·F = 6, V = 9π/2, Φ₂ = (36 + 3e)π. [Høst2025_IMAA3012_LF.pdf, s. 13–14]',
    'V2026-feb task 12a–d: V = 8π/3, ∇·G = 3, lokk 16π, kjegleflate −8π. [26KontFebruar_IMAx3012_LF.pdf, s. 15]',
    'V2026-mai task 12: Gauss som kontroll: ∇·F = 3 gir 3 · 45π = 135π = 45π + 0 + 90π. [26Kont_IMAx3012_LF.pdf, s. 10]',
    'Prøve 2025 task 10: boks [0,5]² × [0,3], ∇·F = 3, svar 225. [25Prove_IMAx3012_LF.pdf, s. 21]',
    'H2025 10 / V2026-feb 10 / Prøve 14: Gauss er steget fra integral til lokal form i utledningen av bevaringslover. Se side 28. [Forelesning27.pdf, Løsning 9]',
  ],
  buildsOn: ['09-trippelintegraler-kartesisk', '10-sylinderkoordinater', '18-divergens-curl-laplace', '22-greens-teorem', '23-fluksintegraler-3d'],
  usedIn: ['25-stokes-teorem', '28-varmeligningen-bevaringslov', '32-evm-prinsipp', '35-formelark'],
  sources: [
    '[IMAX3012.pdf, s. 108–114]',
    '[Forelesning16.pdf, lysbilde 3–21]',
    '[Høst2025_IMAA3012_LF.pdf, s. 13–14]',
    '[26KontFebruar_IMAx3012_LF.pdf, s. 15]',
    '[26Kont_IMAx3012_LF.pdf, s. 10]',
    '[25Prove_IMAx3012_LF.pdf, s. 21]',
    '[Forelesning27.pdf, Løsning 9]',
  ],
  questions: [
    { id: 'p1', kind: 'pretest',
      q: 'Hva sier divergenssetningen?',
      a: String.raw`$\iint_S\mathbf{F}\cdot d\mathbf{S}=\iiint_V\operatorname{div}\mathbf{F}\,dV$ for en lukket flate $S=\partial V$ med normal ut av $V$. [IMAX3012.pdf, s. 108; Forelesning16.pdf, lysbilde 4]` },
    { id: 'p2', kind: 'pretest',
      q: 'Flaten din er åpen, for eksempel en paraboloide uten bunn. Kan du fortsatt bruke Gauss?',
      a: String.raw`Ja. Legg på et flatt lokk $L$, bruk Gauss på det lukkede legemet, og trekk fra fluksen gjennom lokket. [Forelesning16.pdf, lysbilde 13]` },
    { id: 'p3', kind: 'pretest',
      q: String.raw`$\mathbf{F}=\mathbf{r}/\|\mathbf{r}\|^3$ har $\operatorname{div}\mathbf{F}=0$. Er fluksen ut av enhetskula da $0$?`,
      a: String.raw`Nei, den er $4\pi$. Origo ligger inni, og der er feltet ikke deriverbart, så teoremet gjelder ikke. [Forelesning16.pdf, lysbilde 9]` },
    { id: 't1',
      q: String.raw`Hva er fluksen av $\mathbf{F}=-\tfrac yz\,\mathbf{i}+\tfrac xz\,\mathbf{j}$ ut av kuben $1\le x\le4$, $2\le y\le5$, $-5\le z\le-2$?`,
      a: String.raw`$\nabla\cdot\mathbf{F}=0$, og $z\neq0$ i kuben, så fluksen er $0$. [IMAX3012.pdf, s. 110; Forelesning16.pdf, lysbilde 7]` },
    { id: 't2',
      q: String.raw`Hva er fluksen av $\mathbf{F}=xy\,\mathbf{i}-\tfrac12y^2\,\mathbf{j}+z\,\mathbf{k}$ ut av området under $z=4-3r^2$, innenfor $r\le1$ og over $z=0$?`,
      a: String.raw`$\operatorname{div}\mathbf{F}=1$, så fluksen er volumet: $\int_0^{2\pi}\int_0^1r(4-3r^2)\,dr\,d\theta=\tfrac52\pi$. [IMAX3012.pdf, s. 110–111; Forelesning16.pdf, lysbilde 8]` },
    { id: 't3',
      q: String.raw`Hvorfor gjelder ikke Gauss for $\mathbf{r}/\|\mathbf{r}\|^3$ over kula med sentrum i origo og radius 3?`,
      a: String.raw`Feltet har ikke kontinuerlige partiellderiverte i origo, som ligger inni. Fluksen blir $4\pi$, ikke $0$. [Forelesning16.pdf, lysbilde 9, 11]` },
    { id: 't4',
      q: String.raw`I en bevaringslov, hvorfor kan du gå fra $\iiint_{\Omega_0}(c_t+\nabla\cdot\mathbf{J}-r)\,dV=0$ til at integranden er $0$?`,
      a: String.raw`$\Omega_0$ er vilkårlig. Var integranden positiv i et punkt, kunne du valgt en liten kule rundt det punktet og fått et positivt integral. [Forelesning27.pdf, Løsning 9]` },
  ],
  equations: [
    {
      id: 'gauss', label: 'Divergenssetningen (Teorem 2.8.1)',
      tex: String.raw`\iint_{\va{S}}\vb{\mathbf{F}}\cdot d\mathbf{S}=\iiint_{\vc{V}}\ve{\operatorname{div}\mathbf{F}}\,dV,\qquad \va{S}=\partial\vc{V},\ \vd{\hat{\mathbf{n}}}\text{ ut}`,
      vars: [
        { sym: String.raw`\vc{V}`, desc: 'enkelt, lukket område', unit: '—' },
        { sym: String.raw`\va{S}=\partial\vc{V}`, desc: 'randflaten, stykkevis glatt', unit: '—' },
        { sym: String.raw`\ve{\operatorname{div}\mathbf{F}=\nabla\cdot\mathbf{F}}`, desc: 'kildetetthet', unit: '—' },
      ],
      note: String.raw`Gyldighet: $\mathbf{F}$ må være $C^1$ i hele $V$.`,
      cite: '[IMAX3012.pdf, s. 108; Forelesning16.pdf, lysbilde 4]',
      check: { status: 'verified', note: 'IMAX3012 s. 108, Teorem 2.8.1, og formelarket A.7 (s. 8), identisk.' },
    },
    {
      id: 'lokk', label: 'Lukketrikset',
      tex: String.raw`\iint_{\va{S}}\vb{\mathbf{F}}\cdot d\mathbf{S}=\iiint_{\vc{V}}\ve{\operatorname{div}\mathbf{F}}\,dV-\iint_L\vb{\mathbf{F}}\cdot d\mathbf{S}`,
      vars: [
        { sym: String.raw`L`, desc: String.raw`lokk, orientert ut av $V$`, unit: '—' },
      ],
      cite: '[Forelesning16.pdf, lysbilde 13]',
      check: { status: 'verified', note: 'Forelesning16 lysbilde 13, identisk.' },
    },
    {
      id: 'gradgauss', label: 'Gradientversjon (Setning 2.8.2)',
      tex: String.raw`\iiint_{\vc{V}}\nabla\varphi\,dV=\iint_{\va{S}}\varphi\,\vd{\hat{\mathbf{n}}}\,dS`,
      vars: [
        { sym: String.raw`\varphi`, desc: 'kontinuerlig deriverbar skalarfunksjon', unit: '—' },
      ],
      note: 'Begge sider er vektorer og integreres komponentvis.',
      cite: '[IMAX3012.pdf, s. 111; Forelesning16.pdf, lysbilde 15]',
      check: { status: 'verified', note: 'IMAX3012 s. 111, Setning 2.8.2 (grad φ dV = φ n̂ dS), identisk.' },
    },
    {
      id: 'maxwell', label: "Gauss' lov fra Maxwell",
      tex: String.raw`\nabla\cdot\mathbf{E}=\frac{\rho}{\varepsilon}\ \Rightarrow\ \iint_{\va{S}}\mathbf{E}\cdot d\mathbf{S}=\frac{Q}{\varepsilon},\qquad \mathbf{E}(r)=\frac{1}{4\pi\varepsilon}\frac{Q}{r^2}\hat{\mathbf{r}}`,
      vars: [
        { sym: String.raw`\rho`, desc: 'ladningstetthet', unit: String.raw`\text{C/m}^3` },
        { sym: String.raw`Q`, desc: 'total ladning', unit: String.raw`\text{C}` },
        { sym: String.raw`\varepsilon`, desc: 'permittivitet', unit: String.raw`\text{— (GAP: enheten er ikke oppgitt)}` },
      ],
      cite: '[IMAX3012.pdf, s. 112–113; Forelesning16.pdf, lysbilde 16–17]',
      check: { status: 'mismatch', note: String.raw`$\nabla\cdot\mathbf{E}=\rho/\varepsilon$ (2.6) og $\mathbf{E}(r)$ stemmer med IMAX3012 s. 112–113 og lysbilde 16–17. Men IMAX s. 113 skriver $\iiint\nabla\cdot\mathbf{E}\,dV=Q$ uten $1/\varepsilon$. Innholdet har påpekt feilen (se «Feil i kilden»).` },
    },
    {
      id: 'arkimedes', label: 'Arkimedes (oppdrift)',
      tex: String.raw`\mathbf{F}_{\text{oppdrift}}=-\iint_{\va{S}}p\,\vd{\hat{\mathbf{n}}}\,dS=-\iiint_{\vc{V}}\nabla p\,dV=\rho g\vc{V}\,\mathbf{k},\qquad \nabla p=-\rho g\,\mathbf{k}`,
      vars: [
        { sym: String.raw`p`, desc: String.raw`hydrostatisk trykk, $p_0-\rho gz$ ($z$ opp)`, unit: String.raw`\text{— (GAP)}` },
        { sym: String.raw`\rho`, desc: 'væskens tetthet', unit: String.raw`\text{— (GAP)}` },
        { sym: String.raw`g`, desc: 'tyngdeakselerasjon', unit: String.raw`\text{m/s}^2` },
      ],
      cite: '[Forelesning16.pdf, lysbilde 18–19; IMAX3012.pdf, s. 113–114]',
      check: { status: 'mismatch', note: String.raw`Stemmer med Forelesning16 lysbilde 18–19 ($p=p_0-\rho gz$, $\nabla p=-\rho g\mathbf{k}$, $\mathbf{F}=-\iint p\hat{\mathbf{n}}\,dS$, svar $\rho gV\mathbf{k}$). IMAX3012 s. 113–114 bruker $z$ som dybde, $\nabla p=\rho g\mathbf{k}$ og $\mathbf{F}=+\iint p\hat{\mathbf{n}}\,dS$. Innholdet har påpekt feilen (se «Feil i kilden»).` },
    },
  ],
}

// ---- 2D helpers -----------------------------------------------------------------
function frame({ xr, yr, w, h, pad = 30 }) {
  const sx = (w - 2 * pad) / (xr[1] - xr[0]), sy = (h - 2 * pad) / (yr[1] - yr[0])
  return { X: (x) => pad + (x - xr[0]) * sx, Y: (y) => h - pad - (y - yr[0]) * sy, sx, sy, xr, yr, w, h, pad }
}
const pts = (F, list) => list.map(([x, y]) => `${F.X(x)},${F.Y(y)}`).join(' ')
const line = (t, extra = {}) => ({ fill: 'none', stroke: tone(t), strokeWidth: 2, ...extra })
const samp = (f, a, b, n = 60) => Array.from({ length: n + 1 }, (_, i) => f(a + ((b - a) * i) / n))
const grid = (a, b, n) => Array.from({ length: n }, (_, i) => a + ((b - a) * (i + 0.5)) / n)
const TAU = 2 * Math.PI
const tint = (t, p = 14) => `color-mix(in srgb, ${tone(t)} ${p}%, transparent)`

function Quiver({ F, f, nx, ny, k, max = Infinity, t = 'var-b', skip }) {
  const out = []
  for (const x of grid(F.xr[0], F.xr[1], nx)) for (const y of grid(F.yr[0], F.yr[1], ny)) {
    if (skip && skip(x, y)) continue
    let [p, q] = f(x, y)
    const m = Math.hypot(p, q)
    if (!(m > 1e-9)) continue
    const s = Math.min(k, max / m)
    p *= s; q *= s
    const x1 = F.X(x - p / 2), y1 = F.Y(y - q / 2), x2 = F.X(x + p / 2), y2 = F.Y(y + q / 2)
    const L = Math.hypot(x2 - x1, y2 - y1)
    out.push(<g key={`${x},${y}`} style={{ strokeWidth: 1.2, opacity: 0.7 }}><Arrow x1={x1} y1={y1} x2={x2} y2={y2} t={t} head={Math.min(6, Math.max(3, L * 0.4))} /></g>)
  }
  return <g>{out}</g>
}

// ---- 3D helpers -----------------------------------------------------------------
function view({ az = 35, el = 24, s = 60, cx = 0, cy = 0 }) {
  const a = (az * Math.PI) / 180, e = (el * Math.PI) / 180
  return ([x, y, z]) => [
    cx + s * (-x * Math.sin(a) + y * Math.cos(a)),
    cy - s * (-x * Math.cos(a) * Math.sin(e) - y * Math.sin(a) * Math.sin(e) + z * Math.cos(e)),
  ]
}
function fitView({ az, el, pts: list, w, h, pad = 24 }) {
  const q = list.map(view({ az, el, s: 1 }))
  const xs = q.map((p) => p[0]), ys = q.map((p) => p[1])
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]
  const s = Math.min((w - 2 * pad) / (x1 - x0 || 1), (h - 2 * pad) / (y1 - y0 || 1))
  return view({ az, el, s, cx: w / 2 - (s * (x0 + x1)) / 2, cy: h / 2 - (s * (y0 + y1)) / 2 })
}
const cloud = (r, u, v, n = 12) => samp((uu) => samp((vv) => r(uu, vv), v[0], v[1], n), u[0], u[1], n).flat()
const poly3 = (P, list) => list.map((p) => P(p).join(',')).join(' ')
const add = (p, q, k = 1) => [p[0] + k * q[0], p[1] + k * q[1], p[2] + k * q[2]]
function Arrow3({ P, from, vec, k = 1, t, label, lx = 6, ly = -6, head }) {
  const [x1, y1] = P(from), [x2, y2] = P(add(from, vec, k))
  return <g><Arrow x1={x1} y1={y1} x2={x2} y2={y2} t={t} head={head} />{label && <Label x={x2 + lx} y={y2 + ly} t={t} anchor="start">{label}</Label>}</g>
}
function Wire({ P, r, u, v, nu = 8, nv = 8, t = 'var-a', w = 1 }) {
  const out = []
  for (let i = 0; i <= nu; i++) { const uu = u[0] + ((u[1] - u[0]) * i) / nu; out.push(<polyline key={`u${i}`} points={poly3(P, samp((vv) => r(uu, vv), v[0], v[1], 40))} style={line(t, { strokeWidth: w, opacity: 0.6 })} />) }
  for (let j = 0; j <= nv; j++) { const vv = v[0] + ((v[1] - v[0]) * j) / nv; out.push(<polyline key={`v${j}`} points={poly3(P, samp((uu) => r(uu, vv), u[0], u[1], 40))} style={line(t, { strokeWidth: w, opacity: 0.6 })} />) }
  return <g>{out}</g>
}

// ---- Visual 1: volume with outward normal --------------------------------------------
function VolumeOut() {
  const r = (u, v) => [1.2 * Math.sin(u) * Math.cos(v) * (1 + 0.15 * Math.cos(2 * v)), 0.95 * Math.sin(u) * Math.sin(v), 0.85 * Math.cos(u)]
  const nrm = (u, v) => {
    const e = 1e-4, p = r(u, v)
    const ru = r(u + e, v).map((c, i) => (c - p[i]) / e), rv = r(u, v + e).map((c, i) => (c - p[i]) / e)
    const n = [ru[1] * rv[2] - ru[2] * rv[1], ru[2] * rv[0] - ru[0] * rv[2], ru[0] * rv[1] - ru[1] * rv[0]]
    const L = Math.hypot(...n); return n.map((c) => (0.55 * c) / L)
  }
  const spots = [[0.3, 0.4], [1.2, 0.6], [1.4, 2.2], [1.8, -0.9], [2.5, 1.0], [1.0, -2.2], [1.6, 3.4]]
  const P = fitView({ az: 35, el: 22, pts: [...cloud(r, [0, Math.PI], [0, TAU]), ...spots.map(([u, v]) => add(r(u, v), nrm(u, v), 1.25))], w: 280, h: 240 })
  return (
    <Svg w={280} h={240} label="Volum V med randflaten S og normalpiler ut">
      <Wire P={P} r={r} u={[0, Math.PI]} v={[0, TAU]} nu={6} nv={10} />
      {spots.map(([u, v], i) => <Arrow3 key={i} P={P} from={r(u, v)} vec={nrm(u, v)} t="var-d" head={8} />)}
      <Label x={P([0, 0, 0])[0]} y={P([0, 0, 0])[1] + 5} t="var-c" size={17}>V</Label>
      <Label x={P(r(1.3, 1.2))[0] + 14} y={P(r(1.3, 1.2))[1] + 12} t="var-a" anchor="start" size={13}>S = ∂V</Label>
    </Svg>
  )
}

// ---- Visual 2: cancellation between cells -------------------------------------------
function CellsCancel() {
  const F = frame({ xr: [-0.2, 4.2], yr: [-0.5, 2.5], w: 250, h: 180, pad: 8 })
  const box = (x0, x1) => [[x0, 0], [x1, 0], [x1, 2], [x0, 2], [x0, 0]]
  const outN = (t) => <g>
    <Arrow x1={F.X(0)} y1={F.Y(1)} x2={F.X(-0.15) - 14} y2={F.Y(1)} t={t} head={7} />
    <Arrow x1={F.X(4)} y1={F.Y(1)} x2={F.X(4) + 18} y2={F.Y(1)} t={t} head={7} />
    {[1, 3].map((x) => <g key={x}>
      <Arrow x1={F.X(x)} y1={F.Y(2)} x2={F.X(x)} y2={F.Y(2) - 18} t={t} head={7} />
      <Arrow x1={F.X(x)} y1={F.Y(0)} x2={F.X(x)} y2={F.Y(0) + 18} t={t} head={7} />
    </g>)}
  </g>
  return (
    <div style={{ width: '100%' }}>
      <Columns>
        <div style={{ textAlign: 'center' }}>
          <Svg w={250} h={180} label="V1 og V2 deler en flate; de motsatte normalene kansellerer">
            <polygon points={pts(F, box(0, 2))} style={{ ...line('var-a'), fill: tint('var-c', 14) }} />
            <polygon points={pts(F, box(2, 4))} style={{ ...line('var-a'), fill: tint('var-c', 24) }} />
            {outN('var-d')}
            <Arrow x1={F.X(2) - 2} y1={F.Y(1.3)} x2={F.X(2) + 26} y2={F.Y(1.3)} t="trap" head={7} />
            <Arrow x1={F.X(2) + 2} y1={F.Y(0.7)} x2={F.X(2) - 26} y2={F.Y(0.7)} t="trap" head={7} />
            <Label x={F.X(1)} y={F.Y(1) + 5} t="var-c" size={14}>V₁</Label>
            <Label x={F.X(3)} y={F.Y(1) + 5} t="var-c" size={14}>V₂</Label>
          </Svg>
          <div style={{ fontSize: '0.9em' }}>felles flate: motsatte normaler</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <Svg w={250} h={180} label="Bare den ytre randen står igjen">
            <polygon points={pts(F, box(0, 4))} style={{ ...line('var-a', { strokeWidth: 2.5 }), fill: tint('var-c', 18) }} />
            <line x1={F.X(2)} y1={F.Y(0)} x2={F.X(2)} y2={F.Y(2)} style={line('muted', { strokeWidth: 1, strokeDasharray: '3 4' })} />
            {outN('var-d')}
            <Label x={F.X(2)} y={F.Y(1) + 5} t="var-c" size={14}>V</Label>
          </Svg>
          <div style={{ fontSize: '0.9em' }}>bare den ytre randen står igjen</div>
        </div>
      </Columns>
    </div>
  )
}

// ---- Visual 3: source vs no source -----------------------------------------------------
function SourceNone() {
  const F = frame({ xr: [-1.6, 1.6], yr: [-1.6, 1.6], w: 200, h: 200, pad: 6 })
  const panel = (src) => (
    <Svg w={200} h={200} label={src ? 'Kilde inni, piler ut, positiv fluks' : 'Feltet passerer gjennom, fluks 0'}>
      <circle cx={F.X(0)} cy={F.Y(0)} r={0.95 * F.sx} style={{ ...line('var-a', { strokeWidth: 2.5 }), fill: tint('var-c', 14) }} />
      <Quiver F={F} f={src ? ((x, y) => [x, y]) : (() => [1, 0.2])} nx={8} ny={8} k={0.22} max={0.32} />
      {src && <circle cx={F.X(0)} cy={F.Y(0)} r={5} style={{ fill: tone('var-e') }} />}
    </Svg>
  )
  return (
    <div style={{ width: '100%' }}>
      <Columns>
        <div style={{ textAlign: 'center' }}>{panel(true)}<div><T text={String.raw`kilde inni: $\ve{\operatorname{div}\mathbf{F}}>0$, fluks $>0$`} /></div></div>
        <div style={{ textAlign: 'center' }}>{panel(false)}<div><T text={String.raw`ingen kilde: $\ve{\operatorname{div}\mathbf{F}}=0$, fluks $0$`} /></div></div>
      </Columns>
    </div>
  )
}

// ---- Visual 4: closing with a lid -------------------------------------------------------
function Lid() {
  const r = (u, v) => [Math.sin(u) * Math.cos(v), Math.sin(u) * Math.sin(v), 1.1 * Math.cos(u)]
  const disk = samp((t) => [Math.cos(t), Math.sin(t), 0], 0, TAU, 80)
  const spots = [[0, 0], [0.9, 0.5], [0.9, 2.6], [1.2, -0.9]]
  const nrm = (u, v) => { const n = [Math.sin(u) * Math.cos(v), Math.sin(u) * Math.sin(v), Math.cos(u) / 1.1]; const L = Math.hypot(...n); return n.map((c) => (0.55 * c) / L) }
  const P = fitView({ az: 30, el: 22, pts: [...cloud(r, [0, Math.PI / 2], [0, TAU]), [0, 0, -0.9], [0, 0, 1.8], [1.4, 0.4, 0.8]], w: 280, h: 250 })
  return (
    <Svg w={280} h={250} label="En åpen kuppel S og et flatt lokk L med normal ut av V, motsatt av S sin orientering">
      <polygon points={poly3(P, disk)} style={{ ...line('trap', { strokeWidth: 2.5 }), fill: tint('trap', 14) }} />
      <Wire P={P} r={r} u={[0, Math.PI / 2]} v={[0, TAU]} nu={4} nv={10} />
      {spots.map(([u, v], i) => <Arrow3 key={i} P={P} from={r(u, v)} vec={nrm(u, v)} t="var-d" head={8} />)}
      <Arrow3 P={P} from={[0, 0, 0]} vec={[0, 0, -0.8]} t="trap" label="−k" lx={8} ly={6} />
      <Label x={P(r(0.9, 2.2))[0] - 12} y={P(r(0.9, 2.2))[1]} t="var-a" anchor="end" size={14}>S</Label>
      <Label x={P([0.85, -0.85, 0])[0] + 4} y={P([0.85, -0.85, 0])[1] + 18} t="trap" size={14}>L (lokk)</Label>
    </Svg>
  )
}

// ---- Visual 5: origin inside or outside -----------------------------------------------
function OriginInOut() {
  const F = frame({ xr: [-2.5, 2.5], yr: [-2.5, 2.5], w: 220, h: 220, pad: 6 })
  const f = (x, y) => { const r3 = Math.hypot(x, y) ** 3; return [x / r3, y / r3] }
  const panel = (inside) => {
    const c = inside ? [0.3, 0.2] : [1.4, 1.1]
    const R = inside ? 1.3 : 0.8
    return (
      <Svg w={220} h={220} label={inside ? 'Origo inni flaten: fluks 4π' : 'Origo utenfor flaten: fluks 0'}>
        <Quiver F={F} f={f} nx={10} ny={10} k={0.6} max={0.32} skip={(x, y) => Math.hypot(x, y) < 0.3} />
        <circle cx={F.X(c[0])} cy={F.Y(c[1])} r={R * F.sx} style={{ ...line(inside ? 'var-d' : 'var-a', { strokeWidth: 2.5 }), fill: tint('var-c', 14) }} />
        <circle cx={F.X(0)} cy={F.Y(0)} r={4} style={{ ...line('ink', { strokeWidth: 1.5 }), fill: 'var(--bg)' }} />
      </Svg>
    )
  }
  return (
    <div style={{ width: '100%' }}>
      <Columns>
        <div style={{ textAlign: 'center' }}>{panel(false)}<div><T text="origo utenfor: fluks $0$" /></div></div>
        <div style={{ textAlign: 'center' }}>{panel(true)}<div><T text="origo inni: fluks $4\pi$" /></div></div>
      </Columns>
    </div>
  )
}

// ---- Interactive: two ways to compute flux out of a sphere -----------------------------
function SphereFlux() {
  const [field, setField] = useState('r')
  const [a, setA] = useState(1)
  const [c, setC] = useState(0)
  const F = frame({ xr: [-3.4, 6.6], yr: [-3.4, 3.4], w: 400, h: 272, pad: 10 })
  const fR = (x, y) => [x, y]
  const fC = (x, y) => { const r3 = Math.hypot(x, y) ** 3; return [x / r3, y / r3] }
  const cx = field === 'r' ? 0 : c
  const dist = Math.abs(cx)
  const onS = field === 'c' && Math.abs(dist - a) < 0.05
  const inside = dist < a
  const btn = (v, lbl) => (
    <button type="button" onClick={() => setField(v)} aria-pressed={field === v}
      style={{ padding: '4px 12px', marginRight: 6, marginBottom: 4, borderRadius: 6, border: `1px solid ${tone('var-b')}`, background: field === v ? tint('var-b', 18) : 'transparent', color: 'inherit', cursor: 'pointer' }}>
      {lbl}
    </button>
  )
  const sl = (lbl, v, set, min, max) => (
    <label><span className="plot-param"><M>{lbl}</M> = <strong>{v.toFixed(2)}</strong></span>
      <input type="range" min={min} max={max} step={0.05} value={v} onChange={(e) => set(Number(e.target.value))} /></label>
  )
  const V = (4 / 3) * Math.PI * a ** 3
  return (
    <Diagram title="Fluks ut av en kule med radius a: to felt"
      caption={String.raw`Tverrsnitt i $xz$-planet. Felt (i) $\mathbf{r}$: begge regneveier gir $4\pi a^3$. Felt (ii) $\mathbf{r}/\|\mathbf{r}\|^3$ med kulesentrum $(c,0,0)$: fluksen er $4\pi$ når $|c|<a$ og $0$ når $|c|>a$. Slidere $a\in[0.5,3]$ og $c\in[0,6]$; forelesningen bruker sentrum $(5,0,0)$ med radius 1 og sentrum i origo med radius 3.`}
      cite="[Forelesning16.pdf, lysbilde 9, 11, 20]">
      <div style={{ width: '100%' }}>
        <div style={{ marginBottom: 8 }}>{btn('r', '(i) F = x i + y j + z k')}{btn('c', '(ii) F = r/‖r‖³')}</div>
        <div className="plot-controls">
          {sl('a', a, setA, 0.5, 3)}
          {field === 'c' && sl('c', c, setC, 0, 6)}
        </div>
        <Columns>
          <Svg w={400} h={272} label="Tverrsnitt av kula i feltet">
            <line x1={F.X(-3.4)} y1={F.Y(0)} x2={F.X(6.6)} y2={F.Y(0)} style={line('muted', { strokeWidth: 1 })} />
            <circle cx={F.X(cx)} cy={F.Y(0)} r={a * F.sx} style={{ ...line('var-a', { strokeWidth: 2.5 }), fill: tint('var-c', 14) }} />
            <Quiver F={F} f={field === 'r' ? fR : fC} nx={15} ny={10} k={field === 'r' ? 0.12 : 0.6} max={0.36} skip={field === 'c' ? ((x, y) => Math.hypot(x, y) < 0.3) : undefined} />
            {field === 'c' && <circle cx={F.X(0)} cy={F.Y(0)} r={4} style={{ ...line('ink', { strokeWidth: 1.5 }), fill: 'var(--bg)' }} />}
            <circle cx={F.X(cx)} cy={F.Y(0)} r={3} style={{ fill: tone('var-a') }} />
          </Svg>
          <div style={{ alignSelf: 'center', textAlign: 'center' }}>
            {field === 'r' ? (
              <>
                <p><M>{String.raw`\ve{\operatorname{div}\mathbf{F}}\cdot\vc{V}=3\cdot\tfrac43\pi a^3=${(3 * V).toFixed(3)}`}</M></p>
                <p><M>{String.raw`\vb{\mathbf{F}}\cdot\vd{\hat{\mathbf{n}}}\cdot\text{areal}=a\cdot4\pi a^2=${(a * 4 * Math.PI * a * a).toFixed(3)}`}</M></p>
                <p style={{ fontSize: '1.15em' }}><M>{String.raw`\text{fluks}=4\pi a^3=${(4 * Math.PI * a ** 3).toFixed(3)}`}</M></p>
              </>
            ) : onS ? (
              <p><T text="Origo ligger på flaten: integralet er ikke definert." /></p>
            ) : (
              <>
                <p><M>{String.raw`\ve{\operatorname{div}\mathbf{F}}=0\ \text{på}\ \mathbb{R}^3\setminus\{0\}`}</M></p>
                <p><T text={inside ? 'Origo ligger inni: Gauss gjelder ikke.' : 'Origo ligger utenfor: Gauss gjelder.'} /></p>
                <p style={{ fontSize: '1.15em' }}><M>{inside ? String.raw`\text{fluks}=4\pi\approx12.566` : String.raw`\text{fluks}=0`}</M></p>
              </>
            )}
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
      <Section kind="intuition" title="Det som produseres inni, må ut gjennom randen">
        <MentalModel>
          <p><T text={String.raw`Gauss er Greens teorem ett hakk opp. Fluksen ut gjennom en lukket flate er lik trippelintegralet av divergensen over volumet inni.`} /> <C c="[Forelesning16.pdf, lysbilde 3; IMAX3012.pdf, s. 108]" /> <T text="Hvis du ser på div som en derivasjon, er det samme mønster som analysens fundamentalteorem." /> <C c="[Forelesning16.pdf, lysbilde 3]" /></p>
          <p><T text={String.raw`Beviset bygger på kansellering. Del $\vc{V}$ i celler: hver indre flate deles av to celler med motsatt rettet normal, så bare den ytre randen blir igjen. Hver celle bidrar med omtrent $\ve{\operatorname{div}\mathbf{F}}\cdot$(volum).`} /> <C c="[Forelesning16.pdf, lysbilde 5]" /></p>
          <p><T text={String.raw`Fysisk er $\iiint_V\operatorname{div}\mathbf{F}\,dV$ total produksjon inni, altså kilder minus sluk, og alt det må ut gjennom randen.`} /> <C c="[Forelesning16.pdf, lysbilde 6]" /></p>
          <p><T text="På eksamen brukes setningen nesten alltid som snarvei. En vanskelig fluks blir enten et enkelt volumintegral, eller (total fluks) − (fluks gjennom et lett lokk)." /> <C c="[Høst2025_IMAA3012_LF.pdf, s. 13; 26KontFebruar_IMAx3012_LF.pdf, s. 15]" /></p>
        </MentalModel>
      </Section>

      <Section kind="definition" title="Begreper">
        <Columns>
          <Diagram title="Volum med utadrettet normal" cite="[IMAX3012.pdf, s. 109, Figur 2.9; Forelesning16.pdf, lysbilde 4]"
            caption={String.raw`$V$, randflaten $S=\partial V$ og normalpiler $\hat{\mathbf{n}}$ ut.`}>
            <VolumeOut />
          </Diagram>
          <div>
            <Def term="Forutsetninger" cite="[IMAX3012.pdf, s. 108 (fotnote 5); Forelesning16.pdf, lysbilde 4]">
              {String.raw`$\vc{V}$ er et enkelt, lukket 3D-område uten hull. Randflaten $\va{S}$ er stykkevis glatt med normal $\vd{\hat{\mathbf{n}}}$ ut. $\vb{\mathbf{F}}$ har kontinuerlige førsteordens partiellderiverte.`}
            </Def>
            <Def term="Hulrom" cite="[Forelesning16.pdf, lysbilde 4]">
              {'En kule med hulrom krever samme oppdelingstriks som ringen i Greens teorem.'}
            </Def>
          </div>
        </Columns>
        <Diagram title="Kansellering mellom celler" cite="[Forelesning16.pdf, lysbilde 5]"
          caption={String.raw`$V_1$ og $V_2$ deler en flate. De to motsatte normalene (rødt) kansellerer, og bare den ytre randen står igjen. Tegnet som tverrsnitt.`}>
          <CellsCancel />
        </Diagram>
        <Diagram title="Kilde kontra ingen kilde" cite="[Forelesning16.pdf, lysbilde 6]"
          caption="Venstre: kilde inni, piler ut, positiv fluks. Høyre: feltet passerer gjennom, fluks 0.">
          <SourceNone />
        </Diagram>
        <Def term="Fysisk tolkning" cite="[Forelesning16.pdf, lysbilde 6]">
          {String.raw`$\ve{\operatorname{div}\mathbf{F}}>0$ betyr kilde inni og positiv netto fluks ut. $\ve{\operatorname{div}\mathbf{F}}=0$ betyr at alt som renner inn, renner ut, og fluksen er $0$.`}
        </Def>
        <Columns>
          <Diagram title="Lukking med lokk" cite="[Forelesning16.pdf, lysbilde 13]"
            caption={String.raw`En åpen kuppel $S$ og et flatt lokk $L$ med normal ut av $V$ ($-\mathbf{k}$), motsatt av $S$ sin orientering.`}>
            <Lid />
          </Diagram>
          <Def term="Lukketrikset" cite="[Forelesning16.pdf, lysbilde 13]">
            {String.raw`$\iint_S\mathbf{F}\cdot d\mathbf{S}=\iiint_V\operatorname{div}\mathbf{F}\,dV-\iint_L\mathbf{F}\cdot d\mathbf{S}$. Lokket orienteres ut av $V$, som regel motsatt av $S$. «Tegn en figur før du setter fortegn.»`}
          </Def>
        </Columns>
        <Diagram title="Origo inni eller utenfor" cite="[Forelesning16.pdf, lysbilde 9]"
          caption={String.raw`Feltet $\mathbf{r}/\|\mathbf{r}\|^3$ (tverrsnitt). Den samme typen flate flyttet slik at origo ligger utenfor (fluks $0$) eller inni (fluks $4\pi$).`}>
          <OriginInOut />
        </Diagram>
        <Def term="Når forutsetningene svikter" cite="[Forelesning16.pdf, lysbilde 9]">
          {String.raw`For $\mathbf{F}=\mathbf{r}/\|\mathbf{r}\|^3$ er $\operatorname{div}\mathbf{F}=0$ på $\mathbb{R}^3\setminus\{0\}$. Ligger origo utenfor $V$, er fluksen $0$. Ligger origo innenfor, er fluksen $4\pi$.`}
        </Def>
        <Columns>
          <Def term="Gradientversjon (Setning 2.8.2)" cite="[IMAX3012.pdf, s. 111; Forelesning16.pdf, lysbilde 15]">
            {String.raw`$\iiint_V\nabla\varphi\,dV=\iint_S\varphi\,\hat{\mathbf{n}}\,dS$, tatt komponentvis. Den utledes fra $\operatorname{div}(\varphi\mathbf{i})=\nabla\varphi\cdot\mathbf{i}$ og tilsvarende for $\mathbf{j}$ og $\mathbf{k}$.`}
          </Def>
          <Def term="Div som grenseverdi" cite="[Forelesning16.pdf, lysbilde 21]">
            {String.raw`$\operatorname{div}\mathbf{F}(P)=\lim_{\varepsilon\to0}\frac{1}{\frac43\pi\varepsilon^3}\iint_{S_\varepsilon}\mathbf{F}\cdot d\mathbf{S}$.`}
          </Def>
        </Columns>
        <Columns>
          <Def term="Volum via fluks" cite="[Forelesning16.pdf, lysbilde 20]">
            {String.raw`$V=\tfrac13\iint_S\mathbf{r}\cdot\hat{\mathbf{n}}\,dS$, fordi $\operatorname{div}\mathbf{r}=3$.`}
          </Def>
          <Def term="Bevaringslover" cite="[Forelesning27.pdf, Løsning 9]">
            {String.raw`Den integrale balansen $\iint_{\Gamma_0}\mathbf{J}\cdot d\mathbf{S}=\iiint_{\Omega_0}\nabla\cdot\mathbf{J}\,dV$, sammen med at $\Omega_0$ er vilkårlig, gir den lokale PDE-en.`}
          </Def>
        </Columns>
      </Section>

      <Section kind="equation" title="Formler">
        <Eq id="gauss" />
        <SphereFlux />
        <Eq id="lokk" />
        <Eq id="gradgauss" />
        <Eq id="maxwell" />
        <Trap title="Feil i kilden" cite="[IMAX3012.pdf, s. 113]">
          {String.raw`Notatene skriver $\iiint\nabla\cdot\mathbf{E}\,dV=Q$. Det skal være $Q/\varepsilon_0$, ellers mangler $1/\varepsilon_0$ i sluttsvaret som de oppgir.`}
        </Trap>
        <Eq id="arkimedes" />
        <Trap title="Feil i kilden" cite="[IMAX3012.pdf, s. 113–114]">
          {String.raw`Notatene måler $z$ som dybde, men skriver $\nabla p=\rho g\mathbf{k}$ og $\mathbf{F}=+\iint p\,\hat{\mathbf{n}}\,dS$. Begge fortegnene er feil (trykket presser innover), og feilene kansellerer hverandre. Notatene erstatter også $\hat{\mathbf{n}}$ med $\mathbf{k}$ i (2.12), noe som ikke holder generelt. Lær fortegnene fra forelesningen (lysbilde 18).`}
        </Trap>
        <Gap>enhetene for ε (permittivitet), p (trykk) og ρ (væskens tetthet) er ikke oppgitt i kursmaterialet.</Gap>
      </Section>

      <Section kind="example" title="Eksempler">
        <Example
          title={String.raw`H2025 oppgave 13d: fluksen gjennom paraboloiden $S_2$ ($z=3-r^2$, normal ut) for $\mathbf{F}=(2x,\ 3xz+2y,\ 4+2z+e^{(x^2+y^2)/3})$`}
          cite="[Høst2025_IMAA3012_LF.pdf, s. 13–14]"
          steps={[
            { title: 'Divergens', body: String.raw`$\ve{\nabla\cdot\mathbf{F}}=2+2+2=6$. Det stygge $e$-leddet avhenger ikke av $z$ og forsvinner.` },
            { title: 'Gauss på hele randen', body: String.raw`Gauss på hele $\partial T=S_1\cup S_2$ gir $\Phi_1+\Phi_2=\iiint_T6\,dV=6\vc{V}$.` },
            { title: 'Volum med tverrsnitt', body: String.raw`$\vc{V}=\int_0^3\pi(3-z)\,dz=\tfrac92\pi$, så $6V=27\pi$.` },
            { title: 'Bunnen', body: String.raw`Bunnen er regnet ut fra før (side 23): $\Phi_1=-\pi(9+3e)$.` },
            { title: 'Trekk fra', body: String.raw`$\Phi_2=6V-\Phi_1=27\pi+\pi(9+3e)=(36+3e)\pi$.` },
          ]}
        />
        <FadedExample
          title={String.raw`V2026-feb oppgave 12d: kjegla $V$ ($r\le z\le2$), $\mathbf{G}=x\,\mathbf{i}+y\,\mathbf{j}+(2+z)\mathbf{k}$. Finn fluksen gjennom kjegleflaten $S_1$ med Gauss.`}
          cite="[26KontFebruar_IMAx3012_LF.pdf, s. 15]"
          steps={[
            { body: String.raw`Hva er $\nabla\cdot\mathbf{G}$? Svar: $1+1+1=3$.`, hidden: true },
            { body: String.raw`Hva er volumet av kjegla i sylinderkoordinater? Svar: $\int_0^2\int_0^{2\pi}\int_r^2r\,dz\,d\theta\,dr=\tfrac83\pi$.`, hidden: true },
            { body: String.raw`Hva er fluksen gjennom lokket $S_2$ ($z=2$, normal $\mathbf{k}$)? Svar: $\mathbf{G}\cdot\mathbf{k}=4$, så $4\cdot\pi\cdot2^2=16\pi$.`, hidden: true },
            { body: String.raw`Sett sammen. Svar: $\iint_{S_1}=3\cdot\tfrac83\pi-16\pi=-8\pi$.`, hidden: true },
          ]}
        />
        <Trap title="Feil i kilden" cite="[26KontFebruar_IMAx3012_LF.pdf, s. 15]">
          {String.raw`LF linje (6) skriver «$-8\pi(\omega+1)$», som er en skrivefeil. Riktig ledd er $-16\pi$, og LF bruker selv $16\pi$ i linja under.`}
        </Trap>
      </Section>

      <Section kind="trap" title="Eksamensfeller">
        <Trap title="Lokket får feil fortegn" cite="[Forelesning16.pdf, lysbilde 13; Høst2025_IMAA3012_LF.pdf, s. 13]">
          {String.raw`Lokket skal ha normal ut av $V$. For bunnen er det $-\mathbf{k}$, ikke $+\mathbf{k}$.`}
        </Trap>
        <Trap title="Gauss brukt på en åpen flate" cite="[Forelesning16.pdf, lysbilde 13; 26KontFebruar_IMAx3012_LF.pdf, s. 15]">
          {'Du må lukke flaten og trekke fra lokket.'}
        </Trap>
        <Trap title={String.raw`Singularitet inni $V$`} cite="[Forelesning16.pdf, lysbilde 9]">
          {String.raw`For $\mathbf{r}/\|\mathbf{r}\|^3$ er fluksen $4\pi$ selv om $\operatorname{div}=0$, hvis origo ligger inni. Det er samme felle som i Eksempel 2.22 (Green).`}
        </Trap>
        <Trap title="Å regne seks sideflater" cite="[25Prove_IMAx3012_LF.pdf, s. 21]">
          {String.raw`En boks skal løses med Gauss. $\operatorname{div}=3$ gir $3\cdot5\cdot5\cdot3=225$.`}
        </Trap>
        <Trap title="Stygge ledd som skremmer" cite="[25Prove_IMAx3012_LF.pdf, s. 21; Høst2025_IMAA3012_LF.pdf, s. 13]">
          {String.raw`Ledd av typen $\sin(5y^2+3)$ i $x$-komponenten eller $e^{(x^2+y^2)/3}$ i $z$-komponenten forsvinner når du deriverer. Regn div før du gir opp.`}
        </Trap>
        <Trap title="Curl-ledd i et felt" cite="[26KontFebruar_IMAx3012_LF.pdf, s. 15]">
          {String.raw`$\operatorname{div}(\nabla\times\mathbf{F})=0$, så curl-delen av $\mathbf{G}$ bidrar ikke til divergensen.`}
        </Trap>
        <Trap title="Feil i kilden (videreført fra side 23)" cite="[IMAX3012.pdf, s. 108]">
          {String.raw`Notatenes Eks. 2.27 oppgir $\tfrac73\pi$ for den lukkede halvkula. Gauss gir $3\cdot\tfrac23\pi=2\pi$.`}
        </Trap>
      </Section>
    </>
  )
}
