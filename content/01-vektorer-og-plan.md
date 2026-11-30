---
slug: 01-vektorer-og-plan
title: Vektorer, prikk- og kryssprodukt, likningen for et plan
topic: repetisjon
exam_weight: medium
exam_weight_note: "Kryssprodukt av tangentvektorer i langsvar på 3 av 4 sett (H2025 11a, V2026-feb 13a, V2026-mai 12b); planlikning ikke spurt direkte på eksamen"
builds_on: []
used_in: [02-partiellderiverte-og-nivakurver, 03-integrasjon-og-polar-repetisjon, 06-anvendelser-dobbeltintegral, 15-parametriske-flater, 16-flateintegraler, 18-divergens-curl-laplace, 23-fluksintegraler-3d, 35-formelark]
sources: ["IMAX3012.pdf", "Forelesning1.pdf", "Forelesning28.pdf", "Forelesning 14.pdf", "Høst2025_IMAA3012_LF.pdf", "26KontFebruar_IMAx3012_LF.pdf", "26Kont_IMAx3012_LF.pdf", "Forelesning27.pdf"]
---

## Pretest
**Q:** Hvilken vektoroperasjon gir en vektor som står normalt på to gitte vektorer i $\mathbb{R}^3$?
**A:** Vektorproduktet (kryssproduktet) $\mathbf{u}\times\mathbf{v}$, som står ortogonalt på både $\mathbf{u}$ og $\mathbf{v}$. [IMAX3012.pdf, s. 5; Forelesning1.pdf, lysbilde 11]

**Q:** Hva er $\mathbf{v}\cdot\mathbf{w}$ når $\mathbf{v}$ og $\mathbf{w}$ står vinkelrett på hverandre?
**A:** $0$. [IMAX3012.pdf, s. 9]

**Q:** Hvor mye informasjon trengs for å bestemme et plan i rommet entydig?
**A:** Ett punkt $P_0$ på planet og én normalvektor $\mathbf{n}$. [IMAX3012.pdf, s. 12]

## Mental model
Skalarproduktet måler hvor mye to vektorer peker i samme retning: det er $\cos(\alpha)|\mathbf{u}||\mathbf{v}|$, så det blir null nøyaktig når vektorene står vinkelrett på hverandre. [IMAX3012.pdf, s. 4, 9] Kryssproduktet gjør det motsatte. Det lager en ny vektor som står vinkelrett på begge, med lengde $\sin(\alpha)|\mathbf{u}||\mathbf{v}|$, altså arealet av parallellogrammet de spenner ut, og med retning gitt av høyrehåndsregelen. [IMAX3012.pdf, s. 5, 30] Et plan er alle punkter $P$ der $\overrightarrow{P_0P}$ står vinkelrett på normalvektoren, så planlikningen er bare $\overrightarrow{P_0P}\cdot\mathbf{n}=0$. [IMAX3012.pdf, s. 12] Har du to vektorer i planet i stedet for $\mathbf{n}$, gir kryssproduktet deg $\mathbf{n}$. [IMAX3012.pdf, s. 13] På eksamen dukker dette opp igjen og igjen som $\mathbf{N}=\mathbf{r}_u\times\mathbf{r}_v$ for parametriske flater, enten for å finne areal ($\|\mathbf{N}\|$) eller fluks (retningen til $\mathbf{N}$). [Høst2025_IMAA3012_LF.pdf, s. 8; 26Kont_IMAx3012_LF.pdf, s. 10]

## Concepts and definitions
- **$\mathbb{R}^n$**: $\{(v_1,\dots,v_n): v_1,\dots,v_n\in\mathbb{R}\}$. Vektorer skrives med fet skrift ($\mathbf{v},\mathbf{w}$), og funksjoner med verdier i $\mathbb{R}^n$, $n>1$, skrives $\mathbf{F},\mathbf{f}$. [IMAX3012.pdf, s. 3; Forelesning1.pdf, lysbilde 6]
- **Transponering**: $(x_1,\dots,x_n)^\top$ er kolonnevektoren med de samme elementene. Vektorer skrives som regel som radvektorer av plasshensyn. [IMAX3012.pdf, s. 3; Forelesning1.pdf, lysbilde 6]
- **Standardbasis**: $\mathbf{i}=(1,0)^\top$, $\mathbf{j}=(0,1)^\top$ i $\mathbb{R}^2$, og $\mathbf{i},\mathbf{j},\mathbf{k}$ i $\mathbb{R}^3$. [IMAX3012.pdf, s. 3–4; Forelesning1.pdf, lysbilde 7]
- **Skalarprodukt (prikkprodukt)**: $\mathbf{v}\cdot\mathbf{w}=\sum_i v_iw_i=\cos(\alpha)|\mathbf{v}||\mathbf{w}|$. Resultatet er et **tall**. [IMAX3012.pdf, s. 4; Forelesning1.pdf, lysbilde 8]
- **Ortogonalitet**: $\mathbf{v}\perp\mathbf{w}\iff\mathbf{v}\cdot\mathbf{w}=0$. [IMAX3012.pdf, s. 9]
- **Determinant**: $2\times2$ regnes som $ad-bc$, og $3\times3$ med Sarrus' regel. [IMAX3012.pdf, s. 4; Forelesning1.pdf, lysbilde 9–10]
- **Vektorprodukt (kryssprodukt)**: $\mathbf{a}\times\mathbf{b}$ regnes som en determinant med $\mathbf{i},\mathbf{j},\mathbf{k}$ i første rad. Resultatet er en **vektor**, ortogonal på $\mathbf{a}$ og $\mathbf{b}$ og orientert etter høyrehåndsregelen. [IMAX3012.pdf, s. 5; Forelesning1.pdf, lysbilde 11]
- **Kryssprodukt i 2D**: egentlig bare definert i $\mathbb{R}^3$. $(a,b)^\top$ tolkes som $(a,b,0)^\top$, og produktet peker langs $z$-aksen. [IMAX3012.pdf, s. 5]
- **Plan**: bestemt av et punkt $P_0=(x_0,y_0,z_0)$ og en normalvektor $\mathbf{n}=(a,b,c)^\top$. [IMAX3012.pdf, s. 12–13]
- **Normalvektor til parametrisk flate**: $\mathbf{N}=\mathbf{r}_u\times\mathbf{r}_v$. Den er ikke nødvendigvis av lengde 1, og retningen bestemmer orienteringen. [Forelesning 14.pdf, «Case 2: flaten er parametrisert»; IMAX3012.pdf, s. 69]

## Visuals
- **Planet bestemt av punkt og normalvektor** · 3D-skisse [IMAX3012.pdf, s. 12, Figur 6]
  - Et avgrenset utsnitt av et plan med $P_0$ og $P$ i planet. $\overrightarrow{P_0P}$ (svart) ligger i planet, og $\mathbf{n}$ (rød) står vinkelrett på det. Fremhev den rette vinkelen og skriv $\overrightarrow{P_0P}\cdot\mathbf{n}=0$ ved siden av.
- **Sarrus' regel** · tabell-som-bilde [Forelesning1.pdf, lysbilde 10; IMAX3012.pdf, s. 4]
  - $3\times3$-matrisen med kolonne 1 og 2 gjentatt til høyre. De tre røde diagonalene (ned mot høyre) gir $+a_{11}a_{22}a_{33}+a_{12}a_{23}a_{31}+a_{13}a_{21}a_{32}$. De tre blå diagonalene (opp mot høyre) gir $-a_{13}a_{22}a_{31}-a_{11}a_{23}a_{32}-a_{12}a_{21}a_{33}$.
- **Geometrien til kryssproduktet** · 3D-vektorskisse [IMAX3012.pdf, s. 5 (tekst; ingen figur), s. 30, Figur 1.6]
  - $\mathbf{u}$ og $\mathbf{v}$ fra samme punkt med vinkelen $\alpha$. $\mathbf{u}\times\mathbf{v}$ står loddrett på begge og har en høyrehåndsmarkering. Skraver parallellogrammet og merk det $|\mathbf{u}\times\mathbf{v}|=\sin\alpha\,|\mathbf{u}||\mathbf{v}|$ = areal. Vis $\mathbf{v}\times\mathbf{u}$ stiplet i motsatt retning.
- **Tangentvektorer og normal på en flate** · 3D-skisse [IMAX3012.pdf, s. 69, Figur 1.24; Forelesning28.pdf, Oppgave 30]
  - Flaten $z=x^2+y^2$ med punktet $(1,1,2)$. Pilene $\mathbf{r}_u=(1,0,2)$ og $\mathbf{r}_v=(0,1,2)$ ligger i tangentplanet, og $\mathbf{N}=(-2,-2,1)$ står normalt på det. Tegn tangentplanet $z=2x+2y-2$ som et halvgjennomsiktig rektangel.
- **Interactive plot**: flaten $\mathbf{r}(u,v)=(v\cos u,\ v\sin u,\ \tfrac12v^2)$ med vektorene $\mathbf{r}_u$, $\mathbf{r}_v$ og $\mathbf{N}=\mathbf{r}_u\times\mathbf{r}_v$ i et valgt punkt. Slidere: $u\in[0,\pi]$ og $v\in[\sqrt3,\,2\sqrt2]$. Vis live at $\|\mathbf{N}\|=v\sqrt{v^2+1}$, så normalen blir lengre utover. Verdiene er hentet fra H2025 oppgave 11. [Høst2025_IMAA3012_LF.pdf, s. 7–8]

## Equations
> GAP: kursmaterialet oppgir ingen enheter for dette temaet (ren geometri). Enhetskolonnen står derfor som «—».

### Skalarprodukt
$$\mathbf{v}\cdot\mathbf{w}=\sum_{i=1}^{n} v_i w_i=\cos(\alpha)\,|\mathbf{v}|\,|\mathbf{w}|$$
| Symbol | Meaning | Unit |
|---|---|---|
| $\mathbf{v},\mathbf{w}$ | vektorer i $\mathbb{R}^n$ | — |
| $v_i,w_i$ | komponent $i$ | — |
| $\alpha$ | vinkel mellom vektorene | — |
| $|\mathbf{v}|$ | lengden til $\mathbf{v}$ | — |
Gjelder i alle dimensjoner. $=0\iff$ vinkelrette. [IMAX3012.pdf, s. 4, 9]

### Determinant, 2×2 og 3×3 (Sarrus)
$$\begin{vmatrix}a&b\\c&d\end{vmatrix}=ad-bc,\qquad \det A=a_{11}a_{22}a_{33}+a_{12}a_{23}a_{31}+a_{13}a_{21}a_{32}-a_{13}a_{22}a_{31}-a_{11}a_{23}a_{32}-a_{12}a_{21}a_{33}$$
| Symbol | Meaning | Unit |
|---|---|---|
| $a_{ij}$ | element i rad $i$, kolonne $j$ | — |
Sarrus gjelder bare for $3\times3$. [Forelesning1.pdf, lysbilde 9–10; IMAX3012.pdf, s. 4]

### Vektorprodukt (kryssprodukt)
$$\mathbf{a}\times\mathbf{b}=\begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\a_1&a_2&a_3\\b_1&b_2&b_3\end{vmatrix},\qquad |\mathbf{a}\times\mathbf{b}|=\sin(\alpha)\,|\mathbf{a}|\,|\mathbf{b}|$$
| Symbol | Meaning | Unit |
|---|---|---|
| $\mathbf{a},\mathbf{b}$ | vektorer i $\mathbb{R}^3$ | — |
| $\mathbf{i},\mathbf{j},\mathbf{k}$ | standardbasis | — |
| $\alpha$ | vinkel mellom $\mathbf{a}$ og $\mathbf{b}$ | — |
Bare i $\mathbb{R}^3$. Retningen følger høyrehåndsregelen, så $\mathbf{b}\times\mathbf{a}=-(\mathbf{a}\times\mathbf{b})$. [IMAX3012.pdf, s. 5; Forelesning1.pdf, lysbilde 11]

### Likningen for et plan
$$\mathbf{n}\cdot\overrightarrow{P_0P}=a(x-x_0)+b(y-y_0)+c(z-z_0)=0\iff ax+by+cz=d,\quad d=ax_0+by_0+cz_0$$
| Symbol | Meaning | Unit |
|---|---|---|
| $P_0=(x_0,y_0,z_0)$ | kjent punkt i planet | — |
| $P=(x,y,z)$ | vilkårlig punkt i planet | — |
| $\mathbf{n}=(a,b,c)^\top$ | normalvektor | — |
| $d$ | konstant bestemt av $P_0$ | — |
[IMAX3012.pdf, s. 13, Definisjon 0.9]

### Normalvektor fra to vektorer i planet / flaten
$$\mathbf{n}=\mathbf{u}\times\mathbf{v},\qquad \mathbf{N}=\mathbf{r}_u\times\mathbf{r}_v$$
| Symbol | Meaning | Unit |
|---|---|---|
| $\mathbf{u},\mathbf{v}$ | to vektorer i planet, f.eks. $\overrightarrow{AB},\overrightarrow{AC}$ | — |
| $\mathbf{r}_u,\mathbf{r}_v$ | partiellderiverte av flateparametriseringen $\mathbf{r}(u,v)$ | — |
Brukes når $\mathbf{n}$ ikke er gitt direkte. For flater er $\mathbf{N}$ normal til tangentplanet i punktet. [IMAX3012.pdf, s. 13, 69]

## Worked example
**Eks. 0.5: planet gjennom tre punkter** [IMAX3012.pdf, s. 13]
Finn planet gjennom $A=(1,0,0)$, $B=(0,1,0)$, $C=(0,0,1)$.

1. **To vektorer i planet:** $\mathbf{u}=\overrightarrow{AB}=(-1,1,0)^\top$ og $\mathbf{v}=\overrightarrow{AC}=(-1,0,1)^\top$.
2. **Normalvektor ved kryssprodukt:**
   $$\mathbf{n}=\begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\-1&1&0\\-1&0&1\end{vmatrix}=(1\cdot1-0\cdot0)\mathbf{i}-\big((-1)\cdot1-0\cdot(-1)\big)\mathbf{j}+\big((-1)\cdot0-1\cdot(-1)\big)\mathbf{k}=(1,1,1)^\top$$
3. **Planlikningen** med $P_0=A$: $1(x-1)+1(y-0)+1(z-0)=0\iff x+y+z=1$.
4. **Kontroll:** $A$, $B$ og $C$ oppfyller alle $x+y+z=1$. ✓

## Faded example
**H2025 oppgave 11a: normalvektor og lengden av den** [Høst2025_IMAA3012_LF.pdf, s. 7–8]
Flaten er $\mathbf{r}(u,v)=(v\cos u,\ v\sin u,\ \tfrac12v^2)$ for $0\le u\le\pi$, $\sqrt3\le v\le2\sqrt2$. Finn $\mathbf{r}_u$, $\mathbf{r}_v$, $\mathbf{N}=\mathbf{r}_u\times\mathbf{r}_v$ og $\|\mathbf{N}\|$.

1. Deriver komponentvis med hensyn på $u$: $\mathbf{r}_u=(-v\sin u,\ v\cos u,\ 0)$.
2. **(try)** Deriver med hensyn på $v$. *Svar: $\mathbf{r}_v=(\cos u,\ \sin u,\ v)$.*
3. Sett opp $\mathbf{N}=\begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\-v\sin u&v\cos u&0\\\cos u&\sin u&v\end{vmatrix}$.
4. **(try)** $\mathbf{i}$-komponenten. *Svar: $v\cos u\cdot v-0\cdot\sin u=v^2\cos u$.*
5. **(try)** $\mathbf{j}$-komponenten (husk minus foran). *Svar: $-\big((-v\sin u)v-0\cdot\cos u\big)=v^2\sin u$.*
6. **(try)** $\mathbf{k}$-komponenten. *Svar: $(-v\sin u)\sin u-v\cos u\cos u=-v$.*
7. Altså er $\mathbf{N}=v^2\cos u\,\mathbf{i}+v^2\sin u\,\mathbf{j}-v\,\mathbf{k}$.
8. **(try)** Regn ut $\|\mathbf{N}\|$ og forenkle. *Svar: $\sqrt{v^4(\cos^2u+\sin^2u)+v^2}=\sqrt{v^4+v^2}=v\sqrt{v^2+1}$ (siden $v>0$).*

## Exam traps
- **Minustegnet på $\mathbf{j}$-leddet:** kofaktorutviklingen gir $-(\dots)\mathbf{j}$, slik Eks. 0.5 viser eksplisitt. Glemmer du det, blir både normalvektoren og planet feil. [IMAX3012.pdf, s. 13]
- **Kryssproduktet kan peke feil vei:** i V2026-mai 12b ga $(\mathbf{r}_{\text{vegg}})_h\times(\mathbf{r}_{\text{vegg}})_\varphi$ en normal som pekte *inn* i sylinderen, så fortegnet måtte snus for å få utadrettet normal. Rekkefølgen i kryssproduktet bestemmer retningen. Sjekk i ett velvalgt punkt. [26Kont_IMAx3012_LF.pdf, s. 10; Forelesning 14.pdf, «Bemerkning (lukkede flater)»]
- **Rekkefølgen av faktorene:** $\mathbf{r}_v\times\mathbf{r}_u=-\mathbf{r}_u\times\mathbf{r}_v$. Lengden er den samme (så arealet blir riktig), men fluksen får motsatt fortegn. [IMAX3012.pdf, s. 5, 105]
- **Skalar vs. vektor:** prikkprodukt (og divergens) gir et tall, mens kryssprodukt (og curl) gir en vektor. Eksamensalternativer der en divergens er skrevet som vektor er «helt på jordet» ifølge LF. [26Kont_IMAx3012_LF.pdf, s. 4; Forelesning27.pdf, Løsning 6]
- **Kryssprodukt i 2D:** bare definert i $\mathbb{R}^3$, så legg til $0$ som tredje komponent. [IMAX3012.pdf, s. 5]
- **Normalvektoren er sjelden gitt:** oppgaver gir tre punkter eller en flate, og du må lage $\mathbf{n}$ selv med kryssprodukt. [IMAX3012.pdf, s. 13; Forelesning28.pdf, Løsning 30]

## Past exam tasks
- **H2025 task 11a:** $\mathbf{r}_u$, $\mathbf{r}_v$, $\mathbf{N}=\mathbf{r}_u\times\mathbf{r}_v$ og $\|\mathbf{N}\|$ for $\mathbf{r}=(v\cos u, v\sin u, \tfrac12v^2)$. Svar: $v\sqrt{v^2+1}$. [Høst2025_IMAA3012_LF.pdf, s. 8]
- **V2026-feb task 13a:** samme oppgavetype med $\mathbf{r}=(v\cos u,\tfrac12v^2, v\sin u)$, som gir $\mathbf{N}=-v^2\cos u\,\mathbf{i}+v\,\mathbf{j}-v^2\sin u\,\mathbf{k}$. [26KontFebruar_IMAx3012_LF.pdf, s. 16]
- **V2026-feb task 7 (alternativ løsning):** $\mathbf{r}_u\times\mathbf{r}_v$ for kjegleflaten, og sjekk av at $z$-komponenten er positiv. [26KontFebruar_IMAx3012_LF.pdf, s. 6–7]
- **V2026-mai task 12b:** normalvektor til sylinderveggen via kryssprodukt, der fortegnet må snus for utadrettet normal. [26Kont_IMAx3012_LF.pdf, s. 10]
- Likningen for et plan er ikke spurt direkte på noen av de fire settene. Den øves i repetisjonssettet [Forelesning28.pdf, Oppgave 30].

## Test yourself
**Q:** Skriv planet gjennom $P_0=(x_0,y_0,z_0)$ med normal $\mathbf{n}=(a,b,c)^\top$ på formen $ax+by+cz=d$. Hva er $d$?
**A:** $d=ax_0+by_0+cz_0$. [IMAX3012.pdf, s. 13]

**Q:** Flaten $\mathbf{r}(u,v)=u\,\mathbf{i}+v\,\mathbf{j}+(u^2+v^2)\,\mathbf{k}$. Hva er tangentplanet i $(1,1,2)$?
**A:** $\mathbf{r}_u=(1,0,2)$ og $\mathbf{r}_v=(0,1,2)$ gir $\mathbf{N}=(-2,-2,1)$. Da er $-2(x-1)-2(y-1)+(z-2)=0$, altså $z=2x+2y-2$. [Forelesning28.pdf, Oppgave/Løsning 30]

**Q:** Hva er $|\mathbf{u}\times\mathbf{v}|$ for to parallelle vektorer, og hvorfor?
**A:** $0$, fordi $|\mathbf{u}\times\mathbf{v}|=\sin(\alpha)|\mathbf{u}||\mathbf{v}|$ og $\sin 0=\sin\pi=0$. [IMAX3012.pdf, s. 5]

**Q:** Du regner ut $\mathbf{r}_u\times\mathbf{r}_v$ for en lukket flate og skal ha utadrettet normal. Hva gjør du?
**A:** Sjekk retningen i ett velvalgt punkt. Peker den inn, bytter du fortegn (eller rekkefølge). [Forelesning 14.pdf, «Bemerkning (lukkede flater)»; 26Kont_IMAx3012_LF.pdf, s. 10]

**Q:** Er $\mathbf{u}\times\mathbf{v}$ et tall eller en vektor? Og $\mathbf{u}\cdot\mathbf{v}$?
**A:** $\mathbf{u}\times\mathbf{v}$ er en vektor og $\mathbf{u}\cdot\mathbf{v}$ er et tall. [IMAX3012.pdf, s. 4–5]

## Sources
- [IMAX3012.pdf, s. 3–5, 9, 12–13, 30, 69, 105]
- [Forelesning1.pdf, lysbilde 6–11]
- [Forelesning 14.pdf, «Case 2: flaten er parametrisert»]
- [Forelesning27.pdf, Løsning 6]
- [Forelesning28.pdf, Oppgave/Løsning 30]
- [Høst2025_IMAA3012_LF.pdf, s. 7–8]
- [26KontFebruar_IMAx3012_LF.pdf, s. 6–7, 16]
- [26Kont_IMAx3012_LF.pdf, s. 4, 10]
