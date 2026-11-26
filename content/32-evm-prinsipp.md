---
slug: 32-evm-prinsipp
title: Endeligvolum-metoden (EVM) – prinsipp, notasjon og den diskretiserte likningen
topic: numeriske-metoder
exam_weight: high
exam_weight_note: "EVM er med i tre av fire sett. V2026-feb 5 er flervalg der du leser EVM-kode (antall KV, randverdier, kilde). V2026-mai 13 er langsvar om EVM-stav (side 33). Repetisjonsoppgave 15 i Forelesning27 er også EVM. Denne siden gir prinsippet og aP-likningen som alt annet bygger på."
builds_on: [21-fluks-2d, 22-greens-teorem, 24-divergenssetningen, 28-varmeligningen-bevaringslov, 29-differanseformler-dirichlet]
used_in: [33-evm-1d-eksempler, 34-evm-2d-og-tid, 35-formelark]
sources: ["IMAX3012.pdf", "Forelsening23.pdf", "26KontFebruar_IMAx3012_LF.pdf", "26KontFebruar_IMAx3012.pdf", "Forelesning27.pdf"]
---

## Pretest
**Q:** Hvilket teorem er det sentrale trinnet i EVM?
**A:** Divergenssetningen. Den gjør volumintegralet av $\operatorname{div}(\Gamma\nabla\phi)$ om til fluks gjennom celleoverflaten. [IMAX3012.pdf, s. 138; Forelsening23.pdf, lysbilde 6]

**Q:** Hva er $a_W$, $a_E$ og $a_P$ i 1D?
**A:** $a_W=\Gamma_wA/\delta x_{WP}$, $a_E=\Gamma_eA/\delta x_{PE}$ og $a_P=a_W+a_E-S_P$. [IMAX3012.pdf, s. 141; Forelsening23.pdf, lysbilde 16]

**Q:** Hva er den store fordelen med EVM sammenlignet med endelige differanser?
**A:** Bevaring er innebygd. Fluksen over en flate regnes ut én gang og brukes med motsatt fortegn i de to cellene som deler flaten. [Forelsening23.pdf, lysbilde 17, 20]

## Mental model
Endelige differanser approksimerer likningen punkt for punkt. EVM går tilbake til bevaringsloven i integralform og krever at den holder **eksakt over hver celle**. [Forelsening23.pdf, lysbilde 3] Du integrerer $\operatorname{div}(\Gamma\nabla\phi)+S=0$ over et kontrollvolum, og divergenssetningen gjør det om til netto diffusiv fluks ut gjennom overflaten pluss produksjon inni, lik null. [IMAX3012.pdf, s. 138; Forelsening23.pdf, lysbilde 6] I 1D med en boksformet celle bidrar bare øst- og vestflaten, så balansen blir: fluks ut øst − fluks inn vest + kilde = 0. [Forelsening23.pdf, lysbilde 7, 14] For å regne ut fluksene antar du lineær variasjon mellom nodene (sentral differensiering). Det gir $a_P\phi_P=a_W\phi_W+a_E\phi_E+S_u$, én likning per celle, og et tridiagonalt system. [Forelsening23.pdf, lysbilde 15–16, 19] Fordi den samme flatefluksen inngår med $+$ i én celle og $-$ i nabocellen, kansellerer de indre bidragene når du summerer alle cellene. Den globale balansen holder derfor eksakt, uansett hvor grovt gitteret er. [Forelsening23.pdf, lysbilde 20]

## Concepts and definitions
- **Generell transportlikning**: $\frac{\partial(\rho\phi)}{\partial t}+\operatorname{div}(\rho\phi\mathbf{u})=\operatorname{div}(\Gamma\nabla\phi)+S_\phi$. Den sier: vekstrate + netto strømning ut = vekst fra diffusjon + vekst fra kilder. [IMAX3012.pdf, s. 137; Forelsening23.pdf, lysbilde 4]
- **Stasjonær ren diffusjon**: fjern de to leddene til venstre, så står du igjen med $\operatorname{div}(\Gamma\nabla\phi)+S_\phi=0$. [IMAX3012.pdf, s. 138; Forelsening23.pdf, lysbilde 5]
- **Kontrollvolum (KV)**: en delmengde av rommet med overflate og utadrettet normal $\hat{\mathbf{n}}$, vanligvis en boks. Delene er volumer, ikke punkter. Notatene snakker om volum også i 1D og 2D. [IMAX3012.pdf, s. 138; Forelsening23.pdf, lysbilde 5–6]
- **Notasjon**: store bokstaver $W$, $P$, $E$ er noder, og små bokstaver $w$, $e$ er celleflater. Avstandene heter $\delta x_{WP}$, $\delta x_{PE}$, $\delta x_{wP}$ og $\delta x_{Pe}$, og cellebredden er $\delta x=\delta x_{we}$. [IMAX3012.pdf, s. 139–140; Forelsening23.pdf, lysbilde 10]
- **Steg 1, rutenett**: (a) plasser noder mellom $V$ og $H$, (b) legg flatene midt mellom nabonodene, (c) fordel nodene slik at randene faller på celleflater. [IMAX3012.pdf, s. 139; Forelsening23.pdf, lysbilde 11]
- **Noder først eller flater først**: på et uniformt gitter er de to like. På et ujevnt gitter ligger noden midt i cellen bare når $x_W+x_E=2x_P$. Alle eksemplene i notatene er uniforme. [Forelsening23.pdf, lysbilde 12–13]
- **Steg 2, integrer over KV**: $(\Gamma A\,\partial_x\phi)_e-(\Gamma A\,\partial_x\phi)_w+\tilde S=0$. Her er $A$ flatearealet og $\tilde S$ middelverdien av $S$ ganget med volumet. [IMAX3012.pdf, s. 140; Forelsening23.pdf, lysbilde 14]
- **Sentral differensiering**: på uniformt gitter er $\Gamma_e=\frac{\Gamma_P+\Gamma_E}{2}$. Fluksene blir $\Gamma_eA_e\frac{\phi_E-\phi_P}{\delta x_{PE}}$ og $\Gamma_wA_w\frac{\phi_P-\phi_W}{\delta x_{WP}}$. Kilden lineariseres som $\tilde S=S_u+S_P\phi_P$. [IMAX3012.pdf, s. 140; Forelsening23.pdf, lysbilde 15]
- **Steg 3**: sett opp $a_P\phi_P=a_W\phi_W+a_E\phi_E+S_u$ i hver node. Celler ved randen modifiseres (side 33), og resultatet er et tridiagonalt system. [Forelsening23.pdf, lysbilde 17, 19]
- **Teleskopsum**: $\sum_j(F_{e,j}-F_{w,j})=\sum_j\tilde S_j$ gir $F_{e,N}-F_{w,1}=\sum_j\tilde S_j$. [Forelsening23.pdf, lysbilde 20]
- **FDM og EVM sammenlignet**:

  | | FDM | EVM |
  |---|---|---|
  | Utgangspunkt | Taylor | bevaringslov over celle |
  | Ukjente | punktverdier | celleverdier |
  | Rand | på gitterpunkt | på celleflate |
  | Bevaring | ikke garantert | eksakt |
  | Geometri | helst uniform | vilkårlige celler |

  [Forelsening23.pdf, lysbilde 22]

## Visuals
- **Kontrollvolum med normal** · 3D-skisse [IMAX3012.pdf, s. 138, Figur 3.1; Forelsening23.pdf, lysbilde 5]
  - En boks KV med $\hat{\mathbf{n}}$ ut. I 1D bidrar bare flatene med $\pm\mathbf{i}$, og de fire andre flatene gir null.
- **Noder, flater og celler** · 1D-skisse [IMAX3012.pdf, s. 139, Figur 3.2–3.3; Forelsening23.pdf, lysbilde 9–10]
  - $V$ og $H$ på celleflater, nodene $W$, $P$, $E$ i cellene, flatene $w$ og $e$ midt mellom nodene, og avstandene $\delta x_{WP}$, $\delta x_{PE}$, $\delta x_{we}$.
- **Teleskopsum** · 1D-diagram [Forelsening23.pdf, lysbilde 20]
  - Celler på rad. Hver indre flate har $+F$ til venstre og $-F$ til høyre, og bare $F_{e,N}$ og $F_{w,1}$ står igjen.
- **Tridiagonal struktur** · matrisediagram [Forelsening23.pdf, lysbilde 19]
  - $a_{P,i}$ på diagonalen og $-a_{W,i}$, $-a_{E,i}$ ved siden av. Første og siste rad er ikke trivielle.
- **Interactive plot**: ujevnt gitter fra forelesningen med noder i $x=0,\ 0.2,\ 0.6,\ 0.8,\ 1$, $\phi_0=0$, $\phi_4=10$, $\Gamma=A=1$ og ingen kilde. Slidere flytter de tre indre nodene innenfor $(0,1)$. Vis $a_W$, $a_E$ og $a_P$ for hver celle, løsningen $\phi_i$ og fluksen $\Gamma A\Delta\phi/\delta x$ gjennom hver flate. Fluksen er konstant lik 10, og $\phi_i=10x_i$ for alle nodeplasseringer. [Oppsett: Forelsening23.pdf, lysbilde 18, 21. Verdiene er regnet ut her, se faded example.]

## Equations
### Integrert balanse over KV (3.38)
$$\iint_{\partial KV}\hat{\mathbf{n}}\cdot(\Gamma\nabla\phi)\,dS+\iiint_{KV}S_\phi\,dV=0$$
| Symbol | Meaning | Unit |
|---|---|---|
| $\phi$ | transportert størrelse | — |
| $\Gamma$ | diffusjonskoeffisient | — |
| $S_\phi$ | kilde | — |
> GAP: notatene gir ingen generelle enheter i EVM-avsnittet.

[IMAX3012.pdf, s. 138; Forelsening23.pdf, lysbilde 6]

### 1D-balanse (3.40)
$$\Big(\Gamma A\frac{\partial\phi}{\partial x}\Big)_e-\Big(\Gamma A\frac{\partial\phi}{\partial x}\Big)_w+\tilde S=0$$
[IMAX3012.pdf, s. 140; Forelsening23.pdf, lysbilde 14]

### Diskretisert likning
$$a_P\phi_P=a_W\phi_W+a_E\phi_E+S_u,\qquad a_W=\frac{\Gamma_wA}{\delta x_{WP}},\quad a_E=\frac{\Gamma_eA}{\delta x_{PE}},\quad a_P=a_W+a_E-S_P$$
| Symbol | Meaning | Unit |
|---|---|---|
| $S_u,\ S_P$ | lineær kilde: $\tilde S=S_u+S_P\phi_P$ | — |
[IMAX3012.pdf, s. 140–141; Forelsening23.pdf, lysbilde 16]

## Worked example
**V2026-feb oppgave 5: les EVM-koden for $\frac{d}{dx}(k\frac{d\phi}{dx})+S=0$** [26KontFebruar_IMAx3012.pdf, s. 4; 26KontFebruar_IMAx3012_LF.pdf, s. 4]

Koden har `m=5`, `x=np.random.rand(m+2)*0.5`, sortert, med `x[0]=0` og `x[-1]=0.5`. Videre er `kA=10`, `dx=x[1:]-x[:-1]`, `a=100`, `b=500`. Matrisen `L` bygges av `1/dx`-diagonaler, og `F[0]=kA/dx[0]*a`, `F[-1]=kA/dx[-1]*b`.
1. Rutenett: $m+2=7$ punkter, der første og siste settes til randene 0 og 0.5. Det gir 5 indre noder, altså **5 kontrollvolumer**, ikke 5+2.
2. $dx$ avhenger av nodeplasseringen og er ikke konstant 0.1. `kA=10` betyr $k\cdot A=10$, så $k=10$ bare hvis $A=1$, og det vet vi ikke.
3. Randverdiene kommer inn via `F[0]` og `F[-1]` med `a=100` og `b=500`, så $T_V=100$ og $T_H=500$.
4. `F` er null for de indre nodene, så $S=0$.
5. Svaret er **5 kontrollvolumer, $T_V=100$, $T_H=500$, $S=0$**.

> SOURCE ERROR: LF lister alternativ d) som «$T_V=100$, $T_H=100$, $S=kA\cdot dx$». Selve eksamen har $T_H=500$ i det alternativet. Det endrer ikke svaret. [26KontFebruar_IMAx3012_LF.pdf, s. 4; 26KontFebruar_IMAx3012.pdf, s. 4]

## Faded example
**Ujevnt gitter: noder i $x=0,\ 0.2,\ 0.6,\ 0.8,\ 1.0$, $\phi_0=0$, $\phi_4=10$, $\Gamma=A=1$, ingen kilde. Finn $\phi_1,\phi_2,\phi_3$.** [Forelsening23.pdf, lysbilde 18–19, 21. Oppgaven er uten fasit; svarene er regnet ut her og kontrollert ved innsetting.]
1. **(try)** Hva er $\delta x_{WP}$ og $\delta x_{PE}$ for hver indre node? *Svar: node 1 har 0.2 og 0.4, node 2 har 0.4 og 0.2, node 3 har 0.2 og 0.2.*
2. **(try)** Regn ut $a_W$, $a_E$ og $a_P$. *Svar: node 1 har $(5,\ 2.5,\ 7.5)$, node 2 har $(2.5,\ 5,\ 7.5)$, node 3 har $(5,\ 5,\ 10)$.*
3. **(try)** Sett opp systemet. *Svar: $7.5\phi_1=2.5\phi_2$, $7.5\phi_2=2.5\phi_1+5\phi_3$, $10\phi_3=5\phi_2+50$.*
4. **(try)** Løs og regn ut fluksene. *Svar: $\phi=(2,\ 6,\ 8)$, altså $10x$, som er eksakt. Fluksen er $10$ gjennom alle fire flatene, slik bevaring krever.*

## Exam traps
- **Antall kontrollvolumer**: randnodene er ikke egne KV. 5 indre noder betyr 5 KV, ikke 5+2. [26KontFebruar_IMAx3012_LF.pdf, s. 4]
- **$kA$ er ikke $k$**: koden lagrer produktet $k\cdot A$. [26KontFebruar_IMAx3012_LF.pdf, s. 4]
- **$a_W$ og $a_E$ bruker nodeavstand, ikke cellebredde**: $a_W=\Gamma A/\delta x_{WP}$. På et ujevnt gitter er $\delta x_{WP}\neq\delta x_{we}$. [Forelsening23.pdf, lysbilde 16, 23]
- **Fortegnet på $S_P$**: $a_P=a_W+a_E-S_P$. Med $S_P<0$, for eksempel $S=-\alpha(\phi-\phi_\infty)$, blir $a_P$ større, og det er bra for løsbarheten. [Forelsening23.pdf, lysbilde 24]
- **Randverdien sitter ikke i en node**: i EVM ligger randen på en celleflate, en halv celle fra randnoden. Det krever egen behandling (side 33). [Forelsening23.pdf, lysbilde 11]

## Past exam tasks
- **V2026-feb task 5**: les EVM-kode. Svar: 5 KV, $T_V=100$, $T_H=500$, $S=0$. [26KontFebruar_IMAx3012_LF.pdf, s. 4]
- **V2026-mai task 13**: EVM-stav (langsvar), se side 33.
- **Forelesning27, Oppgave 15**: EVM med fire celler, se side 33. [Forelesning27.pdf, Løsning 15]

## Test yourself
**Q:** Tre like celler med $\Gamma=A=\delta x=1$ og ingen kilde. Midtcellen har $\phi_W=0$ og $\phi_E=6$. Hva er $\phi_P$, og er fluksene like?
**A:** $a_W=a_E=1$ og $a_P=2$ gir $\phi_P=3$. Fluksen er $3$ gjennom begge flatene, som den skal være uten kilde. [Forelsening23.pdf, lysbilde 23. Uten fasit, regnet ut fra formlene.]

**Q:** Hva blir $S_u$ og $S_P$ for en konstant kilde $S=q$ i en celle med volum $\Delta V$?
**A:** $S_u=q\,\Delta V$ og $S_P=0$, fordi $\tilde S$ er middelverdien av $S$ ganget med volumet. [Forelsening23.pdf, lysbilde 14–15, 24. Utledet fra definisjonen.]

**Q:** Hvorfor er den globale balansen eksakt i EVM også på grove gitter?
**A:** Hver indre flatefluks inngår med $+F$ og $-F$ i de to nabocellene, så summen teleskoperer. [Forelsening23.pdf, lysbilde 20]

**Q:** Hvilke flater bidrar i 1D når cellen er en boks og $\phi=\phi(x)$?
**A:** Bare øst- og vestflaten. På de andre er $\hat{\mathbf{n}}\cdot\Gamma\nabla\phi=\pm\Gamma\,\partial_y\phi$ eller $\pm\Gamma\,\partial_z\phi=0$. [Forelsening23.pdf, lysbilde 7]

## Sources
- [IMAX3012.pdf, s. 137–141]
- [Forelsening23.pdf, lysbilde 3–25]
- [26KontFebruar_IMAx3012.pdf, s. 4]
- [26KontFebruar_IMAx3012_LF.pdf, s. 4]
