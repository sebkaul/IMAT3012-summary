import { useState } from 'react'
import {
  Section, MentalModel, Def, Eq, Example, FadedExample, Trap, Gap, Columns, Cite,
  Diagram, Svg, Arrow, Label, M, T, tone,
} from '../components'

// Variable colors (one role each, the whole page):
//   a = C = ∂S (randkurven)   b = F (feltet)   c = S (flaten)   d = n̂ (normalen)   e = curl F

export const meta = {
  title: "Stokes' teorem – indusert orientering, bytte av flate og Faradays lov",
  topic: 'integralteoremer',
  examWeight: {
    level: 'high',
    note: 'V2026-feb 7 (flervalg, kjegle, 8π), Prøve 2025 11 (curl-fluks 162π/11, tre løsningsveier), V2026-mai 10 (Faraday via Stokes, utfylling). H2025 har ingen direkte Stokes-oppgave, men H2025 8 (−8π) kan kontrolleres med curl.',
  },
  // PageLayout renders examTasks as plain text, so math is written in Unicode here.
  examTasks: [
    'V2026-feb task 7: curl-fluks over kjegla, 8π, via randsirkelen eller r_u × r_v. [26KontFebruar_IMAx3012_LF.pdf, s. 6–7]',
    'Prøve 2025 task 11: 162π/11, løst på tre måter: linjeintegral, Stokes to ganger via disk, og Gauss med div curl = 0. [25Prove_IMAx3012_LF.pdf, s. 23–24]',
    'V2026-mai task 10: Maxwell. Stokes på ∇ × E = −∂B/∂t gir Faradays lov på integralform (utfylling). [26Kont_IMAx3012_LF.pdf, s. 7]',
    'V2026-feb task 12b: ∇ × F = 2k for F = −y i + x j + z² k, med div curl = 0 som alternativ begrunnelse. [26KontFebruar_IMAx3012_LF.pdf, s. 15]',
  ],
  buildsOn: ['14-linjeintegral-skalarfelt', '15-parametriske-flater', '18-divergens-curl-laplace', '19-linjeintegral-vektorfelt', '20-konservative-felt-potensial', '22-greens-teorem', '23-fluksintegraler-3d', '24-divergenssetningen'],
  usedIn: ['35-formelark'],
  sources: [
    '[IMAX3012.pdf, s. 114–117]',
    '[Forelesning17.pdf, lysbilde 3–17]',
    '[26KontFebruar_IMAx3012_LF.pdf, s. 6–7, 14–15]',
    '[25Prove_IMAx3012_LF.pdf, s. 23–24]',
    '[26Kont_IMAx3012_LF.pdf, s. 7]',
    '[Høst2025_IMAA3012_LF.pdf, s. 5]',
  ],
  questions: [
    { id: 'p1', kind: 'pretest',
      q: "Hva sier Stokes' teorem?",
      a: String.raw`$\oint_C\mathbf{F}\cdot d\mathbf{r}=\iint_S(\nabla\times\mathbf{F})\cdot\hat{\mathbf{n}}\,dS$, der $C$ er randkurven til $S$ med positiv orientering. [IMAX3012.pdf, s. 115; Forelesning17.pdf, lysbilde 5]` },
    { id: 'p2', kind: 'pretest',
      q: String.raw`Hvordan finner du den positive retningen på $C$ når $\hat{\mathbf{n}}$ er gitt?`,
      a: String.raw`Gå langs $C$ med hodet i retning $\hat{\mathbf{n}}$. Har du flaten på venstre side, går du riktig vei. Alternativt: høyre tommel langs $\hat{\mathbf{n}}$, og fingrene krøller seg i positiv retning. [IMAX3012.pdf, s. 114; Forelesning17.pdf, lysbilde 4]` },
    { id: 'p3', kind: 'pretest',
      q: String.raw`Hva er $\iint_S\operatorname{curl}\mathbf{F}\cdot d\mathbf{S}$ over en lukket flate?`,
      a: String.raw`$0$. Det følger av Stokes ved å dele flaten i to, eller av Gauss fordi $\operatorname{div}\operatorname{curl}=0$. [Forelesning17.pdf, lysbilde 13]` },
    { id: 't1',
      q: String.raw`$\mathbf{F}=z^2\,\mathbf{i}+42y\,\mathbf{j}+x\,\mathbf{k}$, og $C$ er trekanten $(1,0,0)\to(0,1,0)\to(0,0,1)$, mot klokka sett fra førsteoktanten. Hva er $\oint_C\mathbf{F}\cdot d\mathbf{r}$?`,
      a: String.raw`$\nabla\times\mathbf{F}=(2z-1)\mathbf{j}$. Bruk planet $z=1-x-y$ oppover: $\int_0^1\int_0^{1-x}(1-2x-2y)\,dy\,dx=-\tfrac16$. [IMAX3012.pdf, s. 115; Forelesning17.pdf, lysbilde 8]` },
    { id: 't2',
      q: String.raw`Hva er $\iint_S\operatorname{curl}\mathbf{F}\cdot d\mathbf{S}$ over overflaten til terningen $[0,1]^3$? Begrunn på to måter.`,
      a: String.raw`$0$. Del flaten i to halvdeler med felles rand og motsatt indusert orientering, eller bruk Gauss med $\operatorname{div}\operatorname{curl}=0$. [Forelesning17.pdf, lysbilde 13, 16]` },
    { id: 't3',
      q: String.raw`H2025 8: $\oint_C\mathbf{F}\cdot d\mathbf{r}$ rundt sirkelen med radius 2 mot klokka, der $\mathbf{F}(\mathbf{r}(t))=2\sin t\,\mathbf{i}-2\cos t\,\mathbf{j}$, altså $\mathbf{F}=y\,\mathbf{i}-x\,\mathbf{j}$. Hva er svaret, og hvordan kontrollerer du det med curl?`,
      a: String.raw`LF regner direkte og får $-8\pi$. Kontroll: $\operatorname{curl}\mathbf{F}\cdot\mathbf{k}=-1-1=-2$, ganger arealet $4\pi$, gir $-8\pi$ ✓. [Høst2025_IMAA3012_LF.pdf, s. 5]` },
    { id: 't4',
      q: String.raw`Hvorfor kan ikke Stokes brukes på $(-y\,\mathbf{i}+x\,\mathbf{j})/(x^2+y^2)$ rundt enhetssirkelen?`,
      a: String.raw`Enhver flate med denne randen krysser $z$-aksen, der feltet ikke er definert. Svaret er $2\pi$, ikke $0$. [Forelesning17.pdf, lysbilde 14]` },
  ],
  equations: [
    {
      id: 'stokes', label: "Stokes' teorem (Teorem 2.9.1)",
      tex: String.raw`\oint_{\va{C}}\vb{\mathbf{F}}\cdot d\mathbf{r}=\iint_{\vc{S}}\ve{\operatorname{curl}\mathbf{F}}\cdot d\mathbf{S}=\iint_{\vc{S}}\ve{(\nabla\times\mathbf{F})}\cdot\vd{\hat{\mathbf{n}}}\,dS`,
      vars: [
        { sym: String.raw`\va{C}=\partial\vc{S}`, desc: 'randkurven, positivt orientert', unit: '—' },
        { sym: String.raw`\vd{\hat{\mathbf{n}}}`, desc: String.raw`valgt normal på $S$`, unit: '—' },
        { sym: String.raw`\ve{\nabla\times\mathbf{F}}`, desc: 'curl (rotasjon)', unit: '—' },
      ],
      note: String.raw`Gyldighet: $\mathbf{F}$ må være $C^1$ på hele $S$.`,
      cite: '[IMAX3012.pdf, s. 115; Forelesning17.pdf, lysbilde 5]',
      check: { status: 'verified', note: 'IMAX3012 s. 115, Teorem 2.9.1, og formelarket A.7 (s. 8), identisk.' },
    },
    {
      id: 'bytte', label: 'Bytte av flate',
      tex: String.raw`\iint_{\vc{S_1}}\ve{\operatorname{curl}\mathbf{F}}\cdot d\mathbf{S}=\iint_{\vc{S_2}}\ve{\operatorname{curl}\mathbf{F}}\cdot d\mathbf{S}\quad(\partial S_1=\partial S_2=\va{C},\ \text{samme orientering})`,
      vars: [],
      cite: '[Forelesning17.pdf, lysbilde 7]',
      check: { status: 'verified', note: 'Forelesning17 lysbilde 7, identisk (skrevet med ∮_C i midten).' },
    },
    {
      id: 'lukket', label: 'Lukket flate',
      tex: String.raw`\iint_{\vc{S}}\ve{\operatorname{curl}\mathbf{F}}\cdot d\mathbf{S}=\iiint_V\operatorname{div}(\ve{\operatorname{curl}\mathbf{F}})\,dV=0`,
      vars: [],
      cite: '[Forelesning17.pdf, lysbilde 13; 25Prove_IMAx3012_LF.pdf, s. 24]',
      check: { status: 'verified', note: 'Forelesning17 lysbilde 13, identisk.' },
    },
    {
      id: 'faraday', label: 'Faradays lov',
      tex: String.raw`\oint_{\va{C}}\mathbf{E}\cdot d\mathbf{r}=-\frac{\partial}{\partial t}\iint_{\vc{S}}\mathbf{B}\cdot d\mathbf{S}`,
      vars: [
        { sym: String.raw`\oint_C\mathbf{E}\cdot d\mathbf{r}`, desc: String.raw`spenningen rundt $C$`, unit: '—' },
        { sym: String.raw`\iint_S\mathbf{B}\cdot d\mathbf{S}`, desc: String.raw`magnetisk fluks gjennom $S$`, unit: '—' },
      ],
      note: String.raw`Faradays lov følger av $\nabla\times\mathbf{E}=-\partial\mathbf{B}/\partial t$ og Stokes, forutsatt at $\partial/\partial t$ kan flyttes ut av integralet. Notatene bruker $\mathbf{H}$ der forelesning og eksamen bruker $\mathbf{B}$.`,
      cite: '[IMAX3012.pdf, s. 116; Forelesning17.pdf, lysbilde 15; 26Kont_IMAx3012_LF.pdf, s. 7]',
      check: { status: 'verified', note: String.raw`Forelesning17 lysbilde 15, identisk. IMAX3012 s. 116 har samme lov med $\mathbf{H}$ i stedet for $\mathbf{B}$ (som innholdet nevner).` },
    },
  ],
}

// ---- 2D helpers -----------------------------------------------------------------
function frame({ xr, yr, w, h, pad = 30 }) {
  const sx = (w - 2 * pad) / (xr[1] - xr[0]), sy = (h - 2 * pad) / (yr[1] - yr[0])
  return { X: (x) => pad + (x - xr[0]) * sx, Y: (y) => h - pad - (y - yr[0]) * sy, sx, sy, xr, yr, w, h, pad }
}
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
function Wire({ P, r, u, v, nu = 8, nv = 8, t = 'var-c', w = 1 }) {
  const out = []
  for (let i = 0; i <= nu; i++) { const uu = u[0] + ((u[1] - u[0]) * i) / nu; out.push(<polyline key={`u${i}`} points={poly3(P, samp((vv) => r(uu, vv), v[0], v[1], 40))} style={line(t, { strokeWidth: w, opacity: 0.6 })} />) }
  for (let j = 0; j <= nv; j++) { const vv = v[0] + ((v[1] - v[0]) * j) / nv; out.push(<polyline key={`v${j}`} points={poly3(P, samp((uu) => r(uu, vv), u[0], u[1], 40))} style={line(t, { strokeWidth: w, opacity: 0.6 })} />) }
  return <g>{out}</g>
}
// arrowhead along a 3D circle at angle t (counter-clockwise seen from above)
function CircArrow3({ P, R, z, t, dir = 1, tone: tn = 'var-a' }) {
  const a = [R * Math.cos(t), R * Math.sin(t), z], b = [R * Math.cos(t + dir * 0.12), R * Math.sin(t + dir * 0.12), z]
  return <Arrow x1={P(a)[0]} y1={P(a)[1]} x2={P(b)[0]} y2={P(b)[1]} t={tn} head={11} />
}
const circle3 = (R, z) => samp((t) => [R * Math.cos(t), R * Math.sin(t), z], 0, TAU, 90)

// ---- Visual 1: induced orientation -----------------------------------------------------
function Induced() {
  const r = (s, t) => [s * Math.cos(t), s * Math.sin(t), 0.9 * (1 - s * s)]
  const P = fitView({ az: 30, el: 24, pts: [...cloud(r, [0, 1], [0, TAU]), [0, 0, 1.9], [-0.2, -1.25, 0.9]], w: 280, h: 240 })
  // walker at the front of the rim
  const tw = -1.35, base = [Math.cos(tw), Math.sin(tw), 0]
  const head = add(base, [0, 0, 0.55])
  const [bx, by] = P(base), [hx, hy] = P(head)
  return (
    <div style={{ width: '100%' }}>
      <Columns>
        <Svg w={280} h={240} label="Flaten S med normal n̂, randkurven C med pil og en gående person med hodet langs n̂ og flaten til venstre">
          <Wire P={P} r={r} u={[0, 1]} v={[0, TAU]} nu={4} nv={10} />
          <polyline points={poly3(P, circle3(1, 0))} style={line('var-a', { strokeWidth: 3 })} />
          {[0.6, 2.4, 4.1].map((t) => <CircArrow3 key={t} P={P} R={1} z={0} t={t} />)}
          <Arrow3 P={P} from={[0, 0, 0.9]} vec={[0, 0, 0.8]} t="var-d" label="n̂" />
          {/* stick figure */}
          <line x1={bx} y1={by} x2={hx} y2={hy + 8} style={line('ink', { strokeWidth: 2 })} />
          <circle cx={hx} cy={hy + 3} r={6} style={{ ...line('ink', { strokeWidth: 2 }), fill: 'var(--bg)' }} />
          <line x1={bx - 7} y1={by - 18} x2={bx + 7} y2={by - 22} style={line('ink', { strokeWidth: 2 })} />
          <line x1={bx} y1={by} x2={bx - 6} y2={by + 10} style={line('ink', { strokeWidth: 2 })} />
          <line x1={bx} y1={by} x2={bx + 6} y2={by + 10} style={line('ink', { strokeWidth: 2 })} />
          <Label x={P([0.95, 0.4, 0])[0] + 8} y={P([0.95, 0.4, 0])[1] + 16} t="var-a" anchor="start">C</Label>
          <Label x={P(r(0.5, 2.2))[0] - 10} y={P(r(0.5, 2.2))[1]} t="var-c" anchor="end">S</Label>
        </Svg>
        <Svg w={200} h={240} label="Høyrehånd: tommel langs n̂, fingrene krøller seg i positiv retning">
          <Arrow x1={100} y1={170} x2={100} y2={40} t="var-d" />
          <Label x={110} y={48} t="var-d" anchor="start">n̂ (tommel)</Label>
          <ellipse cx={100} cy={150} rx={62} ry={20} style={line('var-a', { strokeWidth: 3 })} />
          <Arrow x1={70} y1={168} x2={86} y2={170} t="var-a" head={11} />
          <Arrow x1={132} y1={132} x2={116} y2={130} t="var-a" head={11} />
          <Label x={100} y={205} t="var-a">fingrene: retningen på C</Label>
        </Svg>
      </Columns>
    </div>
  )
}

// ---- Visual 2: same boundary, two surfaces -----------------------------------------------
function TwoSurfaces() {
  const dome = (u, v) => [Math.sin(u) * Math.cos(v), Math.sin(u) * Math.sin(v), Math.cos(u)]
  const P = fitView({ az: 30, el: 22, pts: [...cloud(dome, [0, Math.PI / 2], [0, TAU]), [0, 0, 1.7], [0.6, 0.3, -0.1]], w: 280, h: 240 })
  return (
    <Svg w={280} h={240} label="En kuppel S1 og en disk S2 med felles rand C; begge normalene peker samme vei gjennom C">
      <polygon points={poly3(P, circle3(1, 0))} style={{ fill: tint('var-e', 16), stroke: 'none' }} />
      <Wire P={P} r={dome} u={[0, Math.PI / 2]} v={[0, TAU]} nu={4} nv={10} />
      <polyline points={poly3(P, circle3(1, 0))} style={line('var-a', { strokeWidth: 3 })} />
      {[0.6, 2.4, 4.1].map((t) => <CircArrow3 key={t} P={P} R={1} z={0} t={t} />)}
      <Arrow3 P={P} from={[0, 0, 1]} vec={[0, 0, 0.6]} t="var-d" label="n̂ på S₁" />
      <Arrow3 P={P} from={[0.35, -0.2, 0]} vec={[0, 0, 0.45]} t="var-d" label="n̂ på S₂" lx={6} ly={10} />
      <Label x={P(dome(0.9, 2.3))[0] - 10} y={P(dome(0.9, 2.3))[1]} t="var-c" anchor="end">S₁</Label>
      <Label x={P([0.2, 0.75, 0])[0]} y={P([0.2, 0.75, 0])[1] + 6} t="var-e" size={13}>S₂</Label>
      <Label x={P([0.95, -0.3, 0])[0] - 4} y={P([0.95, -0.3, 0])[1] + 18} t="var-a">C</Label>
    </Svg>
  )
}

// ---- Visual 3: cone with lid ------------------------------------------------------------
function Cone() {
  const r = (s, t) => [s * Math.cos(t), s * Math.sin(t), s]
  const P = fitView({ az: 30, el: 18, pts: [...cloud(r, [0, 2], [0, TAU]), [0.9, -0.3, 2.6], [0, 3.4, 2]], w: 280, h: 260 })
  const nrm = (s, t) => { const n = [-Math.cos(t), -Math.sin(t), 1]; const L = Math.hypot(...n); return n.map((c) => (0.6 * c) / L) }
  return (
    <Svg w={280} h={260} label="Kjegla z = √(x² + y²) for 0 ≤ z ≤ 2 med normal oppover og randsirkelen ved z = 2 mot klokka sett ovenfra">
      <Wire P={P} r={r} u={[0, 2]} v={[0, TAU]} nu={4} nv={12} />
      <polyline points={poly3(P, circle3(2, 2))} style={line('var-a', { strokeWidth: 3 })} />
      {[0.6, 2.4, 4.1].map((t) => <CircArrow3 key={t} P={P} R={2} z={2} t={t} />)}
      {[[1.2, -1.2], [1.2, 0.6], [1.6, -2.4]].map(([s, t], i) => <Arrow3 key={i} P={P} from={r(s, t)} vec={nrm(s, t)} t="var-d" head={8} />)}
      <Label x={P([0, 2, 2])[0] + 8} y={P([0, 2, 2])[1] + 4} t="var-a" anchor="start">C: z = 2</Label>
      <Label x={P(r(1.0, 2.6))[0] - 8} y={P(r(1.0, 2.6))[1]} t="var-c" anchor="end">S</Label>
    </Svg>
  )
}

// ---- Visual 4: the field around the z-axis -------------------------------------------------
function ZAxis() {
  const F = frame({ xr: [-2, 2], yr: [-2, 2], w: 220, h: 220, pad: 6 })
  const sw = (x, y) => { const r2 = x * x + y * y; return [-y / r2, x / r2] }
  const P = fitView({ az: 30, el: 22, pts: [[-1.2, -1.2, -0.2], [1.2, 1.2, -0.2], [1.2, -1.2, 0], [-1.2, 1.2, 0], [0, 0, -1.2], [0, 0, 1.4]], w: 220, h: 220, pad: 14 })
  return (
    <div style={{ width: '100%' }}>
      <Columns>
        <div style={{ textAlign: 'center' }}>
          <Svg w={220} h={220} label="Virvelfeltet (−y, x)/(x² + y²) sett ovenfra">
            <Quiver F={F} f={sw} nx={10} ny={10} k={0.5} max={0.3} skip={(x, y) => Math.hypot(x, y) < 0.25} />
            <circle cx={F.X(0)} cy={F.Y(0)} r={1.2 * F.sx} style={line('var-a', { strokeWidth: 2.5 })} />
            <circle cx={F.X(0)} cy={F.Y(0)} r={4} style={{ ...line('ink', { strokeWidth: 1.5 }), fill: 'var(--bg)' }} />
          </Svg>
          <div style={{ fontSize: '0.9em' }}>sett ovenfra</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <Svg w={220} h={220} label="En flate med randen C må punkteres av z-aksen">
            <line x1={P([0, 0, -1.2])[0]} y1={P([0, 0, -1.2])[1]} x2={P([0, 0, 0])[0]} y2={P([0, 0, 0])[1]} style={line('trap', { strokeWidth: 2, strokeDasharray: '4 3' })} />
            <polygon points={poly3(P, circle3(1, 0))} style={{ ...line('var-a', { strokeWidth: 2.5 }), fill: tint('var-c', 18) }} />
            <Arrow x1={P([0, 0, 0])[0]} y1={P([0, 0, 0])[1]} x2={P([0, 0, 1.4])[0]} y2={P([0, 0, 1.4])[1]} t="trap" head={8} />
            <circle cx={P([0, 0, 0])[0]} cy={P([0, 0, 0])[1]} r={5} style={{ fill: tone('trap') }} />
            <Label x={P([0, 0, 1.4])[0] + 8} y={P([0, 0, 1.4])[1] + 6} t="trap" anchor="start" size={12}>z-aksen</Label>
          </Svg>
          <div style={{ fontSize: '0.9em' }}>flaten punkteres av z-aksen</div>
        </div>
      </Columns>
    </div>
  )
}

// ---- Interactive: the surface does not matter -----------------------------------------------
function AnySurface() {
  const [R, setR] = useState(2)
  const [surf, setSurf] = useState('kjegle')
  const surfaces = {
    lokk: { r: (s, t) => [s * Math.cos(t), s * Math.sin(t), R], u: [0, R], lbl: 'lokk (disk)' },
    kjegle: { r: (s, t) => [s * Math.cos(t), s * Math.sin(t), s], u: [0, R], lbl: 'kjegle' },
    halvkule: { r: (u, t) => [R * Math.sin(u) * Math.cos(t), R * Math.sin(u) * Math.sin(t), R + R * Math.cos(u)], u: [0, Math.PI / 2], lbl: 'halvkule' },
  }
  const S = surfaces[surf]
  const P = view({ az: 30, el: 20, s: 42, cx: 170, cy: 300 })
  const val = 2 * Math.PI * R * R
  const btn = (k) => (
    <button key={k} type="button" onClick={() => setSurf(k)} aria-pressed={surf === k}
      style={{ padding: '4px 12px', marginRight: 6, marginBottom: 4, borderRadius: 6, border: `1px solid ${tone('var-c')}`, background: surf === k ? tint('var-c', 18) : 'transparent', color: 'inherit', cursor: 'pointer' }}>
      {surfaces[k].lbl}
    </button>
  )
  return (
    <Diagram title="Flaten spiller ingen rolle: F = −y i + x j + z² k"
      caption={String.raw`Randsirkelen har radius $R$ i høyde $z=R$. Bryteren velger flate med samme rand: lokk, kjegle eller halvkule. Siden $\nabla\times\mathbf{F}=2\mathbf{k}$, er curl-fluksen $2\cdot\pi R^2$ uansett flate, og lik linjeintegralet. Slider $R\in[0.5,3]$; ved $R=2$ er svaret $8\pi$.`}
      cite="[26KontFebruar_IMAx3012_LF.pdf, s. 6, 15; Forelesning17.pdf, lysbilde 7]">
      <div style={{ width: '100%' }}>
        <div style={{ marginBottom: 8 }}>{Object.keys(surfaces).map(btn)}</div>
        <div className="plot-controls">
          <label><span className="plot-param"><M>R</M> = <strong>{R.toFixed(2)}</strong></span>
            <input type="range" min={0.5} max={3} step={0.05} value={R} onChange={(e) => setR(Number(e.target.value))} /></label>
        </div>
        <Columns>
          <Svg w={340} h={340} label="Flaten med randsirkelen og normal oppover">
            {[[2.2, 0, 0], [0, 3.6, 0], [0, 0, 6.6]].map((v, i) => <Arrow key={i} x1={P([0, 0, 0])[0]} y1={P([0, 0, 0])[1]} x2={P(v)[0]} y2={P(v)[1]} t="muted" head={7} />)}
            <Label x={P([0, 0, 6.6])[0] + 6} y={P([0, 0, 6.6])[1] + 4} t="muted" anchor="start" size={12}>z</Label>
            {surf === 'lokk' && <polygon points={poly3(P, circle3(R, R))} style={{ fill: tint('var-c', 18), stroke: 'none' }} />}
            <Wire P={P} r={S.r} u={S.u} v={[0, TAU]} nu={4} nv={12} />
            <polyline points={poly3(P, circle3(R, R))} style={line('var-a', { strokeWidth: 3 })} />
            {[0.6, 2.4, 4.1].map((t) => <CircArrow3 key={t} P={P} R={R} z={R} t={t} />)}
            <Arrow3 P={P} from={surf === 'halvkule' ? [0, 0, 2 * R] : surf === 'kjegle' ? [0, 0, 0] : [0, 0, R]} vec={[0, 0, 1.2]} t="var-d" label="n̂" />
          </Svg>
          <div style={{ alignSelf: 'center', textAlign: 'center' }}>
            <p><M>{String.raw`\ve{\nabla\times\mathbf{F}}=2\mathbf{k}`}</M></p>
            <p><M>{String.raw`\iint_{\vc{S}}\ve{\operatorname{curl}\mathbf{F}}\cdot d\mathbf{S}=2\cdot\pi R^2=${val.toFixed(3)}`}</M></p>
            <p><M>{String.raw`\oint_{\va{C}}\mathbf{F}\cdot d\mathbf{r}=\int_0^{2\pi}R^2\,dt=${val.toFixed(3)}`}</M></p>
            <p><T text={String.raw`($8\pi\approx25.133$)`} /></p>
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
      <Section kind="intuition" title="Green der området bøyer seg ut i rommet">
        <MentalModel>
          <p><T text={String.raw`Stokes er Greens teorem der området får lov til å bøye seg ut i rommet. Sirkulasjonen rundt kanten er lik summen av rotasjonen ($\ve{\operatorname{curl}}$) over flaten.`} /> <C c="[Forelesning17.pdf, lysbilde 3, 5]" /> <T text="Mønsteret er det samme som i fundamentalteoremet, Green og Gauss: randen bestemmer integralet av den «deriverte» inni." /> <C c="[Forelesning17.pdf, lysbilde 3]" /></p>
          <p><T text="Det praktiske poenget er at flaten ikke spiller noen rolle. To flater med samme randkurve og samme orientering gir samme curl-fluks, så du bytter en stygg flate med et flatt lokk." /> <C c="[Forelesning17.pdf, lysbilde 7; IMAX3012.pdf, s. 115]" /></p>
          <p><T text={String.raw`Fortegnet styres av koblingen mellom $\vd{\hat{\mathbf{n}}}$ og retningen på $\va{C}$. Snur du den ene, må du snu den andre.`} /> <C c="[Forelesning17.pdf, lysbilde 4]" /></p>
          <p><T text="På eksamen brukes Stokes oftest begge veier. Enten blir en curl-fluks et lett linjeintegral rundt en sirkel, eller en curl-fluks over en buet flate blir fluksen gjennom en disk med samme rand." /> <C c="[26KontFebruar_IMAx3012_LF.pdf, s. 6; 25Prove_IMAx3012_LF.pdf, s. 23–24]" /></p>
        </MentalModel>
      </Section>

      <Section kind="definition" title="Begreper">
        <Diagram title="Indusert orientering" cite="[IMAX3012.pdf, s. 114; Forelesning17.pdf, lysbilde 4]"
          caption={String.raw`Venstre: gå langs $C$ med hodet langs $\hat{\mathbf{n}}$ og flaten til venstre. Høyre: høyre tommel langs $\hat{\mathbf{n}}$, og fingrene krøller seg i positiv retning.`}>
          <Induced />
        </Diagram>
        <Columns>
          <Def term="Randkurve" cite="[IMAX3012.pdf, s. 114]">
            {String.raw`Den lukkede kurven $\va{C}$ rundt kanten av en åpen flate $\vc{S}$.`}
          </Def>
          <Def term="Indusert (positiv) orientering" cite="[IMAX3012.pdf, s. 114–115; Forelesning17.pdf, lysbilde 4]">
            {String.raw`Valget av $\vd{\hat{\mathbf{n}}}$ på $S$ bestemmer retningen på $C$, enten med gå-regelen eller høyrehåndsregelen. Hele kurset bruker denne koblingen.`}
          </Def>
        </Columns>
        <Columns>
          <Def term="Forutsetninger" cite="[Forelesning17.pdf, lysbilde 5]">
            {String.raw`$S$ er orientert og glatt. $C$ er enkel, lukket og glatt. $\mathbf{F}$ har kontinuerlige førsteordens partiellderiverte.`}
          </Def>
          <Def term="Green som spesialtilfelle" cite="[Forelesning17.pdf, lysbilde 6]">
            {String.raw`Med $S=D$ i $xy$-planet og $\hat{\mathbf{n}}=\mathbf{k}$ er $\operatorname{curl}\mathbf{F}\cdot\mathbf{k}=Q_x-P_y$. Da blir Stokes til Green på sirkulasjonsform.`}
          </Def>
        </Columns>
        <Columns>
          <Diagram title="Samme rand, to flater" cite="[Forelesning17.pdf, lysbilde 7]"
            caption={String.raw`En kuppel $S_1$ og en disk $S_2$ med felles rand $C$. Begge normalene peker «samme vei» gjennom $C$.`}>
            <TwoSurfaces />
          </Diagram>
          <div>
            <Def term="Flateuavhengighet" cite="[Forelesning17.pdf, lysbilde 7]">
              {String.raw`$\iint_{S_1}\operatorname{curl}\mathbf{F}\cdot d\mathbf{S}=\oint_C\mathbf{F}\cdot d\mathbf{r}=\iint_{S_2}\operatorname{curl}\mathbf{F}\cdot d\mathbf{S}$ når orienteringene passer. Et flatt lokk i et koordinatplan er nesten alltid det enkleste valget.`}
            </Def>
            <Def term="Lukkede flater" cite="[Forelesning17.pdf, lysbilde 13]">
              {String.raw`$\iint_S\operatorname{curl}\mathbf{F}\cdot d\mathbf{S}=0$.`}
            </Def>
            <Def term="Curl som sirkulasjon per areal" cite="[Forelesning17.pdf, lysbilde 17]">
              {String.raw`$\operatorname{curl}\mathbf{F}(P)\cdot\hat{\mathbf{n}}=\lim_{\varepsilon\to0}\frac{1}{\pi\varepsilon^2}\oint_{C_\varepsilon}\mathbf{F}\cdot d\mathbf{r}$.`}
            </Def>
          </div>
        </Columns>
        <Columns>
          <Diagram title="Kjegle med lokk" cite="[26KontFebruar_IMAx3012_LF.pdf, s. 6, 14]"
            caption={String.raw`Kjegla $z=\sqrt{x^2+y^2}$ for $0\le z\le2$, normal med positiv $z$-komponent, og randsirkelen ved $z=2$ gjennomløpt mot klokka sett ovenfra.`}>
            <Cone />
          </Diagram>
          <Diagram title="Feltet rundt z-aksen" cite="[Forelesning17.pdf, lysbilde 14]"
            caption={String.raw`Virvelfeltet $(-y,x)/(x^2+y^2)$, og en flate med randen $C$ som må punkteres av $z$-aksen.`}>
            <ZAxis />
          </Diagram>
        </Columns>
        <Def term="Når Stokes ikke redder deg" cite="[Forelesning17.pdf, lysbilde 14]">
          {String.raw`$\mathbf{F}=(-y\,\mathbf{i}+x\,\mathbf{j})/(x^2+y^2)$ har curl $\mathbf{0}$, men sirkulasjonen rundt enhetssirkelen er $2\pi$. Enhver flate som spenner over $C$ krysser $z$-aksen, der feltet ikke er definert.`}
        </Def>
      </Section>

      <Section kind="equation" title="Formler">
        <Gap>kursmaterialet oppgir ingen generelle enheter for Stokes' teorem. Enhetskolonnen står derfor som «—».</Gap>
        <Eq id="stokes" />
        <Eq id="bytte" />
        <AnySurface />
        <Eq id="lukket" />
        <Eq id="faraday" />
      </Section>

      <Section kind="example" title="Eksempler">
        <Example
          title={String.raw`V2026-feb oppgave 7: $\mathbf{F}=[-y,\ x,\ z^2]$, $S$ er kjegla $z=\sqrt{x^2+y^2}$ for $0\le z\le2$, normal med positiv $z$-komponent. Finn $\iint_S(\nabla\times\mathbf{F})\cdot d\mathbf{S}$.`}
          cite="[26KontFebruar_IMAx3012_LF.pdf, s. 6–7]"
          steps={[
            { title: 'Randen', body: String.raw`Randen er sirkelen $x^2+y^2=4$ i planet $z=2$. Normalen peker oppover, så $\va{C}$ går mot klokka sett ovenfra: $\mathbf{r}(t)=2\cos t\,\mathbf{i}+2\sin t\,\mathbf{j}+2\mathbf{k}$.` },
            { title: 'Feltet på randen', body: String.raw`Da er $\mathbf{r}'(t)=-2\sin t\,\mathbf{i}+2\cos t\,\mathbf{j}$ og $\mathbf{F}(\mathbf{r}(t))=-2\sin t\,\mathbf{i}+2\cos t\,\mathbf{j}+4\mathbf{k}$.` },
            { title: 'Prikkprodukt', body: String.raw`$4\sin^2t+4\cos^2t=4$.` },
            { title: 'Stokes', body: String.raw`$\oint_C\mathbf{F}\cdot d\mathbf{r}=\int_0^{2\pi}4\,dt=8\pi$, alternativ (a).` },
            { title: 'Alternativ', body: String.raw`Parametriser $\mathbf{r}(u,v)=(u\cos v,u\sin v,u)$. Det gir $\vd{\mathbf{r}_u\times\mathbf{r}_v}=(-u\cos v,-u\sin v,u)$, som har positiv $z$-komponent ✓. Med $\ve{\nabla\times\mathbf{F}=2\mathbf{k}}$ blir integralet $\int_0^{2\pi}\int_0^2 2u\,du\,dv=8\pi$.` },
          ]}
        />
        <Trap title="Feil i kilden" cite="[26KontFebruar_IMAx3012_LF.pdf, s. 6]">
          {String.raw`LF kaller randen «en sirkel i $xy$-planet». Den ligger i planet $z=2$, slik parametriseringen deres selv viser.`}
        </Trap>
        <FadedExample
          title={String.raw`Prøve 2025 oppgave 11: fluksen $\iint_S(\nabla\times\mathbf{H})\cdot\hat{\mathbf{N}}\,dS$, der $S$ har randsirkelen $x^2+y^2=81$ i $xy$-planet`}
          cite="[25Prove_IMAx3012_LF.pdf, s. 23–24]"
          steps={[
            { body: String.raw`Hvilken kurve skal du regne linjeintegralet over, og hvordan parametriserer du den? Svar: $\mathbf{r}(t)=(9\cos t,9\sin t,0)$ med $\mathbf{r}'=(-9\sin t,9\cos t,0)$.`, hidden: true },
            { body: String.raw`Hva blir $\mathbf{H}(\mathbf{r}(t))\cdot\mathbf{r}'(t)$, når $\mathbf{H}(\mathbf{r}(t))=(-\tfrac{9}{11}\sin t,\ 1+\tfrac{9}{11}\cos t,\ e^{9(\cos t+\sin t)})$? Svar: $\tfrac{81}{11}+9\cos t$. $z$-komponenten bidrar ikke, fordi $z'=0$.`, hidden: true },
            { body: String.raw`Integrer. Svar: $\tfrac{81}{11}\cdot2\pi=\tfrac{162\pi}{11}$.`, hidden: true },
            { body: String.raw`Kontroller via disken $D$: hva er $(\nabla\times\mathbf{H})_z$ på $z=0$, og hvilket fortegn får du? Svar: $\tfrac{2}{11}$. Med Gauss og $\operatorname{div}\operatorname{curl}=0$ er $\iint_S=-\iint_D$ med $\hat{\mathbf{N}}=-\mathbf{k}$, og $-\big(-\tfrac{2}{11}\cdot81\pi\big)=\tfrac{162\pi}{11}$ ✓.`, hidden: true },
          ]}
        />
      </Section>

      <Section kind="trap" title="Eksamensfeller">
        <Trap title={String.raw`Feil retning på $C$`} cite="[26KontFebruar_IMAx3012_LF.pdf, s. 6; Forelesning17.pdf, lysbilde 4, 11]">
          {'Gjennomløper du kurven motsatt vei, får du motsatt fortegn. LF minner om dette: «pass på at orienteringen av ∂S er korrekt!»'}
        </Trap>
        <Trap title={String.raw`Lokket må ha den orienteringen som passer med $C$`} cite="[25Prove_IMAx3012_LF.pdf, s. 23–24]">
          {String.raw`Når du bruker en lukket flate og Gauss, peker disknormalen motsatt. Derfor står det $-\iint_D$.`}
        </Trap>
        <Trap title="Felt som ikke er definert på flaten" cite="[Forelesning17.pdf, lysbilde 14]">
          {String.raw`$(-y,x)/(x^2+y^2)$ har curl $\mathbf{0}$ men sirkulasjon $2\pi$.`}
        </Trap>
        <Trap title="Unødvendig parametrisering av flaten" cite="[26KontFebruar_IMAx3012_LF.pdf, s. 6–7; Forelesning17.pdf, lysbilde 10]">
          {String.raw`Når randen er en sirkel og $\mathbf{F}$ er enkel der, er linjeintegralet raskest. Er curl konstant, blir svaret curl ganger areal av lokket.`}
        </Trap>
        <Trap title="Feil teorem" cite="[26Kont_IMAx3012_LF.pdf, s. 7]">
          {'Faraday i integralform kommer fra Stokes, ikke Gauss eller Green. Det ble testet som utfylling i V2026-mai 10.'}
        </Trap>
        <Trap title="Feil i kilden" cite="[IMAX3012.pdf, s. 115]">
          {String.raw`Notatenes Eks. 2.32 skriver integranden som $(2z-1)\mathbf{j}\cdot\frac{\nabla f}{\|\nabla f\|}\,dA$. Med $dA$ skal det stå $\nabla f$ uten normering. Selve regningen bruker riktig $\nabla f$, og svaret $-\tfrac16$ stemmer.`}
        </Trap>
      </Section>
    </>
  )
}
