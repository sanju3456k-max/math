# 01 — Progressions, Series & Uniform Convergence

> **Chapter:** 04-sequence-and-series  
> **Tags:** `#high-yield` `#revise`

---

## Quick-Recall Table (See X → Do Y)

| Question Trigger (If you see...) | Instant Move (10-sec Formula / Trick) | Tag |
|---|---|---|
| $n$-th term & sum of AP | $T_n = a + (n-1)d$; $S_n = \frac{n}{2}[2a + (n-1)d] = \frac{n}{2}(a + l)$ | `#10sec` |
| $n$-th term & sum of GP | $T_n = ar^{n-1}$; $S_n = \frac{a(r^n - 1)}{r - 1}$ ($r \ne 1$) | `#10sec` |
| Infinite GP sum ($\|r\| < 1$) | $S_\infty = \frac{a}{1 - r}$ | `#10sec` |
| Sum of AGP: $a + (a+d)r + \dots$ | $S_\infty = \frac{a}{1-r} + \frac{dr}{(1-r)^2}$ (when $\|r\| < 1$) | `#high-yield` |
| Min value of $a x + \frac{b}{x}$ ($x > 0$) | Apply $AM \ge GM \implies 2\sqrt{ab}$ | `#10sec` |
| $\sum n$, $\sum n^2$, $\sum n^3$ | $\frac{n(n+1)}{2}$, $\frac{n(n+1)(2n+1)}{6}$, $\left[\frac{n(n+1)}{2}\right]^2$ | `#10sec` |
| Convergence of $p$-series $\sum \frac{1}{n^p}$ | Converges iff **$p > 1$**; diverges if $p \le 1$ | `#high-yield` |
| Uniform convergence of $\sum f_n(x)$ | Check Weierstrass M-test: $\|f_n(x)\| \le M_n$ and $\sum M_n < \infty$ | `#high-yield` |

---

## 1.1 Arithmetic Progression (AP) & Arithmetic Mean (AM)

An **AP** has a constant common difference $d = T_{n} - T_{n-1}$: $a, a+d, a+2d, \dots$

- **General Term:** $T_n = a + (n-1)d$. From the end: $T_k = l - (k-1)d$.
- **Sum of $n$ Terms:** $S_n = \frac{n}{2}[2a + (n-1)d] = \frac{n}{2}(a + l)$.
- **Recovering $T_n$ from $S_n$:** $T_n = S_n - S_{n-1}$ (for $n \ge 2$), and $T_1 = S_1$.
  - *Shortcut:* $S_n$ of an AP is always of the form $An^2 + Bn$ (no constant term); then $d = 2A$ and $a = A + B$.
- **Arithmetic Mean (AM):**
  - Single AM between $a$ and $b$: $A = \frac{a+b}{2}$.
  - Inserting $n$ AMs between $a$ and $b$: $d = \frac{b - a}{n + 1}$, and sum of all $n$ AMs $= n\left(\frac{a+b}{2}\right)$.
- **Choosing Terms in AP:** 3 terms: $a-d, a, a+d$; 4 terms: $a-3d, a-d, a+d, a+3d$.

---

## 1.2 Geometric Progression (GP), GM & Infinite GP

A **GP** has a constant common ratio $r = T_n / T_{n-1}$ ($a \ne 0, r \ne 0$): $a, ar, ar^2, \dots$

- **General Term:** $T_n = ar^{n-1}$.
- **Sum of $n$ Terms:**
  $$S_n = \begin{cases} \frac{a(r^n - 1)}{r - 1} = \frac{a(1 - r^n)}{1 - r} & \text{if } r \ne 1 \\ na & \text{if } r = 1 \end{cases}$$
- **Infinite GP ($|r| < 1$):** $S_\infty = \frac{a}{1 - r}$. If $|r| \ge 1$, the infinite GP diverges.
- **Geometric Mean (GM):**
  - Single GM between $a, b > 0$: $G = \sqrt{ab}$.
  - Inserting $n$ GMs between $a$ and $b$: $r = \left(\frac{b}{a}\right)^{\frac{1}{n+1}}$, and product of all $n$ GMs $= (\sqrt{ab})^n = G^n$.
- **Choosing Terms in GP:** 3 terms: $\frac{a}{r}, a, ar$; 4 terms: $\frac{a}{r^3}, \frac{a}{r}, ar, ar^3$.

---

## 1.3 Arithmetico-Geometric Progression (AGP) & AM–GM Inequality

**AGP:** Each term is the product of an AP term and a GP term:
$$S_n = a + (a+d)r + (a+2d)r^2 + \dots + [a+(n-1)d]r^{n-1}$$
- **Method:** Multiply $S_n$ by $r$ and subtract ($S_n - rS_n$) to reduce to a GP!
- **Infinite AGP Sum ($|r| < 1$):**
  $$S_\infty = \frac{a}{1 - r} + \frac{dr}{(1 - r)^2}$$

**Relation Between AM and GM:**
For positive real numbers $a_1, a_2, \dots, a_n > 0$:
$$AM \ge GM \implies \frac{a_1 + a_2 + \dots + a_n}{n} \ge (a_1 a_2 \dots a_n)^{1/n}$$
- **Equality holds iff** $a_1 = a_2 = \dots = a_n$.
- **For two numbers $a, b > 0$:** $A \ge G \ge H$, and **$G^2 = A \cdot H$** (where $H = \frac{2ab}{a+b}$).
- **Quadratic with given AM ($A$) and GM ($G$):** $x^2 - 2Ax + G^2 = 0$.

---

## 1.4 Special Series Sums ($\sum n, \sum n^2, \sum n^3$)

| Series | Closed-Form Sum | First Few Values ($n=1,2,3,4$) |
|---|---|---|
| $\sum_{k=1}^n k = 1 + 2 + \dots + n$ | $\frac{n(n+1)}{2}$ | $1, 3, 6, 10$ |
| $\sum_{k=1}^n k^2 = 1^2 + 2^2 + \dots + n^2$ | $\frac{n(n+1)(2n+1)}{6}$ | $1, 5, 14, 30$ |
| $\sum_{k=1}^n k^3 = 1^3 + 2^3 + \dots + n^3$ | $\left[\frac{n(n+1)}{2}\right]^2 = (\sum k)^2$ | $1, 9, 36, 100$ |
| Sum of first $n$ odd numbers: $\sum_{k=1}^n (2k-1)$ | $n^2$ | $1, 4, 9, 16$ |

---

## 1.5 Convergence of Infinite Series

An infinite series $\sum_{n=1}^\infty a_n$ converges if its partial sums $S_n = \sum_{k=1}^n a_k$ converge to a finite limit $S$.
- **Necessary Condition ($n$-th Term Test):** If $\sum a_n$ converges, then $\lim_{n\to\infty} a_n = 0$. *(Converse is FALSE: $\sum \frac{1}{n}$ has $a_n \to 0$ yet diverges!)*

| Convergence Test | Statement / Condition | When to Use |
|---|---|---|
| **$p$-Series Test** | $\sum \frac{1}{n^p}$ converges iff $p > 1$; diverges if $p \le 1$ | Benchmark for comparison |
| **Comparison Test** | $0 \le a_n \le b_n$: $\sum b_n$ conv $\Rightarrow \sum a_n$ conv; $\sum a_n$ div $\Rightarrow \sum b_n$ div | Rational/algebraic $a_n$ |
| **Limit Comparison Test** | $\lim \frac{a_n}{b_n} = L \in (0, \infty) \Rightarrow \sum a_n$ and $\sum b_n$ behave alike | Compare with $1/n^p$ |
| **D'Alembert Ratio Test** | $L = \lim \left|\frac{a_{n+1}}{a_n}\right|$: $L<1$ conv, $L>1$ div, $L=1$ inconclusive | Factorials $n!$, powers $r^n$ |
| **Cauchy Root Test** | $L = \lim \|a_n\|^{1/n}$: $L<1$ conv, $L>1$ div, $L=1$ inconclusive | $n$-th powers $(\dots)^n$ |
| **Leibniz (Alternating) Test** | $\sum (-1)^{n-1} u_n$ ($u_n > 0$) conv if $u_n \downarrow 0$ | Alternating signs |

---

## 1.6 Sequences & Series of Functions and Uniform Convergence

Let $f_n : E \to \mathbb{R}$ be a sequence of functions on a set $E$.

- **Pointwise Convergence:** $f_n \to f$ pointwise on $E$ if for each fixed $x \in E$, $\lim_{n\to\infty} f_n(x) = f(x)$.
- **Uniform Convergence:** $f_n \to f$ uniformly on $E$ if:
  $$\sup_{x \in E} |f_n(x) - f(x)| \to 0 \quad \text{as } n \to \infty$$
  *(Geometrically: for large $n$, the entire graph of $f_n$ lies inside an $\varepsilon$-band around $f$.)*
- **Why Uniform Convergence Matters:**
  1. Uniform limit of continuous functions is **continuous**. *(Pointwise limit need NOT be continuous: $f_n(x) = x^n$ on $[0,1]$.)*
  2. Uniform convergence allows **term-by-term integration**: $\lim \int_a^b f_n = \int_a^b f$.
  3. Term-by-term differentiation requires $f_n'$ to converge uniformly (and $f_n(x_0)$ to converge).

**Weierstrass M-Test (for Series of Functions $\sum_{n=1}^\infty f_n(x)$):**
If there exists a sequence of constants $M_n \ge 0$ such that:
1. $|f_n(x)| \le M_n$ for all $x \in E$ and all $n \ge 1$, AND
2. $\sum_{n=1}^\infty M_n$ converges,
then **$\sum_{n=1}^\infty f_n(x)$ converges uniformly (and absolutely) on $E$**.

---

## Tricks & Shortcuts

### Trick 1: Instant $T_n$ and $d$ from $S_n$ of an AP
- **Rule:** If $S_n = An^2 + Bn$, then $d = 2A$ and $T_n = 2An + (B - A)$.
- **Example:** If $S_n = 3n^2 + 5n$, then $d = 2(3) = 6$, $T_1 = 3+5 = 8$, and $T_n = 6n + 2$.

### Trick 2: Finding Minimum of $a x^p + \frac{b}{x^q}$ via Weighted AM–GM
- **Rule:** Split terms so that $x$ cancels in the product, then apply $AM \ge GM$.
- **Example:** Minimum of $x^2 + \frac{16}{x}$ for $x > 0$: write as $x^2 + \frac{8}{x} + \frac{8}{x} \ge 3\left(x^2 \cdot \frac{8}{x} \cdot \frac{8}{x}\right)^{1/3} = 3(64)^{1/3} = 12$.

### Trick 3: Quick Check for Uniform Convergence of $f_n(x)$
- **Rule:** Find $M_n = \sup_{x \in E} |f_n(x) - f(x)|$ using $f_n'(x) = 0$. If $M_n \to 0$, convergence is uniform; if $M_n \not\to 0$, it is NOT uniform.
- **Example:** For $f_n(x) = \frac{nx}{1 + n^2 x^2}$ on $[0, 1]$, $f(x) = 0$. At $x = \frac{1}{n}$, $f_n(1/n) = \frac{1}{2} \not\to 0$, so convergence is **not uniform** on $[0, 1]$.
