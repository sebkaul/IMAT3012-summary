---
slug: 34-evm-2d-og-tid
title: EVM videre – T-avhengig kilde, isolert rand, 2D (fem-punkt) og tidsavhengige problemer
topic: numeriske-metoder
exam_weight: medium
exam_weight_note: "Ingen av de fire settene har en egen oppgave om 2D-EVM, tidsavhengig EVM eller ribbe. Isolert rand og tidssteg-tankegangen er likevel direkte forlengelser av V2026-mai 13 og H2025 12, og kodestrukturen her (a-koeffisienter, Su/SP, eksplisitt/implisitt steg) er den samme som i eksamenskodene."
builds_on: [32-evm-prinsipp, 33-evm-1d-eksempler, 31-varmeligning-semidiskretisering]
used_in: [35-formelark]
sources: ["IMAX3012.pdf", "Forelesning25.pdf", "Forelesning26.pdf"]
---

## Pretest
**Q:** Hvordan behandles en isolert ende i EVM?
**A:** Fluksleddet på den siden strykes ($a_E=0$), og det kommer ikke noe randbidrag til $S_u$ eller $S_P$. [Forelesning25.pdf, lysbilde 8]

**Q:** Hvordan skrives sluket $-n^2(T_P-T_\infty)\delta x$ på formen $S_u+S_PT_P$?
**A:** $S_u=n^2\delta x\,T_\infty$ og $S_P=-n^2\delta x$. [Forelesning25.pdf, lysbilde 6]

**Q:** Hva er $a_P$ i 2D-EVM?
**A:** $a_P=a_W+a_E+a_S+a_N-S_P$. [IMAX3012.pdf, s. 150; Forelesning25.pdf, lysbilde 18]

## Mental model
Det samme maskineriet fra 1D-EVM, $a_PT_P=\sum a_{nb}T_{nb}+S_u$, tåler tre utvidelser. [Forelesning25.pdf, lysbilde 3, 18; Forelesning26.pdf, lysbilde 6] **(1) Kilde som avhenger av $T$:** er den lineær, deler du den i $S_u+S_PT_P$. Er den ikke-lineær, lineariserer du rundt siste estimat og itererer (Newton). [Forelesning25.pdf, lysbilde 6, 11–14] **(2) Isolert rand:** her er EVM *enklere* enn endelige differanser. Du stryker fluksleddet og trenger ingen fiktive punkter. [Forelesning25.pdf, lysbilde 8] **(3) 2D:** cellen får fire naboer ($W,E,N,S$) og fire flater, og du får fem-punkts stencilen. For $k\equiv1$ og $S\equiv0$ er systemet identisk med endelige differanser. [Forelesning25.pdf, lysbilde 16–19] **(4) Tid:** bruk fremoverdifferanse i tid og diskretiser høyresiden med EVM. Det eksplisitte skjemaet har den samme stabilitetsgrensen som før. Det implisitte er stabilt for alle $\delta t$, men krever en lineær løsning per steg. Begge bevarer totalmengden eksakt. [Forelesning26.pdf, lysbilde 4–7, 11, 13]

## Concepts and definitions
- **Ribbelikning (Eks. 3.13)**: $\frac{\partial}{\partial x}(kA\frac{\partial T}{\partial x})-hO(T-T_\infty)=0$. Med konstante $k,A$ blir den $T''-n^2(T-T_\infty)=0$, der $n^2=hO/(kA)$. [IMAX3012.pdf, s. 147–148; Forelesning25.pdf, lysbilde 4–5]
- **Analytisk løsning**: $\frac{T-T_\infty}{T_V-T_\infty}=\frac{\cosh(n(L-x))}{\cosh(nL)}$. [Forelesning25.pdf, lysbilde 5]
- **Sluk på standardform**: $S_u=n^2\delta x\,T_\infty$ og $S_P=-n^2\delta x$. $S_P<0$ betyr at sluket fjerner mer varme jo varmere cellen er. [Forelesning25.pdf, lysbilde 5–6]
- **Node 1 (Dirichlet) med sluk**: to bidrag til $S_P$ legges sammen, $S_P=-(n^2\delta x+2/\delta x)$ og $S_u=n^2\delta x\,T_\infty+\frac{2}{\delta x}T_V$. [Forelesning25.pdf, lysbilde 7]
- **Node 5 (isolert)**: $a_E=0$, og $S_u$, $S_P$ kommer bare fra sluket. Diagonalen blir derfor 10, ikke 15. [Forelesning25.pdf, lysbilde 8–9]
- **Ikke-lineær kilde**: $S(T)\approx\big[S(T^*)-S'(T^*)T^*\big]+S'(T^*)\,T$, der første ledd gir $S_u$ og $S'(T^*)$ gir $S_P$. Iterasjonen er: gjett $T^*$, regn ut $S_u$ og $S_P$, løs, sett $T^*\leftarrow T$ og gjenta. Konvergensen er kvadratisk (Newton). [Forelesning25.pdf, lysbilde 11, 13–14]
- **2D-notasjon**: noder $W,E,N,S$ og flater $w,e,n,s$. Flatearealene er $A_w=A_e=\delta y$ (ganger dybden) og $A_n=A_s=\delta x$. [IMAX3012.pdf, s. 149; Forelesning25.pdf, lysbilde 16–17]
- **2D-randceller**: sett koeffisienten på randsiden til null og legg randfluksen inn i $S_u$ og $S_P$. Hjørneceller har to render og får dermed to kuttede koblinger. [IMAX3012.pdf, s. 150; Forelesning25.pdf, lysbilde 20]
- **Tid, grunnform**: $T^{n+1}=T^n+\delta t\,(T^n_{xx}+T^n_{yy})$. Bare venstresiden tilhører $t_{n+1}$, så høyresiden kan diskretiseres med endelige differanser eller med EVM. [IMAX3012.pdf, s. 151; Forelesning26.pdf, lysbilde 4]
- **Eksplisitt EVM**: $T^{n+1}_P=T^n_P+\frac{\delta t}{|KV|}\big[a_WT^n_W+a_ET^n_E+a_ST^n_S+a_NT^n_N-a_PT^n_P\big]$. På et uniformt gitter er $\delta t\,a_W/|KV|=\delta t/\delta x^2$, altså samme skjema som endelige differanser. [Forelesning26.pdf, lysbilde 6]
- **Stabilitet og implisitt skjema**: det eksplisitte krever $\delta t(1/\delta x^2+1/\delta y^2)\le\tfrac12$. Det implisitte, med høyresiden på nivå $n+1$, er stabilt for alle $\delta t$. [Forelesning26.pdf, lysbilde 7]
- **Betingelsene**: initialbetingelsen brukes én gang for å fylle $T^0$. Randbetingelsene brukes i hvert tidssteg, med de samme modifiserte koeffisientene som i det stasjonære tilfellet. [Forelesning26.pdf, lysbilde 8]
- **Bevaringstest**: med isolerte render er $\sum_iT_i^{n+1}=\sum_iT_i^n$ eksakt, både eksplisitt og implisitt. Endelige differanser med fiktive punkter gir ikke dette automatisk. [Forelesning26.pdf, lysbilde 11–13]

## Visuals
- **Ribbe** · 1D-skisse [Forelesning25.pdf, lysbilde 4]
  - Fem celler med $T_V$ ved roten, varmetap til $T_\infty$ langs siden og isolert spiss.
- **Numerisk mot analytisk ribbe** · 2D-plott [Forelesning25.pdf, lysbilde 10]
  - Numerisk 64.22, 36.91, 26.50, 22.60, 21.30 mot analytisk 68.53, 37.87, 26.61, 22.54, 21.22. Avviket er størst ved roten (6.3 %).
- **2D-celle** · 2D-skisse [IMAX3012.pdf, s. 149, Figur 3.6; Forelesning25.pdf, lysbilde 16]
  - $P$ med $W$, $E$, $N$, $S$, flatene $w$, $e$, $n$, $s$ og avstandene $\delta x$, $\delta y$.
- **Fem-punkts stencil** · stensil [IMAX3012.pdf, s. 150, Figur 3.7; Forelesning25.pdf, lysbilde 19]
- **Varmepuls med isolerte ender** · stolpediagram over tid [Forelesning26.pdf, lysbilde 10–12]
  - $T^0=(0,0,4,0,0)$, $T^1=(0,1,2,1,0)$, $T^2=(0.25,1,1.5,1,0.25)$, med summen 4 på hvert nivå. Endelige differanser gir i stedet sum 4.5 ved $n=2$.
- **Interactive plot**: tidsutvikling av $T^0=(0,0,4,0,0)$ på fem celler med isolerte ender. Bryter mellom eksplisitt og implisitt EVM, slider $r=\delta t/\delta x^2\in[0.05,1]$ og en teller for antall steg. Vis $\sum T_i$, som alltid er 4. Den eksplisitte varianten blir ustabil for $r>\tfrac12$, mens den implisitte forblir stabil. Referanser: eksplisitt med $r=\tfrac14$ (to steg) og implisitt $T^1=(0.098,0.488,2.829,0.488,0.098)$. [Forelesning26.pdf, lysbilde 7, 9–13]

## Equations
### Ribbe, indre noder
$$a_W=a_E=\frac1{\delta x},\quad S_P=-n^2\delta x,\quad S_u=n^2\delta x\,T_\infty,\quad a_P=a_W+a_E-S_P$$
| Symbol | Meaning | Unit |
|---|---|---|
| $n^2=hO/(kA)$ | ribbeparameter | m⁻² |
| $h$ | varmeovergangskoeffisient | — (GAP) |
| $O$ | omkrets | m |
[Forelesning25.pdf, lysbilde 5–6]

### Linearisering av ikke-lineær kilde
$$S(T)\approx\underbrace{S(T^*)-\Big(\tfrac{\partial S}{\partial T}\Big)_{T^*}T^*}_{\to S_u}+\underbrace{\Big(\tfrac{\partial S}{\partial T}\Big)_{T^*}}_{\to S_P}T$$
[Forelesning25.pdf, lysbilde 11]

### 2D-EVM
$$a_PT_P=a_WT_W+a_ET_E+a_ST_S+a_NT_N+S_u$$
$$a_W=\frac{k_wA_w}{\delta x},\quad a_E=\frac{k_eA_e}{\delta x},\quad a_S=\frac{k_sA_s}{\delta y},\quad a_N=\frac{k_nA_n}{\delta y},\quad a_P=a_W+a_E+a_S+a_N-S_P$$
[IMAX3012.pdf, s. 150; Forelesning25.pdf, lysbilde 18]

### Eksplisitt og implisitt tidssteg
$$T^{n+1}_P=T^n_P+\frac{\delta t}{|KV|}\Big[\textstyle\sum_{nb}a_{nb}T^n_{nb}-a_PT^n_P\Big]\qquad\text{(implisitt: alle }T\text{ på nivå }n+1)$$
| Symbol | Meaning | Unit |
|---|---|---|
| $|KV|$ | cellevolum | — |
| $\delta t$ | tidssteg | — |
Stabilitet for eksplisitt: $\delta t\big(\tfrac1{\delta x^2}+\tfrac1{\delta y^2}\big)\le\tfrac12$. [Forelesning26.pdf, lysbilde 6–7]

### Kodeform (plate-eksempelet)
$$T^{n+1}=T^n+\frac{\delta t}{V}\big(S_u-KT^n\big),\qquad \Big(I+\frac{\delta t}{V}K\Big)T^{n+1}=T^n+\frac{\delta t}{V}S_u$$
Her er $K$ matrisen med $a_P$ (inkludert $-S_P$) på diagonalen og $-a_{nb}$ utenfor. [Forelesning26.pdf, lysbilde 18–20]

## Worked example
**Eks. 3.13, ribbe: $n^2=25$ m⁻², $L=1$ m, $T_V=100$ °C, $T_\infty=20$ °C, isolert spiss, 5 KV med $\delta x=0.2$** [IMAX3012.pdf, s. 147–148; Forelesning25.pdf, lysbilde 4–10]
1. Indre noder: $a_W=a_E=1/0.2=5$, $S_P=-25\cdot0.2=-5$, $S_u=5\cdot20=100$ og $a_P=15$.
2. Node 1: $a_W=0$, $a_E=5$, $S_P=-(5+10)=-15$, $S_u=100+10T_V=1100$ og $a_P=20$.
3. Node 5 (isolert): $a_W=5$, $a_E=0$, $S_P=-5$, $S_u=100$ og $a_P=10$.
4. Systemet er $\begin{bmatrix}20&-5&&&\\-5&15&-5&&\\&-5&15&-5&\\&&-5&15&-5\\&&&-5&10\end{bmatrix}\mathbf{T}=[1100,100,100,100,100]^T$.
5. Løsningen er $T=(64.22,\ 36.91,\ 26.50,\ 22.60,\ 21.30)$ mot analytisk $(68.53,\ 37.87,\ 26.61,\ 22.54,\ 21.22)$. Avviket er 6.3 % ved roten, der profilen er brattest.

Jeg har løst systemet og den analytiske løsningen på nytt, og fått de samme tallene.

> SOURCE ERROR: notatene s. 148 har tre feil.
> - Node 1 har $S_P=-2n^2\delta x-\frac2{\delta x}$. Riktig er $-n^2\delta x-\frac2{\delta x}=-15$, som tabellen deres selv bruker.
> - Likningen for node 5 skriver $\frac{T_P-T_V}{\delta x/2}$. Den skal være $\frac{T_P-T_W}{\delta x}$.
> - Siste rad i koeffisienttabellen er merket node «6», men skal være node 5.
>
> Tallene i løsningen er riktige. [IMAX3012.pdf, s. 148]

## Faded example
**Varmepuls: 5 like celler på $[0,1]$, $k=A=1$, isolerte ender, $T^0=(0,0,4,0,0)$, $r=\delta t/\delta x^2=\tfrac14$** [Forelesning26.pdf, lysbilde 9–13]
1. **(try)** Hvilke formler gjelder for indre celler og for endecellene? *Svar: indre celler: $T_i^{n+1}=T_i^n+r(T_{i-1}^n-2T_i^n+T_{i+1}^n)$. Endecellene: $T_1^{n+1}=T_1^n+r(T_2^n-T_1^n)$ og tilsvarende for $T_5$.*
2. **(try)** Ta ett steg. *Svar: $T^1=(0,1,2,1,0)$.*
3. **(try)** Ta ett steg til. *Svar: $T^2=(0.25,1,1.5,1,0.25)$, og summen er fortsatt 4.*
4. **(try)** Hva gir det implisitte skjemaet for $T^1$? *Svar: løs $\begin{bmatrix}1.25&-0.25&&&\\-0.25&1.5&-0.25&&\\&\ddots&\ddots&\ddots&\\&&&-0.25&1.25\end{bmatrix}T^1=T^0$, som gir $T^1=(0.098,0.488,2.829,0.488,0.098)$. Kolonnesummene er 1, så summen er bevart.*

## Exam traps
- **Diagonalen i den isolerte randcellen**: den er $a_W-S_P$ (10 i ribbeeksempelet), ikke $2a_W-S_P$. [Forelesning25.pdf, lysbilde 9]
- **To bidrag til $S_P$ i en Dirichlet-celle med sluk**: legg sammen $-n^2\delta x$ og $-2/\delta x$. [Forelesning25.pdf, lysbilde 7]
- **2D-flukser i feil retning**: n- og s-flatene bruker $\partial/\partial y$ og $\delta y$, ikke $\partial/\partial x$. [Forelesning25.pdf, lysbilde 17]
- **Eksplisitt skjema med for stor $\delta t$**: grensen er $\delta t(1/\delta x^2+1/\delta y^2)\le\tfrac12$, altså $r\le\tfrac14$ i 2D. [Forelesning26.pdf, lysbilde 7]
- **Hjørneceller**: de har to kuttede koblinger og to randbidrag. [Forelesning25.pdf, lysbilde 20]

> SOURCE ERROR: notatene s. 149 skriver $\Gamma_nA_n\big(\frac{\partial\phi}{\partial x}\big)_n$ og $\Gamma_sA_s\big(\frac{\partial\phi}{\partial x}\big)_s$. Det skal være $\partial\phi/\partial y$, som forelesningen og notatenes egen (3.57) med $\delta y_{PN}$ og $\delta y_{SP}$ viser. [IMAX3012.pdf, s. 149]

## Past exam tasks
- **Ingen direkte**: ingen av de fire settene har en 2D-EVM-oppgave eller en tidsavhengig EVM-oppgave. Nærmeste er V2026-mai 13 (1D-EVM-kode) og H2025 12 (eksplisitt tidssteg med endelige differanser), se side 31 og 33.

> GAP: notatenes A.8 «Sammendrag: Endelig volum metode» (s. 160) er ikke lest i sin helhet. Den behandles på side 35.

## Test yourself
**Q:** $S(T)=S_0-\beta T^2$. Hva blir $S_u$ og $S_P$ etter linearisering rundt $T^*$?
**A:** $S\approx S_0+\beta T^{*2}-2\beta T^*T$, så $S_u=(S_0+\beta T^{*2})\cdot$ volum og $S_P=-2\beta T^*\cdot$ volum. Med volum 0.2 blir det $S_u=(1000+0.1T^{*2})\cdot0.2$ og $S_P=-0.04T^*$. [Forelesning25.pdf, lysbilde 12–13]

**Q:** Hvorfor er runde 1 i iterasjonen lik løsningen uten avkjøling når $T^*=0$?
**A:** Med $T^*=0$ er $S_P=0$ og $S_u=S_0\cdot$ volum, så sluket forsvinner. [Forelesning25.pdf, lysbilde 14]

**Q:** Når gir 2D-EVM og endelige differanser samme system?
**A:** Når $k\equiv1$ og $S\equiv0$ på et uniformt gitter. Da er begge fem-punkts stencilen. [Forelesning25.pdf, lysbilde 19; Forelesning26.pdf, lysbilde 6]

**Q:** Hva er fordelen og ulempen med implisitt tidssteg?
**A:** Det er stabilt for alle $\delta t$, men hvert steg krever at du løser et lineært system. [Forelesning26.pdf, lysbilde 7, 13]

**Q:** I platekoden, hva gjør `K[P,P] -= SP`?
**A:** Den legger kildeleddet $-S_P$ (tapet) inn på diagonalen, slik at $a_P=\sum a_{nb}-S_P$. [Forelesning26.pdf, lysbilde 18]

## Sources
- [IMAX3012.pdf, s. 147–152]
- [Forelesning25.pdf, lysbilde 3–20]
- [Forelesning26.pdf, lysbilde 3–21]
