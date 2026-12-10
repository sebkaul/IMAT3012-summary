import { useState } from 'react'
import {
  Section, MentalModel, Def, Eq, Example, FadedExample, Trap, Gap, Columns, Cite,
  Diagram, Svg, Arrow, Label, M, T, tone,
} from '../components'

// Variable colors (one role each, the whole page):
//   a = ρ (distance to origin)   b = φ (polar angle from +z)   c = θ (azimuth in the xy-plane)
//   d = the Jacobian factor ρ² sin φ

export const meta = {
  title: 'Trippelintegraler i kulekoordinater – dV = ρ² sin φ dρ dφ dθ',
  topic: 'multiple-integraler',
  examWeight: {
    level: 'high',
    note: 'V2026-mai 4 (likning i kulekoord.) og 11b–c (konverter kvartkule og tetraeder); Prøve 2025 7 (volum av kuleoktant); F27 oppg. 5 og F28 oppg. 40',
  },
  // PageLayout renders examTasks as plain text, so math is written in Unicode here.
  examTasks: [
    'V2026-mai task 4: skriv x² + y² = x i kulekoordinater. Svar: ρ² sin²φ = ρ sin φ cos θ, alternativ (d), «All hail the mighty formelark!». [26Kont_IMAx3012_LF.pdf, s. 3]',
    'V2026-mai task 11b: kvartkule i første oktant, konvertert til kulekoordinater. [26Kont_IMAx3012_LF.pdf, s. 7–8]',
    'V2026-mai task 11c: tetraederet x + y + z ≤ 1 i kulekoordinater, med ρ-grense avhengig av vinklene. [26Kont_IMAx3012_LF.pdf, s. 8–9]',
    'Prøve 2025 task 7: volumet av x² + y² + z² ≤ 4, x, y, z ≥ 0, gir alternativ (a): ∫₀^{π/2} ∫₀^{π/2} ∫₀² ρ² sin φ dρ dφ dθ. [25Prove_IMAx3012_LF.pdf, s. 14–15]',
  ],
  buildsOn: ['08-variabelbytte-jacobi', '09-trippelintegraler-kartesisk', '10-sylinderkoordinater'],
  usedIn: ['12-tyngdepunkt-og-treghetsmoment', '15-parametriske-flater', '23-fluksintegraler-3d'],
  sources: [
    '[IMAX3012.pdf, s. 50–56]',
    '[Formelark_Matte3.pdf, s. 4–5]',
    '[Forelsening6.pdf, lysbilde 10–19]',
    '[Forelesning27.pdf, Løsning 5]',
    '[Forelesning28.pdf, Løsning 40]',
    '[26Kont_IMAx3012_LF.pdf, s. 3, 7–9]',
    '[25Prove_IMAx3012_LF.pdf, s. 14–15]',
  ],
  questions: [
    { id: 'p1', kind: 'pretest',
      q: String.raw`Hvilket intervall går polvinkelen $\varphi$ over?`,
      a: String.raw`$0\le\varphi\le\pi$, ikke $2\pi$. [IMAX3012.pdf, s. 51; Forelsening6.pdf, lysbilde 11]` },
    { id: 'p2', kind: 'pretest',
      q: 'Hva er volumelementet i kulekoordinater?',
      a: String.raw`$dV=\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta$. [IMAX3012.pdf, s. 53, Def. 1.11]` },
    { id: 'p3', kind: 'pretest',
      q: String.raw`Hva blir kjeglen $z=\sqrt{x^2+y^2}$ i kulekoordinater?`,
      a: String.raw`$\rho\cos\varphi=\rho\sin\varphi\Rightarrow\tan\varphi=1\Rightarrow\varphi=\pi/4$. [IMAX3012.pdf, s. 54, Eks. 1.27]` },
    { id: 't1',
      q: String.raw`Skriv tetraederet $x,y,z\ge0$, $x+y+z\le1$ i kulekoordinater.`,
      a: String.raw`$\int_0^{\pi/2}\int_0^{\pi/2}\int_0^{1/(\sin\varphi\cos\theta+\sin\varphi\sin\theta+\cos\varphi)}\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta$. [26Kont_IMAx3012_LF.pdf, s. 8–9]` },
    { id: 't2',
      q: 'Hvilken parametrisering beskriver hele kuleflaten med radius 3?',
      a: String.raw`$(3\sin\varphi\cos\theta,3\sin\varphi\sin\theta,3\cos\varphi)$ med $0\le\varphi\le\pi$ og $0\le\theta\le2\pi$. [Forelesning27.pdf, Løsning 5]` },
    { id: 't3',
      q: String.raw`Hvor kommer faktoren $\sin\varphi$ i $dV$ fra, geometrisk?`,
      a: String.raw`Når bare $\theta$ varierer, går punktet langs en sirkel med radius $\rho\sin\varphi$, så buen er $\rho\sin\varphi\,\Delta\theta$. [Forelesning28.pdf, Løsning 40]` },
    { id: 't4',
      q: String.raw`Finn volumet av $M$, begrenset av kjeglen $z=\sqrt{x^2+y^2}$ og kulen $x^2+y^2+z^2=z$.`,
      a: String.raw`Kulen gir $\rho=\cos\varphi$, og kjeglen gir $\varphi=\pi/4$. $V=\int_0^{2\pi}\int_0^{\pi/4}\int_0^{\cos\varphi}\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta=\tfrac\pi8$. [IMAX3012.pdf, s. 55, Eks. 1.28]` },
    { id: 't5',
      q: String.raw`Hva er volumet av ellipsoiden $\tfrac{x^2}{a^2}+\tfrac{y^2}{b^2}+\tfrac{z^2}{c^2}<1$?`,
      a: String.raw`Med $x=au$, $y=bv$, $z=cw$ er $|J|=abc$, og volumet av enhetskulen er $\tfrac43\pi$. Svar: $\tfrac43\pi abc$. [IMAX3012.pdf, s. 56, Eks. 1.29]` },
  ],
  equations: [
    {
      id: 'konv', label: 'Konvertering',
      tex: String.raw`x=\va{\rho}\sin\vb{\varphi}\cos\vc{\theta},\quad y=\va{\rho}\sin\vb{\varphi}\sin\vc{\theta},\quad z=\va{\rho}\cos\vb{\varphi},\qquad \va{\rho}^2=x^2+y^2+z^2`,
      vars: [
        { sym: String.raw`\va{\rho}`, desc: String.raw`avstand til origo, $\rho\ge0$`, unit: '—' },
        { sym: String.raw`\vb{\varphi}`, desc: String.raw`polvinkel fra positiv $z$-akse, $[0,\pi]$`, unit: '\\mathrm{rad}' },
        { sym: String.raw`\vc{\theta}`, desc: String.raw`azimutvinkel i $xy$-planet, $[0,2\pi]$`, unit: '\\mathrm{rad}' },
      ],
      cite: '[IMAX3012.pdf, s. 51; Formelark_Matte3.pdf, s. 4]',
      check: { status: 'verified', note: 'IMAX3012 s. 51, «Konverteringsformlene til kulekoordinater», identisk (teksten over rammen skriver ρ > 0, rammen ρ ≥ 0).' },
    },
    {
      id: 'jac', label: 'Jacobideterminant og volumelement',
      tex: String.raw`\frac{\partial(x,y,z)}{\partial(\rho,\varphi,\theta)}=\begin{vmatrix}\sin\varphi\cos\theta&\rho\cos\varphi\cos\theta&-\rho\sin\varphi\sin\theta\\\sin\varphi\sin\theta&\rho\cos\varphi\sin\theta&\rho\sin\varphi\cos\theta\\\cos\varphi&-\rho\sin\varphi&0\end{vmatrix}=\vd{\rho^2\sin\varphi},\qquad dV=\vd{\rho^2\sin\varphi}\,d\va{\rho}\,d\vb{\varphi}\,d\vc{\theta}`,
      vars: [{ sym: String.raw`\vd{\rho^2\sin\varphi}`, desc: 'volumskaleringsfaktor', unit: '—' }],
      note: String.raw`Utviklet langs siste rad. Resultatet er $\ge0$ for $\varphi\in[0,\pi]$.`,
      cite: '[IMAX3012.pdf, s. 52–53; Forelsening6.pdf, lysbilde 14]',
      check: { status: 'verified', note: String.raw`IMAX3012 s. 52, Jacobimatrisen og determinanten identiske. Def. 1.11 (s. 53) skriver differensialene i rekkefølgen $d\rho\,d\theta\,d\varphi$, som er samme volumelement.` },
    },
    {
      id: 'kile', label: 'Trippelintegral over en sfærisk kile',
      tex: String.raw`\iiint_E f\,dV=\int_\delta^\gamma\int_\alpha^\beta\int_a^b\vd{\rho^2\sin\varphi}\,f(\rho\sin\varphi\cos\theta,\rho\sin\varphi\sin\theta,\rho\cos\varphi)\,d\va{\rho}\,d\vc{\theta}\,d\vb{\varphi}`,
      vars: [
        { sym: 'a,b', desc: 'radielle grenser', unit: '—' },
        { sym: String.raw`\alpha,\beta`, desc: String.raw`grenser for $\theta$`, unit: '\\mathrm{rad}' },
        { sym: String.raw`\delta,\gamma`, desc: String.raw`grenser for $\varphi$`, unit: '\\mathrm{rad}' },
      ],
      cite: '[IMAX3012.pdf, s. 53]',
      check: { status: 'verified', note: 'IMAX3012 s. 53, identisk.' },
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
const sph = (r, p, t) => [r * Math.sin(p) * Math.cos(t), r * Math.sin(p) * Math.sin(t), r * Math.cos(p)]
const Txt3 = ({ P, p, children, t = 'ink', dx = 0, dy = 0, anchor = 'middle', size = 13 }) => {
  const [x, y] = P(p)
  return <Label x={x + dx} y={y + dy} t={t} anchor={anchor} size={size}>{children}</Label>
}

// ---- Visual 1: spherical coordinates of a point -----------------------------------
function SphPoint() {
  const rho = 1.8, ph = 0.75, th = 0.85
  const P = fitView({ az: 30, el: 20, pts: [[0, 0, 0], [2.1, 0, 0], [0, 2.1, 0], [0, 0, 2.2]], w: 320, h: 300 })
  const Q = sph(rho, ph, th), Q0 = [Q[0], Q[1], 0]
  const [qx, qy] = P(Q)
  return (
    <Svg w={320} h={300} label="Punktet P med avstand ρ fra origo, polvinkel φ fra z-aksen og vinkel θ i xy-planet">
      <Axes3 P={P} len={[2.1, 2.1, 2.2]} />
      <polyline points={poly3(P, [[0, 0, 0], Q])} style={line('var-a', { strokeWidth: 3 })} />
      <polyline points={poly3(P, [[0, 0, 0], Q0])} style={line('muted', { strokeWidth: 1.5, strokeDasharray: '5 4' })} />
      <polyline points={poly3(P, [Q0, Q])} style={line('muted', { strokeWidth: 1, strokeDasharray: '2 4' })} />
      <polyline points={poly3(P, samp((p) => sph(0.6, p, th), 0, ph, 20))} style={line('var-b', { strokeWidth: 2 })} />
      <polyline points={poly3(P, samp((t) => [0.5 * Math.cos(t), 0.5 * Math.sin(t), 0], 0, th, 20))} style={line('var-c', { strokeWidth: 2 })} />
      <circle cx={qx} cy={qy} r={5} style={{ fill: tone('ink') }} />
      <Txt3 P={P} p={Q} dx={8} dy={-6} anchor="start">P</Txt3>
      <Txt3 P={P} p={sph(rho / 2, ph, th)} t="var-a" dx={-10} dy={-4} anchor="end">ρ</Txt3>
      <Txt3 P={P} p={sph(0.75, ph / 2, th)} t="var-b" dx={4} dy={-2} anchor="start">φ</Txt3>
      <Txt3 P={P} p={[0.65 * Math.cos(th / 2), 0.65 * Math.sin(th / 2), 0]} t="var-c" dy={14}>θ</Txt3>
      <Txt3 P={P} p={[Q0[0] / 2, Q0[1] / 2, 0]} t="muted" dx={6} dy={16} anchor="start" size={12}>ρ sin φ</Txt3>
    </Svg>
  )
}

// ---- Visual 2: spherical box element --------------------------------------------
function SphElement() {
  const r = 1.4, dr = 0.7, p0 = 0.6, dp = 0.5, t0 = 0.15, dt = 0.75
  const P = fitView({ az: 35, el: 22, pts: [[0, 0, 0], [2.3, 0, 0], [0, 2.3, 0], [0, 0, 2.3]], w: 320, h: 300, pad: 14 })
  const outer = [...samp((t) => sph(r + dr, p0, t), t0, t0 + dt, 12), ...samp((p) => sph(r + dr, p, t0 + dt), p0, p0 + dp, 8), ...samp((t) => sph(r + dr, p0 + dp, t), t0 + dt, t0, 12), ...samp((p) => sph(r + dr, p, t0), p0 + dp, p0, 8)]
  const top = [...samp((t) => sph(r, p0, t), t0, t0 + dt, 12), ...samp((t) => sph(r + dr, p0, t), t0 + dt, t0, 12)]
  const side = [...samp((p) => sph(r, p, t0), p0, p0 + dp, 8), ...samp((p) => sph(r + dr, p, t0), p0 + dp, p0, 8)]
  return (
    <Svg w={320} h={300} label="Kuleboks med kantene Δρ, ρΔφ og ρ sin φ Δθ, og breddesirkelen med radius ρ sin φ">
      <Axes3 P={P} len={[2.3, 2.3, 2.3]} />
      <polyline points={poly3(P, samp((t) => sph(r + dr, p0, t), -0.6, 2.0, 60))} style={line('var-d', { strokeWidth: 1, strokeDasharray: '4 4' })} />
      <polyline points={poly3(P, [[0, 0, (r + dr) * Math.cos(p0)], sph(r + dr, p0, t0 + dt)])} style={line('var-d', { strokeWidth: 1, strokeDasharray: '2 3' })} />
      <polyline points={poly3(P, [[0, 0, 0], sph(r, p0, t0)])} style={line('muted', { strokeWidth: 1, strokeDasharray: '3 4' })} />
      <polygon points={poly3(P, side)} style={{ ...area('topic', 25), stroke: tone('topic'), strokeWidth: 1.2 }} />
      <polygon points={poly3(P, top)} style={{ ...area('topic', 32), stroke: tone('topic'), strokeWidth: 1.2 }} />
      <polygon points={poly3(P, outer)} style={{ ...area('topic', 20), stroke: tone('topic'), strokeWidth: 1.5 }} />
      <polyline points={poly3(P, [sph(r, p0 + dp, t0), sph(r + dr, p0 + dp, t0)])} style={line('var-a', { strokeWidth: 3 })} />
      <polyline points={poly3(P, samp((p) => sph(r + dr, p, t0 + dt), p0, p0 + dp, 8))} style={line('var-b', { strokeWidth: 3 })} />
      <polyline points={poly3(P, samp((t) => sph(r + dr, p0 + dp, t), t0, t0 + dt, 12))} style={line('var-c', { strokeWidth: 3 })} />
      <Txt3 P={P} p={sph(r + dr / 2, p0 + dp, t0)} t="var-a" dx={-8} dy={14} anchor="end">Δρ</Txt3>
      <Txt3 P={P} p={sph(r + dr, p0 + dp / 2, t0 + dt)} t="var-b" dx={8} anchor="start">ρ Δφ</Txt3>
      <Txt3 P={P} p={sph(r + dr, p0 + dp, t0 + dt / 2)} t="var-c" dx={10} dy={20} anchor="start">ρ sin φ Δθ</Txt3>
      <Txt3 P={P} p={sph(r + dr, p0, 2.0)} t="var-d" dx={-50} dy={-12} anchor="start" size={11}>breddesirkel</Txt3>
    </Svg>
  )
}

// ---- Interactive + visual 3: ice cream cone ----------------------------------------
function IceCream() {
  const [p0, setP0] = useState(Math.PI / 4)
  const az = 30, el = 18
  const P = fitView({ az, el, pts: [[0, 0, 1.25], [0, 0, -1.1], [1.1, 0, 0], [0, 1.25, 0], [0, -1.05, 0], [-1.05, 0, 0]], w: 340, h: 320, pad: 20 })
  const [ox, oy] = P([0, 0, 0])
  const a = (az * Math.PI) / 180
  const R = P([-Math.sin(a), Math.cos(a), 0])[0] - ox
  const V = ((2 * Math.PI) / 3) * (1 - Math.cos(p0))
  const rim = samp((t) => sph(1, p0, t), 0, 2 * Math.PI, 80)
  const gens = [0, 1, 2, 3, 4, 5, 6, 7].map((k) => (k * Math.PI) / 4)
  return (
    <Diagram title="«Iskremvolumet»: kjegle fylt opp til enhetskulen"
      caption={String.raw`Slider: kjeglevinkel $\vb{\varphi_0}\in[0,\pi]$. Startverdien $\pi/4$ er kjeglen $z=\sqrt{x^2+y^2}$ fra Eks. 1.27. $\vb{\varphi_0}=\pi$ gir hele kulen, $\tfrac43\pi$. Kulen er tegnet med omriss, og den skraverte kalotten er toppen av iskremen. Til høyre: $V$ som funksjon av $\varphi_0$.`}
      cite="[IMAX3012.pdf, s. 54, 56, Figur 1.18; Forelesning5.pdf, lysbilde «Eksempel 1.28»]">
      <div style={{ width: '100%' }}>
        <div className="plot-controls">
          <label><span className="plot-param"><M>{String.raw`\vb{\varphi_0}`}</M> = <strong>{p0.toFixed(2)}</strong></span>
            <input type="range" min={0} max={Math.PI} step={0.01} value={p0} onChange={(e) => setP0(Number(e.target.value))} /></label>
        </div>
        <p style={{ textAlign: 'center' }}><M>{String.raw`V(\vb{\varphi_0})=\int_0^{2\pi}\!\int_0^{\vb{\varphi_0}}\!\int_0^1\vd{\rho^2\sin\varphi}\,d\rho\,d\varphi\,d\theta=\tfrac{2\pi}3(1-\cos\vb{\varphi_0})=${V.toFixed(4)}`}</M></p>
        <Columns>
        <Svg w={340} h={320} label="Enhetskulen med en kjegle med åpningsvinkel φ₀ og kalotten over">
          <circle cx={ox} cy={oy} r={R} style={{ ...area('muted', 6), stroke: tone('muted'), strokeWidth: 1.2 }} />
          {[Math.PI / 4, Math.PI / 2, (3 * Math.PI) / 4].map((p) => <polyline key={p} points={poly3(P, samp((t) => sph(1, p, t), 0, 2 * Math.PI, 70))} style={line('muted', { strokeWidth: 0.7, strokeDasharray: '3 4' })} />)}
          <Axes3 P={P} len={[1.1, 1.25, 1.25]} />
          {gens.map((t) => <polyline key={`m${t}`} points={poly3(P, samp((p) => sph(1, p, t), 0, p0, 30))} style={line('topic', { strokeWidth: 1.2 })} />)}
          {gens.map((t) => <polyline key={`g${t}`} points={poly3(P, [[0, 0, 0], sph(1, p0, t)])} style={line('var-b', { strokeWidth: 1.2 })} />)}
          <polygon points={poly3(P, rim)} style={{ ...area('topic', 22), stroke: tone('topic'), strokeWidth: 2 }} />
          <polyline points={poly3(P, samp((p) => sph(0.35, p, Math.PI / 2), 0, p0, 20))} style={line('var-b', { strokeWidth: 2.5 })} />
          <Txt3 P={P} p={sph(0.45, p0 / 2, Math.PI / 2)} t="var-b" dx={6} anchor="start">φ₀</Txt3>
        </Svg>
        <VGraph p0={p0} />
        </Columns>
      </div>
    </Diagram>
  )
}

function VGraph({ p0 }) {
  const W = 300, H = 240, pl = 44, pr = 14, pt = 14, pb = 34
  const X = (v) => pl + (v / Math.PI) * (W - pl - pr), Y = (v) => H - pb - (v / 4.4) * (H - pt - pb)
  const f = (p) => ((2 * Math.PI) / 3) * (1 - Math.cos(p))
  const pts2 = (list) => list.map(([a, b]) => `${X(a)},${Y(b)}`).join(' ')
  return (
    <Svg w={W} h={H} label="Graf av V(φ₀) = (2π/3)(1 − cos φ₀) med markert punkt">
      <polyline points={pts2(samp((p) => [p, f(p)], 0, Math.PI))} style={line('topic')} />
      <polyline points={pts2([[0, (4 * Math.PI) / 3], [Math.PI, (4 * Math.PI) / 3]])} style={line('muted', { strokeWidth: 1, strokeDasharray: '4 4' })} />
      <Arrow x1={X(0)} y1={Y(0)} x2={W - 4} y2={Y(0)} t="muted" head={8} />
      <Arrow x1={X(0)} y1={Y(0)} x2={X(0)} y2={pt - 6} t="muted" head={8} />
      <polyline points={pts2([[p0, 0], [p0, f(p0)]])} style={line('var-b', { strokeWidth: 1.5, strokeDasharray: '3 3' })} />
      <circle cx={X(p0)} cy={Y(f(p0))} r={5} style={{ fill: tone('var-b') }} />
      <Label x={X(Math.PI)} y={Y(0) + 16} t="muted" size={12}>π</Label>
      <Label x={X(Math.PI / 2)} y={Y(0) + 16} t="muted" size={12}>π/2</Label>
      <Label x={W - 6} y={Y(0) - 6} t="var-b" anchor="end" size={13}>φ₀</Label>
      <Label x={X(0) - 6} y={Y((4 * Math.PI) / 3) + 4} t="muted" anchor="end" size={12}>4π/3</Label>
      <Label x={X(0) + 8} y={pt + 4} t="muted" anchor="start" size={13}>V</Label>
    </Svg>
  )
}

// ---- Visual 4: tetrahedron with a ray ----------------------------------------------
function TetraRay() {
  const P = fitView({ az: 40, el: 22, pts: [[0, 0, 0], [1.35, 0, 0], [0, 1.35, 0], [0, 0, 1.35]], w: 320, h: 290 })
  const ph = 0.95, th = 0.7
  const u = sph(1, ph, th)
  const rmax = 1 / (u[0] + u[1] + u[2])
  const hit = [u[0] * rmax, u[1] * rmax, u[2] * rmax]
  return (
    <Svg w={320} h={290} label="Tetraederet x + y + z ≤ 1 med en stråle fra origo som treffer planet">
      <Axes3 P={P} len={[1.35, 1.35, 1.35]} />
      <polygon points={poly3(P, [[1, 0, 0], [0, 1, 0], [0, 0, 1]])} style={{ ...area('topic', 20), stroke: tone('topic'), strokeWidth: 2 }} />
      {[[1, 0, 0], [0, 1, 0], [0, 0, 1]].map((q, i) => <polyline key={i} points={poly3(P, [[0, 0, 0], q])} style={line('topic', { strokeWidth: 1.5 })} />)}
      <polyline points={poly3(P, [[0, 0, 0], hit])} style={line('var-a', { strokeWidth: 3 })} />
      <polyline points={poly3(P, [hit, [u[0] * 1.3, u[1] * 1.3, u[2] * 1.3]])} style={line('var-a', { strokeWidth: 1, strokeDasharray: '3 3' })} />
      {(() => { const [x, y] = P(hit); return <circle cx={x} cy={y} r={4.5} style={{ fill: tone('ink') }} /> })()}
      <Txt3 P={P} p={hit} dx={10} dy={-4} anchor="start" size={12}>x + y + z = 1</Txt3>
      <Txt3 P={P} p={[hit[0] / 2, hit[1] / 2, hit[2] / 2]} t="var-a" dx={-8} dy={-2} anchor="end" size={12}>ρ_max</Txt3>
    </Svg>
  )
}

const C = ({ c }) => <Cite>{c}</Cite>

export default function Page() {
  return (
    <>
      <Section kind="intuition" title="Avstand, nord-sør-vinkel og kompassvinkel">
        <MentalModel>
          <p><T text={String.raw`Kulekoordinater beskriver et punkt med avstanden $\va{\rho}$ fra origo og to vinkler. $\vc{\theta}$ er den samme «kompassvinkelen» i $xy$-planet som i sylinderkoordinater, og $\vb{\varphi}$ måles ned fra positiv $z$-akse, fra nordpolen ($0$) til sørpolen ($\pi$).`} /> <C c="[IMAX3012.pdf, s. 50–51; Forelsening6.pdf, lysbilde 11]" /></p>
          <p><T text="De passer for områder som er symmetriske om origo: kuler, kuleskall, kjegler med spiss i origo og oktanter. Da blir grensene ofte konstanter, og integralet faller fra hverandre." /> <C c="[IMAX3012.pdf, s. 51, 53]" /></p>
          <p><T text={String.raw`En liten «kuleboks» har kantene $\va{\Delta\rho}$ radielt, $\vb{\rho\Delta\varphi}$ langs en lengdegrad og $\vc{\rho\sin\varphi\,\Delta\theta}$ langs en breddesirkel, og det er derfor $dV=\vd{\rho^2\sin\varphi}$. Breddesirklene blir kortere mot polene, og det er nettopp det $\sin\varphi$ tar hensyn til.`} /> <C c="[Forelesning28.pdf, Løsning 40]" /></p>
        </MentalModel>
      </Section>

      <Section kind="definition" title="Begreper">
        <Columns>
          <Diagram title="Kulekoordinatene til et punkt" cite="[Forelsening6.pdf, lysbilde 11; IMAX3012.pdf, s. 51, Figur 1.16]"
            caption={String.raw`Punktet $P$, avstanden $\va{\rho}$ fra origo, vinkelen $\vb{\varphi}$ fra positiv $z$-akse og vinkelen $\vc{\theta}$ i $xy$-planet fra positiv $x$-akse. Den stiplede projeksjonen av $OP$ ned i $xy$-planet har lengde $\rho\sin\varphi$.`}>
            <SphPoint />
          </Diagram>
          <div>
            <Def term={String.raw`Kulekoordinater $(\rho,\varphi,\theta)$`} cite="[IMAX3012.pdf, s. 51; Formelark_Matte3.pdf, s. 4]">
              {String.raw`$x=\va{\rho}\sin\vb{\varphi}\cos\vc{\theta}$, $y=\va{\rho}\sin\vb{\varphi}\sin\vc{\theta}$, $z=\va{\rho}\cos\vb{\varphi}$, med $\rho\ge0$, $0\le\varphi\le\pi$, $0\le\theta\le2\pi$.`}
            </Def>
            <Def term="Omvendt" cite="[IMAX3012.pdf, s. 51; Formelark_Matte3.pdf, s. 4]">
              {String.raw`$\rho^2=x^2+y^2+z^2$, $\tan\theta=y/x$, $\varphi=\arccos\!\big(z/\sqrt{x^2+y^2+z^2}\big)$.`}
            </Def>
            <Def term="Kule ↔ sylinder" cite="[Formelark_Matte3.pdf, s. 5]">
              {String.raw`$r=\rho\sin\varphi$, $\theta=\theta$, $z=\rho\cos\varphi$.`}
            </Def>
          </div>
        </Columns>
        <Columns>
          <Diagram title="Volumelement i kulekoordinater" cite="[IMAX3012.pdf, s. 52, Figur 1.17; Forelesning28.pdf, Løsning 40]"
            caption={String.raw`En «kuleboks» med kantene $\va{\Delta\rho}$ (radielt), $\vb{\rho\Delta\varphi}$ (langs lengdegrad) og $\vc{\rho\sin\varphi\,\Delta\theta}$ (langs breddesirkelen med radius $\rho\sin\varphi$, stiplet). Breddesirkelen krymper mot polen.`}>
            <SphElement />
          </Diagram>
          <div>
            <Def term="To konvensjoner" cite="[IMAX3012.pdf, s. 51–52; Forelsening6.pdf, lysbilde 13]">
              {String.raw`Kurset bruker den matematiske ($\varphi$ fra $z$-aksen, $\theta$ azimutal, avstand $\rho$). Fysikk bytter om $\theta$ og $\varphi$ og skriver ofte $r$ for avstanden.`}
            </Def>
            <Def term="Jacobideterminant" cite="[IMAX3012.pdf, s. 52]">
              {String.raw`$\dfrac{\partial(x,y,z)}{\partial(\rho,\varphi,\theta)}=\vd{\rho^2\sin\varphi}\ge0$ på hele området, fordi $\sin\varphi\ge0$ for $\varphi\in[0,\pi]$.`}
            </Def>
          </div>
        </Columns>
        <Columns>
          <Diagram title="Tetraeder i kulekoordinater" cite="[26Kont_IMAx3012_LF.pdf, s. 8–9]"
            caption={String.raw`Tetraederet $x,y,z\ge0$, $x+y+z\le1$, med en stråle fra origo som treffer planet. $\va{\rho_{\max}}=1/(\sin\varphi\cos\theta+\sin\varphi\sin\theta+\cos\varphi)$.`}>
            <TetraRay />
          </Diagram>
          <div>
            <Def term="Sfærisk kile" cite="[IMAX3012.pdf, s. 53]">
              {String.raw`$a\le\rho\le b$, $\alpha\le\theta\le\beta$, $\delta\le\varphi\le\gamma$ gir konstante grenser.`}
            </Def>
          </div>
        </Columns>
      </Section>

      <Section kind="equation" title="Formler">
        <Gap>kursmaterialet oppgir ingen enheter for kulekoordinater. Vinklene er i radianer.</Gap>
        <Eq id="konv" />
        <Eq id="jac" />
        <Eq id="kile" />
        <IceCream />
      </Section>

      <Section kind="example" title="Eksempler">
        <Example
          title={String.raw`Eks. 1.27: volumet av $E$, begrenset nedenfra av kjeglen $z=\sqrt{x^2+y^2}$ og ovenfra av kulen $x^2+y^2+z^2=1$`}
          cite="[IMAX3012.pdf, s. 54; Forelsening6.pdf, lysbilde 18]"
          steps={[
            { title: 'Kulen', body: String.raw`$\rho^2=1\Rightarrow\rho=1$.` },
            { title: 'Kjeglen', body: String.raw`$\rho\cos\varphi=\rho\sin\varphi\Rightarrow\tan\varphi=1\Rightarrow\varphi=\pi/4$.` },
            { title: 'Grenser', body: String.raw`$0\le\rho\le1$, $0\le\varphi\le\pi/4$, $0\le\theta\le2\pi$, alle konstante.` },
            { title: 'Sett opp', body: String.raw`$V=\int_0^{2\pi}\int_0^{\pi/4}\int_0^1\vd{\rho^2\sin\varphi}\,d\rho\,d\varphi\,d\theta$.` },
            { title: 'Faktoriser', body: String.raw`$2\pi\cdot\tfrac13\cdot\big[-\cos\varphi\big]_0^{\pi/4}=\tfrac{2\pi}3\Big(1-\tfrac{\sqrt2}2\Big)$.` },
          ]}
        />
        <FadedExample
          title={String.raw`V2026-mai oppgave 11b: skriv $\int_0^1\int_0^{\sqrt{1-z^2}}\int_0^{\sqrt{1-z^2-y^2}}1\,dx\,dy\,dz$ i kulekoordinater`}
          cite="[26Kont_IMAx3012_LF.pdf, s. 7–8]"
          steps={[
            { body: String.raw`Les av området. Hva er den ytre randen? Svar: $x\le\sqrt{1-z^2-y^2}\iff x^2+y^2+z^2\le1$, altså enhetskulen.`, hidden: true },
            { body: String.raw`Hvilke fortegnsbegrensninger gjelder? Svar: $x,y,z\ge0$, altså første oktant.`, hidden: true },
            { body: String.raw`Oversett til grenser. Svar: $0\le\rho\le1$; $x,y\ge0$ gir $0\le\theta\le\pi/2$; $z\ge0$ gir $0\le\varphi\le\pi/2$.`, hidden: true },
            { body: String.raw`Skriv integralet, og husk Jacobi. Svar: $\int_0^{\pi/2}\int_0^{\pi/2}\int_0^1\rho^2\sin\varphi\,d\rho\,d\theta\,d\varphi$.`, hidden: true },
          ]}
        />
      </Section>

      <Section kind="trap" title="Eksamensfeller">
        <Trap title={String.raw`$\varphi$ over $[0,2\pi]$`} cite="[IMAX3012.pdf, s. 51; Forelsening6.pdf, lysbilde 11]">
          {String.raw`Feil. Polvinkelen går bare fra $0$ til $\pi$. Med $2\pi$ blir $\sin\varphi$ negativ og volumet feil.`}
        </Trap>
        <Trap title="Fysikkonvensjonen" cite="[Forelsening6.pdf, lysbilde 13]">
          {String.raw`I andre kilder er $\theta$ og $\varphi$ byttet om. Sjekk kilden.`}
        </Trap>
        <Trap title="Feil faktor" cite="[Forelesning28.pdf, Løsning 40]">
          {String.raw`$\rho^2\sin\varphi$, ikke $\rho\sin\varphi$ og ikke $\rho^2\cos\varphi$. Faktoren $\sin\varphi$ kommer fra breddesirkelens radius $\rho\sin\varphi$. Den kommer ikke fra $dz$ alene og kompenserer ikke for intervallene.`}
        </Trap>
        <Trap title="Feil radius" cite="[25Prove_IMAx3012_LF.pdf, s. 14–15]">
          {String.raw`I Prøve 2025 7 har alternativ (d) $\rho\le4$ for kulen $x^2+y^2+z^2\le4$. Radius er $2$.`}
        </Trap>
        <Trap title="Plan i kulekoordinater" cite="[26Kont_IMAx3012_LF.pdf, s. 8–9]">
          {String.raw`$\rho$-grensen blir en funksjon av vinklene. For $x+y+z\le1$ er $\rho\le1/(\sin\varphi\cos\theta+\sin\varphi\sin\theta+\cos\varphi)$.`}
        </Trap>
        <Trap title="Bytte rekkefølge med variable grenser" cite="[IMAX3012.pdf, s. 55, Eks. 1.28]">
          {String.raw`Når $\rho\le\cos\varphi$, krever integrasjon over $\varphi$ innerst at området deles i to.`}
        </Trap>
        <Trap title="Feil i kilden: Eks. 1.24" cite="[IMAX3012.pdf, s. 53]">
          {String.raw`I Eks. 1.24 står mellomleddet $\pi\int_0^{\pi/2}\sin(2\varphi)\,d\varphi=-\pi\cos2\varphi\big|_0^{\pi/2}$. Riktig er $2\pi\int_0^{\pi/2}\sin2\varphi\,d\varphi=2\pi\big[-\tfrac12\cos2\varphi\big]_0^{\pi/2}=2\pi$. Faktoren og antiderivert er feil, men sluttsvaret $2\pi$ stemmer.`}
        </Trap>
      </Section>
    </>
  )
}
