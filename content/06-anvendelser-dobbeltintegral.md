---
slug: 06-anvendelser-dobbeltintegral
title: Anvendelser av dobbeltintegral – areal, volum, gjennomsnittsverdi og flateareal av grafer
topic: multiple-integraler
exam_weight: medium
exam_weight_note: "Volum/areal inngår i langsvar på 3 av 4 sett (H2025 11d+13d volum, V2026-feb 12a volum, V2026-mai 12c areal av disk); flatearealformelen for grafer øves i F28 oppg. 36; gjennomsnitt som tyngdepunkt i H2025 11c"
builds_on: [01-vektorer-og-plan, 04-dobbeltintegral-rektangel, 05-generelle-omrader]
used_in:
  [
    07-polarkoordinater-dobbeltintegral,
    12-tyngdepunkt-og-treghetsmoment,
    16-flateintegraler,
  ]
sources:
  [
    "IMAX3012.pdf",
    "Forelesning2.pdf",
    "Forelesning28.pdf",
    "Formelark_Matte3.pdf",
    "Høst2025_IMAA3012_LF.pdf",
    "26KontFebruar_IMAx3012_LF.pdf",
  ]
---

## Pretest

**Q:** Hvordan finner du arealet av et område $D$ med et dobbeltintegral?
**A:** Du integrerer konstanten 1: $\text{Areal}=\iint_D1\,dA$. [IMAX3012.pdf, s. 27; Forelesning2.pdf, lysbilde 19]

**Q:** Hva er gjennomsnittsverdien til $f$ over $D$?
**A:** $\bar f=\dfrac{1}{\text{arealet til }D}\iint_D f\,dA$. [IMAX3012.pdf, s. 28, Def. 1.2]

**Q:** Kan arealet av flaten $z=f(x,y)$ over $D$ være mindre enn arealet av $D$?
**A:** Nei. Integranden $\sqrt{1+f_x^2+f_y^2}\ge1$. [Forelesning28.pdf, Løsning 36b]

## Mental model

Samme dobbeltintegral gir forskjellige ting avhengig av hva du integrerer. Integrerer du 1, summerer du bare små arealer og får arealet av $D$. Integrerer du en høyde $h(x,y)$, summerer du søyler og får et volum. [IMAX3012.pdf, s. 27; Formelark_Matte3.pdf, s. 3] Deler du integralet av $f$ på arealet, får du gjennomsnittsverdien, slik at et konstant $\bar f$ over hele $D$ gir samme integral. [IMAX3012.pdf, s. 28] For arealet av en skrå eller buet flate $z=f(x,y)$ er hver lille rute $\Delta A$ i $xy$-planet «strukket» til et parallellogram $\Delta S$ i tangentplanet. Det utspennes av $\mathbf{T}_1=\Delta x(\mathbf{i}+f_x\mathbf{k})$ og $\mathbf{T}_2=\Delta y(\mathbf{j}+f_y\mathbf{k})$, og arealet er lengden av kryssproduktet: $\sqrt{f_x^2+f_y^2+1}\,\Delta A$. [IMAX3012.pdf, s. 29–31] Jo brattere flaten er, jo større er strekkfaktoren.

## Concepts and definitions

- **Areal**: $\text{Areal}=\iint_D1\,dA$. For et y-enkelt område blir det $\int_a^b(g_2(x)-g_1(x))\,dx$. [IMAX3012.pdf, s. 27–28; Forelesning2.pdf, lysbilde 19]
- **Volum under graf**: $\text{Volum}=\iint_Dh(x,y)\,dA$, forutsatt $h\ge0$. Tilsvarende for $y=f(x,z)$ over $D$ i $xz$-planet og $x=f(y,z)$ over $D$ i $yz$-planet. [IMAX3012.pdf, s. 27; Formelark_Matte3.pdf, s. 3]
- **Orientert volum**: dobbeltintegraler måler egentlig _orientert_ volum, akkurat som $\int_a^bf\,dx$ måler orientert areal. [Formelark_Matte3.pdf, s. 3, fotnote]
- **Gjennomsnittsverdi**: $\bar f=\dfrac{\iint_Df\,dA}{\iint_DdA}$. [IMAX3012.pdf, s. 28, Def. 1.2; Forelesning2.pdf, lysbilde 20]
- **Tangentvektorer til en graf**: med $y=b$ fast er $\mathbf{t}_1=\mathbf{i}+f_x\mathbf{k}$, og med $x=a$ fast er $\mathbf{t}_2=\mathbf{j}+f_y\mathbf{k}$. [IMAX3012.pdf, s. 29–30]
- **Flateelement**: $\Delta S$ ligger i tangentplanet rett over $\Delta A=\Delta x\Delta y$, og arealet er $\|\mathbf{T}_1\times\mathbf{T}_2\|$. [IMAX3012.pdf, s. 30–31, Figur 1.6]
- **Arealelement for graf**: $dS=\sqrt{f_x^2+f_y^2+1}\,dA$. [Formelark_Matte3.pdf, s. 6]

## Visuals

- **Område mellom to parabler, med volum over** · plott [IMAX3012.pdf, s. 28, Eks. 1.5]
  - $y=x^2$ (nederst) og $y=8-x^2$ (øverst), som skjærer i $x=\pm2$. Skraver området og legg en vertikal strimmel fra $x^2$ til $8-x^2$. Eventuelt et 3D-innfelt med flaten $z=16xy+100$ over området.
- **Gjennomsnitt over trekant** · plott [IMAX3012.pdf, s. 28–29, Eks. 1.6; Forelesning2.pdf, lysbilde 21]
  - Trekanten med hjørner $(0,0)$, $(1,0)$, $(1,1)$, med tilfeldige punkter strødd inni og en vertikal strimmel $0\le y\le x$. Tekstboks: $\bar f=2/3$ for $f=x^2+y^2$.
- **Tangentlinje og helning** · kurveskisse [IMAX3012.pdf, s. 30, Figur 1.5]
  - Grafen $z=f(x)$, punktet $P=(a,f(a))$, tangentlinjen, en liten trekant med kateter $\Delta x$ og $\Delta z$, og vektoren $\mathbf{T}=\mathbf{i}+f'(a)\mathbf{k}$.
- **Flateelement $\Delta S$ over $\Delta A$** · 3D-diagram [IMAX3012.pdf, s. 31, Figur 1.6]
  - Det lille rektangelet $\Delta A=\Delta x\Delta y$ i $xy$-planet og parallellogrammet $\Delta S$ rett over i tangentplanet, utspent av $\mathbf{T}_1$ og $\mathbf{T}_2$. Normalen $\mathbf{n}=\mathbf{T}_1\times\mathbf{T}_2$ peker opp.
- **Planet $3x+2y+z=6$ i første oktant** · 3D-skisse [Forelesning2.pdf, lysbilde 23; IMAX3012.pdf, s. 31, Eks. 1.7]
  - Trekantflate med hjørner $(2,0,0)$, $(0,3,0)$, $(0,0,6)$, fargegradient rød–gul–blå og stiplede kanter. Projeksjonen ned på $xy$-planet er trekanten $0\le x\le2$, $0\le y\le3-\tfrac32x$.
- **Interactive plot**: arealet av grafen $z=k\,(2x+2y+1)$ over $[0,1]^2$. Slider: $k\in[0,2]$. Vis integranden $\sqrt{1+8k^2}$ (konstant) og arealet live. Verdier å treffe: $k=0\Rightarrow1$, $k=1\Rightarrow3$, $k=2\Rightarrow\sqrt{33}\approx5.74$. Poenget er at å doble $g$ _ikke_ dobler arealet. [Forelesning28.pdf, Oppgave/Løsning 36c–d]

## Equations

> GAP: notatene oppgir ingen enheter for dette temaet. Hvis $x,y,f$ har lengdeenhet, gir integralene areal og volum i fysisk forstand. [IMAX3012.pdf, s. 22]

### Areal av område

$$\text{Areal}=\iint_D dA=\int_a^b\big(g_2(x)-g_1(x)\big)\,dx\quad(\text{y-enkelt})$$
| Symbol | Meaning | Unit |
|---|---|---|
| $g_1,g_2$ | bunn- og toppkurve | — |
[IMAX3012.pdf, s. 27–28]

### Volum under graf

$$V=\iint_D h(x,y)\,dA,\qquad h\ge0$$
| Symbol | Meaning | Unit |
|---|---|---|
| $h(x,y)$ | høyde over $(x,y)$ | — |
| $D$ | grunnflate i $xy$-planet | — |
[IMAX3012.pdf, s. 27; Formelark_Matte3.pdf, s. 3]

### Gjennomsnittsverdi

$$\bar f=\frac{1}{\text{Areal}(D)}\iint_D f(x,y)\,dA$$
| Symbol | Meaning | Unit |
|---|---|---|
| $\bar f$ | gjennomsnittet av $f$ over $D$ | — |
[IMAX3012.pdf, s. 28, Def. 1.2]

### Arealet av en flate $z=f(x,y)$ (1.3)

$$S=\iint_D\sqrt{\left(\frac{\partial f}{\partial x}\right)^2+\left(\frac{\partial f}{\partial y}\right)^2+1}\;dA$$
| Symbol | Meaning | Unit |
|---|---|---|
| $f_x,f_y$ | partiellderiverte (helning i $x$- og $y$-retning) | — |
| $D$ | projeksjonen av flaten ned i $xy$-planet | — |
Krever at $f$ er deriverbar. Den samme formelen kommer ut av den generelle flatearealformelen med $\mathbf{r}=(x,y,f(x,y))$. [IMAX3012.pdf, s. 31, 72]

## Worked example

**Eks. 1.5: volumet under $z=16xy+100$ over området mellom $y=x^2$ og $y=8-x^2$** [IMAX3012.pdf, s. 28]

1. **Skjæringspunkter**: $8-x^2=x^2\iff x=\pm2$, så $-2\le x\le2$.
2. **Sett opp** som y-enkelt: $V=\int_{-2}^2\int_{x^2}^{8-x^2}(16xy+100)\,dy\,dx$.
3. **Indre integral**: $\big[8xy^2+100y\big]_{y=x^2}^{y=8-x^2}=512x-128x^3-200x^2+800$.
4. **Ytre integral**: $\big[256x^2-32x^4-\tfrac{200}{3}x^3+800x\big]_{-2}^{2}=\tfrac{6400}{3}$.

## Faded example

**Eks. 1.7: arealet av planet $3x+2y+z=6$ i første oktant** [IMAX3012.pdf, s. 31–32; Forelesning2.pdf, lysbilde 23]

1. **(try)** Skriv planet som $z=f(x,y)$ og finn $f_x,f_y$. _Svar: $z=6-3x-2y$, så $f_x=-3$ og $f_y=-2$._
2. **(try)** Finn området $D$, altså projeksjonen i $xy$-planet. _Svar: trekanten $0\le x\le2$, $0\le y\le-\tfrac32x+3$._
3. **(try)** Regn ut integranden. _Svar: $\sqrt{9+4+1}=\sqrt{14}$, som er konstant._
4. Da er $S=\sqrt{14}\cdot\text{Areal}(D)$.
5. **(try)** Regn ut arealet av $D$ og $S$. _Svar: $\tfrac12\cdot2\cdot3=3$, så $S=3\sqrt{14}$._

## Exam traps

- **Volum krever $f\ge0$**: ellers får du orientert volum. Bytter $f$ fortegn, må området deles og absoluttverdiene summeres. [IMAX3012.pdf, s. 22; Formelark_Matte3.pdf, s. 3]
- **«Dobbel høyde» gir ikke dobbelt flateareal**: $g\to2g$ gir integranden $\sqrt{1+4g_x^2+4g_y^2}\ne2\sqrt{1+g_x^2+g_y^2}$. Eksempel: $\sqrt{33}\ne6$. [Forelesning28.pdf, Løsning 36d]
- **Glemme «+1» under rottegnet**: uten den blir et horisontalt plan ($f_x=f_y=0$) til areal 0. [IMAX3012.pdf, s. 31; Forelesning28.pdf, Løsning 36b]
- **Gjennomsnitt uten å dele på arealet**: $\iint_Df\,dA$ alene er ikke gjennomsnittet. [IMAX3012.pdf, s. 28]
- **Volum via tverrsnitt kan være raskere**: H2025 13d regner paraboloidvolumet som $\int_0^3\pi(3-z)\,dz=\tfrac92\pi$ i stedet for et trippelintegral. [Høst2025_IMAA3012_LF.pdf, s. 13–14]

## Past exam tasks

- **H2025 task 11d**: volumet under flaten $z=\tfrac12r^2$ over polarboksen $[\sqrt3,2\sqrt2]\times[0,\pi]$, med `tplquad`, gir $\approx21.598$. [Høst2025_IMAA3012_LF.pdf, s. 9]
- **H2025 task 13d**: volumet av paraboloiden $z=3-r^2$ over $xy$-planet, $\tfrac92\pi$, brukt i Gauss. [Høst2025_IMAA3012_LF.pdf, s. 13–14]
- **H2025 task 11c**: $z$-koordinaten til tyngdepunktet til en flate som gjennomsnittsverdi $\tfrac1A\iint_SzdS$, med `dblquad`, gir $\approx2.832$. [Høst2025_IMAA3012_LF.pdf, s. 8–9]
- **V2026-feb task 12a**: volumet av kjeglen $\sqrt{x^2+y^2}\le z\le2$, $\tfrac83\pi$. [26KontFebruar_IMAx3012_LF.pdf, s. 15]
- Flatearealformelen (1.3) for grafer er ikke spurt direkte. Eksamen bruker den generelle parametriske formen (side 16).

## Test yourself

**Q:** Hva er gjennomsnittet av $f=x^2+y^2$ over trekanten med hjørner $(0,0)$, $(1,0)$, $(1,1)$?
**A:** $\bar f=2\int_0^1\int_0^x(x^2+y^2)\,dy\,dx=2\int_0^1\tfrac43x^3\,dx=\tfrac23$. [IMAX3012.pdf, s. 28–29, Eks. 1.6]

**Q:** Finn arealet av den delen av $z=2x+2y+1$ som ligger over $[0,1]^2$.
**A:** $g_x=g_y=2$, så integranden er $\sqrt{1+4+4}=3$ og arealet $3\cdot1=3$. [Forelesning28.pdf, Løsning 36c]

**Q:** Når er arealet av grafen lik arealet av $D$?
**A:** Når $g_x=g_y=0$ overalt, altså når flaten er et horisontalt plan $z=$ konstant. [Forelesning28.pdf, Løsning 36b]

**Q:** Utled $\|\mathbf{r}_x\times\mathbf{r}_y\|$ for $\mathbf{r}(x,y)=(x,y,g(x,y))$.
**A:** $\mathbf{r}_x=(1,0,g_x)$ og $\mathbf{r}_y=(0,1,g_y)$, så $\mathbf{r}_x\times\mathbf{r}_y=(-g_x,-g_y,1)$ med lengde $\sqrt{1+g_x^2+g_y^2}$. [Forelesning28.pdf, Løsning 36a]

## Sources

- [IMAX3012.pdf, s. 22, 27–32, 72]
- [Formelark_Matte3.pdf, s. 3, 6]
- [Forelesning2.pdf, lysbilde 19–23]
- [Forelesning28.pdf, Oppgave/Løsning 36]
- [Høst2025_IMAA3012_LF.pdf, s. 8–9, 13–14]
- [26KontFebruar_IMAx3012_LF.pdf, s. 15]
