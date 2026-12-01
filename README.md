# IMAT3012 — study site

A visual, interactive summary of **IMAT3012**: one page per subtopic, with diagrams, interactive plots, colored equations, worked and faded examples, exam traps and self-tests. There's also a review queue, mixed practice, an equation sheet and an Anki export.

Built from [study-template](https://github.com/sebkaul/study-template). See `CLAUDE.md` for the workflow.

## Topics

| Slug | Title | Topic | Weight |
|---|---|---|---|
| `01-vektorer-og-plan` | Vektorer, prikk- og kryssprodukt, likningen for et plan | Repetisjon | low |
| `02-partiellderiverte-og-nivakurver` | Kontinuitet, partiellderiverte, linjestykker, tangenter og nivåkurver | Repetisjon | low |
| `03-integrasjon-og-polar-repetisjon` | Énvariabelintegrasjon, polarkoordinater og Python-grunnlag | Repetisjon | low |
| `04-dobbeltintegral-rektangel` | Dobbeltintegral over rektangel – Riemannsum og Fubinis teorem | Dobbelt- og trippelintegraler | high |
| `05-generelle-omrader` | Dobbeltintegral over generelle områder – y-enkle/x-enkle områder og bytte av integrasjonsrekkefølge | Dobbelt- og trippelintegraler | high |
| `06-anvendelser-dobbeltintegral` | Anvendelser av dobbeltintegral – areal, volum, gjennomsnittsverdi og flateareal av grafer | Dobbelt- og trippelintegraler | high |
| `07-polarkoordinater-dobbeltintegral` | Dobbeltintegraler i polarkoordinater – dA = r dr dθ | Dobbelt- og trippelintegraler | high |
| `08-variabelbytte-jacobi` | Variabelbytte i dobbeltintegraler – transformasjoner og Jacobideterminanten | Dobbelt- og trippelintegraler | high |
| `09-trippelintegraler-kartesisk` | Trippelintegraler i kartesiske koordinater – bokser og x/y/z-enkle områder | Dobbelt- og trippelintegraler | high |
| `10-sylinderkoordinater` | Trippelintegraler i sylinderkoordinater – dV = r dz dr dθ | Dobbelt- og trippelintegraler | high |
| `11-kulekoordinater` | Trippelintegraler i kulekoordinater – dV = ρ² sin φ dρ dφ dθ | Dobbelt- og trippelintegraler | high |
| `12-tyngdepunkt-og-treghetsmoment` | Masse, tyngdepunkt (sentroide) og treghetsmoment | Dobbelt- og trippelintegraler | high |
| `13-numerisk-integrasjon` | Numerisk integrasjon i Python – midtpunktregel, dblquad/tplquad og Delaunay-triangulering | Dobbelt- og trippelintegraler | high |
| `14-linjeintegral-skalarfelt` | Parametrisering av kurver, buelengde og linjeintegral av funksjoner | Kurver, flater og integraler av funksjoner | high |
| `15-parametriske-flater` | Parametriske flater – sylinder, kule, trekant, omdreiningsflater og tangentplan | Kurver, flater og integraler av funksjoner | high |
| `16-flateintegraler` | Flateintegraler av funksjoner og arealet av parametriske flater | Kurver, flater og integraler av funksjoner | high |
| `17-vektorfelt-og-gradient` | Vektorfelt, nabla-operatoren, gradient og strømlinjer | Vektorfelt og linjeintegraler | high |
| `18-divergens-curl-laplace` | Divergens, rotasjon (curl), Laplace-operatoren og identiteter | Vektorfelt og linjeintegraler | high |
| `19-linjeintegral-vektorfelt` | Linjeintegral av vektorfelt, arbeid og fundamentalteoremet for linjeintegraler | Vektorfelt og linjeintegraler | high |
| `20-konservative-felt-potensial` | Konservative vektorfelt, stjerneformede mengder og potensialfunksjoner | Vektorfelt og linjeintegraler | high |
| `21-fluks-2d` | Fluks gjennom en kurve i planet – normalvektor, orientering og fluksintegral | Vektorfelt og linjeintegraler | high |
| `22-greens-teorem` | Greens teorem – arbeidsform, fluksform, områder med hull og areal | Integralteoremene | high |
| `23-fluksintegraler-3d` | Fluksintegraler i 3D – orientering, grafer og parametriserte flater | Integralteoremene | high |
| `24-divergenssetningen` | Divergenssetningen (Gauss' teorem) – lukking, gradientversjon og anvendelser | Integralteoremene | high |
| `25-stokes-teorem` | Stokes' teorem – indusert orientering, bytte av flate og Faradays lov | Integralteoremene | high |
| `26-pde-typer-og-klassifisering` | PDE – definisjon, orden, linearitet og klassifisering (elliptisk/parabolsk/hyperbolsk) | Partielle differensialligninger | high |
| `27-initial-og-randbetingelser` | Initial- og randbetingelser – Cauchy, Dirichlet, Neumann, Robin | Partielle differensialligninger | high |
| `28-varmeligningen-bevaringslov` | Varmeligningen fra en bevaringslov – energibalanse, Fourier, konveksjon, dimensjonsløs form | Partielle differensialligninger | high |
| `29-differanseformler-dirichlet` | Endelige differanser – differanseformler, Dirichlet-RVP og iterative løsere | Numeriske metoder for PDE | high |
| `30-neumann-fiktivt-punkt` | Neumann- og Robin-rand i differansemetoden – fiktivt punkt | Numeriske metoder for PDE | high |
| `31-varmeligning-semidiskretisering` | Varmeligningen numerisk – semidiskretisering, eksplisitt Euler, stabilitet (og 2D/leapfrog) | Numeriske metoder for PDE | high |
| `32-evm-prinsipp` | Endeligvolum-metoden (EVM) – prinsipp, notasjon og den diskretiserte likningen | Numeriske metoder for PDE | high |
| `33-evm-1d-eksempler` | EVM i 1D – randceller, kildeledd og gjennomregnede stav-eksempler | Numeriske metoder for PDE | high |
| `34-evm-2d-og-tid` | EVM videre – T-avhengig kilde, isolert rand, 2D (fem-punkt) og tidsavhengige problemer | Numeriske metoder for PDE | high |
| `35-formelark` | Formelarket (Vedlegg A) og Python-formelarket – hva står der, og hva må du kunne selv | Formelark | medium |

## Run

```bash
npm install
npm run dev      # → http://localhost:5173
```

Progress (checkboxes, grades) is saved in your browser only. Use **Export → Progress backup** to move it between devices. Course PDFs go in `sources/` (gitignored).
