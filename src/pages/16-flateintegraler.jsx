import { useState } from 'react'
import {
  Section, MentalModel, Def, Eq, Example, FadedExample, Trap, Gap, Columns, Cite,
  Diagram, Svg, Arrow, Label, M, T, tone,
} from '../components'

// Variable colors (one role each, the whole page):
//   a = u and r_u   b = v and r_v   e = ‖r_u × r_v‖ / n (stretch factor)   d = f (integrand)

export const meta = {
  title: 'Flateintegraler av funksjoner og arealet av parametriske flater',
  topic: 'kurver-og-flater',
  examWeight: {
    level: 'high',
    note: 'Langsvar på 2 av 4 sett med samme oppsett: H2025 11b–c (areal 19π/3, z̄ med dblquad) og V2026-feb 13b–c (areal, treghetsmoment av flate); F27 oppg. 20 og F28 oppg. 36',
  },
  // PageLayout renders examTasks as plain text, so math is written in Unicode here.
  examTasks: [
    'H2025 task 11b: areal 19π/3 (for hånd eller med sympy.integrate). [Høst2025_IMAA3012_LF.pdf, s. 8]',
    'H2025 task 11c: z̄ = (1/A)∬_S z dS = 3/(2·19π) ∬_D v³√(1+v²) dA ≈ 2.832 med dblquad. [Høst2025_IMAA3012_LF.pdf, s. 8–9]',
    'V2026-feb task 13b: areal 19π/3 (samme flate, med y og z byttet om). [26KontFebruar_IMAx3012_LF.pdf, s. 16]',
    'V2026-feb task 13c: ∬_S (x² + z²) dS = ∬_D v³√(1+v²) dA ≈ 56.3476 med dblquad. [26KontFebruar_IMAx3012_LF.pdf, s. 16–17]',
    'Merk: i H2025 11c står faktoren som «3/(2π)» i teksten, mens koden deler på 2·19π. Riktig er (1/A)·(1/2) = 3/(2·19π), som koden bruker. [Høst2025_IMAA3012_LF.pdf, s. 8–9]',
  ],
  buildsOn: ['01-vektorer-og-plan', '06-anvendelser-dobbeltintegral', '08-variabelbytte-jacobi', '12-tyngdepunkt-og-treghetsmoment', '13-numerisk-integrasjon', '15-parametriske-flater'],
  usedIn: ['12-tyngdepunkt-og-treghetsmoment', '23-fluksintegraler-3d'],
  sources: [
    '[IMAX3012.pdf, s. 69–73]',
    '[Formelark_Matte3.pdf, s. 6]',
    '[Forelesning9.pdf, lysbilde 16–22]',
    '[Forelesning27.pdf, Oppgave/Løsning 20]',
    '[Forelesning28.pdf, Løsning 36]',
    '[Høst2025_IMAA3012_LF.pdf, s. 7–9]',
    '[26KontFebruar_IMAx3012_LF.pdf, s. 16–17]',
  ],
  questions: [
    { id: 'p1', kind: 'pretest',
      q: String.raw`Hvordan defineres flateintegralet av $f$ over en flate $F$ parametrisert av $\mathbf{r}(u,v)$, $(u,v)\in D$?`,
      a: String.raw`$\iint_Ff\,dS=\iint_Df(\mathbf{r}(u,v))\,\|\mathbf{r}_u\times\mathbf{r}_v\|\,dA$. [IMAX3012.pdf, s. 70, Def. 1.18]` },
    { id: 'p2', kind: 'pretest',
      q: 'Hva er arealet av flaten?',
      a: String.raw`$\iint_D\|\mathbf{r}_u\times\mathbf{r}_v\|\,dA$, forutsatt at flaten dekkes nøyaktig én gang. [IMAX3012.pdf, s. 71, Def. 1.19]` },
    { id: 'p3', kind: 'pretest',
      q: String.raw`Kan du finne $\|\mathbf{r}_u\times\mathbf{r}_v\|$ uten å regne ut kryssproduktet?`,
      a: String.raw`Ja, med Lagranges triks: $\sqrt{\mathbf{r}_u^2\mathbf{r}_v^2-(\mathbf{r}_u\cdot\mathbf{r}_v)^2}$. [IMAX3012.pdf, s. 70–71]` },
    { id: 't1',
      q: String.raw`Vis med kuleparametriseringen at overflaten til en kule med radius $a$ er $4\pi a^2$.`,
      a: String.raw`Med $\mathbf{r}=(a\sin u\cos v,a\sin u\sin v,a\cos u)$ er $\|\mathbf{r}_u\times\mathbf{r}_v\|=a^2\sin u$, så $\int_0^{2\pi}\int_0^\pi a^2\sin u\,du\,dv=4\pi a^2$. **GAP:** oppgaven er gitt i Forelesning 9, men løsningen står ikke i filene. Svaret over er standardresultatet oppgaven ber deg vise. [Forelesning9.pdf, lysbilde 21]` },
    { id: 't2',
      q: String.raw`Arealet av $z=2-x^2-y^2$ over enhetsdisken?`,
      a: String.raw`$\iint\sqrt{4r^2+1}\,r\,dr\,d\theta=\pi\int_0^1\sqrt{4u+1}\,du=\tfrac\pi6(\sqrt{125}-1)$. [IMAX3012.pdf, s. 73, Eks. 1.38]` },
    { id: 't3',
      q: String.raw`Hvorfor er $\|\mathbf{r}_u\times\mathbf{r}_v\|$ «en Jacobideterminant i forkledning»?`,
      a: String.raw`Den er $\sqrt{\det(J^\top J)}$ for $J=(\mathbf{r}_u\ \mathbf{r}_v)$, altså arealskaleringen fra $D$ til flaten. For kvadratisk $J$ er det $|\det J|$. [IMAX3012.pdf, s. 71–72]` },
    { id: 't4',
      q: String.raw`Hva er $\|\mathbf{r}_x\times\mathbf{r}_y\|$ for $\mathbf{r}=(x,y,g(x,y))$?`,
      a: String.raw`$\sqrt{1+g_x^2+g_y^2}$. [Forelesning28.pdf, Løsning 36a]` },
  ],
  equations: [
    {
      id: 'flateint', label: 'Flateintegral av funksjon',
      tex: String.raw`\iint_F\vd{f}\,dS=\iint_D\vd{f}\big(\mathbf{r}(\va{u},\vb{v})\big)\,\ve{\|\mathbf{r}_u\times\mathbf{r}_v\|}\,d\va{u}\,d\vb{v}`,
      vars: [
        { sym: String.raw`\mathbf{r}(\va{u},\vb{v})`, desc: String.raw`parametrisering, $(u,v)\in D$`, unit: '—' },
        { sym: String.raw`\ve{\|\mathbf{r}_u\times\mathbf{r}_v\|}`, desc: 'arealskaleringsfaktor', unit: '—' },
      ],
      cite: '[IMAX3012.pdf, s. 70]',
      check: { status: 'verified', note: String.raw`IMAX3012 s. 70, Def. 1.18: $\iint_F f(\mathbf{r})\,dS:=\iint_D f(\mathbf{r}(u,v))\|\mathbf{n}\|\,dA$ med $\|\mathbf{n}\|=\|\mathbf{r}_u\times\mathbf{r}_v\|$, samme innhold.` },
    },
    {
      id: 'lagrange', label: 'Lagranges triks',
      tex: String.raw`\ve{\|\mathbf{r}_u\times\mathbf{r}_v\|}=\sqrt{\va{\mathbf{r}_u}^2\,\vb{\mathbf{r}_v}^2-(\va{\mathbf{r}_u}\cdot\vb{\mathbf{r}_v})^2}`,
      vars: [{ sym: String.raw`\va{\mathbf{r}_u}^2`, desc: String.raw`$\mathbf{r}_u\cdot\mathbf{r}_u$`, unit: '—' }],
      note: 'Uten kryssprodukt. «Potenser av vektorer er sketchy greier», men akkurat potensen 2 fungerer som forkortelse.',
      cite: '[IMAX3012.pdf, s. 70–71]',
      check: { status: 'mismatch', note: String.raw`IMAX3012 s. 70–71 har minus, identisk med formelen over. Men formelarket (A.5, s. 6) skriver $dS=\sqrt{(\mathbf{r}_u\cdot\mathbf{r}_u)(\mathbf{r}_v\cdot\mathbf{r}_v)+(\mathbf{r}_u\cdot\mathbf{r}_v)^2}\,dA$ med pluss. Innholdet har påpekt feilen (se «Fortegnsfeil i formelarket»).` },
    },
    {
      id: 'areal', label: 'Areal av parametrisk flate (1.15)',
      tex: String.raw`\text{Areal}=\iint_D\ve{\|\mathbf{r}_u\times\mathbf{r}_v\|}\,dA=\iint_D\sqrt{\va{\mathbf{r}_u}^2\vb{\mathbf{r}_v}^2-(\va{\mathbf{r}_u}\cdot\vb{\mathbf{r}_v})^2}\,dA`,
      vars: [{ sym: 'D', desc: 'parameterområde, dekket én gang', unit: '—' }],
      cite: '[IMAX3012.pdf, s. 71]',
      check: { status: 'verified', note: String.raw`IMAX3012 s. 71, Def. 1.19 (1.15), identisk (kilden har også mellomleddene $\iint_S1\,dS=\iint_D\|\mathbf{n}\|\,dA$).` },
    },
    {
      id: 'graf', label: 'Graf, i kartesiske og polare koordinater',
      tex: String.raw`dS=\sqrt{f_x^2+f_y^2+1}\,dA,\qquad dS=\sqrt{(rf_r)^2+f_\theta^2+r^2}\,dr\,d\theta`,
      vars: [{ sym: String.raw`f_x,f_y\ /\ f_r,f_\theta`, desc: 'partiellderiverte av høyden', unit: '—' }],
      cite: '[IMAX3012.pdf, s. 72; Formelark_Matte3.pdf, s. 6]',
      check: { status: 'verified', note: 'IMAX3012 s. 72 (1.16) og Formelark A.5 (s. 6), begge former identiske.' },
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
const add = (p, q, k = 1) => [p[0] + k * q[0], p[1] + k * q[1], p[2] + k * q[2]]
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
function Arrow3({ P, from, vec, k = 1, t, label, lx = 6, ly = -6 }) {
  const [x1, y1] = P(from), [x2, y2] = P(add(from, vec, k))
  return <g><Arrow x1={x1} y1={y1} x2={x2} y2={y2} t={t} />{label && <Label x={x2 + lx} y={y2 + ly} t={t} anchor="start">{label}</Label>}</g>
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

// ---- Visual 1: cell in D → parallelogram on the surface ----------------------------
function CellToPara() {
  const ru = [0, 1.6, 0.4], rv = [-0.8, 0, 1.0]
  const n = cross(ru, rv)
  const nk = 1.3 / Math.hypot(...n)
  const O = [0, 0, 0]
  const mid = add(add(O, ru, 0.5), rv, 0.5)
  const P = fitView({ az: 35, el: 24, pts: [O, ru, rv, add(ru, rv), add(mid, n, nk)], w: 300, h: 230, pad: 34 })
  return (
    <div style={{ width: '100%' }}>
      <Columns>
        <Svg w={220} h={230} label="En rute du ganger dv i parameterområdet D">
          <Arrow x1={30} y1={200} x2={210} y2={200} t="muted" head={8} />
          <Arrow x1={30} y1={200} x2={30} y2={20} t="muted" head={8} />
          <Label x={206} y={218} t="var-a" anchor="end">u</Label>
          <Label x={38} y={30} t="var-b" anchor="start">v</Label>
          <rect x={80} y={70} width={90} height={90} style={{ ...area('topic', 30), stroke: tone('topic'), strokeWidth: 2 }} />
          <Label x={125} y={180} t="var-a">du</Label>
          <Label x={186} y={120} t="var-b" anchor="start">dv</Label>
          <Label x={125} y={120}>D</Label>
        </Svg>
        <Svg w={300} h={230} label="Parallellogrammet utspent av r_u du og r_v dv, med normalen n">
          <polygon points={poly3(P, [O, ru, add(ru, rv), rv])} style={{ ...area('topic', 30), stroke: tone('topic'), strokeWidth: 2 }} />
          <Arrow3 P={P} from={O} vec={ru} t="var-a" label="r_u du" lx={-30} ly={20} />
          <Arrow3 P={P} from={O} vec={rv} t="var-b" label="r_v dv" lx={-70} ly={34} />
          <Arrow3 P={P} from={mid} vec={n} k={nk} t="var-e" label="n" />
          <Label x={150} y={20} t="var-e" size={13}>areal = ‖r_u × r_v‖ du dv</Label>
        </Svg>
      </Columns>
    </div>
  )
}

// ---- Visual 2: paraboloid dome over the unit disk ----------------------------------
const dome = (r, t) => [r * Math.cos(t), r * Math.sin(t), 2 - r * r]
function DomeSvg({ R = 1, w = 320, h = 280, label }) {
  const P = fitView({ az: 30, el: 22, pts: [[-1.3, -1.3, 0], [1.3, 1.3, 0], [0, 0, 2.6], [1, -1, 1], [-1, 1, 1]], w, h, pad: 18 })
  const rings = [0.25, 0.5, 0.75, 1]
  return (
    <Svg w={w} h={h} label={label}>
      <polygon points={poly3(P, samp((t) => [Math.cos(t), Math.sin(t), 0], 0, TAU, 60))} style={{ ...area('muted', 8), stroke: tone('muted'), strokeWidth: 1, strokeDasharray: '3 3' }} />
      {R > 0.005 && <polygon points={poly3(P, samp((t) => [R * Math.cos(t), R * Math.sin(t), 0], 0, TAU, 60))} style={{ ...area('topic', 30), stroke: tone('topic'), strokeWidth: 1.5 }} />}
      <Axes3 P={P} len={[1.4, 1.4, 2.6]} />
      {rings.map((r) => <polyline key={r} points={poly3(P, samp((t) => dome(r, t), 0, TAU, 60))} style={line('muted', { strokeWidth: 0.8 })} />)}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => <polyline key={k} points={poly3(P, samp((r) => dome(r, (k * Math.PI) / 4), 0, 1, 20))} style={line('muted', { strokeWidth: 0.8 })} />)}
      {R > 0.005 && <polygon points={poly3(P, samp((t) => dome(R, t), 0, TAU, 60))} style={{ ...area('var-e', 26), stroke: tone('var-e'), strokeWidth: 2 }} />}
      {R > 0.005 && R < 0.999 && <polygon points={poly3(P, samp((t) => dome(R, t), 0, TAU, 60))} style={{ fill: 'none', stroke: tone('var-e'), strokeWidth: 2 }} />}
      <Label x={P([0, 0, 2])[0] + 8} y={P([0, 0, 2])[1] - 6} anchor="start" size={12}>z = 2</Label>
      <Label x={P([0.75, -0.75, 0])[0] - 6} y={P([0.75, -0.75, 0])[1] + 4} t="topic" anchor="end" size={12}>D</Label>
    </Svg>
  )
}

// ---- Visual 3: half paraboloid bowl (H2025) ----------------------------------------
function Bowl() {
  const s3 = Math.sqrt(3), s8 = 2 * Math.sqrt(2)
  const r = (u, v) => [v * Math.cos(u), v * Math.sin(u), 0.5 * v * v]
  const P = fitView({ az: 200, el: 20, pts: [[-3, 0, 0], [3, 0, 0], [0, 3, 0], [0, 0, 4.8], ...samp((u) => r(u, s8), 0, Math.PI, 12), ...samp((u) => r(u, s3), 0, Math.PI, 12)], w: 320, h: 280, pad: 22 })
  return (
    <Svg w={320} h={280} label="Halv ring av paraboloiden z = v²/2 for 0 ≤ u ≤ π, √3 ≤ v ≤ 2√2, mellom høydene 1.5 og 4">
      <polyline points={poly3(P, samp((v) => r(0, v), 0, s3, 20))} style={line('muted', { strokeWidth: 1, strokeDasharray: '3 3' })} />
      <polyline points={poly3(P, samp((v) => r(Math.PI, v), 0, s3, 20))} style={line('muted', { strokeWidth: 1, strokeDasharray: '3 3' })} />
      <Axes3 P={P} len={[3, 3, 4.8]} />
      <polygon points={poly3(P, [...samp((u) => r(u, s3), 0, Math.PI, 40), ...samp((u) => r(u, s8), Math.PI, 0, 40)])} style={area('topic', 22)} />
      {samp((v) => v, s3, s8, 4).map((v) => <polyline key={`v${v}`} points={poly3(P, samp((u) => r(u, v), 0, Math.PI, 40))} style={line('var-a', { strokeWidth: v === s3 || v === s8 ? 2 : 0.8 })} />)}
      {samp((u) => u, 0, Math.PI, 8).map((u) => <polyline key={`u${u}`} points={poly3(P, samp((v) => r(u, v), s3, s8, 12))} style={line('var-b', { strokeWidth: 0.8 })} />)}
      <Label x={P(r(0, s8))[0] + 8} y={P(r(0, s8))[1] + 4} t="var-a" anchor="start" size={12}>z = 4 (v = 2√2)</Label>
      <Label x={P(r(0, s3))[0] + 8} y={P(r(0, s3))[1] + 4} t="var-a" anchor="start" size={12}>z = 1.5 (v = √3)</Label>
    </Svg>
  )
}

// ---- Visual 4: Jacobi → surface area (three cards) ---------------------------------
function JacobiFlow() {
  const card = (t) => ({ flex: '1 1 180px', border: `2px solid ${tone(t)}`, borderRadius: 10, padding: '10px 12px', background: `color-mix(in srgb, ${tone(t)} 10%, transparent)` })
  return (
    <div style={{ width: '100%', display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'stretch' }}>
      <div style={card('muted')}><strong><M>{String.raw`2\to2`}</M></strong><p style={{ margin: '6px 0 0' }}><M>{String.raw`|\det J|`}</M></p></div>
      <div style={card('var-e')}><strong><M>{String.raw`2\to3`}</M></strong><p style={{ margin: '6px 0 0' }}><T text={String.raw`$J$ er $3\times2$, så $\det$ er ikke definert, og du bruker $\sqrt{\det(J^\top J)}=\ve{\|\mathbf{r}_u\times\mathbf{r}_v\|}$.`} /></p></div>
      <div style={card('muted')}><strong><T text="$J$ kvadratisk" /></strong><p style={{ margin: '6px 0 0' }}><M>{String.raw`\sqrt{\det(J^\top J)}=|\det J|`}</M></p></div>
    </div>
  )
}

// ---- Interactive: area of the dome over x² + y² ≤ R² ------------------------------
const A = (R) => (Math.PI / 6) * ((4 * R * R + 1) ** 1.5 - 1)
function DomeArea() {
  const [R, setR] = useState(1)
  const W = 300, H = 260, pl = 44, pb = 34, pr = 14, pt = 14
  const X = (r) => pl + r * (W - pl - pr), Y = (a) => H - pb - (a / 5.6) * (H - pb - pt)
  const path = (f) => samp((r) => [X(r), Y(f(r))], 0, 1, 60).map((p) => p.join(',')).join(' ')
  return (
    <Diagram title="Arealet av kuppelen over disken x² + y² ≤ R²"
      caption={String.raw`Slider $R\in[0,1]$. Venstre: kuppelen $z=2-x^2-y^2$, med delen over disken med radius $R$ fremhevet. Høyre: flatearealet $\tfrac\pi6\big((4R^2+1)^{3/2}-1\big)$ sammenlignet med diskarealet $\pi R^2$. Ved $R=1$ blir arealet $\tfrac\pi6(\sqrt{125}-1)\approx5.33$.`}
      cite="[IMAX3012.pdf, s. 73]">
      <div style={{ width: '100%' }}>
        <div className="plot-controls">
          <label><span className="plot-param"><M>R</M> = <strong>{R.toFixed(2)}</strong></span>
            <input type="range" min={0} max={1} step={0.01} value={R} onChange={(e) => setR(Number(e.target.value))} /></label>
        </div>
        <p style={{ textAlign: 'center' }}><M>{String.raw`dS=\ve{\sqrt{4r^2+1}}\,r\,dr\,d\theta,\qquad \text{Areal}=${A(R).toFixed(3)},\qquad \pi R^2=${(Math.PI * R * R).toFixed(3)}`}</M></p>
        <Columns>
          <DomeSvg R={R} w={300} h={260} label="Kuppelen z = 2 − x² − y² med delen over disken med radius R fremhevet" />
          <Svg w={W} h={H} label="Flatearealet og diskarealet som funksjon av R">
            <Arrow x1={pl} y1={H - pb} x2={W - 4} y2={H - pb} t="muted" head={8} />
            <Arrow x1={pl} y1={H - pb} x2={pl} y2={4} t="muted" head={8} />
            {[0, 0.5, 1].map((r) => <Label key={r} x={X(r)} y={H - pb + 16} t="muted" size={11}>{r}</Label>)}
            {[0, 2, 4].map((a) => <Label key={a} x={pl - 8} y={Y(a) + 4} t="muted" anchor="end" size={11}>{a}</Label>)}
            <Label x={W - 8} y={H - 6} t="muted" anchor="end" size={12}>R</Label>
            <polyline points={path(A)} style={line('var-e', { strokeWidth: 2.5 })} />
            <polyline points={path((r) => Math.PI * r * r)} style={line('topic', { strokeWidth: 2, strokeDasharray: '5 4' })} />
            <line x1={X(R)} y1={Y(0)} x2={X(R)} y2={Y(A(R))} style={line('muted', { strokeWidth: 1, strokeDasharray: '2 3' })} />
            <circle cx={X(R)} cy={Y(A(R))} r={5} style={{ fill: tone('var-e') }} />
            <circle cx={X(R)} cy={Y(Math.PI * R * R)} r={4.5} style={{ fill: tone('topic') }} />
            <Label x={X(0.08)} y={Y(5.1)} t="var-e" anchor="start" size={12}>flateareal</Label>
            <Label x={X(0.08)} y={Y(4.4)} t="topic" anchor="start" size={12}>πR² (disk)</Label>
          </Svg>
        </Columns>
      </div>
    </Diagram>
  )
}

const C = ({ c }) => <Cite>{c}</Cite>

export default function Page() {
  return (
    <>
      <Section kind="intuition" title="En strekkfaktor fra D til flaten">
        <MentalModel>
          <p><T text={String.raw`Et flateintegral er et dobbeltintegral over parameterområdet $D$. Hver lille rute $d\va{u}\,d\vb{v}$ i $D$ blir et lite parallellogram på flaten, utspent av $\va{\mathbf{r}_u}\,du$ og $\vb{\mathbf{r}_v}\,dv$, og arealet av det er $\ve{\|\mathbf{r}_u\times\mathbf{r}_v\|}\,du\,dv$.`} /> <C c="[IMAX3012.pdf, s. 69–70]" /></p>
          <p><T text={String.raw`Faktoren $\ve{\|\mathbf{r}_u\times\mathbf{r}_v\|}$ er altså en strekkfaktor, nøyaktig samme rolle som Jacobideterminanten spilte for variabelbytte. Forskjellen er at avbildningen går fra 2D inn i 3D, så Jacobimatrisen $J=(\mathbf{r}_u\ \mathbf{r}_v)$ er $3\times2$. Da bruker vi $\sqrt{\det(J^\top J)}$ i stedet for $|\det J|$.`} /> <C c="[IMAX3012.pdf, s. 71–72]" /></p>
          <p><T text={String.raw`Med $\vd{f}=1$ får du areal, med $\vd{f}=z$ delt på arealet får du $\bar z$, og med $\vd{f}=D^2$ får du treghetsmoment.`} /> <C c="[Høst2025_IMAA3012_LF.pdf, s. 8–9; 26KontFebruar_IMAx3012_LF.pdf, s. 16]" /> <T text={String.raw`Spesialtilfellet $z=f(x,y)$ gir tilbake formelen $\sqrt{f_x^2+f_y^2+1}$ fra side 06.`} /> <C c="[IMAX3012.pdf, s. 72]" /></p>
        </MentalModel>
      </Section>

      <Section kind="definition" title="Begreper">
        <Diagram title="Rute i D blir parallellogram på flaten" cite="[Forelesning9.pdf, lysbilde 5; IMAX3012.pdf, s. 31, Figur 1.6]"
          caption={String.raw`Venstre: en rute $d\va{u}\times d\vb{v}$ i $D$. Høyre: parallellogrammet utspent av $\va{\mathbf{r}_u\,du}$ og $\vb{\mathbf{r}_v\,dv}$, med $\ve{\mathbf{n}}$ vinkelrett. Arealet er $\ve{\|\mathbf{r}_u\times\mathbf{r}_v\|}\,du\,dv$.`}>
          <CellToPara />
        </Diagram>
        <Columns>
          <Def term="Flateintegral (skalar)" cite="[IMAX3012.pdf, s. 70, Def. 1.18; Forelesning9.pdf, lysbilde 16]">
            {String.raw`$\iint_F\vd{f}\,dS:=\iint_D\vd{f}(\mathbf{r}(u,v))\,\ve{\|\mathbf{n}\|}\,dA$ med $\ve{\mathbf{n}}=\va{\mathbf{r}_u}\times\vb{\mathbf{r}_v}$.`}
          </Def>
          <Def term="Arealelement" cite="[Formelark_Matte3.pdf, s. 6]">
            {String.raw`$dS=\ve{\|\mathbf{r}_u\times\mathbf{r}_v\|}\,dA$.`}
          </Def>
        </Columns>
        <Columns>
          <Def term="Lagranges identitet" cite="[IMAX3012.pdf, s. 70–71; Forelesning9.pdf, lysbilde 17]">
            {String.raw`$\|\mathbf{x}\times\mathbf{y}\|^2=(\mathbf{x}\cdot\mathbf{x})(\mathbf{y}\cdot\mathbf{y})-(\mathbf{x}\cdot\mathbf{y})^2$, der $\mathbf{x}^2:=\mathbf{x}\cdot\mathbf{x}$.`}
          </Def>
          <Def term="Areal av parametrisk flate" cite="[IMAX3012.pdf, s. 71, Def. 1.19]">
            {String.raw`$\iint_D\ve{\|\mathbf{r}_u\times\mathbf{r}_v\|}\,dA$, med krav om at flaten dekkes nøyaktig én gang.`}
          </Def>
        </Columns>
        <Diagram title="Fra Jacobi til flateareal" cite="[IMAX3012.pdf, s. 71–72]"
          caption="Samme strekkfaktor, tre tilfeller: avbildning 2D → 2D, 2D → 3D, og tilbake til kvadratisk J.">
          <JacobiFlow />
        </Diagram>
        <Def term="Kobling til Jacobi" cite="[IMAX3012.pdf, s. 71–72]">
          {String.raw`$\det(J^\top J)=\mathbf{r}_u^2\mathbf{r}_v^2-(\mathbf{r}_u\cdot\mathbf{r}_v)^2=\|\mathbf{r}_u\times\mathbf{r}_v\|^2$. For en kvadratisk $J$ er $\sqrt{\det(J^\top J)}=|\det J|$.`}
        </Def>
        <Columns>
          <Diagram title="Paraboloidekuppel over enhetsdisken" cite="[IMAX3012.pdf, s. 73, Eks. 1.38; Forelesning9.pdf, lysbilde 20]"
            caption={String.raw`Grafen til $f=2-x^2-y^2$ over $x^2+y^2\le1$, med $z\in[1,2]$ og disken $D$ skyggelagt i $xy$-planet.`}>
            <DomeSvg R={1} label="Grafen til f = 2 − x² − y² over enhetsdisken, med disken D skyggelagt i xy-planet" />
          </Diagram>
          <div>
            <Def term={String.raw`Graf $z=f(x,y)$`} cite="[IMAX3012.pdf, s. 72, (1.16); Formelark_Matte3.pdf, s. 6]">
              {String.raw`$dS=\sqrt{f_x^2+f_y^2+1}\,dA$.`}
            </Def>
            <Def term={String.raw`Graf i polarkoordinater $z=f(r,\theta)$`} cite="[Formelark_Matte3.pdf, s. 6]">
              {String.raw`$dS=\sqrt{(rf_r)^2+f_\theta^2+r^2}\,dr\,d\theta$.`}
            </Def>
            <Def term="Valg av koordinater" cite="[IMAX3012.pdf, s. 73]">
              {'La symmetrien avgjøre. Med sylindersymmetri bruker du polar- eller sylinderkoordinater.'}
            </Def>
          </div>
        </Columns>
      </Section>

      <Section kind="equation" title="Formler">
        <Gap>kursmaterialet oppgir ingen enheter for flateintegraler. Enhetskolonnen står derfor som «—».</Gap>
        <Eq id="flateint" />
        <Eq id="lagrange" />
        <Eq id="areal" />
        <Eq id="graf" />
        <DomeArea />
      </Section>

      <Section kind="example" title="Eksempler">
        <Columns>
          <Example
            title={String.raw`H2025 oppgave 11b: arealet av $\mathbf{r}(u,v)=(v\cos u,\ v\sin u,\ \tfrac12v^2)$, $0\le u\le\pi$, $\sqrt3\le v\le2\sqrt2$`}
            cite="[Høst2025_IMAA3012_LF.pdf, s. 8]"
            steps={[
              { title: 'Fra 11a (se side 01)', body: String.raw`$\mathbf{N}=v^2\cos u\,\mathbf{i}+v^2\sin u\,\mathbf{j}-v\,\mathbf{k}$ og $\ve{\|\mathbf{N}\|=v\sqrt{1+v^2}}$.` },
              { title: 'Sett opp', body: String.raw`$A=\int_0^\pi\int_{\sqrt3}^{2\sqrt2}\ve{v\sqrt{1+v^2}}\,dv\,du$.` },
              { body: String.raw`Integranden avhenger ikke av $u$, så $u$-integralet gir faktoren $\pi$.` },
              { title: 'Antiderivert', body: String.raw`$\int v\sqrt{1+v^2}\,dv=\tfrac13(1+v^2)^{3/2}$.` },
              { title: 'Sett inn', body: String.raw`$\pi\big[\tfrac13(1+v^2)^{3/2}\big]_{\sqrt3}^{2\sqrt2}=\pi\big(\tfrac{27}3-\tfrac83\big)=\pi\big(9-\tfrac83\big)=\tfrac{19\pi}3$.` },
            ]}
          />
          <Diagram title="Halv paraboloide-«bolle» fra eksamen" cite="[Høst2025_IMAA3012_LF.pdf, s. 7–8]"
            caption={String.raw`$\mathbf{r}(u,v)=(v\cos u,v\sin u,\tfrac12v^2)$ for $0\le\va{u}\le\pi$, $\sqrt3\le\vb{v}\le2\sqrt2$. Det er en halv ring av en paraboloide, mellom høydene $z=1.5$ og $z=4$. Linjene med fast $v$ er farget som $\va{u}$-kurver, linjene med fast $u$ som $\vb{v}$-kurver.`}>
            <Bowl />
          </Diagram>
        </Columns>
        <FadedExample
          title={String.raw`Forelesning 27 oppg. 20: arealet av kjegleflaten $\mathbf{r}(u,v)=(u\cos v,u\sin v,u)$, $0\le u\le2$, $0\le v\le2\pi$`}
          cite="[Forelesning27.pdf, Oppgave/Løsning 20]"
          steps={[
            { body: String.raw`Finn $\mathbf{r}_u$ og $\mathbf{r}_v$. Svar: $\mathbf{r}_u=(\cos v,\sin v,1)$ og $\mathbf{r}_v=(-u\sin v,u\cos v,0)$.`, hidden: true },
            { body: String.raw`Regn ut $\mathbf{N}=\mathbf{r}_u\times\mathbf{r}_v$. Svar: $(-u\cos v,\,-u\sin v,\,u)$.`, hidden: true },
            { body: String.raw`Finn $\|\mathbf{N}\|$. Svar: $\sqrt{u^2\cos^2v+u^2\sin^2v+u^2}=\sqrt2\,u$.`, hidden: true },
            { body: String.raw`(Valgfritt) Sjekk med Lagranges triks. Svar: $\mathbf{r}_u^2=2$, $\mathbf{r}_v^2=u^2$ og $\mathbf{r}_u\cdot\mathbf{r}_v=0$, så $\sqrt{2u^2}=\sqrt2u$.`, hidden: true },
            { body: String.raw`Regn ut arealet. Svar: $\int_0^{2\pi}\int_0^2\sqrt2\,u\,du\,dv=2\pi\cdot\sqrt2\cdot2=4\sqrt2\,\pi\approx17.77$.`, hidden: true },
          ]}
        />
      </Section>

      <Section kind="trap" title="Eksamensfeller">
        <Trap title="Fortegnsfeil i formelarket" cite="[Formelark_Matte3.pdf, s. 6; IMAX3012.pdf, s. 71]">
          {String.raw`Formelarket skriver $dS=\sqrt{(\mathbf{r}_u\cdot\mathbf{r}_u)(\mathbf{r}_v\cdot\mathbf{r}_v)+(\mathbf{r}_u\cdot\mathbf{r}_v)^2}\,dA$. Riktig fortegn er **minus**, slik notatene har det.`}
        </Trap>
        <Trap title="Feil i kilden" cite="[Formelark_Matte3.pdf, s. 6]">
          {String.raw`Formelarket (Vedlegg A.5) har $+(\mathbf{r}_u\cdot\mathbf{r}_v)^2$ der det skal være $-$. Notatene, s. 71, har riktig fortegn. Venstresiden i samme definisjon skriver $h(\mathbf{r})$, mens høyresiden bruker $f$.`}
        </Trap>
        <Trap title="Dekket mer enn én gang" cite="[IMAX3012.pdf, s. 71]">
          {String.raw`Arealformelen krever at $D$ dekker flaten nøyaktig én gang.`}
        </Trap>
        <Trap title={String.raw`Glemme $\|\mathbf{N}\|$ i flateintegral`} cite="[Høst2025_IMAA3012_LF.pdf, s. 8–9]">
          {String.raw`$\iint_Sz\,dS\ne\iint_Dz\,dA$. I H2025 11c blir integranden $\tfrac12v^2\cdot v\sqrt{1+v^2}$.`}
        </Trap>
        <Trap title="Dobbel høyde gir ikke dobbelt areal" cite="[Forelesning28.pdf, Løsning 36d]">
          {String.raw`$g\to2g$ endrer integranden ikke-lineært.`}
        </Trap>
        <Trap title={<><code>dblquad</code> med integrand uavhengig av den ene variabelen</>} cite="[26KontFebruar_IMAx3012_LF.pdf, s. 17]">
          <>Lambdaen må likevel ta begge argumentene (<code>lambda y,x:</code>).</>
        </Trap>
        <Trap title="Bruk resultatet fra a)" cite="[Høst2025_IMAA3012_LF.pdf, s. 8]">
          {String.raw`LF påpeker at når $\|\mathbf{N}\|$ allerede er regnet ut, trengs ikke Lagranges triks.`}
        </Trap>
      </Section>
    </>
  )
}
