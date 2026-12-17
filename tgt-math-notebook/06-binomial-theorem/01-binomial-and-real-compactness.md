# 01 — Binomial Theorem & Real Compactness

> **Chapter:** 06-binomial-theorem  
> **Tags:** `#high-yield` `#revise`

---

## Quick-Recall Table (See X → Do Y)

| Question Trigger (If you see...) | Instant Move (10-sec Formula / Trick) | Tag |
|---|---|---|
| Number of terms in $(a + b)^n$ | **$n + 1$** terms | `#10sec` |
| General term $T_{r+1}$ of $(x + y)^n$ | $T_{r+1} = \binom{n}{r} x^{n-r} y^r$ | `#10sec` |
| Middle term(s) of $(x + y)^n$ | $n$ even: $T_{\frac{n}{2}+1}$; $n$ odd: $T_{\frac{n+1}{2}}$ and $T_{\frac{n+3}{2}}$ | `#10sec` |
| Sum of all binomial coefficients | $\sum_{r=0}^n \binom{n}{r} = 2^n$ (put $x = y = 1$) | `#10sec` |
| Alternating sum of binomial coeffs | $\sum_{r=0}^n (-1)^r \binom{n}{r} = 0$ (put $x=1, y=-1$) | `#10sec` |
| Term independent of $x$ in $(x^p + x^{-q})^n$ | $r = \frac{np}{p + q}$ (must be an integer $0 \le r \le n$) | `#high-yield` |
| Bolzano-Weierstrass Theorem | Every **bounded infinite** subset of $\mathbb{R}$ has a limit point (and every bounded sequence has a convergent subsequence) | `#high-yield` |
| Heine-Borel Theorem in $\mathbb{R}^n$ | $K \subseteq \mathbb{R}^n$ is **compact** $\iff$ $K$ is **closed and bounded** | `#high-yield` |

---

## 1.1 Binomial Theorem for Positive Integral Indices

For any $n \in \mathbb{N}$ and $x, y \in \mathbb{R}$ (or $\mathbb{C}$):
$$(x + y)^n = \sum_{r=0}^n \binom{n}{r} x^{n-r} y^r = \binom{n}{0}x^n + \binom{n}{1}x^{n-1}y + \dots + \binom{n}{n}y^n$$

- **Number of Terms:** $n + 1$.
- **Symmetry of Coefficients:** $\binom{n}{r} = \binom{n}{n-r}$.
- **Pascal's Triangle & Identity:** Each entry is the sum of the two entries directly above it:
  $$\binom{n}{r} + \binom{n}{r-1} = \binom{n+1}{r}$$
  - Row $n=0$: `1`
  - Row $n=1$: `1  1`
  - Row $n=2$: `1  2  1`
  - Row $n=3$: `1  3  3  1`
  - Row $n=4$: `1  4  6  4  1`
  - Row $n=5$: `1  5  10  10  5  1`

---

## 1.2 General Term, Middle Term & Binomial Identities

- **General Term:** $T_{r+1} = \binom{n}{r} x^{n-r} y^r$ ($0 \le r \le n$).
- **$k$-th Term from the End:** Equals the $(n - k + 2)$-th term from the beginning (or swap $x \leftrightarrow y$ and find $T_k$).

| Case of $n$ | Number of Middle Terms | Which Term(s)? |
|---|---|---|
| **$n$ is Even** | $1$ middle term | $T_{\frac{n}{2} + 1} = \binom{n}{n/2} x^{n/2} y^{n/2}$ |
| **$n$ is Odd** | $2$ middle terms | $T_{\frac{n+1}{2}}$ and $T_{\frac{n+3}{2}}$ |

**Key Binomial Coefficient Identities (from $(1+x)^n = \sum_{r=0}^n C_r x^r$):**
1. $C_0 + C_1 + C_2 + \dots + C_n = 2^n$.
2. $C_0 - C_1 + C_2 - \dots + (-1)^n C_n = 0$.
3. **Even = Odd:** $C_0 + C_2 + C_4 + \dots = C_1 + C_3 + C_5 + \dots = 2^{n-1}$.
4. **Weighted Sum:** $\sum_{r=1}^n r \binom{n}{r} = n 2^{n-1}$ (differentiate $(1+x)^n$ and put $x=1$).
5. **Sum of Squares:** $\sum_{r=0}^n \binom{n}{r}^2 = \binom{2n}{n} = \frac{(2n)!}{(n!)^2}$.
6. **Greatest Binomial Coefficient:** $\binom{n}{\lfloor n/2 \rfloor}$ (for even $n$, $\binom{n}{n/2}$; for odd $n$, $\binom{n}{(n-1)/2} = \binom{n}{(n+1)/2}$).

**Applications:**
- **Divisibility & Remainders:** Write $a^n = (km \pm 1)^n$ and expand to find remainder mod $m$.
- **Approximations:** For $|x| \ll 1$, $(1 + x)^n \approx 1 + nx$ (or $1 + nx + \frac{n(n-1)}{2}x^2$).
- **Sum of $(x+y)^n + (x-y)^n$:** $2\left[\binom{n}{0}x^n + \binom{n}{2}x^{n-2}y^2 + \dots\right]$ (number of terms $= \lfloor n/2 \rfloor + 1$).

---

## 1.3 Bolzano-Weierstrass Theorem (Real Analysis)

There are two equivalent forms in $\mathbb{R}$:

1. **For Sets:** Every **infinite bounded** subset $S \subseteq \mathbb{R}$ has at least one **limit point (accumulation point)** in $\mathbb{R}$.
   - *Note:* The limit point need not belong to $S$ (e.g., $S = \\{1/n : n \in \mathbb{N}\\}$ has limit point $0 \notin S$).
   - Both hypotheses are essential: $\mathbb{N}$ is infinite (not bounded) $\to$ no limit point; $\\{1,2,3\\}$ is bounded (finite) $\to$ no limit point.
2. **For Sequences:** Every **bounded sequence** $(x_n)$ in $\mathbb{R}$ has at least one **convergent subsequence**.
   - *Example:* $x_n = (-1)^n$ is bounded ($|x_n| \le 1$) and diverges, yet has convergent subsequences $x_{2k} \to 1$ and $x_{2k+1} \to -1$.

---

## 1.4 Heine-Borel Theorem (Compactness in $\mathbb{R}^n$)

- **Open Cover:** A collection $\\{U_\alpha\\}$ of open sets such that $K \subseteq \bigcup_\alpha U_\alpha$.
- **Compact Set:** $K$ is **compact** if every open cover of $K$ has a **finite subcover**.

**Heine-Borel Theorem:**
A subset $K \subseteq \mathbb{R}^n$ (in particular, $K \subseteq \mathbb{R}$) is **compact** if and only if $K$ is **closed and bounded**.

| Set in $\mathbb{R}$ | Closed? | Bounded? | Compact? |
|---|---|---|---|
| $[a, b]$ (closed interval) | Yes | Yes | **Yes** |
| $(a, b)$ (open interval) | No | Yes | **No** (cover $\\{ (a + 1/n, b) \\}$ has no finite subcover) |
| $[a, \infty)$ or $\mathbb{R}$ | Yes | No | **No** |
| Finite set $\\{x_1, \dots, x_k\\}$ | Yes | Yes | **Yes** |
| $\mathbb{Q} \cap [0, 1]$ | No | Yes | **No** (not closed in $\mathbb{R}$) |

- **Key Consequences of Compactness:**
  - Every continuous function $f : K \to \mathbb{R}$ on a compact set $K$ is **bounded**, **attains its maximum and minimum** (Extreme Value Theorem), and is **uniformly continuous** on $K$.

---

## Tricks & Shortcuts

### Trick 1: 5-Second "Term Independent of $x$" Formula
- **Rule:** In the expansion of $\left(ax^p + \frac{b}{x^q}\right)^n$, the term independent of $x$ (or coefficient of $x^k$) occurs at:
  $$r = \frac{np - k}{p + q}$$
  For the constant term ($k = 0$), **$r = \frac{np}{p+q}$**. If $r$ is not an integer in $[0, n]$, no such term exists!
- **Example:** Find the term independent of $x$ in $\left(2x^2 - \frac{1}{x}\right)^9$. Here $p = 2, q = 1, n = 9 \implies r = \frac{9(2)}{2+1} = 6$. So $T_7 = \binom{9}{6}(2)^3(-1)^6 = 84 \times 8 = 672$.

### Trick 2: Sum of Coefficients of Any Polynomial Expansion
- **Rule:** To find the sum of all coefficients in $(ax + by + cz)^n$, simply put $x = y = z = 1$.
- **Example:** Sum of coefficients of $(3x - 2y + 1)^{10}$ is $(3 - 2 + 1)^{10} = 2^{10} = 1024$.

### Trick 3: Instant Remainder via Binomial Split
- **Rule:** Split the base as $(km \pm 1)$ or $(km \pm r)$ so every term except the last is divisible by $m$.
- **Example:** Remainder when $7^{100}$ is divided by $50$: $7^{100} = (7^2)^{50} = 49^{50} = (50 - 1)^{50} \equiv (-1)^{50} = 1 \pmod{50}$.
