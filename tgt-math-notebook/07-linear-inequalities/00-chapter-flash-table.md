# Chapter 07: Linear Inequalities — Compact Revision Sheet

> **1-Page Revision:** Scan all three tables below before mocks or on exam morning.

## 1. Core Formulas & Definitions

| Concept | Formula / Condition | Key Example / Note |
|---|---|---|
| **Sign Flip Rule** | $a < b$ and $k < 0 \implies ka > kb$ | Multiplying/dividing by negative flips inequality |
| **Modulus Intervals** | $\|x\| < a \iff (-a, a)$; $\|x\| > a \iff (-\infty,-a)\cup(a,\infty)$ | Assumes $a > 0$ |
| **Quadratic Sign** | $(x-\alpha)(x-\beta) < 0 \implies (\alpha, \beta)$ ($\alpha < \beta$) | $> 0 \implies (-\infty,\alpha)\cup(\beta,\infty)$ |
| **Wavy-Curve Rule** | Odd power $\to$ flip sign; Even power $\to$ keep sign | Start with `+` on rightmost interval |
| **2-Var Half-Plane** | $<, >$: dashed line; $\le, \ge$: solid line | Test $(0,0)$ to choose shaded half-plane |

---

## 2. See X → Do Y (10-Sec Triggers)

| Question Trigger (If you see...) | Instant Move (Shortcut / Mnemonic) | Tag |
|---|---|---|
| $\frac{P(x)}{Q(x)} \le k$ ($k \ne 0$) | Move $k$ to LHS: $\frac{P(x) - k Q(x)}{Q(x)} \le 0$ (never cross-multiply!) | `#high-yield` |
| $(x - c)^2$ in numerator with $\ge 0$ or $\le 0$ | Remember to include isolated point $\\{c\\}$! | `#10sec` |
| $\|x - a\| < -3$ | Answer is $\emptyset$ (modulus is never negative) | `#10sec` |
| System of 2-var inequalities | Feasible region = **intersection** of all shaded half-planes | `#10sec` |

---

## 3. Trap & Edge-Case Checklist

| Common Trap | Correct Rule | Quick Check |
|---|---|---|
| Including denominator root in $\ge 0$ / $\le 0$ | Denominator $= 0$ is **always undefined** (use `(` or `)`) | $\frac{x-1}{x-2} \ge 0 \implies (-\infty, 1] \cup (2, \infty)$ |
| Cross-multiplying $\frac{1}{x} < 2 \implies 1 < 2x$ | Wrong if $x < 0$! Use $\frac{1 - 2x}{x} < 0$ | Solution is $(-\infty, 0) \cup (1/2, \infty)$ |
| Forgetting to make $x$-coeff positive in wavy curve | $(3 - x)(x - 1) > 0 \iff -(x - 3)(x - 1) > 0 \iff (x-1)(x-3) < 0$ | Answer is $(1, 3)$, not outside! |

---

## Topics in This Chapter
1. [01 — Linear Inequalities, Sign Schemes & Graphical Solutions](./01-inequalities-and-sign-schemes.md)
- Diagrams stored in [`./assets/`](./assets/)
