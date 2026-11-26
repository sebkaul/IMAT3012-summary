---
slug: 35-formelark
title: Formelarket (Vedlegg A) og Python-formelarket – hva står der, og hva må du kunne selv
topic: formelark
exam_weight: high
exam_weight_note: "LF viser eksplisitt til formelarket i H2025 6, V2026-feb 4 og V2026-mai 9 (identiteter). A.3/A.4/A.5 trengs i nesten alle integral- og flateoppgaver, og Python-arket dekker dblquad/tplquad/sympy (H2025 11, V2026-feb 13, Prøve 3). Å vite hva som står på arket, og hva som mangler, sparer tid på eksamen."
builds_on: [01-vektorer-og-plan, 18-divergens-curl-laplace, 24-divergenssetningen, 25-stokes-teorem, 32-evm-prinsipp, 34-evm-2d-og-tid]
used_in: []
sources: ["Formelark_Matte3.pdf", "IMAX3012.pdf", "formelarkpython.py", "Høst2025_IMAA3012_LF.pdf", "26KontFebruar_IMAx3012_LF.pdf", "26Kont_IMAx3012_LF.pdf"]
---

## Pretest
**Q:** Hva sier formelarket om $\nabla\cdot(\mathbf{v}\times\mathbf{w})$?
**A:** $\nabla\cdot(\mathbf{v}\times\mathbf{w})=\mathbf{w}\cdot(\nabla\times\mathbf{v})-\mathbf{v}\cdot(\nabla\times\mathbf{w})$. [Formelark_Matte3.pdf, s. 7]

**Q:** Hva er $dS$ for en graf $z=f(r,\theta)$ i polarkoordinater?
**A:** $dS=\sqrt{(rf_r)^2+f_\theta^2+r^2}\,dr\,d\theta$. [Formelark_Matte3.pdf, s. 6]

**Q:** I hvilken rekkefølge tar `dblquad` argumentene til integranden?
**A:** `f = lambda y,x: ...`, altså den indre variabelen først, og deretter `dblquad(f, a, b, g, h)`. [formelarkpython.py]

## Mental model
Vedlegg A er en kompakt oversikt over verktøyene i kurset: trigonometri for polar-, sylinder- og kuleintegraler, tolkninger av areal og volum, koordinatskifter, standardparametriseringer, flateelementer, vektoridentiteter, de tre integralteoremene og et EVM-sammendrag. [Formelark_Matte3.pdf, s. 2–9; IMAX3012.pdf, s. 153–160] Arket brukes aktivt i fasitene. Flervalgsoppgavene om identiteter løses «fortest ved hjelp av identiteter fra formelarket» i stedet for å regne ut komponentene. [26KontFebruar_IMAx3012_LF.pdf, s. 3; 26Kont_IMAx3012_LF.pdf, s. 6; Høst2025_IMAA3012_LF.pdf, s. 4] Like viktig er det som **ikke** står der. Jacobi-determinantene ($r$, $\rho^2\sin\varphi$), fluksformlene, differanseformlene, stabilitetskravene og bevaringslovutledningen må du kunne selv. Python-arket gir syntaksen for `quad`/`dblquad`/`tplquad`, `sympy.integrate` og `meshgrid`, men ingen numerikk for PDE-er. [formelarkpython.py] Arket har også noen feil du bør kjenne til (se SOURCE ERROR).

## Concepts and definitions
- **A.1 Trigonometri**: $\sin^2x=\frac{1-\cos2x}2$, $\cos^2x=\frac{1+\cos2x}2$, $\sin^3x=\frac{3\sin x-\sin3x}4$ og $\cos^3x=\frac{3\cos x+\cos3x}4$. I tillegg dobbel- og halvvinkelformler, addisjonsformler og en tabell over spesielle vinkler. [Formelark_Matte3.pdf, s. 2]
- **A.2 Areal og volum**: $\text{Areal}=\iint_DdA$ og $\text{Volum}=\iiint_EdV$. Volum under $z=f(x,y)$ er $\iint_Df\,dA$ når $f\ge0$, og tilsvarende for $y=f(x,z)$ og $x=f(y,z)$. [Formelark_Matte3.pdf, s. 3]
- **A.3 Koordinater**:
  - Polar: $x=r\cos\theta$, $y=r\sin\theta$, med advarselen «formelen for $\tan^{-1}$ er problematisk».
  - Sylinder: $(r,\theta,z)$.
  - Kule: $x=\rho\sin\varphi\cos\theta$, $y=\rho\sin\varphi\sin\theta$, $z=\rho\cos\varphi$, med $0\le\varphi\le\pi$ og $0\le\theta\le2\pi$.
  - Kule til sylinder: $r=\rho\sin\varphi$ og $z=\rho\cos\varphi$.

  [Formelark_Matte3.pdf, s. 4–5]
- **A.4 Kurver**: ellipse, sirkel (mot eller med klokka), $y=f(x)$, $x=g(y)$ og linjestykket $(1-t)P_0+tP_1$. Enhetstangenten er $\hat{\mathbf{t}}=\mathbf{r}'/\|\mathbf{r}'\|$. [Formelark_Matte3.pdf, s. 5–6]
- **A.5 Flateelementer**: $dS=\|\mathbf{r}_u\times\mathbf{r}_v\|\,dA$, for grafer $dS=\sqrt{f_x^2+f_y^2+1}\,dA$, og for polar-grafer $dS=\sqrt{(rf_r)^2+f_\theta^2+r^2}\,dr\,d\theta$. [Formelark_Matte3.pdf, s. 6]
- **A.6 Identiteter**:
  - $\nabla\cdot(\nabla\times\mathbf{v})=0$ og $\nabla\times\nabla f=\mathbf{0}$.
  - $\nabla\cdot\nabla f=\nabla^2f$.
  - $\nabla\times(\nabla\times\mathbf{v})=\nabla(\nabla\cdot\mathbf{v})-\nabla^2\mathbf{v}$.
  - Produktreglene for grad, div og curl.
  - Reglene for $\operatorname{div}$ og $\operatorname{curl}$ av $\mathbf{v}\times\mathbf{w}$.
  - Curl er bare definert i $\mathbb{R}^3$.

  [Formelark_Matte3.pdf, s. 7]
- **A.7 Teoremene**: Gauss, Stokes, og Green på arbeidsform og fluksform ($\oint_C\mathbf{F}\cdot\mathbf{n}\,ds=\iint_D\operatorname{div}\mathbf{F}\,dA$). [Formelark_Matte3.pdf, s. 8]
- **A.8 EVM**: $a_P\phi_P=\sum a_{nb}\phi_{nb}+S_u$ og $a_P=\sum a_{nb}-S_P$.
  - Rand med fast verdi: $S_u=\frac{2\Gamma A}{\delta x}\phi_V$ og $S_P=-\frac{2\Gamma A}{\delta x}$.
  - Rand med fast fluks: $S_u+S_P\phi_P=q_V$.
  - En tabell over $a_{nb}$ i 1D, 2D og 3D.

  [Formelark_Matte3.pdf, s. 9]
- **Python-arket**:
  - `np.zeros`, `np.eye`, `linspace` og `arange`, inkludert `endpoint=False`.
  - `meshgrid`.
  - `quad(f,a,b)`.
  - `dblquad(f,a,b,g,h)` med `f(y,x)`.
  - `tplquad(f,a,b,g,h,q,r)` med `f(z,y,x)`, der `g,h` tar `x` og `q,r` tar `(x,y)`.
  - `sympy.integrate` (ubestemt og bestemt, nøstet), `diff`, `simplify` og `subs`.
  - `plot`, `imshow` og `plot_surface`.

  [formelarkpython.py]
- **Ikke på arket**:
  - Jacobi-faktorene $r$ og $\rho^2\sin\varphi$.
  - Fluksformlene $\iint\mathbf{F}\cdot(\mathbf{r}_u\times\mathbf{r}_v)$ og $\iint(-Pg_x-Qg_y+R)\,dA$.
  - Tyngdepunkt og treghetsmoment.
  - Differanseformlene og stabilitetskravet $r\le\tfrac12$.
  - Typene av randbetingelser.
  - Klassifiseringen etter $a^2-4b$.

  > GAP: materialet sier ikke eksplisitt hvilke ark (Vedlegg A, `formelarkpython.py`, eller formelarkene fra Matematikk 1/2) som deles ut på eksamen. Dette er utledet av hva arkene inneholder, og av at LF henviser til «formelarket»/«formelsamlingen».

## Visuals
- **Kartet over arket** · tabell/miniatyr [Formelark_Matte3.pdf, s. 2–9]
  - A.1–A.8 med én linje per seksjon og koblinger til sidene 05–34 i dette nettstedet.
- **Koordinatsystemer** · 3-panel [Formelark_Matte3.pdf, s. 4–5]
  - Polar $(r,\theta)$, sylinder $(r,\theta,z)$ og kule $(\rho,\varphi,\theta)$ med vinklene markert.
- **Identitetsdiagram** · graf [Formelark_Matte3.pdf, s. 7]
  - Noder grad, curl og div. Kantene $\operatorname{curl}\circ\operatorname{grad}=0$ og $\operatorname{div}\circ\operatorname{curl}=0$ er markert som «null».
- **Arket mot «må kunne selv»** · to kolonner [Formelark_Matte3.pdf; IMAX3012.pdf, s. 153–160]
- **Interactive plot**: identitetssjekker. Velg et felt fra eksamenene:
  - $\mathbf{F}=\nabla(xyz)$ og $\mathbf{v}=\mathbf{i}+42\mathbf{j}-3\mathbf{k}$ (V2026-feb 4, V2026-mai 9)
  - $\mathbf{F}=yz\,\mathbf{i}+xz\,\mathbf{j}+xy\,\mathbf{k}$ (H2025 4)

  Velg deretter en identitet fra A.6. Vis venstre side regnet ut komponentvis og høyre side via identiteten side om side. [Formelark_Matte3.pdf, s. 7; 26KontFebruar_IMAx3012_LF.pdf, s. 3; 26Kont_IMAx3012_LF.pdf, s. 6; Høst2025_IMAA3012_LF.pdf, s. 3]

## Equations
### Produktregler (A.6)
$$\nabla\cdot(f\mathbf{v})=f\,\nabla\cdot\mathbf{v}+\mathbf{v}\cdot\nabla f,\qquad \nabla\times(f\mathbf{v})=f\,\nabla\times\mathbf{v}+\nabla f\times\mathbf{v}$$
[Formelark_Matte3.pdf, s. 7]

### Kryssprodukt (A.6)
$$\nabla\cdot(\mathbf{v}\times\mathbf{w})=\mathbf{w}\cdot(\nabla\times\mathbf{v})-\mathbf{v}\cdot(\nabla\times\mathbf{w})$$
[Formelark_Matte3.pdf, s. 7]

### Flateelement (A.5)
$$dS=\|\mathbf{r}_u\times\mathbf{r}_v\|\,dA=\sqrt{(\mathbf{r}_u\cdot\mathbf{r}_u)(\mathbf{r}_v\cdot\mathbf{r}_v)-(\mathbf{r}_u\cdot\mathbf{r}_v)^2}\,dA$$
[Formelark_Matte3.pdf, s. 6, korrigert fortegn]
> SOURCE ERROR: formelarket skriver Lagrange-identiteten med $+(\mathbf{r}_u\cdot\mathbf{r}_v)^2$. Riktig er $-$, fordi $\|\mathbf{a}\times\mathbf{b}\|^2=\|\mathbf{a}\|^2\|\mathbf{b}\|^2-(\mathbf{a}\cdot\mathbf{b})^2$. Samme seksjon skriver $\iint_Fh(\mathbf{r})\,dS:=\iint_Df(\mathbf{r}(u,v))\|\mathbf{n}\|\,dA$, altså $h$ på venstre side og $f$ på høyre. [Formelark_Matte3.pdf, s. 6]

### EVM-sammendrag (A.8)
$$a_P\phi_P=\sum a_{nb}\phi_{nb}+S_u,\qquad a_P=\sum a_{nb}-S_P$$
[Formelark_Matte3.pdf, s. 9]

> GAP: formelarket oppgir ingen enheter. Det er en ren formelsamling.

## Worked example
**V2026-mai oppgave 9: $\nabla\cdot((xyz)\mathbf{v})+\nabla\cdot(\nabla\times\mathbf{F})$ med $\mathbf{v}=\mathbf{i}+42\mathbf{j}-3\mathbf{k}$ og $\mathbf{F}=\nabla(xyz)$** [26Kont_IMAx3012_LF.pdf, s. 6]
1. A.6 gir $\nabla\cdot(\nabla\times\mathbf{F})=0$, så det andre leddet faller bort.
2. Produktregelen fra A.6 gir $\nabla\cdot(f\mathbf{v})=f\,\nabla\cdot\mathbf{v}+\mathbf{v}\cdot\nabla f$ med $f=xyz$.
3. $\mathbf{v}$ er konstant, så $\nabla\cdot\mathbf{v}=0$.
4. $\mathbf{v}\cdot\nabla(xyz)=1\cdot yz+42\cdot xz-3\cdot xy$. Svaret er alternativ (d), $yz+42xz-3xy$.

## Faded example
**V2026-feb oppgave 4: $\nabla\cdot(\mathbf{v}\times\mathbf{F})$ med samme $\mathbf{v}$ og $\mathbf{F}=\nabla(xyz)$** [26KontFebruar_IMAx3012_LF.pdf, s. 3]
1. **(try)** Hvilken identitet fra A.6 passer? *Svar: $\nabla\cdot(\mathbf{v}\times\mathbf{F})=\mathbf{F}\cdot(\nabla\times\mathbf{v})-\mathbf{v}\cdot(\nabla\times\mathbf{F})$.*
2. **(try)** Hva er $\nabla\times\mathbf{v}$? *Svar: $\mathbf{0}$, fordi $\mathbf{v}$ er konstant.*
3. **(try)** Hva er $\nabla\times\mathbf{F}$? *Svar: $\nabla\times\nabla(xyz)=\mathbf{0}$ (curl av gradient).*
4. **(try)** Hva blir svaret? *Svar: $0$, alternativ (a).*

## Exam traps
- **Lagrange-fortegnet på arket**: bruk $-(\mathbf{r}_u\cdot\mathbf{r}_v)^2$, ikke $+$. [Formelark_Matte3.pdf, s. 6]
- **Curl i 2D**: arket presiserer at curl bare er definert i $\mathbb{R}^3$. H2025 4 hadde distraktoren «rotasjonen er $Q_x-P_y$» for et 3D-felt. [Formelark_Matte3.pdf, s. 7; Høst2025_IMAA3012_LF.pdf, s. 2–3]
- **Divergens av en skalar**: «$\nabla\cdot(\nabla\cdot\mathbf{F})$» gir ingen mening. [Høst2025_IMAA3012_LF.pdf, s. 4]
- **Argumentrekkefølgen i `dblquad`/`tplquad`**: `f(y,x)` og `f(z,y,x)`. Grensene for den ytterste variabelen kommer først. [formelarkpython.py]
- **$\tan^{-1}(y/x)$ i feil kvadrant**: arket advarer selv om dette. [Formelark_Matte3.pdf, s. 4]

> SOURCE ERROR: `formelarkpython.py` har kommentaren «Integral av x**2», men koden er `f = lambda x : x*2`, altså $2x$. Riktig er `x**2`. [formelarkpython.py]

> SOURCE ERROR: LF H2025 6 bruker $x^2\mathbf{i}+2xy\,\mathbf{j}$ som eksempel på et divergensfritt felt med $\nabla\times(\nabla\times\mathbf{F})\neq\mathbf{0}$. Men $\nabla\cdot(x^2,2xy,0)=2x+2x=4x\neq0$, så feltet er ikke divergensfritt. Konklusjonen om at påstand (d) er usann står likevel, men moteksempelet er feil. [Høst2025_IMAA3012_LF.pdf, s. 4]

## Past exam tasks
- **H2025 task 6**: identiteter. (a) $\nabla\cdot(\nabla\times\mathbf{F})=0$ er sann, «formelsamlingen gir». [Høst2025_IMAA3012_LF.pdf, s. 3–4]
- **V2026-feb task 4**: $\nabla\cdot(\mathbf{v}\times\nabla(xyz))=0$ via formelarket. [26KontFebruar_IMAx3012_LF.pdf, s. 3]
- **V2026-mai task 9**: $yz+42xz-3xy$ via formelarket. [26Kont_IMAx3012_LF.pdf, s. 6]
- **H2025 11 / V2026-feb 13 / Prøve 3**: `dblquad`/`tplquad`/`sympy` med syntaksen fra Python-arket (se side 13). [Høst2025_IMAA3012_LF.pdf, s. 9]

## Test yourself
**Q:** Hva er $\nabla\times(\nabla\times\mathbf{v})$ ifølge arket?
**A:** $\nabla(\nabla\cdot\mathbf{v})-\nabla^2\mathbf{v}$, der $\nabla^2\mathbf{v}$ tas komponentvis. [Formelark_Matte3.pdf, s. 7]

**Q:** Hva er $S_u$ og $S_P$ for en EVM-randcelle med fast verdi $\phi_V$?
**A:** $S_u=\frac{2\Gamma A}{\delta x}\phi_V$ og $S_P=-\frac{2\Gamma A}{\delta x}$, med $a_W=0$. [Formelark_Matte3.pdf, s. 9]

**Q:** Hvilken Jacobi-faktor står ikke på arket, men må med i kulekoordinater?
**A:** $\rho^2\sin\varphi$. A.3 gir bare koordinatformlene. [Formelark_Matte3.pdf, s. 4; IMAX3012.pdf, s. 156]

**Q:** Hvordan lager du $x=[0,\,0.25,\,0.5,\,0.75]$ på tre måter i numpy?
**A:** `np.linspace(0,0.75,4)`, `np.linspace(0,1,4,endpoint=False)` eller `np.arange(0,1,0.25)`. [formelarkpython.py]

**Q:** Hva er $\sin^3x$ uttrykt med enkle vinkler?
**A:** $\frac{3\sin x-\sin3x}{4}$. [Formelark_Matte3.pdf, s. 2]

## Sources
- [Formelark_Matte3.pdf, s. 2–9]
- [IMAX3012.pdf, s. 153–160]
- [formelarkpython.py]
- [Høst2025_IMAA3012_LF.pdf, s. 2–4, 9]
- [26KontFebruar_IMAx3012_LF.pdf, s. 3]
- [26Kont_IMAx3012_LF.pdf, s. 6]
