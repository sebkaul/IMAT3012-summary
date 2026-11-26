---
slug: 28-varmeligningen-bevaringslov
title: Varmeligningen fra en bevaringslov – energibalanse, Fourier, konveksjon, dimensjonsløs form
topic: pde
exam_weight: high
exam_weight_note: "Langsvar oppgave 10 (utfylling, 9 poeng) på H2025 og V2026-feb, og oppgave 14 på Prøve 2025. Samme oppskrift hver gang: balanse → Gauss → vilkårlig Ω0 → PDE → Robin/Neumann. V2026-mai 10 (Maxwell) følger samme utfyllingsformat."
builds_on: [24-divergenssetningen, 26-pde-typer-og-klassifisering, 27-initial-og-randbetingelser]
used_in: [31-varmeligning-semidiskretisering, 32-evm-prinsipp, 33-evm-1d-eksempler]
sources: ["IMAX3012.pdf", "Forelesning20.pdf", "Høst2025_IMAA3012_LF.pdf", "26KontFebruar_IMAx3012_LF.pdf", "25Prove_IMAx3012_LF.pdf", "Forelesning27.pdf"]
---

## Pretest
**Q:** Hvilket teorem gjør $-\iint_{\Gamma_0}\mathbf{J}\cdot d\mathbf{S}$ om til et volumintegral?
**A:** Gauss' teorem (divergenssetningen). [Høst2025_IMAA3012_LF.pdf, s. 6; IMAX3012.pdf, s. 126]

**Q:** Hvorfor kan du gå fra $\iiint_{\Omega_0}(\dots)\,dV=0$ til at integranden er lik $0$?
**A:** $\Omega_0$ er vilkårlig. Var integranden for eksempel positiv i et punkt, ville den ved kontinuitet vært positiv i en liten kule rundt punktet, og integralet over den kula ville vært positivt. [Forelesning20.pdf, lysbilde 8; Forelesning27.pdf, Løsning 9]

**Q:** Hva sier Fouriers lov?
**A:** $\mathbf{J}_d=-\lambda\nabla\vartheta$: varme ledes motsatt vei av temperaturgradienten. [IMAX3012.pdf, s. 127; Forelesning20.pdf, lysbilde 10]

## Mental model
Oppskriften har to deler: en **bevaringslov** (energi, masse eller bevegelsesmengde er bevart) og **grunnleggende relasjoner** (hvordan materialet oppfører seg). [IMAX3012.pdf, s. 126; Forelesning20.pdf, lysbilde 3] Først skriver du balansen for et vilkårlig kontrollvolum $\Omega_0$: endring av energi = inn gjennom randen + produsert inni. Minustegnet foran fluksintegralet kommer av at $\hat{\mathbf{n}}$ peker ut. [Forelesning20.pdf, lysbilde 4–6] Gauss gjør randintegralet om til et volumintegral, og argumentet om vilkårlig $\Omega_0$ gir den punktvise PDE-en $\partial_te+\operatorname{div}\mathbf{J}=p$. [IMAX3012.pdf, s. 126; Forelesning20.pdf, lysbilde 7–8] Den har to ukjente, $e$ og $\mathbf{J}$. De knyttes til temperaturen gjennom $e=e_0+\sigma\vartheta$, Fourier og konveksjon $\mathbf{v}e$, og da kommer varmeligningen med konveksjon ut. [Forelesning20.pdf, lysbilde 9–12] Den samme veien gir konveksjon–diffusjon for konsentrasjon og kontinuitetslikningen for masse. Bytt «varme» med «stoff», og regnestykket er det samme. [Forelesning20.pdf, lysbilde 8, 22; 25Prove_IMAx3012_LF.pdf, s. 29–32]

## Concepts and definitions
- **Energiprinsippet**: endringen per tidsenhet av total energi i $\Omega_0$ er lik varmeinnstrømningen gjennom $\Gamma_0$ pluss varmeeffekten fra kilder i $\Omega_0$. [IMAX3012.pdf, s. 126; Forelesning20.pdf, lysbilde 4]
- **Størrelsene** [IMAX3012.pdf, s. 126; Forelesning20.pdf, lysbilde 5]:
  - $e$ er indre energitetthet [J/m³].
  - $\iiint e\,dV$ er total varmemengde [J].
  - $\mathbf{J}$ er varmeflukstetthet [J/(m²s)].
  - $\iint_{\Gamma_0}\mathbf{J}\cdot d\mathbf{S}$ er netto varmeutstrøm [J/s].
  - $p$ er effekt fra kilder [J/(m³s)].
- **Tolkning av $\iiint_{\Omega_0}\nabla\cdot\mathbf{J}\,dV$**: netto fluks ut av kontrollvolumet. [Høst2025_IMAA3012_LF.pdf, s. 6]
- **Lokaliseringsargumentet**: er $g$ kontinuerlig og $\iiint_{\Omega_0}g\,dV=0$ for alle $\Omega_0$, så er $g\equiv0$. Anta at $g(P)>0$ og velg $\Omega_0=B_\varepsilon(P)$ for å få en motsigelse. [Forelesning20.pdf, lysbilde 8]
- **Grunnleggende relasjon 1 (Def. 3.5)**: $e=e_0+\sigma(T-T_0)=e_0+\sigma\vartheta$. Her er $\sigma=\rho c$ [J/(m³K)] varmekapasitet per volum, $\rho$ [kg/m³] massetetthet og $c$ [J/(kgK)] spesifikk varmekapasitet. [IMAX3012.pdf, s. 127; Forelesning20.pdf, lysbilde 9]
- **Fouriers lov (Def. 3.6)**: $\mathbf{J}_d=-\lambda\nabla\vartheta$, der $\lambda$ [J/(m·K·s)] er varmeledningsevne og $d$ står for diffusjon. [IMAX3012.pdf, s. 127; Forelesning20.pdf, lysbilde 10]
- **Konveksjon**: $\mathbf{J}_c=\mathbf{v}e$, der $\mathbf{v}$ [m/s] er konvektiv hastighet. Totalt er $\mathbf{J}=-\lambda\nabla\vartheta+\mathbf{v}e$. Ledning flytter energi uten at materialet beveger seg, mens konveksjon flytter energi ved å flytte materialet. [IMAX3012.pdf, s. 127; Forelesning20.pdf, lysbilde 11]
- **Rand og initialtilstand**: initialbetingelsen er $\vartheta(\cdot,0)=\vartheta_i$. Randen modelleres med $\mathbf{J}\cdot\hat{\mathbf{n}}=\kappa(\vartheta-\vartheta_a)$, som gir Robin når $\mathbf{v}\cdot\hat{\mathbf{n}}=0$. Grensetilfellene er $\kappa=0$ (Neumann, isolert) og $\kappa\to\infty$ (Dirichlet, perfekt kontakt). [IMAX3012.pdf, s. 127–128; Forelesning20.pdf, lysbilde 14–16]
- **Dimensjonsløs form**: skaler med $L,\tau,\vartheta_f,\sigma_f,\lambda_f,v_f$ og del på $\lambda_f\vartheta_f/L^2$. Med $\tau=L^2\sigma_f/\lambda_f$ blir $D=1$. To tall gjenstår:
  - Péclet $\mathrm{Pe}=v_f\sigma_fL/\lambda_f$ måler konveksjon mot konduksjon.
  - Biot $\mathrm{Bi}=L\kappa_f/\lambda_f$ måler varmeovergang ved randen mot ledning inni.
  [IMAX3012.pdf, s. 128; Forelesning20.pdf, lysbilde 17–19]
- **Forenklede modeller**: konstante koeffisienter med $b=0$ og $c=0$ gir $u_t-\Delta u=f$. Når $t\to\infty$ (stasjonært) får du Poisson $-\Delta v=f$, og uten kilde Laplace $\Delta v=0$. [Forelesning20.pdf, lysbilde 20]
- **Ikke-lineær likning**: når $a=a(u)$, lineariserer du med Newton: $u^{k+1}=u^k+v^k$, der $v^k$ løser en lineær likning. [Forelesning20.pdf, lysbilde 21]

## Visuals
- **Kontrollvolum** · 3D-skisse [Forelesning20.pdf, lysbilde 4]
  - $\Omega$ med randen $\Gamma$, et lite $\Omega_0$ med rand $\Gamma_0$, $\hat{\mathbf{n}}$ ut og $\mathbf{J}$-piler gjennom $\Gamma_0$.
- **Utledningskjede** · flytskjema [Forelesning20.pdf, lysbilde 6–8, 12]
  - Integralbalanse → (Gauss) → $\iiint(\partial_te+\operatorname{div}\mathbf{J}-p)\,dV=0$ → (vilkårlig $\Omega_0$) → $\partial_te+\operatorname{div}\mathbf{J}=p$ → ($e=e_0+\sigma\vartheta$, $\mathbf{J}=-\lambda\nabla\vartheta+\mathbf{v}e$) → varmeligning med konveksjon.
- **Fourier** · 1D-skisse [Forelesning20.pdf, lysbilde 10]
  - Varm side og kald side, med $\nabla\vartheta$ mot varm og $\mathbf{J}_d$ mot kald.
- **Robin mellom to ytterpunkter** · skala [Forelesning20.pdf, lysbilde 16]
  - $\kappa=0$ (Neumann) ← $0<\kappa<\infty$ (Robin) → $\kappa\to\infty$ (Dirichlet).
- **Modellhierarki** · tre [Forelesning20.pdf, lysbilde 20]
  - Generell likning → varmeligning → Poisson → Laplace.
- **Interactive plot**: kalkulator for $\mathrm{Pe}=v_f\sigma_fL/\lambda_f$ og $\mathrm{Bi}=L\kappa_f/\lambda_f$, med slidere i log-skala:
  - $L\in[10^{-3},10]$ m
  - $v_f\in[0,1]$ m/s
  - $\sigma_f\in[10^5,10^7]$ J/(m³K)
  - $\lambda_f\in[0.01,500]$ J/(m·K·s)
  - $\kappa_f\in[0,10^3]$ J/(m²sK)

  Vis hvilket ledd som dominerer og hvilken randbetingelse Robin nærmer seg. Formlene er fra forelesningen. Intervallene er GAP: materialet gir ingen tallverdier for disse størrelsene, så de er valgt for visualiseringen. [Forelesning20.pdf, lysbilde 19, 23]

## Equations
### Energibalanse (integralform)
$$\frac{d}{dt}\iiint_{\Omega_0}e\,dV=-\iint_{\Gamma_0}\mathbf{J}\cdot d\mathbf{S}+\iiint_{\Omega_0}p\,dV$$
| Symbol | Meaning | Unit |
|---|---|---|
| $e$ | indre energitetthet | J/m³ |
| $\mathbf{J}$ | varmeflukstetthet | J/(m²s) |
| $p$ | effekt fra kilder | J/(m³s) |
[IMAX3012.pdf, s. 126; Forelesning20.pdf, lysbilde 6]

### Bevaringslov på differensialform (3.23)
$$\frac{\partial e}{\partial t}+\operatorname{div}\mathbf{J}=p\quad\text{i }\Omega,\ t>0$$
[IMAX3012.pdf, s. 126; Forelesning20.pdf, lysbilde 7]

### Grunnleggende relasjoner
$$e=e_0+\sigma\vartheta,\qquad \mathbf{J}=-\lambda\nabla\vartheta+\mathbf{v}e$$
| Symbol | Meaning | Unit |
|---|---|---|
| $\vartheta=T-T_0$ | temperatur relativt til referanse | K |
| $\sigma=\rho c$ | varmekapasitet per volum | J/(m³K) |
| $\lambda$ | varmeledningsevne | J/(m·K·s) |
| $\mathbf{v}$ | konvektiv hastighet | m/s |
[IMAX3012.pdf, s. 127, (3.24)–(3.26)]

### Varmeligningen med konveksjon (3.27)
$$\sigma\frac{\partial\vartheta}{\partial t}-\operatorname{div}(\lambda\nabla\vartheta)+\operatorname{div}(\sigma\mathbf{v}\vartheta)=q,\qquad q=p-\operatorname{div}(\mathbf{v}e_0)$$
[IMAX3012.pdf, s. 127; Forelesning20.pdf, lysbilde 12]

### Robin-rand (3.29)
$$\lambda\frac{\partial\vartheta}{\partial\hat{\mathbf{n}}}+\kappa(\vartheta-\vartheta_a)=0\ \text{på }\Gamma$$
| Symbol | Meaning | Unit |
|---|---|---|
| $\kappa$ | varmeovergangskoeffisient | J/(m²sK) |
| $\vartheta_a$ | omgivelsestemperatur | K |
[IMAX3012.pdf, s. 128; Forelesning20.pdf, lysbilde 15]

### Dimensjonsløs form
$$D\frac{\partial u}{\partial t}-\operatorname{div}(a\nabla u)+\mathbf{b}\cdot\nabla u+cu=f,\quad c=\operatorname{div}\mathbf{b}$$
$$D=\frac{L^2\sigma_f}{\tau\lambda_f}\frac{\sigma}{\sigma_f},\quad a=\frac{\lambda}{\lambda_f},\quad \mathbf{b}=\frac{L\sigma\mathbf{v}}{\lambda_f},\quad f=\frac{L^2}{\lambda_f\vartheta_f}q$$
[Forelesning20.pdf, lysbilde 18]
> SOURCE ERROR: notatene skriver $\mathbf{b}=\frac{\vartheta_f\sigma_fL}{\lambda_f}\frac{\sigma}{\sigma_f}\frac{\mathbf{v}}{v_f}$, altså med en ekstra faktor $\vartheta_f$ og en $1/v_f$ som ikke henger sammen med resten. Når du deler $\operatorname{div}(\sigma\mathbf{v}\vartheta)$ på $\lambda_f\vartheta_f/L^2$, forsvinner $\vartheta_f$. Forelesningens versjon, $\mathbf{b}=L\sigma\mathbf{v}/\lambda_f=\mathrm{Pe}\cdot\sigma\mathbf{v}/(\sigma_fv_f)$, er riktig. [IMAX3012.pdf, s. 128]

## Worked example
**H2025 oppgave 10: utledning av varmelikningen (utfylling)** [Høst2025_IMAA3012_LF.pdf, s. 6–7]
1. Start med balansen $\frac{d}{dt}\iiint_{\Omega_0}e\,dV=-\iint_{\Gamma_0}\mathbf{J}\cdot d\mathbf{S}+\iiint_{\Omega_0}p\,dV$.
2. **Gauss' teorem (divergensteoremet)** gir $\iiint_{\Omega_0}\big(\tfrac{\partial e}{\partial t}+\nabla\cdot\mathbf{J}-p\big)\,dV=0$.
3. $\iiint_{\Omega_0}\nabla\cdot\mathbf{J}\,dV$ tolkes som **netto fluks ut av kontrollvolumet**.
4. $\Omega_0$ er **vilkårlig**, så $\partial_te+\nabla\cdot\mathbf{J}=p$ i $\Omega$.
5. Homogent og isotropt materiale gir $\partial_t\vartheta-\lambda\nabla^2\vartheta+\nabla\cdot(\vartheta\mathbf{v})=q$. Alle ledd har enhet K s⁻¹.
6. Ingen materialstrøm gjennom $\Gamma$ gir **Robinbetingelsen** $k\,\partial\vartheta/\partial\hat{\mathbf{n}}+h(\vartheta-\vartheta_a)=0$. Med $h=0$ blir det en **Neumannbetingelse**. Alle ledd har enhet W m⁻².

## Faded example
**Prøve 2025 oppgave 14: konveksjon–diffusjon som bevaringslov** [25Prove_IMAx3012_LF.pdf, s. 29–32]
1. **(try)** Hva er integranden i «total mengde stoff» $\iiint_{\Omega_0}\text{Int}\,dV$? *Svar: $\text{Int}=c$, fordi konsentrasjon ganger volum gir mengde.*
2. **(try)** Hvilke to ting brukes for å gå til differensialform? *Svar: at $\Omega_0$ er **vilkårlig**, og **divergenssetningen (Gauss' teorem)**.*
3. **(try)** Sett inn $\mathbf{j}_c=\mathbf{v}c$ og $\mathbf{j}_d=-\delta\nabla c$. *Svar: $\partial_tc-\nabla\cdot(\delta\nabla c)+\nabla\cdot(\mathbf{v}c)=r$ i $\Omega$.*
4. **(try)** Randen: «hastighet som er ___ med $c-c_a$», hva er $\mathbf{v}\cdot\hat{\mathbf{n}}$, og hvilken type rand blir det? *Svar: **proporsjonal**, **0**, **Robin**.*

## Exam traps
- **Minustegnet foran fluksintegralet**: $\hat{\mathbf{n}}$ peker ut, så positiv fluks betyr at energien inni minker. [Forelesning20.pdf, lysbilde 6]
- **«Liten» i stedet for «vilkårlig»**: alternativlisten inneholder både «liten» og «stor». Riktig svar er vilkårlig. [Høst2025_IMAA3012_LF.pdf, s. 6]
- **Samme symbol, ulik betydning**: i notatene er $\lambda$ varmeledningsevne [J/(m·K·s)]. I H2025 er $\lambda=k/(c\rho)$ termisk diffusivitet [m²s⁻¹], og konduktiviteten heter $k$. Les definisjonene i oppgaveteksten. [IMAX3012.pdf, s. 127; Høst2025_IMAA3012_LF.pdf, s. 7]
- **Produktregel for divergens**: $\operatorname{div}(c\mathbf{v})=c\,\nabla\cdot\mathbf{v}+\mathbf{v}\cdot\nabla c$ og $\operatorname{div}(\delta\nabla c)=\delta\Delta c+\nabla\delta\cdot\nabla c$. Det er her fortegnsfeil sniker seg inn. [Forelesning20.pdf, lysbilde 18, 24]

> SOURCE ERROR: LF V2026-feb 10 oppgir $\partial_tc=\delta\Delta c+\nabla c\cdot(\nabla\delta-\mathbf{v})+c\nabla\cdot\mathbf{v}$. Fra $\partial_tc+\operatorname{div}(c\mathbf{v})-\operatorname{div}(\delta\nabla c)=r$ og produktregelen blir det $\partial_tc=\delta\Delta c+\nabla c\cdot(\nabla\delta-\mathbf{v})-c\nabla\cdot\mathbf{v}+r$. Fortegnet foran $c\nabla\cdot\mathbf{v}$ er feil, og kildeleddet $r$ mangler. LF har også tomme svarbokser for utfyllingen. [26KontFebruar_IMAx3012_LF.pdf, s. 10]

## Past exam tasks
- **H2025 task 10**: Gauss, «netto fluks ut av kontrollvolumet», «vilkårlig», Robin, Neumann. [Høst2025_IMAA3012_LF.pdf, s. 6–7]
- **V2026-feb task 10**: konveksjon–diffusjon, samme oppskrift. Fasiten mangler, og en formel i LF har feil fortegn. [26KontFebruar_IMAx3012_LF.pdf, s. 10]
- **Prøve 2025 task 14**: Int $=c$, «vilkårlig», «divergenssetningen», «proporsjonal», $\mathbf{v}\cdot\hat{\mathbf{n}}=0$, Robin. [25Prove_IMAx3012_LF.pdf, s. 29–32]
- **Repetisjon (Forelesning27, Oppgave 9)**: divergenssetningen, netto fluks ut, argumentet med vilkårlig volum, Robin og Neumann. [Forelesning27.pdf, Løsning 9]

## Test yourself
**Q:** Hva er $\iiint_{\Omega_0}\nabla\cdot\mathbf{J}\,dV$ fysisk?
**A:** Netto varmefluks ut av kontrollvolumet. [Høst2025_IMAA3012_LF.pdf, s. 6]

**Q:** Hva skjer med Robin-betingelsen når $\kappa=0$, og når $\kappa\to\infty$?
**A:** $\kappa=0$ gir Neumann $\partial\vartheta/\partial\hat{\mathbf{n}}=0$ (isolert). $\kappa\to\infty$ gir Dirichlet $\vartheta=\vartheta_a$ (perfekt kontakt). [IMAX3012.pdf, s. 128; Forelesning20.pdf, lysbilde 16]

**Q:** Hvilken likning oppfyller den stasjonære tilstanden når $f$ og randdata ikke avhenger av $t$?
**A:** Poisson $-\Delta v=f$, eller Laplace når det heller ikke er kilder. [Forelesning20.pdf, lysbilde 20]

**Q:** Hva måler Péclet-tallet og Biot-tallet?
**A:** Pe måler konveksjon mot konduksjon. Bi måler varmeovergang ved randen mot ledning inni. [IMAX3012.pdf, s. 128; Forelesning20.pdf, lysbilde 19]

**Q:** Hvorfor er ikke bevaringsloven $\partial_te+\operatorname{div}\mathbf{J}=p$ nok alene?
**A:** Den har to ukjente, $e$ og $\mathbf{J}$. De må knyttes til temperaturen gjennom grunnleggende relasjoner. [Forelesning20.pdf, lysbilde 9]

## Sources
- [IMAX3012.pdf, s. 125–130]
- [Forelesning20.pdf, lysbilde 3–24]
- [Høst2025_IMAA3012_LF.pdf, s. 6–7]
- [26KontFebruar_IMAx3012_LF.pdf, s. 10]
- [25Prove_IMAx3012_LF.pdf, s. 29–32]
- [Forelesning27.pdf, Løsning 9]
