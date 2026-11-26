ge punkter i $[0,3]\times[0,1]$ forbundet til trekanter. Én trekant har hjørnene $p,q,r$, kantvektorene $\mathbf{u}=q-p$, $\mathbf{v}=r-p$, og tyngdepunktet `avg` markert med kryss. Fremhev at trianguleringen bare dekker det _konvekse skallet_ av punktene, ikke hele rektangelet.

- **Flytdiagram: fra 2D- til 3D-Delaunay-kode** · tabell-som-bilde [26KontFebruar_IMAx3012_LF.pdf, s. 13]
  - To kolonner (2D | 3D) med endrede linjer markert:
    - `rand(N,2)` → `rand(N,3)`
    - `p,q,r` → `p,q,r,s`
    - `avg=(p+q+r)/3` → `/4`
    - `Muv (n,2,2)` → `Muvw (n,3,3)`
    - `½|det|` → `⅙|det|`
- **Interactive plot**: midtpunktregelen for $h(x,y)=2-x^2-y^2$ på $[-1,1]^2$. Slider: $n\in\{2,4,8,16,32,64,128\}$. Vis rutene, den numeriske verdien og den absolutte feilen mot eksakt $\tfrac{16}3$. Tabellverdiene $6.0000$, $5.3750$, $5.3359$ og $5.3335$ for $n=2,8,32,128$ skal treffes. [Forelsening4.pdf, «Midtpunktregelen i Python», «Nøyaktighet»]

## Equations

> GAP: kursmaterialet oppgir ingen enheter for numerisk integrasjon. Enhetskolonnen står derfor som «—».

### Midtpunktregelen (2D)

$$\iint_Rf\,dA\approx\sum_{i=1}^n\sum_{j=1}^mf(x_i^*,y_j^*)\,\Delta x\,\Delta y,\qquad\Delta x=\tfrac{b-a}n,\ \Delta y=\tfrac{d-c}m$$
| Symbol | Meaning | Unit |
|---|---|---|
| $(x_i^*,y_j^*)$ | midtpunktet i rute $(i,j)$ | — |
| $n,m$ | antall delintervaller per akse | — |
Feilen er $O(1/n^2)$. I 3D har summen tre indekser og leddet $\Delta x\Delta y\Delta z$. [Forelsening4.pdf; Forelesning7.pdf, «Fra grenseverdi til midtpunktregel»]

### Trekantareal og tetraedervolum

$$\Delta A=\tfrac12\big\lvert\det[\mathbf{u}\ \mathbf{v}]\big\rvert,\qquad\Delta V=\tfrac16\big\lvert\det[\mathbf{u}\ \mathbf{v}\ \mathbf{w}]\big\rvert$$
| Symbol | Meaning | Unit |
|---|---|---|
| $\mathbf{u}=q-p,\ \mathbf{v}=r-p,\ \mathbf{w}=s-p$ | kantvektorer fra hjørnet $p$ | — |
[26KontFebruar_IMAx3012_LF.pdf, s. 12–13; 25Prove_IMAx3012_LF.pdf, s. 7]

### Delaunay-integralet

$$\iint_Df\,dA\approx\sum_{\text{trekanter}}f(\text{tyngdepunkt})\,\Delta A,\qquad \text{tyngdepunkt}=\tfrac13(p+q+r)$$
| Symbol | Meaning | Unit |
|---|---|---|
| $p,q,r$ | trekantens hjørner | — |
I 3D: tyngdepunkt $\tfrac14(p+q+r+s)$ og $\Delta V$ i stedet for $\Delta A$. [26KontFebruar_IMAx3012_LF.pdf, s. 8, 12–13]

## Worked example

**Midtpunktregelen for hånd: $\iint_R(x+y)\,dA$, $R=[0,2]\times[0,2]$, med 2×2-gitter** [Forelsening4.pdf, «Regneeksempel for hånd»]

1. $\Delta x=\Delta y=1$. Midtpunktene er $(0.5,0.5)$, $(0.5,1.5)$, $(1.5,0.5)$, $(1.5,1.5)$.
2. Funksjonsverdier: $1,\ 2,\ 2,\ 3$.
3. Sum: $(1+2+2+3)\cdot(1\cdot1)=8$.
4. Eksakt: $\int_0^2\int_0^2(x+y)\,dy\,dx=\int_0^2(2x+2)\,dx=8$.
5. Midtpunktregelen er eksakt her fordi $f$ er lineær. For krumme funksjoner er den ikke det.

## Faded example

**V2026-feb oppgave 11a: endre Delaunay-koden til å regne ut $\int_{-1}^1\int_1^2\sin(x^2+y^2)\,dx\,dy$** [26KontFebruar_IMAx3012_LF.pdf, s. 8, 11–12]
Originalkoden har `pts = np.random.rand(10,2)`, `pts[:,0] *= 3.0` og `f = x*x*y`, altså punkter i $[0,3]\times[0,1]$.

1. **(try)** Hvilket område trengs? _Svar: $1\le x\le2$ og $-1\le y\le1$._
2. **(try)** Hvordan flytter du $x$-koordinatene fra $[0,1]$ til $[1,2]$? _Svar: `pts[:,0] += 1.0`, som erstatter `_= 3.0`.\*
3. **(try)** Hvordan skalerer du $y$-koordinatene fra $[0,1]$ til $[-1,1]$? *Svar: `pts[:,1] = pts[:,1]*2.0 - 1.0` (ny linje).\*
4. **(try)** Hvilken linje bytter integranden? _Svar: `f = np.sin(x**2+y**2)`._
5. Resten (`Delaunay`, `avg`, `u`, `v`, `Muv`, `dA`, `svar`) er uendret.
6. **(try, 11b)** Hvordan integrerer du over enhetsdisken? *Svar: skaler til $[-1,1]^2$ med `pts = pts*2.0 - 1.0`, og fjern punktene utenfor med `pts = pts[pts[:,0]**2 + pts[:,1]**2 <= 1]`.\*

## Exam traps

- **`dblquad` kaller alltid `f(y, x)`**: `lambda x, y:` bytter rollene og gir stille et feil svar. Grensene må være _funksjoner_ (`lambda x: x**2`), ikke uttrykk med en udefinert `x`. Snudde grenser gir motsatt fortegn. [Forelesning27.pdf, Løsning 10; Forelsening4.pdf, «OBS: rekkefølgen»]
- **`tplquad`, to fallgruver samtidig**: `f(z, y, x)`, og `u, v` tar `(x, y)`, ikke `(y, x)`. [Forelesning7.pdf, «OBS: rekkefølgen på argumentene»]
- **Glemme Jacobien i numerikk**: i sylinderkoordinater må integranden inneholde $r$. I LF-en er det `velt = lambda z,y,x: x`. [Høst2025_IMAA3012_LF.pdf, s. 9]
- **Funksjonen tar to argumenter, men bruker bare ett**: `lambda y,x: (y**3)*np.sqrt(1+y**2)` er riktig selv om `x` ikke inngår. [26KontFebruar_IMAx3012_LF.pdf, s. 17]
- **Delaunay dekker bare det konvekse skallet**: tilfeldige punkter når ikke randen, så området blir underestimert. Prøve 2025 5b legger derfor inn punkter på topp, bunn og sidevegg. For ikke-konvekse områder blir det ekstra galt. [25Prove_IMAx3012_LF.pdf, s. 7–9]
- **2D → 3D**: alle fem stedene må endres samtidig: dimensjon, `s`, `/4`, `reshape(n,3,3)` og `1/6`. [26KontFebruar_IMAx3012_LF.pdf, s. 13]
- **Gjenkjenne figuren fra koden**: `pts` med 3 kolonner betyr 3D. Et filter $x^2+y^2<1$ med fri $z$ betyr sylinder, ikke kule. [26Kont_IMAx3012_LF.pdf, s. 5]

## Past exam tasks

- **V2026-feb task 11a–c (9 p.)**: endre Delaunay-koden til (a) rektangelet $[1,2]\times[-1,1]$, (b) enhetsdisken og (c) en 3D-kube med $f=x^2+y^2+z^2$. [26KontFebruar_IMAx3012_LF.pdf, s. 11–13]
- **V2026-mai task 7**: les Delaunay-kode og avgjør hva som regnes ut. Svar: volum av sylinder med radius 1 og høyde 2. [26Kont_IMAx3012_LF.pdf, s. 4–5]
- **Prøve 2025 task 5**: utvid 2D-Delaunay til 3D for $\int_0^{2\pi}\int_0^2\int_0^4r\,dz\,dr\,d\theta$ (sylindervolum $16\pi$), med punkter på randen i (b). [25Prove_IMAx3012_LF.pdf, s. 5–9]
- **Prøve 2025 task 3a–c**: `sympy.integrate` ($\tfrac{71}{210}$), `dblquad` ($\approx0.74717$) og `tplquad` ($\approx0$). [25Prove_IMAx3012_LF.pdf, s. 2–4]
- **H2025 task 11b–d / V2026-feb task 13b–d**: areal med sympy, tyngdepunkt eller treghetsmoment med `dblquad`, volum med `tplquad`. [Høst2025_IMAA3012_LF.pdf, s. 8–9; 26KontFebruar_IMAx3012_LF.pdf, s. 16–17]
- **Prøve 2025 task 6**: vektet gjennomsnitt av celledata med overlapp og hjørnevekter $0.075^2$.
  > GAP: oppgaven bygger på øving 3 (oppg. 12–13), som ikke ligger i prosjektet. [25Prove_IMAx3012_LF.pdf, s. 10–13]

## Test yourself

**Q:** For hvilken $f$ gir midtpunktregelen eksakt svar for alle $n$: $3+x-2y$, $x^2$, $xy^2$ eller $e^{x+y}$?
**A:** $f=3+x-2y$. Lineære ledd integreres eksakt per rute. $x^2$ gir feilen $h^2/12$ per rute, og $e^{x+y}$ underestimeres fordi den er konveks. [Forelesning28.pdf, Løsning 25]

**Q:** Skriv `tplquad`-kallet for $\iiint_Ty\,dV$ over tetraederet $0\le x\le1$, $0\le y\le1-x$, $0\le z\le1-x-y$.
**A:** `integrate.tplquad(lambda z,y,x: y, 0, 1, 0, lambda x: 1-x, 0, lambda x,y: 1-x-y)`, som skal gi $\tfrac1{24}$. [Forelesning7.pdf, «Eksempel: sjekk mot Eksempel 1.20»]

**Q:** En Delaunay-kode bruker `pts` med tre kolonner, beholder punktene med $x^2+y^2<1$ og lar $z\in[0,2]$. Hva regnes ut med $f=1$?
**A:** Volumet av en sylinder med radius 1 og høyde 2. [26Kont_IMAx3012_LF.pdf, s. 5]

**Q:** Hvilke linjer endres når 2D-Delaunay-koden skal integrere $x^2+y^2+z^2$ over $[0,1]^3$?
**A:**

- `rand(N,3)`
- `s = pts[tri.simplices[:,3]]`
- `avg = 1/4*(p+q+r+s)`
- `z = avg[:,2]`
- `w = s-p`
- `Muv = column_stack((u,v,w)).reshape(n,3,3)`
- `dA = abs(1/6*det(Muv))`

[26KontFebruar_IMAx3012_LF.pdf, s. 13]

**Q:** Hvorfor brukes `r = R*np.sqrt(u)` når man trekker tilfeldige punkter i en sylinder?
**A:** For å få punktene uniformt fordelt over disken, slik kommentaren i LF sier («uniformt fordelt»).

> GAP: kildene forklarer ikke hvorfor $\sqrt u$ gir uniform fordeling. [25Prove_IMAx3012_LF.pdf, s. 6]

## Sources

- [IMAX3012.pdf, s. 40–42, 58–59]
- [Forelsening4.pdf, lysbilde 11–24 (Del 2)]
- [Forelesning7.pdf, lysbilde 7–18 (Del 2)]
- [formelarkpython.py]
- [Forelesning27.pdf, Løsning 10]
- [Forelesning28.pdf, Løsning 25]
- [26KontFebruar_IMAx3012_LF.pdf, s. 8, 11–13, 16–17]
- [26Kont_IMAx3012_LF.pdf, s. 4–5]
- [25Prove_IMAx3012_LF.pdf, s. 2–13]
- [Høst2025_IMAA3012_LF.pdf, s. 8–9]---
  slug: 13-numerisk-integrasjon
  title: Numerisk integrasjon i Python – midtpunktregel, dblquad/tplquad og Delaunay-triangulering
  topic: multiple-integraler
  exam_weight: high
  exam_weight_note: "Delaunay-kode på 3 av 4 sett (V2026-feb 11, 9 poeng; V2026-mai 7; Prøve 2025 5); dblquad/tplquad/sympy i langsvar på alle 4 (H2025 11b–d, V2026-feb 13b–d, Prøve 2025 3); F27 oppg. 10, F28 oppg. 25"
  builds_on: [04-dobbeltintegral-rektangel, 05-generelle-omrader, 09-trippelintegraler-kartesisk, 10-sylinderkoordinater]
  used_in: [16-flateintegraler, 31-varmeligning-semidiskretisering]
  sources: ["IMAX3012.pdf", "Forelsening4.pdf", "Forelesning7.pdf", "formelarkpython.py", "Forelesning27.pdf", "Forelesning28.pdf", "26KontFebruar_IMAx3012_LF.pdf", "26Kont_IMAx3012_LF.pdf", "25Prove_IMAx3012_LF.pdf", "Høst2025_IMAA3012_LF.pdf"]

---

## Pretest

**Q:** I hvilken rekkefølge tar funksjonen i `dblquad(f, a, b, g, h)` argumentene sine?
**A:** `f(y, x)`: den indre variabelen først. `a, b` er de ytre grensene (for `x`), og `g, h` er grensefunksjonene for `y`. [Forelsening4.pdf, «scipy.integrate.dblquad: syntaks»; Forelesning27.pdf, Løsning 10]

**Q:** Hvor mye mindre blir feilen i midtpunktregelen når du dobler $n$?
**A:** Omtrent fire ganger mindre, fordi feilen er $O(1/n^2)$. [Forelsening4.pdf, «Nøyaktighet», «Konvergens»]

**Q:** Hva er arealet av en trekant med kantvektorer $\mathbf{u}$ og $\mathbf{v}$?
**A:** $\tfrac12\lvert\det[\mathbf{u}\ \mathbf{v}]\rvert$, som i koden er `dA = np.abs(1/2*np.linalg.det(Muv))`. [26KontFebruar_IMAx3012_LF.pdf, s. 12]

## Mental model

Numerisk integrasjon er Riemannsummen der du stopper på en endelig $n$ i stedet for å ta grensen. Del området i småbiter, evaluer $f$ i ett punkt per bit, gang med bitens størrelse og summer. [Forelsening4.pdf, «Repetisjon: dobbeltintegralet som grenseverdi»] Kursets tre verktøy gjør dette på hver sin måte:

1. **Midtpunktregelen på et gitter** (`np.meshgrid`): rektangulære ruter, $f$ i midtpunktet. Den er enkel, men krever en boks, så andre former må maskeres eller transformeres. [Forelsening4.pdf; Forelesning7.pdf, «Hva med områder som ikke er bokser?»]
2. **`scipy.integrate.dblquad`/`tplquad`**: ferdige og presise rutiner der du bare gir integrand og grenser. Fellen er argumentrekkefølgen. [Forelsening4.pdf; Forelesning7.pdf]
3. **Delaunay-triangulering** (`scipy.spatial.Delaunay`): strø punkter i området og la Delaunay binde dem sammen til trekanter (2D) eller tetraedre (3D). Evaluer $f$ i tyngdepunktet til hver bit, og gang med arealet $\tfrac12\lvert\det\rvert$ eller volumet $\tfrac16\lvert\det\rvert$. [26KontFebruar_IMAx3012_LF.pdf, s. 12–13; 25Prove_IMAx3012_LF.pdf, s. 6–7]
   Eksamen ber typisk om å _endre_ en gitt kode: flytte eller skalere punktene til et nytt område, bytte integrand, eller gå fra 2D til 3D. [26KontFebruar_IMAx3012_LF.pdf, s. 11–13]

## Concepts and definitions

- **Midtpunktregelen (2D)**: $\iint_Rf\,dA\approx\sum_{i,j}f(x_i^*,y_j^*)\Delta x\Delta y$, der $(x_i^*,y_j^*)$ er midtpunktet i hver rute. [Forelsening4.pdf, «Midtpunktregelen»]
- **Feilorden**: $O(1/n^2)$, en rett linje med stigning $-2$ i log-log-plott. I 3D koster hver dobling av $n$ $2^3=8$ ganger så mange punkter. [Forelsening4.pdf, «Konvergens»; Forelesning7.pdf, «Konvergens»]
- **Eksakt for lineære $f$**: midtpunktregelen gir eksakt svar for $f=a+bx+cy$ (og for $f=xy$), fordi $x-x_i$ er odde om midtpunktet. [Forelesning28.pdf, Løsning 25; Forelsening4.pdf, «Regneeksempel for hånd»]
- **`np.meshgrid`**: lager 2D- eller 3D-koordinatmatriser fra 1D-vektorer. I 3D bør du bruke `indexing='ij'` så indeksene $(i,j,k)$ henger naturlig sammen. [Forelsening4.pdf, «NumPy: å lage et gitter»; Forelesning7.pdf, «NumPy: Indeksering»]
- **Ikke-bokser**: to strategier. (1) Masker gitteret, altså sett $f=0$ utenfor (`np.where`). (2) Bytt koordinatsystem først, som nesten alltid er å foretrekke. [Forelesning7.pdf, «Hva med områder som ikke er bokser?»]
- **`dblquad(f, a, b, g, h)`**: beregner $\int_a^b\int_{g(x)}^{h(x)}f(y,x)\,dy\,dx$. [Forelsening4.pdf, «dblquad: syntaks»]
- **`tplquad(f, a, b, g, h, u, v)`**: beregner $\int_a^b\int_{g(x)}^{h(x)}\int_{u(x,y)}^{v(x,y)}f(z,y,x)\,dz\,dy\,dx$. `f` tar `(z, y, x)`, `g, h` tar `x`, og `u, v` tar `(x, y)`. [Forelesning7.pdf, «SciPy: tplquad», «OBS: rekkefølgen»]
- **`sympy.integrate`**: symbolsk, ett integral om gangen fra innerst til ytterst, for eksempel `sp.integrate(f, (y, 0, x))`. [formelarkpython.py]
- **Delaunay-integrasjon (2D)**: punktene `pts` trianguleres, og hjørnene `p, q, r` hentes med `pts[tri.simplices[:,k]]`. Deretter `avg = (p+q+r)/3`, `u = q-p`, `v = r-p` og `dA = |½ det[u v]|`, som gir `svar = sum(dA*f(avg))`. [26KontFebruar_IMAx3012_LF.pdf, s. 8, 12]
- **Delaunay-integrasjon (3D)**: fire hjørner `p, q, r, s`, `avg = (p+q+r+s)/4` og `dV = |det[u v w]|/6`. [26KontFebruar_IMAx3012_LF.pdf, s. 13; 25Prove_IMAx3012_LF.pdf, s. 6–7]
  > GAP: Delaunay-metoden er ikke gjennomgått i forelesningslysbildene eller notatene i prosjektet. Den kjennes bare fra eksamenskoden og LF-ene (antakelig fra Jupyter-notatene eller en øving, som ikke er lastet opp).

## Visuals

- **Gitter med midtpunkter** · diagram [Forelsening4.pdf, «Gitter for numerisk integrasjon»; IMAX3012.pdf, s. 42, Figur 1.13]
  - Rektangelet $[a,b]\times[c,d]$ med rutenett $\Delta x\times\Delta y$. Hver rute $R_{ij}$ har en prikk i midtpunktet $(x_i^*,y_j^*)$.
- **Konvergens av midtpunktregelen** · log-log-plott [Forelsening4.pdf, «Konvergens: feil vs. antall gitterpunkter»]
  - $x$-akse: $n$ (gitterpunkter per akse) fra $2^1$ til $2^7$. $y$-akse: absolutt feil fra $10^{-4}$ til $10^0$. Datapunktene $(2,0.6667)$, $(8,0.0417)$, $(32,0.0026)$, $(128,0.00016)$ legges på en referanselinje med stigning $-2$.
- **Delaunay-triangulering av tilfeldige punkter** · plott [26KontFebruar_IMAx3012_LF.pdf, s. 8, 12]
  - 10 tilfeldi
