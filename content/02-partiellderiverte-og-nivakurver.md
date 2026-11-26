---
slug: 02-partiellderiverte-og-nivakurver
title: Kontinuitet, partiellderiverte, linjestykker, tangenter og nivåkurver
topic: repetisjon
exam_weight: medium
exam_weight_note: "Partiellderivasjon er kjernen i PDE-flervalget på alle 4 sett (H2025 9, V2026-feb 9, V2026-mai 8, Prøve 12–13); parametrisering av linjestykke/graf i linjeintegraler (V2026-feb 6); kontinuitet og nivåkurver ikke spurt direkte"
builds_on: [01-vektorer-og-plan]
used_in: [14-linjeintegral-skalarfelt, 17-vektorfelt-og-gradient, 19-linjeintegral-vektorfelt, 26-pde-typer-og-klassifisering, 27-initial-og-randbetingelser]
sources: ["IMAX3012.pdf", "Forelesning1.pdf", "Forelesning11.pdf", "Forelesning12.pdf", "Forelesning13.pdf", "25Prove_IMAx3012_LF.pdf", "26KontFebruar_IMAx3012_LF.pdf", "Høst2025_IMAA3012_LF.pdf", "Forelesning28.pdf", "Formelark_Matte3.pdf", "26Kont_IMAx3012_LF.pdf"]
---

## Pretest
**Q:** Er $f(x,y)=\dfrac{2xy}{x^2+y^2}$ (med $f(0,0)=0$) kontinuerlig i origo?
**A:** Nei. Langs $y=x$ er $f=1$, og langs $y=0$ er $f=0$, så grensen avhenger av retningen. [IMAX3012.pdf, s. 6, Eks. 0.1]

**Q:** Hvordan parametriserer du linjestykket fra $P$ til $Q$?
**A:** $\mathbf{r}(t)=\mathbf{p}+t(\mathbf{q}-\mathbf{p})$, $t\in[0,1]$. [IMAX3012.pdf, s. 7, Def. 0.6]

**Q:** Hvilken retning har vektoren $(f_x,f_y)$ i forhold til nivåkurvene til $f$?
**A:** Den står normalt (vinkelrett) på nivåkurvene. [IMAX3012.pdf, s. 11]

## Mental model
I flere variabler kan du nærme deg et punkt fra uendelig mange retninger og baner, og kontinuitet krever at grensen er den samme langs alle. Én avvikende retning er derfor nok til å motbevise kontinuitet, men mange like retninger beviser den ikke. [IMAX3012.pdf, s. 5–6; Forelesning1.pdf, lysbilde 13, 15] En partiellderivert er vanlig derivasjon der de andre variablene holdes som konstanter. [IMAX3012.pdf, s. 6] Et linjestykke parametriseres ved å la $t$ «gli» fra 0 til 1, og retningsvektoren $\mathbf{d}=\mathbf{q}-\mathbf{p}$ er da selve fartsvektoren $\mathbf{r}'(t)$. [IMAX3012.pdf, s. 7] Langs en nivåkurve endres ikke $f$, så $(f_x,f_y)\cdot(x'(t),y'(t))=0$. Altså står vektoren av partiellderiverte vinkelrett på tangenten, og den peker dit $f$ vokser mest. Denne vektoren er gradienten. [IMAX3012.pdf, s. 11; Forelesning11.pdf, «Gradienten står normalt på nivåkurvene»]

## Concepts and definitions
- **Kontinuitet i $\mathbf{a}$**: $\lim_{\mathbf{x}\to\mathbf{a}}f(\mathbf{x})=f(\mathbf{a})$. Presist: for alle $\epsilon>0$ finnes $\delta>0$ slik at $\|\mathbf{x}-\mathbf{a}\|<\delta\Rightarrow|f(\mathbf{x})-f(\mathbf{a})|<\epsilon$. [IMAX3012.pdf, s. 5, Def. 0.5; Forelesning1.pdf, lysbilde 12]
- **Falsifisere vs. bevise kontinuitet**: ulike grenser langs to retninger viser at $f$ *ikke* er kontinuerlig. Like grenser langs mange retninger er *ikke* nok til å vise kontinuitet. [IMAX3012.pdf, s. 6; Forelesning1.pdf, lysbilde 15]
- **Partiellderiverte**: $\dfrac{\partial f}{\partial x},\dfrac{\partial f}{\partial y},\dots$, også skrevet $f_x:=\dfrac{\partial f}{\partial x}$, $f_y:=\dfrac{\partial f}{\partial y}$. [IMAX3012.pdf, s. 6; Forelesning1.pdf, lysbilde 16]
- **Deriverbarhet**: en flervariabelfunksjon er ikke nødvendigvis deriverbar selv om den har partiellderiverte. [IMAX3012.pdf, s. 6; Forelesning1.pdf, lysbilde 16]
- **Parametrisering**: å beskrive punktene i en mengde som verdiene til en funksjon av én (eller flere) parametre. [IMAX3012.pdf, s. 7]
- **Retningsvektor / fartsvektor**: $\mathbf{d}=\mathbf{q}-\mathbf{p}=\mathbf{r}'(t)$. [IMAX3012.pdf, s. 7]
- **Tangentlinje**: linjen gjennom $(x_0,f(x_0))$ med stigningstall $f'(x_0)$ og retningsvektor $\mathbf{t}=(1,f'(x_0))^\top$. [IMAX3012.pdf, s. 9, Def. 0.7]
- **Normallinje**: står vinkelrett på tangenten, med retningsvektor $\mathbf{n}=(-f'(x_0),1)^\top$ og stigningstall $-1/f'(x_0)$. [IMAX3012.pdf, s. 9]
- **Nivåkurve (konturlinje)**: $\{(x,y): f(x,y)=c\}$. Den fås ved å skjære grafen med planet $z=c$ og projisere ned i $xy$-planet, analogt med høydekoter på et kart. [IMAX3012.pdf, s. 10–11, Def. 0.8]
- **Gradient (forhåndsvisning)**: vektoren $(f_x,f_y)$. Den står ortogonalt på nivåkurvene og peker i retningen der $f$ endrer seg mest. [IMAX3012.pdf, s. 11; Forelesning11.pdf, «Eksempel 2.3»]

## Visuals
- **Kontinuitet langs to baner** · kurveskisse [IMAX3012.pdf, s. 6, Eks. 0.1; Forelesning1.pdf, lysbilde 14]
  - Bruk $xy$-planet med origo markert, linjen $y=x$ (blå, merket «$f=1$») og $x$-aksen $y=0$ (rød, merket «$f=0$»), og piler inn mot origo langs begge. Konklusjonsboks: «grensen eksisterer ikke ⇒ ikke kontinuerlig».
- **Parametrisert linjestykke** · plott [IMAX3012.pdf, s. 8, Figur 1]
  - Linjestykket fra $P=(1,1)$ (merket $t=0$) til $Q=(5,4)$ (merket $t=1$), med en grå prikk i midtpunktet $(3,2.5)$ for $t=\tfrac12$. Retningsvektoren $\mathbf{d}=(4,3)$ tegnes som pil fra $P$. Aksene $x\in[0,5]$, $y\in[0,4]$.
- **Tangent og normal** · kurveskisse [IMAX3012.pdf, s. 9–10, Figur 2]
  - Grafen til $f(x)=x^3-x$ på $[-2,2]$, tangenten $y=2x-2$ (rød) og normalen $y=-\tfrac12x+\tfrac12$ (grønn, stiplet) gjennom punktet $(1,0)$. Fremhev den rette vinkelen og vis pilene $\mathbf{t}=(1,2)$ og $\mathbf{n}=(-2,1)$.
- **Flate og nivåkurver** · 3D-plott + konturplott side om side [IMAX3012.pdf, s. 12, Figur 3–5]
  - Venstre: paraboloiden $z=x^2+y^2$ med skjæringen ved $z=2$ i blått. Høyre: nivåkurvene $x^2+y^2=1,2,4$ (grå, med $c=2$ i blått), punktet $P=(1,1)$, tangenten i $P$ (grønn, stiplet) og $(f_x,f_y)=(2,2)$ som rød pil radielt utover.
- **Gradientfelt vinkelrett på nivåkurver** · vektorfelt-plott [Forelesning12.pdf, «Et gradientfelt står normalt på nivåkurvene»; Forelesning11.pdf, «Gradienten står normalt på nivåkurvene»]
  - Feltet $\mathbf{F}=y\,\mathbf{i}+x\,\mathbf{j}$ over nivåkurvene $xy=c$ (grå hyperbler), og alternativt ellipsene $x^2+2y^2=c$ med $\nabla f=(2x,4y)$. Pilene skal krysse konturene i rett vinkel.
- **Interactive plot**: nivåkurven $x^2+y^2=c$ med gradienten i et punkt. Slider: $c\in[1,4]$ (Figur 4 viser $c=1,2,4$). Vis sirkelen med radius $\sqrt c$, punktet $(\sqrt{c/2},\sqrt{c/2})$, pilen $(f_x,f_y)=(2x,2y)$ og den stiplede tangenten. Ved $c=2$ blir punktet $P=(1,1)$ og pilen $(2,2)$. [IMAX3012.pdf, s. 11–12, Eks. 0.4]

## Equations
> GAP: kursmaterialet oppgir ingen enheter for dette temaet. Enhetskolonnen står derfor som «—».

### Kontinuitet (ε–δ)
$$\|\mathbf{x}-\mathbf{a}\|<\delta\ \Longrightarrow\ |f(\mathbf{x})-f(\mathbf{a})|<\epsilon$$
| Symbol | Meaning | Unit |
|---|---|---|
| $\mathbf{a}$ | punktet vi sjekker | — |
| $\epsilon,\delta$ | vilkårlig små positive tall | — |
Må gjelde for alle baner inn mot $\mathbf{a}$. [IMAX3012.pdf, s. 5]

### Parametrisering av et linjestykke
$$\mathbf{r}(t)=\mathbf{p}+t(\mathbf{q}-\mathbf{p})=\mathbf{p}+t\,\mathbf{d},\quad t\in[0,1],\qquad \mathbf{r}'(t)=\mathbf{d}$$
| Symbol | Meaning | Unit |
|---|---|---|
| $\mathbf{p},\mathbf{q}$ | stedvektorer til start- og sluttpunkt | — |
| $\mathbf{d}$ | retningsvektor $=\mathbf{q}-\mathbf{p}$ | — |
| $t$ | parameter | — |
$t\in\mathbb{R}$ gir hele linjen. Formen fungerer også for loddrette linjer og i flere dimensjoner. [IMAX3012.pdf, s. 7, Def. 0.6] I formelarket står den som $x=(1-t)x_0+tx_1$ osv. [Formelark_Matte3.pdf, s. 5, Tabell A.1]

### Tangentlinje og normallinje
$$y=f(x_0)+f'(x_0)(x-x_0),\qquad y=f(x_0)-\frac{1}{f'(x_0)}(x-x_0)$$
| Symbol | Meaning | Unit |
|---|---|---|
| $x_0$ | tangeringspunkt | — |
| $f'(x_0)$ | stigningstall | — |
Normallinjen krever $f'(x_0)\neq0$. Retningsvektorene er $\mathbf{t}=(1,f'(x_0))^\top$ og $\mathbf{n}=(-f'(x_0),1)^\top$, med $\mathbf{t}\cdot\mathbf{n}=0$. [IMAX3012.pdf, s. 9, Def. 0.7]

### Endring av f langs en kurve (forsmak på kjerneregelen)
$$\frac{d}{dt}f\big(x(t),y(t)\big)=f_x\,x'(t)+f_y\,y'(t)$$
| Symbol | Meaning | Unit |
|---|---|---|
| $(x(t),y(t))$ | parametrisert kurve | — |
| $f_x,f_y$ | partiellderiverte | — |
Langs en nivåkurve er venstresiden 0, så $(f_x,f_y)\cdot(x',y')=0$. [IMAX3012.pdf, s. 11]

## Worked example
**Eks. 0.3: tangent og normal til $f(x)=x^3-x$ i $x_0=1$** [IMAX3012.pdf, s. 9–10]
1. **Punktet:** $f(1)=1-1=0$, så tangeringspunktet er $(1,0)$.
2. **Deriver:** $f'(x)=3x^2-1$, så $f'(1)=2$.
3. **Tangentlinjen:** $y=0+2(x-1)=2x-2$, med retningsvektor $\mathbf{t}=(1,2)^\top$.
4. **Normal via skalarprodukt:** krev $\mathbf{t}\cdot\mathbf{n}=a+2b=0$. Med $b=1$ blir $a=-2$, så $\mathbf{n}=(-2,1)^\top$ og stigningstallet er $-\tfrac12$. Normallinjen er $y=-\tfrac12x+\tfrac12$.
5. **Kontroll:** $\mathbf{t}\cdot\mathbf{n}=-2+2=0$. ✓

## Faded example
**Eks. 0.2: parametrisering av linjestykket fra $P=(1,1)$ til $Q=(5,4)$** [IMAX3012.pdf, s. 8]
1. **(try)** Finn retningsvektoren. *Svar: $\mathbf{d}=\mathbf{q}-\mathbf{p}=(5,4)-(1,1)=(4,3)$.*
2. **(try)** Sett opp parametriseringen. *Svar: $\mathbf{r}(t)=(1,1)+t(4,3)=(1+4t,\,1+3t)$, $t\in[0,1]$.*
3. Kontroller endepunktene: $\mathbf{r}(0)=(1,1)=P$ og $\mathbf{r}(1)=(5,4)=Q$. ✓
4. **(try)** Finn punktet for $t=\tfrac12$. *Svar: $(1+2,\,1+1.5)=(3,\,2.5)$, som er midtpunktet, altså gjennomsnittet av $P$ og $Q$.*

## Exam traps
- **Kontinuitet «bevist» med noen få retninger**: samme grense langs $x$-aksen, $y$-aksen og $y=x$ beviser ingenting. Det må gjelde for alle baner. [IMAX3012.pdf, s. 6; Forelesning1.pdf, lysbilde 15]
- **Feil faktor fra kjerneregelen i Poisson-oppgaver**: for $u=e^{x^2-3y^2}$ er $u_y=-6y\,e^{x^2-3y^2}$. Faktoren fra eksponenten må med i *hver* derivasjon, og produktregelen gir $u_{yy}=(-6+36y^2)e^{x^2-3y^2}$. [26KontFebruar_IMAx3012_LF.pdf, s. 9]
  > SOURCE ERROR: i LF-en for V2026-feb oppgave 9 står $u_x=2xe^{x^2-y^2}$. Riktig er $2xe^{x^2-3y^2}$, mens sluttsvaret er riktig. [26KontFebruar_IMAx3012_LF.pdf, s. 9]
- **Parameterintervallet**: $t\in[0,1]$ gir linjestykket, mens $t\in\mathbb{R}$ gir hele linjen. Feil intervall gir feil linjeintegral. [IMAX3012.pdf, s. 7]
- **Retningen på linjestykket**: «fra $(5,3)$ til $(2,-1)$» krever $\mathbf{p}=(5,3)$. For linjeintegraler av vektorfelt skifter svaret fortegn hvis du snur. [Forelesning28.pdf, Løsning 34]
- **Normalens stigningstall**: det er $-1/f'(x_0)$, ikke $-f'(x_0)$. [IMAX3012.pdf, s. 9]

## Past exam tasks
- **H2025 task 9**: hvilken funksjon løser $u_t=4u_{xx}$? Partiellderiver hvert alternativ. Svar: $e^{-36t}\sin(3x)$. [Høst2025_IMAA3012_LF.pdf, s. 5]
- **V2026-feb task 6**: linjeintegral langs grafen $y=x^2$, $x\in[-1,1]$, parametrisert som $\mathbf{r}(x)=x\,\mathbf{i}+x^2\,\mathbf{j}$. [26KontFebruar_IMAx3012_LF.pdf, s. 5]
- **V2026-feb task 9**: finn $f$ slik at $u=e^{x^2-3y^2}$ løser Poisson. Svar: $4(x^2+9y^2-1)e^{x^2-3y^2}$. [26KontFebruar_IMAx3012_LF.pdf, s. 9]
- **V2026-mai task 8**: hvilken funksjon løser bølgeligningen $u_{tt}-4u_{xx}=t\sin(x/2)$? (a) og (b) er begge riktige ifølge LF. [26Kont_IMAx3012_LF.pdf, s. 5–6]
- **Prøve 2025 task 12**: Poisson-inhomogenitet for $e^{x^2-y^2}$ og $1/\sqrt{x^2-y^2}$. [25Prove_IMAx3012_LF.pdf, s. 25–26]
- Kontinuitet og nivåkurver er ikke spurt direkte på noen av de fire settene.

## Test yourself
**Q:** Hvorfor er $f(x,y)=\dfrac{2xy}{x^2+y^2}$ ikke kontinuerlig i origo?
**A:** Langs $y=x$ er $f=1$, men langs $y=0$ er $f=0$. Grensen avhenger av retningen og eksisterer derfor ikke. [IMAX3012.pdf, s. 6]

**Q:** Nivåkurvene til $f=x^2+y^2$ er sirkler. Hva er radien til nivåkurven $f=c$?
**A:** $\sqrt c$. [IMAX3012.pdf, s. 11]

**Q:** Hvorfor står $\mathbf{F}=y\,\mathbf{i}+x\,\mathbf{j}$ normalt på kurvene $xy=c$?
**A:** $\mathbf{F}=\nabla(xy)$ er et gradientfelt, og gradienten står normalt på nivåkurvene. [Forelesning12.pdf, «Et gradientfelt står normalt på nivåkurvene»]

**Q:** Finn $f$ slik at $u=e^{x^2-y^2}$ løser $u_{xx}+u_{yy}=f$.
**A:** $u_{xx}=(2+4x^2)e^{x^2-y^2}$ og $u_{yy}=(-2+4y^2)e^{x^2-y^2}$, så $f=4(x^2+y^2)e^{x^2-y^2}$. [25Prove_IMAx3012_LF.pdf, s. 25]

**Q:** Har en funksjon med partiellderiverte i et punkt alltid en derivert der?
**A:** Nei. En flervariabelfunksjon er ikke nødvendigvis deriverbar selv om den har partiellderiverte. [IMAX3012.pdf, s. 6]

## Sources
- [IMAX3012.pdf, s. 5–12]
- [Formelark_Matte3.pdf, s. 5, Tabell A.1]
- [Forelesning1.pdf, lysbilde 12–16]
- [Forelesning11.pdf, «Gradienten står normalt på nivåkurvene», «Eksempel 2.3»]
- [Forelesning12.pdf, «Et gradientfelt står normalt på nivåkurvene»]
- [Forelesning28.pdf, Løsning 34]
- [Høst2025_IMAA3012_LF.pdf, s. 5]
- [26KontFebruar_IMAx3012_LF.pdf, s. 5, 9]
- [26Kont_IMAx3012_LF.pdf, s. 5–6]
- [25Prove_IMAx3012_LF.pdf, s. 25–26]
