---
slug: 12-tyngdepunkt-og-treghetsmoment
title: Masse, tyngdepunkt (sentroide) og treghetsmoment
topic: multiple-integraler
exam_weight: high
exam_weight_note: "På alle 4 sett: V2026-mai 2 (tyngdepunkt av plant område), Prøve 2025 8 (masse og z̄ for legeme), H2025 11c (z̄ for flate), V2026-feb 13c (treghetsmoment av flate); F27 oppg. 11 og F28 oppg. 29"
builds_on:
  [
    06-anvendelser-dobbeltintegral,
    07-polarkoordinater-dobbeltintegral,
    09-trippelintegraler-kartesisk,
    10-sylinderkoordinater,
    11-kulekoordinater,
  ]
used_in: [16-flateintegraler]
sources:
  [
    "IMAX3012.pdf",
    "Forelesning5.pdf",
    "Forelesning7.pdf",
    "Forelesning27.pdf",
    "Forelesning28.pdf",
    "26Kont_IMAx3012_LF.pdf",
    "25Prove_IMAx3012_LF.pdf",
    "Høst2025_IMAA3012_LF.pdf",
    "26KontFebruar_IMAx3012_LF.pdf",
  ]
---

## Pretest

**Q:** Hva er $\hat x$ for et legeme med tetthet $\delta$ i området $R$?
**A:** $\hat x=\dfrac1m\iiint_Rx\,\delta\,dV$, der $m=\iiint_R\delta\,dV$. [IMAX3012.pdf, s. 46, Def. 1.9]

**Q:** Et område er symmetrisk om $y$-aksen og har konstant tetthet. Hva er $\bar x$?
**A:** $\bar x=0$. [Forelesning27.pdf, Løsning 11; Forelesning28.pdf, Løsning 29]

**Q:** Hva er treghetsmomentet om $z$-aksen?
**A:** $I=\iiint_R(x^2+y^2)\,\delta\,dV$, fordi $x^2+y^2$ er kvadratet av avstanden til aksen. [IMAX3012.pdf, s. 57, Eks. 1.30]

## Mental model

Tyngdepunktet er punktet der legemet kan støttes uten å rotere i et konstant tyngdefelt. Momentene om de tre koordinatplanene gjennom det er null. [IMAX3012.pdf, s. 45–46; Forelesning5.pdf, lysbilde 16] I praksis er hver koordinat et _vektet gjennomsnitt_: $\hat x$ er gjennomsnittet av $x$ veid med massetettheten. Er tettheten konstant, kanselleres den, og tyngdepunktet blir en ren geometrisk egenskap, sentroiden. [IMAX3012.pdf, s. 46; Forelesning5.pdf, lysbilde 21] Symmetri er det sterkeste verktøyet. Er området _og_ tettheten symmetriske om en akse, ligger tyngdepunktet på aksen uten regning. [25Prove_IMAx3012_LF.pdf, s. 19; Forelesning28.pdf, Løsning 29] Treghetsmomentet er «massen for rotasjon». Det veier hvert masseelement med kvadratet av avstanden til aksen, fordi rotasjonsenergien er $\tfrac12I\Omega^2$, analogt med $\tfrac12mv^2$. [IMAX3012.pdf, s. 57; Forelesning7.pdf, lysbilde 4–5]

## Concepts and definitions

- **Masseelement og masse**: $dm=\delta(x,y,z)\,dV$ og $m=\iiint_R\delta\,dV$. [IMAX3012.pdf, s. 45; Forelesning5.pdf, lysbilde 17]
- **Moment om planet $x=x_0$**: $M_{x=x_0}=\iiint_R(x-x_0)\delta\,dV=M_{x=0}-x_0m$, og tilsvarende for $y$ og $z$. [IMAX3012.pdf, s. 46]
- **Tyngdepunkt**: punktet $(\hat x,\hat y,\hat z)$ der $M_{x=\hat x}=M_{y=\hat y}=M_{z=\hat z}=0$. [IMAX3012.pdf, s. 46, Def. 1.9]
- **Vektorform**: $\hat{\mathbf{r}}=\dfrac1m\iiint_R\delta\,\mathbf{r}\,dV$, regnet komponentvis. [IMAX3012.pdf, s. 46; Forelesning5.pdf, lysbilde 19]
- **Sentroide**: tyngdepunktet når $\delta$ er konstant. [IMAX3012.pdf, s. 46–47; Forelesning5.pdf, lysbilde 21]
- **Lavere dimensjon**: tilsvarende med arealtetthet og dobbeltintegral (plate), eller linjetetthet og vanlig integral, for eksempel $\bar x=\tfrac1A\iint_Dx\,dA$. [IMAX3012.pdf, s. 46; 26Kont_IMAx3012_LF.pdf, s. 1]
- **Treghetsmoment om akse $L$**: $I=\iiint_RD^2\delta\,dV$, der $D$ er avstanden til $L$. [IMAX3012.pdf, s. 57; Forelesning7.pdf, lysbilde 5]
- **Treghetsradius**: $\bar D=\big(\tfrac1m\iiint_RD^2\delta\,dV\big)^{1/2}$, slik at $m\bar D^2=I$. [IMAX3012.pdf, s. 57]
- **Tyngdepunkt utenfor legemet**: tyngdepunktet kan ligge i et hull. Halvringen $1\le r\le2$, $0\le\theta\le\pi$ har det i $(0,\tfrac{28}{9\pi})\approx(0,0.99)$. [Forelesning28.pdf, Løsning 29 (b)]

## Visuals

- **Område mellom to parabler med tyngdepunkt** · plott [26Kont_IMAx3012_LF.pdf, s. 1–2]
  - $y=x^2$ og $x=y^2$ mellom $(0,0)$ og $(1,1)$, med området skravert og en vertikal strimmel $x^2\le y\le\sqrt x$. Tyngdepunktet $(\tfrac9{20},\tfrac9{20})$ er markert på diagonalen $y=x$, og symmetrien om $y=x$ fremhevet.
- **Parabelområde med tyngdepunkt over midten** · plott [Forelesning27.pdf, Løsning 11]
  - Området mellom $y=x^2$ og $y=4$ med tyngdepunktet $(0,\tfrac{12}5)$, som ligger over $y=2$ fordi området er bredest øverst.
- **Legeme med tyngdepunkt** · 3D-plott [25Prove_IMAx3012_LF.pdf, s. 17, Figur 4]
  - Kjegle $z=r$ og paraboloide $z=9-r^2$, med $\bar z\approx4.11$ markert på $z$-aksen.
- **Treghetsmoment: kule minus sylinder** · tverrsnitt [IMAX3012.pdf, s. 57–58, Eks. 1.30; Forelesning7.pdf, lysbilde 6]
  - Tverrsnitt i $xz$-planet: kulen med radius $2a$ og sylinderen med radius $a$ fjernet. Skraver området og marker avstanden $D=r$ til $z$-aksen for ett punkt.
- **Interactive plot**: tyngdepunktet til platen $D=[-1,1]\times[0,1]$ med tetthet $\delta=1+c\,x$. Slider: $c\in[0,1]$. Vis massefordelingen som fargeskala og $\bar x=\tfrac{\iint x(1+cx)\,dA}{\iint(1+cx)\,dA}$ live. $c=0$ gir $\bar x=0$, og $c=1$ gir $\bar x=\tfrac13$, som er moteksempelet i kilden. [Forelesning28.pdf, Løsning 29 (a)]

## Equations

> GAP: kursmaterialet oppgir enhet bare for tettheten δ, som masseenhet per volumenhet, uten konkrete SI-enheter.

### Masse

$$m=\iiint_R\delta(x,y,z)\,dV$$
| Symbol | Meaning | Unit |
|---|---|---|
| $\delta$ | massetetthet | masse per volumenhet |
| $R$ | området legemet fyller | — |
[IMAX3012.pdf, s. 45–46]

### Tyngdepunkt (Def. 1.9)

$$\hat x=\frac1m\iiint_Rx\,\delta\,dV,\quad\hat y=\frac1m\iiint_Ry\,\delta\,dV,\quad\hat z=\frac1m\iiint_Rz\,\delta\,dV$$
| Symbol | Meaning | Unit |
|---|---|---|
| $(\hat x,\hat y,\hat z)$ | tyngdepunktet | — |
| $m$ | total masse | — |
For en plate: $\bar x=\tfrac1A\iint_Dx\,dA$ og $\bar y=\tfrac1A\iint_Dy\,dA$ når $\delta$ er konstant. [IMAX3012.pdf, s. 46; 26Kont_IMAx3012_LF.pdf, s. 1]

### Treghetsmoment og treghetsradius

$$I=\iiint_RD^2\,\delta\,dV,\qquad KE=\tfrac12I\Omega^2,\qquad \bar D=\sqrt{I/m}$$
| Symbol | Meaning | Unit |
|---|---|---|
| $D$ | avstand fra masseelementet til rotasjonsaksen $L$ | — |
| $\Omega$ | vinkelhastighet | radianer per tidsenhet |
| $KE$ | kinetisk energi | — |
Om $z$-aksen er $D^2=x^2+y^2$, og om $y$-aksen $D^2=x^2+z^2$. [IMAX3012.pdf, s. 57; Forelesning7.pdf, lysbilde 4–5; 26KontFebruar_IMAx3012_LF.pdf, s. 16]

## Worked example

**V2026-mai oppgave 2: tyngdepunktet til området mellom $x=y^2$ og $y=x^2$** [26Kont_IMAx3012_LF.pdf, s. 1–2]

1. **Skjæringspunkter**: $(0,0)$ og $(1,1)$. Som y-enkelt område: $0\le x\le1$, $x^2\le y\le\sqrt x$.
2. **Areal**: $A=\int_0^1(\sqrt x-x^2)\,dx=\big[\tfrac23x^{3/2}-\tfrac13x^3\big]_0^1=\tfrac13$.
3. **$\bar x$**: $3\int_0^1x(\sqrt x-x^2)\,dx=3\big[\tfrac25x^{5/2}-\tfrac14x^4\big]_0^1=\tfrac9{20}$.
4. **$\bar y$ uten regning**: området er symmetrisk om $y=x$, så $\bar y=\bar x=\tfrac9{20}$. Bare alternativ (f) har $\tfrac9{20}$ som første koordinat.
5. **Svar**: $(\tfrac9{20},\tfrac9{20})$.

## Faded example

**Forelesning 27 oppg. 11: tyngdepunktet til området mellom $y=x^2$ og $y=4$** [Forelesning27.pdf, Oppgave/Løsning 11]

1. **(try)** Hva er $\bar x$, og hvorfor? _Svar: $0$. Området er symmetrisk om $y$-aksen._
2. **(try)** Regn ut arealet. _Svar: $A=\int_{-2}^2(4-x^2)\,dx=\tfrac{32}3$._
3. **(try)** Regn ut $\iint y\,dA$. _Svar: $\int_{-2}^2\int_{x^2}^4y\,dy\,dx=\int_{-2}^2\tfrac{16-x^4}2\,dx=\tfrac{128}5$._
4. **(try)** Finn $\bar y$. _Svar: $\tfrac{128/5}{32/3}=\tfrac{12}5$._
5. Sjekk av rimelighet: $\bar y>2$ fordi området er bredest øverst.

## Exam traps

- **Glemme å dele på massen eller arealet**: $\iint x\,dA$ alene er momentet, ikke koordinaten. [IMAX3012.pdf, s. 46]
- **Symmetri krever også symmetrisk tetthet**: $D=[-1,1]\times[0,1]$ med $\delta=1+x$ gir $\bar x=\tfrac13\ne0$. Symmetri om $y$-aksen sier noe om $\bar x$, ikke om $\bar y$. [Forelesning28.pdf, Løsning 29]
- **Tyngdepunktet kan ligge utenfor området**, for eksempel i hullet i en halvring. [Forelesning28.pdf, Løsning 29 (b)]
- **Riktig avstand i treghetsmomentet**: om $y$-aksen er $D^2=x^2+z^2$, ikke $x^2+y^2$. [26KontFebruar_IMAx3012_LF.pdf, s. 16]
- **Tyngdepunkt av en _flate_**: bruk $dS$, ikke $dA$. I H2025 11c er $\bar z=\tfrac1A\iint_Sz\,dS$ med $dS=\|\mathbf{N}\|\,du\,dv$. [Høst2025_IMAA3012_LF.pdf, s. 8–9]
- **Bruk eliminasjon i flervalg**: i V2026-mai 2 holder det å regne én koordinat. [26Kont_IMAx3012_LF.pdf, s. 2]

## Past exam tasks

- **V2026-mai task 2**: sentroiden til området mellom $x=y^2$ og $y=x^2$, svar $(\tfrac9{20},\tfrac9{20})$. [26Kont_IMAx3012_LF.pdf, s. 1–2]
- **Prøve 2025 task 8a–c**: masse $m=\tfrac\pi{12}(541-37\sqrt{37})$, $\bar z=\tfrac{458+37\sqrt{37}}{166}\approx4.11$, og $\bar x=\bar y=0$ ved symmetri. [25Prove_IMAx3012_LF.pdf, s. 16–19]
- **H2025 task 11c**: $z$-koordinaten til tyngdepunktet av en parametrisk flate med `dblquad`, $\approx2.832$. [Høst2025_IMAA3012_LF.pdf, s. 8–9]
- **V2026-feb task 13c**: treghetsmoment om $y$-aksen for en flate, $\iint_S(x^2+z^2)\,dS$, med `dblquad`, $\approx56.3476$. [26KontFebruar_IMAx3012_LF.pdf, s. 16–17]

## Test yourself

**Q:** Hva er sentroiden til tetraederet mellom koordinatplanene og $x+y+z=1$?
**A:** $m=V=\tfrac16$ og $\hat y=6\iiint_Ty\,dV=6\cdot\tfrac1{24}=\tfrac14$. Symmetri gir $(\tfrac14,\tfrac14,\tfrac14)$. [IMAX3012.pdf, s. 47, Eks. 1.21]

**Q:** Platen $D$ er symmetrisk om $y$-aksen. Når er $\bar x=0$?
**A:** Når $\delta(-x,y)=\delta(x,y)$. Da er $x\delta$ odde i $x$, og bidragene kansellerer. [Forelesning28.pdf, Løsning 29]

**Q:** Hvorfor er treghetsmomentet om $z$-aksen $\iiint(x^2+y^2)\delta\,dV$?
**A:** $x^2+y^2=D^2$ er kvadratet av avstanden til $z$-aksen, og $I=\iiint D^2\delta\,dV$. [IMAX3012.pdf, s. 57]

**Q:** Regn ut $I_z$ for $\delta\equiv1$ inne i kulen $x^2+y^2+z^2=4a^2$ og utenfor sylinderen $x^2+y^2=a^2$.
**A:** I sylinderkoordinater: $I=2\int_0^{2\pi}\int_a^{2a}\int_0^{\sqrt{4a^2-r^2}}r^2\cdot r\,dz\,dr\,d\theta=4\pi\int_a^{2a}r^3\sqrt{4a^2-r^2}\,dr=\tfrac{44}5\sqrt3\,\pi a^5$. [IMAX3012.pdf, s. 57–58]

## Sources

- [IMAX3012.pdf, s. 45–47, 57–58]
- [Forelesning5.pdf, lysbilde 15–22]
- [Forelesning7.pdf, lysbilde 3–6]
- [Forelesning27.pdf, Oppgave/Løsning 11]
- [Forelesning28.pdf, Løsning 29]
- [26Kont_IMAx3012_LF.pdf, s. 1–2]
- [25Prove_IMAx3012_LF.pdf, s. 16–19]
- [Høst2025_IMAA3012_LF.pdf, s. 8–9]
- [26KontFebruar_IMAx3012_LF.pdf, s. 16–17]
