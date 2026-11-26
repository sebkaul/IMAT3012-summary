---
slug: 18-divergens-curl-laplace
title: Divergens, rotasjon (curl), Laplace-operatoren og identiteter
topic: vektorfelt
exam_weight: high
exam_weight_note: "Flervalg på alle 3 ordinære/kont-sett, ofte 2–3 oppgaver per sett: H2025 3, 4, 6; V2026-feb 4; V2026-mai 5, 9; div/curl også som delsteg i Gauss/Stokes-langsvar (V2026-feb 12b, Prøve 2025 11); F27 oppg. 6, 18 og F28 oppg. 24, 33"
builds_on: [01-vektorer-og-plan, 17-vektorfelt-og-gradient]
used_in: [20-konservative-felt-potensial, 22-greens-teorem, 24-divergenssetningen, 25-stokes-teorem, 26-pde-typer-og-klassifisering, 35-formelark]
sources: ["IMAX3012.pdf", "Forelesning11.pdf", "Formelark_Matte3.pdf", "Forelesning27.pdf", "Forelesning28.pdf", "Høst2025_IMAA3012_LF.pdf", "26KontFebruar_IMAx3012_LF.pdf", "26Kont_IMAx3012_LF.pdf", "25Prove_IMAx3012_LF.pdf"]
---

## Pretest
**Q:** Er divergensen til et vektorfelt et tall (skalarfelt) eller en vektor?
**A:** Et skalarfelt. Curl derimot er et vektorfelt. [Forelesning11.pdf, lysbilde 16, 20, 28]

**Q:** Hva er $\nabla\cdot(\nabla\times\mathbf{F})$?
**A:** Alltid $0$. [IMAX3012.pdf, s. 82; Formelark_Matte3.pdf, s. 7]

**Q:** Hva er $\nabla\cdot(x^2\,\mathbf{i}+y^2\,\mathbf{j}+z^2\,\mathbf{k})$?
**A:** $2x+2y+2z$. [Høst2025_IMAA3012_LF.pdf, s. 2]

## Mental model
Tenk på $\mathbf{F}$ som hastighetsfeltet til en væske. **Divergensen** $\nabla\cdot\mathbf{F}$ måler hvor raskt et lite volum ekspanderer, per volumenhet. Positiv betyr kilde (væsken strømmer ut), negativ betyr sluk (den komprimeres). [IMAX3012.pdf, s. 79; Forelesning11.pdf, lysbilde 18–19] **Curl** $\nabla\times\mathbf{F}$ måler om et lite skovlhjul plassert i strømmen snurrer om *sin egen akse*, og retningen til curl er rotasjonsaksen. [IMAX3012.pdf, s. 81; Forelesning11.pdf, lysbilde 22] At væsken går i sirkel rundt et punkt, betyr ikke at curl er ulik null. Det som teller, er lokal snurring. [Forelesning11.pdf, lysbilde 23–24] **Laplace** $\Delta f=\nabla\cdot\nabla f$ er divergensen av gradienten og blir byggesteinen i varme-, bølge- og Poissonligningen. [IMAX3012.pdf, s. 82, 84] De to viktigste identitetene sier at gradientfelt ikke har rotasjon og at curl-felt ikke har spredning: $\nabla\times\nabla f=\mathbf{0}$ og $\nabla\cdot(\nabla\times\mathbf{F})=0$. [IMAX3012.pdf, s. 82]

## Concepts and definitions
- **Divergens**: $\operatorname{div}\mathbf{F}=\nabla\cdot\mathbf{F}=\sum_i\partial F_i/\partial x_i$. I 2D er den $P_x+Q_y$, i 3D $P_x+Q_y+R_z$. [IMAX3012.pdf, s. 79, Def. 2.5; Forelesning11.pdf, lysbilde 16]
- **Fysisk tolkning av divergens**: $\dfrac1{V(0)}\dfrac{dV}{dt}\Big|_{t=0}\approx\operatorname{div}\mathbf{F}(\mathbf{x}_0)$ for et lite område $W\to\mathbf{x}_0$ som flyter med strømmen. [IMAX3012.pdf, s. 79; Forelesning11.pdf, lysbilde 19]
- **Curl (rotasjon)**: $\nabla\times\mathbf{F}=(R_y-Q_z)\mathbf{i}+(P_z-R_x)\mathbf{j}+(Q_x-P_y)\mathbf{k}$, som regnes enklest som en determinant. Curl er bare definert i 3D. [IMAX3012.pdf, s. 81, Def. 2.6; Forelesning11.pdf, lysbilde 20–21]
- **Irrotasjonelt**: $\nabla\times\mathbf{F}=\mathbf{0}$, altså snurrer ikke skovlhjulet rundt sin egen akse. [IMAX3012.pdf, s. 81]
- **2D-curl**: for $\mathbf{F}=P\mathbf{i}+Q\mathbf{j}$, tolket som 3D-felt med $R=0$, er $(\nabla\times\mathbf{F})\cdot\mathbf{k}=Q_x-P_y$. Det er integranden i Greens teorem. [IMAX3012.pdf, s. 98]
- **Laplace-operatoren**: $\Delta f=\nabla^2f=\operatorname{div}(\nabla f)=f_{xx}+f_{yy}\,(+f_{zz})$. Den tar inn et skalarfelt og gir ut et skalarfelt. [IMAX3012.pdf, s. 82, Def. 2.7]
- **Laplace i polarkoordinater**: $\Delta f=f_{rr}+\tfrac1rf_r+\tfrac1{r^2}f_{\theta\theta}$. Operatorene ser annerledes ut i andre koordinatsystemer. [IMAX3012.pdf, s. 84; Forelesning11.pdf, lysbilde 27]
- **Harmonisk funksjon**: $\Delta f=0$, for eksempel $e^x\cos y$. [Forelesning11.pdf, lysbilde 29]
- **Typesjekk**: grad gir skalar→vektor, div vektor→skalar, curl vektor→vektor (kun 3D), og $\Delta$ skalar→skalar. $\nabla\times(\nabla\cdot\mathbf{F})$ og $\nabla\cdot(\nabla\cdot\mathbf{F})$ gir ikke mening. [Forelesning11.pdf, lysbilde 28; Høst2025_IMAA3012_LF.pdf, s. 4]
- **Sentralsymmetriske felt**: $\mathbf{F}=\tfrac C{r^n}\hat{\mathbf{r}}$ i $\mathbb{R}^d$ har $\nabla\cdot\mathbf{F}=(d-n-1)\tfrac C{r^{n+1}}$. Divergensen er null nøyaktig når $n=d-1$, som er $1/r^2$ i 3D (Coulomb og Newton). [IMAX3012.pdf, s. 80, Eks. 2.7]

## Visuals
- **Kilde og sluk** · to vektorfelt-plott [IMAX3012.pdf, s. 80, Figur 2.2; Forelesning11.pdf, lysbilde 18]
  - Venstre: $\mathbf{F}=x\,\mathbf{i}+y\,\mathbf{j}$, med piler ut fra origo og $\nabla\cdot\mathbf{F}=2>0$ (kilde). Høyre: $-x\,\mathbf{i}-y\,\mathbf{j}$, med piler inn og $-2<0$ (sluk). Tegn strømlinjer som rette stråler.
- **Skovlhjulet: matematisk vs. hverdagslig rotasjon** · to paneler [Forelesning11.pdf, lysbilde 23; IMAX3012.pdf, s. 83, Figur 2.3–2.4]
  - Venstre: $-y\,\mathbf{i}+x\,\mathbf{j}$ med et hjul som snurrer om egen akse; curl er ikke null. Høyre: $(y\,\mathbf{i}-x\,\mathbf{j})/(x^2+y^2)$ med et hjul som følger sirkelen rundt origo uten å snurre, $\nabla\times\mathbf{F}=\mathbf{0}$. Origo er markert som ikke med i definisjonsmengden.
- **Inn og ut av operatorene** · tabell-som-bilde [Forelesning11.pdf, lysbilde 28]
  - Fire rader: gradient, divergens, curl og Laplace. Kolonnene er skrivemåte, inn (skalar/vektor) og ut (skalar/vektor), og ugyldige kombinasjoner er markert med rødt kryss.
- **Identiteter** · tabell-som-bilde [Formelark_Matte3.pdf, s. 7]
  - $\nabla\cdot(\nabla\times\mathbf{v})=0$, $\nabla\times\nabla f=\mathbf{0}$, $\nabla\cdot\nabla f=\Delta f$, produktreglene og regelen for $\nabla\cdot(\mathbf{v}\times\mathbf{w})$.
- **Interactive plot**: skovlhjul i to felt. Bryter: $\mathbf{F}_1=-y\,\mathbf{i}+x\,\mathbf{j}$ eller $\mathbf{F}_2=\dfrac{y\,\mathbf{i}-x\,\mathbf{j}}{x^2+y^2}$. Slidere: hjulets posisjon $(x_0,y_0)$, utenfor origo for $\mathbf{F}_2$. Vis feltet, hjulet som flyter med strømmen og snurrer med hastighet $\propto(Q_x-P_y)(x_0,y_0)$, og verdien av $k$-komponenten av curl. [Forelesning11.pdf, lysbilde 23–24]
  > SOURCE ERROR: lysbildet oppgir $\nabla\times\mathbf{F}=-\mathbf{k}$ for $\mathbf{F}=-y\,\mathbf{i}+x\,\mathbf{j}$, men $Q_x-P_y=1-(-1)=2$, altså $\nabla\times\mathbf{F}=2\mathbf{k}$. [Forelesning11.pdf, lysbilde 23]

## Equations
> GAP: kursmaterialet oppgir ingen enheter for div, curl og Laplace generelt. Enhetskolonnen står derfor som «—».

### Divergens
$$\nabla\cdot\mathbf{F}=\frac{\partial P}{\partial x}+\frac{\partial Q}{\partial y}+\frac{\partial R}{\partial z}$$
| Symbol | Meaning | Unit |
|---|---|---|
| $P,Q,R$ | komponentene til $\mathbf{F}$ | — |
Resultatet er et skalarfelt. [IMAX3012.pdf, s. 79]

### Curl (rotasjon)
$$\nabla\times\mathbf{F}=\begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\\partial_x&\partial_y&\partial_z\\P&Q&R\end{vmatrix}=(R_y-Q_z)\mathbf{i}+(P_z-R_x)\mathbf{j}+(Q_x-P_y)\mathbf{k}$$
| Symbol | Meaning | Unit |
|---|---|---|
| $P,Q,R$ | komponentene til $\mathbf{F}$ | — |
Bare i $\mathbb{R}^3$. Resultatet er et vektorfelt. [IMAX3012.pdf, s. 81]

### Laplace
$$\Delta f=\nabla\cdot\nabla f=\frac{\partial^2f}{\partial x^2}+\frac{\partial^2f}{\partial y^2}+\frac{\partial^2f}{\partial z^2}$$
| Symbol | Meaning | Unit |
|---|---|---|
| $f$ | skalarfelt | — |
[IMAX3012.pdf, s. 82]

### Identiteter (formelarket A.6)
$$\nabla\cdot(\nabla\times\mathbf{v})=0,\qquad\nabla\times(\nabla f)=\mathbf{0},\qquad\nabla\times(\nabla\times\mathbf{v})=\nabla(\nabla\cdot\mathbf{v})-\nabla^2\mathbf{v}$$
$$\nabla\cdot(f\mathbf{v})=f\,\nabla\cdot\mathbf{v}+\mathbf{v}\cdot\nabla f,\qquad\nabla\cdot(\mathbf{v}\times\mathbf{w})=\mathbf{w}\cdot(\nabla\times\mathbf{v})-\mathbf{v}\cdot(\nabla\times\mathbf{w})$$
| Symbol | Meaning | Unit |
|---|---|---|
| $\nabla^2\mathbf{v}$ | komponentvis Laplace | — |
Den første identiteten for $\nabla\times\nabla f$ krever kontinuerlige andrederiverte. Regler med kryssprodukt gjelder bare i $\mathbb{R}^3$. [Formelark_Matte3.pdf, s. 7; IMAX3012.pdf, s. 82, 158]

## Worked example
**V2026-mai oppgave 9: $\nabla\cdot((xyz)\mathbf{v})+\nabla\cdot(\nabla\times\mathbf{F})$ med $\mathbf{v}=\mathbf{i}+42\mathbf{j}-3\mathbf{k}$ og $\mathbf{F}=\nabla(xyz)$** [26Kont_IMAx3012_LF.pdf, s. 6]
1. **Andre ledd**: $\nabla\cdot(\nabla\times\mathbf{F})=0$ for alle felt, så leddet forsvinner.
2. **Første ledd, produktregelen**: $\nabla\cdot(f\mathbf{v})=f\,\nabla\cdot\mathbf{v}+\mathbf{v}\cdot\nabla f$ med $f=xyz$.
3. $\mathbf{v}$ er konstant, så $\nabla\cdot\mathbf{v}=0$.
4. $\nabla(xyz)=(yz,xz,xy)$, så $\mathbf{v}\cdot\nabla f=yz+42xz-3xy$.
5. **Svar**: $yz+42xz-3xy$, alternativ (d).

## Faded example
**Eks. 2.6 / 2.15: div og curl av $\mathbf{F}=x^2y\,\mathbf{i}+xyz\,\mathbf{j}-x^2y^2\,\mathbf{k}$** [IMAX3012.pdf, s. 79, 93; Forelesning11.pdf, lysbilde 17]
1. **(try)** Regn ut $\nabla\cdot\mathbf{F}$. *Svar: $\partial_x(x^2y)+\partial_y(xyz)+\partial_z(-x^2y^2)=2xy+xz+0$.*
2. **(try)** $\mathbf{i}$-komponenten av curl, $R_y-Q_z$. *Svar: $-2x^2y-xy$.*
3. **(try)** $\mathbf{j}$-komponenten, $P_z-R_x$. *Svar: $0-(-2xy^2)=2xy^2$.*
4. **(try)** $\mathbf{k}$-komponenten, $Q_x-P_y$. *Svar: $yz-x^2$.*
5. Altså $\nabla\times\mathbf{F}=-(2x^2y+xy)\mathbf{i}+2xy^2\mathbf{j}+(yz-x^2)\mathbf{k}\neq\mathbf{0}$, så feltet er ikke konservativt (side 20).

## Exam traps
- **Divergens som vektor**: svaralternativer der divergensen er en vektor er «helt på jordet». [26Kont_IMAx3012_LF.pdf, s. 4; Forelesning27.pdf, Løsning 6]
- **Meningsløse kombinasjoner**: $\nabla\cdot(\nabla\cdot\mathbf{F})$ gir ikke mening, fordi man ikke kan ta divergens av en divergens. [Høst2025_IMAA3012_LF.pdf, s. 4]
- **«Divergensfritt ⇒ konstant rotasjon» er usant**: $\nabla\cdot(\nabla\times\mathbf{F})=0$ gjelder alltid, men $\nabla\times\mathbf{F}$ trenger ikke være konstant. Moteksempel: $x^3\mathbf{i}+2xy\mathbf{j}$. [Høst2025_IMAA3012_LF.pdf, s. 3]
- **«Konservativt ⇒ divergensfritt» er usant**: $\nabla\cdot\nabla\varphi=\Delta\varphi$, og for $\varphi=x^2+y^2+z^2$ er den $6\ne0$. [Høst2025_IMAA3012_LF.pdf, s. 4]
- **«Curl-fritt ⇒ divergensfritt» er usant**: $(2x,0,0)=\nabla(x^2)$ har curl $\mathbf{0}$, men divergens 2. [Forelesning28.pdf, Løsning 33]
- **Bruk identitetene i stedet for å regne**: $\nabla\cdot(\mathbf{v}\times\nabla(xyz))=0$ følger direkte av $\nabla\times\mathbf{v}=\mathbf{0}$ og $\nabla\times\nabla=\mathbf{0}$. [26KontFebruar_IMAx3012_LF.pdf, s. 3]
- **Fortegn i $\mathbf{j}$-komponenten**: den er $P_z-R_x$, ikke $R_x-P_z$, og determinanten gir minus foran $\mathbf{j}$. [IMAX3012.pdf, s. 81]

## Past exam tasks
- **H2025 task 3**: $\nabla\cdot(x^2,y^2,z^2)=2x+2y+2z$. [Høst2025_IMAA3012_LF.pdf, s. 2]
- **H2025 task 4**: $\mathbf{F}=(yz,xz,xy)$ er konservativt, så curl er null. [Høst2025_IMAA3012_LF.pdf, s. 2–3]
- **H2025 task 6**: hvilket utsagn er sant? Svar: $\nabla\cdot(\nabla\times\mathbf{F})=0$. [Høst2025_IMAA3012_LF.pdf, s. 3–4]
- **V2026-feb task 4**: $\nabla\cdot(\mathbf{v}\times\nabla(xyz))=0$. [26KontFebruar_IMAx3012_LF.pdf, s. 3]
- **V2026-mai task 5**: $\nabla\cdot(2x+2y,\ 2y+2z,\ 2x+2y)=4$. [26Kont_IMAx3012_LF.pdf, s. 3–4]
- **V2026-mai task 9**: identitetsoppgaven over, med svar $yz+42xz-3xy$. [26Kont_IMAx3012_LF.pdf, s. 6]
- **V2026-feb task 12b / Prøve 2025 task 11**: curl og div som delsteg i Gauss/Stokes-langsvar (side 24–25). [26KontFebruar_IMAx3012_LF.pdf, s. 15; 25Prove_IMAx3012_LF.pdf, s. 22]

## Test yourself
**Q:** Hva er divergensen til $\mathbf{F}=xy\,\mathbf{i}+yz\,\mathbf{j}+zx\,\mathbf{k}$?
**A:** $y+z+x$. [Forelesning27.pdf, Løsning 6]

**Q:** Hva er $\nabla\times\mathbf{F}$ for $\mathbf{F}=yz\,\mathbf{i}+x^2\,\mathbf{j}+xy\,\mathbf{k}$?
**A:** $(x-0)\mathbf{i}+(y-y)\mathbf{j}+(2x-z)\mathbf{k}=x\,\mathbf{i}+(2x-z)\mathbf{k}$. [Forelesning27.pdf, Løsning 18]

**Q:** $\mathbf{F}=\dfrac{y\,\mathbf{i}-x\,\mathbf{j}}{x^2+y^2}$ har sirkulære strømlinjer, men $\nabla\times\mathbf{F}=\mathbf{0}$. Hvorfor er det ingen selvmotsigelse?
**A:** Rotasjonen er rundt origo, som ikke er med i definisjonsmengden. Rundt alle punkter som er med, er den lokale rotasjonen null. [Forelesning11.pdf, lysbilde 24; IMAX3012.pdf, s. 82]

**Q:** For hvilken eksponent $n$ er $\mathbf{F}=\tfrac C{r^n}\hat{\mathbf{r}}$ divergensfritt i $\mathbb{R}^3$?
**A:** $n=d-1=2$, altså formen til Coulombs lov og Newtons gravitasjonslov. [IMAX3012.pdf, s. 80]

**Q:** Er $\nabla\times(\nabla\times\mathbf{F})=\mathbf{0}$ når $\nabla\cdot\mathbf{F}=0$?
**A:** Nei. Da er $\nabla\times(\nabla\times\mathbf{F})=-\Delta\mathbf{F}$, som ikke trenger være null. Moteksempel: $x^2\mathbf{i}+2xy\mathbf{j}$. [Høst2025_IMAA3012_LF.pdf, s. 4]

## Sources
- [IMAX3012.pdf, s. 78–84, 93, 98, 158]
- [Formelark_Matte3.pdf, s. 7]
- [Forelesning11.pdf, lysbilde 15–30]
- [Forelesning27.pdf, Løsning 6, 18]
- [Forelesning28.pdf, Løsning 33]
- [Høst2025_IMAA3012_LF.pdf, s. 2–4]
- [26KontFebruar_IMAx3012_LF.pdf, s. 3, 15]
- [26Kont_IMAx3012_LF.pdf, s. 3–4, 6]
- [25Prove_IMAx3012_LF.pdf, s. 22]
