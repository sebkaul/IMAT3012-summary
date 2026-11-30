---
slug: 09-trippelintegraler-kartesisk
title: Trippelintegraler i kartesiske koordinater – bokser og x/y/z-enkle områder
topic: multiple-integraler
exam_weight: high
exam_weight_note: "Direkte iterert trippelintegral i H2025 5; volum over boks via Gauss i Prøve 2025 10; lese av kartesisk område før konvertering i V2026-mai 11b–c; F27 oppg. 1, 12 og F28 oppg. 21, 31"
builds_on: [04-dobbeltintegral-rektangel, 05-generelle-omrader]
used_in:
  [
    10-sylinderkoordinater,
    11-kulekoordinater,
    12-tyngdepunkt-og-treghetsmoment,
    13-numerisk-integrasjon,
    24-divergenssetningen,
  ]
sources:
  [
    "IMAX3012.pdf",
    "Forelesning5.pdf",
    "Forelesning27.pdf",
    "Forelesning28.pdf",
    "Høst2025_IMAA3012_LF.pdf",
    "26Kont_IMAx3012_LF.pdf",
    "25Prove_IMAx3012_LF.pdf",
  ]
---

## Pretest

**Q:** Hva er volumet av et område $E\subseteq\mathbb{R}^3$ som trippelintegral?
**A:** $V=\iiint_E1\,dV$. [IMAX3012.pdf, s. 45; Forelesning5.pdf, lysbilde 13]

**Q:** Hva betyr det at et område er z-enkelt?
**A:** $(x,y)$ ligger i et område $D$ i $xy$-planet, og $z$ går fra en bunnflate $u_1(x,y)$ til en toppflate $u_2(x,y)$. [IMAX3012.pdf, s. 43, Def. 1.7]

**Q:** Gir $\int_0^1\int_0^x\int_0^yf\,dx\,dy\,dz$ mening?
**A:** Nei. Etter det innerste $x$-integralet er $x$ borte, men den midterste grensen refererer fortsatt til $x$. [Forelesning28.pdf, Løsning 21d]

## Mental model

Et trippelintegral er den samme Riemannsum-ideen én dimensjon høyere: små bokser $\Delta x\Delta y\Delta z$ ganget med $f$ og summert. [IMAX3012.pdf, s. 42; Forelesning5.pdf, lysbilde 3] Over en boks er grensene konstante, og rekkefølgen kan velges fritt (Fubini). [IMAX3012.pdf, s. 42, Def. 1.6] For generelle områder tenker du «gulv og tak». For hvert punkt $(x,y)$ i skyggen $D$ i $xy$-planet går $z$ fra bunnflaten til toppflaten. Deretter beskriver du $D$ som et vanlig y- eller x-enkelt område. [IMAX3012.pdf, s. 43–45; Forelesning5.pdf, lysbilde 7–8] Grensene kan da avhenge av alle variabler som integreres lenger ute, mens de ytterste grensene alltid er tall. [Forelesning28.pdf, Løsning 21d] Med integrand 1 får du volum, og med en tetthet får du masse. [IMAX3012.pdf, s. 45]

## Concepts and definitions

- **Trippelintegral**: $\iiint_Ef\,dV:=\lim\sum_i\sum_j\sum_kf(x^*_{ijk},y^*_{ijk},z^*_{ijk})\Delta x\Delta y\Delta z$. [IMAX3012.pdf, s. 42; Forelesning5.pdf, lysbilde 3]
- **Boks**: for $B=[a,b]\times[c,d]\times[r,s]$ er $\iiint_Bf\,dV=\int_r^s\int_c^d\int_a^bf\,dx\,dy\,dz$, og rekkefølgen er fri. [IMAX3012.pdf, s. 42, Def. 1.6; Forelesning5.pdf, lysbilde 4]
- **z-enkelt område**: $E=\{(x,y,z)\mid(x,y)\in D,\ u_1(x,y)\le z\le u_2(x,y)\}$, med $\iiint_Ef\,dV=\iint_D\Big[\int_{u_1}^{u_2}f\,dz\Big]dA$. [IMAX3012.pdf, s. 43, Def. 1.7]
- **x-enkelt / y-enkelt område**: tilsvarende med $(y,z)\in D$ og $u_1(y,z)\le x\le u_2(y,z)$, eller $(x,z)\in D$ og $u_1(x,z)\le y\le u_2(x,z)$. [IMAX3012.pdf, s. 44, Def. 1.8; Forelesning5.pdf, lysbilde 10]
- **Terminologi**: andre kilder sier Type 1/2/3 (Type I/II/III). [IMAX3012.pdf, s. 43, fotnote]
- **Full kjede av variable grenser**: når $D$ er y-enkelt, er $E=\{a\le x\le b,\ g_1(x)\le y\le g_2(x),\ u_1(x,y)\le z\le u_2(x,y)\}$. [IMAX3012.pdf, s. 45; Forelesning5.pdf, lysbilde 8]
- **Snittmetoden**: for fast $x$ er snittet $T(x)$ et 2D-område, og $\iint_{T(x)}f\,dA$ er en funksjon av $x$ som så integreres. I praksis gjøres alt i ett trinn. [IMAX3012.pdf, s. 43–44]

> Merk: eksempelnummereringen i forelesningen er forskjøvet med 1 i forhold til notatene. Notatenes Eks. 1.18 (boks) er forelesningens Eks. 1.19, og notatenes Eks. 1.19 (tetraeder) er forelesningens Eks. 1.20. [IMAX3012.pdf, s. 42–43; Forelesning5.pdf, lysbilde 5, 9]

## Visuals

- **Tetraederet og snittet $T(x)$** · 3D-diagram [IMAX3012.pdf, s. 43, Eks. 1.19; Forelesning5.pdf, lysbilde 9]
  - Tetraederet med hjørner $(0,0,0)$, $(1,0,0)$, $(0,1,0)$, $(0,0,1)$. Toppflaten $z=1-x-y$, bunnlinjen $y=1-x$ i $z=0$, og en skravert trekant $T(x)$ i et plan normalt på $x$-aksen.
- **Gulv-og-tak for z-enkelt område** · tverrsnitt [IMAX3012.pdf, s. 45; Forelesning5.pdf, lysbilde 8]
  - Et legeme med bunnflate $z=u_1(x,y)$ og toppflate $z=u_2(x,y)$, en vertikal pil fra gulv til tak, og skyggen $D$ projisert ned i $xy$-planet med grensene $x=a$, $x=b$, $y=g_1(x)$, $y=g_2(x)$.
- **Paraboloid langs y-aksen** · 3D-plott [Forelesning5.pdf, lysbilde 12; IMAX3012.pdf, s. 45, Eks. 1.20]
  - Det faste legemet mellom $y=2x^2+2z^2$ og planet $y=8$, med akser $x,z\in[-2,2]$, $y\in[0,8]$. Fremhev at det er y-enkelt med skygge $x^2+z^2\le4$ i $xz$-planet.
- **Seks like områder i enhetskuben** · 3D-diagram [Forelesning28.pdf, Løsning 21b]
  - Enhetskuben $[0,1]^3$ delt etter rekkefølgen av koordinatene. Fremhev området $0\le z\le y\le x\le1$ og merk det $\text{vol}=1/6$.
- **Interactive plot**: snittmetoden for $\iiint_Ty\,dV$ over tetraederet. Slider: $x\in[0,1]$. Vis trekanten $T(x)$: $0\le y\le1-x$, $0\le z\le1-x-y$, og verdien av snittintegralet $\tfrac16(1-x)^3$, med den akkumulerte sum som nærmer seg $\tfrac1{24}$. [IMAX3012.pdf, s. 43–44]

## Equations

> GAP: kursmaterialet oppgir ingen enheter for trippelintegraler generelt. Enhetskolonnen står derfor som «—».

### Trippelintegral over boks

$$\iiint_B f\,dV=\int_r^s\int_c^d\int_a^b f(x,y,z)\,dx\,dy\,dz$$
| Symbol | Meaning | Unit |
|---|---|---|
| $B=[a,b]\times[c,d]\times[r,s]$ | boks | — |
Rekkefølgen kan velges fritt. [IMAX3012.pdf, s. 42]

### z-enkelt område med y-enkel skygge

$$\iiint_E f\,dV=\int_a^b\int_{g_1(x)}^{g_2(x)}\int_{u_1(x,y)}^{u_2(x,y)}f(x,y,z)\,dz\,dy\,dx$$
| Symbol | Meaning | Unit |
|---|---|---|
| $u_1,u_2$ | bunn- og toppflate | — |
| $g_1,g_2$ | randkurver for skyggen $D$ | — |
| $a,b$ | konstante $x$-grenser | — |
[IMAX3012.pdf, s. 45]

### Volum

$$V=\iiint_E 1\,dV$$
| Symbol | Meaning | Unit |
|---|---|---|
| $E$ | området | — |
[IMAX3012.pdf, s. 45]

## Worked example

**Eks. 1.19: $\iiint_Ty\,dV$, $T$ = tetraederet med hjørner $(0,0,0)$, $(1,0,0)$, $(0,1,0)$, $(0,0,1)$** [IMAX3012.pdf, s. 43–44]

1. **Gulv og tak**: $0\le z\le1-x-y$. **Skygge**: trekanten $0\le x\le1$, $0\le y\le1-x$.
2. **Snittintegral for fast $x$**: $\int_0^{1-x}\int_0^{1-x-y}y\,dz\,dy=\int_0^{1-x}y(1-x-y)\,dy$.
3. Regn ut: $(1-x)\tfrac12(1-x)^2-\tfrac13(1-x)^3=\tfrac16(1-x)^3$.
4. **Ytre integral**: $\int_0^1\tfrac16(1-x)^3\,dx=\tfrac16\cdot\tfrac14=\tfrac1{24}$.

## Faded example

**Forelesning 27 oppg. 12: tetraederet $T$ i første oktant under $x+2y+z=2$** [Forelesning27.pdf, Oppgave/Løsning 12]

1. **(try)** Hva er gulv og tak for $z$? _Svar: $0\le z\le2-x-2y$._
2. **(try)** Hva er skyggen i $xy$-planet? _Svar: trekanten $x+2y\le2$, altså $0\le x\le2$, $0\le y\le\tfrac{2-x}2$._
3. Sett opp: $\iiint_Tf\,dV=\int_0^2\int_0^{(2-x)/2}\int_0^{2-x-2y}f\,dz\,dy\,dx$.
4. **(try)** Med $f=1$: regn ut det midterste integralet. _Svar: $\int_0^{(2-x)/2}(2-x-2y)\,dy=\tfrac{(2-x)^2}{4}$._
5. **(try)** Regn ut volumet. _Svar: $\int_0^2\tfrac{(2-x)^2}{4}\,dx=\tfrac23$._
6. **Kontroll**: med akseavsnitt 2, 1, 2 er $V=\tfrac16\cdot2\cdot1\cdot2=\tfrac23$. ✓

## Exam traps

- **Grenser som avhenger av en variabel som allerede er integrert bort**: gir en funksjon i stedet for et tall. Regel: de ytterste grensene er konstanter. [Forelesning28.pdf, Løsning 21d]
- **Feil rekkefølge ved omskriving**: for $0\le z\le y\le x\le1$ med $z$ ytterst blir det $\int_0^1\int_z^1\int_y^1f\,dx\,dy\,dz$. Les kjeden baklengs. [Forelesning28.pdf, Løsning 21c]
- **Symmetri sparer regning**: over enhetskulen er $\iiint xy^2\,dV=0$ fordi integranden er odde i $x$ og området er symmetrisk. Både området og integranden må være symmetriske. [Forelesning28.pdf, Løsning 31]
- **Velg riktig «enkel»-retning**: legemet mellom $y=2x^2+2z^2$ og $y=8$ er naturlig y-enkelt, ikke z-enkelt. [IMAX3012.pdf, s. 45, Eks. 1.20; Forelesning5.pdf, lysbilde 12]
- **Tegn skyggen**: oppgaver ber om skisse av integrasjonsområdet før omskriving. [26Kont_IMAx3012_LF.pdf, s. 7–8]

## Past exam tasks

- **H2025 task 5**: $\int_0^2\int_0^x\int_0^{x+y}8e^{x+y+z}\,dz\,dy\,dx=e^8-6e^4+8e^2-3$, alternativ (f). [Høst2025_IMAA3012_LF.pdf, s. 3]
- **Prøve 2025 task 10**: med Gauss blir fluksen ut av boksen $[0,5]\times[0,5]\times[0,3]$ et trippelintegral av $\nabla\cdot\mathbf{F}=3$ over boksen, altså $3\cdot5\cdot5\cdot3=225$. [25Prove_IMAx3012_LF.pdf, s. 21]
- **V2026-mai task 11b–c**: les av området fra kartesiske grenser (kvartkule og tetraeder $x+y+z\le1$) før bytte til kulekoordinater (se side 11). [26Kont_IMAx3012_LF.pdf, s. 7–9]

## Test yourself

**Q:** Regn ut $\int_0^1\int_0^x\int_0^{x+y}2z\,dz\,dy\,dx$.
**A:** Innerst $(x+y)^2$, så $\tfrac73x^3$, ytterst $\tfrac7{12}$. [Forelesning27.pdf, Løsning 1]

**Q:** Hva er volumet av $E:\ 0\le z\le y\le x\le1$, uten å integrere?
**A:** $\tfrac16$. Enhetskuben deles i $3!=6$ like store områder etter rekkefølgen av koordinatene. [Forelesning28.pdf, Løsning 21b]

**Q:** Skriv $I=\int_0^1\int_0^x\int_0^yf\,dz\,dy\,dx$ med rekkefølgen $dx\,dy\,dz$.
**A:** $\int_0^1\int_z^1\int_y^1f\,dx\,dy\,dz$. [Forelesning28.pdf, Løsning 21c]

**Q:** Regn ut $\iiint_B8xyz\,dV$ for $B=[2,3]\times[1,2]\times[0,1]$.
**A:** $15$. [IMAX3012.pdf, s. 42–43, Eks. 1.18]

**Q:** Hvilket av $\iiint_Bx^2$, $\iiint_B(1+z)$, $\iiint_B|xy|$ og $\iiint_Bxy^2$ er 0 når $B$ er enhetskulen?
**A:** $\iiint_Bxy^2\,dV$, som er odde i $x$. [Forelesning28.pdf, Løsning 31]

## Sources

- [IMAX3012.pdf, s. 42–45]
- [Forelesning5.pdf, lysbilde 3–14]
- [Forelesning27.pdf, Oppgave/Løsning 1, 12]
- [Forelesning28.pdf, Oppgave/Løsning 21, 31]
- [Høst2025_IMAA3012_LF.pdf, s. 3]
- [26Kont_IMAx3012_LF.pdf, s. 7–9]
- [25Prove_IMAx3012_LF.pdf, s. 21]
