# Chapter 16: Multivariable Calculus — Compact Revision Sheet

> **1-Page Revision:** Scan all three tables below before mocks or on exam morning.

## 1. Core Formulas & Definitions

| Concept | Formula / Condition | Key Example / Note |
|---|---|---|
| **Simultaneous Limit** | Same limit $L$ along **every** path to $(a, b)$ | Iterated limits equal $\not\implies$ simultaneous limit exists |
| **Differentiability (2D)** | $f_x, f_y$ continuous $\implies$ Diff. $\implies$ Cont. | $f_x, f_y$ exist alone $\not\implies$ continuous |
| **Schwarz's / Young's Thm** | Schwarz: $f_{xy}$ cont. at $(a,b)$; Young: $f_x, f_y$ diff. at $(a,b)$ | Both guarantee $f_{xy}(a,b) = f_{yx}(a,b)$ |
| **Implicit & Inverse Thms** | Implicit: $F_y \ne 0 \Rightarrow \frac{dy}{dx} = -\frac{F_x}{F_y}$; Inverse: $J \ne 0$ | Local invertibility $\iff J \ne 0$ |
| **Euler's Theorem (deg $n$)** | $x f_x + y f_y = n f$; $x^2 f_{xx} + 2xy f_{xy} + y^2 f_{yy} = n(n-1)f$ | Composite $g(u)=f$: $x u_x + y u_y = n\frac{g(u)}{g'(u)}$ |
| **Taylor's Theorem (2D)** | $f(a+h,b+k) = f + (h f_x + k f_y) + \frac{1}{2!}(h^2 f_{xx}+2hk f_{xy}+k^2 f_{yy})+\dots$ | 2D Extrema: $D = rt - s^2$ ($D>0, r<0 \Rightarrow$ Max) |
| **Jacobians** | $J = \frac{\partial(u,v)}{\partial(x,y)} = u_x v_y - u_y v_x$ | $J \cdot J' = 1$; Dependent $\iff J \equiv 0$ |

---

## 2. See X → Do Y (10-Sec Triggers)

| Question Trigger (If you see...) | Instant Move (Shortcut / Mnemonic) | Tag |
|---|---|---|
| $u = \sin^{-1}\left(\frac{x^a+y^a}{x^b+y^b}\right)$ | Degree $n = a - b$; $x u_x + y u_y = n\tan u$ | `#10sec` |
| Limit of $\frac{x^p y^q}{x^{2p}+y^{2q}}$ at $(0,0)$ | Put $y^q = m x^p \implies \frac{m}{1+m^2}$ (DNE!) | `#10sec` |
| Check functional dependence of $u, v$ | Compute $J = \frac{\partial(u,v)}{\partial(x,y)}$; if $0$, dependent | `#high-yield` |
| Find $\frac{\partial(x,y)}{\partial(u,v)}$ when $u(x,y), v(x,y)$ are given | Compute $\frac{\partial(u,v)}{\partial(x,y)}$ and take its reciprocal $\frac{1}{J}$ | `#10sec` |
| Saddle point vs Max/Min at $f_x=f_y=0$ | Compute $D = f_{xx}f_{yy} - (f_{xy})^2$; $D < 0 \Rightarrow$ Saddle | `#10sec` |

---

## 3. Trap & Edge-Case Checklist

| Common Trap | Correct Rule | Quick Check |
|---|---|---|
| Assuming $f_x, f_y$ exist $\implies f$ is continuous | False in 2D! Need $f$ differentiable (or $f_x, f_y$ bounded/cont.) | $f(x,y)=\frac{xy}{x^2+y^2}$ has $f_x(0,0)=f_y(0,0)=0$, yet discontinuous |
| Always setting $f_{xy} = f_{yx}$ | Only true under Schwarz/Young hypotheses | $xy\frac{x^2-y^2}{x^2+y^2}$ has $f_{xy}(0,0)=-1 \ne 1 = f_{yx}(0,0)$ |
| Applying Euler's theorem to non-homogeneous $f$ | Check $f(tx,ty) = t^n f(x,y)$ first! | $\sin(x+y)$ is NOT homogeneous |

---

## Topics in This Chapter
1. [01 — Multivariable Calculus: Partial Derivatives, Euler & Taylor Theorems](./01-partial-derivatives-euler-and-taylor.md)
