---
slug: 30-neumann-fiktivt-punkt
title: Neumann- og Robin-rand i differansemetoden – fiktivt punkt
topic: numeriske-metoder
exam_weight: low
exam_weight_note: "Ingen eksamensoppgave i de fire settene ber om fiktivt punkt i en endelig differansemetode. Neumann på eksamen dukker opp som begrep (side 27) og i EVM med isolert rand (side 33). Denne siden gir regneverktøyet bak."
builds_on: [27-initial-og-randbetingelser, 29-differanseformler-dirichlet]
used_in: [31-varmeligning-semidiskretisering, 33-evm-1d-eksempler]
sources: ["IMAX3012.pdf", "Forelesning21.pdf"]
---

## Pretest
**Q:** Med $u'(a)=u'_a$ gitt, hvorfor holder ikke systemet fra Dirichlet-tilfellet lenger?
**A:** $u(a)$ er ikke kjent, så $U_0$ blir en ukjent, og det mangler én likning. Du trenger en differanseformel også i $x_0=a$. [IMAX3012.pdf, s. 134; Forelesning21.pdf, lysbilde 21]

**Q:** Hvorfor ikke bare bruke $\frac{U_1-U_0}{h}=u'_a$?
**A:** Det virker, men er bare førsteordens. Da står den dårligste formelen i hele oppsettet nettopp på randen. [Forelesning21.pdf, lysbilde 21; IMAX3012.pdf, s. 134]

**Q:** Hvilke rader i $A$ endres når du bruker fiktivt punkt?
**A:** Bare første rad. Matrisen er fortsatt tridiagonal. [Forelesning21.pdf, lysbilde 23]

## Mental model
Med Neumann i venstre ende er $U_0$ ukjent, og du trenger en likning til i $x_0$. [Forelesning21.pdf, lysbilde 21] En fremoverdifferanse gir den likningen, men den har bare feil $\sim h$. En tre-punkts formel med $x_0,x_1,x_2$ ville vært bedre, men ødelegger den tridiagonale strukturen. [IMAX3012.pdf, s. 134] Trikset er å late som om løsningen fortsetter forbi randen til et **fiktivt punkt** $x_{-1}=a-h$. Da kan du bruke sentraldifferanser både for PDE-en og for randbetingelsen i $x_0$. [Forelesning21.pdf, lysbilde 22] Du løser randbetingelsen for $U_{-1}$ og setter inn i PDE-likningen i $x_0$. Da forsvinner det fiktive punktet, bare første rad endres, og nøyaktigheten $\sim h^2$ holder helt ut til randen. [Forelesning21.pdf, lysbilde 23; IMAX3012.pdf, s. 134–135] Robin-betingelser behandles på samme måte. Huskeregelen: Dirichlet gir en triviell rad, mens Neumann og Robin gir en ikke-triviell første rad, men samme struktur. [Forelesning21.pdf, lysbilde 26]

## Concepts and definitions
- **RVP med Neumann i venstre ende**: $u''+p(x)u'+q(x)u=r(x)$ på $[a,b]$, med $u'(a)=u'_a$ og $u(b)=u_b$. [IMAX3012.pdf, s. 134; Forelesning21.pdf, lysbilde 21]
- **Første forsøk med fremoverdifferanse**: $\frac{U_1-U_0}{h}=u'_a$, som er første orden. [IMAX3012.pdf, s. 134]
- **Fiktivt punkt**: $x_{-1}=a-h$ med en tilhørende ukjent $U_{-1}$. Det er bare et regneverktøy og dukker aldri opp i det ferdige systemet. [Forelesning21.pdf, lysbilde 22, 26]
- **To likninger i $x_0$**: PDE-diskretiseringen $\frac{U_1-2U_0+U_{-1}}{h^2}+p(x_0)\frac{U_1-U_{-1}}{2h}+q(x_0)U_0=r(x_0)$ og randbetingelsen $\frac{U_1-U_{-1}}{2h}=u'_a$. [IMAX3012.pdf, s. 134; Forelesning21.pdf, lysbilde 23]
- **Modifisert randlikning**: når du eliminerer $U_{-1}=U_1-2hu'_a$, får du $\frac{2U_1-2U_0-2hu'_a}{h^2}+p(x_0)u'_a+q(x_0)U_0=r(x_0)$. [IMAX3012.pdf, s. 134; Forelesning21.pdf, lysbilde 23]
- **Nøyaktighet**: siden sentraldifferanser er brukt overalt, er approksimasjonen like god som med Dirichlet, altså $\sim h^2$. [IMAX3012.pdf, s. 135; Forelesning21.pdf, lysbilde 23]
- **Robin, $u'(a)+cu(a)=v_a$**: samme metode. Diskretiser med $\frac{U_1-U_{-1}}{2h}$, løs for $U_{-1}$ og sett inn. Igjen endres bare første rad. [Forelesning21.pdf, lysbilde 26]

## Visuals
- **Gitter med fiktivt punkt** · 1D-skisse [Forelesning21.pdf, lysbilde 22]
  - Punktene $x_{-1}$ (stiplet, fiktivt), $x_0=a$ (randen), $x_1$, $x_2$, $x_3$, avstand $h$. Den sentrale stensilen rundt $x_0$ er markert.
- **Eliminasjon** · tre-stegs diagram [Forelesning21.pdf, lysbilde 23]
  - (PDE i $x_0$) + (rand: $U_{-1}=U_1-2hu'_a$) gir den modifiserte randlikningen, der $U_{-1}$ er strøket over.
- **Matrise før og etter** · 2-panel [Forelesning21.pdf, lysbilde 11, 25]
  - Dirichlet: første rad er $[1,0,0,0,0]$. Neumann: første rad er $[-2.1875,\ 2,\ 0,0,0]$. Resten er identisk.
- **Interactive plot**: $u''=2$ på $[0,1]$, $u'(0)=0$, $u(1)=1$, eksakt løsning $u=x^2$, $N=4$. Bryter mellom fremoverdifferanse og fiktivt punkt i randen.
  - Fremoverdifferanse: $U=(0.25,\,0.25,\,0.375,\,0.625,\,1)$.
  - Fiktivt punkt: $U=(0,\,0.0625,\,0.25,\,0.5625,\,1)$, som er eksakt.
  - Oppgaven er fra forelesningen, men verdiene er regnet ut her fordi materialet ikke har fasit. [Forelesning21.pdf, lysbilde 30]

## Equations
> GAP: dette avsnittet er rent matematisk og har ingen enheter.

### Sentral rand-differanse
$$\frac{U_1-U_{-1}}{2h}=u'_a\quad\Rightarrow\quad U_{-1}=U_1-2hu'_a$$
| Symbol | Meaning | Unit |
|---|---|---|
| $U_{-1}$ | verdi i det fiktive punktet $x_{-1}=a-h$ | — |
| $u'_a$ | gitt derivert i $x=a$ | — |
[Forelesning21.pdf, lysbilde 22–23]

### Modifisert randlikning
$$\frac{2U_1-2U_0-2hu'_a}{h^2}+p(x_0)\,u'_a+q(x_0)\,U_0=r(x_0)$$
[IMAX3012.pdf, s. 134; Forelesning21.pdf, lysbilde 23]

### Ganget med $h^2$, for $p\equiv2$, $q\equiv-3$, $r(0)=0$
$$(-2-3h^2)\,U_0+2\,U_1=(2h-2h^2)\,u'_a$$
[IMAX3012.pdf, s. 135; Forelesning21.pdf, lysbilde 24]

## Worked example
**$u''+2u'-3u=9x$, $u'(0)=-4$, $u(1)=e^{-3}+2e-5=0.48635073$, $N=4$ (notatenes Eks. 3.8 = lysbildenes Eks. 3.9)** [Forelesning21.pdf, lysbilde 24–25; IMAX3012.pdf, s. 135]
1. Randlikningen ganget med $h^2$: $2U_1-2U_0-2hu'_a+2h^2u'_a-3h^2U_0=0$, som gir $(-2-3h^2)U_0+2U_1=(2h-2h^2)u'_a$.
2. Med $h=0.25$ blir første rad $[-2.1875,\ 2,\ 0,0,0]$ og høyresiden $(0.5-0.125)(-4)=-1.5$.
3. De indre radene er uendret: $0.75\,U_{i-1}-2.1875\,U_i+1.25\,U_{i+1}=9h^2x_i$, som gir $0.140625$, $0.28125$ og $0.421875$. Siste rad er $U_4=0.48635073$.
4. Løsningen er $U_0=0.92103219$, $U_1=0.25737896$, $U_2=0.01029386$ og $U_3=0.08858688$. Jeg har løst systemet på nytt med samme resultat.
5. Sammenlignet med den eksakte løsningen $u(0)=1$ er feilen i randpunktet $U_0$ med $N=4$ omtrent $0.079$. Det er tydelig større enn feilen i de indre punktene. [Eksaktverdien er regnet ut fra $u=e^{-3x}+2e^x-3x-2$, Forelesning21.pdf, lysbilde 10.]

> SOURCE ERROR: notatenes Eks. 3.8 oppgir $u_b=-2e^{-3}+e-5$ og eksakt løsning $u=e^{-3x}-2e^x-3x-2$. Begge har feil fortegn og koeffisienter. $-2e^{-3}+e-5\approx-2.38$, ikke $0.486$, og $u'(0)$ blir $-3-2-3=-8\neq-4$. Riktig er $u_b=e^{-3}+2e-5$ og $u=e^{-3x}+2e^x-3x-2$, som i Eks. 3.7 og på lysbilde 24. Talløsningen i notatene stemmer. [IMAX3012.pdf, s. 135]

## Faded example
**$u''=2$ på $[0,1]$, $u'(0)=0$, $u(1)=1$, eksakt $u=x^2$, $N=4$** [Forelesning21.pdf, lysbilde 30. Oppgaven er uten fasit; svarene er regnet ut og kontrollert mot $u=x^2$.]
1. **(try)** Hva er $v,d,w$ og $b_i$ i de indre punktene? *Svar: $p=q=0$ og $r=2$, så $v=w=1$, $d=-2$ og $b_i=2h^2=0.125$.*
2. **(try)** Sett opp den modifiserte randlikningen med $u'_a=0$. *Svar: $\frac{2U_1-2U_0}{h^2}=2$, altså $-2U_0+2U_1=0.125$.*
3. **(try)** Løs med $U_4=1$. *Svar: $U=(0,\,0.0625,\,0.25,\,0.5625)$, som er eksakt.*
4. **(try)** Hva gir fremoverdifferansen $U_1-U_0=0$? *Svar: $U=(0.25,\,0.25,\,0.375,\,0.625)$. Feilen i $x=0$ er 0.25, i tråd med at feilen er $\sim h$.*

## Exam traps
- **Fortegn i $U_{-1}$**: fra $\frac{U_1-U_{-1}}{2h}=u'_a$ følger $U_{-1}=U_1-2hu'_a$, ikke $+2hu'_a$. [Forelesning21.pdf, lysbilde 23]
- **Glemt $p$-leddet**: $p(x_0)\frac{U_1-U_{-1}}{2h}$ blir $p(x_0)u'_a$ og havner på høyresiden etter at du har multiplisert med $h^2$, som $2h^2u'_a$-leddet i eksempelet. [Forelesning21.pdf, lysbilde 24]
- **Fremoverdifferanse på randen**: den er lov, men gir feil $\sim h$ og ødelegger nøyaktigheten. Bruk fiktivt punkt. [IMAX3012.pdf, s. 134]
- **Neumann mot Dirichlet i første rad**: med Neumann er $U_0$ en ukjent og første rad er ikke-triviell. Behandler du den som Dirichlet, mangler det én likning. [Forelesning21.pdf, lysbilde 21, 26]

## Past exam tasks
- **Ingen direkte**: ingen av H2025, V2026-feb, V2026-mai eller Prøve 2025 har fiktivt punkt i en endelig differansemetode. Neumann-randen på eksamen dukker opp i utfyllingsoppgavene (side 27–28) og i EVM (side 33).

## Test yourself
**Q:** Hvorfor beholder fiktivt punkt nøyaktigheten $\sim h^2$?
**A:** Fordi sentraldifferanser er brukt både i PDE-en og i randbetingelsen. [IMAX3012.pdf, s. 135; Forelesning21.pdf, lysbilde 23]

**Q:** Hvorfor ikke bruke en andreordens tre-punkts formel med $x_0$, $x_1$ og $x_2$ i stedet?
**A:** Den ødelegger den tridiagonale strukturen. [IMAX3012.pdf, s. 134]

**Q:** $u''=0$ på $[0,1]$, $u'(0)=1$, $u(1)=1$, $N=4$, fiktivt punkt. Treffer svaret den eksakte løsningen $u=x$?
**A:** Ja. For lineær $u$ er både $u''$-formelen og sentraldifferansen for $u'$ eksakte. [Oppgaven: Forelesning21.pdf, lysbilde 28. Ingen fasit; svaret er utledet fra feilordenen.]

**Q:** Hvordan håndteres $u'(a)+cu(a)=v_a$?
**A:** Som Neumann: $\frac{U_1-U_{-1}}{2h}+cU_0=v_a$. Løs for $U_{-1}$ og sett inn. Bare første rad endres. [Forelesning21.pdf, lysbilde 26]

## Sources
- [IMAX3012.pdf, s. 134–135]
- [Forelesning21.pdf, lysbilde 20–26, 28, 30]
