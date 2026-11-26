---
slug: 33-evm-1d-eksempler
title: EVM i 1D – randceller, kildeledd og gjennomregnede stav-eksempler
topic: numeriske-metoder
exam_weight: high
exam_weight_note: "V2026-mai 13 er et helt langsvar: skisse med P/W/E/w/e/δx, M og b fra koeffisienttabellen, og en endring i EVM-koden. V2026-feb 5 er flervalg om kode med randverdier inn via F[0] og F[-1]. Forelesning27 oppgave 15 har samme oppsett."
builds_on: [32-evm-prinsipp, 27-initial-og-randbetingelser]
used_in: [34-evm-2d-og-tid]
sources: ["IMAX3012.pdf", "Forelesning24.pdf", "26Kont_IMAx3012_LF.pdf", "26KontFebruar_IMAx3012_LF.pdf", "Forelesning27.pdf", "Forelesning26.pdf"]
---

## Pretest
**Q:** Hva er $S_u$ og $S_P$ for randcellen til venstre med kjent $T_V$ på et uniformt gitter?
**A:** $S_u=\frac{2kA}{\delta x}T_V$ og $S_P=-\frac{2kA}{\delta x}$, med $a_W=0$. [IMAX3012.pdf, s. 143; Forelesning24.pdf, lysbilde 7]

**Q:** Hvorfor kommer faktoren 2 inn?
**A:** Avstanden fra randnoden til randflaten er $\delta x/2$, ikke $\delta x$. Generelt er det $kA/d$, der $d$ er avstanden fra noden til randen. [Forelesning24.pdf, lysbilde 6, 8]

**Q:** Hva er $S_u$ fra en konstant kilde $q$ i en celle?
**A:** $S_u=qA\,\delta x$, altså $q$ ganget med cellevolumet. [Forelesning24.pdf, lysbilde 13]

## Mental model
Den generelle EVM-likningen fra side 32 er uendret: $k$ tar plassen til $\Gamma$, og $T$ tar plassen til $\phi$. [Forelesning24.pdf, lysbilde 3] I de indre cellene er $a_W=a_E=kA/\delta x$ og $a_P=a_W+a_E$. [IMAX3012.pdf, s. 142–143; Forelesning24.pdf, lysbilde 5] Det nye er randcellene. Randnoden har ingen nabo på utsiden, randflaten ligger bare en halv cellebredde unna, og randtemperaturen er kjent. [Forelesning24.pdf, lysbilde 6] Trikset er å kutte koblingen utover ($a_W=0$) og legge randfluksen inn som en **kilde**, $S_u+S_PT_P$ med $S_u=\frac{2kA}{\delta x}T_V$ og $S_P=-\frac{2kA}{\delta x}$. [IMAX3012.pdf, s. 143; Forelesning24.pdf, lysbilde 7] Er løsningen lineær (ingen kilde), blir EVM eksakt. Med konstant kilde er løsningen en parabel, og da får du en konstant feil som går mot null som $\delta x^2$. [Forelesning24.pdf, lysbilde 10, 17]

## Concepts and definitions
- **Styrelikning**: $\frac{\partial}{\partial x}\big(k\frac{\partial T}{\partial x}\big)+S=0$, der $k$ er varmeledningsevne. [Forelesning24.pdf, lysbilde 3]
- **Indre noder**: $a_W=a_E=kA/\delta x$, $a_P=a_W+a_E$, og $S_u=S_P=0$ uten kilde. [IMAX3012.pdf, s. 143, (3.44); Forelesning24.pdf, lysbilde 5]
- **Randnode med kjent randtemperatur (Dirichlet)**: balansen er $kA\frac{T_E-T_P}{\delta x}-kA\frac{T_P-T_V}{\delta x/2}=0$, som gir $\frac{3kA}{\delta x}T_P=\frac{kA}{\delta x}T_E+\frac{2kA}{\delta x}T_V$. [IMAX3012.pdf, s. 143, (3.45)–(3.47); Forelesning24.pdf, lysbilde 6–7]
- **Generelt gitter**: $S_P=-kA/d$ og $S_u=(kA/d)T_V$, der $d$ er avstanden fra randflaten til randnoden. Bruker du faktoren 2 på et ujevnt gitter uten å tenke, får du feil avstand. [Forelesning24.pdf, lysbilde 8]
- **Konstant kilde**: $\iiint_{KV}q\,dV=qA\delta x$ gir $S_u=qA\delta x$ i alle celler. I randcellene blir det $S_u=\frac{2kA}{\delta x}T_V+qA\delta x$. [Forelesning24.pdf, lysbilde 13–14]
- **Romvarierende kilde**: $S_u=A\int_{x_w}^{x_e}S(x)\,dx$. Bruker du midtpunktverdien $S(x_P)A\delta x$ i stedet, legger du inn litt for lite energi (396 W mot 400 W i eksempelet). [Forelesning24.pdf, lysbilde 19, 21]
- **Energiregnskap**: teleskoperingen garanterer at fluksen ut gjennom endene er lik den kilden du *faktisk* la inn. [Forelesning24.pdf, lysbilde 21]
- **Isolert ende (Neumann)**: ingen fluks gjennom randen, så randcellen får verken $S_u$ eller $S_P$ fra randen og bare sin indre nabo. Eksempel: $T_1^{n+1}=T_1^n+r(T_2^n-T_1^n)$. [Forelesning26.pdf, lysbilde «Et gjennomregnet tidssteg»]
- **Systemform**: $-a_WT_W+a_PT_P-a_ET_E=S_u$ i hver node gir $M\mathbf{T}=\mathbf{b}$, der $M$ er tridiagonal med $a_P$ på diagonalen og $-a_W$, $-a_E$ ved siden av. [26Kont_IMAx3012_LF.pdf, s. 11–12]

## Visuals
- **Stav med fem celler** · 1D-skisse [IMAX3012.pdf, s. 142, Figur 3.4; Forelesning24.pdf, lysbilde 4; 26Kont_IMAx3012_LF.pdf, s. 11, Figur 1]
  - $T_V$ og $T_H$ på endeflatene, noder 1–5 midt i cellene og $\delta x$ markert. For node 2 er $W$, $P$, $E$, $w$ og $e$ merket.
- **Randcellen** · 1D-skisse [Forelesning24.pdf, lysbilde 6, 8]
  - Randflaten $V$, $\delta x/2$ (eller generelt $d$) til $P$ og $\delta x$ til $E$.
- **Koeffisienttabell** · tabell [Forelesning24.pdf, lysbilde 9; 26Kont_IMAx3012_LF.pdf, s. 10]
  - Kolonnene $a_W$, $a_E$, $S_u$, $S_P$, $a_P$ per node.
- **Parabel med kilde** · 2D-plott [Forelesning24.pdf, lysbilde 16–17]
  - Numerisk løsning 150, 218, 254, 258, 230 mot analytisk 146, 214, 250, 254, 226. Konstant avvik på 4 °C.
- **Interactive plot**: Eks. 3.12, plate med $L=0.02$ m, $k=0.5$ W/(m·K), $T_V=100$ °C og $T_H=200$ °C. Slidere for kilde $q\in[0,2\cdot10^6]$ W/m³ og antall celler $N\in\{5,10,20\}$. Vis numerisk og analytisk løsning, $T(x)=\big[\frac{T_H-T_V}{L}+\frac{q}{2k}(L-x)\big]x+T_V$, samt det konstante avviket. Referansen $q=10^6$ og $N=5$ er fra forelesningen. [Forelesning24.pdf, lysbilde 12–17]

## Equations
### Indre noder
$$a_PT_P=a_WT_W+a_ET_E+S_u,\qquad a_W=a_E=\frac{kA}{\delta x},\quad a_P=a_W+a_E-S_P$$
| Symbol | Meaning | Unit |
|---|---|---|
| $k$ | varmeledningsevne | W/(m·K) |
| $A$ | tverrsnittsareal | m² |
| $\delta x$ | cellebredde | m |
| $a_W,a_E$ | koeffisienter | W/K |
[IMAX3012.pdf, s. 143; Forelesning24.pdf, lysbilde 5, 15]

### Randnode (venstre, kjent $T_V$, uniformt gitter)
$$a_W=0,\quad a_E=\frac{kA}{\delta x},\quad S_u=\frac{2kA}{\delta x}T_V\ (+\,qA\delta x),\quad S_P=-\frac{2kA}{\delta x}$$
[IMAX3012.pdf, s. 143, (3.47); Forelesning24.pdf, lysbilde 7, 14]

### Randnode, generelt gitter
$$S_P=-\frac{kA}{d},\qquad S_u=\frac{kA}{d}T_V$$
| Symbol | Meaning | Unit |
|---|---|---|
| $d$ | avstand fra randflaten til randnoden | m |
[Forelesning24.pdf, lysbilde 8]

### Kilde integrert over celle
$$S_u=A\int_{x_w}^{x_e}S(x)\,dx\qquad(\text{konstant }q:\ S_u=qA\,\delta x)$$
[Forelesning24.pdf, lysbilde 13, 19]

> SOURCE ERROR: notatene (3.45) skriver $\frac{T_P-T_V}{\partial x/2}$ i stedet for $\delta x/2$. I (3.46) mangler $A$ i leddet $\frac{k}{\delta x}T_E$. Formlene i (3.47) er likevel riktige. [IMAX3012.pdf, s. 143]

## Worked example
**V2026-mai oppgave 13: stav med $L=0.5$ m, $Ak=10$ W/°C, 5 noder med fast $\delta x$, ingen kilde** [26Kont_IMAx3012_LF.pdf, s. 10–12]
1. Tabellen gir $kA/\delta x=100$, så $\delta x=0.1$. Indre noder har $(a_W,a_E,a_P)=(100,100,200)$. Node 1 har $(0,100,300)$ med $S_u=200T_V$, og node 5 har $(100,0,300)$ med $S_u=200T_H$.
2. Bruk $-a_WT_W+a_PT_P-a_ET_E=S_u$ for hver node: $300T_1-100T_2=200T_V$, $-100T_1+200T_2-100T_3=0$, $-100T_2+200T_3-100T_4=0$, $-100T_3+200T_4-100T_5=0$ og $-100T_4+300T_5=200T_H$.
3. $M=\begin{bmatrix}300&-100&0&0&0\\-100&200&-100&0&0\\0&-100&200&-100&0\\0&0&-100&200&-100\\0&0&0&-100&300\end{bmatrix}$ og $\mathbf{b}=[200T_V,0,0,0,200T_H]^T$.
4. **c)** Bytt ut de tilfeldige nodene i koden med `x = np.array([0,0.05,0.15,0.25,0.35,0.45,0.5])`. Det gir celle-sentrerte noder og randavstanden $\delta x/2$.
5. Med $T_V=100$ og $T_H=500$ blir løsningen $T=140,\ 220,\ 300,\ 380,\ 460$, som er lik den eksakte $800x+100$. [Forelesning24.pdf, lysbilde 10]

> SOURCE ERROR: LF skriver relasjonen som «$-a_W/T_W+a_PT_P-a_ET_E=S^u$». Skråstreken er en skrivefeil og skal være $-a_WT_W$. Selve likningene i LF er riktige. [26Kont_IMAx3012_LF.pdf, s. 11]

## Faded example
**Forelesning27, Oppgave 15: stav med $L=0.4$ m, $kA=5$ W·m/K, $T_A=100$ °C, $T_B=300$ °C, 4 like KV, ingen kilde** [Forelesning27.pdf, Oppgave 15, Løsning 15]
1. **(try)** Hva er $\delta x$ og $a=kA/\delta x$? *Svar: $\delta x=0.1$ m og $a=50$ W/K.*
2. **(try)** Fyll ut tabellen. *Svar: node 1 har $a_W=0$, $a_E=50$, $S_u=100T_A=10\,000$, $S_P=-100$, $a_P=150$. Nodene 2–3 har $(50,50,0,0,100)$. Node 4 har $a_W=50$, $a_E=0$, $S_u=100T_B=30\,000$, $S_P=-100$, $a_P=150$.*
3. **(try)** Sett opp og løs $M\mathbf{T}=\mathbf{b}$. *Svar: $\begin{bmatrix}150&-50&0&0\\-50&100&-50&0\\0&-50&100&-50\\0&0&-50&150\end{bmatrix}\mathbf{T}=[10\,000,0,0,30\,000]^T$ gir $\mathbf{T}=(125,175,225,275)$.*
4. **(try)** Sammenlign med den eksakte løsningen. *Svar: $T=100+500x$ i $x=0.05,0.15,0.25,0.35$ gir de samme tallene. Uten kilde er den eksakte løsningen lineær, og fluksapproksimasjonen er eksakt.*

## Exam traps
- **Faktor 2 glemt i randcellen**: $S_P=-2kA/\delta x$, ikke $-kA/\delta x$, fordi avstanden er $\delta x/2$. [Forelesning24.pdf, lysbilde 7]
- **Faktor 2 på ujevnt gitter**: der må du bruke $kA/d$ med den faktiske avstanden $d$. [Forelesning24.pdf, lysbilde 8]
- **Fortegn i $M$**: utenfor diagonalen står $-a_W$ og $-a_E$, ikke $+a_W$ og $+a_E$. [26Kont_IMAx3012_LF.pdf, s. 12]
- **$a_P$ i randcellen**: $a_P=a_W+a_E-S_P=0+100+200=300$, ikke $200$. [Forelesning24.pdf, lysbilde 9]
- **Kilde i randcellen glemt**: med kilde blir $S_u=\frac{2kA}{\delta x}T_V+qA\delta x$. Begge leddene skal med. [Forelesning24.pdf, lysbilde 14]
- **«5+2 kontrollvolumer»**: randpunktene i koden er ikke celler. [26KontFebruar_IMAx3012_LF.pdf, s. 4]

## Past exam tasks
- **V2026-mai task 13**: skisse, $M$ og $\mathbf{b}$ fra tabellen, og en kodeendring. [26Kont_IMAx3012_LF.pdf, s. 10–12]
- **V2026-feb task 5**: EVM-kode med 5 KV, $T_V=100$, $T_H=500$ og $S=0$ (side 32). [26KontFebruar_IMAx3012_LF.pdf, s. 4]
- **Forelesning27 Oppgave 15**: $\mathbf{T}=(125,175,225,275)$. [Forelesning27.pdf, Løsning 15]

## Test yourself
**Q:** Eks. 3.12: plate med $k=0.5$, $A=1$, $q=10^6$ W/m³, $\delta x=0.004$ m. Hva er $kA/\delta x$, $2kA/\delta x$ og $qA\delta x$?
**A:** 125 W/K, 250 W/K og 4000 W. [Forelesning24.pdf, lysbilde 15]

**Q:** Hvorfor er feilen i Eks. 3.12 lik (4 °C) i alle nodene?
**A:** For en parabel er sentraldifferansen for $T''$ eksakt i de indre nodene. Feilen kommer fra randfluksen over $\delta x/2$ og forplanter seg uendret innover. Feilen går mot null som $\delta x^2$. [Forelesning24.pdf, lysbilde 17, 23. Delspørsmålene står i forelesningen uten fasit.]

**Q:** Kilden $S=1200x^2$ W/m³ på $[0,1]$ med fem celler. Hva er $S_u$ i celle 5 integrert, og hva er den med midtpunktregel?
**A:** $400(1^3-0.8^3)=195.2$ W integrert, og $194.4$ W med midtpunktregel. [Forelesning24.pdf, lysbilde 19]

**Q:** Hvordan ser randcellen ut for en isolert ende?
**A:** Ingen fluks inn eller ut, så $a_W=0$ og ingen randkilde. Cellen kobles bare til sin indre nabo. [Forelesning26.pdf, lysbilde «Et gjennomregnet tidssteg»]

## Sources
- [IMAX3012.pdf, s. 141–148]
- [Forelesning24.pdf, lysbilde 3–23]
- [26Kont_IMAx3012_LF.pdf, s. 10–12]
- [26KontFebruar_IMAx3012_LF.pdf, s. 4]
- [Forelesning27.pdf, Oppgave 15, Løsning 15]
- [Forelesning26.pdf, lysbilde «Et gjennomregnet tidssteg»]
