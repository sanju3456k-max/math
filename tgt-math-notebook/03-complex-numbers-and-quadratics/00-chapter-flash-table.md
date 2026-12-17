# Chapter 03: Complex Numbers & Quadratics — Compact Revision Sheet

> **1-Page Revision:** Scan all three tables below before mocks or on exam morning.

## 1. Core Formulas & Definitions

| Concept | Formula / Condition | Key Example / Note |
|---|---|---|
| **Modulus & Conjugate** | $z\bar{z} = \|z\|^2 = x^2+y^2$; $z^{-1} = \bar{z}/\|z\|^2$ | $\|(z_1/z_2)\| = \|z_1\|/\|z_2\|$; $\overline{z_1 z_2} = \bar{z}_1\bar{z}_2$ |
| **Polar & Euler Form** | $z = r(\cos\theta + i\sin\theta) = r e^{i\theta}$ | $(\cos\theta + i\sin\theta)^n = \cos n\theta + i\sin n\theta$ |
| **Square Root of $a+ib$** | $\pm\left(\sqrt{\frac{r+a}{2}} + i\,\text{sgn}(b)\sqrt{\frac{r-a}{2}}\right)$ | $r = \sqrt{a^2+b^2}$; $\sqrt{3+4i} = \pm(2+i)$ |
| **Cube Roots of Unity** | $1 + \omega + \omega^2 = 0$; $\omega^3 = 1$ | $\omega = \frac{-1+i\sqrt{3}}{2}$; $\bar{\omega} = \omega^2$ |
| **Quadratic $az^2+bz+c=0$** | $\alpha+\beta = -b/a$; $\alpha\beta = c/a$ | $D = b^2-4ac$; FTA: degree $n$ has $n$ roots in $\mathbb{C}$ |
| **Trig ↔ Hyperbolic** | $\cos(iz) = \cosh z$; $\sin(iz) = i\sinh z$ | $\cosh^2 z - \sinh^2 z = 1$; $e^z$ period $= 2\pi i$ |

---

## 2. See X → Do Y (10-Sec Triggers)

| Question Trigger (If you see...) | Instant Move (Shortcut / Mnemonic) | Tag |
|---|---|---|
| $\frac{1+i}{1-i}$ or $\frac{1-i}{1+i}$ | Replace directly with **$i$** or **$-i$** | `#10sec` |
| $(1 \pm i)^2$ | Replace directly with **$\pm 2i$** | `#10sec` |
| Sum of 4 consecutive powers of $i$ | $i^n + i^{n+1} + i^{n+2} + i^{n+3} = 0$ | `#10sec` |
| $1 + \omega^n + \omega^{2n}$ | **$3$** if $3 \mid n$, else **$0$** | `#10sec` |
| Principal $\text{Arg}(-x \pm iy)$ | Q2: $\pi - \alpha$; Q3: $-(\pi - \alpha)$ | `#high-yield` |
| $\|z - z_1\| = \|z - z_2\|$ | Perpendicular bisector of segment $z_1 z_2$ | `#high-yield` |

---

## 3. Trap & Edge-Case Checklist

| Common Trap | Correct Rule | Quick Check |
|---|---|---|
| Ordering complex numbers ($z_1 > z_2$) | $\mathbb{C}$ is **not** an ordered field | Only $\|z_1\| > \|z_2\|$ is valid |
| Assuming $\|\sin z\| \le 1$ in $\mathbb{C}$ | $\sin z$ and $\cos z$ are **unbounded** on $\mathbb{C}$ | $\cos(iy) = \cosh y \to \infty$ as $y \to \infty$ |
| Using $\text{Arg}(z) = \tan^{-1}(y/x)$ blindly | Always check the **quadrant** of $(x,y)$ | $\text{Arg}(-1 - i) = -3\pi/4$, not $\pi/4$ |
| Assuming $\cosh^2 z + \sinh^2 z = 1$ | Hyperbolic identity has a **minus**: $\cosh^2 z - \sinh^2 z = 1$ | Check at $z = 0$: $1 - 0 = 1$ |

---

## Topics in This Chapter
1. [01 — Complex Numbers, Quadratics & Elementary Functions](./01-complex-numbers-quadratics-and-functions.md)
- Diagrams stored in [`./assets/`](./assets/)
