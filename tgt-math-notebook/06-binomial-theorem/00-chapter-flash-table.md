# Chapter 06: Binomial Theorem — Compact Revision Sheet

> **1-Page Revision:** Scan all three tables below before mocks or on exam morning.

## 1. Core Formulas & Definitions

| Concept | Formula / Condition | Key Example / Note |
|---|---|---|
| **Binomial Expansion** | $(x+y)^n = \sum_{r=0}^n \binom{n}{r} x^{n-r} y^r$ | Total terms $= n + 1$ |
| **General & Middle Term** | $T_{r+1} = \binom{n}{r} x^{n-r} y^r$ | $n$ even: $T_{\frac{n}{2}+1}$; $n$ odd: $T_{\frac{n+1}{2}}, T_{\frac{n+3}{2}}$ |
| **Pascal's Identity** | $\binom{n}{r} + \binom{n}{r-1} = \binom{n+1}{r}$ | Symmetry: $\binom{n}{r} = \binom{n}{n-r}$ |
| **Coefficient Sums** | $\sum C_r = 2^n$; $\sum (-1)^r C_r = 0$; $\sum C_r^2 = \binom{2n}{n}$ | Even sum $=$ Odd sum $= 2^{n-1}$ |
| **Term Indep. of $x$** | In $(ax^p + bx^{-q})^n$: $r = \frac{np}{p+q}$ | For $x^k$: $r = \frac{np-k}{p+q}$ |
| **Bolzano-Weierstrass** | Infinite bounded set in $\mathbb{R} \Rightarrow \exists$ limit point | Bounded sequence $\Rightarrow \exists$ convergent subseq |
| **Heine-Borel** | $K \subseteq \mathbb{R}^n$ is compact $\iff$ **closed & bounded** | Continuous $f$ on compact $K$ is unif. cont. & attains max/min |

---

## 2. See X → Do Y (10-Sec Triggers)

| Question Trigger (If you see...) | Instant Move (Shortcut / Mnemonic) | Tag |
|---|---|---|
| Term independent of $x$ in $(x^p + x^{-q})^n$ | Compute $r = \frac{np}{p+q}$ directly | `#10sec` |
| Sum of coefficients of $(ax + by)^n$ | Put $x = y = 1 \implies (a + b)^n$ | `#10sec` |
| Greatest coefficient in $(1+x)^n$ | $\binom{n}{\lfloor n/2 \rfloor}$ | `#10sec` |
| Number of terms in $(x+y)^n + (x-y)^n$ | $\lfloor n/2 \rfloor + 1$ | `#10sec` |
| Is $K \subseteq \mathbb{R}$ compact? | Check **both** Closed AND Bounded | `#high-yield` |

---

## 3. Trap & Edge-Case Checklist

| Common Trap | Correct Rule | Quick Check |
|---|---|---|
| Thinking $r$-th term is $\binom{n}{r}x^{n-r}y^r$ | That is **$T_{r+1}$** (the $(r+1)$-th term)! | $T_1$ has $r = 0$ |
| Saying $\mathbb{Q} \cap [0,1]$ is compact | Bounded, but **not closed** in $\mathbb{R}$ $\implies$ NOT compact | Irrational limit points are missing |
| Assuming limit point in B-W lies in $S$ | Limit point belongs to $\mathbb{R}$, not necessarily $S$ | $\\{1/n\\}$ has limit point $0 \notin \\{1/n\\}$ |

---

## Topics in This Chapter
1. [01 — Binomial Theorem & Real Compactness](./01-binomial-and-real-compactness.md)
