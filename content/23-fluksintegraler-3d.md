---
slug: 23-fluksintegraler-3d
title: Fluksintegraler i 3D – orientering, grafer og parametriserte flater
topic: integralteoremer
exam_weight: high
exam_weight_note: "Langsvar på alle 3 ordinære/kont-sett: V2026-mai 12b–c (fluks gjennom topp, bunn og vegg), H2025 13c (fluks gjennom bunndisk), V2026-feb 12c (fluks gjennom lokk) + 7 (alternativ med r_u × r_v); Prøve 2025 11 (alternativ via disk)"
builds_on: [01-vektorer-og-plan, 11-kulekoordinater, 15-parametriske-flater, 16-flateintegraler, 21-fluks-2d]
used_in: [24-divergenssetningen, 25-stokes-teorem]
sources: ["IMAX3012.pdf", "Forelesning 14.pdf", "26Kont_IMAx3012_LF.pdf", "Høst2025_IMAA3012_LF.pdf", "26KontFebruar_IMAx3012_LF.pdf", "25Prove_IMAx3012_LF.pdf"]
---

## Pretest
**Q:** Hva er standardorienteringen for en lukket flate?
**A:** Enhetsnormalene peker ut fra volumet (positiv orientering). [IMAX3012.pdf, s. 104; Forelesning 14.pdf, lysbilde 18]

**Q:** Hvordan regner du $\iint_S\mathbf{F}\cdot d\mathbf{S}$ for en parametrisert flate?
**A:** $\iint_D\mathbf{F}(\mathbf{r}(u,v))\cdot(\mathbf{r}_u\times\mathbf{r}_v)\,du\,dv$. Du trenger kryssproduktet, men aldri lengden av det. [IMAX3012.pdf, s. 106; Forelesning 14.pdf, lysbilde 23]

**Q:** Hva er enhetsnormalen ut av bunnen av en sylinder som står på $xy$-planet?
**A:** $-\mathbf{k}$. [26Kont_IMAx3012_LF.pdf, s. 10]

## Mental model
Fluks i 3D er 2D-fluks ett hakk opp: kurven blir en flate, $ds$ blir $dS$, og normalen til kurven blir normalen til flaten. [Forelesning 14.pdf, lysbilde 16] Integralet summerer $\mathbf{F}\cdot\hat{\mathbf{n}}$. Det er positivt der feltet krysser flaten i normalens retning, negativt der det krysser motsatt vei, og null der feltet bare renner langs flaten. [IMAX3012.pdf, s. 105; Forelesning 14.pdf, lysbilde 20] Alt avhenger derfor av at du har valgt orientering. Lukkede flater har normalen ut som standard, mens flater med rand må få oppgitt orienteringen, for eksempel «oppoverrettet». [Forelesning 14.pdf, lysbilde 18] Regneteknisk kansellerer normeringen $\|\mathbf{r}_u\times\mathbf{r}_v\|$ i $\hat{\mathbf{n}}$ mot den i $dS$. Det samme skjedde i 2D. [Forelesning 14.pdf, lysbilde 23] Ofte er den raskeste veien ikke å parametrisere i det hele tatt. Topp og bunn av en sylinder har normal $\pm\mathbf{k}$, og er $\mathbf{F}\cdot\hat{\mathbf{n}}$ konstant der, blir fluksen bare konstant ganger areal. [26Kont_IMAx3012_LF.pdf, s. 10]

## Concepts and definitions
- **Orienterbar flate**: har to sider, og dermed to normalfelt $\mathbf{n}_1$ og $\mathbf{n}_2=-\mathbf{n}_1$. Valget av ett av dem gir orienteringen. Möbiusbåndet har bare én side og er ikke orienterbart. [IMAX3012.pdf, s. 104; Forelesning 14.pdf, lysbilde 17]
- **Lukket flate**: randen til et volum $E$, for eksempel en kule eller boks. En halvkule uten bunn er ikke lukket. [IMAX3012.pdf, s. 104, Def. 2.15]
- **Positiv orientering**: for lukkede flater peker $\hat{\mathbf{n}}$ ut av $E$. Konvensjonen gjelder bare lukkede flater. [IMAX3012.pdf, s. 104]
- **Fluksintegral**: $\iint_S\mathbf{F}\cdot d\mathbf{S}:=\iint_S\mathbf{F}\cdot\hat{\mathbf{n}}\,dS$, et vanlig flateintegral av skalaren $\mathbf{F}\cdot\hat{\mathbf{n}}$. [IMAX3012.pdf, s. 105, Def. 2.16]
- **Orientering bytter bare fortegn**: $\iint\mathbf{F}\cdot\hat{\mathbf{n}}_2\,dS=-\iint\mathbf{F}\cdot\hat{\mathbf{n}}_1\,dS$. [IMAX3012.pdf, s. 105]
- **Case 1, graf $z=g(x,y)$**: med $f=z-g$ er $\hat{\mathbf{n}}=\nabla f/\|\nabla f\|=(-g_x,-g_y,1)/\sqrt{g_x^2+g_y^2+1}$ (oppover). Det gir $\iint_S\mathbf{F}\cdot d\mathbf{S}=\iint_D(-Pg_x-Qg_y+R)\,dA$. Nedoverrettet gir motsatt fortegn. [Forelesning 14.pdf, lysbilde 21; IMAX3012.pdf, s. 106]
- **Case 2, parametrisert flate**: $\iint_S\mathbf{F}\cdot d\mathbf{S}=\iint_D\mathbf{F}(\mathbf{r})\cdot(\mathbf{r}_u\times\mathbf{r}_v)\,du\,dv$. Retningen til kryssproduktet bestemmer orienteringen. [IMAX3012.pdf, s. 106]
- **Sjekk retningen i ett punkt**: kryssproduktet kan ikke snu seg på en regulær flate, så ett testpunkt holder. Unngå singulære punkter som polen ($u=0$ på kula), der $\mathbf{r}_u\times\mathbf{r}_v=\mathbf{0}$. [IMAX3012.pdf, s. 107; Forelesning 14.pdf, lysbilde 24]
- **Sammensatte flater**: fluksen over en lukket flate er summen over delflatene, hver med utadrettet normal. [IMAX3012.pdf, s. 108]

## Visuals
- **To normaler, valgt orientering** · 3D-skisse [IMAX3012.pdf, s. 104; Forelesning 14.pdf, lysbilde 17]
  - En buet flate med $\mathbf{n}_1$ opp og $\mathbf{n}_2=-\mathbf{n}_1$ ned, og et innfelt Möbiusbånd merket «ikke orienterbar».
- **Positiv orientering for lukket flate** · 3D-skisse [Forelesning 14.pdf, lysbilde 18]
  - Et legeme $E$ med normalpiler ut på alle sider.
- **Hva fluksen måler** · to paneler [Forelesning 14.pdf, lysbilde 20]
  - Feltet krysser flaten langs $\hat{\mathbf{n}}$ (positivt bidrag), og feltet renner langs flaten (null bidrag).
- **Sylinder med tre delflater** · 3D-skisse [26Kont_IMAx3012_LF.pdf, s. 9–10]
  - Sylinder med radius 3 og høyde 5. $\hat{\mathbf{N}}_{\text{topp}}=\mathbf{k}$, $\hat{\mathbf{N}}_{\text{bunn}}=-\mathbf{k}$ og $\hat{\mathbf{N}}_{\text{vegg}}=\cos\varphi\,\mathbf{i}+\sin\varphi\,\mathbf{j}$ (radielt ut).
- **Paraboloide med bunndisk** · 3D-skisse [Høst2025_IMAA3012_LF.pdf, s. 12, Figur 1]
  - Legemet $T$ under $z=3-r^2$ med $S_1$ (disken i $xy$-planet, normal $-\mathbf{k}$) og $S_2$ (paraboloiden, normal utover og oppover).
- **Interactive plot**: fluksen av $\mathbf{F}=x\,\mathbf{i}+y\,\mathbf{j}+z\,\mathbf{k}$ gjennom øvre halvkule med radius $a$. Slider: $a\in[0.5,2]$. Bryter: normal ut eller inn. Vis normalpiler, $\mathbf{F}\cdot\hat{\mathbf{n}}=\pm a$ og fluksen $\pm a\cdot2\pi a^2=\pm2\pi a^3$. Ved $a=1$ og utadrettet normal er fluksen $2\pi$. [IMAX3012.pdf, s. 107 (Eks. 2.26, korrigert); Forelesning 14.pdf, lysbilde 24]

## Equations
> GAP: kursmaterialet oppgir ingen enheter for fluksintegraler i 3D generelt. Enhetskolonnen står derfor som «—».

### Fluksintegral
$$\iint_S\mathbf{F}\cdot d\mathbf{S}=\iint_S\mathbf{F}\cdot\hat{\mathbf{n}}\,dS$$
| Symbol | Meaning | Unit |
|---|---|---|
| $\hat{\mathbf{n}}$ | valgt enhetsnormal | — |
| $dS$ | flateelement | — |
[IMAX3012.pdf, s. 105]

### Graf $z=g(x,y)$, oppoverrettet
$$\iint_S\mathbf{F}\cdot d\mathbf{S}=\iint_D\Big(-P\,g_x-Q\,g_y+R\Big)\,dA$$
| Symbol | Meaning | Unit |
|---|---|---|
| $D$ | projeksjonen i $xy$-planet | — |
| $P,Q,R$ | evaluert i $(x,y,g(x,y))$ | — |
Kvadratrøttene i $\hat{\mathbf{n}}$ og $dS$ kansellerer. [Forelesning 14.pdf, lysbilde 21]
> SOURCE ERROR: notatene ganger i tillegg med $\sqrt{g_x^2+g_y^2+1}$ i denne formelen. Det er feil, fordi faktoren allerede er kansellert. Forelesningens versjon (lysbilde 21) er riktig. [IMAX3012.pdf, s. 106]

### Parametrisert flate
$$\iint_S\mathbf{F}\cdot d\mathbf{S}=\iint_D\mathbf{F}\big(\mathbf{r}(u,v)\big)\cdot\big(\mathbf{r}_u\times\mathbf{r}_v\big)\,du\,dv$$
| Symbol | Meaning | Unit |
|---|---|---|
| $\mathbf{r}_u\times\mathbf{r}_v$ | normal, bestemmer orienteringen | — |
[IMAX3012.pdf, s. 106]

## Worked example
**V2026-mai oppgave 12c: fluksen av $\mathbf{F}=(x+6)\,\mathbf{i}+(y+6)\,\mathbf{j}+z\,\mathbf{k}$ ut av sylinderen med radius 3 og høyde 5, gjennom hver delflate** [26Kont_IMAx3012_LF.pdf, s. 9–10]
1. **Topp** ($z=5$, $\hat{\mathbf{N}}=\mathbf{k}$): $\mathbf{F}\cdot\mathbf{k}=z=5$, så fluksen er $5\cdot\pi3^2=45\pi$.
2. **Bunn** ($z=0$, $\hat{\mathbf{N}}=-\mathbf{k}$): $\mathbf{F}\cdot(-\mathbf{k})=-z=0$, så fluksen er $0$.
3. **Vegg**, med $\hat{\mathbf{N}}=\cos\varphi\,\mathbf{i}+\sin\varphi\,\mathbf{j}$ og $x=3\cos\varphi$, $y=3\sin\varphi$: $\mathbf{F}\cdot\hat{\mathbf{N}}=(3\cos\varphi+6)\cos\varphi+(3\sin\varphi+6)\sin\varphi=3+6(\cos\varphi+\sin\varphi)$.
4. Med $dS=3\,d\varphi\,dh$: $\int_0^5\int_0^{2\pi}\big(3+6(\cos\varphi+\sin\varphi)\big)\,3\,d\varphi\,dh=5\cdot2\pi\cdot9=90\pi$.
5. **Kontroll med Gauss**: $\nabla\cdot\mathbf{F}=3$ gir totalt $3\cdot\pi\cdot9\cdot5=135\pi=45\pi+0+90\pi$ ✓.

## Faded example
**H2025 oppgave 13c: fluksen av $\mathbf{F}=(2x,\ 3xz+2y,\ 4+2z+e^{(x^2+y^2)/3})$ gjennom bunndisken $S_1$: $z=0$, $x^2+y^2\le3$, normal bort fra legemet** [Høst2025_IMAA3012_LF.pdf, s. 12–13]
1. **(try)** Hva er $\hat{\mathbf{N}}_1$? *Svar: $-\mathbf{k}$, nedover og bort fra legemet.*
2. **(try)** Hva er $\mathbf{F}\cdot\hat{\mathbf{N}}_1$ på $S_1$? *Svar: $-(4+2\cdot0+e^{(x^2+y^2)/3})=-(4+e^{r^2/3})$.*
3. **(try)** Sett opp i polarkoordinater. *Svar: $\Phi_1=-\int_0^{2\pi}\int_0^{\sqrt3}(4+e^{r^2/3})\,r\,dr\,d\theta$.*
4. **(try)** Regn ut, med $u=r^2$. *Svar: $-2\pi\big(6+\tfrac32(e-1)\big)=-\pi(9+3e)\approx-53.89$.*

## Exam traps
- **Normalen peker inn**: $(\mathbf{r}_{\text{vegg}})_h\times(\mathbf{r}_{\text{vegg}})_\varphi$ pekte inn i sylinderen i V2026-mai, så fortegnet måtte snus. Sjekk alltid i ett punkt. [26Kont_IMAx3012_LF.pdf, s. 10]
- **Bunnen har normal $-\mathbf{k}$, ikke $\mathbf{k}$**, for en lukket flate med utadrettet orientering. [Høst2025_IMAA3012_LF.pdf, s. 13; 26Kont_IMAx3012_LF.pdf, s. 10]
- **Unødvendig parametrisering**: LF påpeker at «enklest regning får du uten å bruke parametriseringen». Bruk $\hat{\mathbf{n}}=\pm\mathbf{k}$ og areal. [26Kont_IMAx3012_LF.pdf, s. 9–10]
- **Regne ut $\|\mathbf{r}_u\times\mathbf{r}_v\|$ i fluks**: unødvendig, fordi normen kansellerer. [Forelesning 14.pdf, lysbilde 23]
- **Singulært testpunkt**: $u=0$ på kula gir $\mathbf{r}_u\times\mathbf{r}_v=\mathbf{0}$. Velg for eksempel $(u,v)=(\pi/4,0)$. [IMAX3012.pdf, s. 107; Forelesning 14.pdf, lysbilde 24]

> SOURCE ERROR: notatenes Eks. 2.26 (fluksen av $x\,\mathbf{i}+y\,\mathbf{j}+z\,\mathbf{k}$ ut av øvre halvkule) har svaret $\tfrac73\pi$. Riktig integrand er $\mathbf{F}\cdot(\mathbf{r}_u\times\mathbf{r}_v)=\sin^3u+\sin u\cos^2u=\sin u$, ikke $\dots+\sin u\cos^2v$. Det gir fluks $\int_0^{2\pi}\int_0^{\pi/2}\sin u\,du\,dv=2\pi$, som stemmer med at $\mathbf{F}\cdot\hat{\mathbf{n}}=1$ på enhetskula og at arealet av halvkula er $2\pi$. Eks. 2.27 (lukket halvkule med bunn) blir dermed $2\pi$, ikke $\tfrac73\pi$. Det bekreftes av Gauss: $\nabla\cdot\mathbf{F}=3$ ganger volumet $\tfrac23\pi$ gir $2\pi$. [IMAX3012.pdf, s. 107–108]

## Past exam tasks
- **V2026-mai task 12b–c**: enhetsnormaler og fluks gjennom topp, bunn og vegg: $45\pi$, $0$, $90\pi$. [26Kont_IMAx3012_LF.pdf, s. 9–10]
- **H2025 task 13a, c**: figur med normaler, og fluks gjennom bunndisken $-\pi(9+3e)$. [Høst2025_IMAA3012_LF.pdf, s. 12–13]
- **V2026-feb task 12c**: fluksen av $\mathbf{G}=x\,\mathbf{i}+y\,\mathbf{j}+(2+z)\mathbf{k}$ gjennom lokket $z=2$ med normal $\mathbf{k}$: $4\cdot4\pi=16\pi$. [26KontFebruar_IMAx3012_LF.pdf, s. 15]
- **V2026-feb task 7** (alternativ løsning): $\iint_S(\nabla\times\mathbf{F})\cdot(\mathbf{r}_u\times\mathbf{r}_v)\,du\,dv=8\pi$ over kjegleflaten. [26KontFebruar_IMAx3012_LF.pdf, s. 6–7]
- **Prøve 2025 task 11** (alternativ): fluksen gjennom disken $D$ med normal $-\mathbf{k}$. [25Prove_IMAx3012_LF.pdf, s. 24]

## Test yourself
**Q:** $g=2-x^2-y^2$ over $[0,1]\times[-1,1]$, $\mathbf{F}=z\,\mathbf{i}+z\,\mathbf{j}-2z(x+y)\mathbf{k}$, oppoverrettet. Hva er fluksen?
**A:** $-Pg_x-Qg_y+R=2xz+2yz-2z(x+y)=0$, så fluksen er $0$: like mye inn som ut. [IMAX3012.pdf, s. 106, Eks. 2.25; Forelesning 14.pdf, lysbilde 22]

**Q:** $\mathbf{F}=\mathbf{k}$ og $S$ er en vilkårlig oppoverrettet graf over $D$. Hva er fluksen?
**A:** Med graf-formelen blir integranden $0+0+1$, så fluksen er arealet av $D$, uavhengig av $g$. [Forelesning 14.pdf, lysbilde 26]

**Q:** Hva er fluksen av $\mathbf{G}=x\,\mathbf{i}+y\,\mathbf{j}+(2+z)\mathbf{k}$ gjennom disken $x^2+y^2\le4$, $z=2$, med normal $\mathbf{k}$?
**A:** $\mathbf{G}\cdot\mathbf{k}=4$ konstant, så fluksen er $4\cdot\pi\cdot2^2=16\pi$. [26KontFebruar_IMAx3012_LF.pdf, s. 15]

**Q:** Hvorfor er $u=0$ et dårlig testpunkt for retningen på normalen til kula $\mathbf{r}=(\sin u\cos v,\sin u\sin v,\cos u)$?
**A:** Der er $\mathbf{r}_u\times\mathbf{r}_v=\mathbf{0}$ (polen), fordi kulekoordinatene er singulære. [IMAX3012.pdf, s. 107]

## Sources
- [IMAX3012.pdf, s. 104–108]
- [Forelesning 14.pdf, lysbilde 15–28]
- [26Kont_IMAx3012_LF.pdf, s. 9–10]
- [Høst2025_IMAA3012_LF.pdf, s. 12–13]
- [26KontFebruar_IMAx3012_LF.pdf, s. 6–7, 15]
- [25Prove_IMAx3012_LF.pdf, s. 24]
