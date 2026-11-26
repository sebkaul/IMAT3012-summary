---
slug: 29-differanseformler-dirichlet
title: Endelige differanser – differanseformler, Dirichlet-RVP og iterative løsere
topic: numeriske-metoder
exam_weight: low
exam_weight_note: "Ingen av de fire settene ber om å sette opp et Dirichlet-RVP med differanser. Differanseformlene er likevel grunnlaget for varmelikningskoden og stabilitetskravet i H2025 12 (side 31), og tridiagonal-strukturen går igjen i EVM (V2026-mai 13, side 33). Jacobi og Gauss–Seidel er bare i forelesningen, ikke på eksamen."
builds_on: [26-pde-typer-og-klassifisering, 27-initial-og-randbetingelser]
used_in: [30-neumann-fiktivt-punkt, 31-varmeligning-semidiskretisering, 32-evm-prinsipp]
sources: ["IMAX3012.pdf", "Forelesning21.pdf", "Forelesning27.pdf"]
---

## Pretest
**Q:** Hva er sentraldifferansen for $f'(x)$, og hvor stor er feilen?
**A:** $\frac{f(x+h)-f(x-h)}{2h}$, med feil $\sim h^2$. Fremover- og bakoverdifferanse har feil $\sim h$. [Forelesning21.pdf, lysbilde 4, 6]

**Q:** Hvilken formel brukes for $f''(x)$?
**A:** $\frac{f(x+h)-2f(x)+f(x-h)}{h^2}$, med feil $\sim h^2$. [IMAX3012.pdf, s. 131; Forelesning21.pdf, lysbilde 6]

**Q:** Hvordan ser første og siste rad i $A$ ut med Dirichlet-betingelser?
**A:** De er trivielle: $[1,0,\dots]$ og $[\dots,0,1]$, med $b_0=u_a$ og $b_N=u_b$. [Forelesning21.pdf, lysbilde 9]

## Mental model
De fleste PDE-er og randverdiproblemer har ingen løsning du kan skrive ned som formel. Derfor gir du opp funksjonen $u$ og nøyer deg med tall $U_i\approx u(x_i)$ i endelig mange punkter. Til gjengjeld får du et lineært likningssystem. [Forelesning21.pdf, lysbilde 3] Oppskriften har fire steg: diskretiser domenet, erstatt deriverte med differanser i hvert gitterpunkt, bytt $u(x_i)$ med $U_i$, og løs systemet. [IMAX3012.pdf, s. 132; Forelesning21.pdf, lysbilde 3] Approksimasjonen skjer bare i steg (b), der du kaster feilleddet. Resten av regningen er eksakt. [Forelesning21.pdf, lysbilde 8] Fordi bare naboene $i-1$, $i$ og $i+1$ er med, blir matrisen tridiagonal. Randbetingelsene havner i første og siste rad. [Forelesning21.pdf, lysbilde 9] Sentraldifferanser gir feil $\sim h^2$, så en dobling av $N$ gir omtrent en firedel så stor feil. [Forelesning21.pdf, lysbilde 12]

## Concepts and definitions
- **Endelig differansemetode**: (a) diskretiser, (b) erstatt deriverte med differanser i hvert gitterpunkt, (c) erstatt den eksakte løsningen med approksimasjoner, (d) løs systemet. [Forelesning21.pdf, lysbilde 3]
- **Fremover-, bakover- og sentraldifferanse**: de to første kommer rett fra definisjonen av den deriverte. Den tredje er gjennomsnittet av dem og den sekanten som er nærmest parallell med tangenten. [IMAX3012.pdf, s. 131; Forelesning21.pdf, lysbilde 4–5]
- **Nøyaktighet (uten bevis)**: fremover og bakover $\sim h$, sentral $\sim h^2$, formelen for $f''$ $\sim h^2$. Feilestimater er utenfor pensum. [Forelesning21.pdf, lysbilde 6; IMAX3012.pdf, s. 131–132, fotnote 6]
- **To-punkts randverdiproblem (RVP)**: $u''+p(x)u'+q(x)u=r(x)$ på $[a,b]$ med $u(a)=u_a$ og $u(b)=u_b$. Du kjenner $u$ i begge ender og kan ikke «marsjere» fra venstre, så alle ukjente må finnes samtidig. [IMAX3012.pdf, s. 131; Forelesning21.pdf, lysbilde 7]
- **Gitter**: $h=(b-a)/N$ og $x_i=a+ih$ for $i=0,\dots,N$. [IMAX3012.pdf, s. 132]
- **Tridiagonal matrise**: $A=\operatorname{tridiag}\{v,d,w\}$ med $v_i=1-\tfrac h2p(x_i)$, $d_i=-2+h^2q(x_i)$ og $w_i=1+\tfrac h2p(x_i)$. Høyresiden er $b=[u_a,h^2r(x_1),\dots,h^2r(x_{N-1}),u_b]^T$. [IMAX3012.pdf, s. 132–134; Forelesning21.pdf, lysbilde 9]
- **Iterative løsere**: en direkte løsning skalerer dårlig. Et $100\times100$-gitter i 2D gir $10^4$ rader og $10^8$ matriseelementer, nesten alle null. Iterasjon løser likningen for $U_i$ gang på gang, uten å bygge $A$. [Forelesning21.pdf, lysbilde 14–15]
- **Jacobi**: begge naboene hentes fra forrige iterasjon. Metoden er enkel og kan vektoriseres, men er tregest. [Forelesning21.pdf, lysbilde 16]
- **Gauss–Seidel**: bruker oppdaterte verdier straks de finnes, altså venstre nabo fra $U^{(m+1)}$. Den konvergerer som regel omtrent dobbelt så raskt. [Forelesning21.pdf, lysbilde 17, 19]
- **Start og stopp**: en hvilken som helst startgjetning kan brukes, gjerne $0$ eller lineær interpolasjon. Stopp når $\max_i|U_i^{(m+1)}-U_i^{(m)}|<\text{toleranse}$. Konvergens avhenger av $A$. [Forelesning21.pdf, lysbilde 18]

## Visuals
- **Tre sekanter mot tangenten** · 2D-plott [Forelesning21.pdf, lysbilde 5]
  - En kurve gjennom $x-h$, $x$ og $x+h$, med tangent, fremover-, bakover- og sentralsekant. Sentralsekanten er nesten parallell med tangenten.
- **Gitter og stensil** · 1D-skisse [Forelesning21.pdf, lysbilde 7–8]
  - Punktene $x_0,\dots,x_N$ der $x_0$ og $x_N$ er kjente randpunkter. Tre-punkts-stensilen $(i-1,i,i+1)$ er markert.
- **Matrisestruktur** · matrisediagram [Forelesning21.pdf, lysbilde 9, 11]
  - $(N+1)\times(N+1)$ tridiagonal med trivielle første og siste rader. Tallverdiene for N = 4 i Eks. 3.7 er vist.
- **Jacobi kontra Gauss–Seidel** · stensil i farger [Forelesning21.pdf, lysbilde 17]
  - $U_{i-1}$, $U_i$, $U_{i+1}$: hvit betyr $U^{(m)}$, rød betyr $U^{(m+1)}$.
- **Interactive plot**: Eks. 3.7, $u''+2u'-3u=9x$, $u(0)=1$, $u(1)=e^{-3}+2e-5$. Slider $N\in\{4,8,16,32\}$. Vis $U_i$ mot den eksakte løsningen $u=e^{-3x}+2e^x-3x-2$ og maksimal feil.
  - Referanse for $N=4$: feil 0.0028, 0.0050 og 0.0044.
  - Referanse for $N=8$: feil 0.00073, 0.0013 og 0.0011.
  - [Forelesning21.pdf, lysbilde 10–12]

## Equations
> GAP: dette avsnittet er rent matematisk og har ingen fysiske enheter. Enhetskolonnen står derfor som «—».

### Differanseformler
$$f'(x)\approx\frac{f(x+h)-f(x)}{h},\quad\frac{f(x)-f(x-h)}{h},\quad\frac{f(x+h)-f(x-h)}{2h};\qquad f''(x)\approx\frac{f(x+h)-2f(x)+f(x-h)}{h^2}$$
| Symbol | Meaning | Unit |
|---|---|---|
| $h$ | steglengde | — |
Feilene er henholdsvis $\sim h$, $\sim h$, $\sim h^2$ og $\sim h^2$. [IMAX3012.pdf, s. 131; Forelesning21.pdf, lysbilde 4, 6]

### Diskretisering av RVP
$$\frac{U_{i+1}-2U_i+U_{i-1}}{h^2}+p(x_i)\frac{U_{i+1}-U_{i-1}}{2h}+q(x_i)U_i=r(x_i),\quad i=1,\dots,N-1$$
[IMAX3012.pdf, s. 132; Forelesning21.pdf, lysbilde 8]

### Koeffisientene i $A=\operatorname{tridiag}\{v,d,w\}$ (etter multiplikasjon med $h^2$)
$$v_i=1-\tfrac h2p(x_i),\qquad d_i=-2+h^2q(x_i),\qquad w_i=1+\tfrac h2p(x_i),\qquad b_i=h^2r(x_i)$$
[IMAX3012.pdf, s. 132–134; Forelesning21.pdf, lysbilde 9]

### Jacobi og Gauss–Seidel
$$U_i^{(m+1)}=\frac{1}{d_i}\Big(h^2r(x_i)-v_iU_{i-1}^{(\ast)}-w_iU_{i+1}^{(m)}\Big)$$
$(\ast)=(m)$ gir Jacobi, og $(\ast)=(m+1)$ gir Gauss–Seidel. [Forelesning21.pdf, lysbilde 15–17]

## Worked example
**Eks. 3.7: $u''+2u'-3u=9x$, $u(0)=1$, $u(1)=e^{-3}+2e-5=0.486351$, $N=4$** [IMAX3012.pdf, s. 132–133; Forelesning21.pdf, lysbilde 10–12]
1. Les av koeffisientene: $p\equiv2$, $q\equiv-3$ og $r=9x$. Det gir $v=1-h$, $d=-2-3h^2$, $w=1+h$ og $b_i=9x_ih^2$.
2. Med $h=0.25$ er $v=0.75$, $d=-2.1875$ og $w=1.25$. Høyresidene er $b_1=0.140625$, $b_2=0.28125$ og $b_3=0.421875$.
3. Flytt de kjente randverdiene over til høyre side og få et $3\times3$-system: $\begin{bmatrix}-2.1875&1.25&0\\0.75&-2.1875&1.25\\0&0.75&-2.1875\end{bmatrix}\begin{bmatrix}U_1\\U_2\\U_3\end{bmatrix}=\begin{bmatrix}0.140625-0.75\cdot1\\0.28125\\0.421875-1.25\cdot0.486351\end{bmatrix}=\begin{bmatrix}-0.609375\\0.28125\\-0.186064\end{bmatrix}$.
4. Løsningen er $U_1=0.293176$, $U_2=0.025557$ og $U_3=0.093820$. Den eksakte løsningen gir $0.290417$, $0.020573$ og $0.089400$.
5. Med $N=8$ blir feilen omtrent fire ganger mindre, som forventet når feilen er $\sim h^2$.

> SOURCE ERROR: notatene oppgir siste element i $3\times3$-høyresiden som $-0.188313$. Riktig er $0.421875-1.25\cdot0.486351=-0.186064$. Jeg løste systemet på nytt: med $-0.186064$ får du nøyaktig de $U$-verdiene notatene oppgir, mens $-0.188313$ ville gitt $(0.29373,\,0.02652,\,0.09518)$. Selve løsningen i notatene er altså riktig. [IMAX3012.pdf, s. 133]

## Faded example
**Eks. 3.8 (bare i forelesningen): $u''=0$ på $[0,2]$, $u(0)=20$, $u(2)=50$, $N=10$, $U^{(0)}=0$, toleranse $10^{-8}$** [Forelesning21.pdf, lysbilde 19]
1. **(try)** Hva blir $v_i$, $d_i$, $w_i$ og $r(x_i)$? *Svar: $v=w=1$, $d=-2$ og $r=0$.*
2. **(try)** Hva blir oppdateringsformelen? *Svar: $U_i=\tfrac12(U_{i-1}+U_{i+1})$.*
3. **(try)** Hva er den eksakte løsningen? *Svar: den rette linja $u=20+15x$.*
4. **(try)** Hvilken metode konvergerer raskest, og med hvor mye? *Svar: Jacobi trenger 398 iterasjoner og Gauss–Seidel 201, omtrent dobbelt så raskt. Arbeidet per iterasjon er omtrent likt.*

## Exam traps
- **Fortegn på $v$ og $w$**: $p$-leddet gir $-\tfrac h2p$ under diagonalen og $+\tfrac h2p$ over. Det følger av $U_{i+1}-U_{i-1}$. [Forelesning21.pdf, lysbilde 9]
- **Glemt å multiplisere med $h^2$**: da blir $d=-2+h^2q$ feil, og høyresiden må være $h^2r(x_i)$, ikke $r(x_i)$. [IMAX3012.pdf, s. 132]
- **Randverdiene ikke flyttet over**: i det reduserte systemet må $v_1u_a$ og $w_{N-1}u_b$ trekkes fra høyresiden. [IMAX3012.pdf, s. 133]
- **Liten diagonal**: når $h^2q=-2$ blir $d_i=0$. Da bryter iterasjonen sammen, og $A$ kan bli singulær, som i eksempelet $u''+100u=0$. [Forelesning21.pdf, lysbilde 28–29]
- **Jacobi og Gauss–Seidel byttet om**: Gauss–Seidel bruker den ferske venstre naboen. [Forelesning21.pdf, lysbilde 17]

> GAP: notatene henviser til et Jupyter-notat for implementeringen («Se JuPyter notat»). Det finnes ikke blant prosjektfilene. [IMAX3012.pdf, s. 134]

## Past exam tasks
- **Ingen direkte**: ingen av H2025, V2026-feb, V2026-mai eller Prøve 2025 ber om et differanse-RVP. Formelen $\frac{U_{i+1}-2U_i+U_{i-1}}{h^2}$ brukes i varmelikningskoden i H2025 12 (side 31).

## Test yourself
**Q:** Hva er $v$, $d$, $w$ og $b_i$ for $u''-4u=x^2$, $u(0)=0$, $u(1)=1$, $N=4$?
**A:** $p=0$, $q=-4$ og $r=x^2$, så $v=w=1$, $d=-2-4h^2=-2.25$ og $b_i=h^2x_i^2=0.0625\,x_i^2$. [Oppgaven: Forelesning21.pdf, lysbilde 27. Formlene: lysbilde 9. Ingen fasit, utledet fra formlene.]

**Q:** Halverer du $h$, hvor mye mindre blir feilen i sentraldifferansen og i fremoverdifferansen?
**A:** Omtrent 4 ganger mindre ($\sim h^2$) og omtrent 2 ganger mindre ($\sim h$). [Forelesning21.pdf, lysbilde 6, 27]

**Q:** $u''=0$ på $[0,1]$ med $u(0)=0$, $u(1)=1$. Treffer differanseløsningen den eksakte løsningen?
**A:** Ja. For lineær $u$ er $u''$-formelen eksakt. Tilsvarende i EVM: uten kilde er den eksakte løsningen lineær, og tilnærmingen blir eksakt. [Forelesning21.pdf, lysbilde 28; Forelesning27.pdf, Løsning 15c]

**Q:** Hvorfor må alle $U_i$ i et RVP løses samtidig?
**A:** $u$ er gitt i begge endepunktene, ikke $u$ og $u'$ i ett av dem. Derfor kan du ikke marsjere fra venstre. [Forelesning21.pdf, lysbilde 7]

## Sources
- [IMAX3012.pdf, s. 130–134]
- [Forelesning21.pdf, lysbilde 3–19, 27–29]
- [Forelesning27.pdf, Løsning 15]
