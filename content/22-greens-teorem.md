---
slug: 22-greens-teorem
title: Greens teorem – arbeidsform, fluksform, områder med hull og areal
topic: integralteoremer
exam_weight: high
exam_weight_note: "V2026-mai 6 (arbeid rundt kvadrat via Green); løsningsvei i H2025 8 og Prøve 2025 9; F27 oppg. 2 og F28 oppg. 23; Greens fluksform er 2D-versjonen av Gauss (side 24)"
builds_on: [04-dobbeltintegral-rektangel, 05-generelle-omrader, 07-polarkoordinater-dobbeltintegral, 18-divergens-curl-laplace, 19-linjeintegral-vektorfelt, 20-konservative-felt-potensial, 21-fluks-2d]
used_in: [24-divergenssetningen, 25-stokes-teorem, 32-evm-prinsipp]
sources: ["IMAX3012.pdf", "Forelesning15.pdf", "Formelark_Matte3.pdf", "Forelesning27.pdf", "Forelesning28.pdf", "26Kont_IMAx3012_LF.pdf", "25Prove_IMAx3012_LF.pdf", "Høst2025_IMAA3012_LF.pdf"]
---

## Pretest
**Q:** Hva sier Greens teorem (arbeidsform)?
**A:** $\oint_C\mathbf{F}\cdot d\mathbf{r}=\iint_D(Q_x-P_y)\,dA$ for en positivt orientert, enkel, lukket, stykkevis glatt randkurve $C$ til $D$. [IMAX3012.pdf, s. 98, Teorem 2.6.1]

**Q:** Hvilken vei går en positivt orientert randkurve?
**A:** Mot klokka, slik at $D$ ligger til venstre. [Forelesning15.pdf, lysbilde 4]

**Q:** Kan du bruke Green for $\mathbf{F}=\dfrac{-y\,\mathbf{i}+x\,\mathbf{j}}{x^2+y^2}$ rundt en kurve som omslutter origo?
**A:** Ikke direkte. Feltet er udefinert i origo, som ligger inni $D$. [Forelesning15.pdf, lysbilde 4]

## Mental model
Greens teorem sier at det som skjer på randen er bestemt av det som skjer inni. Det er samme mønster som analysens fundamentalteorem og $\int\nabla f\cdot d\mathbf{r}=f(b)-f(a)$. [Forelesning15.pdf, lysbilde 3] Del $D$ i små celler med hver sin lille sirkulasjon mot klokka. Hver indre kant gjennomløpes to ganger i motsatt retning og kansellerer, så bare den ytre randen blir igjen. Hver celle bidrar med omtrent $(Q_x-P_y)\cdot$areal, altså «2D-curl» ganger areal. [Forelesning15.pdf, lysbilde 5; IMAX3012.pdf, s. 98] Teoremet brukes som en bytteregel. Er randen stygg, som et polygon med mange hjørner, eller er $Q_x-P_y$ enkel, går du til dobbeltintegralet. Er området stygt men feltet snilt på randen, går du andre veien. [Forelesning15.pdf, lysbilde 7] Kanselleringsideen gir også versjonen for områder med hull: ta med alle randkurvene, med den indre gjennomløpt med klokka. [IMAX3012.pdf, s. 100–101; Forelesning15.pdf, lysbilde 14–15]

## Concepts and definitions
- **Greens teorem (arbeidsform)**: $\oint_C\mathbf{F}\cdot d\mathbf{r}=\iint_D\big(\tfrac{\partial Q}{\partial x}-\tfrac{\partial P}{\partial y}\big)dA$. [IMAX3012.pdf, s. 98, Teorem 2.6.1; Formelark_Matte3.pdf, s. 8]
- **Forutsetninger**: $C$ er lukket, enkel, stykkevis glatt og positivt orientert, og $P,Q$ har kontinuerlige førstepartiellderiverte på *hele* $D$, ikke bare på $C$. [Forelesning15.pdf, lysbilde 4]
- **$\oint$**: integral over en lukket kurve. [IMAX3012.pdf, s. 98]
- **2D-curl**: $(\nabla\times\hat{\mathbf{F}})\cdot\mathbf{k}=Q_x-P_y$ for $\hat{\mathbf{F}}=P\mathbf{i}+Q\mathbf{j}+0\mathbf{k}$. Det kobler Green til Stokes. [IMAX3012.pdf, s. 98]
- **Greens teorem (fluksform)**: $\oint_C\mathbf{F}\cdot\hat{\mathbf{n}}\,ds=\iint_D\operatorname{div}\mathbf{F}\,dA$. Netto fluks ut er lik total «produksjon» inni. [IMAX3012.pdf, s. 100, Setning 2.6.2; Forelesning15.pdf, lysbilde 12]
- **Oppdeling og hull**: snitt som gjennomløpes begge veier kansellerer. For en ring er $\iint_D(Q_x-P_y)\,dA=\oint_{C_{\text{ytre}}}-\oint_{C_{\text{indre}}}$ når begge sirklene går mot klokka. [IMAX3012.pdf, s. 100–101; Forelesning15.pdf, lysbilde 14–15]
- **Areal som randintegral**: med $Q_x-P_y=1$, for eksempel $(P,Q)=(0,x)$, $(-y,0)$ eller $(-\tfrac y2,\tfrac x2)$: $A=\oint_Cx\,dy=-\oint_Cy\,dx=\tfrac12\oint_C(x\,dy-y\,dx)$. [Forelesning28.pdf, Løsning 23a; Forelesning15.pdf, lysbilde 18]

## Visuals
- **Kansellering i cellene** · diagram [Forelesning15.pdf, lysbilde 5]
  - $D$ delt i et rutenett med små sirkulasjonspiler mot klokka. Indre kanter er røde og har piler begge veier som kansellerer. Den ytre randen har piler mot klokka.
- **Forutsetninger** · diagram [Forelesning15.pdf, lysbilde 4]
  - Område $D$ med randen $C=\partial D$ mot klokka. Sjekkliste ved siden av: lukket, enkel, stykkevis glatt, positivt orientert, $P,Q$ glatte på hele $D$.
- **Oppdeling med snitt** · diagram [IMAX3012.pdf, s. 100–101, Figur 2.8; Forelesning15.pdf, lysbilde 14]
  - $D$ delt i $D_1$ og $D_2$ med et snitt $C_2$ / $-C_2$ som gjennomløpes én gang i hver retning.
- **Ring med indre rand** · diagram [Forelesning15.pdf, lysbilde 15]
  - Ringen mellom $C_{\text{ytre}}$ (mot klokka) og $C_{\text{indre}}$ (med klokka). $D$ ligger til venstre for begge.
- **Origo innenfor eller utenfor** · to paneler [IMAX3012.pdf, s. 102–103, Eks. 2.23]
  - Venstre: en lukket kurve som ikke omslutter origo, $\oint=0$. Høyre: kurven $C$ rundt origo med en liten sirkel $S$ inni, $\oint_C=2\pi$.
- **Velg den enkleste siden** · tabell-som-bilde [Forelesning15.pdf, lysbilde 7]
  - «Ser du dette → prøv dette»:
    - Mange hjørner: gå til dobbeltintegralet.
    - $Q_x-P_y$ enkel: gå til dobbeltintegralet.
    - $Q_x-P_y=0$ og ingen hull: svaret er 0.
    - Stygt område, men snilt felt på randen: gå til linjeintegralet.
- **Interactive plot**: $\oint_C(-y\,\mathbf{i}+2x\,\mathbf{j})\cdot d\mathbf{r}$ rundt sirkelen med radius $R$. Slider: $R\in[0.5,3]$, bryter for mot eller med klokka. Vis at $Q_x-P_y=3$ er konstant, så integralet er $\pm3\cdot\pi R^2$. Ved $R=2$ med klokka blir det $-12\pi$. [Forelesning28.pdf, Oppgave/Løsning 23b]

## Equations
> GAP: kursmaterialet oppgir ingen enheter for Greens teorem. Enhetskolonnen står derfor som «—».

### Greens teorem (arbeidsform)
$$\oint_C\mathbf{F}\cdot d\mathbf{r}=\oint_CP\,dx+Q\,dy=\iint_D\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)dA$$
| Symbol | Meaning | Unit |
|---|---|---|
| $C=\partial D$ | positivt orientert randkurve | — |
| $P,Q$ | komponentene til $\mathbf{F}$, $C^1$ på hele $D$ | — |
[IMAX3012.pdf, s. 98; Forelesning28.pdf, Løsning 23]

### Greens teorem (fluksform)
$$\oint_C\mathbf{F}\cdot\hat{\mathbf{n}}\,ds=\iint_D\left(\frac{\partial P}{\partial x}+\frac{\partial Q}{\partial y}\right)dA$$
| Symbol | Meaning | Unit |
|---|---|---|
| $\hat{\mathbf{n}}$ | utadrettet enhetsnormal | — |
[IMAX3012.pdf, s. 100; Formelark_Matte3.pdf, s. 8]

### Areal via randintegral
$$A=\oint_Cx\,dy=-\oint_Cy\,dx=\frac12\oint_C\big(x\,dy-y\,dx\big)$$
| Symbol | Meaning | Unit |
|---|---|---|
| $C$ | randen til $D$, mot klokka | — |
[Forelesning28.pdf, Løsning 23a; Forelesning15.pdf, lysbilde 18]

> SOURCE ERROR: notatene skriver arealformlene som $\oint_C(x,0)\cdot d\mathbf{r}=-\oint_C(0,y)\cdot d\mathbf{r}=\tfrac12\oint_C(x,-y)\cdot d\mathbf{r}$, med komponentene i feil posisjon. Riktig er $\oint(0,x)\cdot d\mathbf{r}=\oint(-y,0)\cdot d\mathbf{r}=\tfrac12\oint(-y,x)\cdot d\mathbf{r}$. Forelesningens lysbilde 18 har $\tfrac12\oint(-y,x)$ riktig, men skriver «$-\oint(-y,0)$», som har feil fortegn, og Eks. 2.23 der bruker igjen $(x,-y)$. Selve regningen i Eks. 2.24 i notatene bruker likevel riktig felt og får $\pi a^2$. [IMAX3012.pdf, s. 103–104; Forelesning15.pdf, lysbilde 18–19]

## Worked example
**Eks. 2.22: $\oint_{\partial D}\big((\sin x-\tfrac{y^3}3)\,\mathbf{i}+(\tfrac{x^3}3+\sin y)\,\mathbf{j}\big)\cdot d\mathbf{r}$, $D$: ringen $1\le r\le2$** [IMAX3012.pdf, s. 102; Forelesning15.pdf, lysbilde 16]
1. **Integrand**: $Q_x-P_y=x^2-(-y^2)=x^2+y^2$. Leddene $\sin x$ og $\sin y$ forsvinner.
2. **Green for områder med hull**: $\oint_{\partial D}=\iint_D(x^2+y^2)\,dA$, med hele randen positivt orientert.
3. **Polarkoordinater**: $\int_0^{2\pi}\int_1^2r^2\cdot r\,dr\,d\theta$.
4. **Regn ut**: $2\pi\cdot\tfrac{2^4-1}4=2\pi\cdot\tfrac{15}4=\tfrac{15\pi}2$.

## Faded example
**V2026-mai oppgave 6: $\oint_{\partial K}\mathbf{F}\cdot d\mathbf{r}$, $\mathbf{F}=(-y^2+x^2)\,\mathbf{i}+(x^2+y^2)\,\mathbf{j}$, $K$ = kvadratet med hjørner $(\pm1,\pm1)$, mot klokka** [26Kont_IMAx3012_LF.pdf, s. 4]
1. **(try)** Hvorfor er Green et godt valg? *Svar: randen har fire hjørner, mens dobbeltintegralet over kvadratet har konstante grenser.*
2. **(try)** Regn ut $Q_x-P_y$. *Svar: $2x-(-2y)=2x+2y$.*
3. **(try)** Sett opp og regn ut dobbeltintegralet. *Svar: $\int_{-1}^1\int_{-1}^1(2x+2y)\,dx\,dy=\int_{-1}^14y\,dy=0$.*
4. **Svar**: (a) $0$.

## Exam traps
- **Hull i $D$**: er feltet udefinert i ett eneste punkt inni $D$, gjelder ikke teoremet direkte. Da må du dele opp med en liten sirkel rundt punktet. [Forelesning15.pdf, lysbilde 4; IMAX3012.pdf, s. 102–103]
- **Feil orientering**: Green forutsetter mot klokka. Med klokka skifter fortegnet: F28 23b gir $-12\pi$, ikke $12\pi$. [Forelesning28.pdf, Løsning 23b]
- **Indre rand i en ring**: må gå *med* klokka, eller trekkes fra hvis begge skrives mot klokka. [Forelesning15.pdf, lysbilde 15]
- **Forveksle arbeids- og fluksform**: arbeid gir $Q_x-P_y$ (curl), fluks gir $P_x+Q_y$ (div). [IMAX3012.pdf, s. 98, 100]
- **$Q_x-P_y=0$ gir ikke alltid 0**: bare hvis $D$ ikke har hull. Feltet rundt origo gir $2\pi$. [IMAX3012.pdf, s. 102–103; Forelesning15.pdf, lysbilde 7]

> SOURCE ERROR: i notatenes Eks. 2.20 (trekanten $(0,0),(1,0),(1,2)$, $\mathbf{F}=(xy,x^2y^3)$) står svaret $\tfrac43$. Med $Q_x-P_y=2xy^3-x$ blir $\int_0^1\int_0^{2x}(2xy^3-x)\,dy\,dx=\int_0^1(8x^5-2x^2)\,dx=\tfrac43-\tfrac23=\tfrac23$. [IMAX3012.pdf, s. 99]

## Past exam tasks
- **V2026-mai task 6**: arbeid rundt kvadratet via Green, svar $0$. [26Kont_IMAx3012_LF.pdf, s. 4]
- **Prøve 2025 task 9** (metode 3): Green med $Q_x-P_y=1-1=0$ gir $\oint=0$. [25Prove_IMAx3012_LF.pdf, s. 20]
- **H2025 task 8**: kan også løses med Green, $Q_x-P_y=-1-1=-2$ over disken med areal $4\pi$, som gir $-8\pi$. LF bruker parametrisering. [Høst2025_IMAA3012_LF.pdf, s. 4–5]

## Test yourself
**Q:** $\mathbf{F}=(x-y)\,\mathbf{i}+(x+y)\,\mathbf{j}$, $C$: $x^2+y^2=4$ mot klokka. Hva er $\oint_C\mathbf{F}\cdot d\mathbf{r}$?
**A:** $Q_x-P_y=1-(-1)=2$, så $2\cdot\pi\cdot2^2=8\pi$. [Forelesning27.pdf, Løsning 2]

**Q:** Vis at areal$(D)=\oint_Cx\,dy=-\oint_Cy\,dx$.
**A:** Med $P=0$, $Q=x$ er $Q_x-P_y=1$. Med $P=-y$, $Q=0$ er $Q_x-P_y=0-(-1)=1$. Begge gir $\iint_D1\,dA$. [Forelesning28.pdf, Løsning 23a]

**Q:** $\mathbf{F}=y^3\,\mathbf{i}+x^5\,\mathbf{j}$. Hva er fluksen ut av enhetskvadratet?
**A:** $\operatorname{div}\mathbf{F}=0$, så fluksen er $0$. [IMAX3012.pdf, s. 100, Eks. 2.21]

**Q:** $\mathbf{F}=\dfrac{-y\,\mathbf{i}+x\,\mathbf{j}}{x^2+y^2}$, $C$ enkel og lukket mot klokka. Hvilke verdier kan $\oint_C$ ha?
**A:** $0$ hvis origo ligger utenfor $C$, og $2\pi$ hvis origo ligger innenfor. Da gir Green på området mellom $C$ og en liten sirkel rundt origo samme verdi som sirkelen. [IMAX3012.pdf, s. 102–103]

**Q:** Verifiser Green for $P=x$, $Q=xy$ over enhetsdisken.
**A:** Linjeintegralet blir $\int_0^{2\pi}(-\cos t\sin t+\cos^2t\sin t)\,dt=0$. Dobbeltintegralet er $\iint_Dy\,dA=0$ ved symmetri. [IMAX3012.pdf, s. 99, Eks. 2.19]

## Sources
- [IMAX3012.pdf, s. 98–104]
- [Formelark_Matte3.pdf, s. 8]
- [Forelesning15.pdf, lysbilde 3–22]
- [Forelesning27.pdf, Løsning 2]
- [Forelesning28.pdf, Løsning 23]
- [26Kont_IMAx3012_LF.pdf, s. 4]
- [25Prove_IMAx3012_LF.pdf, s. 20]
- [Høst2025_IMAA3012_LF.pdf, s. 4–5]
