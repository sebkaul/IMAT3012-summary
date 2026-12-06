import { useState } from 'react'
import {
  Section, MentalModel, Def, Eq, Example, FadedExample, Trap, Gap, Columns, Cite,
  Diagram, Svg, Arrow, Label, M, T, tone,
} from '../components'

// Variable colors (one role each, the whole page):
//   a = S (flaten)   b = F (feltet)   c = D (parameter-/projeksjonsområdet)   d = n̂ og r_u × r_v (normalen)   e = fluksverdien

export const meta = {
  title: 'Fluksintegraler i 3D – orientering, grafer og parametriserte flater',
  topic: 'integralteoremer',
  examWeight: {
    level: 'high',
    note: 'Langsvar på alle 3 ordinære/kont-sett: V2026-mai 12b–c (fluks gjennom topp, bunn og vegg), H2025 13c (fluks gjennom bunndisk), V2026-feb 12c (fluks gjennom lokk) + 7 (alternativ med r_u × r_v); Prøve 2025 11 (alternativ via disk)',
  },
  // PageLayout renders examTasks as plain text, so math is written in Unicode here.
  examTasks: [
    'V2026-mai task 12b–c: enhetsnormaler og fluks gjennom topp, bunn og vegg: 45π, 0, 90π. [26Kont_IMAx3012_LF.pdf, s. 9–10]',
    'H2025 task 13a, c: figur med normaler, og fluks gjennom bunndisken −π(9 + 3e). [Høst2025_IMAA3012_LF.pdf, s. 12–13]',
    'V2026-feb task 12c: fluksen av G = x i + y j + (2 + z) k gjennom lokket z = 2 med normal k: 4 · 4π = 16π. [26KontFebruar_IMAx3012_LF.pdf, s. 15]',
    'V2026-feb task 7 (alternativ løsning): ∬_S (∇ × F) · (r_u × r_v) du dv = 8π over kjegleflaten. [26KontFebruar_IMAx3012_LF.pdf, s. 6–7]',
    'Prøve 2025 task 11 (alternativ): fluksen gjennom disken D med normal −k. [25Prove_IMAx3012_LF.pdf, s. 24]',
  ],
  buildsOn: ['01-vektorer-og-plan', '11-kulekoordinater', '15-parametriske-flater', '16-flateintegraler', '21-fluks-2d'],
  usedIn: ['24-divergenssetningen', '25-stokes-teorem'],
  sources: [
    '[IMAX3012.pdf, s. 104–108]',
    '[Forelesning 14.pdf, lysbilde 15–28]',
    '[26Kont_IMAx3012_LF.pdf, s. 9–10]',
    '[Høst2025_IMAA3012_LF.pdf, s. 12–13]',
    '[26KontFebruar_IMAx3012_LF.pdf, s. 6–7, 15]',
    '[25Prove_IMAx3012_LF.pdf, s. 24]',
  ],
  questions: [
    { id: 'p1', kind: 'pretest',
      q: 'Hva er standardorienteringen for en lukket flate?',
      a: 'Enhetsnormalene peker ut fra volumet (positiv orientering). [IMAX3012.pdf, s. 104; Forelesning 14.pdf, lysbilde 18]' },
    { id: 'p2', kind: 'pretest',
      q: String.raw`Hvordan regner du $\iint_S\mathbf{F}\cdot d\mathbf{S}$ for en parametrisert flate?`,
      a: String.raw`$\iint_D\mathbf{F}(\mathbf{r}(u,v))\cdot(\mathbf{r}_u\times\mathbf{r}_v)\,du\,dv$. Du trenger kryssproduktet, men aldri lengden av det. [IMAX3012.pdf, s. 106; Forelesning 14.pdf, lysbilde 23]` },
    { id: 'p3', kind: 'pretest',
      q: String.raw`Hva er enhetsnormalen ut av bunnen av en sylinder som står på $xy$-planet?`,
      a: String.raw`$-\mathbf{k}$. [26Kont_IMAx3012_LF.pdf, s. 10]` },
    { id: 't1',
      q: String.raw`$g=2-x^2-y^2$ over $[0,1]\times[-1,1]$, $\mathbf{F}=z\,\mathbf{i}+z\,\mathbf{j}-2z(x+y)\mathbf{k}$, oppoverrettet. Hva er fluksen?`,
      a: String.raw`$-Pg_x-Qg_y+R=2xz+2yz-2z(x+y)=0$, så fluksen er $0$: like mye inn som ut. [IMAX3012.pdf, s. 106, Eks. 2.25; Forelesning 14.pdf, lysbilde 22]` },
    { id: 't2',
      q: String.raw`$\mathbf{F}=\mathbf{k}$ og $S$ er en vilkårlig oppoverrettet graf over $D$. Hva er fluksen?`,
      a: String.raw`Med graf-formelen blir integranden $0+0+1$, så fluksen er arealet av $D$, uavhengig av $g$. [Forelesning 14.pdf, lysbilde 26]` },
    { id: 't3',
      q: String.raw`Hva er fluksen av $\mathbf{G}=x\,\mathbf{i}+y\,\mathbf{j}+(2+z)\mathbf{k}$ gjennom disken $x^2+y^2\le4$, $z=2$, med normal $\mathbf{k}$?`,
      a: String.raw`$\mathbf{G}\cdot\mathbf{k}=4$ konstant, så fluksen er $4\cdot\pi\cdot2^2=16\pi$. [26KontFebruar_IMAx3012_LF.pdf, s. 15]` },
    { id: 't4',
      q: String.raw`Hvorfor er $u=0$ et dårlig testpunkt for retningen på normalen til kula $\mathbf{r}=(\sin u\cos v,\sin u\sin v,\cos u)$?`,
      a: String.raw`Der er $\mathbf{r}_u\times\mathbf{r}_v=\mathbf{0}$ (polen), fordi kulekoordinatene er singulære. [IMAX3012.pdf, s. 107]` },
  ],
  equations: [
    {
      id: 'fluks3d', label: 'Fluksintegral',
      tex: String.raw`\iint_{\va{S}}\vb{\mathbf{F}}\cdot d\mathbf{S}=\iint_{\va{S}}\vb{\mathbf{F}}\cdot\vd{\hat{\mathbf{n}}}\,dS`,
      vars: [
        { sym: String.raw`\vd{\hat{\mathbf{n}}}`, desc: 'valgt enhetsnormal', unit: '—' },
        { sym: String.raw`dS`, desc: 'flateelement', unit: '—' },
      ],
      cite: '[IMAX3012.pdf, s. 105]',
      check: { status: 'verified', note: 'IMAX3012 s. 105, Def. 2.16, identisk.' },
    },
    {
      id: 'graf', label: 'Graf z = g(x, y), oppoverrettet',
      tex: String.raw`\iint_{\va{S}}\vb{\mathbf{F}}\cdot d\mathbf{S}=\iint_{\vc{D}}\Big(-\vb{P}\,g_x-\vb{Q}\,g_y+\vb{R}\Big)\,dA`,
      vars: [
        { sym: String.raw`\vc{D}`, desc: String.raw`projeksjonen i $xy$-planet`, unit: '—' },
        { sym: String.raw`\vb{P},\vb{Q},\vb{R}`, desc: String.raw`evaluert i $(x,y,g(x,y))$`, unit: '—' },
      ],
      note: String.raw`Kvadratrøttene i $\hat{\mathbf{n}}$ og $dS$ kansellerer.`,
      cite: '[Forelesning 14.pdf, lysbilde 21]',
      check: { status: 'mismatch', note: String.raw`Stemmer med Forelesning 14, lysbilde 21. IMAX3012 s. 106 ganger i tillegg med $\sqrt{g_x^2+g_y^2+1}$, som allerede er kansellert. Innholdet har påpekt feilen (se «Feil i kilden»).` },
    },
    {
      id: 'param', label: 'Parametrisert flate',
      tex: String.raw`\iint_{\va{S}}\vb{\mathbf{F}}\cdot d\mathbf{S}=\iint_{\vc{D}}\vb{\mathbf{F}}\big(\va{\mathbf{r}(u,v)}\big)\cdot\vd{\big(\mathbf{r}_u\times\mathbf{r}_v\big)}\,du\,dv`,
      vars: [
        { sym: String.raw`\vd{\mathbf{r}_u\times\mathbf{r}_v}`, desc: 'normal, bestemmer orienteringen', unit: '—' },
      ],
      cite: '[IMAX3012.pdf, s. 106]',
      check: { status: 'verified', note: 'IMAX3012 s. 106, «Case 2: Flaten er parametrisert», identisk.' },
    },
  ],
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
// all 8 corners of the box [lo, hi], so the fit sees the full extent
const box = (lo, hi) => [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [i & 1 ? hi[0] : lo[0], i & 2 ? hi[1] : lo[1], i & 4 ? hi[2] : lo[2]])
// sample points of r(u, v), used to fit a view to the real geometry
const cloud = (r, u, v, n = 12) => samp((uu) => samp((vv) => r(uu, vv), v[0], v[1], n), u[0], u[1], n).flat()
const poly3 = (P, list) => list.map((p) => P(p).join(',')).join(' ')
const add = (p, q, k = 1) => [p[0] + k * q[0], p[1] + k * q[1], p[2] + k * q[2]]
function Arrow3({ P, from, vec, k = 1, t, label, lx = 6, ly = -6, head }) {
  const [x1, y1] = P(from), [x2, y2] = P(add(from, vec, k))
  return <g><Arrow x1={x1} y1={y1} x2={x2} y2={y2} t={t} head={head} />{label && <Label x={x2 + lx} y={y2 + ly} t={t} anchor="start">{label}</Label>}</g>
}
function Axes3({ P, len = [1, 1, 1], labels = ['x', 'y', 'z'] }) {
  return [[len[0], 0, 0], [0, len[1], 0], [0, 0, len[2]]].map((v, i) => {
    const [x1, y1] = P([0, 0, 0]), [x2, y2] = P(v)
    return <g key={i}><Arrow x1={x1} y1={y1} x2={x2} y2={y2} t="muted" head={8} /><Label x={x2 + (i === 0 ? -10 : 6)} y={y2 + (i === 2 ? -4 : 14)} t="muted" anchor="start" size={13}>{labels[i]}</Label></g>
  })
}
const line = (t, extra = {}) => ({ fill: 'none', stroke: tone(t), strokeWidth: 2, ...extra })
const area = (t, pct = 16) => ({ fill: `color-mix(in srgb, ${tone(t)} ${pct}%, transparent)`, stroke: 'none' })
const samp = (f, a, b, n = 60) => Array.from({ length: n + 1 }, (_, i) => f(a + ((b - a) * i) / n))
const TAU = 2 * Math.PI
// wireframe of r(u, v) on [u0,u1]×[v0,v1]
function Wire({ P, r, u, v, nu = 8, nv = 8, t = 'var-a', w = 1 }) {
  const out = []
  for (let i = 0; i <= nu; i++) { const uu = u[0] + ((u[1] - u[0]) * i) / nu; out.push(<polyline key={`u${i}`} points={poly3(P, samp((vv) => r(uu, vv), v[0], v[1], 40))} style={line(t, { strokeWidth: w, opacity: 0.6 })} />) }
  for (let j = 0; j <= nv; j++) { const vv = v[0] + ((v[1] - v[0]) * j) / nv; out.push(<polyline key={`v${j}`} points={poly3(P, samp((uu) => r(uu, vv), u[0], u[1], 40))} style={line(t, { strokeWidth: w, opacity: 0.6 })} />) }
  return <g>{out}</g>
}

// ---- Visual 1: two normals, chosen orientation + Möbius ----------------------------
function TwoNormals() {
  const r = (u, v) => [u, v, 0.35 * Math.sin(1.3 * u) + 0.25 * v * v]
  const p0 = r(0.2, 0)
  const gx = 0.35 * 1.3 * Math.cos(1.3 * 0.2), gy = 0
  const n = [-gx, -gy, 1]
  const L = Math.hypot(...n), n1 = n.map((c) => (0.9 * c) / L)
  const P = fitView({ az: 35, el: 30, pts: [...cloud(r, [-1.2, 1.2], [-1.2, 1.2]), add(p0, n1, 1.25), add(p0, n1, -1.25)], w: 280, h: 240 })
  const mob = (u, v) => [(1 + v * Math.cos(u / 2)) * Math.cos(u), (1 + v * Math.cos(u / 2)) * Math.sin(u), v * Math.sin(u / 2)]
  const Q = fitView({ az: 30, el: 35, pts: cloud(mob, [0, TAU], [-0.4, 0.4]), w: 200, h: 150, pad: 8 })
  return (
    <div style={{ width: '100%' }}>
      <Columns>
        <Svg w={280} h={240} label="En buet flate med n1 opp og n2 = −n1 ned">
          <Wire P={P} r={r} u={[-1.2, 1.2]} v={[-1.2, 1.2]} />
          <Arrow3 P={P} from={p0} vec={n1} t="var-d" label="n₁" />
          <Arrow3 P={P} from={p0} vec={n1} k={-1} t="muted" label="n₂ = −n₁" ly={14} />
          <circle cx={P(p0)[0]} cy={P(p0)[1]} r={4} style={{ fill: tone('ink') }} />
          <Label x={P(r(1.2, 1.2))[0] + 6} y={P(r(1.2, 1.2))[1] - 6} t="var-a" anchor="start">S</Label>
        </Svg>
        <div style={{ textAlign: 'center', alignSelf: 'center' }}>
          <Svg w={200} h={150} label="Möbiusbånd, ikke orienterbart">
            <Wire P={Q} r={mob} u={[0, TAU]} v={[-0.4, 0.4]} nu={24} nv={2} t="trap" />
          </Svg>
          <div style={{ fontSize: '0.9em', color: tone('trap') }}>Möbiusbånd: ikke orienterbar</div>
        </div>
      </Columns>
    </div>
  )
}

// ---- Visual 2: positive orientation for a closed surface ----------------------------
function ClosedOut() {
  const r = (u, v) => [1.2 * Math.sin(u) * Math.cos(v), 0.9 * Math.sin(u) * Math.sin(v), 0.8 * Math.cos(u)]
  const nrm = (u, v) => { const [x, y, z] = r(u, v); const n = [x / 1.44, y / 0.81, z / 0.64]; const L = Math.hypot(...n); return n.map((c) => (0.5 * c) / L) }
  const spots = [[0.25, 0], [1.2, 0.6], [1.4, 2.2], [1.8, -0.9], [2.5, 1.0], [1.0, -2.2], [1.6, 3.4]]
  const P = fitView({ az: 35, el: 22, pts: [...cloud(r, [0, Math.PI], [0, TAU]), ...spots.map(([u, v]) => add(r(u, v), nrm(u, v), 1.2))], w: 260, h: 220 })
  return (
    <Svg w={260} h={220} label="Et legeme E med normalpiler ut på alle sider">
      <Wire P={P} r={r} u={[0, Math.PI]} v={[0, TAU]} nu={6} nv={10} />
      {spots.map(([u, v], i) => <Arrow3 key={i} P={P} from={r(u, v)} vec={nrm(u, v)} t="var-d" head={8} />)}
      <Label x={P([0, 0, 0])[0]} y={P([0, 0, 0])[1] + 5} t="var-a" size={16}>E</Label>
    </Svg>
  )
}

// ---- Visual 3: what flux measures (side view) ---------------------------------------
function Measures() {
  const panel = (cross) => {
    const w = 220, h = 160
    const y0 = 95
    return (
      <Svg w={w} h={h} label={cross ? 'Feltet krysser flaten langs n̂: positivt bidrag' : 'Feltet renner langs flaten: null bidrag'}>
        <line x1={20} y1={y0} x2={w - 20} y2={y0} style={line('var-a', { strokeWidth: 3 })} />
        <Arrow x1={w / 2} y1={y0} x2={w / 2} y2={y0 - 55} t="var-d" />
        <Label x={w / 2 + 8} y={y0 - 50} t="var-d" anchor="start">n̂</Label>
        {[50, 90, 130, 170].map((x) => cross
          ? <Arrow key={x} x1={x} y1={y0 + 40} x2={x + 8} y2={y0 - 30} t="var-b" head={7} />
          : <Arrow key={x} x1={x - 18} y1={y0 + 20} x2={x + 18} y2={y0 + 20} t="var-b" head={7} />)}
        <Label x={28} y={y0 + 16} t="var-a" anchor="start" size={12}>S</Label>
      </Svg>
    )
  }
  return (
    <div style={{ width: '100%' }}>
      <Columns>
        <div style={{ textAlign: 'center' }}>{panel(true)}<div><T text={String.raw`$\vb{\mathbf{F}}\cdot\vd{\hat{\mathbf{n}}}>0$: positivt bidrag`} /></div></div>
        <div style={{ textAlign: 'center' }}>{panel(false)}<div><T text={String.raw`$\vb{\mathbf{F}}\cdot\vd{\hat{\mathbf{n}}}=0$: null bidrag`} /></div></div>
      </Columns>
    </div>
  )
}

// ---- Visual 4: cylinder with three parts --------------------------------------------
function Cylinder() {
  const R = 3, H = 5
  const P = fitView({ az: 30, el: 20, pts: box([-R - 0.6, -R - 0.6, -1.6], [R + 0.6, R + 0.6, H + 1.8]), w: 300, h: 300, pad: 12 })
  const ring = (z) => samp((t) => [R * Math.cos(t), R * Math.sin(t), z], 0, TAU, 80)
  const front = (z) => samp((t) => [R * Math.cos(t), R * Math.sin(t), z], -0.7, Math.PI - 0.7, 40)
  const phi = 1.5
  const wall = [R * Math.cos(phi), R * Math.sin(phi), 2.5]
  return (
    <Svg w={300} h={300} label="Sylinder med radius 3 og høyde 5 med normal k på toppen, −k på bunnen og radielt ut på veggen">
      <polygon points={poly3(P, ring(H))} style={area('var-a', 14)} />
      <polyline points={poly3(P, ring(0))} style={line('var-a', { strokeWidth: 1.5, strokeDasharray: '4 3' })} />
      <polyline points={poly3(P, front(0))} style={line('var-a', { strokeWidth: 2.5 })} />
      <polyline points={poly3(P, ring(H))} style={line('var-a', { strokeWidth: 2.5 })} />
      {[-0.7, Math.PI - 0.7].map((t) => <polyline key={t} points={poly3(P, [[R * Math.cos(t), R * Math.sin(t), 0], [R * Math.cos(t), R * Math.sin(t), H]])} style={line('var-a', { strokeWidth: 2.5 })} />)}
      <Arrow3 P={P} from={[0, 0, H]} vec={[0, 0, 1.6]} t="var-d" label="N̂ topp = k" />
      <Arrow3 P={P} from={[0, 0, 0]} vec={[0, 0, -1.4]} t="var-d" label="N̂ bunn = −k" lx={8} ly={4} />
      <Arrow3 P={P} from={wall} vec={[1.7 * Math.cos(phi), 1.7 * Math.sin(phi), 0]} t="var-d" label="N̂ vegg" ly={16} />
      <circle cx={P(wall)[0]} cy={P(wall)[1]} r={3.5} style={{ fill: tone('ink') }} />
      <Label x={P([0, R, H / 2])[0] + 8} y={P([0, R, H / 2])[1]} t="muted" anchor="start" size={12}>h = 5</Label>
      <Label x={P([0, R / 2, H])[0]} y={P([0, R / 2, H])[1] + 14} t="muted" size={12}>r = 3</Label>
      <line x1={P([0, 0, H])[0]} y1={P([0, 0, H])[1]} x2={P([0, R, H])[0]} y2={P([0, R, H])[1]} style={line('muted', { strokeWidth: 1, strokeDasharray: '3 3' })} />
    </Svg>
  )
}

// ---- Visual 5: paraboloid with bottom disk -------------------------------------------
function Paraboloid() {
  const rr = Math.sqrt(3)
  const r = (s, t) => [s * Math.cos(t), s * Math.sin(t), 3 - s * s]
  const P = fitView({ az: 30, el: 20, pts: [...cloud(r, [0, rr], [0, TAU]), [0, 0, -1.4], [0, 0, 4.1], [2.4, 0.4, 1.6]], w: 300, h: 280, pad: 20 })
  const nrm = (s, t) => { const n = [2 * s * Math.cos(t), 2 * s * Math.sin(t), 1]; const L = Math.hypot(...n); return n.map((c) => (0.9 * c) / L) }
  return (
    <Svg w={300} h={280} label="Legemet T under z = 3 − r² med bunndisken S1 (normal −k) og paraboloiden S2 (normal utover og oppover)">
      <polygon points={poly3(P, samp((t) => [rr * Math.cos(t), rr * Math.sin(t), 0], 0, TAU, 80))} style={area('var-c', 20)} />
      <Wire P={P} r={r} u={[0, rr]} v={[0, TAU]} nu={5} nv={12} />
      <polyline points={poly3(P, samp((t) => [rr * Math.cos(t), rr * Math.sin(t), 0], 0, TAU, 80))} style={line('var-a', { strokeWidth: 2 })} />
      <Arrow3 P={P} from={[0, 0, 0]} vec={[0, 0, -1.1]} t="var-d" label="−k" lx={8} ly={6} />
      {[[0.0, 0], [1.0, 0.3], [1.0, 2.4], [1.4, 4.2]].map(([s, t], i) => <Arrow3 key={i} P={P} from={r(s, t)} vec={nrm(s, t)} t="var-d" head={8} />)}
      <Label x={P([1.73, 0, 0])[0] - 14} y={P([1.73, 0, 0])[1] + 2} t="var-c" anchor="end" size={13}>S₁</Label>
      <Label x={P(r(1.5, 2.1))[0] + 12} y={P(r(1.5, 2.1))[1]} t="var-a" anchor="start" size={13}>S₂</Label>
    </Svg>
  )
}

// ---- Interactive: flux of r through the upper hemisphere -------------------------------
function Hemisphere() {
  const [a, setA] = useState(1)
  const [out, setOut] = useState(true)
  const sg = out ? 1 : -1
  const flux = sg * TAU * a ** 3
  const r = (u, v) => [a * Math.sin(u) * Math.cos(v), a * Math.sin(u) * Math.sin(v), a * Math.cos(u)]
  const P = view({ az: 35, el: 22, s: 52, cx: 165, cy: 200 })
  const spots = [[0, 0], [0.8, 0.3], [0.8, 2.4], [0.8, 4.4], [1.35, 1.2], [1.35, -0.6], [1.35, 3.3]]
  const btn = (v, lbl) => (
    <button type="button" onClick={() => setOut(v)} aria-pressed={out === v}
      style={{ padding: '4px 12px', marginRight: 6, borderRadius: 6, border: `1px solid ${tone('var-d')}`, background: out === v ? `color-mix(in srgb, ${tone('var-d')} 18%, transparent)` : 'transparent', color: 'inherit', cursor: 'pointer' }}>
      {lbl}
    </button>
  )
  return (
    <Diagram title="Fluksen av F = x i + y j + z k gjennom øvre halvkule med radius a"
      caption={String.raw`Slider $a\in[0.5,2]$ og bryter for normal ut eller inn. På kula er $\mathbf{F}=a\,\hat{\mathbf{n}}_{\text{ut}}$, så $\mathbf{F}\cdot\hat{\mathbf{n}}=\pm a$, og arealet er $2\pi a^2$. Fluksen blir $\pm a\cdot2\pi a^2=\pm2\pi a^3$, og $2\pi$ ved $a=1$ med normal ut.`}
      cite="[IMAX3012.pdf, s. 107 (Eks. 2.26, korrigert); Forelesning 14.pdf, lysbilde 24]">
      <div style={{ width: '100%' }}>
        <div style={{ marginBottom: 8 }}>{btn(true, 'normal ut')}{btn(false, 'normal inn')}</div>
        <div className="plot-controls">
          <label><span className="plot-param"><M>a</M> = <strong>{a.toFixed(2)}</strong></span>
            <input type="range" min={0.5} max={2} step={0.05} value={a} onChange={(e) => setA(Number(e.target.value))} /></label>
        </div>
        <Columns>
          <Svg w={330} h={300} label="Øvre halvkule med normalpiler">
            <Axes3 P={P} len={[2.8, 2.8, 2.9]} />
            <Wire P={P} r={r} u={[0, Math.PI / 2]} v={[0, TAU]} nu={4} nv={12} />
            {spots.map(([u, v], i) => {
              const p = r(u, v), n = [Math.sin(u) * Math.cos(v), Math.sin(u) * Math.sin(v), Math.cos(u)]
              return <g key={i}>
                <Arrow3 P={P} from={p} vec={n} k={0.55 * sg} t="var-d" head={8} />
                <Arrow3 P={P} from={p} vec={p} k={0.35} t="var-b" head={6} />
              </g>
            })}
          </Svg>
          <div style={{ alignSelf: 'center', textAlign: 'center' }}>
            <p><M>{String.raw`\vb{\mathbf{F}}\cdot\vd{\hat{\mathbf{n}}}=${out ? '' : '-'}a=${(sg * a).toFixed(2)}`}</M></p>
            <p><M>{String.raw`\text{areal}=2\pi a^2=${(TAU * a * a).toFixed(3)}`}</M></p>
            <p style={{ fontSize: '1.2em' }}><M>{String.raw`\text{fluks}=${out ? '' : '-'}2\pi a^3=\ve{${flux.toFixed(3)}}`}</M></p>
            <p><T text={String.raw`($2\pi\approx6.283$)`} /></p>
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
      <Section kind="intuition" title="2D-fluks ett hakk opp">
        <MentalModel>
          <p><T text={String.raw`Fluks i 3D er 2D-fluks ett hakk opp: kurven blir en flate, $ds$ blir $dS$, og normalen til kurven blir normalen til flaten.`} /> <C c="[Forelesning 14.pdf, lysbilde 16]" /></p>
          <p><T text={String.raw`Integralet summerer $\vb{\mathbf{F}}\cdot\vd{\hat{\mathbf{n}}}$. Det er positivt der feltet krysser flaten i normalens retning, negativt der det krysser motsatt vei, og null der feltet bare renner langs flaten.`} /> <C c="[IMAX3012.pdf, s. 105; Forelesning 14.pdf, lysbilde 20]" /></p>
          <p><T text={String.raw`Alt avhenger derfor av at du har valgt orientering. Lukkede flater har normalen ut som standard, mens flater med rand må få oppgitt orienteringen, for eksempel «oppoverrettet».`} /> <C c="[Forelesning 14.pdf, lysbilde 18]" /></p>
          <p><T text={String.raw`Regneteknisk kansellerer normeringen $\|\mathbf{r}_u\times\mathbf{r}_v\|$ i $\hat{\mathbf{n}}$ mot den i $dS$. Det samme skjedde i 2D.`} /> <C c="[Forelesning 14.pdf, lysbilde 23]" /> <T text={String.raw`Ofte er den raskeste veien ikke å parametrisere i det hele tatt. Topp og bunn av en sylinder har normal $\pm\mathbf{k}$, og er $\mathbf{F}\cdot\hat{\mathbf{n}}$ konstant der, blir fluksen bare konstant ganger areal.`} /> <C c="[26Kont_IMAx3012_LF.pdf, s. 10]" /></p>
        </MentalModel>
      </Section>

      <Section kind="definition" title="Begreper">
        <Diagram title="To normaler, valgt orientering" cite="[IMAX3012.pdf, s. 104; Forelesning 14.pdf, lysbilde 17]"
          caption={String.raw`En buet flate har to normalfelt, $\mathbf{n}_1$ og $\mathbf{n}_2=-\mathbf{n}_1$. Möbiusbåndet har bare én side.`}>
          <TwoNormals />
        </Diagram>
        <Columns>
          <Def term="Orienterbar flate" cite="[IMAX3012.pdf, s. 104; Forelesning 14.pdf, lysbilde 17]">
            {String.raw`Har to sider, og dermed to normalfelt $\mathbf{n}_1$ og $\mathbf{n}_2=-\mathbf{n}_1$. Valget av ett av dem gir orienteringen. Möbiusbåndet har bare én side og er ikke orienterbart.`}
          </Def>
          <Def term="Lukket flate" cite="[IMAX3012.pdf, s. 104, Def. 2.15]">
            {String.raw`Randen til et volum $E$, for eksempel en kule eller boks. En halvkule uten bunn er ikke lukket.`}
          </Def>
        </Columns>
        <Columns>
          <Diagram title="Positiv orientering for lukket flate" cite="[Forelesning 14.pdf, lysbilde 18]"
            caption={String.raw`Normalpilene $\hat{\mathbf{n}}$ peker ut av $E$ på alle sider.`}>
            <ClosedOut />
          </Diagram>
          <div>
            <Def term="Positiv orientering" cite="[IMAX3012.pdf, s. 104]">
              {String.raw`For lukkede flater peker $\vd{\hat{\mathbf{n}}}$ ut av $E$. Konvensjonen gjelder bare lukkede flater.`}
            </Def>
            <Def term="Fluksintegral" cite="[IMAX3012.pdf, s. 105, Def. 2.16]">
              {String.raw`$\iint_{\va{S}}\vb{\mathbf{F}}\cdot d\mathbf{S}:=\iint_{\va{S}}\vb{\mathbf{F}}\cdot\vd{\hat{\mathbf{n}}}\,dS$, et vanlig flateintegral av skalaren $\mathbf{F}\cdot\hat{\mathbf{n}}$.`}
            </Def>
            <Def term="Orientering bytter bare fortegn" cite="[IMAX3012.pdf, s. 105]">
              {String.raw`$\iint\mathbf{F}\cdot\hat{\mathbf{n}}_2\,dS=-\iint\mathbf{F}\cdot\hat{\mathbf{n}}_1\,dS$.`}
            </Def>
          </div>
        </Columns>
        <Diagram title="Hva fluksen måler" cite="[Forelesning 14.pdf, lysbilde 20]"
          caption="Venstre: feltet krysser flaten langs n̂ og gir positivt bidrag. Høyre: feltet renner langs flaten og gir null bidrag.">
          <Measures />
        </Diagram>
        <Columns>
          <Def term="Case 1, graf z = g(x, y)" cite="[Forelesning 14.pdf, lysbilde 21; IMAX3012.pdf, s. 106]">
            {String.raw`Med $f=z-g$ er $\vd{\hat{\mathbf{n}}}=\nabla f/\|\nabla f\|=(-g_x,-g_y,1)/\sqrt{g_x^2+g_y^2+1}$ (oppover). Det gir $\iint_S\mathbf{F}\cdot d\mathbf{S}=\iint_{\vc{D}}(-Pg_x-Qg_y+R)\,dA$. Nedoverrettet gir motsatt fortegn.`}
          </Def>
          <Def term="Case 2, parametrisert flate" cite="[IMAX3012.pdf, s. 106]">
            {String.raw`$\iint_S\mathbf{F}\cdot d\mathbf{S}=\iint_{\vc{D}}\mathbf{F}(\mathbf{r})\cdot\vd{(\mathbf{r}_u\times\mathbf{r}_v)}\,du\,dv$. Retningen til kryssproduktet bestemmer orienteringen.`}
          </Def>
        </Columns>
        <Columns>
          <Def term="Sjekk retningen i ett punkt" cite="[IMAX3012.pdf, s. 107; Forelesning 14.pdf, lysbilde 24]">
            {String.raw`Kryssproduktet kan ikke snu seg på en regulær flate, så ett testpunkt holder. Unngå singulære punkter som polen ($u=0$ på kula), der $\mathbf{r}_u\times\mathbf{r}_v=\mathbf{0}$.`}
          </Def>
          <Def term="Sammensatte flater" cite="[IMAX3012.pdf, s. 108]">
            {'Fluksen over en lukket flate er summen over delflatene, hver med utadrettet normal.'}
          </Def>
        </Columns>
        <Columns>
          <Diagram title="Sylinder med tre delflater" cite="[26Kont_IMAx3012_LF.pdf, s. 9–10]"
            caption={String.raw`Radius 3 og høyde 5. $\hat{\mathbf{N}}_{\text{topp}}=\mathbf{k}$, $\hat{\mathbf{N}}_{\text{bunn}}=-\mathbf{k}$ og $\hat{\mathbf{N}}_{\text{vegg}}=\cos\varphi\,\mathbf{i}+\sin\varphi\,\mathbf{j}$ (radielt ut).`}>
            <Cylinder />
          </Diagram>
          <Diagram title="Paraboloide med bunndisk" cite="[Høst2025_IMAA3012_LF.pdf, s. 12, Figur 1]"
            caption={String.raw`Legemet $T$ under $z=3-r^2$. $S_1$ er disken i $xy$-planet med normal $-\mathbf{k}$, og $S_2$ er paraboloiden med normal utover og oppover.`}>
            <Paraboloid />
          </Diagram>
        </Columns>
      </Section>

      <Section kind="equation" title="Formler">
        <Gap>kursmaterialet oppgir ingen enheter for fluksintegraler i 3D generelt. Enhetskolonnen står derfor som «—».</Gap>
        <Eq id="fluks3d" />
        <Eq id="graf" />
        <Trap title="Feil i kilden" cite="[IMAX3012.pdf, s. 106]">
          {String.raw`Notatene ganger i tillegg med $\sqrt{g_x^2+g_y^2+1}$ i graf-formelen. Det er feil, fordi faktoren allerede er kansellert. Forelesningens versjon (lysbilde 21) er riktig.`}
        </Trap>
        <Eq id="param" />
        <Hemisphere />
      </Section>

      <Section kind="example" title="Eksempler">
        <Example
          title={String.raw`V2026-mai oppgave 12c: fluksen av $\mathbf{F}=(x+6)\,\mathbf{i}+(y+6)\,\mathbf{j}+z\,\mathbf{k}$ ut av sylinderen med radius 3 og høyde 5, gjennom hver delflate`}
          cite="[26Kont_IMAx3012_LF.pdf, s. 9–10]"
          steps={[
            { title: 'Topp', body: String.raw`$z=5$, $\vd{\hat{\mathbf{N}}=\mathbf{k}}$: $\mathbf{F}\cdot\mathbf{k}=z=5$, så fluksen er $5\cdot\pi3^2=\ve{45\pi}$.` },
            { title: 'Bunn', body: String.raw`$z=0$, $\vd{\hat{\mathbf{N}}=-\mathbf{k}}$: $\mathbf{F}\cdot(-\mathbf{k})=-z=0$, så fluksen er $\ve{0}$.` },
            { title: 'Vegg', body: String.raw`Med $\vd{\hat{\mathbf{N}}=\cos\varphi\,\mathbf{i}+\sin\varphi\,\mathbf{j}}$ og $x=3\cos\varphi$, $y=3\sin\varphi$: $\mathbf{F}\cdot\hat{\mathbf{N}}=(3\cos\varphi+6)\cos\varphi+(3\sin\varphi+6)\sin\varphi=3+6(\cos\varphi+\sin\varphi)$.` },
            { title: 'Integrer', body: String.raw`Med $dS=3\,d\varphi\,dh$: $\int_0^5\int_0^{2\pi}\big(3+6(\cos\varphi+\sin\varphi)\big)\,3\,d\varphi\,dh=5\cdot2\pi\cdot9=\ve{90\pi}$.` },
            { title: 'Kontroll med Gauss', body: String.raw`$\nabla\cdot\mathbf{F}=3$ gir totalt $3\cdot\pi\cdot9\cdot5=135\pi=45\pi+0+90\pi$ ✓.` },
          ]}
        />
        <FadedExample
          title={String.raw`H2025 oppgave 13c: fluksen av $\mathbf{F}=(2x,\ 3xz+2y,\ 4+2z+e^{(x^2+y^2)/3})$ gjennom bunndisken $S_1$: $z=0$, $x^2+y^2\le3$, normal bort fra legemet`}
          cite="[Høst2025_IMAA3012_LF.pdf, s. 12–13]"
          steps={[
            { body: String.raw`Hva er $\hat{\mathbf{N}}_1$? Svar: $-\mathbf{k}$, nedover og bort fra legemet.`, hidden: true },
            { body: String.raw`Hva er $\mathbf{F}\cdot\hat{\mathbf{N}}_1$ på $S_1$? Svar: $-(4+2\cdot0+e^{(x^2+y^2)/3})=-(4+e^{r^2/3})$.`, hidden: true },
            { body: String.raw`Sett opp i polarkoordinater. Svar: $\Phi_1=-\int_0^{2\pi}\int_0^{\sqrt3}(4+e^{r^2/3})\,r\,dr\,d\theta$.`, hidden: true },
            { body: String.raw`Regn ut, med $u=r^2$. Svar: $-2\pi\big(6+\tfrac32(e-1)\big)=-\pi(9+3e)\approx-53.89$.`, hidden: true },
          ]}
        />
      </Section>

      <Section kind="trap" title="Eksamensfeller">
        <Trap title="Normalen peker inn" cite="[26Kont_IMAx3012_LF.pdf, s. 10]">
          {String.raw`$(\mathbf{r}_{\text{vegg}})_h\times(\mathbf{r}_{\text{vegg}})_\varphi$ pekte inn i sylinderen i V2026-mai, så fortegnet måtte snus. Sjekk alltid i ett punkt.`}
        </Trap>
        <Trap title={String.raw`Bunnen har normal $-\mathbf{k}$, ikke $\mathbf{k}$`} cite="[Høst2025_IMAA3012_LF.pdf, s. 13; 26Kont_IMAx3012_LF.pdf, s. 10]">
          {'For en lukket flate med utadrettet orientering.'}
        </Trap>
        <Trap title="Unødvendig parametrisering" cite="[26Kont_IMAx3012_LF.pdf, s. 9–10]">
          {String.raw`LF påpeker at «enklest regning får du uten å bruke parametriseringen». Bruk $\hat{\mathbf{n}}=\pm\mathbf{k}$ og areal.`}
        </Trap>
        <Trap title={String.raw`Regne ut $\|\mathbf{r}_u\times\mathbf{r}_v\|$ i fluks`} cite="[Forelesning 14.pdf, lysbilde 23]">
          {'Unødvendig, fordi normen kansellerer.'}
        </Trap>
        <Trap title="Singulært testpunkt" cite="[IMAX3012.pdf, s. 107; Forelesning 14.pdf, lysbilde 24]">
          {String.raw`$u=0$ på kula gir $\mathbf{r}_u\times\mathbf{r}_v=\mathbf{0}$. Velg for eksempel $(u,v)=(\pi/4,0)$.`}
        </Trap>
        <Trap title="Feil i kilden" cite="[IMAX3012.pdf, s. 107–108]">
          {String.raw`Notatenes Eks. 2.26 (fluksen av $x\,\mathbf{i}+y\,\mathbf{j}+z\,\mathbf{k}$ ut av øvre halvkule) har svaret $\tfrac73\pi$. Riktig integrand er $\mathbf{F}\cdot(\mathbf{r}_u\times\mathbf{r}_v)=\sin^3u+\sin u\cos^2u=\sin u$, ikke $\dots+\sin u\cos^2v$. Det gir fluks $\int_0^{2\pi}\int_0^{\pi/2}\sin u\,du\,dv=2\pi$, som stemmer med at $\mathbf{F}\cdot\hat{\mathbf{n}}=1$ på enhetskula og at arealet av halvkula er $2\pi$. Eks. 2.27 (lukket halvkule med bunn) blir dermed $2\pi$, ikke $\tfrac73\pi$. Det bekreftes av Gauss: $\nabla\cdot\mathbf{F}=3$ ganger volumet $\tfrac23\pi$ gir $2\pi$.`}
        </Trap>
      </Section>
    </>
  )
}
