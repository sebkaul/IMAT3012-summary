---
slug: 25-stokes-teorem
title: Stokes' teorem – indusert orientering, bytte av flate og Faradays lov
topic: integralteoremer
exam_weight: high
exam_weight_note: "V2026-feb 7 (flervalg, kjegle, 8π), Prøve 2025 11 (curl-fluks 162π/11, tre løsningsveier), V2026-mai 10 (Faraday via Stokes, utfylling). H2025 har ingen direkte Stokes-oppgave, men H2025 8 (−8π) kan kontrolleres med curl."
builds_on: [14-linjeintegral-skalarfelt, 15-parametriske-flater, 18-divergens-curl-laplace, 19-linjeintegral-vektorfelt, 20-konservative-felt-potensial, 22-greens-teorem, 23-fluksintegraler-3d, 24-divergenssetningen]
used_in: [35-formelark]
sources: ["IMAX3012.pdf", "Forelesning17.pdf", "26KontFebruar_IMAx3012_LF.pdf", "25Prove_IMAx3012_LF.pdf", "26Kont_IMAx3012_LF.pdf", "Høst2025_IMAA3012_LF.pdf"]
---

## Pretest
**Q:** Hva sier Stokes' teorem?
**A:** $\oint_C\mathbf{F}\cdot d\mathbf{r}=\iint_S(\nabla\times\mathbf{F})\cdot\hat{\mathbf{n}}\,dS$, der $C$ er randkurven til $S$ med positiv orientering. [IMAX3012.pdf, s. 115; Forelesning17.pdf, lysbilde 5]

**Q:** Hvordan finner du den positive retningen på $C$ når $\hat{\mathbf{n}}$ er gitt?
**A:** Gå langs $C$ med hodet i retning $\hat{\mathbf{n}}$. Har du flaten på venstre side, går du riktig vei. Alternativt: høyre tommel langs $\hat{\mathbf{n}}$, og fingrene krøller seg i positiv retning. [IMAX3012.pdf, s. 114; Forelesning17.pdf, lysbilde 4]

**Q:** Hva er $\iint_S\operatorname{curl}\mathbf{F}\cdot d\mathbf{S}$ over en lukket flate?
**A:** $0$. Det følger av Stokes ved å dele flaten i to, eller av Gauss fordi $\operatorname{div}\operatorname{curl}=0$. [Forelesning17.pdf, lysbilde 13]

## Mental model
Stokes er Greens teorem der området får lov til å bøye seg ut i rommet. Sirkulasjonen rundt kanten er lik summen av rotasjonen ($\operatorname{curl}$) over flaten. [Forelesning17.pdf, lysbilde 3, 5] Mønsteret er det samme som i fundamentalteoremet, Green og Gauss: randen bestemmer integralet av den «deriverte» inni. [Forelesning17.pdf, lysbilde 3] Det praktiske poenget er at flaten ikke spiller noen rolle. To flater med samme randkurve og samme orientering gir samme curl-fluks, så du bytter en stygg flate med et flatt lokk. [Forelesning17.pdf, lysbilde 7; IMAX3012.pdf, s. 115] Fortegnet styres av koblingen mellom $\hat{\mathbf{n}}$ og retningen på $C$. Snur du den ene, må du snu den andre. [Forelesning17.pdf, lysbilde 4] På eksamen brukes Stokes oftest begge veier. Enten blir en curl-fluks et lett linjeintegral rundt en sirkel, eller en curl-fluks over en buet flate blir fluksen gjennom en disk med samme rand. [26KontFebruar_IMAx3012_LF.pdf, s. 6; 25Prove_IMAx3012_LF.pdf, s. 23–24]

## Concepts and definitions
- **Randkurve**: den lukkede kurven $C$ rundt kanten av en åpen flate $S$. [IMAX3012.pdf, s. 114]
- **Indusert (positiv) orientering**: valget av $\hat{\mathbf{n}}$ på $S$ bestemmer retningen på $C$, enten med gå-regelen eller høyrehåndsregelen. Hele kurset bruker denne koblingen. [IMAX3012.pdf, s. 114–115; Forelesning17.pdf, lysbilde 4]
- **Forutsetninger**: $S$ er orientert og glatt. $C$ er enkel, lukket og glatt. $\mathbf{F}$ har kontinuerlige førsteordens partiellderiverte. [Forelesning17.pdf, lysbilde 5]
- **Green som spesialtilfelle**: med $S=D$ i $xy$-planet og $\hat{\mathbf{n}}=\mathbf{k}$ er $\operatorname{curl}\mathbf{F}\cdot\mathbf{k}=Q_x-P_y$. Da blir Stokes til Green på sirkulasjonsform. [Forelesning17.pdf, lysbilde 6]
- **Flateuavhengighet**: $\iint_{S_1}\operatorname{curl}\mathbf{F}\cdot d\mathbf{S}=\oint_C\mathbf{F}\cdot d\mathbf{r}=\iint_{S_2}\operatorname{curl}\mathbf{F}\cdot d\mathbf{S}$ når orienteringene passer. Et flatt lokk i et koordinatplan er nesten alltid det enkleste valget. [Forelesning17.pdf, lysbilde 7]
- **Lukkede flater**: $\iint_S\operatorname{curl}\mathbf{F}\cdot d\mathbf{S}=0$. [Forelesning17.pdf, lysbilde 13]
- **Når Stokes ikke redder deg**: $\mathbf{F}=(-y\,\mathbf{i}+x\,\mathbf{j})/(x^2+y^2)$ har curl $\mathbf{0}$, men sirkulasjonen rundt enhetssirkelen er $2\pi$. Enhver flate som spenner over $C$ krysser $z$-aksen, der feltet ikke er definert. [Forelesning17.pdf, lysbilde 14]
- **Curl som sirkulasjon per areal**: $\operatorname{curl}\mathbf{F}(P)\cdot\hat{\mathbf{n}}=\lim_{\varepsilon\to0}\frac{1}{\pi\varepsilon^2}\oint_{C_\varepsilon}\mathbf{F}\cdot d\mathbf{r}$. [Forelesning17.pdf, lysbilde 17]

## Visuals
- **Indusert orientering** · 3D-skisse [IMAX3012.pdf, s. 114; Forelesning17.pdf, lysbilde 4]
  - En flate $S$ med $\hat{\mathbf{n}}$, randkurven $C$ med pil, en «gående person» med hodet langs $\hat{\mathbf{n}}$ og flaten til venstre, og en høyrehånd med tommel langs $\hat{\mathbf{n}}$.
- **Samme rand, to flater** · 3D-skisse [Forelesning17.pdf, lysbilde 7]
  - En kuppel $S_1$ og en disk $S_2$ med felles rand $C$. Begge normalene peker «samme vei» gjennom $C$.
- **Kjegle med lokk** · 3D-skisse [26KontFebruar_IMAx3012_LF.pdf, s. 6, 14]
  - Kjegla $z=\sqrt{x^2+y^2}$ for $0\le z\le2$, normal med positiv $z$-komponent, og randsirkelen ved $z=2$ gjennomløpt mot klokka sett ovenfra.
- **Feltet rundt $z$-aksen** · 2D/3D [Forelesning17.pdf, lysbilde 14]
  - Virvelfeltet $(-y,x)/(x^2+y^2)$ og en flate som må punkteres av $z$-aksen.
- **Interactive plot**: $\mathbf{F}=-y\,\mathbf{i}+x\,\mathbf{j}+z^2\mathbf{k}$ med randsirkel med radius $R$ i høyde $z=R$. Bryter for flate: lokk (disk), kjegle eller halvkule med samme rand. Vis at curl-fluksen er $2\cdot\pi R^2$ uansett flate, siden $\nabla\times\mathbf{F}=2\mathbf{k}$, og at den er lik linjeintegralet. Slider $R\in[0.5,3]$. Ved $R=2$ er svaret $8\pi$. [26KontFebruar_IMAx3012_LF.pdf, s. 6, 15; Forelesning17.pdf, lysbilde 7]

## Equations
> GAP: kursmaterialet oppgir ingen generelle enheter for Stokes' teorem. Enhetskolonnen står derfor som «—».

### Stokes' teorem (Teorem 2.9.1)
$$\oint_C\mathbf{F}\cdot d\mathbf{r}=\iint_S\operatorname{curl}\mathbf{F}\cdot d\mathbf{S}=\iint_S(\nabla\times\mathbf{F})\cdot\hat{\mathbf{n}}\,dS$$
| Symbol | Meaning | Unit |
|---|---|---|
| $C=\partial S$ | randkurven, positivt orientert | — |
| $\hat{\mathbf{n}}$ | valgt normal på $S$ | — |
| $\nabla\times\mathbf{F}$ | curl (rotasjon) | — |
Gyldighet: $\mathbf{F}$ må være $C^1$ på hele $S$. [IMAX3012.pdf, s. 115; Forelesning17.pdf, lysbilde 5]

### Bytte av flate
$$\iint_{S_1}\operatorname{curl}\mathbf{F}\cdot d\mathbf{S}=\iint_{S_2}\operatorname{curl}\mathbf{F}\cdot d\mathbf{S}\quad(\partial S_1=\partial S_2=C,\ \text{samme orientering})$$
[Forelesning17.pdf, lysbilde 7]

### Lukket flate
$$\iint_S\operatorname{curl}\mathbf{F}\cdot d\mathbf{S}=\iiint_V\operatorname{div}(\operatorname{curl}\mathbf{F})\,dV=0$$
[Forelesning17.pdf, lysbilde 13; 25Prove_IMAx3012_LF.pdf, s. 24]

### Faradays lov
$$\oint_C\mathbf{E}\cdot d\mathbf{r}=-\frac{\partial}{\partial t}\iint_S\mathbf{B}\cdot d\mathbf{S}$$
| Symbol | Meaning | Unit |
|---|---|---|
| $\oint_C\mathbf{E}\cdot d\mathbf{r}$ | spenningen rundt $C$ | — |
| $\iint_S\mathbf{B}\cdot d\mathbf{S}$ | magnetisk fluks gjennom $S$ | — |
Faradays lov følger av $\nabla\times\mathbf{E}=-\partial\mathbf{B}/\partial t$ og Stokes, forutsatt at $\partial/\partial t$ kan flyttes ut av integralet. Notatene bruker $\mathbf{H}$ der forelesning og eksamen bruker $\mathbf{B}$. [IMAX3012.pdf, s. 116; Forelesning17.pdf, lysbilde 15; 26Kont_IMAx3012_LF.pdf, s. 7]

## Worked example
**V2026-feb oppgave 7: $\mathbf{F}=[-y,\ x,\ z^2]$, $S$ er kjegla $z=\sqrt{x^2+y^2}$ for $0\le z\le2$, normal med positiv $z$-komponent. Finn $\iint_S(\nabla\times\mathbf{F})\cdot d\mathbf{S}$.** [26KontFebruar_IMAx3012_LF.pdf, s. 6–7]
1. Randen er sirkelen $x^2+y^2=4$ i planet $z=2$. Normalen peker oppover, så $C$ går mot klokka sett ovenfra: $\mathbf{r}(t)=2\cos t\,\mathbf{i}+2\sin t\,\mathbf{j}+2\mathbf{k}$.
2. Da er $\mathbf{r}'(t)=-2\sin t\,\mathbf{i}+2\cos t\,\mathbf{j}$ og $\mathbf{F}(\mathbf{r}(t))=-2\sin t\,\mathbf{i}+2\cos t\,\mathbf{j}+4\mathbf{k}$.
3. Prikkproduktet er $4\sin^2t+4\cos^2t=4$.
4. Stokes gir $\oint_C\mathbf{F}\cdot d\mathbf{r}=\int_0^{2\pi}4\,dt=8\pi$, alternativ (a).
5. **Alternativ**: parametriser $\mathbf{r}(u,v)=(u\cos v,u\sin v,u)$. Det gir $\mathbf{r}_u\times\mathbf{r}_v=(-u\cos v,-u\sin v,u)$, som har positiv $z$-komponent ✓. Med $\nabla\times\mathbf{F}=2\mathbf{k}$ blir integralet $\int_0^{2\pi}\int_0^2 2u\,du\,dv=8\pi$.

> SOURCE ERROR: LF kaller randen «en sirkel i $xy$-planet». Den ligger i planet $z=2$, slik parametriseringen deres selv viser. [26KontFebruar_IMAx3012_LF.pdf, s. 6]

## Faded example
**Prøve 2025 oppgave 11: fluksen $\iint_S(\nabla\times\mathbf{H})\cdot\hat{\mathbf{N}}\,dS$, der $S$ har randsirkelen $x^2+y^2=81$ i $xy$-planet** [25Prove_IMAx3012_LF.pdf, s. 23–24]
1. **(try)** Hvilken kurve skal du regne linjeintegralet over, og hvordan parametriserer du den? *Svar: $\mathbf{r}(t)=(9\cos t,9\sin t,0)$ med $\mathbf{r}'=(-9\sin t,9\cos t,0)$.*
2. **(try)** Hva blir $\mathbf{H}(\mathbf{r}(t))\cdot\mathbf{r}'(t)$, når $\mathbf{H}(\mathbf{r}(t))=(-\tfrac{9}{11}\sin t,\ 1+\tfrac{9}{11}\cos t,\ e^{9(\cos t+\sin t)})$? *Svar: $\tfrac{81}{11}+9\cos t$. $z$-komponenten bidrar ikke, fordi $z'=0$.*
3. **(try)** Integrer. *Svar: $\tfrac{81}{11}\cdot2\pi=\tfrac{162\pi}{11}$.*
4. **(try)** Kontroller via disken $D$: hva er $(\nabla\times\mathbf{H})_z$ på $z=0$, og hvilket fortegn får du? *Svar: $\tfrac{2}{11}$. Med Gauss og $\operatorname{div}\operatorname{curl}=0$ er $\iint_S=-\iint_D$ med $\hat{\mathbf{N}}=-\mathbf{k}$, og $-\big(-\tfrac{2}{11}\cdot81\pi\big)=\tfrac{162\pi}{11}$ ✓.*

## Exam traps
- **Feil retning på $C$**: gjennomløper du kurven motsatt vei, får du motsatt fortegn. LF minner om dette: «pass på at orienteringen av ∂S er korrekt!» [26KontFebruar_IMAx3012_LF.pdf, s. 6; Forelesning17.pdf, lysbilde 4, 11]
- **Lokket må ha den orienteringen som passer med $C$**: når du bruker en lukket flate og Gauss, peker disknormalen motsatt. Derfor står det $-\iint_D$. [25Prove_IMAx3012_LF.pdf, s. 23–24]
- **Felt som ikke er definert på flaten**: $(-y,x)/(x^2+y^2)$ har curl $\mathbf{0}$ men sirkulasjon $2\pi$. [Forelesning17.pdf, lysbilde 14]
- **Unødvendig parametrisering av flaten**: når randen er en sirkel og $\mathbf{F}$ er enkel der, er linjeintegralet raskest. Er curl konstant, blir svaret curl ganger areal av lokket. [26KontFebruar_IMAx3012_LF.pdf, s. 6–7; Forelesning17.pdf, lysbilde 10]
- **Feil teorem**: Faraday i integralform kommer fra **Stokes**, ikke Gauss eller Green. Det ble testet som utfylling i V2026-mai 10. [26Kont_IMAx3012_LF.pdf, s. 7]

> SOURCE ERROR: notatenes Eks. 2.32 skriver integranden som $(2z-1)\mathbf{j}\cdot\frac{\nabla f}{\|\nabla f\|}\,dA$. Med $dA$ skal det stå $\nabla f$ uten normering. Selve regningen bruker riktig $\nabla f$, og svaret $-\tfrac16$ stemmer. [IMAX3012.pdf, s. 115]

## Past exam tasks
- **V2026-feb task 7**: curl-fluks over kjegla, $8\pi$, via randsirkelen eller $\mathbf{r}_u\times\mathbf{r}_v$. [26KontFebruar_IMAx3012_LF.pdf, s. 6–7]
- **Prøve 2025 task 11**: $\tfrac{162\pi}{11}$, løst på tre måter: linjeintegral, Stokes to ganger via disk, og Gauss med $\operatorname{div}\operatorname{curl}=0$. [25Prove_IMAx3012_LF.pdf, s. 23–24]
- **V2026-mai task 10**: Maxwell. Stokes på $\nabla\times\mathbf{E}=-\partial\mathbf{B}/\partial t$ gir Faradays lov på integralform (utfylling). [26Kont_IMAx3012_LF.pdf, s. 7]
- **V2026-feb task 12b**: $\nabla\times\mathbf{F}=2\mathbf{k}$ for $\mathbf{F}=-y\,\mathbf{i}+x\,\mathbf{j}+z^2\mathbf{k}$, med $\operatorname{div}\operatorname{curl}=0$ som alternativ begrunnelse. [26KontFebruar_IMAx3012_LF.pdf, s. 15]

## Test yourself
**Q:** $\mathbf{F}=z^2\,\mathbf{i}+42y\,\mathbf{j}+x\,\mathbf{k}$, og $C$ er trekanten $(1,0,0)\to(0,1,0)\to(0,0,1)$, mot klokka sett fra førsteoktanten. Hva er $\oint_C\mathbf{F}\cdot d\mathbf{r}$?
**A:** $\nabla\times\mathbf{F}=(2z-1)\mathbf{j}$. Bruk planet $z=1-x-y$ oppover: $\int_0^1\int_0^{1-x}(1-2x-2y)\,dy\,dx=-\tfrac16$. [IMAX3012.pdf, s. 115; Forelesning17.pdf, lysbilde 8]

**Q:** Hva er $\iint_S\operatorname{curl}\mathbf{F}\cdot d\mathbf{S}$ over overflaten til terningen $[0,1]^3$? Begrunn på to måter.
**A:** $0$. Del flaten i to halvdeler med felles rand og motsatt indusert orientering, eller bruk Gauss med $\operatorname{div}\operatorname{curl}=0$. [Forelesning17.pdf, lysbilde 13, 16]

**Q:** H2025 8: $\oint_C\mathbf{F}\cdot d\mathbf{r}$ rundt sirkelen med radius 2 mot klokka, der $\mathbf{F}(\mathbf{r}(t))=2\sin t\,\mathbf{i}-2\cos t\,\mathbf{j}$, altså $\mathbf{F}=y\,\mathbf{i}-x\,\mathbf{j}$. Hva er svaret, og hvordan kontrollerer du det med curl?
**A:** LF regner direkte og får $-8\pi$. Kontroll: $\operatorname{curl}\mathbf{F}\cdot\mathbf{k}=-1-1=-2$, ganger arealet $4\pi$, gir $-8\pi$ ✓. [Høst2025_IMAA3012_LF.pdf, s. 5]

**Q:** Hvorfor kan ikke Stokes brukes på $(-y\,\mathbf{i}+x\,\mathbf{j})/(x^2+y^2)$ rundt enhetssirkelen?
**A:** Enhver flate med denne randen krysser $z$-aksen, der feltet ikke er definert. Svaret er $2\pi$, ikke $0$. [Forelesning17.pdf, lysbilde 14]

## Sources
- [IMAX3012.pdf, s. 114–117]
- [Forelesning17.pdf, lysbilde 3–17]
- [26KontFebruar_IMAx3012_LF.pdf, s. 6–7, 14–15]
- [25Prove_IMAx3012_LF.pdf, s. 23–24]
- [26Kont_IMAx3012_LF.pdf, s. 7]
- [Høst2025_IMAA3012_LF.pdf, s. 5]
