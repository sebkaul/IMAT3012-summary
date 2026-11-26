-o\Delta\varphi$ (langs lengdegrad) og $\rho\sin\varphi\Delta\theta$ (langs breddesirkel med radius $\rho\sin\varphi$). Fremhev at breddesirkelen krymper mot polen.

- **Iskrem: kjegle under kule** · 3D-plott [IMAX3012.pdf, s. 54, Figur 1.18; Forelesning5.pdf, lysbilde «Eksempel 1.28»]
  - Kjeglen $z=\sqrt{x^2+y^2}$ (oransje, $\varphi=\pi/4$) fylt opp til kulen $x^2+y^2+z^2=1$ (blå, halvgjennomsiktig).
- **Tetraeder i kulekoordinater** · 3D-skisse [26Kont_IMAx3012_LF.pdf, s. 8–9]
  - Tetraederet $x,y,z\ge0$, $x+y+z\le1$, med en stråle fra origo som treffer planet. Merk $\rho_{\max}=1/(\sin\varphi\cos\theta+\sin\varphi\sin\theta+\cos\varphi)$.
- **Interactive plot**: «iskremvolumet» $V(\varphi_0)=\int_0^{2\pi}\int_0^{\varphi_0}\int_0^1\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta=\tfrac{2\pi}3(1-\cos\varphi_0)$. Slider: kjeglevinkel $\varphi_0\in[0,\pi]$. Startverdi $\pi/4$ gir $\tfrac{2\pi}3(1-\tfrac{\sqrt2}2)$, og $\varphi_0=\pi$ gir hele kulen $\tfrac43\pi$. [IMAX3012.pdf, s. 54, 56]

## Equations

> GAP: kursmaterialet oppgir ingen enheter for kulekoordinater. Vinklene er i radianer.

### Konvertering

$$x=\rho\sin\varphi\cos\theta,\quad y=\rho\sin\varphi\sin\theta,\quad z=\rho\cos\varphi,\qquad \rho^2=x^2+y^2+z^2$$
| Symbol | Meaning | Unit |
|---|---|---|
| $\rho$ | avstand til origo, $\rho\ge0$ | — |
| $\varphi$ | polvinkel fra positiv $z$-akse, $[0,\pi]$ | rad |
| $\theta$ | azimutvinkel i $xy$-planet, $[0,2\pi]$ | rad |
[IMAX3012.pdf, s. 51; Formelark_Matte3.pdf, s. 4]

### Jacobideterminant og volumelement

$$\frac{\partial(x,y,z)}{\partial(\rho,\varphi,\theta)}=\begin{vmatrix}\sin\varphi\cos\theta&\rho\cos\varphi\cos\theta&-\rho\sin\varphi\sin\theta\\\sin\varphi\sin\theta&\rho\cos\varphi\sin\theta&\rho\sin\varphi\cos\theta\\\cos\varphi&-\rho\sin\varphi&0\end{vmatrix}=\rho^2\sin\varphi,\qquad dV=\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta$$
| Symbol | Meaning | Unit |
|---|---|---|
| $\rho^2\sin\varphi$ | volumskaleringsfaktor | — |
Utviklet langs siste rad. Resultatet er $\ge0$ for $\varphi\in[0,\pi]$. [IMAX3012.pdf, s. 52–53; Forelsening6.pdf, lysbilde 14]

### Trippelintegral over en sfærisk kile

$$\iiint_E f\,dV=\int_\delta^\gamma\int_\alpha^\beta\int_a^b\rho^2\sin\varphi\,f(\rho\sin\varphi\cos\theta,\rho\sin\varphi\sin\theta,\rho\cos\varphi)\,d\rho\,d\theta\,d\varphi$$
| Symbol | Meaning | Unit |
|---|---|---|
| $a,b$ | radielle grenser | — |
| $\alpha,\beta$ | grenser for $\theta$ | rad |
| $\delta,\gamma$ | grenser for $\varphi$ | rad |
[IMAX3012.pdf, s. 53]

## Worked example

**Eks. 1.27: volumet av $E$, begrenset nedenfra av kjeglen $z=\sqrt{x^2+y^2}$ og ovenfra av kulen $x^2+y^2+z^2=1$** [IMAX3012.pdf, s. 54; Forelsening6.pdf, lysbilde 18]

1. **Kulen**: $\rho^2=1\Rightarrow\rho=1$.
2. **Kjeglen**: $\rho\cos\varphi=\rho\sin\varphi\Rightarrow\tan\varphi=1\Rightarrow\varphi=\pi/4$.
3. **Grenser**: $0\le\rho\le1$, $0\le\varphi\le\pi/4$, $0\le\theta\le2\pi$, alle konstante.
4. **Sett opp**: $V=\int_0^{2\pi}\int_0^{\pi/4}\int_0^1\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta$.
5. **Faktoriser**: $2\pi\cdot\tfrac13\cdot\big[-\cos\varphi\big]_0^{\pi/4}=\tfrac{2\pi}3\Big(1-\tfrac{\sqrt2}2\Big)$.

## Faded example

**V2026-mai oppgave 11b: skriv $\int_0^1\int_0^{\sqrt{1-z^2}}\int_0^{\sqrt{1-z^2-y^2}}1\,dx\,dy\,dz$ i kulekoordinater** [26Kont_IMAx3012_LF.pdf, s. 7–8]

1. **(try)** Les av området. Hva er den ytre randen? _Svar: $x\le\sqrt{1-z^2-y^2}\iff x^2+y^2+z^2\le1$, altså enhetskulen._
2. **(try)** Hvilke fortegnsbegrensninger gjelder? _Svar: $x,y,z\ge0$, altså første oktant._
3. **(try)** Oversett til grenser. _Svar: $0\le\rho\le1$; $x,y\ge0$ gir $0\le\theta\le\pi/2$; $z\ge0$ gir $0\le\varphi\le\pi/2$._
4. **(try)** Skriv integralet, og husk Jacobi. _Svar: $\int_0^{\pi/2}\int_0^{\pi/2}\int_0^1\rho^2\sin\varphi\,d\rho\,d\theta\,d\varphi$._

## Exam traps

- **$\varphi$ over $[0,2\pi]$**: feil. Polvinkelen går bare fra $0$ til $\pi$. Med $2\pi$ blir $\sin\varphi$ negativ og volumet feil. [IMAX3012.pdf, s. 51; Forelsening6.pdf, lysbilde 11]
- **Fysikkonvensjonen**: i andre kilder er $\theta$ og $\varphi$ byttet om. Sjekk kilden. [Forelsening6.pdf, lysbilde 13]
- **Feil faktor**: $\rho^2\sin\varphi$, ikke $\rho\sin\varphi$ og ikke $\rho^2\cos\varphi$. Faktoren $\sin\varphi$ kommer fra breddesirkelens radius $\rho\sin\varphi$. Den kommer ikke fra $dz$ alene og kompenserer ikke for intervallene. [Forelesning28.pdf, Løsning 40]
- **Feil radius**: i Prøve 2025 7 har alternativ (d) $\rho\le4$ for kulen $x^2+y^2+z^2\le4$. Radius er $2$. [25Prove_IMAx3012_LF.pdf, s. 14–15]
- **Plan i kulekoordinater**: $\rho$-grensen blir en funksjon av vinklene. For $x+y+z\le1$ er $\rho\le1/(\sin\varphi\cos\theta+\sin\varphi\sin\theta+\cos\varphi)$. [26Kont_IMAx3012_LF.pdf, s. 8–9]
- **Bytte rekkefølge med variable grenser**: når $\rho\le\cos\varphi$, krever integrasjon over $\varphi$ innerst at området deles i to. [IMAX3012.pdf, s. 55, Eks. 1.28]

> SOURCE ERROR: i Eks. 1.24 står mellomleddet $\pi\int_0^{\pi/2}\sin(2\varphi)\,d\varphi=-\pi\cos2\varphi\big|_0^{\pi/2}$. Riktig er $2\pi\int_0^{\pi/2}\sin2\varphi\,d\varphi=2\pi\big[-\tfrac12\cos2\varphi\big]_0^{\pi/2}=2\pi$. Faktoren og antiderivert er feil, men sluttsvaret $2\pi$ stemmer. [IMAX3012.pdf, s. 53]

## Past exam tasks

- **V2026-mai task 4**: skriv $x^2+y^2=x$ i kulekoordinater. Svar: $\rho^2\sin^2\varphi=\rho\sin\varphi\cos\theta$, alternativ (d), «All hail the mighty formelark!». [26Kont_IMAx3012_LF.pdf, s. 3]
- **V2026-mai task 11b**: kvartkule i første oktant, konvertert til kulekoordinater. [26Kont_IMAx3012_LF.pdf, s. 7–8]
- **V2026-mai task 11c**: tetraederet $x+y+z\le1$ i kulekoordinater, med $\rho$-grense avhengig av vinklene. [26Kont_IMAx3012_LF.pdf, s. 8–9]
- **Prøve 2025 task 7**: volumet av $x^2+y^2+z^2\le4$, $x,y,z\ge0$, gir alternativ (a): $\int_0^{\pi/2}\int_0^{\pi/2}\int_0^2\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta$. [25Prove_IMAx3012_LF.pdf, s. 14–15]

## Test yourself

**Q:** Skriv tetraederet $x,y,z\ge0$, $x+y+z\le1$ i kulekoordinater.
**A:** $\int_0^{\pi/2}\int_0^{\pi/2}\int_0^{1/(\sin\varphi\cos\theta+\sin\varphi\sin\theta+\cos\varphi)}\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta$. [26Kont_IMAx3012_LF.pdf, s. 8–9]

**Q:** Hvilken parametrisering beskriver hele kuleflaten med radius 3?
**A:** $(3\sin\varphi\cos\theta,3\sin\varphi\sin\theta,3\cos\varphi)$ med $0\le\varphi\le\pi$ og $0\le\theta\le2\pi$. [Forelesning27.pdf, Løsning 5]

**Q:** Hvor kommer faktoren $\sin\varphi$ i $dV$ fra, geometrisk?
**A:** Når bare $\theta$ varierer, går punktet langs en sirkel med radius $\rho\sin\varphi$, så buen er $\rho\sin\varphi\,\Delta\theta$. [Forelesning28.pdf, Løsning 40]

**Q:** Finn volumet av $M$, begrenset av kjeglen $z=\sqrt{x^2+y^2}$ og kulen $x^2+y^2+z^2=z$.
**A:** Kulen gir $\rho=\cos\varphi$, og kjeglen gir $\varphi=\pi/4$. $V=\int_0^{2\pi}\int_0^{\pi/4}\int_0^{\cos\varphi}\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta=\tfrac\pi8$. [IMAX3012.pdf, s. 55, Eks. 1.28]

**Q:** Hva er volumet av ellipsoiden $\tfrac{x^2}{a^2}+\tfrac{y^2}{b^2}+\tfrac{z^2}{c^2}<1$?
**A:** Med $x=au$, $y=bv$, $z=cw$ er $|J|=abc$, og volumet av enhetskulen er $\tfrac43\pi$. Svar: $\tfrac43\pi abc$. [IMAX3012.pdf, s. 56, Eks. 1.29]

## Sources

- [IMAX3012.pdf, s. 50–56]
- [Formelark_Matte3.pdf, s. 4–5]
- [Forelsening6.pdf, lysbilde 10–19]
- [Forelesning27.pdf, Løsning 5]
- [Forelesning28.pdf, Løsning 40]
- [26Kont_IMAx3012_LF.pdf, s. 3, 7–9]
- [25Prove_IMAx3012_LF.pdf, s. 14–15]--
  slug: 11-kulekoordinater
  title: Trippelintegraler i kulekoordinater – dV = ρ² sin φ dρ dφ dθ
  topic: multiple-integraler
  exam_weight: high
  exam_weight_note: "V2026-mai 4 (likning i kulekoord.) og 11b–c (konverter kvartkule og tetraeder); Prøve 2025 7 (volum av kuleoktant); F27 oppg. 5 og F28 oppg. 40"
  builds_on: [08-variabelbytte-jacobi, 09-trippelintegraler-kartesisk, 10-sylinderkoordinater]
  used_in: [12-tyngdepunkt-og-treghetsmoment, 15-parametriske-flater, 23-fluksintegraler-3d]
  sources: ["IMAX3012.pdf", "Forelsening6.pdf", "Formelark_Matte3.pdf", "Forelesning27.pdf", "Forelesning28.pdf", "26Kont_IMAx3012_LF.pdf", "25Prove_IMAx3012_LF.pdf"]

---

## Pretest

**Q:** Hvilket intervall går polvinkelen $\varphi$ over?
**A:** $0\le\varphi\le\pi$, ikke $2\pi$. [IMAX3012.pdf, s. 51; Forelsening6.pdf, lysbilde 11]

**Q:** Hva er volumelementet i kulekoordinater?
**A:** $dV=\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta$. [IMAX3012.pdf, s. 53, Def. 1.11]

**Q:** Hva blir kjeglen $z=\sqrt{x^2+y^2}$ i kulekoordinater?
**A:** $\rho\cos\varphi=\rho\sin\varphi\Rightarrow\tan\varphi=1\Rightarrow\varphi=\pi/4$. [IMAX3012.pdf, s. 54, Eks. 1.27]

## Mental model

Kulekoordinater beskriver et punkt med avstanden $\rho$ fra origo og to vinkler. $\theta$ er den samme «kompassvinkelen» i $xy$-planet som i sylinderkoordinater, og $\varphi$ måles ned fra positiv $z$-akse, fra nordpolen ($0$) til sørpolen ($\pi$). [IMAX3012.pdf, s. 50–51; Forelsening6.pdf, lysbilde 11] De passer for områder som er symmetriske om origo: kuler, kuleskall, kjegler med spiss i origo og oktanter. Da blir grensene ofte konstanter, og integralet faller fra hverandre. [IMAX3012.pdf, s. 51, 53] En liten «kuleboks» har kantene $\Delta\rho$ radielt, $\rho\Delta\varphi$ langs en lengdegrad og $\rho\sin\varphi\,\Delta\theta$ langs en breddesirkel, og det er derfor $dV=\rho^2\sin\varphi$. Breddesirklene blir kortere mot polene, og det er nettopp det $\sin\varphi$ tar hensyn til. [Forelesning28.pdf, Løsning 40]

## Concepts and definitions

- **Kulekoordinater $(\rho,\varphi,\theta)$**: $x=\rho\sin\varphi\cos\theta$, $y=\rho\sin\varphi\sin\theta$, $z=\rho\cos\varphi$, med $\rho\ge0$, $0\le\varphi\le\pi$, $0\le\theta\le2\pi$. [IMAX3012.pdf, s. 51; Formelark_Matte3.pdf, s. 4]
- **Omvendt**: $\rho^2=x^2+y^2+z^2$, $\tan\theta=y/x$, $\varphi=\arccos\!\big(z/\sqrt{x^2+y^2+z^2}\big)$. [IMAX3012.pdf, s. 51; Formelark_Matte3.pdf, s. 4]
- **Kule ↔ sylinder**: $r=\rho\sin\varphi$, $\theta=\theta$, $z=\rho\cos\varphi$. [Formelark_Matte3.pdf, s. 5]
- **To konvensjoner**: kurset bruker den matematiske ($\varphi$ fra $z$-aksen, $\theta$ azimutal, avstand $\rho$). Fysikk bytter om $\theta$ og $\varphi$ og skriver ofte $r$ for avstanden. [IMAX3012.pdf, s. 51–52; Forelsening6.pdf, lysbilde 13]
- **Jacobideterminant**: $\dfrac{\partial(x,y,z)}{\partial(\rho,\varphi,\theta)}=\rho^2\sin\varphi\ge0$ på hele området, fordi $\sin\varphi\ge0$ for $\varphi\in[0,\pi]$. [IMAX3012.pdf, s. 52]
- **Sfærisk kile**: $a\le\rho\le b$, $\alpha\le\theta\le\beta$, $\delta\le\varphi\le\gamma$ gir konstante grenser. [IMAX3012.pdf, s. 53]

## Visuals

- **Kulekoordinatene til et punkt** · 3D-diagram [Forelsening6.pdf, lysbilde 11; IMAX3012.pdf, s. 51, Figur 1.16]
  - Punktet $P$, avstanden $\rho$ fra origo, vinkelen $\varphi$ fra positiv $z$-akse og vinkelen $\theta$ i $xy$-planet fra positiv $x$-akse. Stiplet projeksjon av $OP$ ned i $xy$-planet med lengde $\rho\sin\varphi$.
- **Volumelement i kulekoordinater** · 3D-diagram [IMAX3012.pdf, s. 52, Figur 1.17; Forelesning28.pdf, Løsning 40]
  - En «kuleboks» med kantene $\Delta\rho$ (radielt), $\rh
