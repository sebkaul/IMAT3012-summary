---
slug: 26-pde-typer-og-klassifisering
title: PDE – definisjon, orden, linearitet og klassifisering (elliptisk/parabolsk/hyperbolsk)
topic: pde
exam_weight: medium
exam_weight_note: "Flervalg i alle sett: sjekk om en funksjon løser en PDE (H2025 9, V2026-mai 8) eller finn f i Poisson (V2026-feb 9, Prøve 12). Prøve 13 er initialverdiproblem for bølgeligningen. Ren klassifisering etter a²−4b er ikke gitt direkte på noen av de fire settene, men står i notater og forelesning."
builds_on: [02-partiellderiverte-og-nivakurver, 18-divergens-curl-laplace]
used_in: [27-initial-og-randbetingelser, 28-varmeligningen-bevaringslov, 29-differanseformler-dirichlet, 31-varmeligning-semidiskretisering]
sources: ["IMAX3012.pdf", "Forelsening19.pdf", "Høst2025_IMAA3012_LF.pdf", "26KontFebruar_IMAx3012_LF.pdf", "26Kont_IMAx3012.pdf", "26Kont_IMAx3012_LF.pdf", "25Prove_IMAx3012_LF.pdf"]
---

## Pretest
**Q:** Hva er ordenen til $u_{tt}-c^2u_{xx}+\sin(u)=f(x,t)$, og er den lineær?
**A:** Andre orden. Den er ikke lineær på grunn av $\sin(u)$, men kvasi-lineær fordi den er lineær i de høyeste deriverte. Den er inhomogen. [Forelsening19.pdf, lysbilde 5, 7]

**Q:** Hvilken type er varmeligningen $u_t=\kappa u_{xx}$?
**A:** Parabolsk. Skrevet som $u_{xx}-\tfrac1\kappa u_t=0$ er $a=b=0$, så $a^2-4b=0$. [IMAX3012.pdf, s. 123–124; Forelsening19.pdf, lysbilde 20]

**Q:** Hvordan sjekker du raskest om en gitt $u$ løser en PDE?
**A:** Sett den inn i likningen og se om den er oppfylt. [IMAX3012.pdf, s. 122; Forelsening19.pdf, lysbilde 12]

## Mental model
En PDE er en relasjon mellom en ukjent funksjon av flere variabler og dens partiellderiverte. [Forelsening19.pdf, lysbilde 4] Den store forskjellen fra ODE-er er at den generelle løsningen inneholder **vilkårlige funksjoner**, ikke bare konstanter. For eksempel gir $u_{xy}=0$ løsningen $u=f(x)+g(y)$. Derfor trenger du initial- og randbetingelser for å plukke ut én løsning. [IMAX3012.pdf, s. 119–120; Forelsening19.pdf, lysbilde 8–9] Kurset løser ikke PDE-er analytisk. Det beskriver hvordan de oppstår, lærer deg å kjenne igjen typene, og løser dem numerisk. [Forelsening19.pdf, lysbilde 3; IMAX3012.pdf, s. 122] Klassifiseringen av andreordens likninger (elliptisk/parabolsk/hyperbolsk) har praktisk betydning, fordi en metode som virker for én klasse, ikke nødvendigvis virker for de andre. [IMAX3012.pdf, s. 123; Forelsening19.pdf, lysbilde 19] De tre typene har hver sin fysiske signatur: hyperbolske signaler går med endelig fart, parabolske utjevnes øyeblikkelig overalt, og elliptiske er likevektstilstander uten tid. [Forelsening19.pdf, lysbilde 20]

## Concepts and definitions
- **PDE**: $F(x,y,u,u_x,u_y,u_{xx},u_{xy},u_{yy},\dots)=0$. En løsning må være tilstrekkelig deriverbar og oppfylle likningen. [Forelsening19.pdf, lysbilde 4]
- **Orden**: den høyeste ordenen av deriverte som opptrer. [Forelsening19.pdf, lysbilde 4]
- **Notasjon**: $u_x=\partial u/\partial x$ og $u_{xy}=\partial^2u/\partial y\,\partial x$. [Forelsening19.pdf, lysbilde 5]
- **Lineær**: lineær i $u$ og alle dens deriverte, med koeffisienter som bare avhenger av de uavhengige variablene. [IMAX3012.pdf, s. 119; Forelsening19.pdf, lysbilde 6 (Def. 3.1)]
- **Kvasi-lineær**: lineær i de høyeste ordens deriverte. [IMAX3012.pdf, s. 119; Forelsening19.pdf, lysbilde 6]
- **Homogen/inhomogen**: flytt alle ledd som bare avhenger av de uavhengige variablene til høyre side som $f(x,y,\dots)$. Er $f\equiv0$, er likningen homogen, ellers inhomogen. [IMAX3012.pdf, s. 119; Forelsening19.pdf, lysbilde 6]
- **Generell løsning (Def. 3.2)**: inneholder vilkårlige funksjoner. For $u_{xy}=0$ er den $u=f(x)+g(y)$. [IMAX3012.pdf, s. 119–120; Forelsening19.pdf, lysbilde 8]
- **Bølgeligningens generelle løsning**: $u=f(x-ct)+g(x+ct)$ for vilkårlige $C^2$-funksjoner. $f$ flyttes mot høyre og $g$ mot venstre med fart $c$, uten å endre form. [IMAX3012.pdf, s. 120; Forelsening19.pdf, lysbilde 10–11]
- **De klassiske likningene**: bølge $u_{tt}-c^2\Delta u=0$, varme $u_t=\kappa\Delta u$, Laplace $\Delta u=0$, Poisson $\Delta u=f$ (kilde eller sluk), Helmholtz $\Delta u+\lambda u=0$. [IMAX3012.pdf, s. 120–123; Forelsening19.pdf, lysbilde 14–18]
- **Klassifisering**: for $u_{xx}+a\,u_{xy}+b\,u_{yy}=c$, med $a,b,c$ som funksjoner av $(x,y,u,u_x,u_y)$, er likningen elliptisk hvis $a^2-4b<0$, parabolsk hvis $=0$ og hyperbolsk hvis $>0$. Typen kan variere fra punkt til punkt. [IMAX3012.pdf, s. 123 (fotnote b); Forelsening19.pdf, lysbilde 19]
- **Bølgeligning fra Maxwell**: uten kilder og i vakuum gir $\nabla\times(\nabla\times\cdot)$ og identiteten $\nabla\times(\nabla\times\mathbf{V})=\nabla(\nabla\cdot\mathbf{V})-\nabla^2\mathbf{V}$ at $\frac{1}{c_0^2}\mathbf{E}_{tt}-\nabla^2\mathbf{E}=0$, med $c_0=1/\sqrt{\mu_0\varepsilon_0}$. [IMAX3012.pdf, s. 121; Forelsening19.pdf, lysbilde 15–16]

## Visuals
- **Klassifiseringskart** · 2D-plott i $(a,b)$-planet [Forelsening19.pdf, lysbilde 19–20]
  - Parabelen $b=a^2/4$ (parabolsk), området over den (elliptisk) og området under den (hyperbolsk). Laplace er markert i $(0,1)$, varme i $(0,0)$ og bølge i $(0,-1/c^2)$.
- **Tre typer, tre oppførsler** · 3-panel [Forelsening19.pdf, lysbilde 20]
  - Hyperbolsk: puls som går med endelig fart. Parabolsk: topp som glattes ut. Elliptisk: område med $u$ gitt på $\partial D$ og ingen tid.
- **Vandrebølger** · 2-panel [Forelsening19.pdf, lysbilde 11]
  - $f(x-ct)$ skyves mot høyre og $g(x+ct)$ mot venstre. Formen er uendret, og $x-ct$ er konstant langs $x=ct+\text{konst}$.
- **Oversiktstabell** · tabell [Forelsening19.pdf, lysbilde 7; IMAX3012.pdf, s. 119, Tabell 3.1]
  - Lineær/kvasi-lineær/ikke-lineær × homogen/inhomogen, med eksempler.
- **Interactive plot**:
  - (i) Klassifiserer: slidere $a\in[-4,4]$, $b\in[-4,4]$ for $u_{xx}+a\,u_{xy}+b\,u_{yy}=c$. Vis $a^2-4b$, typen og punktet i kartet. Forhåndsvalg: forelesningens øvingslikninger $u_{xx}+4u_{xy}+4u_{yy}=0$, $u_{xx}+u_{xy}-2u_{yy}=0$ og $u_{xx}+u_{xy}+u_{yy}=0$. [Forelsening19.pdf, lysbilde 25]
  - (ii) d'Alembert: $u(x,t)=\tfrac12[\varphi(x-ct)+\varphi(x+ct)]$ med én bølgetopp $\varphi$. Slidere $c\in[0.5,3]$ og $t\in[0,3]$. [Forelsening19.pdf, lysbilde 26]

## Equations
> GAP: kursmaterialet gir ingen enheter for $c$, $\kappa$ eller $\lambda$ i dette kapitlet, bortsett fra $c_0$ i m/s.

### Bølgeligningen
$$u_{tt}-c^2\Delta u=0\qquad(\text{1D: }u_{tt}-c^2u_{xx}=0)$$
| Symbol | Meaning | Unit |
|---|---|---|
| $c$ | bølgefart | — |
| $\Delta=\nabla\cdot\nabla$ | Laplace-operator | — |
Typen er hyperbolsk. [IMAX3012.pdf, s. 120, (3.9)–(3.10); Forelsening19.pdf, lysbilde 14]

### Varme-/diffusjonsligningen
$$u_t=\kappa\Delta u\qquad(\text{1D: }u_t=\kappa u_{xx})$$
| Symbol | Meaning | Unit |
|---|---|---|
| $\kappa$ | diffusivitetskonstant | — |
Typen er parabolsk. [IMAX3012.pdf, s. 122, (3.17); Forelsening19.pdf, lysbilde 17]

### Laplace og Poisson
$$\Delta u=0,\qquad \Delta u=f(x,y,z)$$
| Symbol | Meaning | Unit |
|---|---|---|
| $f$ | kilde eller sluk | — |
Typen er elliptisk. [IMAX3012.pdf, s. 122–123, (3.18), (3.20); Forelsening19.pdf, lysbilde 17–18]

### Helmholtz
$$\Delta u+\lambda u=0$$
| Symbol | Meaning | Unit |
|---|---|---|
| $\lambda$ | konstant (separasjonskonstant) | — |
[IMAX3012.pdf, s. 123; Forelsening19.pdf, lysbilde 18]

### Klassifiseringskriteriet
$$u_{xx}+a\,u_{xy}+b\,u_{yy}=c:\quad a^2-4b\ \begin{cases}<0 & \text{elliptisk}\\ =0 & \text{parabolsk}\\ >0 & \text{hyperbolsk}\end{cases}$$
| Symbol | Meaning | Unit |
|---|---|---|
| $a,b$ | koeffisienter etter at $u_{xx}$-koeffisienten er normert til 1 | — |
| $c$ | alle lavere ordens ledd | — |
[IMAX3012.pdf, s. 123, (3.21); Forelsening19.pdf, lysbilde 19]

## Worked example
**V2026-feb oppgave 9: finn $f$ slik at $u=e^{x^2-3y^2}$ løser $u_{xx}+u_{yy}=f$** [26KontFebruar_IMAx3012_LF.pdf, s. 9]
1. Førstederiverte: $u_x=2x\,e^{x^2-3y^2}$ og $u_y=-6y\,e^{x^2-3y^2}$.
2. Andrederiverte med produktregelen: $u_{xx}=(2+4x^2)e^{x^2-3y^2}$ og $u_{yy}=(-6+36y^2)e^{x^2-3y^2}$.
3. Summer: $f=(4x^2+36y^2-4)e^{x^2-3y^2}=4(x^2+9y^2-1)e^{x^2-3y^2}$, alternativ (a).

> SOURCE ERROR: LF skriver $u_x=2xe^{x^2-y^2}$. Eksponenten skal være $x^2-3y^2$, og resten av regningen bruker riktig eksponent. [26KontFebruar_IMAx3012_LF.pdf, s. 9]

## Faded example
**Prøve 2025 oppgave 13: finn $f$ slik at $u=\cos(ct)\sin(x)+t^2$ løser $u_{tt}-c^2u_{xx}=f$, og angi initialbetingelser** [25Prove_IMAx3012_LF.pdf, s. 27]
1. **(try)** Hva er $u_{tt}$? *Svar: $u_t=-c\sin(ct)\sin x+2t$, så $u_{tt}=-c^2\cos(ct)\sin x+2$.*
2. **(try)** Hva er $u_{xx}$? *Svar: $-\cos(ct)\sin x$.*
3. **(try)** Hva blir $f$? *Svar: $(-c^2\cos(ct)\sin x+2)-c^2(-\cos(ct)\sin x)=2$.*
4. **(try)** Hva er $u(x,0)$ og $u_t(x,0)$? *Svar: $u(x,0)=\sin x$ og $u_t(x,0)=-c\cdot0\cdot\sin x+0=0$.*

## Exam traps
- **To riktige svar**: på V2026-mai 8 ($u_{tt}-4u_{xx}=t\sin(x/2)$) er både $\sin(\tfrac x2)(t-\sin t)$ og $t\sin(\tfrac x2)$ løsninger. LF: «Her har vi bommet litt … to riktige svar». Sjekk alle alternativene, ikke stopp ved første treff. [26Kont_IMAx3012.pdf, s. 8; 26Kont_IMAx3012_LF.pdf, s. 6]
- **Feil i kjerneregelen ved $e^{\dots}$**: $\partial_y e^{x^2-3y^2}$ gir faktoren $-6y$, ikke $-2y$. Selv LF skrev feil eksponent. [26KontFebruar_IMAx3012_LF.pdf, s. 9]
- **Klassifisering uten normering**: skriv likningen slik at $u_{xx}$ har koeffisient 1 før du leser av $a$ og $b$. Bølgeligningen blir $u_{xx}-\tfrac{1}{c^2}u_{tt}=0$, så $b=-1/c^2$. [Forelsening19.pdf, lysbilde 20; IMAX3012.pdf, s. 123]
- **Varmeligningen feilklassifisert**: $u_t$ er førsteordens og havner i $c$, ikke i $b$. Derfor er $a=b=0$ og likningen parabolsk. [IMAX3012.pdf, s. 123–124]
- **Lineær kontra kvasi-lineær**: $u\,u_x+u_t=u$ er ikke lineær. Koeffisienten foran $u_x$ avhenger av $u$. [Forelsening19.pdf, lysbilde 5–7]

## Past exam tasks
- **H2025 task 9**: hvilken funksjon løser $u_t=4u_{xx}$? Svar: (a) $e^{-36t}\sin(3x)$. [Høst2025_IMAA3012_LF.pdf, s. 5]
- **V2026-mai task 8**: $u_{tt}-4u_{xx}=t\sin(x/2)$. Svar: (a) og (b) er begge riktige. [26Kont_IMAx3012.pdf, s. 8; 26Kont_IMAx3012_LF.pdf, s. 6]
- **V2026-feb task 9**: Poisson, $f=4(x^2+9y^2-1)e^{x^2-3y^2}$. [26KontFebruar_IMAx3012_LF.pdf, s. 9]
- **Prøve 2025 task 12a**: Poisson med $u=e^{x^2-y^2}$ gir $f=4(x^2+y^2)e^{x^2-y^2}$. [25Prove_IMAx3012_LF.pdf, s. 25]
- **Prøve 2025 task 13**: bølgeligning med $f=2$, $u(x,0)=\sin x$ og $u_t(x,0)=0$. [25Prove_IMAx3012_LF.pdf, s. 27]
- **V2026-mai task 10**: Maxwell er et system av **førsteordens** lineære PDE-er. Statisk med $\mathbf{E}=-\nabla\phi$ gir **Poisson**. [26Kont_IMAx3012_LF.pdf, s. 7]

## Test yourself
**Q:** Er $u_{xx}+4u_{xy}+4u_{yy}=0$ elliptisk, parabolsk eller hyperbolsk?
**A:** $a=4$ og $b=4$ gir $a^2-4b=16-16=0$, altså parabolsk. [Forelsening19.pdf, lysbilde 25 (oppgave); kriteriet fra lysbilde 19]

**Q:** Løser $u=e^{-36t}\sin(3x)$ likningen $u_t=4u_{xx}$?
**A:** Ja. $u_t=-36u$ og $u_{xx}=-9u$, så $4u_{xx}=-36u$. [Høst2025_IMAA3012_LF.pdf, s. 5]

**Q:** Hvorfor løser $u=\sinh(y)\sin(x)$ Laplace-likningen?
**A:** $u_{xx}=-u$ og $u_{yy}=+u$, så summen er $0$. [IMAX3012.pdf, s. 122]

**Q:** Maxwell-likningene $\nabla\cdot\mathbf{E}=\rho$, $\nabla\times\mathbf{E}=-\mathbf{B}_t$ osv. er et system av hvilken orden?
**A:** Første orden, og lineære. [26Kont_IMAx3012_LF.pdf, s. 7]

**Q:** Hvorfor er en generell PDE-løsning «lite nyttig i seg selv»?
**A:** Den inneholder vilkårlige funksjoner og gir uendelig mange løsninger. Først initial- og randbetingelser velger ut én. [IMAX3012.pdf, s. 124; Forelsening19.pdf, lysbilde 9]

## Sources
- [IMAX3012.pdf, s. 118–124]
- [Forelsening19.pdf, lysbilde 3–26]
- [Høst2025_IMAA3012_LF.pdf, s. 5]
- [26KontFebruar_IMAx3012_LF.pdf, s. 9]
- [26Kont_IMAx3012.pdf, s. 8]
- [26Kont_IMAx3012_LF.pdf, s. 6–7]
- [25Prove_IMAx3012_LF.pdf, s. 25, 27]
