# Chapter 13: Continuity & Differentiability — Compact Revision Sheet

> **1-Page Revision:** Scan all three tables below before mocks or on exam morning.

## 1. Core Formulas & Definitions

| Concept | Formula / Condition | Key Example / Note |
|---|---|---|
| **Continuity at $a$** | $\lim_{x\to a^-} f(x) = \lim_{x\to a^+} f(x) = f(a)$ | Removable, Jump, Infinite discontinuities |
| **Uniform Continuity** | Cont. on $[a,b]$ $\implies$ UC; bounded $f'$ on $(a,b)$ $\implies$ UC | $\frac{1}{x}$ is UC on $[1,\infty)$, NOT on $(0,1)$ |
| **Differentiability** | $Lf'(a) = Rf'(a) = \text{finite}$ | Diff. $\implies$ Cont. (Converse false: $|x|$ at $0$) |
| **Inverse Trig Deriv.** | $(\sin^{-1}x)' = \frac{1}{\sqrt{1-x^2}}$, $(\tan^{-1}x)' = \frac{1}{1+x^2}$ | $(\sec^{-1}x)' = \frac{1}{|x|\sqrt{x^2-1}}$ |
| **Exp & Log Deriv.** | $(e^x)' = e^x$, $(a^x)' = a^x\ln a$, $(\ln x)' = \frac{1}{x}$ | $(\log_a x)' = \frac{1}{x\ln a}$ |
| **Parametric 2nd Deriv.** | $\frac{dy}{dx} = \frac{y'(t)}{x'(t)}$; $\frac{d^2y}{dx^2} = \frac{d}{dt}\left(\frac{dy}{dx}\right) \div \frac{dx}{dt}$ | Do NOT divide $y''(t)$ by $x''(t)$ |
| **Rolle's & Lagrange's MVT** | Rolle: $f(a)=f(b)\Rightarrow f'(c)=0$; LMVT: $f'(c)=\frac{f(b)-f(a)}{b-a}$ | Both require cont. on $[a,b]$, diff. on $(a,b)$ |

---

## 2. See X → Do Y (10-Sec Triggers)

| Question Trigger (If you see...) | Instant Move (Shortcut / Mnemonic) | Tag |
|---|---|---|
| $y = [f(x)]^{g(x)}$ | $y' = y\left[g'\ln f + \frac{gf'}{f}\right]$ | `#10sec` |
| Implicit $F(x,y)=0$ | $\frac{dy}{dx} = -\frac{F_x}{F_y}$ | `#10sec` |
| $y = \sqrt{f(x) + \sqrt{f(x) + \dots}}$ | $y^2 - y = f(x) \implies \frac{dy}{dx} = \frac{f'(x)}{2y - 1}$ | `#10sec` |
| Inverse trig with $\frac{2x}{1-x^2}$ or $\frac{1-x^2}{1+x^2}$ | Substitute $x = \tan\theta$ before differentiating | `#10sec` |
| UC on open interval $(a, b)$ | Check if $\lim_{x\to a^+} f(x)$ & $\lim_{x\to b^-} f(x)$ are finite | `#high-yield` |

---

## 3. Trap & Edge-Case Checklist

| Common Trap | Correct Rule | Quick Check |
|---|---|---|
| $\frac{d^2y}{dx^2} = \frac{y''(t)}{x''(t)}$ | Always $\frac{d}{dt}\left(\frac{dy}{dx}\right) \cdot \frac{1}{x'(t)}$ | Test $x=t^2, y=t^3 \Rightarrow y'= \frac{3}{2}t, y''_{xx} = \frac{3/2}{2t} = \frac{3}{4t}$ |
| Differentiating $x^x$ as $x \cdot x^{x-1}$ | Base & exponent both vary! Use logarithmic diff. | $(x^x)' = x^x(1 + \ln x)$ |
| Rolle's theorem on $|x|$ over $[-1, 1]$ | $f(-1)=f(1)=1$, but $|x|$ is **not differentiable** at $0$ | Rolle's fails! No $c$ with $f'(c)=0$ |

---

## Topics in This Chapter
1. [01 — Continuity, Differentiability & Mean Value Theorems](./01-continuity-differentiability-and-mvt.md)
- Diagrams stored in [`./assets/`](./assets/)
