---
slug: 03-integrasjon-og-polar-repetisjon
title: Énvariabelintegrasjon, polarkoordinater og Python-grunnlag
topic: repetisjon
exam_weight: medium
exam_weight_note: "Polarkurve → kartesisk direkte spurt i V2026-mai 3; substitusjon og trig-identiteter brukes i nesten alle regneoppgaver (f.eks. H2025 13c, V2026-feb 13b); Python (sympy/scipy) i langsvar på alle 4 sett"
builds_on: [01-vektorer-og-plan]
used_in:
  [
    04-dobbeltintegral-rektangel,
    07-polarkoordinater-dobbeltintegral,
    08-variabelbytte-jacobi,
    10-sylinderkoordinater,
    13-numerisk-integrasjon,
    14-linjeintegral-skalarfelt,
  ]
sources:
  [
    "IMAX3012.pdf",
    "Forelesning1.pdf",
    "Formelark_Matte3.pdf",
    "formelarkpython.py",
    "26Kont_IMAx3012_LF.pdf",
    "Høst2025_IMAA3012_LF.pdf",
    "Forelesning28.pdf",
    "25Prove_IMAx3012_LF.pdf",
    "26KontFebruar_IMAx3012_LF.pdf",
  ]
---

## Pretest

**Q:** Hva er $\int x\cos(x)\,dx$?
**A:** $x\sin(x)+\cos(x)+C$ (delvis integrasjon med $f=x$, $g'=\cos x$). [IMAX3012.pdf, s. 15, Eks. 0.6]

**Q:** Hvordan går du fra polarkoordinater $(r,\theta)$ til kartesiske?
**A:** $x=r\cos\theta$, $y=r\sin\theta$. [IMAX3012.pdf, s. 16, Def. 0.14]

**Q:** Hva slags kurve er $r=2\cos\theta$?
**A:** En sirkel med sentrum $(1,0)$ og radius 1. [26Kont_IMAx3012_LF.pdf, s. 2–3]

## Mental model

Et bestemt integral er en uendelig sum av uendelig tynne rektangler, $\lim_{n\to\infty}\sum f(x_i^*)\Delta x$. Den samme Riemannsum-ideen bygges direkte ut til dobbelt- og trippelintegraler, og til numerisk integrasjon i Python. [IMAX3012.pdf, s. 14, 18] I praksis regner vi med en antiderivert via analysens fundamentalteorem, og de to triksene som gjør vanskelige integrander håndterbare er delvis integrasjon og substitusjon. [IMAX3012.pdf, s. 14–15] Polarkoordinater beskriver et punkt med avstand $r$ og vinkel $\theta$ i stedet for $x,y$. De er naturlige for sirkler og disker, men ikke entydige: samme punkt har mange navn. [IMAX3012.pdf, s. 15–16] Trig-identitetene i formelarket er det du bruker for å integrere $\sin^2$, $\cos^2$ og lignende, som dukker opp i alle polar-, sylinder- og kuleberegninger. [Formelark_Matte3.pdf, s. 2]

## Concepts and definitions

- **Riemannsum**: $\sum_{i=1}^n f(x_i^*)\Delta x$, der $[a,b]$ er delt i $n$ intervaller med bredde $\Delta x$ og $x_i^*$ er et punkt i hvert av dem. [IMAX3012.pdf, s. 14]
- **Bestemt integral**: $\int_a^b f(x)\,dx:=\lim_{n\to\infty}\sum_{i=1}^n f(x_i^*)\Delta x$, for kontinuerlig $f$. [IMAX3012.pdf, s. 14, Def. 0.10]
- **Analysens fundamentalteorem**: $\int_a^b f\,dx=F(b)-F(a)$ når $F'=f$. [IMAX3012.pdf, s. 14]
- **Linearitet**: $\int(f+g)=\int f+\int g$ og $\int kf=k\int f$. [IMAX3012.pdf, s. 14]
- **Delvis integrasjon**: $\int fg'\,dx=fg-\int f'g\,dx$. [IMAX3012.pdf, s. 15, Def. 0.11]
- **Substitusjon**: $\int f(u(x))u'(x)\,dx=\int f(u)\,du$. [IMAX3012.pdf, s. 15, Def. 0.12]
- **Polarkoordinater $P[r,\theta]$**: $r$ er avstanden fra origo, $\theta$ er vinkelen fra polaraksen (positiv $x$-akse) målt mot klokka. [IMAX3012.pdf, s. 16, Def. 0.13]
- **Ikke-entydighet**: $[r,\theta_1]=[r,\theta_2]$ hvis $\theta_1=\theta_2\pm2\pi n$, og $[-r,\theta]=[r,\theta+\pi]$. [IMAX3012.pdf, s. 16]
- **Python-forkunnskaper**: `def`/`lambda`-funksjoner, NumPy, og et miljø som JupyterHub eller VS Code. [IMAX3012.pdf, s. 17; Forelesning1.pdf, lysbilde 18]

## Visuals

- **Riemannsum som rektangler** · kurveskisse [IMAX3012.pdf, s. 14; Forelesning1.pdf, lysbilde 20]
  - Grafen til $f(x)$ over $[a,b]$ med smale rektangler under, der ett er markert med bredde $\Delta x$ og høyde $f(x_i^*)$. Tekst: $A\approx\sum f(x_i^*)\Delta x\to\int_a^b f\,dx$.
- **Punkt i polar- og kartesiske koordinater** · diagram [IMAX3012.pdf, s. 16, Figur 7]
  - Et punkt $P$ med $(x_1,y_1)$ og $[r,\theta]$. Polaraksen langs positiv $x$-akse, linjestykket $OP$ med lengde $r$, vinkelbue $\theta$, og et grått polarnett (sirkler og stråler) oppå det kartesiske gitteret.
- **Polarkurven $r=2\cos\theta$** · kurveskisse [26Kont_IMAx3012_LF.pdf, s. 2–3]
  - Sirkelen $(x-1)^2+y^2=1$ med sentrum $(1,0)$ som tangerer origo. Merk $\theta=0$ ved $(2,0)$ og $\theta=\pi/2$ i origo.
- **Trig-tabell** · tabell-som-bilde [Formelark_Matte3.pdf, s. 2]
  - $\sin$ og $\cos$ for $0,\tfrac\pi6,\tfrac\pi4,\tfrac\pi3,\tfrac\pi2,\pi,\tfrac{3\pi}2,2\pi$, gjerne lagt på en enhetssirkel.
- **Interactive plot**: polarkurven $r=g(\theta)=a\cos\theta$, der et punkt tegnes ut mens $\theta$ øker. Slider: $\theta\in[0,2\pi]$, med $a=2$ fra V2026-mai 3 eller $a=1$ fra Forelesning 28 oppg. 39b. Fremhev at punktet for $\theta\in(\pi/2,3\pi/2)$ har $r<0$, havner på motsatt side av origo og tegner sirkelen _en gang til_. [26Kont_IMAx3012_LF.pdf, s. 2–3; Forelesning28.pdf, Løsning 39]

## Equations

> GAP: kursmaterialet oppgir ingen enheter for dette temaet. Enhetskolonnen står derfor som «—».

### Bestemt integral og fundamentalteoremet

$$\int_a^b f(x)\,dx=\lim_{n\to\infty}\sum_{i=1}^n f(x_i^*)\Delta x=F(b)-F(a)$$
| Symbol | Meaning | Unit |
|---|---|---|
| $\Delta x$ | bredde på delintervall | — |
| $x_i^*$ | valgt punkt i delintervall $i$ | — |
| $F$ | antiderivert, $F'=f$ | — |
$f$ kontinuerlig på $[a,b]$. [IMAX3012.pdf, s. 14]

### Delvis integrasjon

$$\int f(x)g'(x)\,dx=f(x)g(x)-\int f'(x)g(x)\,dx$$
| Symbol | Meaning | Unit |
|---|---|---|
| $f$ | faktoren som blir enklere ved derivasjon | — |
| $g'$ | faktoren du kan integrere | — |
[IMAX3012.pdf, s. 15]

### Substitusjon

$$\int f\big(u(x)\big)u'(x)\,dx=\int f(u)\,du,\qquad du=u'(x)\,dx$$
| Symbol | Meaning | Unit |
|---|---|---|
| $u(x)$ | ny variabel | — |
Ved bestemt integral må også grensene skiftes til $u$-verdier. [IMAX3012.pdf, s. 15; Høst2025_IMAA3012_LF.pdf, s. 13]

### Polar ↔ kartesisk

$$x=r\cos\theta,\quad y=r\sin\theta,\quad r=\sqrt{x^2+y^2},\quad \tan\theta=\frac yx$$
| Symbol | Meaning | Unit |
|---|---|---|
| $r$ | avstand til origo | — |
| $\theta$ | vinkel fra positiv $x$-akse, mot klokka | rad |
Formelarket advarer: «Husk at formelen for $\tan^{-1}$ er problematisk!» [IMAX3012.pdf, s. 16, Def. 0.14; Formelark_Matte3.pdf, s. 4]

### Utvalgte trig-identiteter (formelarket)

$$\sin^2x=\frac{1-\cos2x}{2},\quad \cos^2x=\frac{1+\cos2x}{2},\quad \sin2x=2\sin x\cos x,\quad \sin^3x=\frac{3\sin x-\sin3x}{4}$$
| Symbol | Meaning | Unit |
|---|---|---|
| $x$ | vinkel | rad |
Brukes til å integrere trig-potenser i polar-, sylinder- og kulekoordinater. [Formelark_Matte3.pdf, s. 2; IMAX3012.pdf, s. 153]

## Worked example

**V2026-mai oppgave 3: hva slags kurve er $r=2\cos\theta$?** [26Kont_IMAx3012_LF.pdf, s. 2–3]

1. Multipliser med $r$ på begge sider: $r^2=2r\cos\theta$.
2. Bytt ut med $r^2=x^2+y^2$ og $x=r\cos\theta$: $x^2+y^2=2x$.
3. Fullfør kvadratet: $x^2-2x+y^2=0\iff(x-1)^2+y^2=1$.
4. **Svar:** en sirkel med sentrum $(1,0)$ og radius 1.

## Faded example

**H2025 oppgave 13c (delregning): substitusjon i et polarintegral** [Høst2025_IMAA3012_LF.pdf, s. 13]
Regn ut $\Phi_1=-2\pi\int_0^{\sqrt3}\big(4+e^{r^2/3}\big)r\,dr$.

1. Del opp med linearitet: $\int_0^{\sqrt3}4r\,dr+\int_0^{\sqrt3}e^{r^2/3}r\,dr$.
2. **(try)** Regn ut det første leddet. _Svar: $[2r^2]_0^{\sqrt3}=6$._
3. **(try)** Velg substitusjon for det andre leddet og finn $du$. _Svar: $u=r^2$, $du=2r\,dr$, så $r\,dr=\tfrac12du$._
4. **(try)** Skift grensene. _Svar: $r=0\to u=0$ og $r=\sqrt3\to u=3$._
5. **(try)** Regn ut $\tfrac12\int_0^3e^{u/3}\,du$. _Svar: $\tfrac12\cdot3(e-1)=\tfrac32(e-1)$._
6. Sett sammen: $\Phi_1=-2\pi\big(6+\tfrac32e-\tfrac32\big)=-\pi(9+3e)\approx-53.89$.

## Exam traps

- **Negativ $r$ i polarkurver**: for $r=\cos\theta$ er $r<0$ når $\theta\in(\tfrac\pi2,\tfrac{3\pi}2)$, og punktet havner på samme sirkel en gang til. En student som integrerer over $[0,2\pi]$ teller arealet to ganger ($\tfrac\pi2$ i stedet for $\tfrac\pi4$). [Forelesning28.pdf, Løsning 39]
- **$\theta=\tan^{-1}(y/x)$ gir feil kvadrant**: formelarket advarer eksplisitt om at formelen er problematisk. Sjekk fortegnene til $x$ og $y$. [Formelark_Matte3.pdf, s. 4]
- **Glemme å skifte grenser ved substitusjon**: i H2025 13c blir $r\in[0,\sqrt3]$ til $u\in[0,3]$. [Høst2025_IMAA3012_LF.pdf, s. 13]
- **Integrere $\sin^2$ uten halvvinkelformel**: bruk $\sin^2x=\tfrac{1-\cos2x}{2}$ fra formelarket, slik notatene gjør i Eks. 1.10. [IMAX3012.pdf, s. 35; Formelark_Matte3.pdf, s. 2]
- **Polarkoordinater er ikke entydige**: $[-r,\theta]=[r,\theta+\pi]$. [IMAX3012.pdf, s. 16]

## Past exam tasks

- **V2026-mai task 3**: identifiser kurven $r=2\cos\theta$. Svar: sirkel. [26Kont_IMAx3012_LF.pdf, s. 2–3]
- **H2025 task 13c**: substitusjonen $u=r^2$ i fluksintegral over disk. [Høst2025_IMAA3012_LF.pdf, s. 13]
- **V2026-feb task 13b**: $\int v\sqrt{1+v^2}\,dv=\tfrac13(1+v^2)^{3/2}$ (implisitt substitusjon). [26KontFebruar_IMAx3012_LF.pdf, s. 16]
- **Prøve 2025 task 3a**: integral med `sympy.integrate`, $\int_0^1\int_y^{y^2+1}xy^2\,dx\,dy=\tfrac{71}{210}$. [25Prove_IMAx3012_LF.pdf, s. 2–3]
  > SOURCE ERROR: LF skriver svaret som $\tfrac{72}{210}=0.33809\ldots$, men $0.33809\ldots=\tfrac{71}{210}$ (siden $\tfrac{72}{210}=0.342857$). Desimaltallet stemmer med $\tfrac{71}{210}$. [25Prove_IMAx3012_LF.pdf, s. 3]
- Delvis integrasjon er ikke spurt isolert, men inngår i regneoppgaver.

## Test yourself

**Q:** Regn ut $\int 2x\cos(x^2)\,dx$.
**A:** Med $u=x^2$ og $du=2x\,dx$: $\int\cos u\,du=\sin(x^2)+C$. [IMAX3012.pdf, s. 15, Eks. 0.7]

**Q:** Hvilket punkt er $[-2,\tfrac\pi2]$ i polarkoordinater?
**A:** Samme som $[2,\tfrac{3\pi}2]$, altså $(0,-2)$. [IMAX3012.pdf, s. 16]

**Q:** Kurven $r=\cos\theta$: hva er riktig areal, og over hvilket $\theta$-intervall?
**A:** $\tfrac12\int_{-\pi/2}^{\pi/2}\cos^2\theta\,d\theta=\tfrac\pi4$. Over $[0,2\pi]$ telles sirkelen to ganger. [Forelesning28.pdf, Løsning 39]

**Q:** Hvordan regner du ut et bestemt integral av $x^2$ fra 0 til 1 i sympy?
**A:** `sp.integrate(x*x, (x,0,1))`. [formelarkpython.py]

## Sources

- [IMAX3012.pdf, s. 14–17, 35, 153]
- [Formelark_Matte3.pdf, s. 2, 4]
- [formelarkpython.py]
- [Forelesning1.pdf, lysbilde 17–18, 20]
- [Forelesning28.pdf, Løsning 39]
- [26Kont_IMAx3012_LF.pdf, s. 2–3]
- [Høst2025_IMAA3012_LF.pdf, s. 13]
- [26KontFebruar_IMAx3012_LF.pdf, s. 16]
- [25Prove_IMAx3012_LF.pdf, s. 2–3]
