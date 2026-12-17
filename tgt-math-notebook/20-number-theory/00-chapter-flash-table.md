# Chapter 20: Number Theory — Compact Revision Sheet

> **1-Page Revision:** Scan all three tables below before mocks or on exam morning.

## 1. Core Formulas & Definitions

| Concept | Formula / Condition | Key Example / Note |
|---|---|---|
| **GCD & LCM** | $\gcd(a,b)\cdot\text{lcm}(a,b) = \|ab\|$ | $\gcd(a,b) = ax + by$ (Bézout) |
| **Diophantine $ax+by=c$** | Solvable in $\mathbb{Z} \iff \gcd(a,b) \mid c$ | General soln: $x_0 + \frac{b}{d}t$, $y_0 - \frac{a}{d}t$ |
| **Linear Congruence** | $ax \equiv b \pmod n$: solvable $\iff d=\gcd(a,n) \mid b$ | Gives **$d$** incongruent solutions mod $n$ |
| **Euler's Totient $\phi(n)$** | $\phi(n) = n \prod_{p\mid n}\left(1 - \frac{1}{p}\right)$ | $\phi(p^k) = p^{k-1}(p-1)$; $\sum_{d\mid n}\phi(d) = n$ |
| **Euler / Fermat / Wilson** | $a^{\phi(n)}\equiv 1\;(n)$; $a^{p-1}\equiv 1\;(p)$; $(p-1)!\equiv -1\;(p)$ | Euler/Fermat require $\gcd(a,n)=1$ / $p\nmid a$ |
| **Primitive Roots** | Exist mod $n \iff n \in \\{1,2,4,p^k,2p^k\\}$ | Count when they exist $= \phi(\phi(n))$ |
| **Divisibility Tests** | $9$: digit sum; $11$: alt. digit sum; $8$: last 3 digits | $1001 = 7 \times 11 \times 13$ (3-digit blocks) |

---

## 2. See X → Do Y (10-Sec Triggers)

| Question Trigger (If you see...) | Instant Move (Shortcut / Mnemonic) | Tag |
|---|---|---|
| Number of solutions to $ax \equiv b \pmod n$ | Compute $d = \gcd(a, n)$: if $d \mid b$, answer is **$d$**; else **$0$** | `#10sec` |
| Remainder of $a^k \pmod p$ ($p$ prime) | Reduce exponent $k \bmod (p - 1)$ via Fermat's Little Theorem | `#10sec` |
| $(p - 1)! \bmod p$ or $(p - 2)! \bmod p$ | $(p-1)! \equiv -1$, and $(p-2)! \equiv 1 \pmod p$ | `#10sec` |
| Does mod $n$ have primitive roots? | Check if $n$ is $1, 2, 4, p^k,$ or $2p^k$ ($p$ odd prime) | `#high-yield` |
| 2-equation CRT ($x \equiv a\;(m), x \equiv b\;(n)$) | List $mk + a$ (larger mod) and pick first one $\equiv b \pmod n$ | `#10sec` |

---

## 3. Trap & Edge-Case Checklist

| Common Trap | Correct Rule | Quick Check |
|---|---|---|
| Canceling $c$ in $ca \equiv cb \pmod n$ | Must divide modulus by $\gcd(c, n)$: $\pmod{n/\gcd(c,n)}$ | $2x \equiv 4 \pmod 6 \Rightarrow x \equiv 2 \pmod 3$, not $\pmod 6$ |
| Applying CRT when moduli share a factor | Standard CRT requires **pairwise coprime** moduli | $\gcd(n_i, n_j) = 1$ for all $i \ne j$ |
| Using $\phi(mn) = \phi(m)\phi(n)$ always | Multiplicative **only** when $\gcd(m, n) = 1$ | $\phi(4) = 2 \ne \phi(2)\phi(2) = 1$ |

---

## Topics in This Chapter
1. [01 — Divisibility, Congruences & Chinese Remainder Theorem](./01-divisibility-congruences-and-crt.md)
