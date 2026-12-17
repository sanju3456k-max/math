# 01 — Divisibility, Congruences & Chinese Remainder Theorem

> **Chapter:** 20-number-theory  
> **Tags:** `#high-yield` `#revise`

---

## Quick-Recall Table (See X → Do Y)

| Question Trigger (If you see...) | Instant Move (10-sec Formula / Trick) | Tag |
|---|---|---|
| $\text{gcd}(a, b) \cdot \text{lcm}(a, b)$ | Always equals **$a \cdot b$** (for $a, b > 0$) | `#10sec` |
| Diophantine $ax + by = c$ | Has integer solutions **iff $\gcd(a, b) \mid c$** | `#high-yield` |
| Linear congruence $ax \equiv b \pmod n$ | Has solutions iff $d = \gcd(a, n) \mid b$; if so, **$d$ incongruent solutions** mod $n$ | `#high-yield` |
| Euler's Totient $\phi(p^k)$ | $\phi(p^k) = p^k - p^{k-1} = p^{k-1}(p - 1)$ | `#10sec` |
| Euler's Theorem ($\gcd(a, n) = 1$) | $a^{\phi(n)} \equiv 1 \pmod n$ | `#high-yield` |
| Fermat's Little Theorem ($p$ prime) | $a^{p-1} \equiv 1 \pmod p$ (if $p \nmid a$); $a^p \equiv a \pmod p$ always | `#10sec` |
| Wilson's Theorem ($p$ prime) | $(p - 1)! \equiv -1 \pmod p$ | `#10sec` |
| Primitive roots exist mod $n$ | **Iff** $n = 1, 2, 4, p^k, 2p^k$ ($p$ odd prime); count $= \phi(\phi(n))$ | `#high-yield` |

---

## 1.1 Division Algorithm, GCD, LCM & Euclidean Algorithm

- **Division Algorithm:** For $a \in \mathbb{Z}$ and $b \in \mathbb{N}$, there exist **unique** integers $q$ (quotient) and $r$ (remainder) such that:
  $$a = bq + r, \qquad 0 \le r < b$$
- **GCD & Bézout's Identity:** $d = \gcd(a, b)$ is the smallest positive integer expressible as **$ax + by$** ($x, y \in \mathbb{Z}$).
  - $a$ and $b$ are **coprime** (relatively prime) iff $\gcd(a, b) = 1$.
  - $\gcd(a, b) \cdot \text{lcm}(a, b) = |ab|$.
- **Euclidean Algorithm:** Repeatedly apply $\gcd(a, b) = \gcd(b, a \bmod b)$ until remainder is $0$; the last non-zero remainder is $\gcd(a, b)$.

**Linear Diophantine Equation $ax + by = c$:**
1. **Existence:** Integer solutions exist **iff $d = \gcd(a, b)$ divides $c$**.
2. **General Solution:** If $(x_0, y_0)$ is one particular solution (found via extended Euclidean algorithm), all solutions are:
   $$x = x_0 + \left(\frac{b}{d}\right)t, \qquad y = y_0 - \left(\frac{a}{d}\right)t \quad (t \in \mathbb{Z})$$

---

## 1.2 Primes & Fundamental Theorem of Arithmetic

- **Fundamental Theorem of Arithmetic (FTA):** Every integer $n > 1$ can be written **uniquely** (up to order) as a product of prime powers:
  $$n = p_1^{a_1} p_2^{a_2} \cdots p_k^{a_k}$$
- **From Prime Factorization:**
  - Number of positive divisors: $\tau(n) = (a_1 + 1)(a_2 + 1)\cdots(a_k + 1)$.
  - Sum of positive divisors: $\sigma(n) = \prod_{i=1}^k \frac{p_i^{a_i + 1} - 1}{p_i - 1}$.
  - Euclid's Lemma: If $p$ is prime and $p \mid ab$, then $p \mid a$ or $p \mid b$.

---

## 1.3 Basic & Linear Congruences

$a \equiv b \pmod n$ means **$n \mid (a - b)$** (equivalently, $a$ and $b$ leave the same remainder when divided by $n$).

- **Properties:** If $a \equiv b \pmod n$ and $c \equiv d \pmod n$, then $a \pm c \equiv b \pm d$, $ac \equiv bd$, and $a^k \equiv b^k \pmod n$.
- **Cancellation Law:** $ca \equiv cb \pmod n \iff a \equiv b \pmod{\frac{n}{\gcd(c, n)}}$. *(You can only cancel $c$ directly if $\gcd(c, n) = 1$!)*

**Linear Congruence $ax \equiv b \pmod n$:**
- Let $d = \gcd(a, n)$.
- If $d \nmid b$: **No solution**.
- If $d \mid b$: Divide the entire congruence by $d$ to get $\frac{a}{d}x \equiv \frac{b}{d} \pmod{\frac{n}{d}}$, which has a unique solution $x_0 \pmod{n/d}$.
- The original congruence has **$d$ incongruent solutions** modulo $n$:
  $$x_0,\; x_0 + \frac{n}{d},\; x_0 + \frac{2n}{d},\; \dots,\; x_0 + \frac{(d-1)n}{d}$$

---

## 1.4 Chinese Remainder Theorem (CRT)

Suppose $n_1, n_2, \dots, n_k$ are **pairwise coprime** ($\gcd(n_i, n_j) = 1$ for $i \ne j$). Then the system:
$$x \equiv a_1 \pmod{n_1}, \quad x \equiv a_2 \pmod{n_2}, \quad \dots, \quad x \equiv a_k \pmod{n_k}$$
has a **unique solution modulo $N = n_1 n_2 \cdots n_k$**:
$$x \equiv \sum_{i=1}^k a_i N_i y_i \pmod N$$
where $N_i = \frac{N}{n_i}$ and $y_i = N_i^{-1} \pmod{n_i}$ (i.e., $N_i y_i \equiv 1 \pmod{n_i}$).

---

## 1.5 Euler's $\phi$-Function, Fermat/Euler/Wilson & Primitive Roots

**Euler's Totient Function $\phi(n)$:** Counts integers in $\\{1, 2, \dots, n\\}$ coprime to $n$.
- $\phi(p) = p - 1$ for prime $p$; $\phi(p^k) = p^{k-1}(p - 1)$.
- **Multiplicative:** If $\gcd(m, n) = 1$, $\phi(mn) = \phi(m)\phi(n)$.
- **General Formula:** For $n = \prod p_i^{a_i}$, $\phi(n) = n \prod_{p \mid n} \left(1 - \frac{1}{p}\right)$.
- **Divisor Sum:** $\sum_{d \mid n} \phi(d) = n$.

**Order & Primitive Roots:**
- The **order** of $a$ modulo $n$ ($\gcd(a, n)=1$), denoted $\text{ord}_n(a)$, is the smallest $k \ge 1$ such that $a^k \equiv 1 \pmod n$. Always $\text{ord}_n(a) \mid \phi(n)$.
- $g$ is a **primitive root** mod $n$ if $\text{ord}_n(g) = \phi(n)$ (its powers generate all units mod $n$).
- **Existence Theorem:** Primitive roots mod $n$ exist **iff** $n \in \\{1, 2, 4, p^k, 2p^k\\}$ ($p$ odd prime). When they exist, there are **$\phi(\phi(n))$** primitive roots.

---

## 1.6 Special Divisibility Tests (Base 10)

| Divisor | Test on Digits of $N$ |
|---|---|
| **$2^k$ / $5^k$** | Last $k$ digits divisible by $2^k$ / $5^k$ (e.g., $4 \to$ last 2 digits; $8 \to$ last 3 digits) |
| **$3$ / $9$** | Sum of all digits divisible by $3$ / $9$ |
| **$11$** | Alternating sum of digits ($d_0 - d_1 + d_2 - \dots$) divisible by $11$ |
| **$7$** | Subtract $2 \times (\text{last digit})$ from the remaining truncated number; repeat |
| **$13$** | Add $4 \times (\text{last digit})$ to the remaining truncated number; repeat |
| **$7, 11, 13$ (Large $N$)** | Group digits in blocks of 3 from right; alternating sum of blocks divisible by $7, 11, 13$ ($1001 = 7 \times 11 \times 13$) |

---

## Tricks & Shortcuts

### Trick 1: Last Digit / Last Two Digits via Euler's Theorem
- **Rule:** Last digit = $N \bmod 10$ ($\phi(10) = 4$, or cyclicity $\le 4$); last two digits = $N \bmod 100$ ($\phi(100) = 40$).
- **Example:** Find last digit of $7^{2025}$. Since $\gcd(7, 10) = 1$, $7^4 \equiv 1 \pmod{10}$. As $2025 = 4(506) + 1$, $7^{2025} \equiv 7^1 = 7 \pmod{10}$.

### Trick 2: 10-Second 2-Equation CRT Without Formula
- **Rule:** For $x \equiv a \pmod m$ and $x \equiv b \pmod n$, write $x = mk + a$ (larger modulus $m$) and test $k = 0, 1, 2, \dots$ until $mk + a \equiv b \pmod n$.
- **Example:** $x \equiv 2 \pmod 5$ and $x \equiv 3 \pmod 7$. Write $x = 7k + 3$: $k=0 \to 3$, $k=1 \to 10$, $k=2 \to 17 \equiv 2 \pmod 5$. So **$x \equiv 17 \pmod{35}$**!

### Trick 3: Instant $\phi(n)$ Calculation
- **Rule:** Factor $n$ into primes, then multiply $n$ by $\frac{p-1}{p}$ for each distinct prime $p \mid n$.
- **Example:** $\phi(360)$: $360 = 2^3 \cdot 3^2 \cdot 5 \implies \phi(360) = 360 \cdot \frac{1}{2} \cdot \frac{2}{3} \cdot \frac{4}{5} = 96$.
