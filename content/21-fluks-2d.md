---
slug: 21-fluks-2d
title: Fluks gjennom en kurve i planet – normalvektor, orientering og fluksintegral
topic: vektorfelt
exam_weight: low
exam_weight_note: "2D-fluks er ikke spurt direkte på noen av de 4 settene; begrepet brukes i Greens teorem på fluksform (side 22) og i endelig-volum-metoden (side 32)"
builds_on: [14-linjeintegral-skalarfelt, 19-linjeintegral-vektorfelt]
used_in: [22-greens-teorem, 23-fluksintegraler-3d, 32-evm-prinsipp]
sources: ["IMAX3012.pdf", "Forelesning 14.pdf"]
---

## Pretest
**Q:** Hva er forskjellen på $\int_C\mathbf{F}\cdot\hat{\mathbf{t}}\,ds$ og $\int_C\mathbf{F}\cdot\hat{\mathbf{n}}\,ds$?
**A:** Det første måler bidraget *langs* kurven (arbeid/sirkulasjon). Det andre måler bidraget *gjennom* kurven (fluks). [Forelesning 14.pdf, lysbilde 4]

**Q:** Gitt $\mathbf{r}(t)=x(t)\mathbf{i}+y(t)\mathbf{j}$, hvilken normalvektor bruker kurset?
**A:** $\mathbf{n}=y'(t)\,\mathbf{i}-x'(t)\,\mathbf{j}$, som peker til høyre sett i kurvens retning. [IMAX3012.pdf, s. 95, Def. 2.13]

**Q:** Hvilken vei peker $\hat{\mathbf{n}}$ for en positivt orientert randkurve?
**A:** Ut av området. [IMAX3012.pdf, s. 96]

## Mental model
Tenk på kurven som en port i en vannstrøm. Fluksen er hvor mye vann som passerer gjennom porten per tidsenhet, mens vann som renner *langs* gjerdet ikke teller. [Forelesning 14.pdf, lysbilde 3] Matematisk bytter du ut enhetstangenten $\hat{\mathbf{t}}$ i arbeidsintegralet med en enhetsnormal $\hat{\mathbf{n}}$. Normalen får du ved å bytte om komponentene i tangenten og sette minus på den ene. [Forelesning 14.pdf, lysbilde 5] Det finnes alltid to normaler, så du *må* velge en. Standardvalget er den som peker til høyre i gåretningen. For en randkurve som går mot klokka er det den som peker ut av området, og da betyr positiv fluks netto utstrømning. [IMAX3012.pdf, s. 95–96; Forelesning 14.pdf, lysbilde 6, 10] Normeringen $1/\|\mathbf{r}'\|$ i $\hat{\mathbf{n}}$ kansellerer mot $ds=\|\mathbf{r}'\|dt$, så du trenger aldri regne ut farten. [Forelesning 14.pdf, lysbilde 7]

## Concepts and definitions
- **Normalvektor til kurve**: $\mathbf{n}(t)=y'(t)\,\mathbf{i}-x'(t)\,\mathbf{j}$. Den står normalt fordi $\mathbf{n}\cdot\mathbf{r}'=y'x'-x'y'=0$. [IMAX3012.pdf, s. 95, Def. 2.13; Forelesning 14.pdf, lysbilde 5]
- **Enhetsnormal**: $\hat{\mathbf{n}}=\dfrac{y'\,\mathbf{i}-x'\,\mathbf{j}}{\sqrt{x'^2+y'^2}}$. [IMAX3012.pdf, s. 95, (2.4)]
- **Standardorientering i 2D**: $\hat{\mathbf{n}}$ peker til høyre sett i kurvens retning. Er $C$ randkurven til et enkelt lukket område $D$, parametriseres den slik at $D$ ligger til venstre (positiv orientering), og da peker $\hat{\mathbf{n}}$ ut av $D$. [IMAX3012.pdf, s. 96; Forelesning 14.pdf, lysbilde 6]
- **Fluksintegral**: $\int_C\mathbf{F}\cdot\hat{\mathbf{n}}\,ds=\int_a^b\big(P\,y'-Q\,x'\big)\,dt$. [IMAX3012.pdf, s. 95, Def. 2.14]
- **I differensialer**: arbeid er $P\,dx+Q\,dy$, fluks er $P\,dy-Q\,dx$. [Forelesning 14.pdf, lysbilde 8]
- **Kobling arbeid–fluks**: fluksen av $\mathbf{F}=P\mathbf{i}+Q\mathbf{j}$ er sirkulasjonen til det kvart-dreide feltet $\mathbf{G}=-Q\,\mathbf{i}+P\,\mathbf{j}$. Det gir to versjoner av Greens teorem. [Forelesning 14.pdf, lysbilde 8]
- **Orientering**: velger du $\hat{\mathbf{n}}_2=-\hat{\mathbf{n}}$, skifter fluksen fortegn. Valget er vilkårlig, men må være kjent. [IMAX3012.pdf, s. 96]
- **Fysisk tolkning**: for en strømtetthet $\mathbf{J}$ (tank med dybde 1) er $\int_C\mathbf{J}\cdot\hat{\mathbf{n}}\,ds$ total massestrøm per tidsenhet over $C$. For et konstant felt over et linjestykke med lengde $L$ er den $(\mathbf{J}\cdot\hat{\mathbf{n}})L$. $\mathbf{J}$ kalles flukstetthet. [IMAX3012.pdf, s. 96–97; Forelesning 14.pdf, lysbilde 10]

> Merk: eksempelnummereringen er forskjøvet. Notatenes Eks. 2.17 (linje) er forelesningens Eks. 2.16, og notatenes Eks. 2.18 (sirkel) er forelesningens Eks. 2.17. [IMAX3012.pdf, s. 96–97; Forelesning 14.pdf, lysbilde 9, 12]

## Visuals
- **Tangent vs. normal** · to paneler [Forelesning 14.pdf, lysbilde 4]
  - Samme kurve $C$ og samme felt $\mathbf{F}$. Venstre: $\hat{\mathbf{t}}$ og komponenten $\mathbf{F}\cdot\hat{\mathbf{t}}$, som gir arbeid. Høyre: $\hat{\mathbf{n}}$ og komponenten $\mathbf{F}\cdot\hat{\mathbf{n}}$, som gir fluks.
- **Hvilken normal?** · to paneler [IMAX3012.pdf, s. 95, Figur 2.7; Forelesning 14.pdf, lysbilde 6]
  - (a) En åpen kurve med to normaler, der «Normal 1» peker til høyre i gåretningen. (b) En lukket randkurve mot klokka rundt $D$, med $\hat{\mathbf{n}}$ som peker ut.
- **Kilde, sluk og konstant felt** · tre paneler [Forelesning 14.pdf, lysbilde 11]
  - En sirkel i tre felt: radielt ut (fluks $>0$), radielt inn (fluks $<0$) og konstant (like mye inn som ut, netto $0$).
- **Arbeid og fluks side om side** · tabell-som-bilde [Forelesning 14.pdf, lysbilde 8]
  - Rader: måler, integrand, i differensialer, med parameter. Kolonner: arbeid/sirkulasjon og fluks.
- **Interactive plot**: fluksen av $\mathbf{F}=\dfrac{x\,\mathbf{i}+y\,\mathbf{j}}{x^2+y^2}$ ut av sirkelen med radius $a$ om origo. Slider: $a\in[0.2,3]$. Vis feltet, sirkelen med utadrettede normaler, $\mathbf{F}\cdot\hat{\mathbf{n}}=1/a$, omkretsen $2\pi a$ og fluksen, som alltid er $2\pi$, uavhengig av $a$. [IMAX3012.pdf, s. 97, Eks. 2.18]

## Equations
> GAP: kursmaterialet oppgir ingen enheter for fluks i 2D. Den fysiske tolkningen er massestrøm per tidsenhet, men uten SI-enhet. [IMAX3012.pdf, s. 96–97]

### Normalvektor og enhetsnormal (2.4)
$$\mathbf{n}(t)=y'(t)\,\mathbf{i}-x'(t)\,\mathbf{j},\qquad\hat{\mathbf{n}}=\frac{\mathbf{n}}{\sqrt{x'(t)^2+y'(t)^2}}$$
| Symbol | Meaning | Unit |
|---|---|---|
| $x(t),y(t)$ | parametrisering av $C$ | — |
| $\hat{\mathbf{n}}$ | enhetsnormal, peker til høyre | — |
[IMAX3012.pdf, s. 95]

### Fluksintegral i 2D
$$\int_C\mathbf{F}\cdot\hat{\mathbf{n}}\,ds=\int_a^b\Big(P\big(\mathbf{r}(t)\big)\,y'(t)-Q\big(\mathbf{r}(t)\big)\,x'(t)\Big)\,dt$$
| Symbol | Meaning | Unit |
|---|---|---|
| $P,Q$ | komponentene til $\mathbf{F}$ | — |
| $ds=\|\mathbf{r}'\|dt$ | buelengde-element, kansellerer mot normeringen | — |
[IMAX3012.pdf, s. 95, Def. 2.14; Forelesning 14.pdf, lysbilde 7]

## Worked example
**Eks. 2.18: fluksen av $\mathbf{F}=\dfrac{x\,\mathbf{i}+y\,\mathbf{j}}{x^2+y^2}$ ut av sirkelen med radius $a$** [IMAX3012.pdf, s. 97; Forelesning 14.pdf, lysbilde 12]
1. **(a) Geometrisk**: feltet peker radielt utover, $\mathbf{F}=\tfrac1r\hat{\mathbf{r}}$, altså i samme retning som $\hat{\mathbf{n}}$. Dermed er $\mathbf{F}\cdot\hat{\mathbf{n}}=|\mathbf{F}|=1/a$ på sirkelen.
2. Fluks $=\int_C\tfrac1a\,ds=\tfrac1a\cdot2\pi a=2\pi$.
3. **(b) Parametrisering**: $x=a\cos t$, $y=a\sin t$, så $P\,y'-Q\,x'=\dfrac{a\cos t\cdot a\cos t+a\sin t\cdot a\sin t}{a^2}=1$.
4. Fluks $=\int_0^{2\pi}1\,dt=2\pi$.
5. **Tolkning**: en punktkilde i origo med styrke $2\pi$. Fluksen er den samme gjennom alle sirkler om origo.

## Faded example
**Eks. 2.17: fluksen av $\mathbf{F}=2\,\mathbf{i}$ gjennom linjestykket fra $3\mathbf{i}$ til $3\mathbf{j}$, standardorientering** [IMAX3012.pdf, s. 96; Forelesning 14.pdf, lysbilde 9]
1. **(try)** Parametriser. *Svar: $\mathbf{r}(t)=3(1-t)\,\mathbf{i}+3t\,\mathbf{j}$, $t\in[0,1]$.*
2. **(try)** Finn $\mathbf{r}'$ og $\mathbf{n}=y'\mathbf{i}-x'\mathbf{j}$. *Svar: $\mathbf{r}'=(-3,3)$, så $\mathbf{n}=(3,3)$.*
3. **(try)** Sett opp $\int(P\,y'-Q\,x')\,dt$. *Svar: $P=2$, $Q=0$, så $\int_0^12\cdot3\,dt=6$.*
4. **(try)** Hva blir svaret med motsatt normal? *Svar: $-6$.*

## Exam traps
- **Feil normal**: $\mathbf{n}=y'\mathbf{i}-x'\mathbf{j}$ peker til høyre. $-y'\mathbf{i}+x'\mathbf{j}$ peker til venstre og gir motsatt fortegn. [IMAX3012.pdf, s. 95–96]
- **Randkurve med feil orientering**: med klokka peker $\hat{\mathbf{n}}$ *inn*, og positiv fluks betyr da innstrømning. [IMAX3012.pdf, s. 96]
- **Regne ut $\|\mathbf{r}'\|$ unødvendig**: faktoren kansellerer. Bruk $P\,y'-Q\,x'$ direkte. [Forelesning 14.pdf, lysbilde 7]
- **Forveksle med sirkulasjon**: det roterende feltet gir stor sirkulasjon og null fluks, mens det radielle gir det motsatte. [Forelesning 14.pdf, lysbilde 11]

## Past exam tasks
- Fluks i 2D er ikke spurt direkte på H2025, V2026-feb, V2026-mai eller Prøve 2025.
- Begrepet går igjen i Greens teorem på fluksform (side 22) og i fluksbalansen i endelig-volum-metoden (side 32–33).

## Test yourself
**Q:** Hvorfor står $\mathbf{n}=y'\mathbf{i}-x'\mathbf{j}$ normalt på kurven?
**A:** Fordi $\mathbf{n}\cdot\mathbf{r}'=y'x'-x'y'=0$. [Forelesning 14.pdf, lysbilde 5]

**Q:** Skriv fluksen og arbeidet langs $C$ i differensialform.
**A:** Arbeid: $\int_CP\,dx+Q\,dy$. Fluks: $\int_CP\,dy-Q\,dx$. [Forelesning 14.pdf, lysbilde 8]

**Q:** Hvilket felt har sirkulasjon lik fluksen til $\mathbf{F}=P\mathbf{i}+Q\mathbf{j}$?
**A:** Det kvart-dreide feltet $\mathbf{G}=-Q\,\mathbf{i}+P\,\mathbf{j}$. [Forelesning 14.pdf, lysbilde 8]

**Q:** Hvorfor er fluksen av $(x\mathbf{i}+y\mathbf{j})/(x^2+y^2)$ gjennom alle sirkler om origo lik $2\pi$?
**A:** $|\mathbf{F}|=1/r$ avtar nøyaktig like raskt som omkretsen $2\pi r$ vokser, så produktet er konstant $2\pi$. Feltet er en punktkilde i origo med styrke $2\pi$. [IMAX3012.pdf, s. 97]

## Sources
- [IMAX3012.pdf, s. 94–97]
- [Forelesning 14.pdf, lysbilde 3–14]
