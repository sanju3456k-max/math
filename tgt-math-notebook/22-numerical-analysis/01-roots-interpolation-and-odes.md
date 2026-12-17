# Roots, Interpolation, Numerical Calculus & ODEs

## Quick-Recall Table (See X → Do Y)

| If you see (X) | Do this immediately (Y) |
| :--- | :--- |
| $f(a) \cdot f(b) < 0$ (continuous $f$) | Root lies in $(a, b)$; use Bisection ($x = \frac{a+b}{2}$) or Regula-Falsi |
| Fixed-point iteration $x_{n+1} = g(x_n)$ | Check convergence using $|g'(x)| < 1$ near the root |
| Newton-Raphson step | $x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}$; fails if $f'(x_n) = 0$ |
| Gauss-Seidel convergence check | Verify matrix is **strictly diagonally dominant**: $|a_{ii}| > \sum_{j \neq i} |a_{ij}|$ |
| Equal-spaced interpolation near start / end | Use **Newton's Forward** (start) or **Newton's Backward** (end) |
| Unequal-spaced interpolation | Use **Lagrange** or **Newton's Divided Difference** formula |
| Simpson's $1/3$ vs $3/8$ rule | $1/3$ needs $n$ **even** (exact up to deg 3); $3/8$ needs $n$ **multiple of 3** |
| ODE $y' = f(x, y)$ with $y(x_0)=y_0$ | Euler: $y_1 = y_0 + h f(x_0, y_0)$; RK4 uses weighted average of 4 slopes $k_1, k_2, k_3, k_4$ |

---

## 1.1 Solutions of Algebraic & Transcendental Equations

To find a root of $f(x) = 0$ (where $f$ is continuous on $[a, b]$):
- **Intermediate Value Property:** If $f(a)$ and $f(b)$ have opposite signs ($f(a)f(b) < 0$), there is at least one real root in $(a, b)$.

| Method | Formula for Next Approximation | Bracketed? | Key Feature |
| :--- | :--- | :--- | :--- |
| **Bisection** | $x_{n+1} = \frac{a_n + b_n}{2}$ | Yes | Always converges; slow; error halves each step: $|e_n| \le \frac{b-a}{2^n}$ |
| **Regula-Falsi (False Position)** | $x_{n+1} = \frac{a_n f(b_n) - b_n f(a_n)}{f(b_n) - f(a_n)}$ | Yes | Replaces curve by chord; keeps opposite-sign bracket |
| **Secant** | $x_{n+1} = x_n - f(x_n)\frac{x_n - x_{n-1}}{f(x_n) - f(x_{n-1})}$ | No | Needs 2 initial guesses; faster than Regula-Falsi, may diverge |

---

## 1.2 Fixed-Point Iteration Method

Rewrite $f(x) = 0$ in the form $x = g(x)$ and iterate:
$$x_{n+1} = g(x_n), \quad n = 0, 1, 2, \dots$$

- **Convergence Condition:** If $g(x)$ and $g'(x)$ are continuous on an interval $I$ containing the root $\alpha$, and $|g'(x)| \le k < 1$ for all $x \in I$, then the iteration converges to $\alpha$ for any $x_0 \in I$.
- **Speed:** Smaller $|g'(\alpha)|$ means faster convergence. If $|g'(\alpha)| > 1$, the iteration diverges.

---

## 1.3 Newton-Raphson Method & Rate of Convergence

Starting from an initial guess $x_0$, approximate $f(x)$ by its tangent line at $(x_n, f(x_n))$:
$$x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}, \quad f'(x_n) \neq 0$$

![Newton-Raphson Method Tangent Convergence](./assets/01-newton-raphson.svg)

- **Modified Newton-Raphson (for root of multiplicity $m$):**
  $$x_{n+1} = x_n - m\frac{f(x_n)}{f'(x_n)}$$
  Restores quadratic convergence when $f(\alpha) = f'(\alpha) = \dots = f^{(m-1)}(\alpha) = 0$.
- **Failure Cases:** $f'(x_n) = 0$ (horizontal tangent), inflection point near root, or oscillating cycle.

### Rate (Order) of Convergence
A sequence $\\{x_n\\}$ converging to $\alpha$ has **order of convergence $p$** if:
$$\lim_{n \to \infty} \frac{|x_{n+1} - \alpha|}{|x_n - \alpha|^p} = C \quad (C > 0, \text{ asymptotic error constant})$$

| Method | Order of Convergence ($p$) | Convergence Type |
| :--- | :--- | :--- |
| **Bisection** | $1$ | Linear ($C = 0.5$) |
| **Fixed-Point Iteration** | $1$ (or $2$ if $g'(\alpha)=0$) | Linear ($C = |g'(\alpha)|$) |
| **Regula-Falsi** | $1$ | Linear |
| **Secant** | $\frac{1+\sqrt{5}}{2} \approx 1.618$ | Superlinear (Golden Ratio) |
| **Newton-Raphson** (simple root) | $2$ | Quadratic ($C = \left|\frac{f''(\alpha)}{2f'(\alpha)}\right|$) |

---

## 1.4 System of Linear Equations: Gauss Elimination & Gauss-Seidel

For $A\mathbf{x} = \mathbf{b}$:

| Aspect | Gauss Elimination (Direct) | Gauss-Seidel (Iterative) |
| :--- | :--- | :--- |
| **Type** | Exact (up to rounding error) | Approximate (converges iteratively) |
| **Procedure** | Forward elimination to upper triangular $[U \mid \mathbf{c}]$, then back-substitution | Solve $i$-th equation for $x_i$ using **latest updated values** of $x_1, \dots, x_{i-1}$ |
| **Pivoting** | Partial pivoting (swap rows so largest $|a_{ii}|$ is pivot) prevents division by zero & reduces round-off | Not required if diagonally dominant |
| **Operation Count** | $\approx \frac{n^3}{3}$ multiplications | $O(n^2)$ per iteration |
| **Convergence** | Always succeeds if $\det(A) \neq 0$ | Guaranteed if $A$ is **strictly diagonally dominant** or symmetric positive definite |

**Gauss-Seidel Update Formula (for 3 variables):**
$$x_1^{(k+1)} = \frac{1}{a_{11}}\left(b_1 - a_{12}x_2^{(k)} - a_{13}x_3^{(k)}\right)$$
$$x_2^{(k+1)} = \frac{1}{a_{22}}\left(b_2 - a_{21}x_1^{(k+1)} - a_{23}x_3^{(k)}\right)$$
$$x_3^{(k+1)} = \frac{1}{a_{33}}\left(b_3 - a_{31}x_1^{(k+1)} - a_{32}x_2^{(k+1)}\right)$$

---

## 1.5 Finite Differences & Interpolation (Equal Intervals)

For equally spaced points $x_i = x_0 + i h$ with $y_i = f(x_i)$:

| Operator | Symbol | Definition | Relation to Shift $E$ ($Ey_i = y_{i+1}$) |
| :--- | :---: | :--- | :--- |
| **Forward Difference** | $\Delta$ | $\Delta y_i = y_{i+1} - y_i$ | $\Delta = E - 1$ |
| **Backward Difference** | $\nabla$ | $\nabla y_i = y_i - y_{i-1}$ | $\nabla = 1 - E^{-1} = \frac{\Delta}{E}$ |
| **Central Difference** | $\delta$ | $\delta y_i = y_{i+1/2} - y_{i-1/2}$ | $\delta = E^{1/2} - E^{-1/2}$ |
| **Averaging** | $\mu$ | $\mu y_i = \frac{1}{2}(y_{i+1/2} + y_{i-1/2})$ | $\mu = \frac{1}{2}(E^{1/2} + E^{-1/2})$ |
| **Differential** | $D$ | $Dy(x) = y'(x)$ | $E = e^{hD} \implies hD = \ln(1 + \Delta)$ |

- **Key Identity:** $\Delta - \nabla = \Delta \nabla = \delta^2$, and $(1+\Delta)(1-\nabla) = 1$.
- **Fundamental Theorem of Finite Differences:** If $f(x)$ is a polynomial of degree $n$, then $\Delta^n f(x) = \text{constant}$ and $\Delta^{n+1} f(x) = 0$.

### Newton's Interpolation Formulas ($u = \frac{x - x_0}{h}$ for Forward, $v = \frac{x - x_n}{h}$ for Backward)
- **Newton's Forward (near $x_0$):**
  $$y(x) = y_0 + u\Delta y_0 + \frac{u(u-1)}{2!}\Delta^2 y_0 + \frac{u(u-1)(u-2)}{3!}\Delta^3 y_0 + \dots$$
- **Newton's Backward (near $x_n$):**
  $$y(x) = y_n + v\nabla y_n + \frac{v(v+1)}{2!}\nabla^2 y_n + \frac{v(v+1)(v+2)}{3!}\nabla^3 y_n + \dots$$

---

## 1.6 Lagrange, Hermite & Spline Interpolation

### 1. Lagrange Interpolation (Unequal Intervals)
Given $(x_0, y_0), (x_1, y_1), \dots, (x_n, y_n)$:
$$P_n(x) = \sum_{i=0}^{n} y_i L_i(x), \quad L_i(x) = \prod_{\substack{j=0 \\ j \neq i}}^{n} \frac{x - x_j}{x_i - x_j}$$
- **Property:** $\sum_{i=0}^{n} L_i(x) = 1$ and $L_i(x_k) = \delta_{ik}$ ($1$ if $i=k$, $0$ otherwise).
- **Drawback:** Adding a new data point requires recomputing all $L_i(x)$ (unlike Newton's divided difference).

### 2. Hermite Interpolation
Matches both **function values** $y_i = f(x_i)$ AND **first derivatives** $y_i' = f'(x_i)$ at $n+1$ nodes.
- Gives a unique polynomial of degree at most $2n + 1$.
- For 2 points $(x_0, y_0, y_0')$ and $(x_1, y_1, y_1')$, it produces a **cubic** ($2(1)+1 = 3$).

### 3. Cubic Spline Interpolation
Fits piecewise cubic polynomials $S_i(x)$ on each subinterval $[x_i, x_{i+1}]$ instead of one high-degree polynomial (avoids Runge's phenomenon).
- **Conditions:**
  1. $S_i(x_i) = y_i$ and $S_i(x_{i+1}) = y_{i+1}$ (interpolates data).
  2. $S'_{i-1}(x_i) = S'_i(x_i)$ ($C^1$ continuity).
  3. $S''_{i-1}(x_i) = S''_i(x_i)$ ($C^2$ continuity).
- **Natural Cubic Spline:** Boundary condition $S''(x_0) = S''(x_n) = 0$.

---

## 1.7 Numerical Differentiation & Integration

### Numerical Differentiation (from Newton's Forward Formula at $x = x_0$)
$$f'(x_0) = \frac{1}{h}\left(\Delta y_0 - \frac{1}{2}\Delta^2 y_0 + \frac{1}{3}\Delta^3 y_0 - \frac{1}{4}\Delta^4 y_0 + \dots\right)$$
$$f''(x_0) = \frac{1}{h^2}\left(\Delta^2 y_0 - \Delta^3 y_0 + \frac{11}{12}\Delta^4 y_0 - \dots\right)$$

### Numerical Integration (Newton-Cotes Formulas for $\int_{x_0}^{x_n} y \, dx$, $h = \frac{b-a}{n}$)

| Rule | Formula | Subintervals $n$ | Error Order | Exact for Polynomials up to Degree |
| :--- | :--- | :--- | :---: | :---: |
| **Trapezoidal** | $\frac{h}{2}\left[(y_0 + y_n) + 2(y_1 + y_2 + \dots + y_{n-1})\right]$ | Any $n \ge 1$ | $O(h^2)$ | $1$ (linear) |
| **Simpson's $1/3$** | $\frac{h}{3}\left[(y_0 + y_n) + 4(y_1 + y_3 + \dots) + 2(y_2 + y_4 + \dots)\right]$ | **$n$ must be even** | $O(h^4)$ | $3$ (cubic!) |
| **Simpson's $3/8$** | $\frac{3h}{8}\left[(y_0 + y_n) + 3(y_1 + y_2 + y_4 + y_5 + \dots) + 2(y_3 + y_6 + \dots)\right]$ | **$n$ must be multiple of 3** | $O(h^4)$ | $3$ (cubic) |

---

## 1.8 Numerical Solution of ODEs

For the initial value problem $\frac{dy}{dx} = f(x, y)$ with $y(x_0) = y_0$ and step size $h$:

| Method | Formula | Order (Global Error) | Key Idea |
| :--- | :--- | :--- | :--- |
| **Picard's Method** | $y_{n+1}(x) = y_0 + \int_{x_0}^{x} f(t, y_n(t))\,dt$ | Analytical iteration | Successive integration; gives polynomial series |
| **Euler's Method** | $y_{n+1} = y_n + h f(x_n, y_n)$ | $O(h)$ (1st order) | Tangent slope at start of interval |
| **Modified Euler (Heun's)** | $y_{n+1}^* = y_n + h f(x_n, y_n)$ <br> $y_{n+1} = y_n + \frac{h}{2}\left[f(x_n, y_n) + f(x_{n+1}, y_{n+1}^*)\right]$ | $O(h^2)$ (2nd order) | Predictor-corrector using average of start & end slopes |
| **Runge-Kutta 2nd Order (RK2)** | $k_1 = h f(x_n, y_n)$, $k_2 = h f(x_n + h, y_n + k_1)$ <br> $y_{n+1} = y_n + \frac{1}{2}(k_1 + k_2)$ | $O(h^2)$ | Same as Modified Euler |
| **Runge-Kutta 4th Order (RK4)** | $k_1 = h f(x_n, y_n)$ <br> $k_2 = h f\left(x_n + \frac{h}{2}, y_n + \frac{k_1}{2}\right)$ <br> $k_3 = h f\left(x_n + \frac{h}{2}, y_n + \frac{k_2}{2}\right)$ <br> $k_4 = h f(x_n + h, y_n + k_3)$ <br> $y_{n+1} = y_n + \frac{1}{6}(k_1 + 2k_2 + 2k_3 + k_4)$ | $O(h^4)$ (4th order) | Weighted average of 4 slopes (matches Simpson's $1/3$ weights $1:2:2:1$) |

---

## Tricks & Shortcuts

### Trick 1: Finding $\sqrt{N}$ or $N^{1/k}$ via Newton-Raphson
- **Rule:** To compute $N^{1/k}$, set $f(x) = x^k - N = 0$. The Newton-Raphson iteration simplifies to $x_{n+1} = \frac{1}{k}\left[(k-1)x_n + \frac{N}{x_n^{k-1}}\right]$. For $\sqrt{N}$, this is simply $x_{n+1} = \frac{1}{2}\left(x_n + \frac{N}{x_n}\right)$.
- **Example:** Find $\sqrt{10}$ starting with $x_0 = 3$: $x_1 = \frac{1}{2}(3 + \frac{10}{3}) = \frac{19}{6} \approx 3.1667$ (actual $\sqrt{10} \approx 3.1623$ — already accurate to 2 decimals in 1 step!).

### Trick 2: Quick Check for Simpson's $1/3$ Exactness
- **Rule:** Simpson's $1/3$ rule has error proportional to $f^{(4)}(\xi)$, so it gives the **exact** integral for ANY polynomial of degree $\le 3$ (constant, linear, quadratic, or cubic), even with just $n = 2$ subintervals!
- **Example:** Evaluate $\int_0^2 x^3 \, dx$ using Simpson's $1/3$ with $n = 2$ ($h = 1$): $y_0 = 0, y_1 = 1, y_2 = 8 \implies \frac{1}{3}[0 + 4(1) + 8] = 4$, which equals the exact value $\left[\frac{x^4}{4}\right]_0^2 = 4$.

### Trick 3: Missing Term in Finite Difference Table
- **Rule:** If $n$ data values are given (say $y_0, y_1, \dots, y_{n-1}$) with one missing value, treat the data as a polynomial of degree $n-2$ and set $\Delta^{n-1} y_0 = 0$, i.e. $(E - 1)^{n-1} y_0 = 0$. Expand using binomial coefficients with alternating signs!
- **Example:** Given $y_0 = 1, y_1 = 3, y_2 = ?, y_3 = 19$ (3 known values $\implies$ degree 2 $\implies \Delta^3 y_0 = 0$): $(E-1)^3 y_0 = y_3 - 3y_2 + 3y_1 - y_0 = 0 \implies 19 - 3y_2 + 9 - 1 = 0 \implies y_2 = 9$.
