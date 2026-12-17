# Chapter 14: Applications of Derivatives — Compact Revision Sheet

> **1-Page Revision:** Scan all three tables below before mocks or on exam morning.

## 1. Core Formulas & Definitions

| Concept | Formula / Condition | Key Example / Note |
|---|---|---|
| **Related Rates** | $\frac{dy}{dt} = \frac{dy}{dx}\cdot\frac{dx}{dt}$ | Marginal cost $MC = dC/dx$ |
| **Monotonicity** | $f'(x) > 0 \Rightarrow$ Strictly Inc.; $f'(x) < 0 \Rightarrow$ Strictly Dec. | Use wavy-curve on critical points |
| **Tangent & Normal** | Tangent: $y-y_0 = m(x-x_0)$; Normal: $y-y_0 = -\frac{1}{m}(x-x_0)$ | Subnormal $= \|y_0 m\|$, Subtangent $= \|y_0/m\|$ |
| **Angle Between Curves** | $\tan\theta = \left\|\frac{m_1-m_2}{1+m_1 m_2}\right\|$ | Orthogonal $\iff m_1 m_2 = -1$ |
| **Linear Approximation** | $f(x+\Delta x) \approx f(x) + f'(x)\Delta x$ | Error $\Delta y \approx f'(x)\Delta x$ |
| **2nd Derivative Test** | At $f'(c)=0$: $f''(c)<0 \Rightarrow$ Max; $f''(c)>0 \Rightarrow$ Min | $f''(c)=0 \Rightarrow$ use 1st deriv. / higher deriv. |
| **Global Extrema on $[a,b]$** | Evaluate $f$ at critical pts in $(a,b)$ AND endpoints $a, b$ | Max/Min of those values is global |

---

## 2. See X → Do Y (10-Sec Triggers)

| Question Trigger (If you see...) | Instant Move (Shortcut / Mnemonic) | Tag |
|---|---|---|
| Approximate $\sqrt{25.2}$ or $(2.01)^4$ | $f(a+\Delta x) \approx f(a) + f'(a)\Delta x$ | `#10sec` |
| Max area rectangle in circle / fixed perimeter | Always a **Square** | `#10sec` |
| Max volume cone in sphere of radius $R$ | Height $h = \frac{4R}{3}$; $V_{\max} = \frac{8}{27}V_{\text{sphere}}$ | `#high-yield` |
| Compare $a^b$ vs $b^a$ (e.g., $e^\pi$ vs $\pi^e$) | Use $x^{1/x}$ peaking at $x = e$ | `#10sec` |
| $\%$ error in $Q = A^a B^b C^{-c}$ | $\% \Delta Q \approx a(\%\Delta A) + b(\%\Delta B) - c(\%\Delta C)$ | `#10sec` |

---

## 3. Trap & Edge-Case Checklist

| Common Trap | Correct Rule | Quick Check |
|---|---|---|
| Calling $f'(c)=0$ a max/min without checking | Could be an **inflection point**! | $f(x)=x^3$ at $x=0$: $f'(0)=0, f''(0)=0$ (neither) |
| Forgetting endpoints for global extrema on $[a,b]$ | Always test $f(a)$ and $f(b)$ alongside critical pts | $f(x)=x$ on $[0, 5]$ has no $f'=0$, max at $5$ |
| Normal slope when $m = 0$ (horizontal tangent) | Normal is **vertical**: $x = x_0$ (don't write $-1/0$) | Check $y = x^2$ at $(0,0)$: normal is $x=0$ |

---

## Topics in This Chapter
1. [01 — Applications of Derivatives: Rates, Tangents & Extrema](./01-rate-tangents-and-extrema.md)
