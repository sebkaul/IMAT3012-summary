---
slug: 27-initial-og-randbetingelser
title: Initial- og randbetingelser – Cauchy, Dirichlet, Neumann, Robin
topic: pde
exam_weight: medium
exam_weight_note: "Små utfyllingspoeng i alle fire sett: H2025 10 (Robin, Neumann ved h=0), V2026-feb 10 (Cauchy, Robin), V2026-mai 10 (Neumann), Prøve 14 (Robin, v·n=0). Prøve 13 ber i tillegg om å formulere u(x,0) og u_t(x,0). Lett å score, lett å bomme på navnet."
builds_on: [26-pde-typer-og-klassifisering, 03-partiellderiverte-og-gradient]
used_in: [28-varmeligningen-bevaringslov, 29-differanseformler-dirichlet, 30-neumann-fiktivt-punkt, 33-evm-1d-eksempler]
sources: ["IMAX3012.pdf", "Forelsening19.pdf", "Forelesning20.pdf", "Høst2025_IMAA3012_LF.pdf", "26KontFebruar_IMAx3012_LF.pdf", "26Kont_IMAx3012_LF.pdf", "25Prove_IMAx3012_LF.pdf", "Forelesning27.pdf"]
---

## Pretest
**Q:** Hva kalles en betingelse som gir $u(x,0)$ og/eller $u_t(x,0)$?
**A:** En Cauchy-betingelse, også kalt initialbetingelse. [IMAX3012.pdf, s. 124, Def. 3.3; Forelsening19.pdf, lysbilde 21]

**Q:** Hvilken randbetingelse er $\dfrac{\partial u}{\partial\hat{\mathbf{n}}}=0$, og hva betyr den for varmeligningen?
**A:** Neumann. Randen er helt isolert, så ingen varme strømmer gjennom den. [Forelsening19.pdf, lysbilde 24]

**Q:** Hvilken type er $k\,\dfrac{\partial\vartheta}{\partial\hat{\mathbf{n}}}+h(\vartheta-\vartheta_a)=0$?
**A:** Robin. [Høst2025_IMAA3012_LF.pdf, s. 7]

## Mental model
En PDE har uendelig mange løsninger fordi den generelle løsningen inneholder vilkårlige funksjoner. Tilleggsbetingelser er det som plukker ut den ene løsningen du er ute etter. [IMAX3012.pdf, s. 124; Forelsening19.pdf, lysbilde 21] Det er to slags betingelser. Initialbetingelser låser tilstanden ved $t=0$, og randbetingelser låser oppførselen på $\partial D$ for alle $t$. [IMAX3012.pdf, s. 124–125] Randbetingelsene finnes i tre varianter som du skiller på hva som er foreskrevet: $u$ selv (Dirichlet), den normalderiverte $\partial u/\partial\hat{\mathbf{n}}$ (Neumann), eller en kombinasjon $\partial u/\partial\hat{\mathbf{n}}+au$ (Robin). [IMAX3012.pdf, s. 125; Forelsening19.pdf, lysbilde 24] For varme betyr det: fast temperatur, gitt varmestrøm, og varmetap i takt med temperaturforskjellen. [Forelsening19.pdf, lysbilde 24] På eksamen dukker dette opp i slutten av hver bevaringslovutledning. Antar du at fluksen ut er proporsjonal med $(u-u_a)$, får du Robin. Setter du proporsjonalitetskonstanten til null, får du Neumann. [Høst2025_IMAA3012_LF.pdf, s. 7; 25Prove_IMAx3012_LF.pdf, s. 32]

## Concepts and definitions
- **Initialbetingelse / Cauchy-betingelse (Def. 3.3)**: oppgir $u(x,0)$ og/eller $u_t(x,0)$. Å finne løsningen kalles Cauchy-problemet eller initialverdiproblemet. [IMAX3012.pdf, s. 124; Forelsening19.pdf, lysbilde 21]
- **Hvorfor entydighet**: finnes det flere løsninger, kan ikke likningen forutsi hvordan systemet utvikler seg. Notatene sier at Cauchy-betingelsene er nødvendige og tilstrekkelige for en entydig løsning, men beviser det ikke. [IMAX3012.pdf, s. 124]
- **Randverdiproblem**: likningen løses i $D$ med foreskrevne verdier på $\partial D$. Ligger randen i uendeligheten, må du i stedet angi grenseoppførselen. [IMAX3012.pdf, s. 125; Forelsening19.pdf, lysbilde 23]
- **Normalderivert (Def. 3.4)**: $\dfrac{\partial u}{\partial\hat{\mathbf{n}}}=\hat{\mathbf{n}}\cdot\nabla u$, der $\hat{\mathbf{n}}$ er enhetsnormalen som peker **ut** av $D$. [IMAX3012.pdf, s. 125; Forelsening19.pdf, lysbilde 23]
- **Dirichlet**: $u$ er foreskrevet i hvert punkt på $\partial D$. For varme betyr det at randen holdes på gitt temperatur. [IMAX3012.pdf, s. 125; Forelsening19.pdf, lysbilde 24]
- **Neumann**: $\partial u/\partial\hat{\mathbf{n}}$ er foreskrevet på $\partial D$, altså gitt varmestrøm. $\partial u/\partial\hat{\mathbf{n}}=0$ betyr isolert rand. [IMAX3012.pdf, s. 125; Forelsening19.pdf, lysbilde 24; Forelesning27.pdf, Løsning 9]
- **Robin**: $\partial u/\partial\hat{\mathbf{n}}+a\,u$ er foreskrevet på $\partial D$. Randen avgir varme i takt med temperaturforskjellen, som er en kombinasjon av verdien og den normalderiverte. [IMAX3012.pdf, s. 125; Forelsening19.pdf, lysbilde 24; Forelesning27.pdf, Løsning 9]
- **Robin fra bevaringslov**: med $\mathbf{v}\cdot\hat{\mathbf{n}}=0$ (ingen materialstrøm gjennom randen) blir $\mathbf{J}\cdot\hat{\mathbf{n}}=-\lambda\,\partial\vartheta/\partial\hat{\mathbf{n}}$. Satt lik $\kappa(\vartheta-\vartheta_a)$ gir det $\lambda\,\partial\vartheta/\partial\hat{\mathbf{n}}+\kappa(\vartheta-\vartheta_a)=0$. [Forelesning20.pdf, lysbilde «Randbetingelsen blir en Robin-betingelse»]

## Visuals
- **Område med utadrettet normal** · 2D-skisse [Forelsening19.pdf, lysbilde 24]
  - Området $D$ med randen $\partial D$ og $\hat{\mathbf{n}}$ som peker ut. $\partial u/\partial\hat{\mathbf{n}}$ er markert som stigningen langs pilen.
- **Tre randtyper på en stav** · 1D-skisse [Forelsening19.pdf, lysbilde 24–25]
  - Staven $0\le x\le L$. Venstre ende har tre varianter: termometer med fast $T$ (Dirichlet), isolasjon (Neumann 0) eller varmetap til $T_\infty$ (Robin).
- **Cauchy-data** · 2-panel [IMAX3012.pdf, s. 124; Forelsening19.pdf, lysbilde 22]
  - Halvplanet $y<0$ med «tidsaksen» $y$. Ved $y=0$ er $u=0$, og helningen $u_y$ er $\sin x$.
- **Robin → Neumann** · flytskjema [Høst2025_IMAA3012_LF.pdf, s. 7]
  - $k\,\partial\vartheta/\partial\hat{\mathbf{n}}+h(\vartheta-\vartheta_a)=0$, og med $h=0$ (perfekt isolert) blir det $\partial\vartheta/\partial\hat{\mathbf{n}}=0$.
- **Interactive plot**: stav på $[0,L]$ med Dirichlet i begge ender og ingen kilde. Den stasjonære løsningen er lineær, $T(x)=T_V+(T_H-T_V)\,x/L$. Slidere for $T_V,T_H\in[0,500]$ og $L\in[0.1,1]$. Forhåndsvalg: $T_V=100$, $T_H=300$, $L=0.4$, som gir $T=100+500x$, med de fire nodeverdiene $125,175,225,275$ markert. En bryter viser formelen for Neumann og Robin i hver ende. Bare formelen vises, ingen løsningskurve, fordi materialet ikke har noen for disse tilfellene. [Forelesning27.pdf, Løsning 15c; Forelsening19.pdf, lysbilde 24–25]

## Equations
> GAP: enheter oppgis bare for de konkrete utledningene i eksamensoppgavene, ikke for de generelle definisjonene.

### Normalderivert
$$\frac{\partial u}{\partial\hat{\mathbf{n}}}=\hat{\mathbf{n}}\cdot\nabla u$$
| Symbol | Meaning | Unit |
|---|---|---|
| $\hat{\mathbf{n}}$ | enhetsnormal ut av $D$ | — |
[IMAX3012.pdf, s. 125]

### De tre randbetingelsene på $\partial D$
$$\text{Dirichlet: }u=g,\qquad \text{Neumann: }\frac{\partial u}{\partial\hat{\mathbf{n}}}=g,\qquad \text{Robin: }\frac{\partial u}{\partial\hat{\mathbf{n}}}+a\,u=g$$
| Symbol | Meaning | Unit |
|---|---|---|
| $g$ | foreskrevet funksjon på randen | — |
| $a$ | koeffisient i Robin | — |
Notatene sier bare at verdiene er «foreskrevet» og gir ikke $g$ noe symbol. $g$ er en notasjon brukt her. [IMAX3012.pdf, s. 125]

### Robin for konveksjon–diffusjon (Prøve 14)
$$\delta\frac{\partial c}{\partial\hat{\mathbf{n}}}+\kappa(c-c_a)=0\quad\text{på }\Gamma$$
| Symbol | Meaning | Unit |
|---|---|---|
| $c$ | konsentrasjon | mol/m³ |
| $\delta$ | diffusjonskoeffisient | m²/s |
| $\kappa$ | overgangskoeffisient | mol/(m²·s), slik LF oppgir |
| $c_a$ | konsentrasjon utenfor $\Omega$ | mol/m³ |
Forutsetning: $\mathbf{v}\cdot\hat{\mathbf{n}}=0$, altså transport bare inne i $\Omega$. [25Prove_IMAx3012_LF.pdf, s. 32]

### Robin for varme (H2025 10)
$$k\frac{\partial\vartheta}{\partial\hat{\mathbf{n}}}+h(\vartheta-\vartheta_a)=0\ \text{på }\Gamma$$
| Symbol | Meaning | Unit |
|---|---|---|
| $h$ | varmeoverføringskoeffisient | W m⁻² K⁻¹ |
| $k$ | termisk konduktivitet | J m⁻¹ s⁻¹ K⁻¹ |
Alle ledd har enhet W m⁻². Med $h=0$ blir dette en Neumann-betingelse. [Høst2025_IMAA3012_LF.pdf, s. 7]

## Worked example
**Eks. 3.6: vis at $u=\sinh(y)\sin(x)$ løser Cauchy-problemet $\Delta u=0$ på $y<0$, med $u(x,0)=0$ og $u_y(x,0)=\sin x$** [IMAX3012.pdf, s. 124–125; Forelsening19.pdf, lysbilde 22]
1. Sjekk likningen: $u_{xx}=-u$ og $u_{yy}=+u$, så $\Delta u=0$. Dette er vist i Eks. 3.3.
2. Sjekk den første betingelsen: $\sinh 0=0$ gir $u(x,0)=0$.
3. Sjekk den andre: $u_y=\cosh(y)\sin x$, og $\cosh0=1$ gir $u_y(x,0)=\sin x$.
4. Alle tre kravene er oppfylt, så $u$ løser Cauchy-problemet. Her spiller $y$ rollen som «tid».

## Faded example
**Prøve 2025 oppgave 14, slutten: randbetingelsen for konveksjon–diffusjon** [25Prove_IMAx3012_LF.pdf, s. 30, 32]
1. **(try)** Fluksen ut er proporsjonal med $c-c_a$. Hva er $(\mathbf{j}_c+\mathbf{j}_d)\cdot\hat{\mathbf{n}}$? *Svar: $\kappa(c-c_a)$.*
2. **(try)** «Transport skjer kun inne i $\Omega$». Hva er da $\mathbf{v}\cdot\hat{\mathbf{n}}$? *Svar: $0$.*
3. **(try)** Sett inn $\mathbf{j}_c=\mathbf{v}c$ og $\mathbf{j}_d=-\delta\nabla c$. *Svar: $(\mathbf{v}c-\delta\nabla c)\cdot\hat{\mathbf{n}}=-\delta\,\partial c/\partial\hat{\mathbf{n}}$.*
4. **(try)** Hvilken type randbetingelse er resultatet? *Svar: $\delta\,\partial c/\partial\hat{\mathbf{n}}+\kappa(c-c_a)=0$, som er Robin.*

## Exam traps
- **Cauchy blandet med randbetingelser**: en betingelse ved $t=0$ er en Cauchy-betingelse (initialbetingelse), ikke Dirichlet, selv om den foreskriver $u$. Dette ble spurt om i V2026-feb 10. [26KontFebruar_IMAx3012_LF.pdf, s. 10; IMAX3012.pdf, s. 124]
- **Neumann kalt Robin, eller omvendt**: inneholder uttrykket både $u$ og $\partial u/\partial\hat{\mathbf{n}}$, er det Robin. Faller $u$-leddet bort ($h=0$ eller $\kappa=0$), er det Neumann. [Høst2025_IMAA3012_LF.pdf, s. 7]
- **Normalen feil vei**: $\hat{\mathbf{n}}$ peker ut av $D$ per definisjon, og fortegnet i Robin avhenger av det. [IMAX3012.pdf, s. 125]
- **Glemt $\mathbf{v}\cdot\hat{\mathbf{n}}=0$**: uten den antakelsen forsvinner ikke konveksjonsleddet fra randfluksen. [Forelesning20.pdf; 25Prove_IMAx3012_LF.pdf, s. 32]
- **Fiktive navn i alternativlistene**: «Stokesbetingelse» finnes ikke i kurset. Den står som distraktor på H2025, V2026-feb og V2026-mai. [Høst2025_IMAA3012_LF.pdf, s. 7; 26Kont_IMAx3012_LF.pdf, s. 7]

> GAP: LF for V2026-feb 10 (s. 10) har tomme svarbokser. De riktige utfyllingene (Cauchy-betingelse, antakelsen bak $\mathbf{v}\cdot\hat{\mathbf{n}}=0$, og hva den normalderiverte beskriver) står ikke i noen fasit. Den identiske Prøve 14 gir Robin og $\mathbf{v}\cdot\hat{\mathbf{n}}=0$.

## Past exam tasks
- **H2025 task 10**: Robin for $k\,\partial\vartheta/\partial\hat{\mathbf{n}}+h(\vartheta-\vartheta_a)=0$, og Neumann ved $h=0$. [Høst2025_IMAA3012_LF.pdf, s. 7]
- **V2026-feb task 10**: initialbetingelsen $c(x,y,z,0)=c_i$ (Cauchy) og Robin-randen. Fasiten mangler (se GAP). [26KontFebruar_IMAx3012_LF.pdf, s. 10]
- **V2026-mai task 10**: $\partial u/\partial\hat{\mathbf{n}}=-f$ for Poisson er en **Neumannbetingelse**. [26Kont_IMAx3012_LF.pdf, s. 7]
- **Prøve 2025 task 13**: $u(x,0)=\sin x$, $u_t(x,0)=0$. [25Prove_IMAx3012_LF.pdf, s. 27–28]
- **Prøve 2025 task 14**: $\mathbf{v}\cdot\hat{\mathbf{n}}=0$, «proporsjonal», Robin. [25Prove_IMAx3012_LF.pdf, s. 32]

## Test yourself
**Q:** Hva betyr Neumann $\partial c/\partial\hat{\mathbf{n}}=0$ fysisk?
**A:** Ingen fluks gjennom randen. [Forelesning27.pdf, Løsning 9]

**Q:** En stav på $0\le x\le L$ har begge ender holdt på $0^\circ$. Hvilken type randbetingelse er det?
**A:** Dirichlet: $u(0,t)=u(L,t)=0$. [Forelsening19.pdf, lysbilde 24–25. Oppgaven står på lysbilde 25 uten løsning, og svaret følger direkte av definisjonen.]

**Q:** Venstre ende av staven er isolert. Hva blir betingelsen, når $\hat{\mathbf{n}}=-\mathbf{i}$ der?
**A:** $\partial u/\partial\hat{\mathbf{n}}=-u_x(0,t)=0$, altså $u_x(0,t)=0$ (Neumann). [Def. 3.4: IMAX3012.pdf, s. 125; oppgaven: Forelsening19.pdf, lysbilde 25. Utledet fra definisjonen, ingen fasit.]

**Q:** Hva skiller en Robin-betingelse fra en Neumann-betingelse?
**A:** Robin foreskriver $\partial u/\partial\hat{\mathbf{n}}+au$, altså en kombinasjon av verdien og den normalderiverte. Neumann foreskriver bare $\partial u/\partial\hat{\mathbf{n}}$. [IMAX3012.pdf, s. 125; Forelesning27.pdf, Løsning 9]

## Sources
- [IMAX3012.pdf, s. 124–125]
- [Forelsening19.pdf, lysbilde 21–25]
- [Forelesning20.pdf, lysbilde «Randbetingelsen blir en Robin-betingelse»]
- [Høst2025_IMAA3012_LF.pdf, s. 7]
- [26KontFebruar_IMAx3012_LF.pdf, s. 10]
- [26Kont_IMAx3012_LF.pdf, s. 7]
- [25Prove_IMAx3012_LF.pdf, s. 27–28, 30, 32]
- [Forelesning27.pdf, Løsning 9, Løsning 15]
