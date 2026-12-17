# Chapter 05: Permutations & Combinations — Compact Revision Sheet

> **1-Page Revision:** Compiled from **01 — Stars & Bars & Multinomial Master Table (20 Categories)**.

## 1. Core Formulas & Definitions

| Concept / Category | Formula | Key Note |
|---|---|---|
| **Non-Negative ($x_i \ge 0$) / Identical $\to$ Distinct** | $\binom{n + r - 1}{r - 1}$ | Also: Repetition selection, $(a_1+\dots+a_r)^n$ terms |
| **Positive ($x_i \ge 1$) / No Empty Box** | $\binom{n - 1}{r - 1}$ | Place $(r-1)$ bars in $(n-1)$ gaps |
| **Minimum Demands ($x_i \ge k_i$)** | $\binom{n' + r - 1}{r - 1}$, $\;n' = n - \sum k_i$ | Pre-allocate minimums first |
| **Exactly $K$ Active / $r - K$ Empty** | $\binom{r}{K} \times \binom{n - 1}{K - 1}$ | Also: Exactly $K$ varieties or $K$ variables in a term |
| **At Least One Empty Box** | $\binom{n + r - 1}{r - 1} - \binom{n - 1}{r - 1}$ | Total Unrestricted $-$ Total Non-Empty |
| **Inequality ($\sum x_i \le n,\; x_i \ge 0$)** | $\binom{n + r}{r}$ | Add slack variable $w \ge 0$ ($r \to r + 1$) |
| **Non-Decreasing Sequence ($1\le x_1\le\dots\le x_k\le n$)** | $\binom{k + n - 1}{k}$ | Choose $k$ items with repetition from $n$ values |

---

## 2. See X → Do Y (10-Sec Triggers)

| Question Trigger (If you see...) | Instant Move (Shortcut / Rule) | Tag |
|---|---|---|
| Person $A$ gets $0$ ($x_A = 0$) or fixed $c$ ($x_A = c$) | Remove $A$: $x_A=0 \Rightarrow r \to r-1$; $x_A=c \Rightarrow n \to n-c, r \to r-1$ | `#10sec` |
| Upper bound $x_A \le k$ ("At Most $k$") | Total $-$ Violations ($x_A \ge k+1$) by pre-allocating $k+1$ to $A$ | `#10sec` |
| Distinct terms in $(a_1+\dots+a_r)^n$ | $\binom{n+r-1}{r-1}$ (all); $\binom{n-1}{r-1}$ (all $r$ vars present) | `#high-yield` |

---

## 3. Trap & Edge-Case Checklist

| Common Trap | Correct Rule | Quick Check |
|---|---|---|
| Mixing up $n$ and $r$ in $\binom{n+r-1}{r-1}$ | **$n$ = identical items / sum**, **$r$ = distinct boxes / variables** | $8$ laddus to $3$ kids: $n=8, r=3 \Rightarrow \binom{10}{2} = 45$ |
| Forgetting to drop $r$ by $1$ when $x_A = 0$ | Excluding 1 person leaves $r-1$ people | $4$ kids, $A=0$: $B+C+D=10 \Rightarrow \binom{12}{2}=66$ |
| Using $\binom{n+r-1}{r-1}$ for $\le n$ directly | Must add slack $w \ge 0$ so $r$ becomes $r+1$ | $x+y+z \le 7 \Rightarrow \binom{7+3}{3} = \binom{10}{3} = 120$ |

---

## Topics in This Chapter
1. [01 — Stars & Bars & Multinomial Master Table (20 Categories)](./01-stars-bars-and-multinomial-master.md)
- Diagrams stored in [`./assets/`](./assets/)
