# Indefinite, Definite & Multiple Integrals with Applications

> **Chapter:** `15-integrals-and-applications`  
> **Tags:** `#high-yield` `#calculus` `#10sec`

---

## Quick-Recall Table (See X → Do Y)

| Question Trigger (If you see...) | Instant Move (10-sec Formula / Trick) | Tag |
|---|---|---|
| $\int e^x [f(x) + f'(x)]\,dx$ | Answer is immediately $e^x f(x) + C$ | `#10sec` |
| $\int_{-a}^a f(x)\,dx$ | $0$ if $f$ is **odd**; $2\int_0^a f(x)\,dx$ if $f$ is **even** | `#10sec` |
| $\int_a^b \frac{f(x)}{f(x) + f(a+b-x)}\,dx$ | Answer is always $\frac{b - a}{2}$ | `#10sec` |
| $\int_0^{\pi/2} \sin^m x \cos^n x\,dx$ | Use **Wallis's Formula** (or Beta-Gamma function) | `#10sec` |
| $\frac{d}{dx} \int_{g(x)}^{h(x)} f(t)\,dt$ | **Leibniz Rule:** $f(h(x))h'(x) - f(g(x))g'(x)$ | `#high-yield` |
| Polar change in double integral | $dx\,dy \to r\,dr\,d\theta$ (Jacobian $= r$) | `#10sec` |

---

## 1.1 Standard Indefinite Integrals & Integration by Substitution

### Core Standard Forms
| Integral | Result ($+ C$) | Integral | Result ($+ C$) |
|---|---|---|---|
| $\int x^n\,dx$ ($n\ne -1$) | $\frac{x^{n+1}}{n+1}$ | $\int \frac{dx}{x}$ | $\ln\|x\|$ |
| $\int \frac{dx}{x^2 + a^2}$ | $\frac{1}{a}\tan^{-1}\frac{x}{a}$ | $\int \frac{dx}{x^2 - a^2}$ | $\frac{1}{2a}\ln\left\|\frac{x-a}{x+a}\right\|$ |
| $\int \frac{dx}{\sqrt{a^2 - x^2}}$ | $\sin^{-1}\frac{x}{a}$ | $\int \frac{dx}{\sqrt{x^2 \pm a^2}}$ | $\ln\left\|x + \sqrt{x^2 \pm a^2}\right\|$ |
| $\int \sqrt{a^2 - x^2}\,dx$ | $\frac{x}{2}\sqrt{a^2-x^2} + \frac{a^2}{2}\sin^{-1}\frac{x}{a}$ | $\int \tan x\,dx$ | $\ln\|\sec x\|$ |
| $\int \sec x\,dx$ | $\ln\|\sec x + \tan x\|$ | $\int \csc x\,dx$ | $\ln\|\csc x - \cot x\|$ |

- **Integration by Substitution:** If integrand has $f(g(x))\,g'(x)\,dx$, set $u = g(x) \implies du = g'(x)\,dx$.
  - Special case: $\int \frac{f'(x)}{f(x)}\,dx = \ln|f(x)| + C$.

---

## 1.2 Integration by Partial Fractions & By Parts

### Partial Fractions (for proper rational $\frac{P(x)}{Q(x)}$, $\deg P < \deg Q$)
| Denominator Factor | Partial Fraction Decomposition |
|---|---|
| $(x - a)(x - b)$ | $\frac{A}{x - a} + \frac{B}{x - b}$ |
| $(x - a)^2$ | $\frac{A}{x - a} + \frac{B}{(x - a)^2}$ |
| $(x - a)(x^2 + bx + c)$ | $\frac{A}{x - a} + \frac{Bx + C}{x^2 + bx + c}$ |

### Integration by Parts (ILATE Rule)
$$\int u\,v\,dx = u \int v\,dx - \int \left(\frac{du}{dx} \int v\,dx\right) dx$$
Choose $u$ (first function) in order of **I**nverse trig $\to$ **L**ogarithmic $\to$ **A**lgebraic $\to$ **T**rigonometric $\to$ **E**xponential.
- **Classic $e^{ax}$ Formulas:**
  $$\int e^{ax}\sin bx\,dx = \frac{e^{ax}}{a^2+b^2}(a\sin bx - b\cos bx) + C$$
  $$\int e^{ax}\cos bx\,dx = \frac{e^{ax}}{a^2+b^2}(a\cos bx + b\sin bx) + C$$

---

## 1.3 Definite Integral as Limit of a Sum & Fundamental Theorem

- **Limit of a Sum (Riemann Sum):**
  $$\int_a^b f(x)\,dx = \lim_{n \to \infty} \frac{b-a}{n} \sum_{r=1}^n f\left(a + r\frac{b-a}{n}\right)$$
  **MCQ Conversion Rule:** $\lim_{n \to \infty} \frac{1}{n} \sum_{r=1}^{kn} f\left(\frac{r}{n}\right) = \int_0^k f(x)\,dx$ (replace $\frac{r}{n} \to x$, $\frac{1}{n} \to dx$).

- **Fundamental Theorem of Calculus (FTC):**
  1. If $F'(x) = f(x)$, then $\int_a^b f(x)\,dx = F(b) - F(a)$.
  2. **Leibniz Rule (Differentiation under integral sign):**
     $$\frac{d}{dx} \int_{g(x)}^{h(x)} f(t)\,dt = f(h(x))\,h'(x) - f(g(x))\,g'(x)$$

---

## 1.4 Properties of Definite Integrals

| Property | Formula |
|---|---|
| **P0–P1 (Dummy & Flip)** | $\int_a^b f(x)\,dx = -\int_b^a f(x)\,dx$; $\int_a^a f(x)\,dx = 0$ |
| **P2 (Splitting)** | $\int_a^b f(x)\,dx = \int_a^c f(x)\,dx + \int_c^b f(x)\,dx$ |
| **P3–P4 (King's Property)** | $\int_a^b f(x)\,dx = \int_a^b f(a+b-x)\,dx$; $\int_0^a f(x)\,dx = \int_0^a f(a-x)\,dx$ |
| **P5 (2a Split)** | $\int_0^{2a} f(x)\,dx = \int_0^a [f(x) + f(2a-x)]\,dx$ ($=2\int_0^a f$ if $f(2a-x)=f(x)$; $=0$ if $-f(x)$) |
| **P6 (Even / Odd)** | $\int_{-a}^a f(x)\,dx = \begin{cases} 2\int_0^a f(x)\,dx & \text{if } f(-x)=f(x) \\ 0 & \text{if } f(-x)=-f(x) \end{cases}$ |
| **P7 (Periodic, period $T$)** | $\int_0^{nT} f(x)\,dx = n\int_0^T f(x)\,dx$ |

---

## 1.5 Double & Triple Integrals, Change of Order & Jacobian

- **Double Integral:** $\iint_R f(x, y)\,dx\,dy$ evaluated as an iterated integral $\int_a^b \left(\int_{g_1(x)}^{g_2(x)} f(x, y)\,dy\right) dx$.
- **Change of Order of Integration:** When inner integral is hard (e.g., $\int_0^1 \int_x^1 e^{y^2}\,dy\,dx$), sketch the region $R$ and swap $dy\,dx \leftrightarrow dx\,dy$ with new limits!
- **Change of Variables (Jacobian):**
  - 2D: $\iint_R f(x, y)\,dx\,dy = \iint_{R'} f(x(u,v), y(u,v))\,|J|\,du\,dv$, where $J = \frac{\partial(x,y)}{\partial(u,v)} = \begin{vmatrix} x_u & x_v \\ y_u & y_v \end{vmatrix}$.
  - **Polar ($x=r\cos\theta, y=r\sin\theta$):** $dx\,dy = r\,dr\,d\theta$ ($J = r$).
  - **Cylindrical ($x=r\cos\theta, y=r\sin\theta, z=z$):** $dx\,dy\,dz = r\,dr\,d\theta\,dz$.
  - **Spherical ($x=\rho\sin\phi\cos\theta, y=\rho\sin\phi\sin\theta, z=\rho\cos\phi$):** $dx\,dy\,dz = \rho^2 \sin\phi\,d\rho\,d\phi\,d\theta$.

---

## 1.6 Applications: Area, Volume, Centre of Gravity & Moments of Inertia

| Application | Single / Multiple Integral Formula |
|---|---|
| **Area between curves** | $A = \int_a^b [f(x) - g(x)]\,dx = \iint_R dx\,dy$ (Polar: $\frac{1}{2}\int r^2\,d\theta$) |
| **Volume of Solid of Revolution** | Around $x$-axis: $V = \pi \int_a^b y^2\,dx$; 3D: $V = \iiint_V dx\,dy\,dz$ |
| **Mass of Lamina / Solid** | $M = \iint_R \rho(x, y)\,dA$ (uniform $\rho \Rightarrow M = \rho A$) |
| **Centre of Gravity (Centroid)** | $\bar{x} = \frac{\iint x\,\rho\,dA}{\iint \rho\,dA}, \quad \bar{y} = \frac{\iint y\,\rho\,dA}{\iint \rho\,dA}$ |
| **Moments of Inertia (MI)** | $I_x = \iint y^2 \rho\,dA$, $I_y = \iint x^2 \rho\,dA$, $I_O = I_x + I_y = \iint (x^2+y^2)\rho\,dA$ |

> **Dirichlet's Triple Integral Shortcut:** Over the positive octant $x,y,z \ge 0$ with $x+y+z \le 1$:
> $$\iiint x^{l-1} y^{m-1} z^{n-1}\,dx\,dy\,dz = \frac{\Gamma(l)\Gamma(m)\Gamma(n)}{\Gamma(l+m+n+1)}$$

---

## Tricks & Shortcuts

### Trick 1: King's Property $\frac{b-a}{2}$ Pattern `#10sec`
- **Rule:** Any integral of the form $\int_a^b \frac{f(x)}{f(x) + f(a+b-x)}\,dx$ (or with $\sqrt{f(x)}$, $\sin^k x$ over $[0, \pi/2]$) equals $\frac{b - a}{2}$ immediately.
- **Example:** $\int_{\pi/6}^{\pi/3} \frac{\sqrt{\sin x}}{\sqrt{\sin x} + \sqrt{\cos x}}\,dx$. Since $\frac{\pi}{6} + \frac{\pi}{3} = \frac{\pi}{2}$ and $\sin(\frac{\pi}{2}-x) = \cos x$, answer $= \frac{\pi/3 - \pi/6}{2} = \frac{\pi}{12}$.

### Trick 2: Wallis's Formula for $\int_0^{\pi/2} \sin^m x \cos^n x\,dx$ `#10sec`
- **Rule:**
  $$\int_0^{\pi/2} \sin^m x \cos^n x\,dx = \frac{[(m-1)(m-3)\cdots][(n-1)(n-3)\cdots]}{(m+n)(m+n-2)\cdots} \times K$$
  where $K = \frac{\pi}{2}$ **only if both $m, n$ are even**, else $K = 1$.
- **Example:** $\int_0^{\pi/2} \sin^4 x \cos^2 x\,dx = \frac{(3\cdot 1)(1)}{6\cdot 4\cdot 2}\cdot \frac{\pi}{2} = \frac{\pi}{32}$.

### Trick 3: Tabular Integration by Parts (DI Method) `#10sec`
- **Rule:** For $\int P(x) e^{ax}\,dx$ or $\int P(x)\sin(ax)\,dx$ where $P(x)$ is a polynomial, make two columns: **D** (differentiate $P(x)$ to $0$) and **I** (integrate $e^{ax}$ repeatedly), then multiply diagonally with alternating $+, -, +, \dots$ signs.
- **Example:** $\int x^2 e^{2x}\,dx = x^2\left(\frac{e^{2x}}{2}\right) - 2x\left(\frac{e^{2x}}{4}\right) + 2\left(\frac{e^{2x}}{8}\right) + C = \frac{e^{2x}}{4}(2x^2 - 2x + 1) + C$.
