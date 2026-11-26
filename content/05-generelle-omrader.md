---
slug: 05-generelle-omrader
title: Dobbeltintegral over generelle områder – y-enkle/x-enkle områder og bytte av integrasjonsrekkefølge
topic: multiple-integraler
exam_weight: high
exam_weight_note: "Grenser/bytte av rekkefølge på 3 av 4 sett: Prøve 2025 2 (x-enkelt), V2026-mai 11a (bytt dx og dy), V2026-feb 2 (variable grenser); også F27 oppg. 8, 19 og F28 oppg. 28, 37"
builds_on: [04-dobbeltintegral-rektangel]
used_in:
  [
    06-anvendelser-dobbeltintegral,
    07-polarkoordinater-dobbeltintegral,
    09-trippelintegraler-kartesisk,
    22-greens-teorem,
  ]
sources:
  [
    "IMAX3012.pdf",
    "Forelesning2.pdf",
    "Forelesning27.pdf",
    "Forelesning28.pdf",
    "25Prove_IMAx3012_LF.pdf",
    "26Kont_IMAx3012_LF.pdf",
    "26KontFebruar_IMAx3012_LF.pdf",
  ]
---

## Pretest

**Q:** I et iterert integral, hvilket integral får de variable grensene?
**A:** Alltid det indre. [IMAX3012.pdf, s. 25; Forelesning2.pdf, lysbilde 14]

**Q:** Hva er forskjellen på et y-enkelt og et x-enkelt område?
**A:** Et y-enkelt område har $a\le x\le b$ og $g_1(x)\le y\le g_2(x)$ (vertikale snitt). Et x-enkelt område har $c\le y\le d$ og $h_1(y)\le x\le h_2(y)$ (horisontale snitt). [IMAX3012.pdf, s. 25]

**Q:** Kan du bytte integrasjonsrekkefølge uten å endre grensene når området ikke er et rektangel?
**A:** Nei. Du må beskrive det samme området «fra den andre siden», med randkurvene løst for den andre variabelen. [Forelesning28.pdf, Løsning 28d]

## Mental model

Et ikke-rektangulært område besg toppkurve | — |
[IMAX3012.pdf, s. 25]

### Integral over x-enkelt område

$$\iint_D f\,dA=\int_c^d\int_{h_1(y)}^{h_2(y)}f(x,y)\,dx\,dy$$
| Symbol | Meaning | Unit |
|---|---|---|
| $c,d$ | konstante $y$-grenser | — |
| $h_1(y),h_2(y)$ | venstre og høyre kurve | — |
[IMAX3012.pdf, s. 25]

### Bytte av integrasjonsrekkefølge (notatenes eksempel)

$$\int_0^3\int_{x^2}^9x^3e^{y^3}\,dy\,dx=\int_0^9\int_0^{\sqrt y}x^3e^{y^3}\,dx\,dy$$
| Symbol | Meaning | Unit |
|---|---|---|
| $y=x^2$ | randkurve, løst for $x$: $x=\sqrt y$ | — |
Høyresiden kan regnes ut fordi $x^3$ har en antiderivert. $e^{y^3}$ har ingen i $y$. [IMAX3012.pdf, s. 26; Forelesning2.pdf, lysbilde 17]

### Additivitet over regulært domene

$$\iint_D f\,dA=\sum_{i=1}^n\iint_{D_i}f\,dA,\qquad D=D_1\cup\dots\cup D_n$$
| Symbol | Meaning | Unit |
|---|---|---|
| $D_i$ | ikke-overlappende delområder, hver x- og y-enkel | — |
[IMAX3012.pdf, s. 26]

## Worked example

**V2026-mai oppgave 11a: bytt rekkefølge i $\int_{-1}^1\int_{x^2}^21\,dy\,dx$** [26Kont_IMAx3012_LF.pdf, s. 7–8]

1. **Les av området**: $-1\le x\le1$, og for hver $x$ går $y$ fra parabelen $y=x^2$ opp til linjen $y=2$.
2. **Tegn**: området ligger mellom parabelen og $y=2$, avskåret av de vertikale linjene $x=\pm1$. Parabelen treffer $x=\pm1$ i $y=1$.
3. **Løs randkurvene for $x$**: $y=x^2\iff x=\pm\sqrt y$.
4. **Del i to bånd**:
   - For $0\le y\le1$ begrenses $x$ av parabelen: $-\sqrt y\le x\le\sqrt y$.
   - For $1\le y\le2$ begrenses $x$ av de vertikale linjene: $-1\le x\le1$.
5. **Svar**:
   $$\int_0^1\int_{-\sqrt y}^{\sqrt y}1\,dx\,dy+\int_1^2\int_{-1}^11\,dx\,dy$$

## Faded example

**Forelesning 27 oppg. 19: $I=\int_0^2\int_{y/2}^1e^{x^2}\,dx\,dy$** [Forelesning27.pdf, Oppgave/Løsning 19]

1. **(try)** Beskriv og skisser området. _Svar: $0\le y\le2$ og $\tfrac y2\le x\le1$. Det er trekanten med hjørner $(0,0)$, $(1,0)$ og $(1,2)$._
2. Hvorfor bytte? $e^{x^2}$ har ingen elementær antiderivert i $x$.
3. **(try)** Skriv området med $x$ ytterst. _Svar: $0\le x\le1$ og $0\le y\le2x$._
4. **(try)** Regn ut det indre integralet. _Svar: $\int_0^{2x}e^{x^2}\,dy=2xe^{x^2}$._
5. **(try)** Regn ut det ytre integralet. _Svar: $\int_0^12xe^{x^2}\,dx=\big[e^{x^2}\big]_0^1=e-1$._

## Exam traps

- **Variabel grense i det ytre integralet**: $\int_0^1\int_x^{x^2}f\,dx\,dy$ gir ikke mening, fordi den indre grensen avhenger av $x$, som integreres innerst. Svaret ville blitt en funksjon og ikke et tall. [Forelesning28.pdf, Løsning 21d, Løsning 37a]
- **Grensene i feil rekkefølge**: $\int_x^{x^2}\dots dy$ med $x^2<x$ på $(0,1)$ gir motsatt fortegn. Med $f=1$ blir svaret $-\tfrac16$ i stedet for $\tfrac16$. [Forelesning28.pdf, Løsning 37]
- **Negativt svar er ikke nødvendigvis feil**: V2026-feb 2 har $\int_0^1\int_x^{x^3}\tfrac1x\,dy\,dx=-\tfrac23$, fordi $x^3<x$ på $(0,1)$. [26KontFebruar_IMAx3012_LF.pdf, s. 2]
- **Forveksle $y^2\le x$ og $y\le x$**: $y^2\le x$ er parabelen speilet om $y=x$, ikke linjen. [Forelesning28.pdf, Løsning 37 (d)]
- **Glemme å dele området**: når randen skifter karakter, som ved $y=1$ i V2026-mai 11a, trengs to integraler etter byttet. [26Kont_IMAx3012_LF.pdf, s. 8]
- **Ikke tegne**: notatene og forelesningen sier begge «Tegn alltid en figur!», og eksamensoppgavene ber eksplisitt om skisse. [Forelesning2.pdf, lysbilde 16; 26Kont_IMAx3012_LF.pdf, s. 7]

## Past exam tasks

- **Prøve 2025 task 2**: området mellom $y+x=2$ og $x=y^2$, skrevet som $\int\!\int f\,dx\,dy$. Svar: $-2\le y\le1$, $y^2\le x\le2-y$. [25Prove_IMAx3012_LF.pdf, s. 1–2]
- **V2026-mai task 11a**: skisse og bytte av $dx$/$dy$ i $\int_{-1}^1\int_{x^2}^21\,dy\,dx$, som gir to delintegraler. [26Kont_IMAx3012_LF.pdf, s. 7–8]
- **V2026-feb task 2**: $\int_0^1\int_x^{x^3}\tfrac1x\,dy\,dx=-\tfrac23$. [26KontFebruar_IMAx3012_LF.pdf, s. 2]
- **V2026-mai task 2** (tyngdepunkt, se side 12): området mellom $x=y^2$ og $y=x^2$, beskrevet som y-enkelt: $0\le x\le1$, $x^2\le y\le\sqrt x$. [26Kont_IMAx3012_LF.pdf, s. 2]

## Test yourself

**Q:** Skriv $\iint_Df\,dA$ med $dx\,dy$ for $D:\ 0\le x\le2,\ x^2\le y\le2x$.
**A:** $\int_0^4\int_{y/2}^{\sqrt y}f\,dx\,dy$. [Forelesning28.pdf, Løsning 28a]

**Q:** $D:\ 0\le x\le1,\ x^2\le y\le x$. Hvilket integral er riktig med $dx\,dy$?
**A:** $\int_0^1\int_y^{\sqrt y}f\,dx\,dy$, siden $y\le\sqrt y$ på $[0,1]$. Kontroll med $f=1$: begge rekkefølger gir $\tfrac16$. [Forelesning28.pdf, Løsning 37]

**Q:** Hvorfor kan du bytte rekkefølge «gratis» over et rektangel, men ikke over $x^2\le y\le2x$?
**A:** Over et rektangel er grensene konstanter. Her avhenger de indre grensene av den ytre variabelen fordi randen er krum, så området må beskrives fra den andre siden. [Forelesning28.pdf, Løsning 28d]

**Q:** Hva er $\int_0^1\int_{x^2}^x(x+y)\,dy\,dx$?
**A:** $\tfrac3{20}$. [Forelesning27.pdf, Løsning 8]

**Q:** Avgjør fortegnet til $\iint_D(y-2x)\,dA$ over $D:\ x^2\le y\le2x$ uten å regne.
**A:** Negativt, fordi $y\le2x$ i hele $D$. [Forelesning28.pdf, Løsning 28b]

## Sources

- [IMAX3012.pdf, s. 24–27]
- [Forelesning2.pdf, lysbilde 13–18]
- [Forelesning27.pdf, Oppgave/Løsning 8, 19]
- [Forelesning28.pdf, Oppgave/Løsning 21d, 28, 37]
- [25Prove_IMAx3012_LF.pdf, s. 1–2]
- [26Kont_IMAx3012_LF.pdf, s. 2, 7–8]
- [26KontFebruar_IMAx3012_LF.pdf, s. 2]krives ved at én variabel går mellom konstanter, mens den andre går mellom to _kurver_ som avhenger av den første. [IMAX3012.pdf, s. 24–25] For et y-enkelt område tar du vertikale strimler: for hver fast $x$ går $y$ fra bunnkurven $g_1(x)$ til toppkurven $g_2(x)$. For et x-enkelt område tar du horisontale strimler: for hver fast $y$ går $x$ fra venstre kurve til høyre kurve. [IMAX3012.pdf, s. 25, Figur 1.3] De ytterste grensene må være tall, fordi grensene til et integral bare kan avhenge av variabler som integreres lenger ute. [Forelesning28.pdf, Løsning 21d] Å bytte rekkefølge endrer ikke verdien, men kan gjøre en umulig integrand regnbar. Det krever at du tegner området og løser randkurvene for den andre variabelen. [IMAX3012.pdf, s. 26; Forelesning27.pdf, Løsning 19] Områder som verken er x- eller y-enkle deles opp i biter som er det (regulære domener), og delintegralene summeres. [IMAX3012.pdf, s. 26]

## Concepts and definitions

- **y-enkelt område (Type 1)**: $D=\{(x,y)\mid a\le x\le b,\ g_1(x)\le y\le g_2(x)\}$, med $\iint_D f\,dA:=\int_a^b\int_{g_1(x)}^{g_2(x)}f\,dy\,dx$. [IMAX3012.pdf, s. 25; Forelesning2.pdf, lysbilde 14]
- **x-enkelt område (Type 2)**: $D=\{(x,y)\mid c\le y\le d,\ h_1(y)\le x\le h_2(y)\}$, med $\iint_D f\,dA:=\int_c^d\int_{h_1(y)}^{h_2(y)}f\,dx\,dy$. [IMAX3012.pdf, s. 25; Forelesning2.pdf, lysbilde 14]
- **Terminologi**: andre kilder sier Type 1/Type 2 (Type I/II). Notatene bruker y-enkelt/x-enkelt. [IMAX3012.pdf, s. 25, fotnote]
- **Linearitet**: $\iint_D(f+cg)\,dA=\iint_D f\,dA+c\iint_D g\,dA$. [IMAX3012.pdf, s. 26; Forelesning2.pdf, lysbilde 16]
- **Additivitet**: $D=D_1\cup D_2$ uten felles punkter gir $\iint_D f=\iint_{D_1}f+\iint_{D_2}f$. [IMAX3012.pdf, s. 26]
- **Bytte av integrasjonsrekkefølge**: endrer ikke verdien, men grensene må finnes på nytt. «Tegn alltid en figur!» [IMAX3012.pdf, s. 26; Forelesning2.pdf, lysbilde 16]
- **Regulært domene**: kan deles i endelig mange ikke-overlappende delområder som hver er både x-enkle og y-enkle. [IMAX3012.pdf, s. 26, Figur 1.4]
- **Regel for grenser**: de ytterste grensene er alltid konstanter, og hver grense kan bare avhenge av variabler lenger ute. [Forelesning28.pdf, Løsning 21d]

## Visuals

- **y-enkelt vs. x-enkelt** · to sideskisser [IMAX3012.pdf, s. 25, Figur 1.3; Forelesning2.pdf, lysbilde 15]
  - Venstre (Type 1): området mellom $y=g_1(x)$ (bunn) og $y=g_2(x)$ (topp) for $a\le x\le b$, med én _vertikal_ strimmel. Høyre (Type 2): området mellom $x=h_1(y)$ og $x=h_2(y)$ for $c\le y\le d$, med én _horisontal_ strimmel.
- **Område mellom parabel og linje** · plott [25Prove_IMAx3012_LF.pdf, s. 1, Figur 1]
  - Parabelen $x=y^2$ (blå) og linjen $y+x=2$ (grønn), som krysser i $B=(1,1)$ og $A=(4,-2)$. Område $S$ mellom dem. Tegn horisontale strimler fra $x=y^2$ til $x=2-y$, og $x\in[-1,6]$, $y\in[-2.5,2]$.
- **Bytte rekkefølge gir to delområder** · plott [26Kont_IMAx3012_LF.pdf, s. 7–8]
  - Område under $y=2$ og over $y=x^2$ for $-1\le x\le1$. Del det med en stiplet linje ved $y=1$: under er $-\sqrt y\le x\le\sqrt y$, over er $-1\le x\le1$.
- **Regulært domene** · diagram [IMAX3012.pdf, s. 27, Figur 1.4]
  - Ringformet område med hull, delt i fire biter med radielle kutt, der hver bit er skravert i egen farge og merket «x- og y-enkel».
- **Interactive plot**: området $D:\ 0\le x\le2,\ x^2\le y\le2x$, med kurvene $y=x^2$ og $y=2x$ som møtes i $(0,0)$ og $(2,4)$. [Forelesning28.pdf, Oppgave/Løsning 28]
  - Bryter: «vertikale snitt / horisontale snitt».
  - Slider: $x\in[0,2]$, som viser strimmelen $y\in[x^2,2x]$, eller $y\in[0,4]$, som viser strimmelen $x\in[y/2,\sqrt y]$.
  - Vis det tilhørende itererte integralet live, og arealet $\tfrac43$ for begge rekkefølger.

## Equations

> GAP: kursmaterialet oppgir ingen enheter for dette temaet. Enhetskolonnen står derfor som «—».

### Integral over y-enkelt område

$$\iint_D f\,dA=\int_a^b\int_{g_1(x)}^{g_2(x)}f(x,y)\,dy\,dx$$
| Symbol | Meaning | Unit |
|---|---|---|
| $a,b$ | konstante $x$-grenser | — |
| $g_1(x),g_2(x)$ | bunn- o
