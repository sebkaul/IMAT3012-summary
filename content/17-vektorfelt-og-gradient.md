---
slug: 17-vektorfelt-og-gradient
title: Vektorfelt, nabla-operatoren, gradient og strømlinjer
topic: vektorfelt
exam_weight: medium
exam_weight_note: "Gradienten ∇(xyz) inngår i flervalg på 3 av 4 sett (H2025 4, V2026-feb 4, V2026-mai 9); skisse/strømlinjer ikke spurt direkte; grunnlag for potensial (side 20)"
builds_on: [02-partiellderiverte-og-nivakurver]
used_in: [18-divergens-curl-laplace, 19-linjeintegral-vektorfelt, 20-konservative-felt-potensial]
sources: ["IMAX3012.pdf", "Forelesning11.pdf", "Forelesning12.pdf", "Høst2025_IMAA3012_LF.pdf", "26KontFebruar_IMAx3012_LF.pdf", "26Kont_IMAx3012_LF.pdf"]
---

## Pretest
**Q:** Hva er forskjellen på et skalarfelt og et vektorfelt?
**A:** Et skalarfelt tilordner et tall til hvert punkt, for eksempel $f(x,y,z)$. Et vektorfelt tilordner en vektor til hvert punkt, for eksempel hastigheten i en elv. [IMAX3012.pdf, s. 74; Forelesning11.pdf, lysbilde 3]

**Q:** Hva er $\nabla(xyz)$?
**A:** $yz\,\mathbf{i}+xz\,\mathbf{j}+xy\,\mathbf{k}$. [Høst2025_IMAA3012_LF.pdf, s. 3; 26Kont_IMAx3012_LF.pdf, s. 6]

**Q:** Hvilke to egenskaper har gradienten $\nabla f$?
**A:** Den peker i retningen der $f$ endrer seg mest, og den står ortogonalt på nivåkurvene til $f$. [IMAX3012.pdf, s. 76; Forelesning11.pdf, lysbilde 11]

## Mental model
Et vektorfelt fester en pil til hvert punkt, som vannhastigheten overalt i en elv: rask midt i elva og null ved bredden. Hver komponent $P,Q,R$ er selv en vanlig skalarfunksjon. [IMAX3012.pdf, s. 74; Forelesning11.pdf, lysbilde 3–4] Nabla, $\nabla=(\partial_x,\partial_y,\partial_z)$, er ingen ekte vektor, men du kan regne som om den var det. Brukt på et skalarfelt $f$ gir den gradientfeltet $\nabla f$ med alle de partiellderiverte. [IMAX3012.pdf, s. 75; Forelesning11.pdf, lysbilde 7–8] Gradienten er «bratteste-oppover-pilen» i et terreng, og den står vinkelrett på høydekotene. [Forelesning11.pdf, lysbilde 10] Følger du pilene i et vektorfelt, får du strømlinjer: kurver som overalt har feltet som tangent. Å finne dem er det samme som å løse et system av ODE-er $\mathbf{r}'(t)=\mathbf{F}(\mathbf{r}(t))$. [IMAX3012.pdf, s. 77; Forelesning11.pdf, lysbilde 12–13]

## Concepts and definitions
- **Skalarfelt**: en funksjon som tilordner en skalar til hvert punkt, for eksempel $f(x,y,z)$. [IMAX3012.pdf, s. 74]
- **Vektorfelt**: $\mathbf{F}(x,y)=P\,\mathbf{i}+Q\,\mathbf{j}$ i 2D og $\mathbf{G}=P\,\mathbf{i}+Q\,\mathbf{j}+R\,\mathbf{k}$ i 3D. Komponentene skrives også $F_1,F_2,F_3$. [IMAX3012.pdf, s. 74–75, Def. 2.1; Forelesning11.pdf, lysbilde 5]
- **Nabla-operatoren**: $\nabla=\sum_{i=1}^n\frac{\partial}{\partial x_i}\mathbf{e}_i$. I 3D er $\nabla=\partial_x\mathbf{i}+\partial_y\mathbf{j}+\partial_z\mathbf{k}$. [IMAX3012.pdf, s. 75, Def. 2.2]
- **Gradient**: $\operatorname{grad}f=\nabla f=\sum_i\frac{\partial f}{\partial x_i}\mathbf{e}_i$. Den tar inn et skalarfelt og gir ut et vektorfelt. [IMAX3012.pdf, s. 76, Def. 2.3; Forelesning11.pdf, lysbilde 8, 28]
- **Konservativt felt (forhåndsvisning)**: $\mathbf{F}=\nabla f$ for en potensialfunksjon $f$. [IMAX3012.pdf, s. 76–77, Def. 2.4]
- **Strømlinje**: en kurve $\mathbf{r}(t)$ med $\mathbf{r}'(t)=\mathbf{F}(\mathbf{r}(t))$ gjennom et gitt startpunkt, som er et førsteordens ODE-system. [IMAX3012.pdf, s. 77, (2.1)]
- **Likevektstilstand**: et punkt der $\mathbf{F}=\mathbf{0}$. Strømlinjen gjennom det er konstant. [IMAX3012.pdf, s. 77; Forelesning11.pdf, lysbilde 14]
- **Plotting i Python**: `np.meshgrid` og `plt.quiver`. [IMAX3012.pdf, s. 75; Forelesning11.pdf, lysbilde 6]

## Visuals
- **Vannstrøm i en elv** · vektorfelt-plott [Forelesning11.pdf, lysbilde 4]
  - Piler i $0\le x\le8$, $-2\le y\le2$, rettet i $+x$-retning. Lengden er størst ved $y=0$ og null ved breddene $y=\pm2$.
- **Gradient vinkelrett på nivåkurver** · konturplott med piler [Forelesning11.pdf, lysbilde 10]
  - $f=x^2+2y^2$: grå ellipser som nivåkurver og pilene $\nabla f=(2x,4y)$ vinkelrett på dem overalt. Akser $x\in[-2,2]$, $y\in[-1,1]$.
- **Strømlinje gjennom origo** · plott [Forelesning11.pdf, lysbilde 13]
  - Feltet $\mathbf{F}=\mathbf{i}+x\,\mathbf{j}$ som små piler, og strømlinjen $y=x^2/2$ gjennom origo merket $\mathbf{r}(t)$. Akser $x\in[-2,2]$, $y\in[0,2]$.
- **Gradientfelt vs. ikke-gradientfelt** · to paneler [Forelesning12.pdf, «Et gradientfelt står normalt på nivåkurvene»]
  - Venstre: $\mathbf{F}=y\,\mathbf{i}+x\,\mathbf{j}$ over hyperblene $xy=c$, der pilene krysser dem vinkelrett. Høyre: $\mathbf{F}=-y\,\mathbf{i}+x\,\mathbf{j}$ rundt en sirkel, med spørsmålet «går du hele tiden oppover — kan det finnes et slikt terreng?».
- **Interactive plot**: strømlinje for pendelfeltet $\mathbf{F}=y\,\mathbf{i}-\sin(x)\,\mathbf{j}$. Slider eller klikk: startpunkt $(x_0,y_0)$. Løs $x'=y$, $y'=-\sin x$ numerisk (Euler eller RK) og tegn sporet over `quiver`-plottet. Forhåndsvalgte startpunkter: $(-9,2)$ fra notatene og $(0,0)$, som er en likevektstilstand fra forelesningen. [IMAX3012.pdf, s. 77–78, Eks. 2.5; Forelesning11.pdf, lysbilde 14]
  > SOURCE ERROR: notatene oppgir startpunktet $\mathbf{r}_0=-9\mathbf{i}+2\mathbf{j}$ i teksten, men figurteksten (Figur 2.1) sier $5\mathbf{i}+9\mathbf{j}$. [IMAX3012.pdf, s. 77–78]
  > GAP: Jupyter-notatet med den numeriske løsningen ligger ikke i prosjektet.

## Equations
> GAP: kursmaterialet oppgir ingen enheter for vektorfelt generelt. Enhetskolonnen står derfor som «—».

### Nabla og gradient
$$\nabla=\frac{\partial}{\partial x}\mathbf{i}+\frac{\partial}{\partial y}\mathbf{j}+\frac{\partial}{\partial z}\mathbf{k},\qquad\nabla f=\frac{\partial f}{\partial x}\mathbf{i}+\frac{\partial f}{\partial y}\mathbf{j}+\frac{\partial f}{\partial z}\mathbf{k}$$
| Symbol | Meaning | Unit |
|---|---|---|
| $f$ | skalarfelt | — |
| $\nabla f$ | gradientfelt | — |
[IMAX3012.pdf, s. 75–76]

### Strømlinje (ODE-system)
$$\frac{d\mathbf{r}}{dt}=\mathbf{F}\big(\mathbf{r}(t)\big),\qquad\mathbf{r}(t_0)=\mathbf{p}_0$$
| Symbol | Meaning | Unit |
|---|---|---|
| $\mathbf{r}(t)$ | strømlinjen | — |
| $\mathbf{p}_0$ | startpunkt | — |
I 2D: $x'=P(x,y)$, $y'=Q(x,y)$. [IMAX3012.pdf, s. 77, (2.1)]

## Worked example
**Eks. 2.2: gradientene til to funksjoner** [IMAX3012.pdf, s. 76; Forelesning11.pdf, lysbilde 9]
1. **(a)** $f=x^2\cos(5y)$: $f_x=2x\cos(5y)$ og $f_y=-5x^2\sin(5y)$, så $\nabla f=(2x\cos5y,\ -5x^2\sin5y)^\top$.
2. **(b)** $f=ze^{-xy}$: $f_x=-yze^{-xy}$, $f_y=-xze^{-xy}$ og $f_z=e^{-xy}$, så $\nabla f=(-yze^{-xy},\ -xze^{-xy},\ e^{-xy})^\top$.

## Faded example
**Strømlinjen til $\mathbf{F}=\mathbf{i}+x\,\mathbf{j}$ gjennom origo** [Forelesning11.pdf, lysbilde 13]
1. Sett opp ODE-systemet: $x'(t)=1$ og $y'(t)=x(t)$, med $x(0)=0$, $y(0)=0$.
2. **(try)** Løs for $x(t)$. *Svar: $x=t$.*
3. **(try)** Sett inn og løs for $y(t)$. *Svar: $y'=t\Rightarrow y=\tfrac12t^2$.*
4. **(try)** Eliminer $t$. *Svar: $y=\tfrac12x^2$, som stemmer med figuren i forelesningen.*

## Exam traps
- **Gradient på et vektorfelt eller divergens på et skalarfelt**: sjekk typene først. $\nabla$ tar inn skalarfelt og gir vektorfelt. [Forelesning11.pdf, lysbilde 28]
- **Gjenkjenn gradientfelt**: $yz\,\mathbf{i}+xz\,\mathbf{j}+xy\,\mathbf{k}=\nabla(xyz)$. Ser du det, slipper du å regne curl. [Høst2025_IMAA3012_LF.pdf, s. 3]
- **Ikke alle felt er gradienter**: $-y\,\mathbf{i}+x\,\mathbf{j}$ «går oppover hele veien rundt» en sirkel, og det finnes ikke noe slikt terreng. [Forelesning12.pdf, «Et gradientfelt står normalt på nivåkurvene»]
- **Likevekt**: der $\mathbf{F}=\mathbf{0}$ er strømlinjen et punkt. [IMAX3012.pdf, s. 77]

## Past exam tasks
- **H2025 task 4**: $\mathbf{F}=yz\,\mathbf{i}+xz\,\mathbf{j}+xy\,\mathbf{k}$. Gjenkjenn at $\mathbf{F}=\nabla(xyz)$, så curl er null og feltet konservativt. [Høst2025_IMAA3012_LF.pdf, s. 2–3]
- **V2026-feb task 4 / V2026-mai task 9**: $\mathbf{F}=\nabla(xyz)$ i identitetsoppgaver med div og curl (se side 18). [26KontFebruar_IMAx3012_LF.pdf, s. 3; 26Kont_IMAx3012_LF.pdf, s. 6]
- Skisse av vektorfelt og strømlinjer er ikke spurt på noen av de fire settene.

## Test yourself
**Q:** Skisser $\nabla f$ og nivåkurvene for $f=x^2+y^2$.
**A:** Nivåkurvene er sirkler med radius $\sqrt k$, og $\nabla f=2x\,\mathbf{i}+2y\,\mathbf{j}$ peker radielt utover, vinkelrett på sirklene. [IMAX3012.pdf, s. 76, Eks. 2.3]

**Q:** Hva er løsningen av $x'=y$, $y'=-\sin x$ med $x(0)=y(0)=0$?
**A:** Den konstante løsningen $\mathbf{r}(t)=(0,0)$, fordi feltet er null der (likevektstilstand). [Forelesning11.pdf, lysbilde 14; IMAX3012.pdf, s. 77]

**Q:** Er $\mathbf{F}=y\,\mathbf{i}+x\,\mathbf{j}$ en gradient? Av hvilken funksjon?
**A:** Ja, $\mathbf{F}=\nabla(xy)$. [IMAX3012.pdf, s. 77, Eks. 2.4]

**Q:** Hvilke Python-kommandoer brukes til å plotte vektorfelt?
**A:** `np.meshgrid` og `plt.quiver`. [IMAX3012.pdf, s. 75]

## Sources
- [IMAX3012.pdf, s. 74–78]
- [Forelesning11.pdf, lysbilde 3–14, 28]
- [Forelesning12.pdf, «Et gradientfelt står normalt på nivåkurvene»]
- [Høst2025_IMAA3012_LF.pdf, s. 2–3]
- [26KontFebruar_IMAx3012_LF.pdf, s. 3]
- [26Kont_IMAx3012_LF.pdf, s. 6]
