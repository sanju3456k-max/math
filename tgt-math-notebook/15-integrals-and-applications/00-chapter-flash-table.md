# Chapter 15: Integrals & Applications — Compact Revision Sheet

> **1-Page Revision:** Scan all three tables below before mocks or on exam morning.

## 1. Core Formulas & Definitions

| Concept | Formula / Condition | Key Example / Note |
|---|---|---|
| **By Parts (ILATE)** | $\int uv\,dx = u\int v\,dx - \int(u'\int v\,dx)\,dx$ | $\int e^x[f(x)+f'(x)]\,dx = e^x f(x) + C$ |
| **Limit of a Sum** | $\lim_{n\to\infty}\frac{1}{n}\sum_{r=1}^{kn} f(\frac{r}{n}) = \int_0^k f(x)\,dx$ | Replace $r/n \to x$, $1/n \to dx$ |
| **Leibniz Rule** | $\frac{d}{dx}\int_{g(x)}^{h(x)} f(t)\,dt = f(h)h' - f(g)g'$ | Differentiating definite integrals |
| **King's Property** | $\int_a^b f(x)\,dx = \int_a^b f(a+b-x)\,dx$ | $\int_{-a}^a \text{odd} = 0$; $\int_{-a}^a \text{even} = 2\int_0^a$ |
| **Multiple Integral Jacobians** | Polar: $r\,dr\,d\theta$; Cylindrical: $r\,dr\,d\theta\,dz$ | Spherical: $\rho^2\sin\phi\,d\rho\,d\phi\,d\theta$ |
| **Area & Volume** | Area $= \iint dA$; Polar Area $= \frac{1}{2}\int r^2\,d\theta$ | Volume $= \pi\int y^2\,dx$ (rev.) or $\iiint dV$ |
| **Centroid & MI** | $\bar{x} = \frac{\iint x\rho\,dA}{M}$; $I_x = \iint y^2\rho\,dA$, $I_y = \iint x^2\rho\,dA$ | Perpendicular axis: $I_O = I_x + I_y$ |

---

## 2. See X → Do Y (10-Sec Triggers)

| Question Trigger (If you see...) | Instant Move (Shortcut / Mnemonic) | Tag |
|---|---|---|
| $\int_a^b \frac{f(x)}{f(x)+f(a+b-x)}\,dx$ | Directly write $\frac{b - a}{2}$ | `#10sec` |
| $\int_0^{\pi/2} \sin^m x \cos^n x\,dx$ | Wallis's formula; multiply by $\frac{\pi}{2}$ iff $m, n$ both even | `#10sec` |
| $\int x^n e^{ax}\,dx$ | Tabular DI method with alternating $+, -, +$ | `#10sec` |
| $\iiint_{x,y,z\ge 0, \sum x \le 1} x^{l-1}y^{m-1}z^{n-1}\,dV$ | Dirichlet: $\frac{\Gamma(l)\Gamma(m)\Gamma(n)}{\Gamma(l+m+n+1)}$ | `#high-yield` |
| Hard inner integral $\int_0^1\int_x^1 e^{y^2}\,dy\,dx$ | Sketch region and **swap order** ($dx\,dy$) | `#high-yield` |

---

## 3. Trap & Edge-Case Checklist

| Common Trap | Correct Rule | Quick Check |
|---|---|---|
| Splitting $\int_{-1}^2 \frac{1}{x^2}\,dx$ via FTC directly | Improper integral! $x=0$ is a vertical asymptote | Diverges ($\infty$), NOT $-1 - \frac{1}{2} = -\frac{3}{2}$ |
| Forgetting $|J|$ in change of variables | Always multiply by absolute value of Jacobian | Polar uses $r\,dr\,d\theta$, NOT $dr\,d\theta$ |
| Area between curves crossing inside $[a,b]$ | Area $= \int_a^b \|f(x)-g(x)\|\,dx$ (split at intersection) | $\int_0^{2\pi}\sin x\,dx = 0$, but Area $= 4$ |

---

## Topics in This Chapter
1. [01 — Indefinite, Definite & Multiple Integrals with Applications](./01-indefinite-definite-and-multiple-integrals.md)
