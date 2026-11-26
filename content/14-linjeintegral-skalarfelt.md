---
slug: 14-linjeintegral-skalarfelt
title: Parametrisering av kurver, buelengde og linjeintegral av funksjoner
topic: kurver-og-flater
exam_weight: high
exam_weight_note: "Flervalg på 2 av 4 sett: H2025 1 (kurvelengde, helix) og V2026-feb 1 (parametrisering av hel ellipse); parametrisering av kurver brukes i alle linjeintegral-/Stokes-oppgaver; F27 oppg. 7 og F28 oppg. 22, 34"
builds_on:
  [02-partiellderiverte-og-nivakurver, 03-integrasjon-og-polar-repetisjon]
used_in: [15-parametriske-flater, 19-linjeintegral-vektorfelt, 21-fluks-2d, 25-stokes-teorem]
sources:
  [
    "IMAX3012.pdf",
    "Forelsening8.pdf",
    "Formelark_Matte3.pdf",
    "Forelesning27.pdf",
    "Forelesning28.pdf",
    "Høst2025_IMAA3012_LF.pdf",
    "26KontFebruar_IMAx3012_LF.pdf",
  ]
---

## Pretest

**Q:** Hva er buelengden til en kurve $\mathbf{r}(t)$, $t\in[a,b]$?
**A:** $L=\int_a^b\|\mathbf{r}'(t)\|\,dt$. [IMAX3012.pdf, s. 61, Def. 1.14]

**Q:** Endrer $\int_Cf\,ds$ verdi hvis du snur retningen på $C$?
**A:** Nei. $ds>0$ uansett retning. [IMAX3012.pdf, s. 62; Forelsening8.pdf, lysbilde 13]

**Q:** Gir $\mathbf{r}(t)=(\cos2t,\sin2t)$, $t\in[0,2\pi]$, buelengde $2\pi$?
**A:** Nei, $4\pi$, fordi sirkelen gjennomløpes to ganger. [Forelesning28.pdf, Løsning 22]

## Mental model

En kurve er en punktmengde, og en parametrisering $\mathbf{r}(t)$ er en «reise» gjennom den. $\mathbf{r}'(t)$ er fartsvektoren og $\|\mathbf{r}'(t)\|$ er farten. [IMAX3012.pdf, s. 60; Forelsening8.pdf, lysbilde 4–6] Buelengden er fart ganger tid, summert: $\int\|\mathbf{r}'\|\,dt$. Den måler veien som faktisk tilbakelegges, så hvis parametriseringen går rundt to ganger, telles lengden to ganger. [Forelesning28.pdf, Løsning 22] Linjeintegralet $\int_Cf\,ds$ er arealet av et «gjerde» som står på kurven, med høyde $f(\mathbf{r}(t))$ og bredde $\Delta s$ per panel. [Forelsening8.pdf, lysbilde 7] Fordi $ds$ alltid er positiv, bryr integralet seg ikke om retningen. Det skiller det fra linjeintegralet av vektorfelt (side 19). [IMAX3012.pdf, s. 61–62]

## Concepts and definitions

- **Kurve og parametrisering**: $C\subseteq\mathbb{R}^n$ er bildet av en deriverbar $\mathbf{r}:[a,b]\to\mathbb{R}^n$. [IMAX3012.pdf, s. 60, Def. 1.12]
- **Tangentvektor**: $\mathbf{r}'(t)=\lim_{h\to0}\dfrac{\mathbf{r}(t+h)-\mathbf{r}(t)}h$, derivert komponentvis. [IMAX3012.pdf, s. 60]
- **Enhetstangentvektor**: $\hat{\mathbf{t}}=\mathbf{r}'/\|\mathbf{r}'\|$, krever $\mathbf{r}'\ne\mathbf{0}$. [Formelark_Matte3.pdf, s. 6, Def. A.1]
- **Buelengde-element**: $ds=\|\mathbf{r}'(t)\|\,dt$. I 2D er $\|\mathbf{r}'\|=\sqrt{x'^2+y'^2}$, i 3D $\sqrt{x'^2+y'^2+z'^2}$. [IMAX3012.pdf, s. 60, 62; Forelsening8.pdf, lysbilde 10]
- **Linjeintegral av funksjon**: $\int_Cf\,ds=\int_a^bf(\mathbf{r}(t))\|\mathbf{r}'(t)\|\,dt$. [IMAX3012.pdf, s. 61, Def. 1.13]
- **Buelengde**: $L(C)=\int_C1\,ds$. [IMAX3012.pdf, s. 61, Def. 1.14]
- **Omvendt orientering $-C$**: samme punkter, men fra $Q$ til $P$. $\int_{-C}f\,ds=\int_Cf\,ds$. [IMAX3012.pdf, s. 62, Def. 1.15]
- **Uavhengig av parametrisering**: integralet er det samme for alle parametriseringer som gjennomløper kurven _nøyaktig én gang_. Enhver glatt parametrisering med $\mathbf{r}'\ne\mathbf{0}$ er gyldig, og farten trenger ikke være 1. [IMAX3012.pdf, s. 63; Forelesning28.pdf, Løsning 22]
- **Stykkevis glatte kurver**: $\int_{C_1\cup C_2}f\,ds=\int_{C_1}f\,ds+\int_{C_2}f\,ds$. [IMAX3012.pdf, s. 65]
- **Standardparametriseringer** (formelark A.4): sirkel $(r\cos t,r\sin t)$, ellipse $(a\cos t,b\sin t)$, $t\in[0,2\pi]$ mot klokka. Linje fra $P_0$ til $P_1$: $(1-t)P_0+tP_1$. Graf $y=f(x)$: $(t,f(t))$. [Formelark_Matte3.pdf, s. 5, Tabell A.1]

## Visuals

- **Linjeintegralet som et gjerde** · 3D-diagram [Forelsening8.pdf, lysbilde 7; IMAX3012.pdf, s. 61, Figur 1.20]
  - En kurve $C$ i $xy$-planet med vertikale paneler opp til $f(\mathbf{r}(t))$. Ett panel er fremhevet med bredde $\Delta s_i$ og høyde $f(\mathbf{r}(t_i^*))$. Tekst: $\int_Cf\,ds\approx\sum f(\mathbf{r}(t_i^*))\Delta s_i$.
- **$C$ og $-C$** · to piler [Forelsening8.pdf, lysbilde 13]
  - Samme kurvestykke to ganger: $P\to Q$ merket $C$ og $Q\to P$ merket $-C$. Likhetstegn: $\int_Cf\,ds=\int_{-C}f\,ds$. Sidenote: «for vektorfelt skifter fortegnet».
- **Buelengde i polarform** · diagram [IMAX3012.pdf, s. 64, Figur 1.21]
  - Et kurveutsnitt mellom $\theta$ og $\theta+d\theta$, med den radielle komponenten $dr$ og den tangentielle $r\,d\theta$ vinkelrett på hverandre, og $ds$ som hypotenus: $ds^2=(r\,d\theta)^2+dr^2$.
- **Helix og buelengde** · 3D-plott [Forelesning27.pdf, Løsning 7; Høst2025_IMAA3012_LF.pdf, s. 1]
  - $\mathbf{r}(t)=(3\cos t,3\sin t,4t)$, $t\in[0,2\pi]$, med skyggen i $xy$-planet (sirkel med omkrets $6\pi$) stiplet. Lengde $10\pi$.
- **Interactive plot**: $\mathbf{r}_k(t)=(\cos kt,\sin kt)$, $t\in[0,T]$. Slidere: $k\in\{1,2\}$ og $T\in[0,2\pi]$. Tegn punktet som beveger seg, med en teller for antall runder og akkumulert $\int_0^T\|\mathbf{r}_k'\|\,dt=kT$. Ved $T=2\pi$ gir $k=1$ lengden $2\pi$ og $k=2$ lengden $4\pi$. [Forelesning28.pdf, Oppgave/Løsning 22]

## Equations

> GAP: kursmaterialet oppgir ingen enheter for buelengde og linjeintegraler. Enhetskolonnen står derfor som «—».

### Linjeintegral av funksjon

$$\int_Cf\,ds=\int_a^bf\big(\mathbf{r}(t)\big)\,\|\mathbf{r}'(t)\|\,dt$$
| Symbol | Meaning | Unit |
|---|---|---|
| $\mathbf{r}(t)$ | parametrisering, $t\in[a,b]$, $a<b$ | — |
| $\|\mathbf{r}'(t)\|$ | fart | — |
| $f$ | skalarfunksjon langs kurven | — |
[IMAX3012.pdf, s. 61]

### Buelengde

$$L=\int_a^b\|\mathbf{r}'(t)\|\,dt=\int_a^b\sqrt{x'(t)^2+y'(t)^2+z'(t)^2}\,dt$$
| Symbol | Meaning | Unit |
|---|---|---|
| $x',y',z'$ | komponentene av fartsvektoren | — |
[IMAX3012.pdf, s. 61–62]

### Buelengde for polarkurve $r=f(\theta)$

$$L=\int_\alpha^\beta\sqrt{f(\theta)^2+f'(\theta)^2}\,d\theta=\int_\alpha^\beta\sqrt{r^2+\left(\frac{dr}{d\theta}\right)^2}d\theta$$
| Symbol | Meaning | Unit |
|---|---|---|
| $f(\theta)$ | radius som funksjon av vinkel | — |
Utledes med $x=f\cos\theta$, $y=f\sin\theta$, der kryssleddene kansellerer. [IMAX3012.pdf, s. 63–64; Forelsening8.pdf, lysbilde 17]

## Worked example

**H2025 oppgave 1: lengden av $\mathbf{r}(t)=(a\sin t,\ bt,\ a\cos t)$, $t\in[0,2\pi]$** [Høst2025_IMAA3012_LF.pdf, s. 1]

1. **Deriver**: $\mathbf{r}'(t)=(a\cos t,\ b,\ -a\sin t)$.
2. **Fart**: $\|\mathbf{r}'\|=\sqrt{a^2\cos^2t+b^2+a^2\sin^2t}=\sqrt{a^2+b^2}$, som er konstant.
3. **Integrer**: $L=\int_0^{2\pi}\sqrt{a^2+b^2}\,dt=2\pi\sqrt{a^2+b^2}$, alternativ (b).

## Faded example

**Eks. 1.32: $\int_C(x^2+4y)\,ds$ langs linjen fra $(2,-1)$ til $(5,3)$, og langs den omvendte veien** [IMAX3012.pdf, s. 63; Forelsening8.pdf, lysbilde 15]

1. **(try)** Parametriser $C_1$. _Svar: $\mathbf{r}(t)=(1-t)(2,-1)+t(5,3)=(2+3t,\,-1+4t)$, $t\in[0,1]$._
2. **(try)** Finn $\|\mathbf{r}'\|$. _Svar: $\|(3,4)\|=5$._
3. **(try)** Sett inn og forenkle integranden. _Svar: $(2+3t)^2+4(-1+4t)=28t+9t^2$._
4. **(try)** Regn ut. _Svar: $\int_0^1(28t+9t^2)\cdot5\,dt=5(14+3)=85$._
5. **(try)** Gjenta for $C_2$: $(5-3t,\,3-4t)$. _Svar: $\int_0^1(37-46t+9t^2)\cdot5\,dt=85$. Samme verdi, fordi $ds>0$._

> SOURCE ERROR: notatene skriver integranden som $x^2+y$ i oppgaveteksten, men regner med $x^2+4y$. Forelesningen bruker $x^2+4y$ hele veien. [IMAX3012.pdf, s. 63; Forelsening8.pdf, lysbilde 15]

## Exam traps

- **Halv parametrisering**: $(4\cos t,\sin t)$ med $t\in(-\pi/2,\pi/2]$ oppfyller ellipselikningen, men dekker bare halve ellipsen. [26KontFebruar_IMAx3012_LF.pdf, s. 1]
- **Dobbelt gjennomløp**: buelengde er uavhengig av parametriseringen _bare_ når kurven gjennomløpes nøyaktig én gang. [Forelesning28.pdf, Løsning 22]
- **Dobbel fart gir ikke halv lengde**: dobbel fart over like lang tid gir dobbelt så lang vei. [Forelesning28.pdf, Løsning 22 (b)]
- **Skyggen er ikke kurven**: for helixen $(3\cos t,3\sin t,4t)$ er $6\pi$ bare omkretsen av sirkelen i $xy$-planet. Riktig lengde er $10\pi$. [Forelesning27.pdf, Løsning 7]
- **Fortegn**: $\int_Cf\,ds$ skifter _ikke_ fortegn ved omvendt retning, mens $\int_C\mathbf{F}\cdot d\mathbf{r}$ gjør det. [Forelesning28.pdf, Løsning 34c]
- **Glemme $\|\mathbf{r}'\|$**: uten farten integrerer du over parameteren, ikke over kurven. [IMAX3012.pdf, s. 61]

> SOURCE ERROR: i notatenes 3D-formel står $\|\mathbf{r}'(t)\|=\sqrt{(x')^2+(y')^2+(z(t))^2}$. Det siste leddet skal være $(z'(t))^2$. [IMAX3012.pdf, s. 62]
> SOURCE ERROR: i Eks. 1.31 står $\sqrt{r^2(-\sin t)^2+(\cos t)^2}$. Faktoren $r^2$ mangler foran $\cos^2t$, men svaret $2\pi r$ er riktig. [IMAX3012.pdf, s. 63]

## Past exam tasks

- **H2025 task 1**: lengden av $(a\sin t,bt,a\cos t)$ er $2\pi\sqrt{a^2+b^2}$. [Høst2025_IMAA3012_LF.pdf, s. 1]
- **V2026-feb task 1**: hvilken parametrisering gir en _hel_ ellipse? Svar: $(4\cos t,\sin t)$, $t\in(0,2\pi]$. [26KontFebruar_IMAx3012_LF.pdf, s. 1]
- Parametrisering av kurver inngår også i arbeidsintegraler (H2025 8, V2026-feb 6) og randkurver i Stokes (V2026-feb 7, Prøve 11). Se side 19 og 25.

## Test yourself

**Q:** Hva er lengden av $\mathbf{r}(t)=3\cos t\,\mathbf{i}+3\sin t\,\mathbf{j}+4t\,\mathbf{k}$, $t\in[0,2\pi]$?
**A:** $\|\mathbf{r}'\|=\sqrt{9+16}=5$, så $L=10\pi$. [Forelesning27.pdf, Løsning 7]

**Q:** $C$ er linjestykket fra $(0,0)$ til $(3,4)$. Regn ut $\int_C(x+y)\,ds$ og $\int_{-C}(x+y)\,ds$.
**A:** Begge er $\tfrac{35}2$: $\int_0^17t\cdot5\,dt$ og $\int_0^1(7-7t)\cdot5\,dt$. [Forelesning28.pdf, Løsning 34a]

**Q:** Hva er $\int_C1\,ds$ geometrisk?
**A:** Lengden av $C$. [Forelesning28.pdf, Løsning 34d]

**Q:** Finn buelengden til sirkelen $r=a$ via polarformelen.
**A:** $f'=0$, så $L=\int_0^{2\pi}a\,d\theta=2\pi a$. [IMAX3012.pdf, s. 65, Eks. 1.33]

**Q:** $C$ består av tre deler $C_1,C_2,C_3$. Hvordan regner du $\int_Cf\,ds$?
**A:** $\sum_{i=1}^3\int_{C_i}f\,ds$. For $f=4x^3$ i Eks. 1.34 blir summen 9. [IMAX3012.pdf, s. 65]

## Sources

- [IMAX3012.pdf, s. 60–65]
- [Formelark_Matte3.pdf, s. 5–6]
- [Forelsening8.pdf, lysbilde 3–19]
- [Forelesning27.pdf, Løsning 7]
- [Forelesning28.pdf, Løsning 22, 34]
- [Høst2025_IMAA3012_LF.pdf, s. 1]
- [26KontFebruar_IMAx3012_LF.pdf, s. 1]
