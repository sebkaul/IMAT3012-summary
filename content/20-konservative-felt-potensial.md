---
slug: 20-konservative-felt-potensial
title: Konservative vektorfelt, stjerneformede mengder og potensialfunksjoner
topic: vektorfelt
exam_weight: high
exam_weight_note: "V2026-feb 8 (har feltet et potensial? punktert rom), H2025 4 (konservativt ⇒ curl 0), Prøve 2025 9 (potensial xy ⇒ ∮ = 0); F27 oppg. 14b og F28 oppg. 23c, 24, 33"
builds_on: [04-dobbeltintegral-rektangel, 17-vektorfelt-og-gradient, 18-divergens-curl-laplace, 19-linjeintegral-vektorfelt]
used_in: [22-greens-teorem, 25-stokes-teorem]
sources: ["IMAX3012.pdf", "Forelesning12.pdf", "Forelesning13.pdf", "Forelesning27.pdf", "Forelesning28.pdf", "26KontFebruar_IMAx3012_LF.pdf", "Høst2025_IMAA3012_LF.pdf", "25Prove_IMAx3012_LF.pdf"]
---

## Pretest
**Q:** Hva betyr det at $\mathbf{F}$ er konservativt?
**A:** Det finnes en funksjon $f$ med $\mathbf{F}=\nabla f$, en potensialfunksjon. [IMAX3012.pdf, s. 76–77, Def. 2.4]

**Q:** $P_y=Q_x$ i hele $D$. Er $\mathbf{F}=P\,\mathbf{i}+Q\,\mathbf{j}$ da sikkert konservativt?
**A:** Bare hvis $D$ er åpen og stjerneformet (og $P,Q$ har kontinuerlige førstepartiellderiverte). [IMAX3012.pdf, s. 90, Teorem 2.4.1; Forelesning12.pdf, lysbilde 8, 12]

**Q:** Hvilken test bruker du i 3D?
**A:** $\nabla\times\mathbf{F}=\mathbf{0}$, og på en stjerneformet mengde er den tilstrekkelig. [IMAX3012.pdf, s. 92–93]

## Mental model
Tenk på $f$ som høyden i et terreng. Da er $\nabla f$ pilene som peker brattest oppover. Spørsmålet er om et gitt felt av piler kan være gradienten til et terreng. [Forelesning12.pdf, lysbilde 3] Hvis ja, er linjeintegralet bare «høydeforskjell», så det er uavhengig av sti og null rundt enhver lukket kurve. [IMAX3012.pdf, s. 88] Det nødvendige kravet er at de blandede partiellderiverte er like: $P_y=Q_x$, eller curl $=\mathbf{0}$ i 3D. Kravet brukes mest baklengs: er det brutt, er feltet *ikke* konservativt. [Forelesning12.pdf, lysbilde 7–8] Er kravet oppfylt, avhenger svaret av *mengden*. På en åpen, stjerneformet mengde uten hull er feltet konservativt. Rundt et hull, som origo i $\mathbb{R}^2\setminus\{0\}$, kan feltet være lokalt konservativt men globalt ikke, fordi «vinkelen» hopper $2\pi$ etter én runde. [IMAX3012.pdf, s. 90–92; Forelesning12.pdf, lysbilde 14–15, 21] Selve potensialet finner du ved å integrere én komponent om gangen, der «konstanten» er en funksjon av de andre variablene. [IMAX3012.pdf, s. 91]

## Concepts and definitions
- **Konservativt felt / potensial**: $\mathbf{F}=\nabla f$. Potensialet er ikke entydig, siden $f+C$ også fungerer. [IMAX3012.pdf, s. 76–77; Forelesning12.pdf, lysbilde 4]
- **Navnet**: i fysikken er $\mathbf{F}=-\nabla U$, og summen av kinetisk og potensiell energi er bevart. I matematikk droppes minustegnet. [Forelesning12.pdf, lysbilde 5]
- **Nødvendig betingelse (2D)**: $\mathbf{F}$ konservativt og $P,Q$ med kontinuerlige førstepartiellderiverte gir $P_y=Q_x$. [Forelesning12.pdf, lysbilde 7]
- **Åpen mengde**: inneholder ingen av sine randpunkter. [IMAX3012.pdf, s. 88, Def. 2.12]
- **Stjerneformet mengde**: det finnes et stjernepunkt $\star\in D$ slik at linjestykket fra $\star$ til ethvert $P\in D$ ligger helt i $D$. Konvekse mengder er stjerneformede. [IMAX3012.pdf, s. 88; Forelesning12.pdf, lysbilde 9]
- **Teorem 2.4.1**: på åpen og stjerneformet $D$, med kontinuerlige førstepartiellderiverte og $P_y=Q_x$, er $\mathbf{F}$ konservativt. [IMAX3012.pdf, s. 90]
- **Fakta**:
  - (a) Konservativt gir uavhengig av sti.
  - (b) Åpen, stjerneformet og uavhengig av sti gir konservativt.
  - (c) $\oint=0$ for alle lukkede kurver er ekvivalent med uavhengig av sti.

  [IMAX3012.pdf, s. 88; Forelesning13.pdf, lysbilde 18]
- **3D**: (a) konservativt gir $\nabla\times\mathbf{F}=\mathbf{0}$. (b) Stjerneformet mengde (f.eks. $\mathbb{R}^3$), kontinuerlige førstepartiellderiverte og $\nabla\times\mathbf{F}=\mathbf{0}$ gir konservativt. [IMAX3012.pdf, s. 92–93; Forelesning12.pdf, lysbilde 22]
- **Irrotasjonell ≠ konservativ**: $(y\,\mathbf{i}-x\,\mathbf{j})/(x^2+y^2)$ har curl $\mathbf{0}$, men er definert på $\mathbb{R}^3$ uten $z$-aksen, som ikke er stjerneformet. [Forelesning12.pdf, lysbilde 21]
- **Metode I for potensial**: integrer $P$ i $x$ (+ $g(y)$ eller $C(y,z)$), deriver i $y$, sett lik $Q$, løs for $g'$, integrer, og fortsett med $z$. [IMAX3012.pdf, s. 91, 94; Forelesning12.pdf, lysbilde 17, 24]
- **Metode II, «juksemetoden»**: regn ut $\int P\,dx$, $\int Q\,dy$ og $\int R\,dz$, og ta med hvert ledd én gang. Den er ikke sikker, så du må alltid sjekke at $\nabla f=\mathbf{F}$. [IMAX3012.pdf, s. 94; Forelesning12.pdf, lysbilde 26]

## Visuals
- **Stjerneformet eller ikke?** · fire paneler [Forelesning12.pdf, lysbilde 10]
  - Disk (stjerneformet, hvert punkt er stjernepunkt). Stjerneform (stjernepunkt i midten, ikke konveks). Ring (ikke stjerneformet, hullet sperrer linjestykket $PQ$). $\mathbb{R}^2\setminus\{0\}$ (ikke stjerneformet, $-P$ ligger «bak» hullet sett fra $P$). Stiplet rand betyr at randen ikke er med.
- **Lokalt ja, globalt nei** · plott [Forelesning12.pdf, lysbilde 15]
  - Feltet $(-y\,\mathbf{i}+x\,\mathbf{j})/(x^2+y^2)$ med hull i origo. En grønn disk som ikke omslutter origo («potensial finnes her») og en oransje sirkel rundt origo («$\oint=2\pi$»).
- **Terreng-intuisjon** · to paneler [Forelesning12.pdf, lysbilde 6]
  - $y\,\mathbf{i}+x\,\mathbf{j}$ vinkelrett på hyperblene $xy=c$ (konservativt), og $-y\,\mathbf{i}+x\,\mathbf{j}$ som går «oppover» hele veien rundt (ikke konservativt).
- **Metode I som flytdiagram** · flytdiagram [Forelesning12.pdf, lysbilde 17–18, 24]
  - Boksene:
    1. $\int P\,dx+C(y,z)$
    2. $\partial_y$, sett lik $Q$, gir $C_y$
    3. Integrer, gir $C=\dots+D(z)$
    4. $\partial_z$, sett lik $R$, gir $D'(z)$
    5. Integrer
    6. Sjekk $\nabla f=\mathbf{F}$

    Rødt varsel: «$x$ i $g'(y)$ betyr ikke konservativt eller regnefeil».
- **Interactive plot**: sirkulasjonen av $\mathbf{F}=\dfrac{-y\,\mathbf{i}+x\,\mathbf{j}}{x^2+y^2}$ rundt en sirkel med sentrum $(c_x,c_y)$ og radius $\rho$. Slidere for $c_x$, $c_y$ og $\rho$. Vis $\oint\mathbf{F}\cdot d\mathbf{r}$ numerisk: $2\pi$ når origo er innenfor, $0$ ellers. [IMAX3012.pdf, s. 90, 102–103, Eks. 2.13, 2.23]

## Equations
> GAP: kursmaterialet oppgir ingen enheter for konservative felt og potensialer. Enhetskolonnen står derfor som «—».

### Konservativt felt og potensial
$$\mathbf{F}=\nabla f\iff\frac{\partial f}{\partial x}=P,\ \frac{\partial f}{\partial y}=Q\ \Big(,\ \frac{\partial f}{\partial z}=R\Big)$$
| Symbol | Meaning | Unit |
|---|---|---|
| $f$ | potensialfunksjon, bestemt opp til en konstant | — |
[IMAX3012.pdf, s. 76–77, 91, 93]

### Test i 2D (Teorem 2.4.1)
$$\frac{\partial P}{\partial y}=\frac{\partial Q}{\partial x}\ \text{på åpen, stjerneformet }D\ \Longrightarrow\ \mathbf{F}\text{ konservativt}$$
| Symbol | Meaning | Unit |
|---|---|---|
| $D$ | definisjonsmengden | — |
Alltid nødvendig. Tilstrekkelig bare på åpen, stjerneformet $D$. [IMAX3012.pdf, s. 90]

### Test i 3D
$$\nabla\times\mathbf{F}=\mathbf{0}\ \text{på stjerneformet }D\ \Longrightarrow\ \mathbf{F}\text{ konservativt}$$
| Symbol | Meaning | Unit |
|---|---|---|
| $\nabla\times\mathbf{F}$ | rotasjonen | — |
Er $\nabla\times\mathbf{F}\ne\mathbf{0}$, finnes intet potensial, så du kan spare deg regningen. [IMAX3012.pdf, s. 92–93; Forelesning12.pdf, lysbilde 24]

## Worked example
**V2026-feb oppgave 8 / Eks. 2.16: potensial for $\mathbf{F}=(\sin(yz)+y-z)\,\mathbf{i}+(xz\cos(yz)+x)\,\mathbf{j}+(xy\cos(yz)-2z-x)\,\mathbf{k}$** [IMAX3012.pdf, s. 94; 26KontFebruar_IMAx3012_LF.pdf, s. 8]
1. **Integrer $P$ i $x$**: $f=x\sin(yz)+xy-xz+C(y,z)$.
2. **Deriver i $y$ og sett lik $Q$**: $xz\cos(yz)+x+C_y=xz\cos(yz)+x\Rightarrow C_y=0\Rightarrow C=D(z)$.
3. **Deriver i $z$ og sett lik $R$**: $xy\cos(yz)-x+D'(z)=xy\cos(yz)-2z-x\Rightarrow D'(z)=-2z\Rightarrow D=-z^2$.
4. **Sett sammen**: $f=x\sin(yz)+xy-z^2-xz$.
5. **Sjekk**: $\nabla f=\mathbf{F}$ ✓. På V2026-feb (felt på $\mathbb{R}^3\setminus\{0\}$) er riktig svar (c): «Ja, $\varphi_1$ er et potensial».

> SOURCE ERROR: notatenes Metode I for Eks. 2.16 har tre trykkfeil.
> - Steg 1 står som «$x\sin(yz)+xz-xz$». Det skal være $+xy-xz$.
> - Steg 3 står som «$f=xy\sin(yz)+\dots$». Det skal være $x\sin(yz)$.
> - Steg 4 gir «$D_z(z)=2z$». Riktig er $-2z$, og sluttsvaret $D=-z^2$ forutsetter $-2z$.
> [IMAX3012.pdf, s. 94]

## Faded example
**Forelesning 28 oppg. 24: $\mathbf{F}=(2xy+z)\,\mathbf{i}+x^2\,\mathbf{j}+x\,\mathbf{k}$** [Forelesning28.pdf, Oppgave/Løsning 24]
1. **(try)** Vis at $\nabla\times\mathbf{F}=\mathbf{0}$. *Svar: $(0-0)\mathbf{i}+(1-1)\mathbf{j}+(2x-2x)\mathbf{k}=\mathbf{0}$.*
2. Feltet er definert på hele $\mathbb{R}^3$, som er stjerneformet, så det er konservativt.
3. **(try)** Integrer $P$ i $x$. *Svar: $\varphi=x^2y+xz+g(y,z)$.*
4. **(try)** Bruk $\varphi_y=Q$ og $\varphi_z=R$. *Svar: $x^2+g_y=x^2\Rightarrow g=g(z)$, og $x+g'(z)=x\Rightarrow g$ er konstant.*
5. **(try)** Regn ut $\int_C\mathbf{F}\cdot d\mathbf{r}$ fra $(0,0,0)$ til $(1,2,3)$. *Svar: $\varphi(1,2,3)-\varphi(0,0,0)=2+3=5$.*

## Exam traps
- **«$P_y=Q_x$, altså konservativt»**: feil på $\mathbb{R}^2\setminus\{0\}$. Moteksempelet $(-y,x)/(x^2+y^2)$ har $P_y=Q_x$, men $\oint=2\pi$ rundt enhetssirkelen. [IMAX3012.pdf, s. 90; Forelesning12.pdf, lysbilde 14]
- **«Ikke stjerneformet, altså ikke konservativt»**: også feil. Stjerneformet er tilstrekkelig, ikke nødvendig. Feltet i V2026-feb 8 er definert på det punkterte rommet og *har* et potensial. Alternativene (a), (b) og (e) er «fine sjekker på om studentene … bare husker halvparten». [26KontFebruar_IMAx3012_LF.pdf, s. 8; Forelesning12.pdf, lysbilde 29]
- **Konstanten er en funksjon**: $\int P\,dx=\dots+g(y)$ eller $+C(y,z)$, ikke $+C$. [IMAX3012.pdf, s. 91]
- **$x$ i $g'(y)$**: betyr at feltet ikke er konservativt, eller at du har regnet feil. [Forelesning12.pdf, lysbilde 18]
- **Juksemetoden uten sjekk**: forutsetter at samme ledd ser likt ut i alle integralene. Sjekk alltid $\nabla f=\mathbf{F}$. [IMAX3012.pdf, s. 94]
- **Forveksle divergens og potensial**: i V2026-feb 8 er alternativ (d) divergensen, ikke et potensial. Alternativ (f) er bare komponentene summert. [26KontFebruar_IMAx3012_LF.pdf, s. 8]
- **Glemme mengden**: samme formel kan være konservativ på halvplanet og ikke på $\mathbb{R}^2\setminus\{0\}$. [IMAX3012.pdf, s. 92; Forelesning12.pdf, lysbilde 21]

> SOURCE ERROR: i Eks. 2.14 (halvplanet) konkluderer notatene med «$f(x,y)=\arctan(x/y)$». Regningen gir $\arctan(y/x)$, slik fotnoten også sier. [IMAX3012.pdf, s. 92]

## Past exam tasks
- **V2026-feb task 8**: har $\mathbf{F}$ på $\mathbb{R}^3\setminus\{0\}$ et potensial? Svar (c): $\varphi_1=x\sin(yz)+xy-z^2-xz$. [26KontFebruar_IMAx3012_LF.pdf, s. 8]
- **H2025 task 4**: $(yz,xz,xy)=\nabla(xyz)$ er konservativt, så curl $=\mathbf{0}$. [Høst2025_IMAA3012_LF.pdf, s. 2–3]
- **Prøve 2025 task 9**: $\mathbf{F}=y\,\mathbf{i}+x\,\mathbf{j}=\nabla(xy)$, så $\oint=0$. [25Prove_IMAx3012_LF.pdf, s. 20]

## Test yourself
**Q:** $\mathbf{F}=\dfrac{-y\,\mathbf{i}+x\,\mathbf{j}}{x^2+y^2}$ på det høyre halvplanet $x>0$. Konservativt? Finn potensial.
**A:** Ja. Halvplanet er stjerneformet og $P_y=Q_x$. Potensialet er $f=\arctan(y/x)$, polarvinkelen. [IMAX3012.pdf, s. 91–92, Eks. 2.14]

**Q:** $\mathbf{F}$ er glatt på hele $\mathbb{R}^3$ med $\nabla\times\mathbf{F}=\mathbf{0}$. Hva følger?
**A:** $\mathbf{F}=\nabla\varphi$, og $\int_C\mathbf{F}\cdot d\mathbf{r}$ avhenger bare av endepunktene. Det følger *ikke* at $\nabla\cdot\mathbf{F}=0$ eller at $\mathbf{F}$ er konstant. [Forelesning28.pdf, Løsning 33]

**Q:** $\mathbf{F}=P\,\mathbf{i}+Q\,\mathbf{j}$ er glatt i hele planet, og $\oint_C\mathbf{F}\cdot d\mathbf{r}=0$ for alle sirkler. Hva kan du si?
**A:** $Q_x-P_y=0$ overalt (ellers ville Green over en liten disk gitt noe ulik null). Planet er stjerneformet, så $\mathbf{F}$ er konservativt. [Forelesning28.pdf, Løsning 23c]

**Q:** Er $\mathbf{F}=x^2y\,\mathbf{i}+xyz\,\mathbf{j}-x^2y^2\,\mathbf{k}$ konservativt?
**A:** Nei. $\nabla\times\mathbf{F}=-(2x^2y+xy)\mathbf{i}+2xy^2\mathbf{j}+(yz-x^2)\mathbf{k}\ne\mathbf{0}$. [IMAX3012.pdf, s. 93, Eks. 2.15]

**Q:** Er ringen $1<x^2+y^2<4$ stjerneformet?
**A:** Nei, hullet sperrer. [Forelesning12.pdf, lysbilde 10]

## Sources
- [IMAX3012.pdf, s. 76–77, 88–94, 102–103]
- [Forelesning12.pdf, lysbilde 3–29]
- [Forelesning13.pdf, lysbilde 18]
- [Forelesning28.pdf, Løsning 23c, 24, 33]
- [26KontFebruar_IMAx3012_LF.pdf, s. 8]
- [Høst2025_IMAA3012_LF.pdf, s. 2–3]
- [25Prove_IMAx3012_LF.pdf, s. 20]
