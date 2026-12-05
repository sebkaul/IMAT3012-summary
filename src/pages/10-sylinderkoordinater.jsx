import { useState } from 'react'
import {
  Section, MentalModel, Def, Eq, Example, FadedExample, Trap, Gap, Columns, Cite,
  Diagram, Svg, Arrow, Label, M, T, tone,
} from '../components'

// Variable colors (one role each, the whole page):
//   a = r   b = θ   f = z (height)
//   c = u₁ (floor)   d = u₂ (ceiling)   e = h₁, h₂ (radius limits)

export const meta = {
  title: 'Trippelintegraler i sylinderkoordinater – dV = r dz dr dθ',
  topic: 'multiple-integraler',
  examWeight: {
    level: 'high',
    note: 'På alle 4 sett: H2025 11d + 13d (volum), V2026-feb 12a (kjegle) + 13d (sylinder om y-aksen), V2026-mai 12 (sylinderflate), Prøve 2025 8a–b (masse/tyngdepunkt) + 3c (tplquad)',
  },
  // PageLayout renders examTasks as plain text, so math is written in Unicode here.
  examTasks: [
    'H2025 task 11d: volumet under z = ½r² over √3 ≤ r ≤ 2√2, 0 ≤ θ ≤ π, satt opp i sylinderkoordinater og regnet med tplquad, gir ≈ 21.598. [Høst2025_IMAA3012_LF.pdf, s. 9]',
    'H2025 task 13d: paraboloidvolumet ∫₀^{2π} ∫₀^{√3} ∫₀^{3−r²} r dz dr dθ = 9π/2. [Høst2025_IMAA3012_LF.pdf, s. 14]',
    'V2026-feb task 12a: kjeglevolumet 8π/3. [26KontFebruar_IMAx3012_LF.pdf, s. 15]',
    'V2026-feb task 13d: volumet mellom flaten og xz-planet, med sylinderkoordinater i xz-planet, gir ≈ 21.598. [26KontFebruar_IMAx3012_LF.pdf, s. 17]',
    'Prøve 2025 task 8a–b: masse og z̄ for legemet mellom kjegle og paraboloide, med z̄ = (458 + 37√37)/166 ≈ 4.11. [25Prove_IMAx3012_LF.pdf, s. 16–19]',
    'Prøve 2025 task 3c: tplquad av ∫₀¹ ∫₀^π ∫₀^{2cos θ} (sin θ + r²) dr dθ dz ≈ 0. [25Prove_IMAx3012_LF.pdf, s. 3–4]',
  ],
  buildsOn: ['03-integrasjon-og-polar-repetisjon', '07-polarkoordinater-dobbeltintegral', '08-variabelbytte-jacobi', '09-trippelintegraler-kartesisk'],
  usedIn: ['11-kulekoordinater', '12-tyngdepunkt-og-treghetsmoment', '13-numerisk-integrasjon', '15-parametriske-flater', '24-divergenssetningen'],
  sources: [
    '[IMAX3012.pdf, s. 47–50]',
    '[Formelark_Matte3.pdf, s. 4]',
    '[Forelsening6.pdf, lysbilde 3–9]',
    '[Høst2025_IMAA3012_LF.pdf, s. 9, 14]',
    '[26KontFebruar_IMAx3012_LF.pdf, s. 14–15, 17]',
    '[25Prove_IMAx3012_LF.pdf, s. 3–4, 16–19]',
  ],
  questions: [
    { id: 'p1', kind: 'pretest',
      q: String.raw`Hvordan henger sylinderkoordinater $(r,\theta,z)$ sammen med kartesiske?`,
      a: String.raw`$x=r\cos\theta$, $y=r\sin\theta$, $z=z$, altså polarkoordinater i $xy$-planet pluss uendret $z$. [IMAX3012.pdf, s. 48; Forelsening6.pdf, lysbilde 5–6]` },
    { id: 'p2', kind: 'pretest',
      q: 'Hva er volumelementet?',
      a: String.raw`$dV=r\,dz\,dr\,d\theta$. [IMAX3012.pdf, s. 49, Def. 1.10]` },
    { id: 'p3', kind: 'pretest',
      q: String.raw`Hvordan ser kjeglen $z=\sqrt{x^2+y^2}$ ut i sylinderkoordinater?`,
      a: String.raw`$z=r$. [25Prove_IMAx3012_LF.pdf, s. 16–17]` },
    { id: 't1',
      q: String.raw`Utled $dV$ i sylinderkoordinater fra Jacobimatrisen.`,
      a: String.raw`Utvid langs siste rad, $(0,0,1)$. Da blir determinanten $1\cdot\begin{vmatrix}\cos\theta&-r\sin\theta\\\sin\theta&r\cos\theta\end{vmatrix}=r$, så $dV=r\,dz\,dr\,d\theta$. [IMAX3012.pdf, s. 49]` },
    { id: 't2',
      q: String.raw`Finn volumet av legemet under $z=3-r^2$ og over $xy$-planet.`,
      a: String.raw`$\int_0^{2\pi}\int_0^{\sqrt3}\int_0^{3-r^2}r\,dz\,dr\,d\theta=2\pi\int_0^{\sqrt3}(3-r^2)r\,dr=\tfrac92\pi$. [Høst2025_IMAA3012_LF.pdf, s. 14]` },
    { id: 't3',
      q: String.raw`Hvorfor er $\bar x=\bar y=0$ for legemet i Prøve 2025 8?`,
      a: String.raw`Legemet er symmetrisk om $z$-aksen og tettheten er konstant. [25Prove_IMAx3012_LF.pdf, s. 19]` },
    { id: 't4',
      q: String.raw`Flaten er $\mathbf{r}(u,v)=(v\cos u,\tfrac12v^2,v\sin u)$. Hvilken akse har rotasjonssymmetri, og hva er volumelementet?`,
      a: String.raw`$y$-aksen. Polarkoordinatene ligger i $xz$-planet, og $dV=r\,dy\,dr\,d\theta$. [26KontFebruar_IMAx3012_LF.pdf, s. 17]` },
  ],
  equations: [
    {
      id: 'syl', label: 'Volumelement og trippelintegral i sylinderkoordinater',
      tex: String.raw`\iiint_E f\,dV=\int_\alpha^\beta\int_{\ve{h_1(\theta)}}^{\ve{h_2(\theta)}}\int_{\vc{u_1}}^{\vd{u_2}}\va{r}\,f(\va{r}\cos\vb{\theta},\va{r}\sin\vb{\theta},\vf{z})\,d\vf{z}\,d\va{r}\,d\vb{\theta}`,
      vars: [
        { sym: String.raw`\va{r}`, desc: String.raw`avstand til $z$-aksen`, unit: '—' },
        { sym: String.raw`\vb{\theta}`, desc: String.raw`vinkel i $xy$-planet fra positiv $x$-akse`, unit: '\\mathrm{rad}' },
        { sym: String.raw`\vf{z}`, desc: 'høyde', unit: '—' },
        { sym: String.raw`\vc{u_1},\vd{u_2}`, desc: String.raw`gulv og tak, uttrykt i $r,\theta$`, unit: '—' },
        { sym: String.raw`\ve{h_1},\ve{h_2}`, desc: 'indre og ytre radius', unit: '—' },
      ],
      cite: '[IMAX3012.pdf, s. 49]',
      check: { status: 'verified', note: 'IMAX3012 s. 49, Def. 1.10 og integralformelen rett under, identisk.' },
    },
    {
      id: 'jac', label: 'Jacobideterminant for sylinderkoordinater',
      tex: String.raw`\frac{\partial(x,y,z)}{\partial(\va{r},\vb{\theta},\vf{z})}=\begin{vmatrix}\cos\theta&-r\sin\theta&0\\\sin\theta&r\cos\theta&0\\0&0&1\end{vmatrix}=\va{r}`,
      vars: [{ sym: '—', desc: String.raw`samme som polar, fordi $z$ følger med uendret`, unit: '—' }],
      cite: '[IMAX3012.pdf, s. 49]',
      check: { status: 'verified', note: 'IMAX3012 s. 49, Jacobimatrisen og utviklingen langs siste rad, identisk.' },
    },
  ],
}

// ---- 3D helper ------------------------------------------------------------------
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
const poly3 = (P, list) => list.map((p) => P(p).join(',')).join(' ')
function Axes3({ P, len = [1, 1, 1], labels = ['x', 'y', 'z'] }) {
  return [[len[0], 0, 0], [0, len[1], 0], [0, 0, len[2]]].map((v, i) => {
    const [x1, y1] = P([0, 0, 0]), [x2, y2] = P(v)
    return <g key={i}><Arrow x1={x1} y1={y1} x2={x2} y2={y2} t="muted" head={8} /><Label x={x2 + (i === 0 ? -10 : 6)} y={y2 + (i === 2 ? -4 : 14)} t="muted" anchor="start" size={13}>{labels[i]}</Label></g>
  })
}
const line = (t, extra = {}) => ({ fill: 'none', stroke: tone(t), strokeWidth: 2, ...extra })
const area = (t, pct = 16) => ({ fill: `color-mix(in srgb, ${tone(t)} ${pct}%, transparent)`, stroke: 'none' })
const samp = (f, a, b, n = 60) => Array.from({ length: n + 1 }, (_, i) => f(a + ((b - a) * i) / n))
const cyl = (r, t, z) => [r * Math.cos(t), r * Math.sin(t), z]
const Txt3 = ({ P, p, children, t = 'ink', dx = 0, dy = 0, anchor = 'middle', size = 13 }) => {
  const [x, y] = P(p)
  return <Label x={x + dx} y={y + dy} t={t} anchor={anchor} size={size}>{children}</Label>
}

// ---- Visual 1: cylindrical coordinates of a point ----------------------------------
function CylPoint() {
  const r = 1.6, th = 0.9, z = 1.5
  const P = fitView({ az: 30, el: 22, pts: [[0, 0, 0], [2.2, 0, 0], [0, 2.2, 0], [0, 0, 2.2]], w: 320, h: 290 })
  const Q = cyl(r, th, z), Q0 = cyl(r, th, 0)
  const [qx, qy] = P(Q)
  return (
    <Svg w={320} h={290} label="Punktet (r, θ, z) med projeksjon i xy-planet, vinkel θ, avstand r og høyde z">
      <Axes3 P={P} len={[2.2, 2.2, 2.2]} />
      <polyline points={poly3(P, samp((t) => cyl(r, t, 0), 0, 1.57, 40))} style={line('muted', { strokeWidth: 1, strokeDasharray: '3 4' })} />
      <polyline points={poly3(P, [[0, 0, 0], Q0])} style={line('var-a', { strokeWidth: 3 })} />
      <polyline points={poly3(P, samp((t) => cyl(0.55, t, 0), 0, th, 20))} style={line('var-b', { strokeWidth: 2 })} />
      <polyline points={poly3(P, [Q0, Q])} style={line('var-f', { strokeWidth: 2, strokeDasharray: '5 4' })} />
      <polyline points={poly3(P, [[0, 0, z], Q])} style={line('muted', { strokeWidth: 1, strokeDasharray: '2 4' })} />
      <circle cx={qx} cy={qy} r={5} style={{ fill: tone('ink') }} />
      {(() => { const [x, y] = P(Q0); return <circle cx={x} cy={y} r={3.5} style={{ fill: tone('muted') }} /> })()}
      <Txt3 P={P} p={Q} dx={8} dy={-6} anchor="start">(r, θ, z)</Txt3>
      <Txt3 P={P} p={Q0} dx={8} dy={14} anchor="start" t="muted" size={12}>(r, θ, 0)</Txt3>
      <Txt3 P={P} p={cyl(r / 2, th, 0)} t="var-a" dx={-4} dy={-8}>r</Txt3>
      <Txt3 P={P} p={cyl(0.7, th / 2, 0)} t="var-b" dx={4} dy={12}>θ</Txt3>
      <Txt3 P={P} p={cyl(r, th, z / 2)} t="var-f" dx={8} anchor="start">z</Txt3>
    </Svg>
  )
}

// ---- Visual 2: volume element (cake slice) ---------------------------------------
function CylElement() {
  const r = 1.6, dr = 0.6, t0 = 0.35, dt = 0.4, z0 = 0.6, dz = 0.7
  const P = fitView({ az: 65, el: 26, pts: [[0, 0, 0], [2.4, 0, 0], [0, 1.6, 0], [0, 0, 1.6], cyl(r + dr, t0, 0), cyl(r + dr, t0 + dt, z0 + dz)], w: 320, h: 290, pad: 30 })
  const arc = (R, z, a, b) => samp((t) => cyl(R, t, z), a, b, 14)
  const top = [...arc(r, z0 + dz, t0, t0 + dt), ...arc(r + dr, z0 + dz, t0 + dt, t0)]
  const front = [...arc(r + dr, z0, t0, t0 + dt), ...arc(r + dr, z0 + dz, t0 + dt, t0)]
  const side = [cyl(r, t0, z0), cyl(r + dr, t0, z0), cyl(r + dr, t0, z0 + dz), cyl(r, t0, z0 + dz)]
  return (
    <Svg w={320} h={290} label="Lite volumelement med kantene Δr, rΔθ og Δz">
      <Axes3 P={P} len={[2.4, 1.6, 1.6]} />
      <polyline points={poly3(P, [[0, 0, 0], cyl(2.4, t0, 0)])} style={line('muted', { strokeWidth: 1, strokeDasharray: '3 4' })} />
      <polyline points={poly3(P, [[0, 0, 0], cyl(2.4, t0 + dt, 0)])} style={line('muted', { strokeWidth: 1, strokeDasharray: '3 4' })} />
      <polygon points={poly3(P, [...arc(r, 0, t0, t0 + dt), ...arc(r + dr, 0, t0 + dt, t0)])} style={area('muted', 18)} />
      <polygon points={poly3(P, side)} style={{ ...area('topic', 28), stroke: tone('topic'), strokeWidth: 1.5 }} />
      <polygon points={poly3(P, front)} style={{ ...area('topic', 22), stroke: tone('topic'), strokeWidth: 1.5 }} />
      <polygon points={poly3(P, top)} style={{ ...area('topic', 38), stroke: tone('topic'), strokeWidth: 1.5 }} />
      <polyline points={poly3(P, [cyl(r, t0, z0), cyl(r + dr, t0, z0)])} style={line('var-a', { strokeWidth: 3 })} />
      <polyline points={poly3(P, arc(r + dr, z0 + dz, t0, t0 + dt))} style={line('var-b', { strokeWidth: 3 })} />
      <polyline points={poly3(P, [cyl(r + dr, t0 + dt, z0), cyl(r + dr, t0 + dt, z0 + dz)])} style={line('var-f', { strokeWidth: 3 })} />
      <Txt3 P={P} p={cyl(r + dr / 2, t0, z0)} t="var-a" dx={-12} dy={14}>Δr</Txt3>
      <Txt3 P={P} p={cyl(r + dr, t0 + dt / 2, z0 + dz)} t="var-b" dy={-8}>r Δθ</Txt3>
      <Txt3 P={P} p={cyl(r + dr, t0 + dt, z0 + dz / 2)} t="var-f" dx={8} anchor="start">Δz</Txt3>
      <Txt3 P={P} p={cyl(r + dr, t0 + dt / 2, 0)} dy={28} size={12}>ΔV ≈ r Δz Δr Δθ</Txt3>
    </Svg>
  )
}

// ---- Visual 3: solid between cone and paraboloid (Prøve 2025 8) ------------------
const R0 = (-1 + Math.sqrt(37)) / 2
function ConeParaboloid() {
  const k = 0.5 // z drawn at half scale so the solid is not too narrow (caption says so)
  const c = (r, t, z) => cyl(r, t, k * z)
  const P = fitView({ az: 30, el: 18, pts: [[0, 0, 0], [3.2, 0, 0], [0, 3.2, 0], [0, 0, 9.6 * k], ...samp((t) => c(R0, t, R0), 0, 6.3, 40)], w: 340, h: 300, pad: 20 })
  const ring = (R, z) => samp((t) => c(R, t, z), 0, 2 * Math.PI, 70)
  const gens = [0, 1, 2, 3, 4, 5].map((j) => (j * Math.PI) / 3)
  return (
    <Svg w={340} h={300} label="Kjeglen z = r og paraboloiden z = 9 − r², som skjærer i r₀ ≈ 2.54">
      <Axes3 P={P} len={[3.2, 3.2, 9.6 * k]} />
      {gens.map((t) => <polyline key={`p${t}`} points={poly3(P, samp((r) => c(r, t, 9 - r * r), 0, R0, 30))} style={line('var-d', { strokeWidth: 1.2 })} />)}
      {gens.map((t) => <polyline key={`c${t}`} points={poly3(P, [[0, 0, 0], c(R0, t, R0)])} style={line('var-c', { strokeWidth: 1.2 })} />)}
      {[5, 7].map((z) => <polyline key={z} points={poly3(P, ring(Math.sqrt(9 - z), z))} style={line('var-d', { strokeWidth: 0.8, strokeDasharray: '3 3' })} />)}
      <polyline points={poly3(P, ring(1.2, 1.2))} style={line('var-c', { strokeWidth: 0.8, strokeDasharray: '3 3' })} />
      <polygon points={poly3(P, ring(R0, R0))} style={{ ...area('topic', 20), stroke: tone('topic'), strokeWidth: 2 }} />
      <Txt3 P={P} p={[0, 0, 9 * k]} dx={10} dy={-6} anchor="start" t="var-d" size={12}>z = 9 − r²</Txt3>
      <Txt3 P={P} p={c(R0, -Math.PI / 2, R0)} dx={-4} dy={26} anchor="start" t="var-c" size={12}>z = r</Txt3>
      <Txt3 P={P} p={c(R0, Math.PI / 2, R0)} dx={8} dy={4} anchor="start" t="topic" size={12}>r₀ ≈ 2.54</Txt3>
    </Svg>
  )
}

// ---- Visual 4: cone with lid (V2026-feb 12) ---------------------------------------
function ConeLid() {
  const ring = (R, z) => samp((t) => cyl(R, t, z), 0, 2 * Math.PI, 70)
  const P = fitView({ az: 30, el: 20, pts: [[0, 0, 0], [2.4, 0, 0], [0, 2.4, 0], [0, 0, 2.8], ...ring(2, 2)], w: 320, h: 270, pad: 22 })
  return (
    <Svg w={320} h={270} label="Kjeglen x² + y² = z² for 0 ≤ z ≤ 2 med lokket z = 2">
      <Axes3 P={P} len={[2.4, 2.4, 2.8]} />
      {[0.5, 1, 1.5].map((z) => <polyline key={z} points={poly3(P, ring(z, z))} style={line('var-c', { strokeWidth: 0.8, strokeDasharray: '3 3' })} />)}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => <polyline key={k} points={poly3(P, [[0, 0, 0], cyl(2, (k * Math.PI) / 4, 2)])} style={line('var-c', { strokeWidth: 1.3 })} />)}
      <polygon points={poly3(P, ring(2, 2))} style={{ ...area('var-d', 25), stroke: tone('var-d'), strokeWidth: 2 }} />
      <Txt3 P={P} p={cyl(1, -Math.PI / 2, 1)} dx={-12} dy={6} anchor="end" t="var-c" size={12}>S₁: x² + y² = z²</Txt3>
      <Txt3 P={P} p={cyl(2, -Math.PI / 2, 2)} dx={-4} dy={-16} anchor="start" t="var-d" size={12}>S₂: z = 2</Txt3>
    </Svg>
  )
}

// ---- Interactive: cross section r ≤ z ≤ 9 − r² -----------------------------------
function ShellSlider() {
  const [r, setR] = useState(1.2)
  const W = 360, H = 320, pl = 40, pr = 16, pt = 14, pb = 34
  const X = (v) => pl + (v / 3.2) * (W - pl - pr), Y = (v) => H - pb - (v / 9.6) * (H - pt - pb)
  const pts2 = (list) => list.map(([a, b]) => `${X(a)},${Y(b)}`).join(' ')
  const h = 9 - r * r - r
  const region = [...samp((s) => [s, s], 0, R0, 30), ...samp((s) => [s, 9 - s * s], R0, 0, 30)]
  return (
    <Diagram title={String.raw`Tverrsnitt av legemet $\va{r}\le z\le9-\va{r}^2$ (Prøve 2025 8)`}
      caption={String.raw`Slider: $\va{r}\in[0,r_0]$ med $r_0=\tfrac{-1+\sqrt{37}}2\approx2.54$. Den vertikale staven går fra gulvet $\vc{z=r}$ til taket $\vd{z=9-r^2}$. Roteres staven om $z$-aksen, blir den et ringskall med volum $\approx2\pi r(9-r^2-r)\,\Delta r$. Til sammen gir skallene $m=\tfrac\pi{12}(541-37\sqrt{37})\approx82.71$.`}
      cite="[25Prove_IMAx3012_LF.pdf, s. 16–18]">
      <div style={{ width: '100%' }}>
        <div className="plot-controls">
          <label><span className="plot-param"><M>{String.raw`\va{r}`}</M> = <strong>{r.toFixed(2)}</strong></span>
            <input type="range" min={0} max={R0} step={0.01} value={r} onChange={(e) => setR(Number(e.target.value))} /></label>
        </div>
        <p style={{ textAlign: 'center' }}><M>{String.raw`\text{høyde}=9-\va{r}^2-\va{r}=${h.toFixed(3)},\qquad 2\pi\va{r}(9-\va{r}^2-\va{r})=${(2 * Math.PI * r * h).toFixed(2)}\ (\times\Delta r),\qquad m\approx82.71`}</M></p>
        <Svg w={W} h={H} label="Halvplanet r–z med kjeglen z = r, paraboloiden z = 9 − r² og en vertikal stav">
          <polygon points={pts2(region)} style={area('topic', 18)} />
          <polyline points={pts2(samp((s) => [s, s], 0, 3, 10))} style={line('var-c')} />
          <polyline points={pts2(samp((s) => [s, 9 - s * s], 0, 3))} style={line('var-d')} />
          <Arrow x1={X(0)} y1={Y(0)} x2={X(3.2)} y2={Y(0)} t="muted" head={8} />
          <Arrow x1={X(0)} y1={Y(0)} x2={X(0)} y2={Y(9.6)} t="muted" head={8} />
          <Label x={X(3.2) - 4} y={Y(0) + 18} t="var-a" anchor="end" size={13}>r</Label>
          <Label x={X(0) + 8} y={Y(9.6) + 12} t="muted" anchor="start" size={13}>z</Label>
          <Label x={X(0) - 6} y={Y(9) + 4} t="muted" anchor="end" size={12}>9</Label>
          <Label x={X(R0)} y={Y(0) + 16} t="muted" size={12}>r₀</Label>
          <polyline points={pts2([[R0, 0], [R0, R0]])} style={line('muted', { strokeWidth: 1, strokeDasharray: '3 3' })} />
          <rect x={X(r) - 4} y={Y(9 - r * r)} width={8} height={Math.max(0, Y(r) - Y(9 - r * r))} style={{ ...area('var-a', 60), stroke: tone('var-a') }} />
          <Label x={X(2.2) + 6} y={Y(2.2) + 16} t="var-c" anchor="start" size={12}>z = r</Label>
          <Label x={X(1.6) + 8} y={Y(9 - 2.56) - 6} t="var-d" anchor="start" size={12}>z = 9 − r²</Label>
        </Svg>
      </div>
    </Diagram>
  )
}

const C = ({ c }) => <Cite>{c}</Cite>

export default function Page() {
  return (
    <>
      <Section kind="intuition" title="Polar i planet, z følger bare med">
        <MentalModel>
          <p><T text={String.raw`Sylinderkoordinater er polarkoordinater med en $\vf{z}$-akse som bare følger med.`} /> <C c="[IMAX3012.pdf, s. 48; Forelsening6.pdf, lysbilde 5]" /> <T text={String.raw`Jacobimatrisen får derfor en ekstra rad og kolonne med bare et 1-tall, og determinanten blir den samme $\va{r}$ som i 2D.`} /> <C c="[IMAX3012.pdf, s. 49]" /></p>
          <p><T text={String.raw`De passer når legemet har rotasjonssymmetri om en akse: sylindre, kjegler, paraboloider og ringer. Gulv og tak $\vc{z=u_1}$, $\vd{z=u_2}$ blir funksjoner av $\va{r}$, og skyggen i $xy$-planet blir en disk eller ring med konstante grenser.`} /> <C c="[Høst2025_IMAA3012_LF.pdf, s. 14; 26KontFebruar_IMAx3012_LF.pdf, s. 15]" /></p>
          <p><T text="Ligger symmetriaksen langs en annen akse, legger du polarkoordinatene i planet normalt på den aksen." /> <C c="[26KontFebruar_IMAx3012_LF.pdf, s. 17]" /></p>
        </MentalModel>
      </Section>

      <Section kind="definition" title="Begreper">
        <Columns>
          <Diagram title="Sylinderkoordinatene til et punkt" cite="[Forelsening6.pdf, lysbilde 5; IMAX3012.pdf, s. 48, Figur 1.14]"
            caption={String.raw`Punktet $(r,\theta,z)$ og projeksjonen $(r,\theta,0)$ i $xy$-planet. Vinkelen $\vb{\theta}$ måles fra $x$-aksen, avstanden $\va{r}$ ligger i planet, og høyden $\vf{z}$ er den stiplede linjen.`}>
            <CylPoint />
          </Diagram>
          <div>
            <Def term="Sylinderkoordinater" cite="[IMAX3012.pdf, s. 48; Formelark_Matte3.pdf, s. 4]">
              {String.raw`$x=\va{r}\cos\vb{\theta}$, $y=\va{r}\sin\vb{\theta}$, $z=\vf{z}$. Omvendt er $r^2=x^2+y^2$, $\theta=\tan^{-1}(y/x)$, $z=z$.`}
            </Def>
            <Def term="Variabelbytte for trippelintegraler" cite="[IMAX3012.pdf, s. 47–48, (1.8); Forelsening6.pdf, lysbilde 3–4]">
              {String.raw`$\iiint_Rf\,dV=\iiint_Sf(x(u,v,w),\dots)\left|\dfrac{\partial(x,y,z)}{\partial(u,v,w)}\right|du\,dv\,dw$.`}
            </Def>
          </div>
        </Columns>
        <Columns>
          <Diagram title="Volumelement i sylinderkoordinater" cite="[IMAX3012.pdf, s. 50, Figur 1.15]"
            caption={String.raw`En liten «kakebit» med kantene $\va{\Delta r}$ (radielt), $\vb{r\Delta\theta}$ (bue) og $\vf{\Delta z}$ (vertikal): $\Delta V\approx r\,\Delta z\,\Delta r\,\Delta\theta$.`}>
            <CylElement />
          </Diagram>
          <div>
            <Def term="Jacobimatrisen for sylinder" cite="[IMAX3012.pdf, s. 49]">
              {String.raw`$\begin{pmatrix}\cos\theta&-r\sin\theta&0\\\sin\theta&r\cos\theta&0\\0&0&1\end{pmatrix}$ med determinant $\va{r}$, utviklet langs siste rad.`}
            </Def>
            <Def term="Volumelement" cite="[IMAX3012.pdf, s. 49, Def. 1.10; Forelsening6.pdf, lysbilde 6]">
              {String.raw`$dV=\va{r}\,d\vf{z}\,d\va{r}\,d\vb{\theta}$.`}
            </Def>
            <Def term="Område i sylinderkoordinater" cite="[IMAX3012.pdf, s. 49; Forelsening6.pdf, lysbilde 7]">
              {String.raw`$\alpha\le\theta\le\beta$, $\ve{h_1(\theta)}\le r\le\ve{h_2(\theta)}$, $\vc{u_1(r\cos\theta,r\sin\theta)}\le z\le\vd{u_2(r\cos\theta,r\sin\theta)}$.`}
            </Def>
            <Def term="Varsel" cite="[IMAX3012.pdf, s. 49; Forelsening6.pdf, lysbilde 7]">
              {String.raw`Ikke glem faktoren $\va{r}$, og konverter **alle** $x$ og $y$ i integrand og grenser.`}
            </Def>
          </div>
        </Columns>
        <Columns>
          <Diagram title="Legeme mellom kjegle og paraboloide" cite="[25Prove_IMAx3012_LF.pdf, s. 17, Figur 4]"
            caption={String.raw`Kjeglen $\vc{z=r}$ og paraboloiden $\vd{z=9-r^2}$ skjærer hverandre i $r_0=\tfrac{-1+\sqrt{37}}2\approx2.54$. Legemet ligger mellom dem. ($z$ er tegnet i halv skala.)`}>
            <ConeParaboloid />
          </Diagram>
          <Diagram title="Kjegle med lokk" cite="[26KontFebruar_IMAx3012_LF.pdf, s. 14, Figur 1]"
            caption={String.raw`Kjeglen $\vc{S_1:\ x^2+y^2=z^2}$, $0\le z\le2$, og lokket $\vd{S_2}$: disken $x^2+y^2\le4$ ved $z=2$.`}>
            <ConeLid />
          </Diagram>
        </Columns>
      </Section>

      <Section kind="equation" title="Formler">
        <Gap>{String.raw`kursmaterialet oppgir ingen enheter for sylinderkoordinater. $\theta$ er i radianer.`}</Gap>
        <Eq id="syl" />
        <Eq id="jac" />
        <ShellSlider />
      </Section>

      <Section kind="example" title="Eksempler">
        <Example
          title={String.raw`Prøve 2025 oppgave 8a: massen til legemet $\sqrt{x^2+y^2}\le z\le9-x^2-y^2$, $\delta=1$`}
          cite="[25Prove_IMAx3012_LF.pdf, s. 16–18]"
          steps={[
            { title: 'Konverter flatene', body: String.raw`Kjeglen blir $\vc{z=r}$, paraboloiden $\vd{z=9-r^2}$.` },
            { title: 'Gulv og tak', body: String.raw`$r\le z\le9-r^2$. Sylindersymmetri gir $0\le\theta\le2\pi$.` },
            { title: 'Ytre radius', body: String.raw`Der flatene møtes: $9-r^2=r\iff r^2+r-9=0\iff r_0=\tfrac{-1+\sqrt{37}}2$.` },
            { title: 'Sett opp', body: String.raw`$m=\int_0^{2\pi}\int_0^{r_0}\int_r^{9-r^2}\va{r}\,dz\,dr\,d\theta$.` },
            { title: 'Regn ut', body: String.raw`$m=2\pi\int_0^{r_0}r(9-r^2-r)\,dr=2\pi\big(\tfrac92r_0^2-\tfrac13r_0^3-\tfrac14r_0^4\big)=\tfrac\pi{12}\big(541-37\sqrt{37}\big)\approx82.71$.` },
          ]}
        />
        <Trap title="Feil i kilden: Prøve 2025 8a" cite="[25Prove_IMAx3012_LF.pdf, s. 16]">
          {String.raw`LF-en skriver $r\le z\le9-r^2\pi$. Det skal være $9-r^2$, slik integralet rett etter viser.`}
        </Trap>
        <FadedExample
          title={String.raw`V2026-feb oppgave 12a: volumet av kjeglen $V$ mellom $x^2+y^2=z^2$ ($0\le z\le2$) og lokket $z=2$`}
          cite="[26KontFebruar_IMAx3012_LF.pdf, s. 14–15]"
          steps={[
            { body: String.raw`Hva blir kjeglen i sylinderkoordinater, og hvor er lokket? Svar: $z=r$ (for $z\ge0$), og lokket er $z=2$.`, hidden: true },
            { body: String.raw`Gulv og tak for $z$, og grenser for $r$ og $\theta$? Svar: $r\le z\le2$, $0\le r\le2$, $0\le\theta\le2\pi$.`, hidden: true },
            { body: String.raw`Sett opp integralet. Svar: $\int_0^2\int_0^{2\pi}\int_r^2r\,dz\,d\theta\,dr$.`, hidden: true },
            { body: String.raw`Regn ut. Svar: $2\pi\int_0^2r(2-r)\,dr=2\pi\big(4-\tfrac83\big)=\tfrac83\pi$.`, hidden: true },
          ]}
        />
      </Section>

      <Section kind="trap" title="Eksamensfeller">
        <Trap title={String.raw`Glemme $r$`} cite="[IMAX3012.pdf, s. 49; Forelsening6.pdf, lysbilde 7]">
          {String.raw`«Ikke glem å inkludere faktoren $r$.»`}
        </Trap>
        <Trap title="Glemme å konvertere integranden" cite="[IMAX3012.pdf, s. 49]">
          {String.raw`$x$ og $y$ må skrives om, så $x\delta$ blir $r\cos\theta\cdot\delta$.`}
        </Trap>
        <Trap title={String.raw`Symmetriaksen er ikke alltid $z$`} cite="[26KontFebruar_IMAx3012_LF.pdf, s. 17; Høst2025_IMAA3012_LF.pdf, s. 9]">
          {String.raw`I V2026-feb 13d ligger polarplanet i $xz$-planet, og «høyden» er $y$: $0\le y\le\tfrac12r^2$. H2025 11d er samme oppgave med $z$ som høyde.`}
        </Trap>
        <Trap title={<>Når du bruker <code>tplquad</code>, må faktoren <M>r</M> stå i integranden</>} cite="[Høst2025_IMAA3012_LF.pdf, s. 9]">
          <p><T text={String.raw`Når du integrerer numerisk i sylinderkoordinater, må integranden inneholde $r$. I LF-ene er dette`} /> <code>velt = lambda z,y,x: x</code><T text={String.raw`, der `} /><code>x</code> <T text={String.raw`spiller rollen som $r$.`} /></p>
        </Trap>
        <Trap title="Skjæringsradius" cite="[25Prove_IMAx3012_LF.pdf, s. 16]">
          {'Ytre $r$-grense finnes ved å sette gulv = tak. Det kan gi en andregradslikning der bare den positive roten gjelder.'}
        </Trap>
        <Trap title="Merk: Eks. 1.23 vs. 1.24" cite="[Forelsening6.pdf, lysbilde 9; IMAX3012.pdf, s. 50]">
          {String.raw`I forelesningens Eks. 1.24 går $z$ fra $\sqrt{x^2+y^2}$ til $2$, mens notatenes Eks. 1.23 har øvre grense $x^2+y^2$. Bruk den versjonen kilden du jobber fra oppgir.`}
        </Trap>
      </Section>
    </>
  )
}
