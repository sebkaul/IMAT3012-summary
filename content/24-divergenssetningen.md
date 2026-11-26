---
slug: 24-divergenssetningen
title: Divergenssetningen (Gauss' teorem) – lukking, gradientversjon og anvendelser
topic: integralteoremer
exam_weight: high
exam_weight_note: "Langsvar i alle fire sett: H2025 13d (Φ2 via Gauss), V2026-feb 12d (S1 via Gauss), V2026-mai 12 (kontroll 135π), Prøve 2025 10 (boks, 225). Brukes i tillegg i alle utledninger av bevaringslover (H2025 10, V2026-feb 10, Prøve 14)."
builds_on: [09-trippelintegraler-kartesisk, 10-sylinderkoordinater, 18-divergens-curl-laplace, 22-greens-teorem, 23-fluksintegraler-3d]
used_in: [25-stokes-teorem, 28-varmeligningen-bevaringslov, 32-evm-prinsipp, 35-formelark]
sources: ["IMAX3012.pdf", "Forelesning16.pdf", "Høst2025_IMAA3012_LF.pdf", "26KontFebruar_IMAx3012_LF.pdf", "26Kont_IMAx3012_LF.pdf", "25Prove_IMAx3012_LF.pdf", "Forelesning27.pdf"]
---

## Pretest
**Q:** Hva sier divergenssetningen?
**A:** $\iint_S\mathbf{F}\cdot d\mathbf{S}=\iiint_V\operatorname{div}\mathbf{F}\,dV$ for en lukket flate $S=\partial V$ med normal ut av $V$. [IMAX3012.pdf, s. 108; Forelesning16.pdf, lysbilde 4]

**Q:** Flaten din er åpen, for eksempel en paraboloide uten bunn. Kan du fortsatt bruke Gauss?
**A:** Ja. Legg på et flatt lokk $L$, bruk Gauss på det lukkede legemet, og trekk fra fluksen gjennom lokket. [Forelesning16.pdf, lysbilde 13]

**Q:** $\mathbf{F}=\mathbf{r}/\|\mathbf{r}\|^3$ har $\operatorname{div}\mathbf{F}=0$. Er fluksen ut av enhetskula da $0$?
**A:** Nei, den er $4\pi$. Origo ligger inni, og der er feltet ikke deriverbart, så teoremet gjelder ikke. [Forelesning16.pdf, lysbilde 9]

## Mental model
Gauss er Greens teorem ett hakk opp. Fluksen ut gjennom en lukket flate er lik trippelintegralet av divergensen over volumet inni. [Forelesning16.pdf, lysbilde 3; IMAX3012.pdf, s. 108] Hvis du ser på div som en derivasjon, er det samme mønster som analysens fundamentalteorem. [Forelesning16.pdf, lysbilde 3] Beviset bygger på kansellering. Del $V$ i celler: hver indre flate deles av to celler med motsatt rettet normal, så bare den ytre randen blir igjen. Hver celle bidrar med omtrent $\operatorname{div}\mathbf{F}\cdot$(volum). [Forelesning16.pdf, lysbilde 5] Fysisk er $\iiint_V\operatorname{div}\mathbf{F}\,dV$ total produksjon inni, altså kilder minus sluk, og alt det må ut gjennom randen. [Forelesning16.pdf, lysbilde 6] På eksamen brukes setningen nesten alltid som snarvei. En vanskelig fluks blir enten et enkelt volumintegral, eller (total fluks) − (fluks gjennom et lett lokk). [Høst2025_IMAA3012_LF.pdf, s. 13; 26KontFebruar_IMAx3012_LF.pdf, s. 15]

## Concepts and definitions
- **Forutsetninger**: $V$ er et enkelt, lukket 3D-område uten hull. Randflaten $S$ er stykkevis glatt med normal $\hat{\mathbf{n}}$ ut. $\mathbf{F}$ har kontinuerlige førsteordens partiellderiverte. [IMAX3012.pdf, s. 108 (fotnote 5); Forelesning16.pdf, lysbilde 4]
- **Hulrom**: en kule med hulrom krever samme oppdelingstriks som ringen i Greens teorem. [Forelesning16.pdf, lysbilde 4]
- **Når forutsetningene svikter**: for $\mathbf{F}=\mathbf{r}/\|\mathbf{r}\|^3$ er $\operatorname{div}\mathbf{F}=0$ på $\mathbb{R}^3\setminus\{0\}$. Ligger origo utenfor $V$, er fluksen $0$. Ligger origo innenfor, er fluksen $4\pi$. [Forelesning16.pdf, lysbilde 9]
- **Fysisk tolkning**: $\operatorname{div}\mathbf{F}>0$ betyr kilde inni og positiv netto fluks ut. $\operatorname{div}\mathbf{F}=0$ betyr at alt som renner inn, renner ut, og fluksen er $0$. [Forelesning16.pdf, lysbilde 6]
- **Lukketrikset**: $\iint_S\mathbf{F}\cdot d\mathbf{S}=\iiint_V\operatorname{div}\mathbf{F}\,dV-\iint_L\mathbf{F}\cdot d\mathbf{S}$. Lokket orienteres ut av $V$, som regel motsatt av $S$. «Tegn en figur før du setter fortegn.» [Forelesning16.pdf, lysbilde 13]
- **Gradientversjon (Setning 2.8.2)**: $\iiint_V\nabla\varphi\,dV=\iint_S\varphi\,\hat{\mathbf{n}}\,dS$, tatt komponentvis. Den utledes fra $\operatorname{div}(\varphi\mathbf{i})=\nabla\varphi\cdot\mathbf{i}$ og tilsvarende for $\mathbf{j}$ og $\mathbf{k}$. [IMAX3012.pdf, s. 111; Forelesning16.pdf, lysbilde 15]
- **Div som grenseverdi**: $\operatorname{div}\mathbf{F}(P)=\lim_{\varepsilon\to0}\frac{1}{\frac43\pi\varepsilon^3}\iint_{S_\varepsilon}\mathbf{F}\cdot d\mathbf{S}$. [Forelesning16.pdf, lysbilde 21]
- **Volum via fluks**: $V=\tfrac13\iint_S\mathbf{r}\cdot\hat{\mathbf{n}}\,dS$, fordi $\operatorname{div}\mathbf{r}=3$. [Forelesning16.pdf, lysbilde 20]
- **Bevaringslover**: den integrale balansen $\iint_{\Gamma_0}\mathbf{J}\cdot d\mathbf{S}=\iiint_{\Omega_0}\nabla\cdot\mathbf{J}\,dV$, sammen med at $\Omega_0$ er vilkårlig, gir den lokale PDE-en. [Forelesning27.pdf, Løsning 9]

## Visuals
- **Volum med utadrettet normal** · 3D-skisse [IMAX3012.pdf, s. 109, Figur 2.9; Forelesning16.pdf, lysbilde 4]
  - $V$, randflaten $S=\partial V$ og normalpiler $\hat{\mathbf{n}}$ ut.
- **Kansellering mellom celler** · 2-panel [Forelesning16.pdf, lysbilde 5]
  - $V_1$ og $V_2$ deler en flate. De to motsatte normalene (rødt) kansellerer, og bare den ytre randen står igjen.
- **Kilde kontra ingen kilde** · 2-panel [Forelesning16.pdf, lysbilde 6]
  - Til venstre: kilde inni, piler ut, positiv fluks. Til høyre: feltet passerer gjennom, fluks $0$.
- **Lukking med lokk** · skisse [Forelesning16.pdf, lysbilde 13]
  - En åpen kuppel $S$ og et flatt lokk $L$ med normal ut av $V$, motsatt av $S$ sin orientering.
- **Origo inni eller utenfor** · 2-panel [Forelesning16.pdf, lysbilde 9]
  - Den samme flaten flyttet slik at origo ligger utenfor (fluks $0$) eller inni (fluks $4\pi$).
- **Interactive plot**: kule med radius $a$ og to felt å velge mellom.
  - (i) $\mathbf{F}=x\,\mathbf{i}+y\,\mathbf{j}+z\,\mathbf{k}$: vis begge regneveier side om side, $\operatorname{div}\mathbf{F}\cdot V=3\cdot\tfrac43\pi a^3$ og $\mathbf{F}\cdot\hat{\mathbf{n}}\cdot\text{areal}=a\cdot4\pi a^2$. Begge gir $4\pi a^3$.
  - (ii) $\mathbf{F}=\mathbf{r}/\|\mathbf{r}\|^3$ med sentrum $c$ på $x$-aksen. Fluksen er $4\pi$ hvis $|c|<a$ og $0$ hvis $|c|>a$.
  - Slidere: $a\in[0.5,3]$, $c\in[0,6]$. Forelesningen bruker sentrum $(5,0,0)$ med radius 1 og sentrum i origo med radius 3.
  - [Forelesning16.pdf, lysbilde 9, 11, 20]

## Equations
### Divergenssetningen (Teorem 2.8.1)
$$\iint_S\mathbf{F}\cdot d\mathbf{S}=\iiint_V\operatorname{div}\mathbf{F}\,dV,\qquad S=\partial V,\ \hat{\mathbf{n}}\text{ ut}$$
| Symbol | Meaning | Unit |
|---|---|---|
| $V$ | enkelt, lukket område | — |
| $S=\partial V$ | randflaten, stykkevis glatt | — |
| $\operatorname{div}\mathbf{F}=\nabla\cdot\mathbf{F}$ | kildetetthet | — |
Gyldighet: $\mathbf{F}$ må være $C^1$ i hele $V$. [IMAX3012.pdf, s. 108; Forelesning16.pdf, lysbilde 4]

### Lukketrikset
$$\iint_S\mathbf{F}\cdot d\mathbf{S}=\iiint_V\operatorname{div}\mathbf{F}\,dV-\iint_L\mathbf{F}\cdot d\mathbf{S}$$
| Symbol | Meaning | Unit |
|---|---|---|
| $L$ | lokk, orientert ut av $V$ | — |
[Forelesning16.pdf, lysbilde 13]

### Gradientversjon (Setning 2.8.2)
$$\iiint_V\nabla\varphi\,dV=\iint_S\varphi\,\hat{\mathbf{n}}\,dS$$
| Symbol | Meaning | Unit |
|---|---|---|
| $\varphi$ | kontinuerlig deriverbar skalarfunksjon | — |
Begge sider er vektorer og integreres komponentvis. [IMAX3012.pdf, s. 111; Forelesning16.pdf, lysbilde 15]

### Gauss' lov fra Maxwell
$$\nabla\cdot\mathbf{E}=\frac{\rho}{\varepsilon}\ \Rightarrow\ \iint_S\mathbf{E}\cdot d\mathbf{S}=\frac{Q}{\varepsilon},\qquad \mathbf{E}(r)=\frac{1}{4\pi\varepsilon}\frac{Q}{r^2}\hat{\mathbf{r}}$$
| Symbol | Meaning | Unit |
|---|---|---|
| $\rho$ | ladningstetthet | C/m³ |
| $Q$ | total ladning | C |
| $\varepsilon$ | permittivitet | — (GAP: enheten er ikke oppgitt) |
[IMAX3012.pdf, s. 112–113; Forelesning16.pdf, lysbilde 16–17]
> SOURCE ERROR: notatene skriver $\iiint\nabla\cdot\mathbf{E}\,dV=Q$. Det skal være $Q/\varepsilon_0$, ellers mangler $1/\varepsilon_0$ i sluttsvaret som de oppgir. [IMAX3012.pdf, s. 113]

### Arkimedes (oppdrift)
$$\mathbf{F}_{\text{oppdrift}}=-\iint_S p\,\hat{\mathbf{n}}\,dS=-\iiint_V\nabla p\,dV=\rho gV\,\mathbf{k},\qquad \nabla p=-\rho g\,\mathbf{k}$$
| Symbol | Meaning | Unit |
|---|---|---|
| $p$ | hydrostatisk trykk, $p_0-\rho gz$ ($z$ opp) | — (GAP) |
| $\rho$ | væskens tetthet | — (GAP) |
| $g$ | tyngdeakselerasjon | m/s² |
[Forelesning16.pdf, lysbilde 18–19; IMAX3012.pdf, s. 113–114]
> SOURCE ERROR: notatene måler $z$ som dybde, men skriver $\nabla p=\rho g\mathbf{k}$ og $\mathbf{F}=+\iint p\,\hat{\mathbf{n}}\,dS$. Begge fortegnene er feil (trykket presser innover), og feilene kansellerer hverandre. Notatene erstatter også $\hat{\mathbf{n}}$ med $\mathbf{k}$ i (2.12), noe som ikke holder generelt. Lær fortegnene fra forelesningen (lysbilde 18). [IMAX3012.pdf, s. 113–114]

## Worked example
**H2025 oppgave 13d: fluksen gjennom paraboloiden $S_2$ ($z=3-r^2$, normal ut) for $\mathbf{F}=(2x,\ 3xz+2y,\ 4+2z+e^{(x^2+y^2)/3})$** [Høst2025_IMAA3012_LF.pdf, s. 13–14]
1. Divergens: $\nabla\cdot\mathbf{F}=2+2+2=6$. Det stygge $e$-leddet avhenger ikke av $z$ og forsvinner.
2. Gauss på hele $\partial T=S_1\cup S_2$ gir $\Phi_1+\Phi_2=\iiint_T6\,dV=6V$.
3. Volum med tverrsnitt: $V=\int_0^3\pi(3-z)\,dz=\tfrac92\pi$, så $6V=27\pi$.
4. Bunnen er regnet ut fra før (side 23): $\Phi_1=-\pi(9+3e)$.
5. $\Phi_2=6V-\Phi_1=27\pi+\pi(9+3e)=(36+3e)\pi$.

## Faded example
**V2026-feb oppgave 12d: kjegla $V$ ($r\le z\le2$), $\mathbf{G}=x\,\mathbf{i}+y\,\mathbf{j}+(2+z)\mathbf{k}$. Finn fluksen gjennom kjegleflaten $S_1$ med Gauss.** [26KontFebruar_IMAx3012_LF.pdf, s. 15]
1. **(try)** Hva er $\nabla\cdot\mathbf{G}$? *Svar: $1+1+1=3$.*
2. **(try)** Hva er volumet av kjegla i sylinderkoordinater? *Svar: $\int_0^2\int_0^{2\pi}\int_r^2r\,dz\,d\theta\,dr=\tfrac83\pi$.*
3. **(try)** Hva er fluksen gjennom lokket $S_2$ ($z=2$, normal $\mathbf{k}$)? *Svar: $\mathbf{G}\cdot\mathbf{k}=4$, så $4\cdot\pi\cdot2^2=16\pi$.*
4. **(try)** Sett sammen. *Svar: $\iint_{S_1}=3\cdot\tfrac83\pi-16\pi=-8\pi$.*

> SOURCE ERROR: LF linje (6) skriver «$-8\pi(\omega+1)$», som er en skrivefeil. Riktig ledd er $-16\pi$, og LF bruker selv $16\pi$ i linja under. [26KontFebruar_IMAx3012_LF.pdf, s. 15]

## Exam traps
- **Lokket får feil fortegn**: lokket skal ha normal ut av $V$. For bunnen er det $-\mathbf{k}$, ikke $+\mathbf{k}$. [Forelesning16.pdf, lysbilde 13; Høst2025_IMAA3012_LF.pdf, s. 13]
- **Gauss brukt på en åpen flate**: du må lukke flaten og trekke fra lokket. [Forelesning16.pdf, lysbilde 13; 26KontFebruar_IMAx3012_LF.pdf, s. 15]
- **Singularitet inni $V$**: for $\mathbf{r}/\|\mathbf{r}\|^3$ er fluksen $4\pi$ selv om $\operatorname{div}=0$, hvis origo ligger inni. Det er samme felle som i Eksempel 2.22 (Green). [Forelesning16.pdf, lysbilde 9]
- **Å regne seks sideflater**: en boks skal løses med Gauss. $\operatorname{div}=3$ gir $3\cdot5\cdot5\cdot3=225$. [25Prove_IMAx3012_LF.pdf, s. 21]
- **Stygge ledd som skremmer**: ledd av typen $\sin(5y^2+3)$ i $x$-komponenten eller $e^{(x^2+y^2)/3}$ i $z$-komponenten forsvinner når du deriverer. Regn div før du gir opp. [25Prove_IMAx3012_LF.pdf, s. 21; Høst2025_IMAA3012_LF.pdf, s. 13]
- **Curl-ledd i et felt**: $\operatorname{div}(\nabla\times\mathbf{F})=0$, så curl-delen av $\mathbf{G}$ bidrar ikke til divergensen. [26KontFebruar_IMAx3012_LF.pdf, s. 15]

> SOURCE ERROR (videreført fra side 23): notatenes Eks. 2.27 oppgir $\tfrac73\pi$ for den lukkede halvkula. Gauss gir $3\cdot\tfrac23\pi=2\pi$. [IMAX3012.pdf, s. 108]

## Past exam tasks
- **H2025 task 13b, d**: $\nabla\cdot\mathbf{F}=6$, $V=\tfrac92\pi$, $\Phi_2=(36+3e)\pi$. [Høst2025_IMAA3012_LF.pdf, s. 13–14]
- **V2026-feb task 12a–d**: $V=\tfrac83\pi$, $\nabla\cdot\mathbf{G}=3$, lokk $16\pi$, kjegleflate $-8\pi$. [26KontFebruar_IMAx3012_LF.pdf, s. 15]
- **V2026-mai task 12**: Gauss som kontroll: $\nabla\cdot\mathbf{F}=3$ gir $3\cdot45\pi=135\pi=45\pi+0+90\pi$. [26Kont_IMAx3012_LF.pdf, s. 10]
- **Prøve 2025 task 10**: boks $[0,5]^2\times[0,3]$, $\nabla\cdot\mathbf{F}=3$, svar $225$. [25Prove_IMAx3012_LF.pdf, s. 21]
- **H2025 10 / V2026-feb 10 / Prøve 14**: Gauss er steget fra integral til lokal form i utledningen av bevaringslover. Se side 28. [Forelesning27.pdf, Løsning 9]

## Test yourself
**Q:** Hva er fluksen av $\mathbf{F}=-\tfrac yz\,\mathbf{i}+\tfrac xz\,\mathbf{j}$ ut av kuben $1\le x\le4$, $2\le y\le5$, $-5\le z\le-2$?
**A:** $\nabla\cdot\mathbf{F}=0$, og $z\neq0$ i kuben, så fluksen er $0$. [IMAX3012.pdf, s. 110; Forelesning16.pdf, lysbilde 7]

**Q:** Hva er fluksen av $\mathbf{F}=xy\,\mathbf{i}-\tfrac12y^2\,\mathbf{j}+z\,\mathbf{k}$ ut av området under $z=4-3r^2$, innenfor $r\le1$ og over $z=0$?
**A:** $\operatorname{div}\mathbf{F}=1$, så fluksen er volumet: $\int_0^{2\pi}\int_0^1r(4-3r^2)\,dr\,d\theta=\tfrac52\pi$. [IMAX3012.pdf, s. 110–111; Forelesning16.pdf, lysbilde 8]

**Q:** Hvorfor gjelder ikke Gauss for $\mathbf{r}/\|\mathbf{r}\|^3$ over kula med sentrum i origo og radius 3?
**A:** Feltet har ikke kontinuerlige partiellderiverte i origo, som ligger inni. Fluksen blir $4\pi$, ikke $0$. [Forelesning16.pdf, lysbilde 9, 11]

**Q:** I en bevaringslov, hvorfor kan du gå fra $\iiint_{\Omega_0}(c_t+\nabla\cdot\mathbf{J}-r)\,dV=0$ til at integranden er $0$?
**A:** $\Omega_0$ er vilkårlig. Var integranden positiv i et punkt, kunne du valgt en liten kule rundt det punktet og fått et positivt integral. [Forelesning27.pdf, Løsning 9]

## Sources
- [IMAX3012.pdf, s. 108–114]
- [Forelesning16.pdf, lysbilde 3–21]
- [Høst2025_IMAA3012_LF.pdf, s. 13–14]
- [26KontFebruar_IMAx3012_LF.pdf, s. 15]
- [26Kont_IMAx3012_LF.pdf, s. 10]
- [25Prove_IMAx3012_LF.pdf, s. 21]
- [Forelesning27.pdf, Løsning 9]
