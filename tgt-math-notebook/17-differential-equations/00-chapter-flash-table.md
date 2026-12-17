# Chapter 17: Differential Equations — Compact Revision Sheet

> **1-Page Revision:** Scan all three tables below before mocks or on exam morning.

## 1. Core Formulas & Definitions

| Concept | Formula / Condition | Key Example / Note |
|---|---|---|
| **Exact DE** | $M\,dx + N\,dy = 0$ is exact $\iff M_y = N_x$ | Sol: $\int_{y\text{ const}} M\,dx + \int N_{\text{no }x}\,dy = C$ |
| **Clairaut's Form** | $y = px + f(p)$ $\Rightarrow$ Gen. sol: $y = cx + f(c)$ | Singular sol (envelope): eliminate $c$ using $x + f'(c)=0$ |
| **Orthogonal Trajectories** | Cartesian: $\frac{dy}{dx} \to -\frac{dx}{dy}$; Polar: $\frac{dr}{d\theta} \to -r^2\frac{d\theta}{dr}$ | Eliminate $c$ BEFORE replacing derivative |
| **Cauchy-Euler DE** | $x^2 y'' + axy' + by = Q(x)$: put $x = e^z$ | $xD = \theta$, $x^2 D^2 = \theta(\theta-1)$ |
| **Variation of Parameters** | $\text{PI} = u y_1 + v y_2$: $u = -\int\frac{y_2 R}{W}dx$, $v = \int\frac{y_1 R}{W}dx$ | Wronskian $W = y_1 y_2' - y_2 y_1'$ |
| **Legendre's DE** | $(1-x^2)y'' - 2xy' + n(n+1)y = 0$ | $P_n(x) = \frac{1}{2^n n!}\frac{d^n}{dx^n}(x^2-1)^n$; $\int_{-1}^1 P_m P_n = \frac{2\delta_{mn}}{2n+1}$ |
| **Bessel's DE** | $x^2 y'' + xy' + (x^2-\nu^2)y = 0$ | $J_\nu(x) = \sum_{k=0}^\infty \frac{(-1)^k}{k!\Gamma(\nu+k+1)}\left(\frac{x}{2}\right)^{\nu+2k}$ |

---

## 2. See X → Do Y (10-Sec Triggers)

| Question Trigger (If you see...) | Instant Move (Shortcut / Mnemonic) | Tag |
|---|---|---|
| $y = px + f(p)$ | Replace $p \to c$ for general sol; $x = -f'(c)$ for singular | `#10sec` |
| $y'' + Py' + Qy = 0$ | Test $1+P+Q=0 \Rightarrow e^x$; $1-P+Q=0 \Rightarrow e^{-x}$; $P+Qx=0 \Rightarrow x$ | `#10sec` |
| $\frac{1}{f(D)} e^{ax}$ or $\frac{1}{f(D^2)}\sin ax$ | Put $D = a$, or $D^2 = -a^2$ (differentiate denom. if $0$) | `#10sec` |
| $P_n(1), P_n(-1)$ in Legendre MCQs | $P_n(1) = 1$, $P_n(-1) = (-1)^n$, parity matches $n$ | `#10sec` |
| $M\,dx + N\,dy = 0$ homogeneous, not exact | Multiply by $\text{IF} = \frac{1}{Mx + Ny}$ | `#high-yield` |

---

## 3. Trap & Edge-Case Checklist

| Common Trap | Correct Rule | Quick Check |
|---|---|---|
| Replacing $y' \to -1/y'$ before eliminating $c$ | MUST eliminate $c$ from $F(x,y,c)=0$ & DE first! | For $y = cx$: $c = y/x \Rightarrow y' = y/x \Rightarrow y' = -x/y$ |
| Using $J_\nu, J_{-\nu}$ as independent for integer $\nu=n$ | $J_{-n}(x) = (-1)^n J_n(x)$ (linearly dependent!) | Must use $A J_n(x) + B Y_n(x)$ for $n \in \mathbb{Z}$ |
| Replacing $D \to -a$ instead of $D^2 \to -a^2$ in $\sin ax$ | Only replace **$D^2$** by $-a^2$ (keep single $D$ as operator) | $\frac{1}{D^2+1}\sin 2x = \frac{\sin 2x}{-4+1} = -\frac{1}{3}\sin 2x$ |

---

## Topics in This Chapter
1. [01 — Ordinary Differential Equations, Clairaut's Form & Series Solutions](./01-odes-clairaut-and-series-solutions.md)
