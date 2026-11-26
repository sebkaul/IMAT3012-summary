---
slug: 04-dobbeltintegral-rektangel
title: Dobbeltintegral over rektangel – Riemannsum og Fubinis teorem
topic: multiple-integraler
exam_weight: medium
exam_weight_note: "Rektangelintegral spurt direkte i Prøve 2025 3b (dblquad) og som delsteg i V2026-mai 6 (etter Green); Fubini/iterasjon er grunnmuren i alle integraloppgaver"
builds_on: [03-integrasjon-og-polar-repetisjon]
used_in:
  [
    05-generelle-omrader,
    06-anvendelser-dobbeltintegral,
    09-trippelintegraler-kartesisk,
    13-numerisk-integrasjon,
    20-konservative-felt-potensial,
    22-greens-teorem,
  ]
sources:
  [
    "IMAX3012.pdf",
    "Forelesning1.pdf",
    "Forelesning2.pdf",
    "Forelesning27.pdf",
    "formelarkpython.py",
    "25Prove_IMAx3012_LF.pdf",
    "26Kont_IMAx3012_LF.pdf",
    "Forelsening4.pdf",
    "Formelark_Matte3.pdf",
  ]
---

## Pretest

**Q:** Hvorfor har et dobbeltintegral to integraltegn?
**A:** $xy$-planet har to retninger, så vi må integrere langs to variable. [IMAX3012.pdf, s. 19; Forelesning1.pdf, lysbilde 24]

**Q:** Spiller rekkefølgen $dx\,dy$ eller $dy\,dx$ noen rolle for verdien over et rektangel?
**A:** Nei, ikke for verdien (Fubini). Men den ene rekkefølgen kan gi enklere regning. [IMAX3012.pdf, s. 22–23]

**Q:** Hva er $\int(x-ye^x)\,dx$?
**A:** $\tfrac12x^2-ye^x+h(y)$. «Konstanten» er en funksjon av den andre variabelen. [IMAX3012.pdf, s. 24, Eks. 1.3]

## Mental model

Del rektangelet $R=[a,b]\times[c,d]$ i små ruter med areal $\Delta A=\Delta x\,\Delta y$. Over hver rute står en søyle med høyde $f(x_i^*,y_j^*)$, og summen av søylevolumene er en dobbel Riemannsum. Når rutene krymper mot null, får du volumet under grafen. [IMAX3012.pdf, s. 19, 21–22; Forelesning2.pdf, lysbilde 6] Grenseverdien er ubrukelig for hånd, men Fubinis teorem sier at du kan integrere én variabel om gangen og holde den andre konstant, akkurat som ved partiellderivasjon. [IMAX3012.pdf, s. 22–23; Forelesning2.pdf, lysbilde 9–10] Hvis integranden er et produkt $g(x)h(y)$, faller integralet helt fra hverandre i to énvariabelintegraler. [IMAX3012.pdf, s. 23; Forelesning2.pdf, lysbilde 12] Samme idé, en sum av $f\cdot\Delta A$, gir også fysiske størrelser som kraften av vanntrykk på en demning. [IMAX3012.pdf, s. 19–21; Forelesning2.pdf, lysbilde 3–4]

## Concepts and definitions

- **Dobbel Riemannsum**: $\sum_{i=1}^n\sum_{j=1}^m f(x_i^*,y_j^*)\Delta A$. [IMAX3012.pdf, s. 21]
- **Dobbeltintegral over rektangel**: $\iint_R f\,dA:=\lim_{n,m\to\infty}\sum_i\sum_j f(x_i^*,y_j^*)\Delta A$. Området står under integraltegnet, og det er ingen grenser på tegnene. [IMAX3012.pdf, s. 22, Def. 1.1; Forelesning2.pdf, lysbilde 7]
- **Differensialareal**: $dA=dx\,dy$. [IMAX3012.pdf, s. 22]
- **Volumtolkning**: $\iint_R f\,dA$ er volumet under grafen _hvis_ $f\ge0$. Bytter $f$ fortegn, må området deles og absoluttverdiene av delintegralene summeres. [IMAX3012.pdf, s. 22; Forelesning2.pdf, lysbilde 8]
- **Itererte integraler**: $\int_a^b\!\int_c^d f\,dy\,dx$. De indre grensene hører til det indre differensialet. [IMAX3012.pdf, s. 22–23]
- **Fubinis teorem**: for kontinuerlig $f$ på $R$ er begge integrasjonsrekkefølgene like. [IMAX3012.pdf, s. 22, Teorem 1.1]
- **Produktfunksjon**: $f(x,y)=g(x)h(y)$ gir $\iint_R f\,dA=\big(\int_a^b g\,dx\big)\big(\int_c^d h\,dy\big)$. [IMAX3012.pdf, s. 23]
- **Ubestemt integral i én variabel**: den andre variabelen er konstant, og integrasjonskonstanten blir en funksjon av den. [IMAX3012.pdf, s. 24, Eks. 1.3]

## Visuals

- **Volum under en flate** · 3D-plott [IMAX3012.pdf, s. 18, Figur 1.1; Forelesning1.pdf, lysbilde 22]
  - Grafen til $h(x,y)=2-x^2-y^2$ over $[-1,1]\times[-1,1]$ (viridis-farger, $z\in[0,2]$), med akser $x$, $y$, $h(x,y)$.
- **Søyler i Riemannsummen** · 3D-diagram [IMAX3012.pdf, s. 40–41, Figur 1.11–1.12]
  - Samme flate over et gitter av ruter $\Delta x\times\Delta y$, med en søyle av høyde $f(x_i^*,y_j^*)$ fremhevet og merket $\Delta V_{ij}=f(x_i^*,y_j^*)\Delta x\Delta y$.
- **Vanntrykk på demning** · tverrsnitt [IMAX3012.pdf, s. 20, Figur 1.2; Forelesning2.pdf, lysbilde 3]
  - Reservoar med vannhøyde $h$, et lite areal $\Delta A$ (rødt) på veggen i høyde $z$, dybden $h-z$, og en blå trykkpil mot veggen. Merk $p=kd$ og $F=p\cdot A$.
- **Iterasjon som «skiver»** · flytdiagram [Forelesning2.pdf, lysbilde 10]
  - Indre integral: hold $x$ fast og integrer over $y$, som gir en funksjon av $x$. Ytre integral: integrer den funksjonen over $x$ og få et tall. Sidepanel: «som partiellderivasjon».
- **Interactive plot**: dobbel Riemannsum for $h(x,y)=2-(x^2+y^2)$ over $[-1,1]^2$. Slider: antall ruter $n=m\in\{1,\dots,30\}$, med søylene tegnet og summen vist. Funksjonen og området er fra notatene. [IMAX3012.pdf, s. 18–19]
  Eksakt verdi 16/3 ≈ 5.333; midtpunktregel gir 6.0000 (n=2), 5.3750 (n=8), 5.3359 (n=32), 5.3335 (n=128). [Forelsening4.pdf, lysbilde 16]

## Equations

### Dobbeltintegral som grense av Riemannsum

$$\iint_R f(x,y)\,dA=\lim_{n,m\to\infty}\sum_{i=1}^n\sum_{j=1}^m f(x_i^*,y_j^*)\,\Delta A$$
| Symbol | Meaning | Unit |
|---|---|---|
| $R=[a,b]\times[c,d]$ | rektangulært område | — |
| $(x_i^*,y_j^*)$ | valgt punkt i rute $(i,j)$ | — |
| $\Delta A=\Delta x\Delta y$ | areal av én rute | — |
GAP: ingen enheter oppgitt i det generelle tilfellet. Volum i fysisk forstand krever at $f$, $dx$, $dy$ har lengdeenhet og $f\ge0$. [IMAX3012.pdf, s. 22]

### Fubinis teorem

$$\iint_R f\,dA=\int_a^b\!\left(\int_c^d f(x,y)\,dy\right)dx=\int_c^d\!\left(\int_a^b f(x,y)\,dx\right)dy$$
| Symbol | Meaning | Unit |
|---|---|---|
| $a,b$ | grenser for $x$ | — |
| $c,d$ | grenser for $y$ | — |
Krever at $f$ er kontinuerlig på $R$. [IMAX3012.pdf, s. 22, Teorem 1.1]

### Produktintegrand

$$\iint_R g(x)h(y)\,dA=\left(\int_a^b g(x)\,dx\right)\left(\int_c^d h(y)\,dy\right)$$
| Symbol | Meaning | Unit |
|---|---|---|
| $g,h$ | funksjoner av én variabel | — |
Bare over rektangel (konstante grenser). [IMAX3012.pdf, s. 23]

### Kraft fra vanntrykk på demning

$$F=\iint_D k(h-z)\,dz\,dy,\qquad k=\rho g$$
| Symbol | Meaning | Unit |
|---|---|---|
| $k$ | proporsjonalitetskonstant, $=\rho g$ | GAP: ikke oppgitt |
| $\rho$ | massetetthet til vannet | GAP: ikke oppgitt |
| $g$ | tyngdeakselerasjon | $9.81\ \mathrm{m/s^2}$ |
| $h$ | vannhøyde | GAP: ikke oppgitt |
| $z$ | høyde over bunnen | GAP: ikke oppgitt |
| $D$ | demningens utstrekning i $zy$-planet | — |
Trykket er $p=k\,d$ med dybde $d=h-z$, og kraften på et lite areal er $\Delta F=k(h-z)\Delta A$. [IMAX3012.pdf, s. 19–21, fotnote 1]

## Worked example

**Eks. 1.2: $\iint_R xe^{x^2+y}\,dA$, $R=[-1,0]\times[0,1]$** [IMAX3012.pdf, s. 24]

1. Skriv integranden som et produkt: $e^{x^2+y}=e^{x^2}e^y$, så $f=\big(xe^{x^2}\big)\big(e^y\big)$.
2. Del opp: $\left(\int_{-1}^0xe^{x^2}\,dx\right)\left(\int_0^1e^y\,dy\right)$.
3. Første faktor: $\left[\tfrac12e^{x^2}\right]_{-1}^0=\tfrac12(1-e)$.
4. Andre faktor: $[e^y]_0^1=e-1$.
5. Produkt: $\tfrac12(1-e)(e-1)=-\tfrac12(e-1)^2\approx-1.4762$.

## Faded example

**V2026-mai oppgave 6 (delsteg): $\iint_K(2x+2y)\,dA$, $K=[-1,1]\times[-1,1]$** [26Kont_IMAx3012_LF.pdf, s. 4]
(Integralet oppstår når arbeidsintegralet rundt kvadratet gjøres om med Greens teorem.)

1. Skriv som iterert integral: $\int_{-1}^1\int_{-1}^1(2x+2y)\,dx\,dy$.
2. **(try)** Indre integral, med $y$ holdt konstant. _Svar: $\big[x^2+2xy\big]_{x=-1}^{x=1}=(1+2y)-(1-2y)=4y$._
3. **(try)** Ytre integral. _Svar: $\int_{-1}^14y\,dy=0$._
4. **(try)** Kunne du sett svaret uten å regne? _Svar: ja. Både $x$ og $y$ er odde over et område som er symmetrisk om origo, så bidragene kansellerer._

> SOURCE ERROR: i LF-en mangler $dy$ og et likhetstegn mellom $\int_{-1}^1[x^2+2xy]_{-1}^1\,dy$ og $\int_{-1}^14y\,dy$. Regningen og svaret (0) er likevel riktig. [26Kont_IMAx3012_LF.pdf, s. 4]

## Exam traps

- **Volum er ikke alltid integralet**: hvis $f$ bytter fortegn, gir $\iint f\,dA$ _orientert_ volum og ikke fysisk volum. [IMAX3012.pdf, s. 22; Formelark_Matte3.pdf, s. 3]
- **Integrasjonskonstanten er en funksjon**: $\int(\dots)\,dy=\dots+g(x)$, ikke $+C$. Dette blir avgjørende når du skal finne potensialfunksjoner (side 20). [IMAX3012.pdf, s. 24, 91]
- **Produktregelen for integraler gjelder bare med konstante grenser**: over ikke-rektangulære områder kan du ikke splitte $g(x)h(y)$. [IMAX3012.pdf, s. 23]
- **`dblquad`-rekkefølgen**: funksjonen må være `lambda y, x: ...` (indre variabel først), og de ytre grensene gis før de indre. `lambda x, y` gir stille feil svar. [Forelesning27.pdf, Løsning 10; formelarkpython.py]
- **Fubini krever kontinuitet**: notatene presiserer at alle integrandene er kontinuerlige før de itereres. [IMAX3012.pdf, s. 23]

## Past exam tasks

- **Prøve 2025 task 3b**: $\int_0^1\int_{-1}^1\sin^4(x+y^2)\,dy\,dx$ med `scipy.dblquad`. Svar $\approx0.7471718459$. [25Prove_IMAx3012_LF.pdf, s. 2–3]
- **V2026-mai task 6**: arbeidsintegral rundt kvadratet $[-1,1]^2$, som via Green blir $\iint_K(2x+2y)\,dA=0$. [26Kont_IMAx3012_LF.pdf, s. 4]
- **Prøve 2025 task 10** (trippel over boks, se side 09): Gauss gir $3\cdot5\cdot5\cdot3=225$. [25Prove_IMAx3012_LF.pdf, s. 21]

## Test yourself

**Q:** Hva er $\int(2x\cos^2(y)+xy)\,dy$?
**A:** $xy+x\sin y\cos y+\tfrac12xy^2+g(x)$. [IMAX3012.pdf, s. 24, Eks. 1.3]

**Q:** Hvorfor kan du skrive $\iint_R xe^{x^2+y}\,dA$ som et produkt av to integraler, men ikke $\iint_D xe^{x^2+y}\,dA$ når $D$ er en trekant?
**A:** Produktformelen krever et rektangel med konstante grenser. Med variable grenser er den indre grensen avhengig av den ytre variabelen. [IMAX3012.pdf, s. 23]

**Q:** Hvilket `dblquad`-kall integrerer $xy^2$ over $0\le x\le1$, $x^2\le y\le x$, og hva blir svaret?
**A:** `dblquad(lambda y, x: x*y**2, 0, 1, lambda x: x**2, lambda x: x)`, med svar $\tfrac1{40}=0.025$. [Forelesning27.pdf, Oppgave/Løsning 10]

**Q:** Hvordan kommer det doble integralet inn i demningsproblemet?
**A:** Trykket varierer med dybden, $p=k(h-z)$, så kraften på hvert lille $\Delta A$ er $k(h-z)\Delta A$. Summen over veggen gir $\iint_D k(h-z)\,dz\,dy$. [IMAX3012.pdf, s. 20–21]

## Sources

- [IMAX3012.pdf, s. 18–24, 40–41, 91]
- [Formelark_Matte3.pdf, s. 3]
- [formelarkpython.py]
- [Forelesning1.pdf, lysbilde 20–24]
- [Forelesning2.pdf, lysbilde 3–12]
- [Forelesning27.pdf, Løsning 10]
- [25Prove_IMAx3012_LF.pdf, s. 2–3, 21]
- [26Kont_IMAx3012_LF.pdf, s. 4]
