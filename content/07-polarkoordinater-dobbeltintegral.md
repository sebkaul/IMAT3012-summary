---
slug: 07-polarkoordinater-dobbeltintegral
title: Dobbeltintegraler i polarkoordinater – dA = r dr dθ
topic: multiple-integraler
exam_weight: high
exam_weight_note: "Flervalg på 3 av 4 sett: H2025 2 (trekant i polar), V2026-feb 3 (trekant, r0 og α(r)), V2026-mai 1 (halvdisk); pluss Prøve 2025 4 (forskjøvet polar); F27 oppg. 4, 17 og F28 oppg. 27, 39"
builds_on: [03-integrasjon-og-polar-repetisjon, 05-generelle-omrader]
used_in:
  [
    08-variabelbytte-jacobi,
    10-sylinderkoordinater,
    12-tyngdepunkt-og-treghetsmoment,
    22-greens-teorem,
  ]
sources:
  [
    "IMAX3012.pdf",
    "Forelsening3.pdf",
    "Forelesning27.pdf",
    "Forelesning28.pdf",
    "Høst2025_IMAA3012_LF.pdf",
    "26KontFebruar_IMAx3012_LF.pdf",
    "26Kont_IMAx3012_LF.pdf",
  ]
---

## Pretest

**Q:** Hva er arealelementet $dA$ i polarkoordinater?
**A:** $dA=r\,dr\,d\theta$. [IMAX3012.pdf, s. 33, Def. 1.3; Forelsening3.pdf, lysbilde 15]

**Q:** Hvordan ser enhetsdisken ut i $(r,\theta)$-planet?
**A:** Som et rektangel: $0\le r\le1$, $0\le\theta\le2\pi$. [IMAX3012.pdf, s. 32; Forelsening3.pdf, lysbilde 13]

**Q:** Når lønner det seg å bytte til polarkoordinater?
**A:** Når $D$ er en disk, ring eller sektor sentrert i origo, og/eller integranden inneholder $x^2+y^2$. [Forelsening3.pdf, lysbilde 22]

## Mental model

Disker og ringer er kronglete i $x,y$, fordi grensene får kvadratrøtter som $\pm\sqrt{1-x^2}$. I $(r,\theta)$ blir de derimot rektangler med konstante grenser. [IMAX3012.pdf, s. 32; Forelsening3.pdf, lysbilde 12–13] Prisen er at et lite «polarrektangel» mellom $r$ og $r+\Delta r$ og vinkler $\theta$ og $\theta+\Delta\theta$ ikke har areal $\Delta r\Delta\theta$. Siden langs buen er $r\Da\end{vmatrix}=r$$
| Symbol | Meaning | Unit |
|---|---|---|
| $\partial(x,y)/\partial(r,\theta)$ | Jacobideterminanten | GAP: ikke oppgitt |
Omvendt er $\partial(r,\theta)/\partial(x,y)=1/r$. Ikke bland dem. [IMAX3012.pdf, s. 38–39; Forelesning28.pdf, Løsning 27]

### Areal innenfor en polarkurve

$$A=\int_\alpha^\beta\int_0^{g(\theta)}r\,dr\,d\theta=\frac12\int_\alpha^\beta g(\theta)^2\,d\theta$$
| Symbol | Meaning | Unit |
|---|---|---|
| $g(\theta)$ | polarkurve, $g\ge0$ | — |
Forutsetter $g\ge0$ og at hver del av området telles én gang. [Forelesning28.pdf, Løsning 39]

## Worked example

**V2026-mai oppgave 1: $\iint_Dy\sqrt{x^2+y^2}\,dA$, $D:\ x^2+y^2\le4,\ y\ge0$** [26Kont_IMAx3012_LF.pdf, s. 1]

1. **Skisser**: øvre halvdisk med radius 2.
2. **Grenser**: $0\le r\le2$, $0\le\varphi\le\pi$.
3. **Integranden**: $y=r\sin\varphi$ og $\sqrt{x^2+y^2}=r$, så $f=r^2\sin\varphi$.
4. **Arealelement**: $\cdot\,r\Rightarrow r^3\sin\varphi$.
5. **Regn ut**: $\int_0^\pi\int_0^2\sin\varphi\,r^3\,dr\,d\varphi=4\int_0^\pi\sin\varphi\,d\varphi=-4[\cos\varphi]_0^\pi=8$.

## Faded example

**H2025 oppgave 2: arealet av trekanten med hjørner $(0,0)$, $(-1,1)$, $(1,1)$ i polarkoordinater** [Høst2025_IMAA3012_LF.pdf, s. 1–2]

1. **(try)** Skisser og finn de rette linjene som avgrenser trekanten. _Svar: $y=x$, $y=-x$ og $y=1$._
2. **(try)** Hvilke vinkler svarer de skrå sidene til? _Svar: $y=x$ gir $\theta=\pi/4$, og $y=-x$ med $y>0$ gir $\theta=3\pi/4$._
3. **(try)** For fast $\theta$, hvor langt går $r$? Skriv $y=1$ i polarform. _Svar: $r\sin\theta=1\Rightarrow r=1/\sin\theta$, så $0\le r\le1/\sin\theta$._
4. **(try)** Sett opp integralet. _Svar: $\displaystyle\int_{\pi/4}^{3\pi/4}\int_0^{1/\sin\theta}r\,dr\,d\theta$._
5. **Eliminasjon av alternativer** (LF): trekanten er ikke rotasjonssymmetrisk, så vinkelintervaller over hele $[0,2\pi]$ eller fra $-\pi/4$ er feil. Konstant ytre radius $r=1$ gir en sektor, ikke en trekant.

## Exam traps

- **Glemme faktoren $r$**: den vanligste feilen. $dA=dr\,d\theta$ er feil både geometrisk og enhetsmessig. [IMAX3012.pdf, s. 33; Forelsening3.pdf, lysbilde 22]
- **Feil begrunnelse for $r$**: den kommer fra at buen er $r\Delta\theta$ (eller $\partial(x,y)/\partial(r,\theta)=r$), ikke fra $x^2+y^2=r^2$, og ikke fra $\partial(r,\theta)/\partial(x,y)$, som er $1/r$. [Forelesning28.pdf, Løsning 27]
- **For stort vinkelintervall**: en sirkel som tangerer origo, som $r=2R\sin\theta$, trenger bare $\theta\in[0,\pi]$. Med $r=\cos\theta$ over $[0,2\pi]$ telles arealet to ganger. [IMAX3012.pdf, s. 35; Forelesning28.pdf, Løsning 39b]
- **Rette linjer i polarform**: en vertikal linje $x=5$ blir $r=5/\cos\theta$, og en horisontal $y=1$ blir $r=1/\sin\theta$. Grensen for $r$ er da en funksjon av $\theta$. [26KontFebruar_IMAx3012_LF.pdf, s. 2–3; Høst2025_IMAA3012_LF.pdf, s. 2]
- **Bytte rekkefølge i polar**: hvis du integrerer $\theta$ innerst, må vinkelgrensen bli en funksjon av $r$, som $\alpha(r)=\arccos(5/r)$, og området deles. [26KontFebruar_IMAx3012_LF.pdf, s. 2–3]

> SOURCE ERROR: i Eks. 1.8 står $\int_{-1}^1\int_{-\sqrt{1-x^2}}^{\sqrt{1-x^2}}f\,dx\,dy$. De indre grensene avhenger av $x$, så differensialene må være $dy\,dx$. Samme feil står i forelesningen. [IMAX3012.pdf, s. 32; Forelsening3.pdf, lysbilde 12]
> SOURCE ERROR: i Eks. 1.10 står svaret som «Areal(D) = π», men regningen rett før gir $R^2\pi$. [IMAX3012.pdf, s. 36]
> SOURCE ERROR: i Eks. 1.11 i notatene er ringen gitt som $1\le x^2+y^2\le2$, som gir $1\le r\le\sqrt2$, men integralet bruker $\int_1^2dr$. Omskrivingen av (a) til $\int_0^{\pi/2}\!\int_1^2r^3\sin(2\theta)$ skifter dessuten vinkelintervall og mister faktoren $\tfrac12$. Forelesningen bruker den konsistente versjonen $1\le r\le2$, $\pi/4\le\theta\le5\pi/4$. [IMAX3012.pdf, s. 36; Forelsening3.pdf, lysbilde 18–19]

## Past exam tasks

- **H2025 task 2**: trekanten $(0,0)$, $(-1,1)$, $(1,1)$ i polar. Svar: $\int_{\pi/4}^{3\pi/4}\int_0^{1/\sin\theta}r\,dr\,d\theta$. [Høst2025_IMAA3012_LF.pdf, s. 1–2]
- **V2026-feb task 3**: trekanten $(0,0)$, $(5,0)$, $(5,12)$, der $\int_0^{\arctan2.4}\int_0^{5/\cos\varphi}$ splittes med $\theta$ innerst. Svar: $r_0=13$, $\alpha(r)=\arccos(5/r)$. [26KontFebruar_IMAx3012_LF.pdf, s. 2–3]
- **V2026-mai task 1**: $\iint_Dy\sqrt{x^2+y^2}\,dA$ over øvre halvdisk med radius 2, svar 8. [26Kont_IMAx3012_LF.pdf, s. 1]
- **Prøve 2025 task 4**: polar med forskjøvet origo (se side 08). [25Prove_IMAx3012_LF.pdf, s. 4–5]
- **V2026-mai task 12c / H2025 task 13c**: fluks over disker, regnet i polarkoordinater. [26Kont_IMAx3012_LF.pdf, s. 10; Høst2025_IMAA3012_LF.pdf, s. 13]

## Test yourself

**Q:** Regn ut $\iint_Dxy\,dA$ for $D:\ 1\le x^2+y^2\le9,\ x\ge0,\ y\ge0$.
**A:** $\int_0^{\pi/2}\cos\theta\sin\theta\,d\theta\cdot\int_1^3r^3\,dr=\tfrac12\cdot\tfrac{80}{4}=10$. [Forelesning27.pdf, Løsning 4]

**Q:** $D$ er disken med radius 2 om origo. Hva er $\iint_De^{-(x^2+y^2)}\,dA$?
**A:** $2\pi\big[-\tfrac12e^{-r^2}\big]_0^2=\pi(1-e^{-4})$. [Forelesning27.pdf, Løsning 17]

**Q:** Skriv $\int_{-1}^1\int_{-\sqrt{1-x^2}}^0\cos(x^2+y^2)\,dy\,dx$ i polarkoordinater.
**A:** Nedre halvdisk: $\int_\pi^{2\pi}\int_0^1r\cos(r^2)\,dr\,d\theta$. [IMAX3012.pdf, s. 37, Eks. 1.15; Forelsening3.pdf, lysbilde 21]

**Q:** Finn arealet innenfor kardioiden $r=1+\cos\theta$.
**A:** $\tfrac12\int_0^{2\pi}(1+\cos\theta)^2\,d\theta=\tfrac12(2\pi+0+\pi)=\tfrac{3\pi}2$. Her er $r\ge0$ overalt, så $[0,2\pi]$ er riktig. [Forelesning28.pdf, Løsning 39c]

**Q:** Hvorfor holder $\theta\in[0,\pi]$ for sirkelen $x^2+(y-R)^2=R^2$?
**A:** Den ligger i øvre halvplan og tangerer origo. Stråler med $\theta\in(\pi,2\pi)$ peker nedover og treffer den aldri, og $r=2R\sin\theta<0$ der. [IMAX3012.pdf, s. 35]

## Sources

- [IMAX3012.pdf, s. 32–39]
- [Forelsening3.pdf, lysbilde 9–22]
- [Forelesning27.pdf, Løsning 4, 17]
- [Forelesning28.pdf, Løsning 27, 39]
- [Høst2025_IMAA3012_LF.pdf, s. 1–2, 13]
- [26KontFebruar_IMAx3012_LF.pdf, s. 2–3]
- [26Kont_IMAx3012_LF.pdf, s. 1, 10]
- [25Prove_IMAx3012_LF.pdf, s. 4–5]elta\theta$, så arealet blir $\approx r\,\Delta r\,\Delta\theta$. [IMAX3012.pdf, s. 33, Figur 1.7; Forelsening3.pdf, lysbilde 14] Ekstrafaktoren $r$ er Jacobideterminanten for polarkoordinater, og den gjør ofte integralet regnbart: $e^{-x^2}$ har ingen antiderivert, men $re^{-r^2}$ har det. [IMAX3012.pdf, s. 33; Forelesning27.pdf, Løsning 17] Når randen ikke er en sirkel om origo, for eksempel en rett linje, blir den ytre grensen for $r$ en funksjon av $\theta$, som $r=1/\sin\theta$ for linjen $y=1$. [Høst2025_IMAA3012_LF.pdf, s. 2]

## Concepts and definitions

- **Polartransformasjon**: $x=r\cos\theta$, $y=r\sin\theta$, $x^2+y^2=r^2$. [IMAX3012.pdf, s. 32, (1.4)–(1.5)]
- **Arealelement**: $dA=r\,dr\,d\theta$. Faktoren $r$ kalles Jacobideterminanten for polarkoordinater. [IMAX3012.pdf, s. 33, Def. 1.3]
- **Hvorfor $r$, geometrisk**: polarrektangelet har sider $\Delta r$ langs strålen og $r\Delta\theta$ langs sirkelbuen. [Forelesning28.pdf, Løsning 27]
- **Generell form**: $\iint_Df\,dA=\int_\alpha^\beta\int_{h_1(\theta)}^{h_2(\theta)}f(r\cos\theta,r\sin\theta)\,r\,dr\,d\theta$. Vanligvis avhenger $r$-grensene av $\theta$. [IMAX3012.pdf, s. 33; Forelsening3.pdf, lysbilde 16]
- **Polarboks**: en boks $[r_1,r_2]\times[\alpha,\beta]$ i $(r,\theta)$-planet blir en ringsektor i $xy$-planet. [IMAX3012.pdf, s. 36; Forelsening3.pdf, lysbilde 18]
- **Sjekkliste**: (1) skisser $D$, (2) finn grenser for $r$ og $\theta$, (3) sett inn $x=r\cos\theta$, $y=r\sin\theta$, (4) bytt $dA$ med $r\,dr\,d\theta$, (5) regn ut. [Forelsening3.pdf, lysbilde 17]
- **Areal innenfor polarkurve**: $0\le r\le g(\theta)$, $\alpha\le\theta\le\beta$ gir areal $\tfrac12\int_\alpha^\beta g(\theta)^2\,d\theta$, forutsatt $g\ge0$ og at hver del telles én gang. [Forelesning28.pdf, Løsning 39]

## Visuals

- **Arealelementet i polarkoordinater** · diagram [IMAX3012.pdf, s. 33, Figur 1.7; Forelsening3.pdf, lysbilde 14]
  - To stråler med vinkelavstand $\Delta\theta$ og to sirkelbuer med radius $r$ og $r+\Delta r$. Skraver det lille feltet $\Delta A$ og merk sidene $\Delta r$ (radielt) og $r\Delta\theta$ (bue).
- **Boks i $(r,\theta)$ blir ringsektor i $(x,y)$** · to paneler [IMAX3012.pdf, s. 36; Forelsening3.pdf, lysbilde 18]
  - Venstre: rektangelet $1\le r\le2$, $\pi/4\le\theta\le5\pi/4$ i $(r,\theta)$-planet. Høyre: den tilsvarende ringsektoren mellom sirklene $r=1$ og $r=2$, mellom strålene $\pi/4$ og $5\pi/4$ (blått). Piler mellom panelene.
- **Forskjøvet sirkel $r=2R\sin\theta$** · diagram [IMAX3012.pdf, s. 35, Figur 1.9]
  - Sirkelen $x^2+(y-R)^2=R^2$ med senter $C=(0,R)$, som tangerer origo. En stråle fra $O$ med vinkel $\theta$ treffer sirkelen i $P$. Bare $\theta\in[0,\pi]$ treffer sirkelen.
- **Trekant i polarkoordinater** · plott [Høst2025_IMAA3012_LF.pdf, s. 1–2]
  - Trekanten med hjørner $(0,0)$, $(-1,1)$, $(1,1)$. Strålene $\theta=\pi/4$ og $\theta=3\pi/4$, og den horisontale linjen $y=1$ merket «$r=1/\sin\theta$». Tegn én stråle fra origo som stopper på linjen.
- **Interactive plot**: polarboks til ringsektor. Slidere: $r_1,r_2\in[0,3]$ og $\alpha,\beta\in[0,2\pi]$, med startverdier $r\in[1,2]$, $\theta\in[\pi/4,5\pi/4]$ fra Eks. 1.9 i forelesningen. Vis det skraverte området i $xy$-planet og arealet $\tfrac12(r_2^2-r_1^2)(\beta-\alpha)$. [Forelsening3.pdf, lysbilde 18–19]

## Equations

### Dobbeltintegral i polarkoordinater

$$\iint_D f(x,y)\,dA=\int_\alpha^\beta\int_{h_1(\theta)}^{h_2(\theta)}f(r\cos\theta,\,r\sin\theta)\,r\,dr\,d\theta$$
| Symbol | Meaning | Unit |
|---|---|---|
| $r$ | avstand til origo | GAP: ikke oppgitt (lengde) |
| $\theta$ | vinkel fra positiv $x$-akse | rad |
| $h_1(\theta),h_2(\theta)$ | indre og ytre radius som funksjon av vinkelen | GAP: ikke oppgitt |
| $\alpha,\beta$ | vinkelgrenser | rad |
Notatene påpeker at $dA=dr\,d\theta$ er feil også ut fra enhetene: et areal skal ha enhet $\mathrm{m^2}$. [IMAX3012.pdf, s. 33]

### Arealelementet (Jacobi for polar)

$$
dA=r\,dr\,d\theta,\qquad \frac{\partial(x,y)}{\partial(r,\theta)}=\begin{vmatrix}\cos\theta&-r\sin\theta\\\sin\theta&r\cos\thet
$$
