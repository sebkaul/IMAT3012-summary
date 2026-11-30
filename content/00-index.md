---
subject: IMAT3012
name: Matematikk for ingeniørfag 3B
topics:
  - id: repetisjon
    title: Repetisjon
    weight: low
    weight_note: "Aldri en egen oppgave på de fire settene; vektorer, partiellderiverte og polarkoordinater brukes som verktøy i nesten alle oppgaver"
    summary: Vektorer, prikk-/kryssprodukt, plan, partiellderiverte, nivåkurver og polarkoordinater fra tidligere kurs.
    pages:
      - { slug: 01-vektorer-og-plan, title: "Vektorer, prikk- og kryssprodukt, likningen for et plan" }
      - { slug: 02-partiellderiverte-og-nivakurver, title: "Kontinuitet, partiellderiverte, linjestykker, tangenter og nivåkurver" }
      - { slug: 03-integrasjon-og-polar-repetisjon, title: "Énvariabelintegrasjon, polarkoordinater og Python-grunnlag" }
  - id: multiple-integraler
    title: Dobbelt- og trippelintegraler
    weight: high
    weight_note: "Flest oppgaver totalt: H2025 2, 5; V2026-feb 2, 3, 11; V2026-mai 1–4, 7, 11; Prøve 2–8. Del av langsvar i H2025 11 og V2026-feb 13"
    summary: Fubini, områder, polar/sylinder/kule, Jacobi, tyngdepunkt og treghetsmoment, numerisk integrasjon med dblquad/tplquad/Delaunay.
    pages:
      - { slug: 04-dobbeltintegral-rektangel, title: "Dobbeltintegral over rektangel – Riemannsum og Fubinis teorem" }
      - { slug: 05-generelle-omrader, title: "Dobbeltintegral over generelle områder – y-enkle/x-enkle områder og bytte av integrasjonsrekkefølge" }
      - { slug: 06-anvendelser-dobbeltintegral, title: "Anvendelser av dobbeltintegral – areal, volum, gjennomsnittsverdi og flateareal av grafer" }
      - { slug: 07-polarkoordinater-dobbeltintegral, title: "Dobbeltintegraler i polarkoordinater – dA = r dr dθ" }
      - { slug: 08-variabelbytte-jacobi, title: "Variabelbytte i dobbeltintegraler – transformasjoner og Jacobideterminanten" }
      - { slug: 09-trippelintegraler-kartesisk, title: "Trippelintegraler i kartesiske koordinater – bokser og x/y/z-enkle områder" }
      - { slug: 10-sylinderkoordinater, title: "Trippelintegraler i sylinderkoordinater – dV = r dz dr dθ" }
      - { slug: 11-kulekoordinater, title: "Trippelintegraler i kulekoordinater – dV = ρ² sin φ dρ dφ dθ" }
      - { slug: 12-tyngdepunkt-og-treghetsmoment, title: "Masse, tyngdepunkt (sentroide) og treghetsmoment" }
      - { slug: 13-numerisk-integrasjon, title: "Numerisk integrasjon i Python – midtpunktregel, dblquad/tplquad og Delaunay-triangulering" }
  - id: kurver-og-flater
    title: Kurver, flater og integraler av funksjoner
    weight: high
    weight_note: "H2025 1 (buelengde), 7 (parametrisert sylinder), 11 (langsvar: N, areal 19π/3, z̄); V2026-feb 1 (ellipse), 13 (langsvar: areal, treghetsmoment, volum); Forelesning27 Oppgave 13 og 20"
    summary: Parametrisering av kurver og flater, buelengde, ∫f ds, ‖r_u × r_v‖ og flateintegraler.
    pages:
      - { slug: 14-linjeintegral-skalarfelt, title: "Parametrisering av kurver, buelengde og linjeintegral av funksjoner" }
      - { slug: 15-parametriske-flater, title: "Parametriske flater – sylinder, kule, trekant, omdreiningsflater og tangentplan" }
      - { slug: 16-flateintegraler, title: "Flateintegraler av funksjoner og arealet av parametriske flater" }
  - id: vektorfelt
    title: Vektorfelt og linjeintegraler
    weight: high
    weight_note: "Flervalg i alle sett: H2025 3, 4, 6, 8; V2026-feb 4, 6, 8; V2026-mai 5, 6, 9; Prøve 9"
    summary: Gradient, divergens, curl, Laplace, identiteter, arbeid, konservative felt, potensialer og 2D-fluks.
    pages:
      - { slug: 17-vektorfelt-og-gradient, title: "Vektorfelt, nabla-operatoren, gradient og strømlinjer" }
      - { slug: 18-divergens-curl-laplace, title: "Divergens, rotasjon (curl), Laplace-operatoren og identiteter" }
      - { slug: 19-linjeintegral-vektorfelt, title: "Linjeintegral av vektorfelt, arbeid og fundamentalteoremet for linjeintegraler" }
      - { slug: 20-konservative-felt-potensial, title: "Konservative vektorfelt, stjerneformede mengder og potensialfunksjoner" }
      - { slug: 21-fluks-2d, title: "Fluks gjennom en kurve i planet – normalvektor, orientering og fluksintegral" }
  - id: integralteoremer
    title: Integralteoremene
    weight: high
    weight_note: "Langsvar i alle fire sett: H2025 13; V2026-feb 7, 12; V2026-mai 6, 12; Prøve 10, 11"
    summary: Green, fluks i 3D, divergenssetningen (Gauss) og Stokes, med valg av flate og lukking av flater.
    pages:
      - { slug: 22-greens-teorem, title: "Greens teorem – arbeidsform, fluksform, områder med hull og areal" }
      - { slug: 23-fluksintegraler-3d, title: "Fluksintegraler i 3D – orientering, grafer og parametriserte flater" }
      - { slug: 24-divergenssetningen, title: "Divergenssetningen (Gauss' teorem) – lukking, gradientversjon og anvendelser" }
      - { slug: 25-stokes-teorem, title: "Stokes' teorem – indusert orientering, bytte av flate og Faradays lov" }
  - id: pde
    title: Partielle differensialligninger
    weight: high
    weight_note: "Flervalg H2025 9, V2026-feb 9, V2026-mai 8; utledning av bevaringslov (9 poeng) i H2025 10 og V2026-feb 10, Maxwell-utfylling i V2026-mai 10; Prøve 12–14"
    summary: Klassifisering, sjekk av løsninger, Poisson/bølge/varme, Cauchy/Dirichlet/Neumann/Robin, varmeligning fra bevaringslov.
    pages:
      - { slug: 26-pde-typer-og-klassifisering, title: "PDE – definisjon, orden, linearitet og klassifisering (elliptisk/parabolsk/hyperbolsk)" }
      - { slug: 27-initial-og-randbetingelser, title: "Initial- og randbetingelser – Cauchy, Dirichlet, Neumann, Robin" }
      - { slug: 28-varmeligningen-bevaringslov, title: "Varmeligningen fra en bevaringslov – energibalanse, Fourier, konveksjon, dimensjonsløs form" }
  - id: numeriske-metoder
    title: Numeriske metoder for PDE
    weight: high
    weight_note: "Langsvar H2025 12 (varmelikningskode, stabilitet) og V2026-mai 13 (EVM-stav); flervalg V2026-feb 5 (EVM-kode); Forelesning27 Oppgave 15"
    summary: Differanseformler, Dirichlet/Neumann-RVP, eksplisitt Euler og stabilitet, endeligvolum-metoden i 1D/2D og med tid.
    pages:
      - { slug: 29-differanseformler-dirichlet, title: "Endelige differanser – differanseformler, Dirichlet-RVP og iterative løsere" }
      - { slug: 30-neumann-fiktivt-punkt, title: "Neumann- og Robin-rand i differansemetoden – fiktivt punkt" }
      - { slug: 31-varmeligning-semidiskretisering, title: "Varmeligningen numerisk – semidiskretisering, eksplisitt Euler, stabilitet (og 2D/leapfrog)" }
      - { slug: 32-evm-prinsipp, title: "Endeligvolum-metoden (EVM) – prinsipp, notasjon og den diskretiserte likningen" }
      - { slug: 33-evm-1d-eksempler, title: "EVM i 1D – randceller, kildeledd og gjennomregnede stav-eksempler" }
      - { slug: 34-evm-2d-og-tid, title: "EVM videre – T-avhengig kilde, isolert rand, 2D (fem-punkt) og tidsavhengige problemer" }
  - id: formelark
    title: Formelark
    weight: medium
    weight_note: "LF henviser eksplisitt til formelarket i H2025 6, V2026-feb 4 og V2026-mai 9; arket har feil du må kjenne"
    summary: Vedlegg A (identiteter, koordinater, flateelementer, teoremer, EVM) og Python-formelarket, med det som ikke står der.
    pages:
      - { slug: 35-formelark, title: "Formelarket (Vedlegg A) og Python-formelarket – hva står der, og hva må du kunne selv" }
past_exams:
  - { id: h2025, label: "Ordinær eksamen høst 2025", note: "Oppgavesett 25Ord_IMAx3012.pdf + LF Høst2025_IMAA3012_LF.pdf" }
  - { id: v2026-feb, label: "Kont februar 2026", note: "Med LF; LF oppg. 10 har tomme svarbokser" }
  - { id: v2026-mai, label: "Kont mai 2026", note: "Med LF, inkludert oppg. 10 (Maxwell)" }
  - { id: prove2025, label: "Prøveeksamen 2025", note: "Med LF; oppg. 6 forutsetter øving 3, som ikke finnes i filene" }
---

## Topic map

**Struktur.** Kurset har tre moduler: multippel integrasjon, vektoranalyse og PDE-er. [Fremdriftsplan.pdf] Sidene følger kapittelrekkefølgen i notatene: Kap. 0 er repetisjon, Kap. 1 integrasjon i flere dimensjoner, Kap. 2 vektorkalkulus, Kap. 3 PDE og numerikk, og Vedlegg A er formelarket. [IMAX3012.pdf, innholdsfortegnelse]

**Hvordan emnene henger sammen.**
- **Repetisjon → Multiple integraler.** Polarkoordinater og partiellderiverte fra Kap. 0 brukes direkte i variabelbytte og Jacobi (sidene 07–11). [IMAX3012.pdf, s. 14–17, 32–56]
- **Multiple integraler → Kurver og flater.** $\|\mathbf{r}_u\times\mathbf{r}_v\|$ er flatens «Jacobi», og samme parametrisering gir både areal, treghetsmoment og volum. Det er grunnen til at H2025 11 og V2026-feb 13 er nesten like langsvar. [Høst2025_IMAA3012_LF.pdf, s. 8–9; 26KontFebruar_IMAx3012_LF.pdf, s. 16–17]
- **Kurver og flater → Vektorfelt.** Linjeintegralet $\int\mathbf{F}\cdot d\mathbf{r}$ og fluksen bruker de samme parametriseringene, nå med et felt prikket inn. [IMAX3012.pdf, s. 84–97]
- **Vektorfelt → Integralteoremer.** Green, Gauss og Stokes kobler randintegraler til integraler av div eller curl inni. Samme mønster går igjen fire ganger. [Forelesning16.pdf, lysbilde 3; Forelesning17.pdf, lysbilde 3]
- **Integralteoremer → PDE.** Divergenssetningen og et vilkårlig kontrollvolum gir bevaringsloven på differensialform. Det er steget du fyller inn i H2025 10, V2026-feb 10 og Prøve 14. [IMAX3012.pdf, s. 126; Høst2025_IMAA3012_LF.pdf, s. 6]
- **PDE → Numeriske metoder.** Endelige differanser approksimerer likningen. EVM integrerer bevaringsloven over hver celle, igjen med divergenssetningen, og arver derfor eksakt bevaring. [Forelsening23.pdf, lysbilde 3, 6, 20]
- **Formelarket** samler identitetene og EVM-tabellen, men ikke Jacobi-faktorene, fluksformlene eller differanseformlene. [Formelark_Matte3.pdf, s. 2–9]

**Slik er eksamensvekten vurdert.** Vekten bygger på hvilke oppgaver som treffer hvert emne i de fire settene med løsningsforslag (H2025, V2026-feb, V2026-mai og Prøve 2025):

| Emne | H2025 | V2026-feb | V2026-mai | Prøve 2025 |
|---|---|---|---|---|
| multiple-integraler | 2, 5 | 2, 3, 11 | 1, 2, 3, 4, 7, 11 | 2–8 |
| kurver-og-flater | 1, 7, 11 | 1, 13 | – | – |
| vektorfelt | 3, 4, 6, 8 | 4, 6, 8 | 5, 6, 9 | 9 |
| integralteoremer | 13 | 7, 12 | 12 | 10, 11 |
| pde | 9, 10 | 9, 10 | 8, 10 | 12, 13, 14 |
| numeriske-metoder | 12 | 5 | 13 | – |
| formelark (eksplisitt i LF) | 6 | 4 | 9 | – |

[Høst2025_IMAA3012_LF.pdf; 26KontFebruar_IMAx3012_LF.pdf; 26Kont_IMAx3012_LF.pdf; 25Prove_IMAx3012_LF.pdf]

- **high**: emnet har oppgaver i minst tre av fire sett, eller et langsvar i hvert sett.
- **medium**: emnet testes indirekte. Formelarket brukes som verktøy, ikke som egen oppgave.
- **low**: emnet er aldri en egen oppgave, men forutsettes overalt (repetisjon).

Innenfor numeriske metoder er sidene 29–30 og 34 satt til low/medium på sidenivå, fordi ingen eksamen spør om dem direkte.

> GAP: Delaunay-triangulering (V2026-feb 11, V2026-mai 7, Prøve 5) er ikke undervist i notatene eller forelesningsfoilene. Jupyter-notatene og øving 3 (som Prøve 6 forutsetter) finnes ikke i filene. [25Prove_IMAx3012.pdf, s. 3; IMAX3012.pdf, s. 134]

> GAP: materialet oppgir ikke hvordan del 1 og del 2 vektes i poeng utover «Maks poeng» per oppgave i oppgavesettene, og heller ikke nøyaktig hvilke formelark som deles ut.

**Kjente kildefeil (samlet).** Notatene, formelarket, LF-ene og Python-arket har flere feil. Hver er markert som `SOURCE ERROR` på siden der den hører hjemme. De viktigste for eksamen:
- Lagrange-fortegnet i A.5 og fortegnet i Green-arealformlene.
- Eks. 2.26/2.27 i notatene gir $\tfrac73\pi$, men riktig er $2\pi$.
- LF H2025 12c gir feil fortegn på kildeleddet.
- LF V2026-feb 10 har feil fortegn foran $c\nabla\cdot\mathbf{v}$.

[Formelark_Matte3.pdf, s. 6; IMAX3012.pdf, s. 107–108; Høst2025_IMAA3012_LF.pdf, s. 11; 26KontFebruar_IMAx3012_LF.pdf, s. 10]
