# Chapter 04: Sequence & Series — Compact Revision Sheet

> **1-Page Revision:** Scan all three tables below before mocks or on exam morning.

## 1. Core Formulas & Definitions

| Concept | Formula / Condition | Key Example / Note |
|---|---|---|
| **AP** | $T_n = a+(n-1)d$; $S_n = \frac{n}{2}[2a+(n-1)d]$ | $S_n = An^2+Bn \Rightarrow d = 2A$ |
| **GP & Infinite GP** | $T_n = ar^{n-1}$; $S_n = \frac{a(r^n-1)}{r-1}$; $S_\infty = \frac{a}{1-r}$ ($\|r\|<1$) | Product of $n$ GMs between $a,b$ $= (\sqrt{ab})^n$ |
| **Infinite AGP** | $S_\infty = \frac{a}{1-r} + \frac{dr}{(1-r)^2}$ ($\|r\|<1$) | Multiply by $r$ and subtract for finite $S_n$ |
| **AM–GM–HM** | $A \ge G \ge H$; $G^2 = A \cdot H$ (for 2 $+ve$ nums) | Equality iff all numbers are equal |
| **Power Sums** | $\sum n = \frac{n(n+1)}{2}$; $\sum n^2 = \frac{n(n+1)(2n+1)}{6}$; $\sum n^3 = (\sum n)^2$ | $\sum_{k=1}^n (2k-1) = n^2$ |
| **Series Convergence** | $p$-series $\sum \frac{1}{n^p}$ conv $\iff p > 1$ | Ratio/Root: $L<1$ conv, $L>1$ div |
| **Weierstrass M-Test** | $\|f_n(x)\| \le M_n$ on $E$ and $\sum M_n < \infty$ | Implies **uniform** & absolute convergence |

---

## 2. See X → Do Y (10-Sec Triggers)

| Question Trigger (If you see...) | Instant Move (Shortcut / Mnemonic) | Tag |
|---|---|---|
| $S_n = 3n^2 + 5n$ for an AP | $d = 2(\text{coeff of } n^2) = 6$ immediately | `#10sec` |
| Minimum of $a\tan\theta + b\cot\theta$ | Apply $AM \ge GM \implies 2\sqrt{ab}$ | `#10sec` |
| $\sum \frac{1}{n(n+1)}$ or telescoping sum | Split $\frac{1}{n} - \frac{1}{n+1}$; answer $= 1$ | `#10sec` |
| $\sum \frac{\sin(nx)}{n^2}$ uniform convergence | $\|\frac{\sin(nx)}{n^2}\| \le \frac{1}{n^2}$ and $\sum \frac{1}{n^2} < \infty$ ($M$-test) | `#high-yield` |
| Pointwise limit of continuous $f_n$ is discontinuous | Convergence is **definitely NOT uniform** | `#high-yield` |

---

## 3. Trap & Edge-Case Checklist

| Common Trap | Correct Rule | Quick Check |
|---|---|---|
| Assuming $\lim a_n = 0 \implies \sum a_n$ converges | Only necessary, **not sufficient** | $\sum \frac{1}{n}$ diverges even though $\frac{1}{n}\to 0$ |
| Using $S_\infty = \frac{a}{1-r}$ when $\|r\| \ge 1$ | Formula is valid **only** for $\|r\| < 1$ | $1 + 2 + 4 + \dots$ diverges (not $-1$!) |
| Confusing $f_n(x) = x^n$ on $[0,1]$ as uniform | Limit is $0$ on $[0,1)$ and $1$ at $x=1$ (discontinuous) | Not uniform on $[0,1]$, but uniform on $[0, a]$ ($a<1$) |

---

## Topics in This Chapter
1. [01 — Progressions, Series & Uniform Convergence](./01-progressions-and-convergence.md)
