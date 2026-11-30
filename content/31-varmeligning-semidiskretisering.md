---
slug: 31-varmeligning-semidiskretisering
title: Varmeligningen numerisk – semidiskretisering, eksplisitt Euler, stabilitet (og 2D/leapfrog)
topic: numeriske-metoder
exam_weight: high
exam_weight_note: "H2025 12 er et helt langsvar om denne koden: indeksering u[p,q], stabilitetskravet c²dt/dx² < 0.5 (minste N, største m) og å legge til et kildeledd. Ingen av de andre settene har tilsvarende, men eksplisitt tidssteg kommer tilbake i EVM med tid (side 34)."
builds_on: [13-numerisk-integrasjon, 26-pde-typer-og-klassifisering, 28-varmeligningen-bevaringslov, 29-differanseformler-dirichlet, 30-neumann-fiktivt-punkt]
used_in: [34-evm-2d-og-tid]
sources: ["IMAX3012.pdf", "Forelesning22.pdf", "25Ord_IMAx3012.pdf", "Høst2025_IMAA3012_LF.pdf"]
---

## Pretest
**Q:** Hva er semidiskretisering?
**A:** Du diskretiserer bare i rom og beholder tiden kontinuerlig. Én PDE blir da $M-1$ koblede ODE-er $U_i'(t)$. [IMAX3012.pdf, s. 136; Forelesning22.pdf, lysbilde 11–12]

**Q:** Hva er stabilitetskravet for eksplisitt Euler på $u_t=u_{xx}$?
**A:** $r=\dfrac{\Delta t}{\Delta x^2}\le\dfrac12$. [Forelesning22.pdf, lysbilde 16]

**Q:** Hvorfor kalles skjemaet «eksplisitt»?
**A:** Hele høyresiden er kjent fra forrige tidsnivå, så du slipper å løse et likningssystem. [Forelesning22.pdf, lysbilde 13]

## Mental model
Tiden gjør at problemet endrer karakter. I stedet for ett stort koblet system marsjerer du fremover i tid. [Forelesning22.pdf, lysbilde 10] Først diskretiserer du bare i rom med den kjente sentraldifferansen for $u_{xx}$. Da blir $u(x_i,t)$ en funksjon av bare $t$ langs hver loddrette gitterlinje, og PDE-en er blitt et system av ODE-er. [IMAX3012.pdf, s. 135–136; Forelesning22.pdf, lysbilde 11–12] Systemet løser du med en ODE-metode. Den enkleste er eksplisitt Euler: ny verdi = gammel verdi + $r\cdot$ (diskret $u_{xx}$). [Forelesning22.pdf, lysbilde 13] Prisen for at skjemaet er så enkelt, er at $\Delta t$ ikke kan velges fritt. Med $r=0.50$ blir løsningen glatt, men med $r=0.52$ får du en sagtann som dobles hvert steg. [Forelesning22.pdf, lysbilde 15] Kravet $r\le\tfrac12$ betyr at halverer du $\Delta x$, må du dele $\Delta t$ på fire. Det er hovedgrunnen til at implisitte metoder ofte brukes i praksis. [Forelesning22.pdf, lysbilde 16]

## Concepts and definitions
- **Modellproblem**: $u_t=u_{xx}$ på $0\le x\le1$, med $u(0,t)=g_0(t)$, $u(1,t)=g_1(t)$ og $u(x,0)=f(x)$, løst fra $t=0$ til $t_{\text{slutt}}$. [IMAX3012.pdf, s. 136; Forelesning22.pdf, lysbilde 10]
- **Steg 1–3 (semidiskretisering)**: velg $M$, sett $\Delta x=1/M$ og $x_i=i\Delta x$. Sentraldifferensier $u_{xx}$ og erstatt $u(x_i,t)$ med $U_i(t)$. Det gir $U_i'=\frac{U_{i+1}-2U_i+U_{i-1}}{\Delta x^2}$ for $i=1,\dots,M-1$, med $U_0=g_0$, $U_M=g_1$ og $U_i(0)=f(x_i)$. [IMAX3012.pdf, s. 136; Forelesning22.pdf, lysbilde 11]
- **Steg 4 (eksplisitt Euler)**: $U_i^{n+1}=U_i^n+r(U_{i+1}^n-2U_i^n+U_{i-1}^n)$ med $r=\Delta t/\Delta x^2$ og $U_i^n\approx u(x_i,t_n)$. Romindeksen står nede og tidsindeksen oppe. [Forelesning22.pdf, lysbilde 13–14]
- **Stabilitet (von Neumann-skisse)**: sett inn $U_i^n=g^ne^{ikx_i}$. Det gir $g=1-4r\sin^2(k\Delta x/2)$. Verste tilfelle er $g=1-4r$, og kravet $|g|\le1$ gir $r\le\tfrac12$. [Forelesning22.pdf, lysbilde 16]
- **Med diffusivitet $c^2$**: for $u_t=c^2u_{xx}$ blir kravet $c^2\frac{dt}{dx^2}<0.5$. [Høst2025_IMAA3012_LF.pdf, s. 10–11]
- **2D Poisson, fempunktsformelen**: $U_{i-1,j}+U_{i+1,j}+U_{i,j-1}+U_{i,j+1}-4U_{i,j}=h^2f_{ij}$ når $\Delta x=\Delta y=h$. Den løses iterativt med $U_{ij}=\tfrac14(\text{naboer}-h^2f_{ij})$, mens randen holdes fast. [Forelesning22.pdf, lysbilde 5–8]
- **2D varme, eksplisitt**: $U^{n+1}_{ij}=U^n_{ij}+r(\text{fem-punkt})$ med $r=\Delta t/h^2\le\tfrac14$. Generelt gjelder $\frac{\Delta t}{\Delta x^2}+\frac{\Delta t}{\Delta y^2}\le\tfrac12$. [Forelesning22.pdf, lysbilde 17]
- **To veier til stasjonær løsning**: tidsutvikle til $U^{n+1}\approx U^n$, som er begrenset av $r\le\tfrac14$, eller iterer direkte på Laplace med Jacobi eller Gauss–Seidel. Begge gir samme svar. [Forelesning22.pdf, lysbilde 18]
- **Leapfrog for bølgeligningen**: $U^{n+1}_i=2U^n_i-U^{n-1}_i+r^2(U^n_{i+1}-2U^n_i+U^n_{i-1})$ med $r=c\Delta t/\Delta x$. Feilen er $\sim\Delta x^2+\Delta t^2$. Oppstart: $U^1_i=f_i+\Delta t\,g_i+\tfrac{r^2}{2}(f_{i+1}-2f_i+f_{i-1})$. CFL-kravet er $r\le1$ i 1D og $r\le1/\sqrt2$ i 2D. [Forelesning22.pdf, lysbilde 20–25]

## Visuals
- **Én PDE blir $M-1$ ODE-er** · $(x,t)$-diagram [Forelesning22.pdf, lysbilde 12]
  - Loddrette linjer i $x_0,x_1,\dots,x_M$ med kurven $U_i(t)$ langs hver linje.
- **Regnemolekyl for eksplisitt Euler** · stensil [Forelesning22.pdf, lysbilde 14]
  - $U^n_{i-1}$, $U^n_i$ og $U^n_{i+1}$ på nivå $t_n$ gir $U^{n+1}_i$ på nivå $t_{n+1}$.
- **$r=0.50$ mot $r=0.52$** · 2-panel [Forelesning22.pdf, lysbilde 15]
  - Venstre: glatt og avtagende. Høyre: sagtann som dobles hvert steg.
- **Fempunktsstensil** · 2D-stensil [Forelesning22.pdf, lysbilde 5]
  - $U_{ij}$ i midten og fire naboer.
- **Leapfrog-molekyl** · stensil [Forelesning22.pdf, lysbilde 22]
  - $t_{n-1}$, $t_n$ og $t_{n+1}$. Metoden «hopper over» $t_n$ i midtpunktet.
- **Interactive plot**: eksplisitt Euler for $u_t=u_{xx}$ på $[0,1]$ med $u(0,t)=u(1,t)=0$ og en glatt startprofil. Slider $r\in[0.40,0.60]$ og et fast antall steg. Vis stabil oppførsel opp til $r=0.5$ og sagtann over. Forhåndsvalg: $r=0.50$ og $r=0.52$. [Forelesning22.pdf, lysbilde 15–16]
  > GAP: forelesningen oppgir ikke startprofilen eller antall steg for figuren på lysbilde 15. Disse velges fritt for visualiseringen.

## Equations
### Semidiskretisering
$$U_i'(t)=\frac{U_{i+1}(t)-2U_i(t)+U_{i-1}(t)}{\Delta x^2},\quad i=1,\dots,M-1$$
[IMAX3012.pdf, s. 136; Forelesning22.pdf, lysbilde 11]

### Eksplisitt Euler (1D)
$$U_i^{n+1}=U_i^n+r\big(U_{i+1}^n-2U_i^n+U_{i-1}^n\big),\qquad r=\frac{\Delta t}{\Delta x^2}$$
| Symbol | Meaning | Unit |
|---|---|---|
| $U_i^n$ | $\approx u(x_i,t_n)$ | — |
| $\Delta t,\ \Delta x$ | tidssteg og romsteg | — (GAP: ingen enheter i materialet) |
[Forelesning22.pdf, lysbilde 13]

### Stabilitet
$$r=\frac{\Delta t}{\Delta x^2}\le\frac12\ (1\text{D}),\qquad r=\frac{\Delta t}{h^2}\le\frac14\ (2\text{D}),\qquad c^2\frac{dt}{dx^2}<0.5\ (u_t=c^2u_{xx})$$
[Forelesning22.pdf, lysbilde 16–17; Høst2025_IMAA3012_LF.pdf, s. 11]

### Leapfrog (bølge)
$$U^{n+1}_i=2U^n_i-U^{n-1}_i+r^2\big(U^n_{i+1}-2U^n_i+U^n_{i-1}\big),\qquad r=\frac{c\,\Delta t}{\Delta x}\le1$$
[Forelesning22.pdf, lysbilde 21, 25]

## Worked example
**H2025 oppgave 12a–b: kode for $u_t=0.04u_{xx}$ på $0\le x\le2$, $0\le t\le5$, $u(x,0)=\sin\pi x$, $u(0,t)=0$, $u(2,t)=10$** [25Ord_IMAx3012.pdf, s. 14; Høst2025_IMAA3012_LF.pdf, s. 10–11]

Koden har `c=0.2`, `m=9`, `x=np.linspace(0,2,m+2)`, `N=300`, `t=np.linspace(0,5,N)`. Oppdateringen er `u[1:-1,i+1] = u[1:-1,i] + dt*(L@u[1:-1,i]-F)`, med `F[0]=c**2*-a/dx**2` og `F[-1]=c**2*-b/dx**2`.
1. Gitter: `linspace(0,2,m+2)` gir $m+1=10$ delintervaller, så $dx=2/10=0.2$. `linspace(0,5,300)` gir 299 delintervaller, så $dt=5/299\approx0.016722$.
2. **i)** $t=0$, $x=0.4$: $q=0$ (initialrad) og $p=0.4/dx=2$, altså `u[2,0]`.
3. **ii)** $t=2.5$, $x=1$: $q\approx2.5/dt=149.5$, så $q\in\{149,150\}$, og $p=1/dx=5$. Altså `u[5,150]`.
4. **b)** Stabilitet: $0.5>c^2\frac{dt}{dx^2}=0.04\cdot\frac{5/(N-1)}{(2/(m+1))^2}=0.04\cdot\frac54\cdot\frac{(m+1)^2}{N-1}$, som er ekvivalent med $10>\frac{(m+1)^2}{N-1}$.
5. Med $m=20$: $N-1>21^2/10=44.1$, så minste $N$ er **46**.
6. Med $N=500$: $(m+1)^2<4990$, så $m<\sqrt{4990}-1\approx69.64$, og største $m$ er **69**.

> SOURCE ERROR: LF skriver $m<\sqrt{4999}-1\simeq69.63$. Riktig er $\sqrt{4990}-1\approx69.64$. Konklusjonen $m=69$ er uendret. [Høst2025_IMAA3012_LF.pdf, s. 11]

## Faded example
**H2025 oppgave 12c: endre koden slik at den løser $u_t=0.04u_{xx}-5x^2$** [25Ord_IMAx3012.pdf, s. 14–15; Høst2025_IMAA3012_LF.pdf, s. 11]
1. **(try)** Hvilken størrelse i koden bærer inhomogeniteten? *Svar: vektoren `F`, som allerede har randbidragene i `F[0]` og `F[-1]` (linje 18–20).*
2. **(try)** Høyresiden er `L@u - F`. Hvilket fortegn må tillegget i `F` ha for at høyresiden skal få $-5x^2$? *Svar: $+5x^2$, fordi `-F` snur fortegnet.*
3. **(try)** Skriv linja som legges inn etter linje 20. *Svar: `F += 5*x[1:-1]**2`. Bruk bare de indre punktene, siden `x` har lengde $m+2$.*

> SOURCE ERROR: LF foreslår `F+=-5*(x[1,:-1]**2)`. Fortegnet er feil: med oppdateringen `dt*(L@u - F)` gir det $+5x^2$ i likningen, ikke $-5x^2$. Indekseringen `x[1,:-1]` er også feil for en 1D-vektor og skal være `x[1:-1]`. LF sitt poeng, at `x` inkluderer randverdier og har lengde $m+2$, er riktig. [Høst2025_IMAA3012_LF.pdf, s. 11]

## Exam traps
- **Antall intervaller i `linspace`**: `linspace(0,L,n)` gir $n-1$ intervaller. Koden bruker $m+2$ punkter, altså $m+1$ intervaller. Tidsaksen har $N$ punkter, altså $N-1$ intervaller. [Høst2025_IMAA3012_LF.pdf, s. 11]
- **Glemt $c^2$ i stabilitetskravet**: kravet er $c^2dt/dx^2<0.5$, med $c=0.2$ og $c^2=0.04$. [Høst2025_IMAA3012_LF.pdf, s. 11]
- **Avrunding feil vei**: $N-1>44.1$ gir $N\ge46$, ikke 45. $m<69.64$ gir $m=69$. [Høst2025_IMAA3012_LF.pdf, s. 11]
- **Fortegn på kildeleddet**: hold styr på om koden legger til `+F` eller `-F`. [25Ord_IMAx3012.pdf, s. 14]
- **2D-kravet er strengere**: $r\le\tfrac14$, ikke $\tfrac12$. [Forelesning22.pdf, lysbilde 17]
- **Leapfrog trenger to tidsnivåer**: du må skaffe $U^1$ med oppstartsformelen. [Forelesning22.pdf, lysbilde 21, 23]

## Past exam tasks
- **H2025 task 12a**: indekser `u[2,0]` og `u[5,150]` (eller 149). [Høst2025_IMAA3012_LF.pdf, s. 11]
- **H2025 task 12b**: minste $N=46$ når $m=20$, og største $m=69$ når $N=500$. [Høst2025_IMAA3012_LF.pdf, s. 11]
- **H2025 task 12c**: legg til kildeleddet i `F`. LF har feil fortegn (se over). [Høst2025_IMAA3012_LF.pdf, s. 11]

## Test yourself
**Q:** Halverer du $\Delta x$ i eksplisitt Euler for varmeligningen, hva skjer med største lovlige $\Delta t$?
**A:** Den blir en firedel så stor, fordi $\Delta t\le\tfrac12\Delta x^2$. [Forelesning22.pdf, lysbilde 16]

**Q:** Hva er $g$ i stabilitetsanalysen, og hvorfor gir $r>\tfrac12$ ustabilitet?
**A:** $g=1-4r\sin^2(k\Delta x/2)$. For $r>\tfrac12$ blir $|1-4r|>1$, så den raskeste moden vokser og skifter fortegn hvert steg, som gir sagtann. [Forelesning22.pdf, lysbilde 15–16]

**Q:** Hva sier fempunktsformelen for Laplace ($f=0$) om $U_{ij}$?
**A:** $U_{ij}$ er gjennomsnittet av de fire naboene. [Forelesning22.pdf, lysbilde 7]

**Q:** Hva er CFL-kravet for leapfrog i 1D og 2D?
**A:** $r=c\Delta t/\Delta x\le1$ i 1D og $r\le1/\sqrt2$ i 2D. [Forelesning22.pdf, lysbilde 25]

## Sources
- [IMAX3012.pdf, s. 135–137]
- [Forelesning22.pdf, lysbilde 3–28]
- [25Ord_IMAx3012.pdf, s. 14–15]
- [Høst2025_IMAA3012_LF.pdf, s. 10–11]
