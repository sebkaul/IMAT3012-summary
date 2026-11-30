---
slug: 19-linjeintegral-vektorfelt
title: Linjeintegral av vektorfelt, arbeid og fundamentalteoremet for linjeintegraler
topic: vektorfelt
exam_weight: high
exam_weight_note: "Flervalg på alle 4 sett: H2025 8 (arbeid rundt sirkel, −8π), V2026-feb 6 (langs y = x²), V2026-mai 6 (via Green), Prøve 2025 9 (konservativt felt rundt sirkel); F27 oppg. 2, 14 og F28 oppg. 24c, 34"
builds_on: [02-partiellderiverte-og-nivakurver, 14-linjeintegral-skalarfelt, 17-vektorfelt-og-gradient]
used_in: [20-konservative-felt-potensial, 21-fluks-2d, 22-greens-teorem, 25-stokes-teorem]
sources: ["IMAX3012.pdf", "Forelesning13.pdf", "Forelesning27.pdf", "Forelesning28.pdf", "Høst2025_IMAA3012_LF.pdf", "26KontFebruar_IMAx3012_LF.pdf", "25Prove_IMAx3012_LF.pdf", "26Kont_IMAx3012_LF.pdf"]
---

## Pretest
**Q:** Er $\int_C\mathbf{F}\cdot d\mathbf{r}$ et tall eller en vektor?
**A:** Et tall. Integranden er et skalarprodukt. [IMAX3012.pdf, s. 85; Forelesning13.pdf, lysbilde 4]

**Q:** Hva skjer med $\int_C\mathbf{F}\cdot d\mathbf{r}$ når du snur retningen på $C$?
**A:** Det skifter fortegn: $\int_{-C}=-\int_C$. [IMAX3012.pdf, s. 85; Forelesning13.pdf, lysbilde 7]

**Q:** Hva er $\int_C\nabla f\cdot d\mathbf{r}$?
**A:** $f(\text{sluttpunkt})-f(\text{startpunkt})$, uansett sti. [IMAX3012.pdf, s. 87, Teorem 2.3.1]

## Mental model
Du dytter en vogn langs en sti gjennom et kraftfelt. Bare den delen av kraften som peker *langs* bevegelsen gjør arbeid, mens kraft på tvers av stien bidrar null. [Forelesning13.pdf, lysbilde 3] Linjeintegralet summerer $\mathbf{F}\cdot\mathbf{r}'\,dt=\mathbf{F}\cdot\hat{\mathbf{t}}\,ds$ langs kurven. Fordi $\hat{\mathbf{t}}$ snur når du snur kurven, skifter integralet fortegn. Det skiller det fra $\int f\,ds$. [IMAX3012.pdf, s. 85, 94; Forelesning28.pdf, Løsning 34c] Parametriseringen spiller ingen rolle så lenge orienteringen er den samme. [Forelesning13.pdf, lysbilde 8] Er feltet en gradient, $\mathbf{F}=\nabla f$, slipper du å parametrisere i det hele tatt: integralet er bare forskjellen i $f$ mellom endepunktene, og rundt en lukket kurve blir det 0. [IMAX3012.pdf, s. 87; Forelesning13.pdf, lysbilde 13–14]

## Concepts and definitions
- **Linjeintegral av vektorfelt**: $\int_C\mathbf{F}\cdot d\mathbf{r}=\int_a^b\mathbf{F}(\mathbf{r}(t))\cdot\mathbf{r}'(t)\,dt$. [IMAX3012.pdf, s. 84–85, Def. 2.8]
- **Komponentform**: $\int_a^b\big(P\,x'+Q\,y'+R\,z'\big)\,dt$, også skrevet $\int_CP\,dx+Q\,dy+R\,dz$. [IMAX3012.pdf, s. 85; Forelesning13.pdf, lysbilde 5]
- **Oppskrift**: parametriser $C$, sett $\mathbf{r}(t)$ inn i $\mathbf{F}$, regn ut $\mathbf{r}'(t)$, ta skalarproduktet og integrer. [Forelesning13.pdf, lysbilde 5]
- **Orientering**: $\int_{-C}\mathbf{F}\cdot d\mathbf{r}=-\int_C\mathbf{F}\cdot d\mathbf{r}$. [IMAX3012.pdf, s. 85]
- **Linearitet og oppdeling**: $\int_C(\lambda\mathbf{F}+\mathbf{G})\cdot d\mathbf{r}=\lambda\int_C\mathbf{F}\cdot d\mathbf{r}+\int_C\mathbf{G}\cdot d\mathbf{r}$, og $\int_{C_1\cup C_2}=\int_{C_1}+\int_{C_2}$. [Forelesning13.pdf, lysbilde 7]
- **Arbeid**: $W=\int_C\mathbf{F}\cdot d\mathbf{r}$. [IMAX3012.pdf, s. 86, Def. 2.9]
- **Tangentform**: $\int_C\mathbf{F}\cdot d\mathbf{r}=\int_C\mathbf{F}\cdot\hat{\mathbf{t}}\,ds$. [IMAX3012.pdf, s. 94]
- **Fundamentalteoremet for linjeintegraler**: $\int_C\nabla f\cdot d\mathbf{r}=f(\mathbf{r}(b))-f(\mathbf{r}(a))$, når $\nabla f$ er kontinuerlig på $C$. [IMAX3012.pdf, s. 87, Teorem 2.3.1]
- **Uavhengig av sti**: samme verdi for alle kurver i $D$ med samme start- og sluttpunkt. [IMAX3012.pdf, s. 88, Def. 2.10]
- **Lukket / enkel kurve**: lukket betyr at start = slutt, enkel betyr at kurven ikke krysser seg selv. Notasjonen $\oint$ brukes for lukkede kurver. [IMAX3012.pdf, s. 88, 98, Def. 2.11]
- **Sirkulasjon**: $\oint_C\mathbf{F}\cdot d\mathbf{r}=0$ for alle lukkede $C$ $\iff$ integralet er uavhengig av sti. [IMAX3012.pdf, s. 88; Forelesning13.pdf, lysbilde 18–19]

> Merk: eksempelnummereringen er forskjøvet. Notatenes Eks. 2.9 (linjestykke) er forelesningens Eks. 2.8, og notatenes Eks. 2.10 (gravitasjon) er forelesningens Eks. 2.9. [IMAX3012.pdf, s. 85–86; Forelesning13.pdf, lysbilde 6, 11]

## Visuals
- **Vogn i kraftfelt** · diagram [Forelesning13.pdf, lysbilde 3]
  - En kurve med en vogn og kraftpilen $\mathbf{F}$ dekomponert i en komponent langs $\hat{\mathbf{t}}$ (grønn, gjør arbeid) og en på tvers (grå, ingen bidrag).
- **Orientering teller** · to paneler [Forelesning13.pdf, lysbilde 8]
  - Venstre: kurven $C$ i et felt som stort sett drar med, $\int_C>0$. Høyre: samme kurve gjennomløpt motsatt vei ($-C$), der alle bidrag skifter fortegn.
- **Fire kurvetyper** · fire små skisser [IMAX3012.pdf, s. 88, Def. 2.11; Forelesning13.pdf, lysbilde 17]
  - Enkel og ikke lukket, enkel og lukket, lukket og ikke enkel (åttetall), verken enkel eller lukket.
- **To stier mellom samme punkter** · diagram [Forelesning13.pdf, lysbilde 19]
  - Punktene $A$ og $B$ med to kurver $C_1$ og $C_2$. Lukket kurve $C_1\cup(-C_2)$ og formelen $\oint=\int_{C_1}-\int_{C_2}$.
- **Gravitasjon langs sirkel** · diagram [IMAX3012.pdf, s. 86, Eks. 2.10]
  - En sirkel om origo med radielle kraftpiler inn mot sentrum og tangentielle hastighetspiler. Vis den rette vinkelen og $\mathbf{F}\cdot d\mathbf{r}=0$.
- **Interactive plot**: arbeidet av $\mathbf{F}=y\,\mathbf{i}-x\,\mathbf{j}$ rundt sirkelen $x^2+y^2=R^2$. Slider: $R\in[0.5,3]$. Bryter for orientering, mot eller med klokka. Vis feltet, sirkelen med et bevegelig punkt, integranden $\mathbf{F}\cdot\mathbf{r}'=-R^2$ (konstant) og det akkumulerte integralet. Fullt omløp mot klokka gir $-2\pi R^2$, og ved $R=2$ blir det $-8\pi$. [Høst2025_IMAA3012_LF.pdf, s. 4–5]

## Equations
> GAP: kursmaterialet oppgir ingen enheter for linjeintegraler eller arbeid. Enhetskolonnen står derfor som «—».

### Linjeintegral av vektorfelt (2.2)
$$\int_C\mathbf{F}\cdot d\mathbf{r}=\int_a^b\mathbf{F}\big(\mathbf{r}(t)\big)\cdot\mathbf{r}'(t)\,dt=\int_a^b\big(Px'+Qy'+Rz'\big)\,dt$$
| Symbol | Meaning | Unit |
|---|---|---|
| $\mathbf{F}=(P,Q,R)$ | vektorfelt (kraft) | — |
| $\mathbf{r}(t)$ | parametrisering av $C$, $a\le t\le b$ | — |
| $\mathbf{r}'(t)$ | hastighetsvektor | — |
[IMAX3012.pdf, s. 84–85]

### Fundamentalteoremet for linjeintegraler
$$\int_C\nabla f\cdot d\mathbf{r}=f\big(\mathbf{r}(b)\big)-f\big(\mathbf{r}(a)\big)$$
| Symbol | Meaning | Unit |
|---|---|---|
| $f$ | potensialfunksjon | — |
| $\mathbf{r}(a),\mathbf{r}(b)$ | start- og sluttpunkt | — |
Bevis via kjerneregelen: $\nabla f\cdot\mathbf{r}'=\tfrac{d}{dt}f(\mathbf{r}(t))$. [IMAX3012.pdf, s. 87]

## Worked example
**H2025 oppgave 8: $\oint_C\mathbf{F}\cdot d\mathbf{r}$ for $\mathbf{F}=y\,\mathbf{i}-x\,\mathbf{j}$, $C$: $x^2+y^2=4$ mot klokka** [Høst2025_IMAA3012_LF.pdf, s. 4–5]
1. **Parametriser**: $\mathbf{r}(t)=2\cos t\,\mathbf{i}+2\sin t\,\mathbf{j}$, $0\le t\le2\pi$.
2. **Feltet på kurven**: $\mathbf{F}(\mathbf{r}(t))=2\sin t\,\mathbf{i}-2\cos t\,\mathbf{j}$.
3. **Hastighet**: $\mathbf{r}'(t)=-2\sin t\,\mathbf{i}+2\cos t\,\mathbf{j}$.
4. **Skalarprodukt**: $-4\sin^2t-4\cos^2t=-4$.
5. **Integrer**: $\int_0^{2\pi}(-4)\,dt=-8\pi$, alternativ (c).

## Faded example
**V2026-feb oppgave 6: $\int_C\mathbf{F}\cdot d\mathbf{r}$, $\mathbf{F}=2x\,\mathbf{i}-\mathbf{j}$, $C$ = grafen til $y=x^2$, $x\in[-1,1]$, økende $x$** [26KontFebruar_IMAx3012_LF.pdf, s. 5]
1. **(try)** Parametriser $C$ med $x$ som parameter. *Svar: $\mathbf{r}(x)=x\,\mathbf{i}+x^2\,\mathbf{j}$, $-1\le x\le1$.*
2. **(try)** Finn $\mathbf{r}'(x)$ og $\mathbf{F}(\mathbf{r}(x))$. *Svar: $\mathbf{r}'=\mathbf{i}+2x\,\mathbf{j}$ og $\mathbf{F}=(2x,-1)$.*
3. **(try)** Skalarprodukt og integral. *Svar: $\int_{-1}^1(2x-2x)\,dx=0$, alternativ (a).*
4. **(try)** Kontroll: finnes et potensial? *Svar: ja, $f=x^2-y$, og $f(1,1)-f(-1,1)=0-0=0$.*

## Exam traps
- **Fortegn ved omvendt orientering**: «med klokka» gir motsatt fortegn av «mot klokka». F28 oppg. 23b gir $-12\pi$ med klokka. [Forelesning28.pdf, Løsning 23b]
- **Forveksle $\int f\,ds$ og $\int\mathbf{F}\cdot d\mathbf{r}$**: bare det siste skifter fortegn ved omvendt retning. [Forelesning28.pdf, Løsning 34c]
- **Regne i stedet for å se**: er $\mathbf{F}$ konservativt (f.eks. $y\,\mathbf{i}+x\,\mathbf{j}=\nabla(xy)$), er $\oint=0$ uten regning. Prøve 2025 9 viser tre veier: parametrisering, potensial og Green. [25Prove_IMAx3012_LF.pdf, s. 20]
- **Kraft vinkelrett på bevegelsen gjør ikke arbeid**: radiell gravitasjon langs en sirkel gir $W=0$. [IMAX3012.pdf, s. 86]
- **Fundamentalteoremet krever et gradientfelt**: sjekk først at $\mathbf{F}=\nabla f$ (side 20) før du bruker endepunktene. [IMAX3012.pdf, s. 87]
- **Flervalgsformat**: i Prøve 2025 9 skulle bokstaven skrives inn, ikke verdien. LF påpeker selv tvetydigheten. [25Prove_IMAx3012_LF.pdf, s. 20]

## Past exam tasks
- **H2025 task 8**: $\oint(y\,\mathbf{i}-x\,\mathbf{j})\cdot d\mathbf{r}$ rundt sirkelen med radius 2, svar $-8\pi$. [Høst2025_IMAA3012_LF.pdf, s. 4–5]
- **V2026-feb task 6**: langs $y=x^2$, svar $0$. [26KontFebruar_IMAx3012_LF.pdf, s. 5]
- **V2026-mai task 6**: arbeid rundt kvadrat via Green, svar $0$ (side 22). [26Kont_IMAx3012_LF.pdf, s. 4]
- **Prøve 2025 task 9**: $\oint(y\,\mathbf{i}+x\,\mathbf{j})\cdot d\mathbf{r}$ rundt enhetssirkelen, svar $0$ (konservativt). [25Prove_IMAx3012_LF.pdf, s. 20]

## Test yourself
**Q:** Regn ut $\int_C\nabla f\cdot d\mathbf{r}$ for $f=\cos(\pi x)+\sin(\pi y)-xyz$ fra $(1,\tfrac12,2)$ til $(2,1,-1)$.
**A:** $f(2,1,-1)-f(1,\tfrac12,2)=(1+0+2)-(-1+1-1)=2$. [IMAX3012.pdf, s. 87]

**Q:** $\mathbf{F}=y\,\mathbf{i}+x\,\mathbf{j}$, $C$: $y=x^3$ fra $(0,0)$ til $(1,1)$. Regn ut integralet på to måter.
**A:** Parametrisert: $\int_0^1(x^3+3x^3)\,dx=1$. Med potensial: $\varphi=xy$ gir $1-0=1$. [Forelesning27.pdf, Løsning 14]

**Q:** $\mathbf{F}=\mathbf{i}+\mathbf{j}$ og $C$ er linjestykket fra $(0,0)$ til $(3,4)$. Hva er $\int_C$ og $\int_{-C}$?
**A:** $7$ og $-7$. [Forelesning28.pdf, Løsning 34b]

**Q:** $\mathbf{F}=(2xy+z)\mathbf{i}+x^2\mathbf{j}+x\,\mathbf{k}$, $C$ vilkårlig fra $(0,0,0)$ til $(1,2,3)$?
**A:** Potensialet $\varphi=x^2y+xz$ gir $2+3=5$. [Forelesning28.pdf, Løsning 24c]

**Q:** Hva er arbeidet utført av $\mathbf{F}=-\mathbf{r}/\|\mathbf{r}\|^3$ langs en sirkel om origo?
**A:** $0$. Kraften peker radielt, mens bevegelsen er tangentiell. [IMAX3012.pdf, s. 86]

## Sources
- [IMAX3012.pdf, s. 84–89, 94, 98]
- [Forelesning13.pdf, lysbilde 3–23]
- [Forelesning27.pdf, Løsning 14]
- [Forelesning28.pdf, Løsning 23b, 24c, 34]
- [Høst2025_IMAA3012_LF.pdf, s. 4–5]
- [26KontFebruar_IMAx3012_LF.pdf, s. 5]
- [26Kont_IMAx3012_LF.pdf, s. 4]
- [25Prove_IMAx3012_LF.pdf, s. 20]
