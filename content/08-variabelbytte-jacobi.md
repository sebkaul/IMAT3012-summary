-· to paneler med pil [IMAX3012.pdf, s. 38; Forelsening4.pdf, lysbilde 4]

- Venstre: rektangelet $S$ med et lite rutenett. Høyre: det krumme bildet $R$, der rutene er deformerte. Én liten rute $du\,dv$ og bildet av den er fremhevet, med merket «areal $\approx|J|\,du\,dv$».
- **Ellipse som strukket disk** · to paneler [IMAX3012.pdf, s. 39, Eks. 1.16; Forelsening4.pdf, lysbilde 8]
  - Enhetsdisken $u^2+v^2<1$ til venstre, og ellipsen $x^2/a^2+y^2/b^2<1$ til høyre. Piler: $x=au$, $y=bv$. Merk arealene $\pi$ og $\pi ab$.
- **Område mellom fire parabler** · plott [IMAX3012.pdf, s. 39, Eks. 1.17; Forelsening4.pdf, lysbilde 9]
  - Kurvene $y=x^2$, $y=2x^2$, $x=y^2$, $x=3y^2$ med det lille krumme området $D$ skravert. Innfelt: rektangelet $1\le u\le2$, $1\le v\le3$ i $uv$-planet.
- **Forskjøvet halvdisk** · plott [25Prove_IMAx3012_LF.pdf, s. 5, Figur 2]
  - Sirkelen $x^2+(y-3)^2=4$ med den øvre halvdelen over $y=3$ skravert. Nytt «origo» i $(0,3)$, med $u$ som radius og $v$ som vinkel.
- **Interactive plot**: ellipsetransformasjonen $x=au$, $y=bv$. Slidere for $a$ og $b$. Vis enhetsdisken, bildet og $|J|=ab$, og arealet $\pi ab$ live. [IMAX3012.pdf, s. 39]
  > GAP: kursmaterialet gir ingen konkrete tallverdier for $a,b$. Velg et område i siden, for eksempel $[0.5,3]$.

## Equations

> GAP: kursmaterialet oppgir ingen enheter for dette temaet. Enhetskolonnen står derfor som «—».

### Jacobideterminanten

$$\frac{\partial(x,y)}{\partial(u,v)}=\begin{vmatrix}\dfrac{\partial x}{\partial u}&\dfrac{\partial x}{\partial v}\\[2mm]\dfrac{\partial y}{\partial u}&\dfrac{\partial y}{\partial v}\end{vmatrix}$$
| Symbol | Meaning | Unit |
|---|---|---|
| $x=g(u,v),\ y=h(u,v)$ | transformasjonen | — |
| $x_u,x_v,y_u,y_v$ | partiellderiverte | — |
[IMAX3012.pdf, s. 38, Def. 1.5]

### Variabelbytte for dobbeltintegraler (1.7)

$$\iint_R f(x,y)\,dA=\iint_S f\big(g(u,v),h(u,v)\big)\left|\frac{\partial(x,y)}{\partial(u,v)}\right|du\,dv$$
| Symbol | Meaning | Unit |
|---|---|---|
| $R$ | område i $xy$-planet | — |
| $S$ | tilsvarende område i $uv$-planet | — |
| $\lvert\partial(x,y)/\partial(u,v)\rvert$ | arealskaleringsfaktor | — |
Forutsetter en én-til-én, kontinuerlig deriverbar transformasjon. I én variabel blir Jacobien bare $g'(x)$. [Forelsening4.pdf, lysbilde 6; IMAX3012.pdf, s. 38]

### Invers Jacobi

$$\frac{\partial(x,y)}{\partial(u,v)}=\frac{1}{\partial(u,v)/\partial(x,y)}$$
| Symbol | Meaning | Unit |
|---|---|---|
| $\partial(u,v)/\partial(x,y)$ | Jacobien til den inverse avbildningen | — |
Brukes når $u,v$ er gitt som funksjoner av $x,y$. [IMAX3012.pdf, s. 39–40]

## Worked example

**Eks. 1.16: arealet av ellipsen $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}<1$** [IMAX3012.pdf, s. 39; Forelsening4.pdf, lysbilde 8]

1. **Velg transformasjon**: $x=au$, $y=bv$. Da er ellipsen $E$ bildet av enhetsdisken $D:\ u^2+v^2<1$ (én-til-én for $a,b>0$).
2. **Jacobi**: $\dfrac{\partial(x,y)}{\partial(u,v)}=\begin{vmatrix}a&0\\0&b\end{vmatrix}=ab$.
3. **Variabelbytte**: $\text{Areal}(E)=\iint_E dx\,dy=\iint_D ab\,du\,dv=ab\cdot\text{Areal}(D)$.
4. **Svar**: $ab\cdot\pi=\pi ab$.

## Faded example

**Prøve 2025 oppgave 4: nytt integrasjonsområde for $D$, halvsirkelen innenfor $x^2+(y-3)^2=4$ over $y=3$, under $\mathbf{r}(u,v)=u\cos v\,\mathbf{i}+(u\sin v+3)\,\mathbf{j}$** [25Prove_IMAx3012_LF.pdf, s. 4–5]

1. Tolk transformasjonen: $x=u\cos v$ og $y=u\sin v+3$. Det er polarkoordinater med origo flyttet til $(0,3)$, der $u$ er radius og $v$ er vinkel.
2. **(try)** Sett inn i sirkellikningen. Hva blir randen? _Svar: $u^2\cos^2v+u^2\sin^2v=4\Rightarrow u=2$._
3. **(try)** Hvilke $u$-verdier dekker innsiden? _Svar: $0\le u\le2$._
4. **(try)** «Over linjen $y=3$» betyr $u\sin v\ge0$. Hvilke $v$? _Svar: $0\le v\le\pi$._
5. **Svar**: $S=\{(u,v)\mid0\le u\le2,\ 0\le v\le\pi\}$, alternativ (a).
6. **(try)** Hva blir $|\partial(x,y)/\partial(u,v)|$? _Svar: $u$, samme som for vanlige polarkoordinater, fordi forskyvningen $+3$ forsvinner ved derivasjon._

## Exam traps

- **Feil retning på Jacobien**: $\partial(r,\theta)/\partial(x,y)=1/r$, ikke $r$. Bruk alltid $\partial(\text{gamle})/\partial(\text{nye})$ i formelen, eller inverter. [Forelesning28.pdf, Løsning 27 (a); IMAX3012.pdf, s. 39–40]
- **Glemme absoluttverdien**: formelen bruker $\big|\partial(x,y)/\partial(u,v)\big|$. For polarkoordinater er $|r|=r$ fordi $r\ge0$. [Forelsening4.pdf, lysbilde 6–7]
- **Velge alternativ som bare «ser likt ut»**: i Prøve 4 er (c) bare sirkellikningen skrevet om i $u,v$, ikke det nye området. Sett transformasjonen inn i randlikningene. [25Prove_IMAx3012_LF.pdf, s. 4–5]
- **Ikke-bijektiv transformasjon**: hvis $S$ dekker $R$ flere ganger, telles arealet flere ganger, som $r=\cos\theta$ over $[0,2\pi]$. [IMAX3012.pdf, s. 38, fotnote; Forelesning28.pdf, Løsning 39b]

> SOURCE ERROR: i Eks. 1.17 står linjen «$\frac{\partial(x,y)}{\partial(u,v)}=\frac{1}{\partial(u,v)/\partial(x,y)}=\frac{\partial(x,y)}{\partial(u,v)}=\frac{1}{3u^2v^2}$», der midtleddet er en gjentakelse. Mellomregningen $3/(x^2y^2)\cdot\dots$ er også rotete. Riktig er $\partial(u,v)/\partial(x,y)=3/(x^2y^2)=3u^2v^2$ (fordi $uv=1/(xy)$), og dermed $\partial(x,y)/\partial(u,v)=1/(3u^2v^2)$. [IMAX3012.pdf, s. 39–40]

## Past exam tasks

- **Prøve 2025 task 4**: finn $S$ for den forskjøvne polartransformasjonen. Svar: $0\le u\le2$, $0\le v\le\pi$. [25Prove_IMAx3012_LF.pdf, s. 4–5]
- Generelt variabelbytte (utover polar, sylinder og kule) er ikke spurt på de tre ordinære/kont-settene.

## Test yourself

**Q:** Finn arealet av området mellom $y=x^2$, $y=2x^2$, $x=y^2$, $x=3y^2$.
**A:** Med $u=y/x^2\in[1,2]$ og $v=x/y^2\in[1,3]$: $\iint\tfrac1{3u^2v^2}\,du\,dv=\tfrac13\cdot\tfrac12\cdot\tfrac23=\tfrac19$. [IMAX3012.pdf, s. 39–40, Eks. 1.17]

**Q:** Vis at Jacobideterminanten for polarkoordinater er $r$.
**A:** $\begin{vmatrix}\cos\theta&-r\sin\theta\\\sin\theta&r\cos\theta\end{vmatrix}=r\cos^2\theta+r\sin^2\theta=r$. [Forelsening4.pdf, lysbilde 7]

**Q:** Hvilken begrunnelse for faktoren $r$ i $dA=r\,dr\,d\theta$ er riktig: «$\partial(r,\theta)/\partial(x,y)=r$» eller «polarrektangelet har sider $\Delta r$ og $r\Delta\theta$»?
**A:** Den andre. $\partial(r,\theta)/\partial(x,y)=1/r$. [Forelesning28.pdf, Løsning 27]

**Q:** Hvorfor gjør vi ofte transformasjonen slik at det nye området blir et rektangel?
**A:** Da blir grensene konstante og iterasjonen enkel. [IMAX3012.pdf, s. 39]

## Sources

- [IMAX3012.pdf, s. 37–40, 71–72]
- [Forelsening4.pdf, lysbilde 3–10]
- [Forelesning28.pdf, Løsning 27, 39]
- [25Prove_IMAx3012_LF.pdf, s. 4–5]--
  slug: 08-variabelbytte-jacobi
  title: Variabelbytte i dobbeltintegraler – transformasjoner og Jacobideterminanten
  topic: multiple-integraler
  exam_weight: low
  exam_weight_note: "Generelt variabelbytte spurt direkte kun i Prøve 2025 4 (forskjøvet polar); Jacobi-ideen bærer polar/sylinder/kule (side 07, 10, 11) og flateareal (side 16); begrunnelse for faktoren r i F28 oppg. 27"
  builds_on: [03-integrasjon-og-polar-repetisjon, 07-polarkoordinater-dobbeltintegral]
  used_in: [10-sylinderkoordinater, 11-kulekoordinater, 16-flateintegraler]
  sources: ["IMAX3012.pdf", "Forelsening4.pdf", "Forelesning28.pdf", "25Prove_IMAx3012_LF.pdf"]

---

## Pretest

**Q:** Hvilken énvariabelregel er variabelbytte for dobbeltintegraler en generalisering av?
**A:** Substitusjonsregelen $\int_a^bf(g(x))g'(x)\,dx=\int_c^df(u)\,du$. [IMAX3012.pdf, s. 37; Forelsening4.pdf, lysbilde 3]

**Q:** Hva blir Jacobideterminanten for polarkoordinater?
**A:** $\partial(x,y)/\partial(r,\theta)=r$. [IMAX3012.pdf, s. 38–39; Forelsening4.pdf, lysbilde 7]

**Q:** Hvis $\partial(u,v)/\partial(x,y)=3u^2v^2$, hva er $\partial(x,y)/\partial(u,v)$?
**A:** $1/(3u^2v^2)$. Inverse transformasjoner har inverse Jacobideterminanter. [IMAX3012.pdf, s. 39–40, Eks. 1.17]

## Mental model

En transformasjon $x=g(u,v)$, $y=h(u,v)$ flytter et område $S$ i $uv$-planet over på $R$ i $xy$-planet. Underveis blir små ruter $du\,dv$ strukket eller krympet. [IMAX3012.pdf, s. 38; Forelsening4.pdf, lysbilde 4] Jacobideterminanten er den lokale strekkfaktoren for areal, så du må gange integranden med den for å telle arealet riktig. Det er akkurat hvor $g'(x)$ kommer fra i én variabel. [Forelsening4.pdf, lysbilde 6] Polarkoordinater er bare ett spesialtilfelle, med faktor $r$. [Forelsening4.pdf, lysbilde 7] Trikset er å velge en transformasjon som gjør et vanskelig område til et rektangel, som en ellipse til en disk eller fire parabler til en boks. Ofte er det enklest å definere $u,v$ som funksjoner av $x,y$ og så invertere Jacobien. [IMAX3012.pdf, s. 39]

## Concepts and definitions

- **Transformasjon**: et sett likninger $x=g(u,v)$, $y=h(u,v)$. $g,h$ antas kontinuerlig deriverbare, og man ønsker vanligvis at avbildningen er én-til-én (bijektiv) mellom $S$ og $R$. [IMAX3012.pdf, s. 38, Def. 1.4; Forelsening4.pdf, lysbilde 4]
- **Jacobideterminant**: $\dfrac{\partial(x,y)}{\partial(u,v)}=\begin{vmatrix}x_u&x_v\\y_u&y_v\end{vmatrix}$. Strekene betyr determinant. [IMAX3012.pdf, s. 38, Def. 1.5; Forelsening4.pdf, lysbilde 5]
- **Variabelbytteformelen (1.7)**: $\iint_Rf\,dA=\iint_Sf(g,h)\left|\dfrac{\partial(x,y)}{\partial(u,v)}\right|du\,dv$. [Forelsening4.pdf, lysbilde 6; IMAX3012.pdf, s. 38]
- **Invers Jacobi**: $\dfrac{\partial(x,y)}{\partial(u,v)}=1\Big/\dfrac{\partial(u,v)}{\partial(x,y)}$. [IMAX3012.pdf, s. 39–40]
- **Sunnhetssjekk**: den generelle teorien gir nøyaktig samme $dA=r\,dr\,d\theta$ som det geometriske argumentet. [Forelsening4.pdf, lysbilde 7]
- **Kobling til flateintegraler**: $\|\mathbf{r}_u\times\mathbf{r}_v\|=\sqrt{\det(J^\top J)}$ er den naturlige generaliseringen av $|\partial(x,y)/\partial(u,v)|$ når avbildningen går fra 2D inn i 3D. [IMAX3012.pdf, s. 71–72]

## Visuals

- **$S$ i $uv$-planet avbildes på $R$ i $xy$-planet**
