---
slug: 10-sylinderkoordinater
title: Trippelintegraler i sylinderkoordinater – dV = r dz dr dθ
topic: multiple-integraler
exam_weight: high
exam_weight_note: "På alle 4 sett: H2025 11d + 13d (volum), V2026-feb 12a (kjegle) + 13d (sylinder om y-aksen), V2026-mai 12 (sylinderflate), Prøve 2025 8a–b (masse/tyngdepunkt) + 3c (tplquad)"
builds_on: [03-integrasjon-og-polar-repetisjon, 07-polarkoordinater-dobbeltintegral, 08-variabelbytte-jacobi, 09-trippelintegraler-kartesisk]
used_in: [11-kulekoordinater, 12-tyngdepunkt-og-treghetsmoment, 13-numerisk-integrasjon, 15-parametriske-flater, 24-divergenssetningen]
sources: ["IMAX3012.pdf", "Forelsening6.pdf", "Formelark_Matte3.pdf", "Høst2025_IMAA3012_LF.pdf", "26KontFebruar_IMAx3012_LF.pdf", "25Prove_IMAx3012_LF.pdf"]
---

## Pretest
**Q:** Hvordan henger sylinderkoordinater $(r,\theta,z)$ sammen med kartesiske?
**A:** $x=r\cos\theta$, $y=r\sin\theta$, $z=z$, altså polarkoordinater i $xy$-planet pluss uendret $z$. [IMAX3012.pdf, s. 48; Forelsening6.pdf, lysbilde 5–6]

**Q:** Hva er volumelementet?
**A:** $dV=r\,dz\,dr\,d\theta$. [IMAX3012.pdf, s. 49, Def. 1.10]

**Q:** Hvordan ser kjeglen $z=\sqrt{x^2+y^2}$ ut i sylinderkoordinater?
**A:** $z=r$. [25Prove_IMAx3012_LF.pdf, s. 16–17]

## Mental model
Sylinderkoordinater er polarkoordinater med en $z$-akse som bare følger med. [IMAX3012.pdf, s. 48; Forelsening6.pdf, lysbilde 5] Jacobimatrisen får derfor en ekstra rad og kolonne med bare et 1-tall, og determinanten blir den samme $r$ som i 2D. [IMAX3012.pdf, s. 49] De passer når legemet har rotasjonssymmetri om en akse: sylindre, kjegler, paraboloider og ringer. Gulv og tak $z=u_1$, $z=u_2$ blir funksjoner av $r$, og skyggen i $xy$-planet blir en disk eller ring med konstante grenser. [Høst2025_IMAA3012_LF.pdf, s. 14; 26KontFebruar_IMAx3012_LF.pdf, s. 15] Ligger symmetriaksen langs en annen akse, legger du polarkoordinatene i planet normalt på den aksen. [26KontFebruar_IMAx3012_LF.pdf, s. 17]

## Concepts and definitions
- **Sylinderkoordinater**: $x=r\cos\theta$, $y=r\sin\theta$, $z=z$. Omvendt er $r^2=x^2+y^2$, $\theta=\tan^{-1}(y/x)$, $z=z$. [IMAX3012.pdf, s. 48; Formelark_Matte3.pdf, s. 4]
- **Variabelbytte for trippelintegraler**: $\iiint_Rf\,dV=\iiint_Sf(x(u,v,w),\dots)\left|\dfrac{\partial(x,y,z)}{\partial(u,v,w)}\right|du\,dv\,dw$. [IMAX3012.pdf, s. 47–48, (1.8); Forelsening6.pdf, lysbilde 3–4]
- **Jacobimatrisen for sylinder**: $\begin{pmatrix}\cos\theta&-r\sin\theta&0\\\sin\theta&r\cos\theta&0\\0&0&1\end{pmatrix}$ med determinant $r$, utviklet langs siste rad. [IMAX3012.pdf, s. 49]
- **Volumelement**: $dV=r\,dz\,dr\,d\theta$. [IMAX3012.pdf, s. 49, Def. 1.10; Forelsening6.pdf, lysbilde 6]
- **Område i sylinderkoordinater**: $\alpha\le\theta\le\beta$, $h_1(\theta)\le r\le h_2(\theta)$, $u_1(r\cos\theta,r\sin\theta)\le z\le u_2(r\cos\theta,r\sin\theta)$. [IMAX3012.pdf, s. 49; Forelsening6.pdf, lysbilde 7]
- **Varsel**: ikke glem faktoren $r$, og konverter *alle* $x$ og $y$ i integrand og grenser. [IMAX3012.pdf, s. 49; Forelsening6.pdf, lysbilde 7]

## Visuals
- **Sylinderkoordinatene til et punkt** · 3D-diagram [Forelsening6.pdf, lysbilde 5; IMAX3012.pdf, s. 48, Figur 1.14]
  - Punktet $(r,\theta,z)$, projeksjonen $(r,\theta,0)$ i $xy$-planet, vinkelen $\theta$ fra $x$-aksen, avstanden $r$ i planet og høyden $z$ som en vertikal stiplet linje.
- **Volumelement i sylinderkoordinater** · 3D-diagram [IMAX3012.pdf, s. 50, Figur 1.15]
  - En liten «kakebit» med kantene $\Delta r$ (radielt), $r\Delta\theta$ (bue) og $\Delta z$ (vertikal), merket $\Delta V\approx r\,\Delta z\,\Delta r\,\Delta\theta$.
- **Legeme mellom kjegle og paraboloide** · 3D-plott [25Prove_IMAx3012_LF.pdf, s. 17, Figur 4]
  - Kjeglen $z=r$ (lilla) og paraboloiden $z=9-r^2$ (turkis), som skjærer i $r_0=\tfrac{-1+\sqrt{37}}2\approx2.54$. Legemet ligger mellom dem.
- **Kjegle med lokk** · 3D-plott [26KontFebruar_IMAx3012_LF.pdf, s. 14, Figur 1]
  - Kjeglen $S_1:\ x^2+y^2=z^2$, $0\le z\le2$ (rød), og lokket $S_2$: disken $x^2+y^2\le4$ ved $z=2$.
- **Interactive plot**: tverrsnitt av legemet $r\le z\le9-r^2$ (Prøve 2025 8). Slider: $r\in[0,r_0]$ med $r_0\approx2.54$. Vis en vertikal stav fra $z=r$ til $z=9-r^2$, høyden $9-r^2-r$, og ringskallet med volum $\approx2\pi r(9-r^2-r)\,\Delta r$. Total masse er $m=\tfrac\pi{12}(541-37\sqrt{37})\approx82.71$. [25Prove_IMAx3012_LF.pdf, s. 16–18]

## Equations
> GAP: kursmaterialet oppgir ingen enheter for sylinderkoordinater. $\theta$ er i radianer.

### Volumelement og trippelintegral i sylinderkoordinater
$$\iiint_E f\,dV=\int_\alpha^\beta\int_{h_1(\theta)}^{h_2(\theta)}\int_{u_1}^{u_2}r\,f(r\cos\theta,r\sin\theta,z)\,dz\,dr\,d\theta$$
| Symbol | Meaning | Unit |
|---|---|---|
| $r$ | avstand til $z$-aksen | — |
| $\theta$ | vinkel i $xy$-planet fra positiv $x$-akse | rad |
| $z$ | høyde | — |
| $u_1,u_2$ | gulv og tak, uttrykt i $r,\theta$ | — |
| $h_1,h_2$ | indre og ytre radius | — |
[IMAX3012.pdf, s. 49]

### Jacobideterminant for sylinderkoordinater
$$\frac{\partial(x,y,z)}{\partial(r,\theta,z)}=\begin{vmatrix}\cos\theta&-r\sin\theta&0\\\sin\theta&r\cos\theta&0\\0&0&1\end{vmatrix}=r$$
| Symbol | Meaning | Unit |
|---|---|---|
| — | samme som polar, fordi $z$ følger med uendret | — |
[IMAX3012.pdf, s. 49]

## Worked example
**Prøve 2025 oppgave 8a: massen til legemet $\sqrt{x^2+y^2}\le z\le9-x^2-y^2$, $\delta=1$** [25Prove_IMAx3012_LF.pdf, s. 16–18]
1. **Konverter flatene**: kjeglen blir $z=r$, paraboloiden $z=9-r^2$.
2. **Gulv og tak**: $r\le z\le9-r^2$. Sylindersymmetri gir $0\le\theta\le2\pi$.
3. **Ytre radius**, der flatene møtes: $9-r^2=r\iff r^2+r-9=0\iff r_0=\tfrac{-1+\sqrt{37}}2$.
4. **Sett opp**: $m=\int_0^{2\pi}\int_0^{r_0}\int_r^{9-r^2}r\,dz\,dr\,d\theta$.
5. **Regn ut**: $m=2\pi\int_0^{r_0}r(9-r^2-r)\,dr=2\pi\big(\tfrac92r_0^2-\tfrac13r_0^3-\tfrac14r_0^4\big)=\tfrac\pi{12}\big(541-37\sqrt{37}\big)\approx82.71$.

> SOURCE ERROR: LF-en skriver $r\le z\le9-r^2\pi$. Det skal være $9-r^2$, slik integralet rett etter viser. [25Prove_IMAx3012_LF.pdf, s. 16]

## Faded example
**V2026-feb oppgave 12a: volumet av kjeglen $V$ mellom $x^2+y^2=z^2$ ($0\le z\le2$) og lokket $z=2$** [26KontFebruar_IMAx3012_LF.pdf, s. 14–15]
1. **(try)** Hva blir kjeglen i sylinderkoordinater, og hvor er lokket? *Svar: $z=r$ (for $z\ge0$), og lokket er $z=2$.*
2. **(try)** Gulv og tak for $z$, og grenser for $r$ og $\theta$? *Svar: $r\le z\le2$, $0\le r\le2$, $0\le\theta\le2\pi$.*
3. **(try)** Sett opp integralet. *Svar: $\int_0^2\int_0^{2\pi}\int_r^2r\,dz\,d\theta\,dr$.*
4. **(try)** Regn ut. *Svar: $2\pi\int_0^2r(2-r)\,dr=2\pi\big(4-\tfrac83\big)=\tfrac83\pi$.*

## Exam traps
- **Glemme $r$**: «Ikke glem å inkludere faktoren $r$.» [IMAX3012.pdf, s. 49; Forelsening6.pdf, lysbilde 7]
- **Glemme å konvertere integranden**: $x$ og $y$ må skrives om, så $x\delta$ blir $r\cos\theta\cdot\delta$. [IMAX3012.pdf, s. 49]
- **Symmetriaksen er ikke alltid $z$**: i V2026-feb 13d ligger polarplanet i $xz$-planet, og «høyden» er $y$: $0\le y\le\tfrac12r^2$. H2025 11d er samme oppgave med $z$ som høyde. [26KontFebruar_IMAx3012_LF.pdf, s. 17; Høst2025_IMAA3012_LF.pdf, s. 9]
- **`tplquad` og faktoren $r$**: når du integrerer numerisk i sylinderkoordinater, må integranden inneholde $r$. I LF-ene er dette `velt = lambda z,y,x: x`, der `x` spiller rollen som $r$. [Høst2025_IMAA3012_LF.pdf, s. 9]
- **Skjæringsradius**: ytre $r$-grense finnes ved å sette gulv = tak. Det kan gi en andregradslikning der bare den positive roten gjelder. [25Prove_IMAx3012_LF.pdf, s. 16]

> Merk: i forelesningens Eks. 1.24 går $z$ fra $\sqrt{x^2+y^2}$ til $2$, mens notatenes Eks. 1.23 har øvre grense $x^2+y^2$. Bruk den versjonen kilden du jobber fra oppgir. [Forelsening6.pdf, lysbilde 9; IMAX3012.pdf, s. 50]

## Past exam tasks
- **H2025 task 11d**: volumet under $z=\tfrac12r^2$ over $\sqrt3\le r\le2\sqrt2$, $0\le\theta\le\pi$, satt opp i sylinderkoordinater og regnet med `tplquad`, gir $\approx21.598$. [Høst2025_IMAA3012_LF.pdf, s. 9]
- **H2025 task 13d**: paraboloidvolumet $\int_0^{2\pi}\int_0^{\sqrt3}\int_0^{3-r^2}r\,dz\,dr\,d\theta=\tfrac92\pi$. [Høst2025_IMAA3012_LF.pdf, s. 14]
- **V2026-feb task 12a**: kjeglevolumet $\tfrac83\pi$. [26KontFebruar_IMAx3012_LF.pdf, s. 15]
- **V2026-feb task 13d**: volumet mellom flaten og $xz$-planet, med sylinderkoordinater i $xz$-planet, gir $\approx21.598$. [26KontFebruar_IMAx3012_LF.pdf, s. 17]
- **Prøve 2025 task 8a–b**: masse og $\bar z$ for legemet mellom kjegle og paraboloide, med $\bar z=\tfrac{458+37\sqrt{37}}{166}\approx4.11$. [25Prove_IMAx3012_LF.pdf, s. 16–19]
- **Prøve 2025 task 3c**: `tplquad` av $\int_0^1\int_0^\pi\int_0^{2\cos\theta}(\sin\theta+r^2)\,dr\,d\theta\,dz\approx0$. [25Prove_IMAx3012_LF.pdf, s. 3–4]

## Test yourself
**Q:** Utled $dV$ i sylinderkoordinater fra Jacobimatrisen.
**A:** Utvid langs siste rad, $(0,0,1)$. Da blir determinanten $1\cdot\begin{vmatrix}\cos\theta&-r\sin\theta\\\sin\theta&r\cos\theta\end{vmatrix}=r$, så $dV=r\,dz\,dr\,d\theta$. [IMAX3012.pdf, s. 49]

**Q:** Finn volumet av legemet under $z=3-r^2$ og over $xy$-planet.
**A:** $\int_0^{2\pi}\int_0^{\sqrt3}\int_0^{3-r^2}r\,dz\,dr\,d\theta=2\pi\int_0^{\sqrt3}(3-r^2)r\,dr=\tfrac92\pi$. [Høst2025_IMAA3012_LF.pdf, s. 14]

**Q:** Hvorfor er $\bar x=\bar y=0$ for legemet i Prøve 2025 8?
**A:** Legemet er symmetrisk om $z$-aksen og tettheten er konstant. [25Prove_IMAx3012_LF.pdf, s. 19]

**Q:** Flaten er $\mathbf{r}(u,v)=(v\cos u,\tfrac12v^2,v\sin u)$. Hvilken akse har rotasjonssymmetri, og hva er volumelementet?
**A:** $y$-aksen. Polarkoordinatene ligger i $xz$-planet, og $dV=r\,dy\,dr\,d\theta$. [26KontFebruar_IMAx3012_LF.pdf, s. 17]

## Sources
- [IMAX3012.pdf, s. 47–50]
- [Formelark_Matte3.pdf, s. 4]
- [Forelsening6.pdf, lysbilde 3–9]
- [Høst2025_IMAA3012_LF.pdf, s. 9, 14]
- [26KontFebruar_IMAx3012_LF.pdf, s. 14–15, 17]
- [25Prove_IMAx3012_LF.pdf, s. 3–4, 16–19]
