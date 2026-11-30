---
slug: 15-parametriske-flater
title: Parametriske flater – sylinder, kule, trekant, omdreiningsflater og tangentplan
topic: kurver-og-flater
exam_weight: high
exam_weight_note: "H2025 7 (parametrisering av sylinder langs y-aksen); V2026-mai 12a (parametriser topp, bunn og vegg); H2025 11a og V2026-feb 13a (r_u, r_v, N); F27 oppg. 5, 13, 20 og F28 oppg. 30"
builds_on: [01-vektorer-og-plan, 10-sylinderkoordinater, 11-kulekoordinater, 14-linjeintegral-skalarfelt]
used_in: [16-flateintegraler, 23-fluksintegraler-3d, 25-stokes-teorem]
sources: ["IMAX3012.pdf", "Forelesning9.pdf", "Forelesning27.pdf", "Forelesning28.pdf", "Høst2025_IMAA3012_LF.pdf", "26Kont_IMAx3012_LF.pdf", "26KontFebruar_IMAx3012_LF.pdf"]
---

## Pretest
**Q:** Hvor mange parametre trengs for å beskrive en flate i rommet, og hvorfor?
**A:** To, fordi en flate er et todimensjonalt objekt. En kurve trenger én. [Forelesning9.pdf, lysbilde 3]

**Q:** Parametriser sylinderen $x^2+z^2=4$, $0\le y\le5$.
**A:** $\mathbf{r}(u,v)=(2\cos u,\ v,\ 2\sin u)$, med $0\le u\le2\pi$ og $0\le v\le5$. [Høst2025_IMAA3012_LF.pdf, s. 4]

**Q:** Hvordan finner du en normalvektor til flaten $\mathbf{r}(u,v)$?
**A:** $\mathbf{n}=\mathbf{r}_u\times\mathbf{r}_v$. [IMAX3012.pdf, s. 69, Def. 1.17]

## Mental model
En parametrisering $\mathbf{r}(u,v)$ tar et flatt parameterområde $D$ i $uv$-planet og «bretter» det inn i rommet. Rutenettet i $D$ blir et krumt rutenett på flaten. [Forelesning9.pdf, lysbilde 5] Ser du en flate som et laken i vinden, er $u$ og $v$ trådene i stoffet. [IMAX3012.pdf, s. 66] Holder du $v$ fast og varierer $u$, får du en kurve på flaten, og $\mathbf{r}_u$ er tangenten til den. Tilsvarende for $\mathbf{r}_v$. De to tangentene spenner ut tangentplanet, og kryssproduktet deres står normalt på flaten. [IMAX3012.pdf, s. 68–69; Forelesning9.pdf, lysbilde 12–14] Kunsten er å velge parametre som passer formen. Sylinder- og kulekoordinater med fast radius gir sylinder- og kuleflater, og for omdreiningsflater roterer du snittkurven i $xz$-planet om aksen. [IMAX3012.pdf, s. 66–68]

## Concepts and definitions
- **Parametrisk flate**: en kontinuerlig deriverbar $\mathbf{r}(u,v)=x(u,v)\mathbf{i}+y(u,v)\mathbf{j}+z(u,v)\mathbf{k}$, $(u,v)\in D\subseteq\mathbb{R}^2$. [IMAX3012.pdf, s. 66, Def. 1.16]
- **«Flate»**: ikke nødvendigvis flat. En flat flate kalles et plan. [IMAX3012.pdf, s. 66; Forelesning9.pdf, lysbilde 3]
- **Sylinder (radius $R$, høyde $H$, langs $z$)**: $(R\cos u,R\sin u,v)$, $0\le u\le2\pi$, $0\le v\le H$. [IMAX3012.pdf, s. 66, Eks. 1.35]
- **Kule (radius $a$)**: $(a\sin u\cos v,\ a\sin u\sin v,\ a\cos u)$, $0\le u\le\pi$, $0\le v\le2\pi$. Her spiller $u$ rollen som $\varphi$ og $v$ rollen som $\theta$. [IMAX3012.pdf, s. 66; Forelesning27.pdf, Løsning 5]
- **Trekant med hjørner $\mathbf{u},\mathbf{v},\mathbf{w}$**: $\mathbf{r}(s,t)=\mathbf{u}+s(\mathbf{v}-\mathbf{u})+t(\mathbf{w}-\mathbf{u})$, $0\le s\le1$, $0\le t\le1-s$. Parameterområdet er selv en trekant. [IMAX3012.pdf, s. 67, Eks. 1.36]
- **Graf $z=f(x,y)$**: $\mathbf{r}(u,v)=u\mathbf{i}+v\mathbf{j}+f(u,v)\mathbf{k}$, som gir $\mathbf{r}_u=\mathbf{i}+f_u\mathbf{k}$, $\mathbf{r}_v=\mathbf{j}+f_v\mathbf{k}$ og $\mathbf{n}=-f_u\mathbf{i}-f_v\mathbf{j}+\mathbf{k}$. [IMAX3012.pdf, s. 69–70, Eks. 1.37]
- **Omdreiningsflate**: overflaten av et legeme som fremkommer ved å dreie en plan figur om en akse i samme plan. Parametriser med sylinderkoordinater, med aksen normalt på polarplanet. [IMAX3012.pdf, s. 67–68]
- **Tangentvektorer**: $\mathbf{r}_u=\partial\mathbf{r}/\partial u$ og $\mathbf{r}_v=\partial\mathbf{r}/\partial v$. [IMAX3012.pdf, s. 68]
- **Regulær parametrisering**: $\mathbf{r}_u$ og $\mathbf{r}_v$ er lineært uavhengige i hvert punkt. Alt videre forutsetter dette. [IMAX3012.pdf, s. 68; Forelesning9.pdf, lysbilde 12]
- **Normalvektor og enhetsnormal**: $\mathbf{n}=\mathbf{r}_u\times\mathbf{r}_v$, og $\hat{\mathbf{n}}=\mathbf{n}/\|\mathbf{n}\|$. [IMAX3012.pdf, s. 69, Def. 1.17]

## Visuals
- **Fra parameterområde til flate** · to paneler [Forelesning9.pdf, lysbilde 5]
  - Venstre: rektangelet $D$ i $uv$-planet med rutenett. Pil merket $\mathbf{r}(u,v)$. Høyre: det samme rutenettet bøyd over en krum flate. Én rute og bildet av den er fremhevet.
- **Tangentvektorer og normal** · 3D-diagram [IMAX3012.pdf, s. 69, Figur 1.24; Forelesning9.pdf, lysbilde 13]
  - Punktet $P$ på flaten med $\mathbf{r}_u$ og $\mathbf{r}_v$ langs de to koordinatkurvene gjennom $P$. Tangentplanet er et halvgjennomsiktig parallellogram, og $\mathbf{n}=\mathbf{r}_u\times\mathbf{r}_v$ står normalt på det.
- **Omdreiningsflaten $z=x^2+y^2$** · 3D-plott + snitt [IMAX3012.pdf, s. 67, Figur 1.22–1.23; Forelesning9.pdf, lysbilde 9]
  - Venstre: paraboloiden for $0\le z\le4$. Høyre: snittet i $xz$-planet ($y=0$), kurven $z=x^2$, med $x=\sqrt z$ fremhevet og en rotasjonspil om $z$-aksen.
- **Trekant parametrisert** · 3D-skisse [IMAX3012.pdf, s. 67, Eks. 1.36]
  - Trekanten med hjørner $\mathbf{u},\mathbf{v},\mathbf{w}$, og pilene $s(\mathbf{v}-\mathbf{u})$ og $t(\mathbf{w}-\mathbf{u})$ fra $\mathbf{u}$.
- **Interactive plot**: sylinder med radius 2 om valgt akse. Bryter: akse $x$, $y$ eller $z$. Vis parametriseringen i formel og 3D:
  - Langs $z$: $(2\cos u,2\sin u,v)$.
  - Langs $y$: $(2\cos u,v,2\sin u)$, $0\le v\le5$.
  - Langs $x$: $(v,2\cos u,2\sin u)$, $0\le v\le3$.

  Slidere for $u$ og $v$ flytter et punkt og viser $\mathbf{r}_u$, $\mathbf{r}_v$ og $\mathbf{N}$. [Høst2025_IMAA3012_LF.pdf, s. 4; Forelesning27.pdf, Løsning 13]

## Equations
> GAP: kursmaterialet oppgir ingen enheter for parametriske flater. Enhetskolonnen står derfor som «—».

### Parametrisk flate
$$\mathbf{r}(u,v)=x(u,v)\,\mathbf{i}+y(u,v)\,\mathbf{j}+z(u,v)\,\mathbf{k},\quad(u,v)\in D$$
| Symbol | Meaning | Unit |
|---|---|---|
| $u,v$ | parametre | — |
| $D$ | parameterområdet | — |
[IMAX3012.pdf, s. 66]

### Omdreiningsflate om $z$-aksen
$$\mathbf{r}(\theta,z)=f(z)\cos\theta\,\mathbf{i}+f(z)\sin\theta\,\mathbf{j}+z\,\mathbf{k},\quad0\le\theta\le2\pi$$
| Symbol | Meaning | Unit |
|---|---|---|
| $x=f(z)$ | snittkurven i $xz$-planet ($y=0$) | — |
| $\theta$ | rotasjonsvinkel | rad |
Roter om aksen som står normalt på polarplanet. Å rotere om en annen akse «ødelegger prosedyren». [IMAX3012.pdf, s. 67–68; Forelesning9.pdf, lysbilde 10]

### Tangentvektorer og normalvektor
$$\mathbf{r}_u=\frac{\partial x}{\partial u}\mathbf{i}+\frac{\partial y}{\partial u}\mathbf{j}+\frac{\partial z}{\partial u}\mathbf{k},\qquad\mathbf{r}_v=\dots,\qquad\mathbf{n}=\mathbf{r}_u\times\mathbf{r}_v$$
| Symbol | Meaning | Unit |
|---|---|---|
| $\mathbf{r}_u,\mathbf{r}_v$ | tangenter langs koordinatkurvene | — |
| $\mathbf{n}$ | normal, ikke nødvendigvis lengde 1 | — |
Brukes til tangentplanet når $\mathbf{r}_u\times\mathbf{r}_v\ne\mathbf{0}$. [IMAX3012.pdf, s. 68–69]

### Tangentplan i punktet $P_0=\mathbf{r}(u_0,v_0)$
$$\mathbf{n}(u_0,v_0)\cdot\big((x,y,z)-P_0\big)=0$$
| Symbol | Meaning | Unit |
|---|---|---|
| $P_0$ | punkt på flaten | — |
Kombinerer Def. 1.17 med planlikningen fra side 01. [IMAX3012.pdf, s. 13, 69; Forelesning28.pdf, Løsning 30]

## Worked example
**Omdreiningsflaten $z=x^2+y^2$, $0\le z\le4$** [IMAX3012.pdf, s. 67–68; Forelesning9.pdf, lysbilde 9–10]
1. **Snitt med $xz$-planet** ($y=0$): $z=x^2$, så $x=f(z)=\sqrt z$ for $0\le z\le4$.
2. **Roter snittkurven om $z$-aksen** med sylinderkoordinater: $\mathbf{r}(\theta,z)=\sqrt z\cos\theta\,\mathbf{i}+\sqrt z\sin\theta\,\mathbf{j}+z\,\mathbf{k}$.
3. **Parameterområde**: $0\le\theta\le2\pi$, $0\le z\le4$.

## Faded example
**V2026-mai oppgave 12a: parametriser den lukkede sylinderen med radius 3, bunn i $xy$-planet og høyde 5** [26Kont_IMAx3012_LF.pdf, s. 9–10]
1. **(try)** Parametriser bunnen, en disk i $z=0$. *Svar: $\mathbf{r}_{\text{bunn}}(r,\varphi)=(r\cos\varphi,r\sin\varphi,0)$, $r\in[0,3]$, $\varphi\in[0,2\pi]$.*
2. **(try)** Parametriser toppen. *Svar: samme, men med $z=5$: $(r\cos\varphi,r\sin\varphi,5)$.*
3. **(try)** Parametriser sylinderveggen. *Svar: $\mathbf{r}_{\text{vegg}}(h,\varphi)=(3\cos\varphi,3\sin\varphi,h)$, $h\in[0,5]$, $\varphi\in[0,2\pi]$.*
4. **(try)** Regn ut $(\mathbf{r}_{\text{vegg}})_h\times(\mathbf{r}_{\text{vegg}})_\varphi$. *Svar: $\mathbf{k}\times3(-\sin\varphi,\cos\varphi,0)=-3(\cos\varphi\,\mathbf{i}+\sin\varphi\,\mathbf{j})$.*
5. **(try)** Peker den ut av sylinderen? *Svar: nei. For $\varphi=0$ peker den mot $-\mathbf{i}$, altså inn. Snu fortegnet og normer: $\hat{\mathbf{N}}_{\text{vegg}}=\cos\varphi\,\mathbf{i}+\sin\varphi\,\mathbf{j}$.*

## Exam traps
- **Feil akse**: en sylinder langs $y$-aksen ($x^2+z^2=4$) har $y$ som fri koordinat, altså $(2\cos u,v,2\sin u)$. $(2\cos u,2\sin u,v)$ ligger langs $z$-aksen. [Høst2025_IMAA3012_LF.pdf, s. 4; Forelesning27.pdf, Løsning 13]
- **Radius vs. radius²**: $x^2+z^2=2^2$ har radius 2. Alternativer med 4 har feil radius. [Høst2025_IMAA3012_LF.pdf, s. 4]
- **Kule: polvinkelen bare til $\pi$**: med $0\le\varphi\le\pi/2$ får du bare øvre halvkule. Med radius 9 i stedet for 3 har du forvekslet $a$ med $a^2$. [Forelesning27.pdf, Løsning 5]
- **$\mathbf{r}_u\times\mathbf{r}_v$ peker «feil» vei**: sjekk i ett punkt og snu om nødvendig. [26Kont_IMAx3012_LF.pdf, s. 10]
- **Polarkoordinatene i feil plan**: for omdreiningsflater må polarplanet stå normalt på rotasjonsaksen. [IMAX3012.pdf, s. 68]
- **Ikke-regulære punkter**: i polens/origos punkt kan $\mathbf{r}_u\times\mathbf{r}_v=\mathbf{0}$. For halvkulen er $u=0$ et dårlig valg av testpunkt. [IMAX3012.pdf, s. 107, fotnote a, s. 108]

## Past exam tasks
- **H2025 task 7**: parametriser sylinderen $x^2+z^2=2^2$, $0\le y\le5$. Svar: (d) $(2\cos u,v,2\sin u)$. [Høst2025_IMAA3012_LF.pdf, s. 4]
- **V2026-mai task 12a–b**: parametrisering av topp, bunn og vegg, og utadrettede enhetsnormaler. [26Kont_IMAx3012_LF.pdf, s. 9–10]
- **H2025 task 11a / V2026-feb task 13a**: $\mathbf{r}_u$, $\mathbf{r}_v$, $\mathbf{N}$ og $\|\mathbf{N}\|$ for en parametrisk paraboloide (se side 01 og 16). [Høst2025_IMAA3012_LF.pdf, s. 8; 26KontFebruar_IMAx3012_LF.pdf, s. 16]
- **V2026-feb task 7 (alternativ)**: kjegleflaten $\mathbf{r}(u,v)=(u\cos v,u\sin v,u)$ med $\mathbf{N}=(-u\cos v,-u\sin v,u)$. [26KontFebruar_IMAx3012_LF.pdf, s. 6–7]

## Test yourself
**Q:** Sylinderflaten $y^2+z^2=4$, $0\le x\le3$. Hvilken parametrisering er riktig?
**A:** $\mathbf{r}(u,v)=(v,\ 2\cos u,\ 2\sin u)$. Tverrsnittene er sirkler i $yz$-planet med radius 2. [Forelesning27.pdf, Løsning 13]

**Q:** Hva slags flate er $\mathbf{r}(u,v)=u\cos v\,\mathbf{i}+u\sin v\,\mathbf{j}+u\,\mathbf{k}$, $0\le u\le2$?
**A:** Kjegleflaten $z=\sqrt{x^2+y^2}$ fra spissen i origo opp til $z=2$. [Forelesning27.pdf, Løsning 20a]

**Q:** Tangentplanet til $\mathbf{r}(u,v)=(u,v,u^2+v^2)$ i $(1,1,2)$?
**A:** $\mathbf{N}=(-2,-2,1)$, som gir $z=2x+2y-2$. [Forelesning28.pdf, Løsning 30]

**Q:** Hvilken parametrisering beskriver hele kuleflaten med radius 3?
**A:** $(3\sin\varphi\cos\theta,3\sin\varphi\sin\theta,3\cos\varphi)$ med $0\le\varphi\le\pi$ og $0\le\theta\le2\pi$. [Forelesning27.pdf, Løsning 5]

**Q:** Hva er $\mathbf{n}$ for grafen $z=f(x,y)$ med $\mathbf{r}=(u,v,f(u,v))$?
**A:** $\mathbf{n}=-f_u\mathbf{i}-f_v\mathbf{j}+\mathbf{k}$, som peker oppover. [IMAX3012.pdf, s. 70, Eks. 1.37]

## Sources
- [IMAX3012.pdf, s. 13, 65–70, 107–108]
- [Forelesning9.pdf, lysbilde 3–15]
- [Forelesning27.pdf, Løsning 5, 13, 20]
- [Forelesning28.pdf, Løsning 30]
- [Høst2025_IMAA3012_LF.pdf, s. 4, 8]
- [26Kont_IMAx3012_LF.pdf, s. 9–10]
- [26KontFebruar_IMAx3012_LF.pdf, s. 6–7, 16]
