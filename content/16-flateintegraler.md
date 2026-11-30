---
slug: 16-flateintegraler
title: Flateintegraler av funksjoner og arealet av parametriske flater
topic: kurver-og-flater
exam_weight: high
exam_weight_note: "Langsvar på 2 av 4 sett med samme oppsett: H2025 11b–c (areal 19π/3, z̄ med dblquad) og V2026-feb 13b–c (areal, treghetsmoment av flate); F27 oppg. 20 og F28 oppg. 36"
builds_on: [01-vektorer-og-plan, 06-anvendelser-dobbeltintegral, 08-variabelbytte-jacobi, 12-tyngdepunkt-og-treghetsmoment, 13-numerisk-integrasjon, 15-parametriske-flater]
used_in: [12-tyngdepunkt-og-treghetsmoment, 23-fluksintegraler-3d]
sources: ["IMAX3012.pdf", "Forelesning9.pdf", "Formelark_Matte3.pdf", "Forelesning27.pdf", "Forelesning28.pdf", "Høst2025_IMAA3012_LF.pdf", "26KontFebruar_IMAx3012_LF.pdf"]
---

## Pretest
**Q:** Hvordan defineres flateintegralet av $f$ over en flate $F$ parametrisert av $\mathbf{r}(u,v)$, $(u,v)\in D$?
**A:** $\iint_Ff\,dS=\iint_Df(\mathbf{r}(u,v))\,\|\mathbf{r}_u\times\mathbf{r}_v\|\,dA$. [IMAX3012.pdf, s. 70, Def. 1.18]

**Q:** Hva er arealet av flaten?
**A:** $\iint_D\|\mathbf{r}_u\times\mathbf{r}_v\|\,dA$, forutsatt at flaten dekkes nøyaktig én gang. [IMAX3012.pdf, s. 71, Def. 1.19]

**Q:** Kan du finne $\|\mathbf{r}_u\times\mathbf{r}_v\|$ uten å regne ut kryssproduktet?
**A:** Ja, med Lagranges triks: $\sqrt{\mathbf{r}_u^2\mathbf{r}_v^2-(\mathbf{r}_u\cdot\mathbf{r}_v)^2}$. [IMAX3012.pdf, s. 70–71]

## Mental model
Et flateintegral er et dobbeltintegral over parameterområdet $D$. Hver lille rute $du\,dv$ i $D$ blir et lite parallellogram på flaten, utspent av $\mathbf{r}_u\,du$ og $\mathbf{r}_v\,dv$, og arealet av det er $\|\mathbf{r}_u\times\mathbf{r}_v\|\,du\,dv$. [IMAX3012.pdf, s. 69–70] Faktoren $\|\mathbf{r}_u\times\mathbf{r}_v\|$ er altså en strekkfaktor, nøyaktig samme rolle som Jacobideterminanten spilte for variabelbytte. Forskjellen er at avbildningen går fra 2D inn i 3D, så Jacobimatrisen $J=(\mathbf{r}_u\ \mathbf{r}_v)$ er $3\times2$. Da bruker vi $\sqrt{\det(J^\top J)}$ i stedet for $|\det J|$. [IMAX3012.pdf, s. 71–72] Med $f=1$ får du areal, med $f=z$ delt på arealet får du $\bar z$, og med $f=D^2$ får du treghetsmoment. [Høst2025_IMAA3012_LF.pdf, s. 8–9; 26KontFebruar_IMAx3012_LF.pdf, s. 16] Spesialtilfellet $z=f(x,y)$ gir tilbake formelen $\sqrt{f_x^2+f_y^2+1}$ fra side 06. [IMAX3012.pdf, s. 72]

## Concepts and definitions
- **Flateintegral (skalar)**: $\iint_Ff\,dS:=\iint_Df(\mathbf{r}(u,v))\,\|\mathbf{n}\|\,dA$ med $\mathbf{n}=\mathbf{r}_u\times\mathbf{r}_v$. [IMAX3012.pdf, s. 70, Def. 1.18; Forelesning9.pdf, lysbilde 16]
- **Arealelement**: $dS=\|\mathbf{r}_u\times\mathbf{r}_v\|\,dA$. [Formelark_Matte3.pdf, s. 6]
- **Lagranges identitet**: $\|\mathbf{x}\times\mathbf{y}\|^2=(\mathbf{x}\cdot\mathbf{x})(\mathbf{y}\cdot\mathbf{y})-(\mathbf{x}\cdot\mathbf{y})^2$, der $\mathbf{x}^2:=\mathbf{x}\cdot\mathbf{x}$. [IMAX3012.pdf, s. 70–71; Forelesning9.pdf, lysbilde 17]
- **Areal av parametrisk flate**: $\iint_D\|\mathbf{r}_u\times\mathbf{r}_v\|\,dA$, med krav om at flaten dekkes nøyaktig én gang. [IMAX3012.pdf, s. 71, Def. 1.19]
- **Kobling til Jacobi**: $\det(J^\top J)=\mathbf{r}_u^2\mathbf{r}_v^2-(\mathbf{r}_u\cdot\mathbf{r}_v)^2=\|\mathbf{r}_u\times\mathbf{r}_v\|^2$. For en kvadratisk $J$ er $\sqrt{\det(J^\top J)}=|\det J|$. [IMAX3012.pdf, s. 71–72]
- **Graf $z=f(x,y)$**: $dS=\sqrt{f_x^2+f_y^2+1}\,dA$. [IMAX3012.pdf, s. 72, (1.16); Formelark_Matte3.pdf, s. 6]
- **Graf i polarkoordinater $z=f(r,\theta)$**: $dS=\sqrt{(rf_r)^2+f_\theta^2+r^2}\,dr\,d\theta$. [Formelark_Matte3.pdf, s. 6]
- **Valg av koordinater**: la symmetrien avgjøre. Med sylindersymmetri bruker du polar- eller sylinderkoordinater. [IMAX3012.pdf, s. 73]

## Visuals
- **Rute i $D$ blir parallellogram på flaten** · to paneler [Forelesning9.pdf, lysbilde 5; IMAX3012.pdf, s. 31, Figur 1.6]
  - Venstre: en rute $du\times dv$ i $D$. Høyre: parallellogrammet utspent av $\mathbf{r}_u\,du$ og $\mathbf{r}_v\,dv$, med $\mathbf{n}$ vinkelrett. Merk «areal $=\|\mathbf{r}_u\times\mathbf{r}_v\|\,du\,dv$».
- **Paraboloidekuppel over enhetsdisken** · 3D-plott [IMAX3012.pdf, s. 73, Eks. 1.38; Forelesning9.pdf, lysbilde 20]
  - Grafen til $f=2-x^2-y^2$ over $x^2+y^2\le1$, med $z\in[1,2]$ og disken $D$ skyggelagt i $xy$-planet.
- **Halv paraboloide-«bolle» fra eksamen** · 3D-plott [Høst2025_IMAA3012_LF.pdf, s. 7–8]
  - $\mathbf{r}(u,v)=(v\cos u,v\sin u,\tfrac12v^2)$ for $0\le u\le\pi$, $\sqrt3\le v\le2\sqrt2$. Det er en halv ring av en paraboloide, mellom høydene $z=1.5$ og $z=4$.
- **Fra Jacobi til flateareal** · flytdiagram [IMAX3012.pdf, s. 71–72]
  - Tre bokser:
    - $2\to2$: $|\det J|$.
    - $2\to3$: $J$ er $3\times2$, så $\det$ er ikke definert, og du bruker $\sqrt{\det(J^\top J)}=\|\mathbf{r}_u\times\mathbf{r}_v\|$.
    - $J$ kvadratisk: $\sqrt{\det(J^\top J)}=|\det J|$.
- **Interactive plot**: arealet av $z=2-x^2-y^2$ over disken $x^2+y^2\le R^2$. Slider: $R\in[0,1]$. Vis kuppelen, integranden $\sqrt{4r^2+1}$ og arealet $\tfrac\pi6\big((4R^2+1)^{3/2}-1\big)$ sammenlignet med diskarealet $\pi R^2$. Ved $R=1$ blir arealet $\tfrac\pi6(\sqrt{125}-1)\approx5.33$. [IMAX3012.pdf, s. 73]

## Equations
> GAP: kursmaterialet oppgir ingen enheter for flateintegraler. Enhetskolonnen står derfor som «—».

### Flateintegral av funksjon
$$\iint_Ff\,dS=\iint_Df\big(\mathbf{r}(u,v)\big)\,\|\mathbf{r}_u\times\mathbf{r}_v\|\,du\,dv$$
| Symbol | Meaning | Unit |
|---|---|---|
| $\mathbf{r}(u,v)$ | parametrisering, $(u,v)\in D$ | — |
| $\|\mathbf{r}_u\times\mathbf{r}_v\|$ | arealskaleringsfaktor | — |
[IMAX3012.pdf, s. 70]

### Lagranges triks
$$\|\mathbf{r}_u\times\mathbf{r}_v\|=\sqrt{\mathbf{r}_u^2\,\mathbf{r}_v^2-(\mathbf{r}_u\cdot\mathbf{r}_v)^2}$$
| Symbol | Meaning | Unit |
|---|---|---|
| $\mathbf{r}_u^2$ | $\mathbf{r}_u\cdot\mathbf{r}_u$ | — |
Uten kryssprodukt. «Potenser av vektorer er sketchy greier», men akkurat potensen 2 fungerer som forkortelse. [IMAX3012.pdf, s. 70–71]

### Areal av parametrisk flate (1.15)
$$\text{Areal}=\iint_D\|\mathbf{r}_u\times\mathbf{r}_v\|\,dA=\iint_D\sqrt{\mathbf{r}_u^2\mathbf{r}_v^2-(\mathbf{r}_u\cdot\mathbf{r}_v)^2}\,dA$$
| Symbol | Meaning | Unit |
|---|---|---|
| $D$ | parameterområde, dekket én gang | — |
[IMAX3012.pdf, s. 71]

### Graf, i kartesiske og polare koordinater
$$dS=\sqrt{f_x^2+f_y^2+1}\,dA,\qquad dS=\sqrt{(rf_r)^2+f_\theta^2+r^2}\,dr\,d\theta$$
| Symbol | Meaning | Unit |
|---|---|---|
| $f_x,f_y$ / $f_r,f_\theta$ | partiellderiverte av høyden | — |
[IMAX3012.pdf, s. 72; Formelark_Matte3.pdf, s. 6]

## Worked example
**H2025 oppgave 11b: arealet av $\mathbf{r}(u,v)=(v\cos u,\ v\sin u,\ \tfrac12v^2)$, $0\le u\le\pi$, $\sqrt3\le v\le2\sqrt2$** [Høst2025_IMAA3012_LF.pdf, s. 8]
1. **Fra 11a** (se side 01): $\mathbf{N}=v^2\cos u\,\mathbf{i}+v^2\sin u\,\mathbf{j}-v\,\mathbf{k}$ og $\|\mathbf{N}\|=v\sqrt{1+v^2}$.
2. **Sett opp**: $A=\int_0^\pi\int_{\sqrt3}^{2\sqrt2}v\sqrt{1+v^2}\,dv\,du$.
3. Integranden avhenger ikke av $u$, så $u$-integralet gir faktoren $\pi$.
4. **Antiderivert**: $\int v\sqrt{1+v^2}\,dv=\tfrac13(1+v^2)^{3/2}$.
5. **Sett inn**: $\pi\big[\tfrac13(1+v^2)^{3/2}\big]_{\sqrt3}^{2\sqrt2}=\pi\big(\tfrac{27}3-\tfrac83\big)=\pi\big(9-\tfrac83\big)=\tfrac{19\pi}3$.

## Faded example
**Forelesning 27 oppg. 20: arealet av kjegleflaten $\mathbf{r}(u,v)=(u\cos v,u\sin v,u)$, $0\le u\le2$, $0\le v\le2\pi$** [Forelesning27.pdf, Oppgave/Løsning 20]
1. **(try)** Finn $\mathbf{r}_u$ og $\mathbf{r}_v$. *Svar: $\mathbf{r}_u=(\cos v,\sin v,1)$ og $\mathbf{r}_v=(-u\sin v,u\cos v,0)$.*
2. **(try)** Regn ut $\mathbf{N}=\mathbf{r}_u\times\mathbf{r}_v$. *Svar: $(-u\cos v,\,-u\sin v,\,u)$.*
3. **(try)** Finn $\|\mathbf{N}\|$. *Svar: $\sqrt{u^2\cos^2v+u^2\sin^2v+u^2}=\sqrt2\,u$.*
4. **(try, valgfritt)** Sjekk med Lagranges triks. *Svar: $\mathbf{r}_u^2=2$, $\mathbf{r}_v^2=u^2$ og $\mathbf{r}_u\cdot\mathbf{r}_v=0$, så $\sqrt{2u^2}=\sqrt2u$.*
5. **(try)** Regn ut arealet. *Svar: $\int_0^{2\pi}\int_0^2\sqrt2\,u\,du\,dv=2\pi\cdot\sqrt2\cdot2=4\sqrt2\,\pi\approx17.77$.*

## Exam traps
- **Fortegnsfeil i formelarket**: formelarket skriver $dS=\sqrt{(\mathbf{r}_u\cdot\mathbf{r}_u)(\mathbf{r}_v\cdot\mathbf{r}_v)+(\mathbf{r}_u\cdot\mathbf{r}_v)^2}\,dA$. Riktig fortegn er **minus**, slik notatene har det. [Formelark_Matte3.pdf, s. 6; IMAX3012.pdf, s. 71]
  > SOURCE ERROR: formelarket (Vedlegg A.5) har $+(\mathbf{r}_u\cdot\mathbf{r}_v)^2$ der det skal være $-$. Notatene, s. 71, har riktig fortegn. Venstresiden i samme definisjon skriver $h(\mathbf{r})$, mens høyresiden bruker $f$. [Formelark_Matte3.pdf, s. 6]
- **Dekket mer enn én gang**: arealformelen krever at $D$ dekker flaten nøyaktig én gang. [IMAX3012.pdf, s. 71]
- **Glemme $\|\mathbf{N}\|$ i flateintegral**: $\iint_Sz\,dS\ne\iint_Dz\,dA$. I H2025 11c blir integranden $\tfrac12v^2\cdot v\sqrt{1+v^2}$. [Høst2025_IMAA3012_LF.pdf, s. 8–9]
- **Dobbel høyde gir ikke dobbelt areal**: $g\to2g$ endrer integranden ikke-lineært. [Forelesning28.pdf, Løsning 36d]
- **`dblquad` med integrand uavhengig av den ene variabelen**: lambdaen må likevel ta begge argumentene (`lambda y,x:`). [26KontFebruar_IMAx3012_LF.pdf, s. 17]
- **Bruk resultatet fra a)**: LF påpeker at når $\|\mathbf{N}\|$ allerede er regnet ut, trengs ikke Lagranges triks. [Høst2025_IMAA3012_LF.pdf, s. 8]

## Past exam tasks
- **H2025 task 11b**: areal $\tfrac{19\pi}3$ (for hånd eller med `sympy.integrate`). [Høst2025_IMAA3012_LF.pdf, s. 8]
- **H2025 task 11c**: $\bar z=\tfrac1A\iint_Sz\,dS=\tfrac3{2\cdot19\pi}\iint_Dv^3\sqrt{1+v^2}\,dA\approx2.832$ med `dblquad`. [Høst2025_IMAA3012_LF.pdf, s. 8–9]
- **V2026-feb task 13b**: areal $\tfrac{19\pi}3$ (samme flate, med $y$ og $z$ byttet om). [26KontFebruar_IMAx3012_LF.pdf, s. 16]
- **V2026-feb task 13c**: $\iint_S(x^2+z^2)\,dS=\iint_Dv^3\sqrt{1+v^2}\,dA\approx56.3476$ med `dblquad`. [26KontFebruar_IMAx3012_LF.pdf, s. 16–17]

> Merk: i H2025 11c står faktoren som «$\tfrac3{2\pi}$» i teksten, mens koden deler på $2\cdot19\pi$. Riktig er $\tfrac{1}{A}\cdot\tfrac12=\tfrac{3}{2\cdot19\pi}$, som koden bruker. [Høst2025_IMAA3012_LF.pdf, s. 8–9]

## Test yourself
**Q:** Vis med kuleparametriseringen at overflaten til en kule med radius $a$ er $4\pi a^2$.
**A:** Med $\mathbf{r}=(a\sin u\cos v,a\sin u\sin v,a\cos u)$ er $\|\mathbf{r}_u\times\mathbf{r}_v\|=a^2\sin u$, så $\int_0^{2\pi}\int_0^\pi a^2\sin u\,du\,dv=4\pi a^2$.
> GAP: oppgaven er gitt i Forelesning 9, men løsningen står ikke i filene. Svaret over er standardresultatet oppgaven ber deg vise. [Forelesning9.pdf, lysbilde 21]

**Q:** Arealet av $z=2-x^2-y^2$ over enhetsdisken?
**A:** $\iint\sqrt{4r^2+1}\,r\,dr\,d\theta=\pi\int_0^1\sqrt{4u+1}\,du=\tfrac\pi6(\sqrt{125}-1)$. [IMAX3012.pdf, s. 73, Eks. 1.38]

**Q:** Hvorfor er $\|\mathbf{r}_u\times\mathbf{r}_v\|$ «en Jacobideterminant i forkledning»?
**A:** Den er $\sqrt{\det(J^\top J)}$ for $J=(\mathbf{r}_u\ \mathbf{r}_v)$, altså arealskaleringen fra $D$ til flaten. For kvadratisk $J$ er det $|\det J|$. [IMAX3012.pdf, s. 71–72]

**Q:** Hva er $\|\mathbf{r}_x\times\mathbf{r}_y\|$ for $\mathbf{r}=(x,y,g(x,y))$?
**A:** $\sqrt{1+g_x^2+g_y^2}$. [Forelesning28.pdf, Løsning 36a]

## Sources
- [IMAX3012.pdf, s. 69–73]
- [Formelark_Matte3.pdf, s. 6]
- [Forelesning9.pdf, lysbilde 16–22]
- [Forelesning27.pdf, Oppgave/Løsning 20]
- [Forelesning28.pdf, Løsning 36]
- [Høst2025_IMAA3012_LF.pdf, s. 7–9]
- [26KontFebruar_IMAx3012_LF.pdf, s. 16–17]
