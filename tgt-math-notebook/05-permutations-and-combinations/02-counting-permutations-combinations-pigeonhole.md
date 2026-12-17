# 02 — Counting Principles, Permutations, Combinations & Pigeonhole

> **Chapter:** 05-permutations-and-combinations  
> **Tags:** `#high-yield` `#revise`

---

## Quick-Recall Table (See X → Do Y)

| Question Trigger (If you see...) | Instant Move (10-sec Formula / Trick) | Tag |
|---|---|---|
| $^nP_r$ vs. $^nC_r$ | $^nP_r = \frac{n!}{(n-r)!} = r!\,^nC_r$; $\;^nC_r = \frac{n!}{r!(n-r)!}$ | `#10sec` |
| Circular permutation of $n$ objects | $(n-1)!$ (distinct clockwise/anticlockwise); $\frac{(n-1)!}{2}$ (necklace/garland) | `#10sec` |
| Derangements $D_n$ (no item in own place) | $D_n = n!\sum_{k=0}^n \frac{(-1)^k}{k!}$ ($D_2=1, D_3=2, D_4=9, D_5=44$) | `#high-yield` |
| Pigeonhole Principle | $N$ items in $k$ boxes $\Rightarrow$ at least one box has $\ge \lceil N/k \rceil$ items | `#high-yield` |

---

## 2.1 Fundamental Counting, Permutations & Combinations

| Concept | Formula | Key Rules & Examples |
|---|---|---|
| **Multiplication / Addition Principle** | AND $\Rightarrow \times$; OR $\Rightarrow +$ | $3$ shirts & $4$ pants $\Rightarrow 12$ outfits |
| **Permutations ($^nP_r$)** | $\frac{n!}{(n-r)!}$ | With repetition: $n^r$; With alike items: $\frac{n!}{p!\,q!\,r!}$ |
| **Combinations ($^nC_r$)** | $\frac{n!}{r!(n-r)!}$ | $^nC_r = ^nC_{n-r}$; $^nC_r + ^nC_{r-1} = ^{n+1}C_r$ (**Pascal's Identity**) |
| **Circular Permutations** | $(n-1)!$ | If clockwise = anticlockwise (beads/garland): $\frac{(n-1)!}{2}$ |
| **Total Selections from $n$ Distinct** | $2^n - 1$ (at least 1) | From $p$ alike A, $q$ alike B, $r$ distinct: $(p+1)(q+1)2^r - 1$ |

---

## 2.2 Pigeonhole Principle & Inclusion-Exclusion

| Principle | Statement / Formula | Classic Example |
|---|---|---|
| **Pigeonhole Principle (Basic)** | If $n+1$ objects go into $n$ boxes, at least $1$ box has $\ge 2$ objects | Among $13$ people, at least $2$ share a birth month |
| **Generalized Pigeonhole** | $N$ objects into $k$ boxes $\Rightarrow$ at least $1$ box has $\ge \lceil N/k \rceil$ objects | $\lceil 25/4 \rceil = 7$ |
| **Inclusion-Exclusion (Derangements)** | $D_n = n!\left(1 - \frac{1}{1!} + \frac{1}{2!} - \dots + \frac{(-1)^n}{n!}\right)$ | $4$ letters into $4$ envelopes, none in right one $\Rightarrow D_4 = 9$ |

---

## Tricks & Shortcuts

### Trick 1: Gap & String (Tie) Method `#10sec`
- **Rule:**
  - **Always together (String):** Tie $k$ items as $1$ unit $\Rightarrow$ arrange $(n-k+1)! \times k!$.
  - **Never together (Gap):** Arrange the other $(n-k)$ items first, then place $k$ items in $(n-k+1)$ gaps: $(n-k)! \times ^{n-k+1}P_k$.
- **Example:** $5$ boys and $3$ girls in a row with no $2$ girls together: $5! \times ^6P_3 = 120 \times 120 = \mathbf{14400}$.

### Trick 2: Derangement Memory Sequence (`#10sec`)
- **Rule:** Memorize $D_1 = 0,\; D_2 = 1,\; D_3 = 2,\; D_4 = 9,\; D_5 = 44$ (or use $D_n = nD_{n-1} + (-1)^n$).
- **Example:** $D_5 = 5(9) + (-1)^5 = 45 - 1 = 44$.
