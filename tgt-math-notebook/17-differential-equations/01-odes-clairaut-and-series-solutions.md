# Ordinary Differential Equations, Clairaut's Form & Series Solutions

> **Chapter:** `17-differential-equations`  
> **Tags:** `#high-yield` `#calculus` `#10sec`

---

## Quick-Recall Table (See X → Do Y)

| Question Trigger (If you see...) | Instant Move (10-sec Formula / Trick) | Tag |
|---|---|---|
| $M(x,y)\,dx + N(x,y)\,dy = 0$ | Check $\frac{\partial M}{\partial y} = \frac{\partial N}{\partial x}$ (Exact $\Rightarrow \int_{\text{const } y} M\,dx + \int (\text{terms of } N \text{ free of } x)\,dy = C$) | `#10sec` |
| $y = px + f(p)$ ($p = \frac{dy}{dx}$) | **Clairaut's Form:** General solution is $y = cx + f(c)$ | `#10sec` |
| Orthogonal trajectories of $F(x, y, c) = 0$ | Eliminate $c$ to get DE, then replace $\frac{dy}{dx} \to -\frac{dx}{dy}$ (polar: $\frac{dr}{d\theta} \to -r^2\frac{d\theta}{dr}$) | `#10sec` |
| $x^2 y'' + a x y' + b y = Q(x)$ (Cauchy-Euler) | Substitute $x = e^z$ ($xD = \theta$, $x^2 D^2 = \theta(\theta-1)$) | `#10sec` |
| Particular Integral of $\frac{1}{f(D)} e^{ax}$ | Put $D = a$ (if $f(a)=0$, differentiate denom. & multiply by $x$) | `#10sec` |
| Legendre vs Bessel DE | Legendre: $(1-x^2)y'' - 2xy' + n(n+1)y = 0$; Bessel: $x^2 y'' + xy' + (x^2-\nu^2)y = 0$ | `#high-yield` |

---

## 1.1 Exact Differential Equations & Integrating Factors

The DE $M(x,y)\,dx + N(x,y)\,dy = 0$ is **Exact** if and only if:
$$\frac{\partial M}{\partial y} = \frac{\partial N}{\partial x}$$
- **Solution:** $\int_{(y\text{ const})} M\,dx + \int (\text{terms of } N \text{ without } x)\,dy = C$.

### Standard Integrating Factors (IF) When $\frac{\partial M}{\partial y} \ne \frac{\partial N}{\partial x}$

| Condition | Integrating Factor (IF) |
|---|---|
| $M, N$ homogeneous and $Mx + Ny \ne 0$ | $\text{IF} = \frac{1}{Mx + Ny}$ |
| $M = y f(xy)$, $N = x g(xy)$ and $Mx - Ny \ne 0$ | $\text{IF} = \frac{1}{Mx - Ny}$ |
| $\frac{1}{N}\left(\frac{\partial M}{\partial y} - \frac{\partial N}{\partial x}\right) = f(x)$ (function of $x$ only) | $\text{IF} = e^{\int f(x)\,dx}$ |
| $\frac{1}{M}\left(\frac{\partial N}{\partial x} - \frac{\partial M}{\partial y}\right) = g(y)$ (function of $y$ only) | $\text{IF} = e^{\int g(y)\,dy}$ |
| Linear 1st order: $\frac{dy}{dx} + P(x)y = Q(x)$ | $\text{IF} = e^{\int P(x)\,dx}$; Sol: $y\cdot\text{IF} = \int Q\cdot\text{IF}\,dx + C$ |

---

## 1.2 First-Order Higher-Degree Equations (Solvable for $p, y, x$)

Let $p = \frac{dy}{dx}$:

| Type | Form | Solution Method |
|---|---|---|
| **Solvable for $p$** | $p^n + P_1 p^{n-1} + \dots + P_n = 0$ | Factor into $(p - f_1(x,y))\cdots(p - f_n(x,y)) = 0$; solve each 1st-degree DE and multiply solutions $= 0$ |
| **Solvable for $y$** | $y = f(x, p)$ | Differentiate w.r.t. $x$: $p = \phi\left(x, p, \frac{dp}{dx}\right)$; solve to get $x = g(p, c), y = f(g(p,c), p)$ |
| **Solvable for $x$** | $x = f(y, p)$ | Differentiate w.r.t. $y$: $\frac{1}{p} = \psi\left(y, p, \frac{dp}{dy}\right)$; eliminate $p$ if possible |

---

## 1.3 Clairaut's Form, Singular Solutions & Geometric Meaning

- **Clairaut's Equation:**
  $$y = p x + f(p), \quad p = \frac{dy}{dx}$$
  - **General Solution:** Simply replace $p$ by $c$: $\mathbf{y = c x + f(c)}$ (a family of straight lines).
  - **Singular Solution (Envelope):** Differentiate $y = cx + f(c)$ partially w.r.t. $c$ ($0 = x + f'(c)$) and eliminate $c$ (or use **$p$-discriminant** $\Delta_p = 0$ / **$c$-discriminant** $\Delta_c = 0$).
- **Geometric Meaning:**
  - The **general solution** $y = cx + f(c)$ represents a 1-parameter family of tangent lines.
  - The **singular solution** (contains no arbitrary constant $c$ and cannot be obtained from the general solution by choosing a value of $c$) is the **envelope** of this family—a curve tangent to every member of the family!

---

## 1.4 Orthogonal Trajectories

A curve that intersects every member of a given family $F(x, y, c) = 0$ at $90^\circ$ is an **orthogonal trajectory**.

1. **Cartesian Form:**
   - Differentiate $F(x, y, c) = 0$ and eliminate $c$ to form $\Phi\left(x, y, \frac{dy}{dx}\right) = 0$.
   - Replace $\frac{dy}{dx}$ by $-\frac{dx}{dy}$ and solve the new DE.
2. **Polar Form ($F(r, \theta, c) = 0$):**
   - Eliminate $c$ to get DE in $r, \theta, \frac{dr}{d\theta}$.
   - Replace $\frac{dr}{d\theta}$ by $-r^2 \frac{d\theta}{dr}$ and solve.
   - *(Self-orthogonal families: e.g., confocal parabolas $y^2 = 4a(x+a)$ and confocal conics.)*

---

## 1.5 Linear DEs with Constant & Variable Coefficients

### A. Constant Coefficients: $f(D)y = Q(x)$ ($D = \frac{d}{dx}$)
General solution: $y = \text{CF} + \text{PI}$.

- **Complementary Function (CF):** Solve auxiliary equation $f(m) = 0$:
  - Distinct real roots $m_1, m_2$: $c_1 e^{m_1 x} + c_2 e^{m_2 x}$
  - Repeated real root $m$ ($k$ times): $(c_1 + c_2 x + \dots + c_k x^{k-1}) e^{mx}$
  - Complex conjugate $\alpha \pm i\beta$: $e^{\alpha x}(c_1 \cos\beta x + c_2 \sin\beta x)$

- **Particular Integral (PI) Shortcuts:**
  - $\frac{1}{f(D)} e^{ax} = \frac{e^{ax}}{f(a)}$ (if $f(a)=0$, use $\frac{x e^{ax}}{f'(a)}$).
  - $\frac{1}{f(D^2)} \sin(ax+b) = \frac{\sin(ax+b)}{f(-a^2)}$ (replace $D^2 \to -a^2$; same for $\cos$).
  - $\frac{1}{f(D)} x^m = [f(D)]^{-1} x^m$ (expand binomially up to $D^m$).
  - $\frac{1}{f(D)} e^{ax} V(x) = e^{ax} \frac{1}{f(D+a)} V(x)$.

### B. Variable Coefficients: Cauchy-Euler & Legendre Linear DEs
- **Cauchy-Euler:** $x^n y^{(n)} + a_1 x^{n-1} y^{(n-1)} + \dots + a_n y = Q(x)$.
  Substitute $x = e^z$ ($z = \ln x$), let $\theta = \frac{d}{dz}$:
  $$x D = \theta, \quad x^2 D^2 = \theta(\theta - 1), \quad x^3 D^3 = \theta(\theta - 1)(\theta - 2)$$
- **Legendre's Linear DE:** $(ax+b)^n y^{(n)} + \dots = Q(x) \implies$ put $ax+b = e^z$, then $(ax+b)D = a\theta$, $(ax+b)^2 D^2 = a^2\theta(\theta-1)$.

---

## 1.6 Variation of Parameters & Reduction of Order

For $y'' + P(x)y' + Q(x)y = R(x)$ with known CF $y_c = c_1 y_1 + c_2 y_2$:

1. **Variation of Parameters (finds PI $= u y_1 + v y_2$):**
   Compute Wronskian $W = \begin{vmatrix} y_1 & y_2 \\ y_1' & y_2' \end{vmatrix} = y_1 y_2' - y_2 y_1'$:
   $$u = -\int \frac{y_2 R}{W}\,dx, \qquad v = \int \frac{y_1 R}{W}\,dx$$
2. **Reduction of Order (when ONE solution $y_1$ of homogeneous DE is known):**
   Set $y = v(x)\,y_1(x)$ to reduce the 2nd-order DE to a 1st-order DE in $v'$:
   $$y_2 = y_1 \int \frac{e^{-\int P\,dx}}{y_1^2}\,dx$$
   *(Quick CF inspection rules for $y'' + Py' + Qy = 0$: $1 + P + Q = 0 \Rightarrow y_1 = e^x$; $1 - P + Q = 0 \Rightarrow y_1 = e^{-x}$; $P + Qx = 0 \Rightarrow y_1 = x$.)*

---

## 1.7 Power Series Solutions, Bessel & Legendre Equations

For $y'' + P(x)y' + Q(x)y = 0$ around $x = x_0$:
- **Ordinary Point:** $P(x), Q(x)$ are analytic at $x_0 \implies$ Power series solution $y = \sum_{n=0}^\infty a_n (x - x_0)^n$.
- **Regular Singular Point:** $(x - x_0)P(x)$ and $(x - x_0)^2 Q(x)$ are analytic at $x_0 \implies$ **Frobenius Method** $y = \sum_{n=0}^\infty a_n (x - x_0)^{n+r}$ (indicial equation gives $r$).

### Legendre's & Bessel's Equations (High-Yield Exam Summary)

| Equation | Standard Form | Series Solution & Key Properties |
|---|---|---|
| **Legendre's DE** | $(1-x^2)y'' - 2xy' + n(n+1)y = 0$ | $x=0$ is ordinary pt. For integer $n \ge 0$, polynomial solution $P_n(x)$:<br>$P_0(x)=1, \; P_1(x)=x, \; P_2(x)=\frac{1}{2}(3x^2-1)$<br>**Rodrigues' Formula:** $P_n(x) = \frac{1}{2^n n!} \frac{d^n}{dx^n}(x^2-1)^n$<br>**Orthogonality:** $\int_{-1}^1 P_m(x) P_n(x)\,dx = \frac{2}{2n+1}\delta_{mn}$ |
| **Bessel's DE** | $x^2 y'' + x y' + (x^2 - \nu^2)y = 0$ | $x=0$ is regular singular pt (indicial roots $r = \pm \nu$).<br>**Bessel Function of 1st kind:** $J_\nu(x) = \sum_{k=0}^\infty \frac{(-1)^k}{k!\,\Gamma(\nu+k+1)}\left(\frac{x}{2}\right)^{\nu+2k}$<br>General sol: $y = A J_\nu(x) + B J_{-\nu}(x)$ ($\nu \notin \mathbb{Z}$); $A J_n(x) + B Y_n(x)$ ($n \in \mathbb{Z}$)<br>Note: $J_{-n}(x) = (-1)^n J_n(x)$ |

---

## Tricks & Shortcuts

### Trick 1: Instant 1st-Solution Finder for $y'' + Py' + Qy = 0$ `#10sec`
- **Rule:** Before using Reduction of Order, check these 4 sums in 5 seconds:
  1. $1 + P + Q = 0 \implies y_1 = e^x$
  2. $1 - P + Q = 0 \implies y_1 = e^{-x}$
  3. $P + Qx = 0 \implies y_1 = x$
  4. $2 + 2Px + Qx^2 = 0 \implies y_1 = x^2$
- **Example:** Solve $x y'' - (2x-1)y' + (x-1)y = 0$. Divide by $x$: $P = -2 + \frac{1}{x}$, $Q = 1 - \frac{1}{x}$.
  Check $1 + P + Q = 1 - 2 + \frac{1}{x} + 1 - \frac{1}{x} = 0 \implies y_1 = e^x$ immediately!

### Trick 2: Clairaut's Singular Solution in 10 Seconds `#10sec`
- **Rule:** For $y = px + f(p)$, differentiate the general solution $y = cx + f(c)$ w.r.t. $c$: $x = -f'(c)$, then plug $c$ back in.
- **Example:** $y = px + \frac{a}{p}$. General sol: $y = cx + \frac{a}{c}$.
  Differentiate w.r.t. $c$: $0 = x - \frac{a}{c^2} \implies c = \sqrt{\frac{a}{x}}$.
  Substitute $c$: $y = 2\sqrt{ax} \implies y^2 = 4ax$ (a parabola!).

### Trick 3: Legendre Polynomial Quick Values `#10sec`
- **Rule:** Always remember $P_n(1) = 1$, $P_n(-1) = (-1)^n$, and $P_n(x)$ has the same parity (even/odd) as $n$.
- **Example:** To verify $P_3(x)$ among MCQ options, check $P_3(1) = 1$, $P_3(0) = 0$ (odd), and $P_3(-1) = -1$: uniquely picks $\frac{1}{2}(5x^3 - 3x)$.
