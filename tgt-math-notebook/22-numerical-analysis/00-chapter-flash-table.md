# Chapter 22: Numerical Analysis — Flash Table

## 1. Core Formulas & Definitions

| Concept | Formula / Key Result |
| :--- | :--- |
| **Newton-Raphson** | $x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}$ (Order $p = 2$; modified: $x_n - m\frac{f}{f'}$) |
| **Secant / Regula-Falsi** | $x_{n+1} = \frac{x_{n-1}f(x_n) - x_n f(x_{n-1})}{f(x_n) - f(x_{n-1})}$ (Secant $p \approx 1.618$; Regula-Falsi $p = 1$) |
| **Difference Operators** | $\Delta = E - 1$, $\nabla = 1 - E^{-1}$, $\delta = E^{1/2} - E^{-1/2}$, $E = e^{hD}$ |
| **Lagrange Interpolation** | $P_n(x) = \sum_{i=0}^n y_i \prod_{j \neq i} \frac{x - x_j}{x_i - x_j}$ |
| **Trapezoidal Rule** | $\frac{h}{2}[(y_0+y_n) + 2(y_1+\dots+y_{n-1})]$, Error $O(h^2)$ |
| **Simpson's $1/3$ Rule** | $\frac{h}{3}[(y_0+y_n) + 4(\text{odd } y_i) + 2(\text{even } y_i)]$, Error $O(h^4)$, $n$ even |
| **Simpson's $3/8$ Rule** | $\frac{3h}{8}[(y_0+y_n) + 3(y_1+y_2+y_4+\dots) + 2(y_3+y_6+\dots)]$, $n$ mult. of $3$ |
| **Euler / RK4** | Euler: $y_{n+1} = y_n + h f(x_n, y_n)$; RK4: $y_{n+1} = y_n + \frac{1}{6}(k_1+2k_2+2k_3+k_4)$ |

## 2. See X → Do Y (10-Sec Triggers)

| See X | Do Y |
| :--- | :--- |
| Fixed point $x_{n+1} = g(x_n)$ | Check $|g'(x)| < 1$ for convergence |
| Gauss-Seidel convergence | Check strict diagonal dominance: $|a_{ii}| > \sum_{j \neq i}|a_{ij}|$ |
| Degree $n$ polynomial differences | $\Delta^n y = \text{const}$, $\Delta^{n+1} y = 0$ |
| Hermite interpolation on $n+1$ nodes | Matches $y_i, y'_i \implies$ degree $\le 2n+1$ |
| Natural cubic spline | $S''(x_0) = S''(x_n) = 0$ |
| Missing value in $k$ known points | Set $\Delta^k y_0 = (E-1)^k y_0 = 0$ |

## 3. Trap & Edge-Case Checklist

- **Trap:** Using Simpson's $1/3$ when $n$ (number of subintervals) is odd (or number of ordinates $n+1$ is even). **Fix:** Check $n$ is even (ordinates odd) for $1/3$; $n$ is a multiple of $3$ for $3/8$.
- **Trap:** Assuming Regula-Falsi has order $1.618$. **Fix:** Secant has $p = 1.618$; Regula-Falsi is bracketed and has $p = 1$.
- **Trap:** Forgetting to use **updated** values $x_1^{(k+1)}$ immediately in Gauss-Seidel (that's Jacobi!). **Fix:** Always plug in the newest $x_i$ as soon as it is computed.
- **Trap:** In RK4, using $k_2, k_3$ with $h$ instead of $h/2$. **Fix:** $k_2, k_3$ are evaluated at $x_n + \frac{h}{2}$; only $k_4$ is at $x_n + h$.

## Topics in This Chapter

- [01. Roots, Interpolation, Numerical Calculus & ODEs](./01-roots-interpolation-and-odes.md)
