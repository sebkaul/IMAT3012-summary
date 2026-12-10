import { useState } from 'react'
import {
  Section, MentalModel, Def, Eq, Example, FadedExample, Trap, Gap, Columns, Cite,
  Diagram, Svg, Arrow, Label, M, T, tone,
} from '../components'

// Variable colors (one role each, the whole page):
//   a = C = ∂D (randkurven)   b = F = (P, Q)   c = D (området)   d = Q_x − P_y (2D-curl)   e = n̂ / div (fluksform)

export const meta = {
  title: 'Greens teorem – arbeidsform, fluksform, områder med hull og areal',
  topic: 'integralteoremer',
  examWeight: {
    level: 'high',
    note: 'V2026-mai 6 (arbeid rundt kvadrat via Green); løsningsvei i H2025 8 og Prøve 2025 9; F27 oppg. 2 og F28 oppg. 23; Greens fluksform er 2D-versjonen av Gauss (side 24)',
  },
  // PageLayout renders examTasks as plain text, so math is written in Unicode here.
  examTasks: [
    'V2026-mai task 6: arbeid rundt kvadratet via Green, svar 0. [26Kont_IMAx3012_LF.pdf, s. 4]',
    'Prøve 2025 task 9 (metode 3): Green med Q_x − P_y = 1 − 1 = 0 gir ∮ = 0. [25Prove_IMAx3012_LF.pdf, s. 20]',
    'H2025 task 8: kan også løses med Green, Q_x − P_y = −1 − 1 = −2 over disken med areal 4π, som gir −8π. LF bruker parametrisering. [Høst2025_IMAA3012_LF.pdf, s. 4–5]',
  ],
  buildsOn: ['04-dobbeltintegral-rektangel', '05-generelle-omrader', '07-polarkoordinater-dobbeltintegral', '18-divergens-curl-laplace', '19-linjeintegral-vektorfelt', '20-konservative-felt-potensial', '21-fluks-2d'],
  usedIn: ['24-divergenssetningen', '25-stokes-teorem', '32-evm-prinsipp'],
  sources: [
    '[IMAX3012.pdf, s. 98–104]',
    '[Formelark_Matte3.pdf, s. 8]',
    '[Forelesning15.pdf, lysbilde 3–22]',
    '[Forelesning27.pdf, Løsning 2]',
    '[Forelesning28.pdf, Løsning 23]',
    '[26Kont_IMAx3012_LF.pdf, s. 4]',
    '[25Prove_IMAx3012_LF.pdf, s. 20]',
    '[Høst2025_IMAA3012_LF.pdf, s. 4–5]',
  ],
  questions: [
    { id: 'p1', kind: 'pretest',
      q: 'Hva sier Greens teorem (arbeidsform)?',
      a: String.raw`$\oint_C\mathbf{F}\cdot d\mathbf{r}=\iint_D(Q_x-P_y)\,dA$ for en positivt orientert, enkel, lukket, stykkevis glatt randkurve $C$ til $D$. [IMAX3012.pdf, s. 98, Teorem 2.6.1]` },
    { id: 'p2', kind: 'pretest',
      q: 'Hvilken vei går en positivt orientert randkurve?',
      a: String.raw`Mot klokka, slik at $D$ ligger til venstre. [Forelesning15.pdf, lysbilde 4]` },
    { id: 'p3', kind: 'pretest',
      q: String.raw`Kan du bruke Green for $\mathbf{F}=\dfrac{-y\,\mathbf{i}+x\,\mathbf{j}}{x^2+y^2}$ rundt en kurve som omslutter origo?`,
      a: String.raw`Ikke direkte. Feltet er udefinert i origo, som ligger inni $D$. [Forelesning15.pdf, lysbilde 4]` },
    { id: 't1',
      q: String.raw`$\mathbf{F}=(x-y)\,\mathbf{i}+(x+y)\,\mathbf{j}$, $C$: $x^2+y^2=4$ mot klokka. Hva er $\oint_C\mathbf{F}\cdot d\mathbf{r}$?`,
      a: String.raw`$Q_x-P_y=1-(-1)=2$, så $2\cdot\pi\cdot2^2=8\pi$. [Forelesning27.pdf, Løsning 2]` },
    { id: 't2',
      q: String.raw`Vis at areal$(D)=\oint_Cx\,dy=-\oint_Cy\,dx$.`,
      a: String.raw`Med $P=0$, $Q=x$ er $Q_x-P_y=1$. Med $P=-y$, $Q=0$ er $Q_x-P_y=0-(-1)=1$. Begge gir $\iint_D1\,dA$. [Forelesning28.pdf, Løsning 23a]` },
    { id: 't3',
      q: String.raw`$\mathbf{F}=y^3\,\mathbf{i}+x^5\,\mathbf{j}$. Hva er fluksen ut av enhetskvadratet?`,
      a: String.raw`$\operatorname{div}\mathbf{F}=0$, så fluksen er $0$. [IMAX3012.pdf, s. 100, Eks. 2.21]` },
    { id: 't4',
      q: String.raw`$\mathbf{F}=\dfrac{-y\,\mathbf{i}+x\,\mathbf{j}}{x^2+y^2}$, $C$ enkel og lukket mot klokka. Hvilke verdier kan $\oint_C$ ha?`,
      a: String.raw`$0$ hvis origo ligger utenfor $C$, og $2\pi$ hvis origo ligger innenfor. Da gir Green på området mellom $C$ og en liten sirkel rundt origo samme verdi som sirkelen. [IMAX3012.pdf, s. 102–103]` },
    { id: 't5',
      q: String.raw`Verifiser Green for $P=x$, $Q=xy$ over enhetsdisken.`,
      a: String.raw`Linjeintegralet blir $\int_0^{2\pi}(-\cos t\sin t+\cos^2t\sin t)\,dt=0$. Dobbeltintegralet er $\iint_Dy\,dA=0$ ved symmetri. [IMAX3012.pdf, s. 99, Eks. 2.19]` },
  ],
  equations: [
    {
      id: 'green', label: 'Greens teorem (arbeidsform)',
      tex: String.raw`\oint_{\va{C}}\vb{\mathbf{F}}\cdot d\mathbf{r}=\oint_{\va{C}}\vb{P}\,dx+\vb{Q}\,dy=\iint_{\vc{D}}\vd{\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)}dA`,
      vars: [
        { sym: String.raw`\va{C}=\partial\vc{D}`, desc: 'positivt orientert randkurve', unit: '—' },
        { sym: String.raw`\vb{P},\vb{Q}`, desc: String.raw`komponentene til $\mathbf{F}$, $C^1$ på hele $D$`, unit: '—' },
      ],
      cite: '[IMAX3012.pdf, s. 98; Forelesning28.pdf, Løsning 23]',
      check: { status: 'verified', note: 'IMAX3012 s. 98, Teorem 2.6.1, og formelarket A.7 (s. 8, «Arbeidsform»), identisk.' },
    },
    {
      id: 'greenfluks', label: 'Greens teorem (fluksform)',
      tex: String.raw`\oint_{\va{C}}\vb{\mathbf{F}}\cdot\ve{\hat{\mathbf{n}}}\,ds=\iint_{\vc{D}}\ve{\left(\frac{\partial P}{\partial x}+\frac{\partial Q}{\partial y}\right)}dA`,
      vars: [
        { sym: String.raw`\ve{\hat{\mathbf{n}}}`, desc: 'utadrettet enhetsnormal', unit: '—' },
      ],
      cite: '[IMAX3012.pdf, s. 100; Formelark_Matte3.pdf, s. 8]',
      check: { status: 'verified', note: 'IMAX3012 s. 100, Setning 2.6.2, og formelarket A.7 (s. 8, «Fluksform»), begge skrevet med div F, identisk.' },
    },
    {
      id: 'areal', label: 'Areal via randintegral',
      tex: String.raw`A=\oint_{\va{C}}x\,dy=-\oint_{\va{C}}y\,dx=\frac12\oint_{\va{C}}\big(x\,dy-y\,dx\big)`,
      vars: [
        { sym: String.raw`\va{C}`, desc: String.raw`randen til $D$, mot klokka`, unit: '—' },
      ],
      cite: '[Forelesning28.pdf, Løsning 23a; Forelesning15.pdf, lysbilde 18]',
      check: { status: 'mismatch', note: String.raw`Formelen over stemmer med F28 Løsning 23a og med $\tfrac12\oint(-y,x)$ på Forelesning15 lysbilde 18. IMAX3012 s. 103 skriver vektorene i feil posisjon, $\oint(x,0)\cdot d\mathbf{r}=-\oint(0,y)\cdot d\mathbf{r}=\tfrac12\oint(x,-y)\cdot d\mathbf{r}$, og lysbilde 18 har «$-\oint(-y,0)$» med feil fortegn. Innholdet har påpekt dette (se «Feil i kilden»).` },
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
// arrowhead on a closed/open polyline at fraction s
function MidArrow({ F, path, s = 0.5, t = 'var-a', head = 11 }) {
  const i = Math.max(1, Math.round(s * (path.length - 1)))
  const [x1, y1] = path[i - 1], [x2, y2] = path[i]
  return <Arrow x1={F.X(x1)} y1={F.Y(y1)} x2={F.X(x2)} y2={F.Y(y2)} t={t} head={head} />
}
const blob = (cx, cy, rx, ry, w = 0.12) => (t) => [cx + rx * Math.cos(t) + w * Math.cos(2 * t), cy + ry * Math.sin(t) + w * 0.6 * Math.sin(3 * t)]

// ---- Visual 1: cancellation in cells ------------------------------------------------
function Cells() {
  const nx = 4, ny = 3
  const F = frame({ xr: [-0.4, nx + 0.4], yr: [-0.4, ny + 0.4], w: 340, h: 260, pad: 10 })
  const inner = []
  for (let i = 1; i < nx; i++) inner.push([[i, 0], [i, ny]])
  for (let j = 1; j < ny; j++) inner.push([[0, j], [nx, j]])
  const loops = []
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
    const cx = i + 0.5, cy = j + 0.5, r = 0.22
    const arc = samp((t) => [cx + r * Math.cos(t), cy + r * Math.sin(t)], 0.3, TAU - 0.5, 30)
    loops.push(<g key={`${i}${j}`}><polyline points={pts(F, arc)} style={line('ink', { strokeWidth: 1.5 })} /><MidArrow F={F} path={arc} s={1} t="ink" head={7} /></g>)
  }
  // double arrows on a few interior edges
  const dbl = []
  for (let i = 1; i < nx; i++) for (let j = 0; j < ny; j++) {
    const y = j + 0.5, d = 0.07
    dbl.push(<g key={`v${i}${j}`}>
      <Arrow x1={F.X(i - d)} y1={F.Y(y + 0.18)} x2={F.X(i - d)} y2={F.Y(y - 0.18)} t="trap" head={5} />
      <Arrow x1={F.X(i + d)} y1={F.Y(y - 0.18)} x2={F.X(i + d)} y2={F.Y(y + 0.18)} t="trap" head={5} />
    </g>)
  }
  for (let j = 1; j < ny; j++) for (let i = 0; i < nx; i++) {
    const x = i + 0.5, d = 0.07
    dbl.push(<g key={`h${i}${j}`}>
      <Arrow x1={F.X(x - 0.18)} y1={F.Y(j - d)} x2={F.X(x + 0.18)} y2={F.Y(j - d)} t="trap" head={5} />
      <Arrow x1={F.X(x + 0.18)} y1={F.Y(j + d)} x2={F.X(x - 0.18)} y2={F.Y(j + d)} t="trap" head={5} />
    </g>)
  }
  const outer = [[0, 0], [nx, 0], [nx, ny], [0, ny], [0, 0]]
  return (
    <Svg w={340} h={260} label="D delt i et rutenett med små sirkulasjoner mot klokka; indre kanter kansellerer, bare den ytre randen blir igjen">
      <rect x={F.X(0)} y={F.Y(ny)} width={nx * F.sx} height={ny * F.sy} style={{ fill: tint('var-c', 14) }} />
      {inner.map(([p, q], k) => <line key={k} x1={F.X(p[0])} y1={F.Y(p[1])} x2={F.X(q[0])} y2={F.Y(q[1])} style={line('trap', { strokeWidth: 1.2, strokeDasharray: '4 3' })} />)}
      {loops}
      {dbl}
      <polyline points={pts(F, outer)} style={line('var-a', { strokeWidth: 3 })} />
      {[[0.5, 0], [nx - 0.5, 0], [nx, 0.5 * ny], [nx - 0.5, ny], [0.5, ny], [0, 0.5 * ny]].map(([x, y], k) => {
        const dir = y === 0 ? [1, 0] : x === nx ? [0, 1] : y === ny ? [-1, 0] : [0, -1]
        return <Arrow key={k} x1={F.X(x - 0.15 * dir[0])} y1={F.Y(y - 0.15 * dir[1])} x2={F.X(x + 0.15 * dir[0])} y2={F.Y(y + 0.15 * dir[1])} t="var-a" head={10} />
      })}
      <Label x={F.X(nx) + 6} y={F.Y(ny) + 4} t="var-a" anchor="start" size={13}>C</Label>
    </Svg>
  )
}

// ---- Visual 2: assumptions ----------------------------------------------------------
function Assumptions() {
  const F = frame({ xr: [-1.6, 1.6], yr: [-1.3, 1.3], w: 260, h: 210, pad: 10 })
  const b = samp(blob(0, 0, 1.2, 0.95), 0, TAU, 120)
  return (
    <Svg w={260} h={210} label="Område D med randen C mot klokka">
      <polygon points={pts(F, b)} style={{ ...line('var-a', { strokeWidth: 3 }), fill: tint('var-c', 16) }} />
      <MidArrow F={F} path={b} s={0.12} />
      <MidArrow F={F} path={b} s={0.45} />
      <MidArrow F={F} path={b} s={0.78} />
      <Label x={F.X(0)} y={F.Y(0) + 6} t="var-c" size={18}>D</Label>
      <Label x={F.X(1.05)} y={F.Y(1.0)} t="var-a" anchor="start" size={14}>C = ∂D</Label>
    </Svg>
  )
}

// ---- Visual 3: splitting with a cut --------------------------------------------------
function Split() {
  const F = frame({ xr: [-1.7, 1.7], yr: [-1.3, 1.3], w: 280, h: 220, pad: 10 })
  const R = 1.15, r = 0.45
  const right = samp((t) => [R * Math.cos(t), R * Math.sin(t)], -Math.PI / 2, Math.PI / 2, 60)
  const left = samp((t) => [R * Math.cos(t), R * Math.sin(t)], Math.PI / 2, 1.5 * Math.PI, 60)
  const ir = samp((t) => [r * Math.cos(t), r * Math.sin(t)], Math.PI / 2, -Math.PI / 2, 40)
  const il = samp((t) => [r * Math.cos(t), r * Math.sin(t)], 1.5 * Math.PI, Math.PI / 2, 40)
  const d = 0.06
  return (
    <Svg w={280} h={220} label="Ringen D delt i D1 og D2 med snitt som gjennomløpes én gang i hver retning">
      <path d={`M ${F.X(0)} ${F.Y(-R)} A ${R * F.sx} ${R * F.sy} 0 1 1 ${F.X(0)} ${F.Y(R)} A ${R * F.sx} ${R * F.sy} 0 1 1 ${F.X(0)} ${F.Y(-R)} M ${F.X(0)} ${F.Y(-r)} A ${r * F.sx} ${r * F.sy} 0 1 0 ${F.X(0)} ${F.Y(r)} A ${r * F.sx} ${r * F.sy} 0 1 0 ${F.X(0)} ${F.Y(-r)} Z`}
        style={{ fill: tint('var-c', 16), fillRule: 'evenodd' }} />
      <polyline points={pts(F, right)} style={line('var-a', { strokeWidth: 3 })} />
      <polyline points={pts(F, left)} style={line('var-a', { strokeWidth: 3 })} />
      <polyline points={pts(F, ir)} style={line('var-a', { strokeWidth: 2.5 })} />
      <polyline points={pts(F, il)} style={line('var-a', { strokeWidth: 2.5 })} />
      <MidArrow F={F} path={right} s={0.5} />
      <MidArrow F={F} path={left} s={0.5} />
      <MidArrow F={F} path={ir} s={0.5} head={9} />
      <MidArrow F={F} path={il} s={0.5} head={9} />
      {[1, -1].map((sg) => (
        <g key={sg}>
          <Arrow x1={F.X(-d)} y1={F.Y(sg * (r + 0.15))} x2={F.X(-d)} y2={F.Y(sg * (R - 0.15))} t="trap" head={7} />
          <Arrow x1={F.X(d)} y1={F.Y(sg * (R - 0.15))} x2={F.X(d)} y2={F.Y(sg * (r + 0.15))} t="trap" head={7} />
        </g>
      ))}
      <Label x={F.X(0.8)} y={F.Y(0) + 5} t="var-c" size={14}>D₂</Label>
      <Label x={F.X(-0.8)} y={F.Y(0) + 5} t="var-c" size={14}>D₁</Label>
      <Label x={F.X(0.12)} y={F.Y(0.82)} t="trap" anchor="start" size={12}>C₂ / −C₂</Label>
    </Svg>
  )
}

// ---- Visual 4: ring with inner boundary ----------------------------------------------
function Ring() {
  const F = frame({ xr: [-1.5, 1.5], yr: [-1.5, 1.5], w: 240, h: 240, pad: 10 })
  const R = 1.25, r = 0.55
  const outer = samp((t) => [R * Math.cos(t), R * Math.sin(t)], 0, TAU, 100)
  const inner = samp((t) => [r * Math.cos(-t), r * Math.sin(-t)], 0, TAU, 80)
  return (
    <Svg w={240} h={240} label="Ringen mellom C_ytre mot klokka og C_indre med klokka">
      <path d={`M ${F.X(R)} ${F.Y(0)} A ${R * F.sx} ${R * F.sy} 0 1 0 ${F.X(-R)} ${F.Y(0)} A ${R * F.sx} ${R * F.sy} 0 1 0 ${F.X(R)} ${F.Y(0)} M ${F.X(r)} ${F.Y(0)} A ${r * F.sx} ${r * F.sy} 0 1 1 ${F.X(-r)} ${F.Y(0)} A ${r * F.sx} ${r * F.sy} 0 1 1 ${F.X(r)} ${F.Y(0)} Z`}
        style={{ fill: tint('var-c', 16), fillRule: 'evenodd' }} />
      <polyline points={pts(F, outer)} style={line('var-a', { strokeWidth: 3 })} />
      <polyline points={pts(F, inner)} style={line('var-a', { strokeWidth: 2.5 })} />
      {[0.1, 0.43, 0.76].map((s) => <MidArrow key={s} F={F} path={outer} s={s} />)}
      {[0.2, 0.7].map((s) => <MidArrow key={s} F={F} path={inner} s={s} head={9} />)}
      <Label x={F.X(0)} y={F.Y(0.88) + 5} t="var-c" size={15}>D</Label>
      <Label x={F.X(0.9)} y={F.Y(-1.15)} t="var-a" anchor="start" size={12}>C ytre</Label>
      <Label x={F.X(0)} y={F.Y(0) + 5} t="var-a" size={12}>C indre</Label>
    </Svg>
  )
}

// ---- Visual 5: origin inside or outside -----------------------------------------------
function OriginPanels() {
  const F = frame({ xr: [-2, 2], yr: [-2, 2], w: 240, h: 240, pad: 10 })
  const swirl = (x, y) => { const r2 = x * x + y * y; return [-y / r2, x / r2] }
  const outside = samp(blob(0.95, 0.75, 0.7, 0.55, 0.08), 0, TAU, 100)
  const around = samp(blob(0.1, 0, 1.45, 1.2, 0.15), 0, TAU, 120)
  const S = samp((t) => [0.35 * Math.cos(t), 0.35 * Math.sin(t)], 0, TAU, 50)
  const panel = (inside) => (
    <Svg w={240} h={240} label={inside ? 'Kurven C rundt origo med en liten sirkel S inni' : 'En lukket kurve som ikke omslutter origo'}>
      <Quiver F={F} f={swirl} nx={10} ny={10} k={0.5} max={0.28} skip={(x, y) => Math.hypot(x, y) < 0.25} />
      {inside ? (
        <>
          <polygon points={pts(F, around)} style={{ ...line('var-a', { strokeWidth: 3 }), fill: tint('var-c', 12) }} />
          <MidArrow F={F} path={around} s={0.2} />
          <MidArrow F={F} path={around} s={0.7} />
          <polyline points={pts(F, S)} style={line('var-e', { strokeWidth: 2 })} />
          <Label x={F.X(0.4)} y={F.Y(0.45)} t="var-e" anchor="start" size={13}>S</Label>
          <Label x={F.X(1.2)} y={F.Y(1.25)} t="var-a" anchor="start" size={13}>C</Label>
        </>
      ) : (
        <>
          <polygon points={pts(F, outside)} style={{ ...line('var-a', { strokeWidth: 3 }), fill: tint('var-c', 16) }} />
          <MidArrow F={F} path={outside} s={0.25} />
          <Label x={F.X(1.6)} y={F.Y(1.55)} t="var-a" anchor="start" size={13}>C</Label>
        </>
      )}
      <circle cx={F.X(0)} cy={F.Y(0)} r={4} style={{ ...line('ink', { strokeWidth: 1.5 }), fill: 'var(--bg)' }} />
    </Svg>
  )
  return (
    <div style={{ width: '100%' }}>
      <Columns>
        <div style={{ textAlign: 'center' }}>{panel(false)}<div><M>{String.raw`\oint_C=0`}</M></div></div>
        <div style={{ textAlign: 'center' }}>{panel(true)}<div><M>{String.raw`\oint_C=2\pi`}</M></div></div>
      </Columns>
    </div>
  )
}

// ---- Visual 6: choose the easiest side (table as picture) -----------------------------
function ChooseSide() {
  const cell = { padding: '8px 12px', borderBottom: `1px solid ${tint('muted', 30)}` }
  const rows = [
    ['Mange hjørner', 'gå til dobbeltintegralet'],
    [String.raw`$\vd{Q_x-P_y}$ enkel`, 'gå til dobbeltintegralet'],
    [String.raw`$\vd{Q_x-P_y}=0$ og ingen hull`, 'svaret er 0'],
    ['Stygt område, men snilt felt på randen', 'gå til linjeintegralet'],
  ]
  return (
    <div style={{ width: '100%', overflowX: 'auto' }}>
      <table style={{ borderCollapse: 'collapse', margin: '0 auto' }}>
        <thead><tr><th style={{ ...cell, textAlign: 'left' }}>Ser du dette</th><th style={cell} /><th style={{ ...cell, textAlign: 'left' }}>prøv dette</th></tr></thead>
        <tbody>
          {rows.map(([a, b]) => (
            <tr key={a}>
              <td style={cell}><T text={a} /></td>
              <td style={{ ...cell, color: tone('muted') }}>→</td>
              <td style={{ ...cell, fontWeight: 600 }}>{b}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// ---- Interactive: ∮(−y i + 2x j)·dr around a circle --------------------------------------
function GreenCircle() {
  const [R, setR] = useState(2)
  const [ccw, setCcw] = useState(false)
  const sgn = ccw ? 1 : -1
  const val = sgn * 3 * Math.PI * R * R
  const F = frame({ xr: [-3.3, 3.3], yr: [-3.3, 3.3], w: 330, h: 330, pad: 14 })
  const circ = samp((t) => [R * Math.cos(sgn * t), R * Math.sin(sgn * t)], 0, TAU, 120)
  const btn = (v, lbl) => (
    <button type="button" onClick={() => setCcw(v)} aria-pressed={ccw === v}
      style={{ padding: '4px 12px', marginRight: 6, borderRadius: 6, border: `1px solid ${tone('var-a')}`, background: ccw === v ? tint('var-a', 18) : 'transparent', color: 'inherit', cursor: 'pointer' }}>
      {lbl}
    </button>
  )
  return (
    <Diagram title="∮(−y i + 2x j)·dr rundt sirkelen med radius R"
      caption={String.raw`Slider $R\in[0.5,3]$ og bryter for orientering. $Q_x-P_y=2-(-1)=3$ er konstant, så integralet er $\pm3\cdot\pi R^2$. Ved $R=2$ med klokka blir det $-12\pi$.`}
      cite="[Forelesning28.pdf, Oppgave/Løsning 23b]">
      <div style={{ width: '100%' }}>
        <div style={{ marginBottom: 8 }}>{btn(true, 'mot klokka')}{btn(false, 'med klokka')}</div>
        <div className="plot-controls">
          <label><span className="plot-param"><M>R</M> = <strong>{R.toFixed(2)}</strong></span>
            <input type="range" min={0.5} max={3} step={0.05} value={R} onChange={(e) => setR(Number(e.target.value))} /></label>
        </div>
        <Columns>
          <Svg w={330} h={330} label="Feltet −y i + 2x j og sirkelen med radius R">
            <circle cx={F.X(0)} cy={F.Y(0)} r={R * F.sx} style={{ fill: tint('var-d', 14), stroke: 'none' }} />
            <Quiver F={F} f={(x, y) => [-y, 2 * x]} nx={11} ny={11} k={0.1} max={0.5} />
            <polyline points={pts(F, circ)} style={line('var-a', { strokeWidth: 3 })} />
            {[0.1, 0.43, 0.76].map((s) => <MidArrow key={s} F={F} path={circ} s={s} />)}
          </Svg>
          <div style={{ alignSelf: 'center', textAlign: 'center' }}>
            <p><M>{String.raw`\vd{Q_x-P_y}=2-(-1)=\vd{3}`}</M></p>
            <p><M>{String.raw`\text{areal}=\pi R^2=${(Math.PI * R * R).toFixed(3)}`}</M></p>
            <p style={{ fontSize: '1.2em' }}><M>{String.raw`\oint_{\va{C}}\mathbf{F}\cdot d\mathbf{r}=${ccw ? '+' : '-'}3\pi R^2=\vd{${val.toFixed(3)}}`}</M></p>
            <p><T text={String.raw`($-12\pi\approx-37.699$)`} /></p>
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
      <Section kind="intuition" title="Randen er bestemt av det som skjer inni">
        <MentalModel>
          <p><T text={String.raw`Greens teorem sier at det som skjer på randen er bestemt av det som skjer inni. Det er samme mønster som analysens fundamentalteorem og $\int\nabla f\cdot d\mathbf{r}=f(b)-f(a)$.`} /> <C c="[Forelesning15.pdf, lysbilde 3]" /></p>
          <p><T text={String.raw`Del $\vc{D}$ i små celler med hver sin lille sirkulasjon mot klokka. Hver indre kant gjennomløpes to ganger i motsatt retning og kansellerer, så bare den ytre randen blir igjen. Hver celle bidrar med omtrent $\vd{(Q_x-P_y)}\cdot$areal, altså «2D-curl» ganger areal.`} /> <C c="[Forelesning15.pdf, lysbilde 5; IMAX3012.pdf, s. 98]" /></p>
          <p><T text={String.raw`Teoremet brukes som en bytteregel. Er randen stygg, som et polygon med mange hjørner, eller er $\vd{Q_x-P_y}$ enkel, går du til dobbeltintegralet. Er området stygt men feltet snilt på randen, går du andre veien.`} /> <C c="[Forelesning15.pdf, lysbilde 7]" /></p>
          <p><T text="Kanselleringsideen gir også versjonen for områder med hull: ta med alle randkurvene, med den indre gjennomløpt med klokka." /> <C c="[IMAX3012.pdf, s. 100–101; Forelesning15.pdf, lysbilde 14–15]" /></p>
        </MentalModel>
      </Section>

      <Section kind="definition" title="Begreper">
        <Columns>
          <Diagram title="Kansellering i cellene" cite="[Forelesning15.pdf, lysbilde 5]"
            caption="Små sirkulasjoner mot klokka i hver celle. De indre kantene (røde) har piler begge veier som kansellerer. Den ytre randen har piler mot klokka.">
            <Cells />
          </Diagram>
          <div>
            <Def term="Greens teorem (arbeidsform)" cite="[IMAX3012.pdf, s. 98, Teorem 2.6.1; Formelark_Matte3.pdf, s. 8]">
              {String.raw`$\oint_{\va{C}}\vb{\mathbf{F}}\cdot d\mathbf{r}=\iint_{\vc{D}}\vd{\big(\tfrac{\partial Q}{\partial x}-\tfrac{\partial P}{\partial y}\big)}dA$.`}
            </Def>
            <Def term="2D-curl" cite="[IMAX3012.pdf, s. 98]">
              {String.raw`$(\nabla\times\hat{\mathbf{F}})\cdot\mathbf{k}=\vd{Q_x-P_y}$ for $\hat{\mathbf{F}}=P\mathbf{i}+Q\mathbf{j}+0\mathbf{k}$. Det kobler Green til Stokes.`}
            </Def>
            <Def term="∮" cite="[IMAX3012.pdf, s. 98]">
              {'Integral over en lukket kurve.'}
            </Def>
          </div>
        </Columns>
        <Columns>
          <Diagram title="Forutsetninger" cite="[Forelesning15.pdf, lysbilde 4]">
            <Assumptions />
          </Diagram>
          <Def term="Forutsetninger" cite="[Forelesning15.pdf, lysbilde 4]">
            {String.raw`$\va{C}$ er lukket ✓, enkel ✓, stykkevis glatt ✓ og positivt orientert ✓, og $P,Q$ har kontinuerlige førstepartiellderiverte på hele $\vc{D}$ ✓, ikke bare på $C$.`}
          </Def>
        </Columns>
        <Columns>
          <Diagram title="Oppdeling med snitt" cite="[IMAX3012.pdf, s. 100–101, Figur 2.8; Forelesning15.pdf, lysbilde 14]"
            caption={String.raw`$D$ delt i $D_1$ og $D_2$. Snittet $C_2$ / $-C_2$ (rødt) gjennomløpes én gang i hver retning og kansellerer.`}>
            <Split />
          </Diagram>
          <Diagram title="Ring med indre rand" cite="[Forelesning15.pdf, lysbilde 15]"
            caption={String.raw`$C_{\text{ytre}}$ går mot klokka, $C_{\text{indre}}$ med klokka. $D$ ligger til venstre for begge.`}>
            <Ring />
          </Diagram>
        </Columns>
        <Columns>
          <Def term="Oppdeling og hull" cite="[IMAX3012.pdf, s. 100–101; Forelesning15.pdf, lysbilde 14–15]">
            {String.raw`Snitt som gjennomløpes begge veier kansellerer. For en ring er $\iint_D(Q_x-P_y)\,dA=\oint_{C_{\text{ytre}}}-\oint_{C_{\text{indre}}}$ når begge sirklene går mot klokka.`}
          </Def>
          <Def term="Greens teorem (fluksform)" cite="[IMAX3012.pdf, s. 100, Setning 2.6.2; Forelesning15.pdf, lysbilde 12]">
            {String.raw`$\oint_C\mathbf{F}\cdot\ve{\hat{\mathbf{n}}}\,ds=\iint_D\ve{\operatorname{div}\mathbf{F}}\,dA$. Netto fluks ut er lik total «produksjon» inni.`}
          </Def>
        </Columns>
        <Diagram title="Origo innenfor eller utenfor" cite="[IMAX3012.pdf, s. 102–103, Eks. 2.23]"
          caption={String.raw`Feltet $(-y\,\mathbf{i}+x\,\mathbf{j})/(x^2+y^2)$. Venstre: kurven omslutter ikke origo, $\oint=0$. Høyre: kurven $C$ rundt origo med en liten sirkel $S$ inni, $\oint_C=2\pi$.`}>
          <OriginPanels />
        </Diagram>
        <Columns>
          <Diagram title="Velg den enkleste siden" cite="[Forelesning15.pdf, lysbilde 7]">
            <ChooseSide />
          </Diagram>
          <Def term="Areal som randintegral" cite="[Forelesning28.pdf, Løsning 23a; Forelesning15.pdf, lysbilde 18]">
            {String.raw`Med $\vd{Q_x-P_y=1}$, for eksempel $(P,Q)=(0,x)$, $(-y,0)$ eller $(-\tfrac y2,\tfrac x2)$: $A=\oint_Cx\,dy=-\oint_Cy\,dx=\tfrac12\oint_C(x\,dy-y\,dx)$.`}
          </Def>
        </Columns>
      </Section>

      <Section kind="equation" title="Formler">
        <Gap>kursmaterialet oppgir ingen enheter for Greens teorem. Enhetskolonnen står derfor som «—».</Gap>
        <Eq id="green" />
        <GreenCircle />
        <Eq id="greenfluks" />
        <Eq id="areal" />
        <Trap title="Feil i kilden" cite="[IMAX3012.pdf, s. 103–104; Forelesning15.pdf, lysbilde 18–19]">
          {String.raw`Notatene skriver arealformlene som $\oint_C(x,0)\cdot d\mathbf{r}=-\oint_C(0,y)\cdot d\mathbf{r}=\tfrac12\oint_C(x,-y)\cdot d\mathbf{r}$, med komponentene i feil posisjon. Riktig er $\oint(0,x)\cdot d\mathbf{r}=\oint(-y,0)\cdot d\mathbf{r}=\tfrac12\oint(-y,x)\cdot d\mathbf{r}$. Forelesningens lysbilde 18 har $\tfrac12\oint(-y,x)$ riktig, men skriver «$-\oint(-y,0)$», som har feil fortegn, og Eks. 2.23 der bruker igjen $(x,-y)$. Selve regningen i Eks. 2.24 i notatene bruker likevel riktig felt og får $\pi a^2$.`}
        </Trap>
      </Section>

      <Section kind="example" title="Eksempler">
        <Example
          title={String.raw`Eks. 2.22: $\oint_{\partial D}\big((\sin x-\tfrac{y^3}3)\,\mathbf{i}+(\tfrac{x^3}3+\sin y)\,\mathbf{j}\big)\cdot d\mathbf{r}$, $D$: ringen $1\le r\le2$`}
          cite="[IMAX3012.pdf, s. 102; Forelesning15.pdf, lysbilde 16]"
          steps={[
            { title: 'Integrand', body: String.raw`$\vd{Q_x-P_y}=x^2-(-y^2)=x^2+y^2$. Leddene $\sin x$ og $\sin y$ forsvinner.` },
            { title: 'Green for områder med hull', body: String.raw`$\oint_{\partial D}=\iint_D(x^2+y^2)\,dA$, med hele randen positivt orientert.` },
            { title: 'Polarkoordinater', body: String.raw`$\int_0^{2\pi}\int_1^2r^2\cdot r\,dr\,d\theta$.` },
            { title: 'Regn ut', body: String.raw`$2\pi\cdot\tfrac{2^4-1}4=2\pi\cdot\tfrac{15}4=\tfrac{15\pi}2$.` },
          ]}
        />
        <FadedExample
          title={String.raw`V2026-mai oppgave 6: $\oint_{\partial K}\mathbf{F}\cdot d\mathbf{r}$, $\mathbf{F}=(-y^2+x^2)\,\mathbf{i}+(x^2+y^2)\,\mathbf{j}$, $K$ = kvadratet med hjørner $(\pm1,\pm1)$, mot klokka`}
          cite="[26Kont_IMAx3012_LF.pdf, s. 4]"
          steps={[
            { body: 'Hvorfor er Green et godt valg? Svar: randen har fire hjørner, mens dobbeltintegralet over kvadratet har konstante grenser.', hidden: true },
            { body: String.raw`Regn ut $Q_x-P_y$. Svar: $2x-(-2y)=2x+2y$.`, hidden: true },
            { body: String.raw`Sett opp og regn ut dobbeltintegralet. Svar: $\int_{-1}^1\int_{-1}^1(2x+2y)\,dx\,dy=\int_{-1}^14y\,dy=0$.`, hidden: true },
            { body: String.raw`Svar: (a) $0$.` },
          ]}
        />
      </Section>

      <Section kind="trap" title="Eksamensfeller">
        <Trap title={String.raw`Hull i $D$`} cite="[Forelesning15.pdf, lysbilde 4; IMAX3012.pdf, s. 102–103]">
          {'Er feltet udefinert i ett eneste punkt inni D, gjelder ikke teoremet direkte. Da må du dele opp med en liten sirkel rundt punktet.'}
        </Trap>
        <Trap title="Feil orientering" cite="[Forelesning28.pdf, Løsning 23b]">
          {String.raw`Green forutsetter mot klokka. Med klokka skifter fortegnet: F28 23b gir $-12\pi$, ikke $12\pi$.`}
        </Trap>
        <Trap title="Indre rand i en ring" cite="[Forelesning15.pdf, lysbilde 15]">
          {'Må gå med klokka, eller trekkes fra hvis begge skrives mot klokka.'}
        </Trap>
        <Trap title="Forveksle arbeids- og fluksform" cite="[IMAX3012.pdf, s. 98, 100]">
          {String.raw`Arbeid gir $Q_x-P_y$ (curl), fluks gir $P_x+Q_y$ (div).`}
        </Trap>
        <Trap title={String.raw`$Q_x-P_y=0$ gir ikke alltid 0`} cite="[IMAX3012.pdf, s. 102–103; Forelesning15.pdf, lysbilde 7]">
          {String.raw`Bare hvis $D$ ikke har hull. Feltet rundt origo gir $2\pi$.`}
        </Trap>
        <Trap title="Feil i kilden" cite="[IMAX3012.pdf, s. 99]">
          {String.raw`I notatenes Eks. 2.20 (trekanten $(0,0),(1,0),(1,2)$, $\mathbf{F}=(xy,x^2y^3)$) står svaret $\tfrac43$. Med $Q_x-P_y=2xy^3-x$ blir $\int_0^1\int_0^{2x}(2xy^3-x)\,dy\,dx=\int_0^1(8x^5-2x^2)\,dx=\tfrac43-\tfrac23=\tfrac23$.`}
        </Trap>
      </Section>
    </>
  )
}
