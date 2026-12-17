# 01 — Stars & Bars & Multinomial Master Table (20 Categories)

> **Chapter:** 05-permutations-and-combinations  
> **Tags:** `#high-yield` `#10sec` `#revise`

---

## Quick-Recall Table (See X → Do Y)

| Question Trigger (If you see...) | Instant Move (10-sec Formula / Trick) | Tag |
|---|---|---|
| $x_1+\dots+x_r = n$ ($x_i \ge 0$) or identical items $\to$ distinct boxes | $\binom{n + r - 1}{r - 1}$ | `#10sec` |
| $x_1+\dots+x_r = n$ ($x_i \ge 1$) or no empty box | $\binom{n - 1}{r - 1}$ | `#10sec` |
| Lower bounds $x_i \ge k_i$ | Pre-allocate $n' = n - \sum k_i$, then $\binom{n' + r - 1}{r - 1}$ | `#high-yield` |
| Exactly $K$ out of $r$ active ($x_i \ge 1$) | $\binom{r}{K} \times \binom{n - 1}{K - 1}$ | `#high-yield` |
| Inequality $x_1+\dots+x_r \le n$ ($x_i \ge 0$) | Add slack variable $w \ge 0 \implies \binom{n + r}{r}$ | `#10sec` |
| Distinct terms in $(a_1+\dots+a_r)^n$ | $\binom{n + r - 1}{r - 1}$ (all terms) or $\binom{n - 1}{r - 1}$ (all variables present) | `#10sec` |

---

## 1.0 Visual Intuition & 3-Second Decision Map

![Stars and Bars Visual Guide](./assets/01-stars-and-bars-visual.svg)

| Step | Ask Yourself | Action |
|---|---|---|
| **1** | Are zeroes allowed ($x_i \ge 0$)? | **Yes** $\Rightarrow \binom{n+r-1}{r-1}$ · **No ($x_i \ge 1$)** $\Rightarrow \binom{n-1}{r-1}$ |
| **2** | Are there minimum demands ($x_i \ge k_i$)? | Subtract $\sum k_i$ from $n$ first ($n' = n - \sum k_i$), then Step 1 |
| **3** | Only $K$ out of $r$ are active? | Multiply by $\binom{r}{K}$ and replace $r \to K$ in $\binom{n-1}{K-1}$ |
| **4** | Is it an inequality ($\le n$)? | Add a slack variable $w \ge 0$ ($r \to r + 1$), then Step 1 |

---

## 1.1 Block 1: Core Equations & Basic Allocations (Categories 1–4)

> **Core Idea:** *Identical items + distinct receivers* is **always** an integer-sum equation $x_1 + \dots + x_r = n$.

| # | Category | Condition | Formula | Worked Example |
|---|---|---|---|---|
| **1** | **Non-Negative Integral Solutions** | $x_1+\dots+x_r = n$ ($x_i \ge 0$) | $\binom{n+r-1}{r-1}$ | **Q:** Find the number of non-negative integer solutions to $x + y + z = 7$.<br>**Sol:** $\binom{7+3-1}{3-1} = \binom{9}{2} = \mathbf{36}$ |
| **2** | **Identical Objects $\to$ Distinct Boxes** | Zeroes allowed ($x_i \ge 0$) | $\binom{n+r-1}{r-1}$ | **Q:** In how many ways can $8$ identical laddus be distributed among $3$ children if any child may get $0$?<br>**Sol:** $\binom{8+3-1}{3-1} = \binom{10}{2} = \mathbf{45}$ |
| **3** | **Positive Integral Solutions** | $x_1+\dots+x_r = n$ ($x_i \ge 1$) | $\binom{n-1}{r-1}$ | **Q:** Find the number of positive integer solutions to $x + y + z = 10$.<br>**Sol:** $\binom{10-1}{3-1} = \binom{9}{2} = \mathbf{36}$ |
| **4** | **Every Box Gets $\ge 1$** | No empty box ($x_i \ge 1$) | $\binom{n-1}{r-1}$ | **Q:** Distribute $10$ identical chocolates among $4$ children so every child gets at least $1$.<br>**Sol:** $\binom{10-1}{4-1} = \binom{9}{3} = \mathbf{84}$ |

---

## 1.2 Block 2: Demands, Custom Allocations & Receiver Restrictions (Categories 5–10)

> **Core Idea:** Handle special receivers/minimums **first**, then apply Block 1 to the leftover $n'$.

| # | Category | Condition / Setup | Formula | Worked Example |
|---|---|---|---|---|
| **5** | **Different Minimum Conditions** | $x_1 \ge k_1, \dots, x_r \ge k_r$ | $\binom{n'+r-1}{r-1}$, $\;n'=n-\sum k_i$ | **Q:** Solve $x + y + z = 12$ in integers with $x \ge 1, y \ge 2, z \ge 3$.<br>**Sol:** $n' = 12 - (1+2+3) = 6 \Rightarrow \binom{6+3-1}{3-1} = \binom{8}{2} = \mathbf{28}$ |
| **6** | **Different Minimum Allocations** | Box $i$ requires $\ge k_i$ items | $\binom{n'+r-1}{r-1}$, $\;n'=n-\sum k_i$ | **Q:** Distribute $15$ identical sweets to $3$ kids requiring at least $2, 3, 4$ sweets.<br>**Sol:** $n' = 15 - (2+3+4) = 6 \Rightarrow \binom{8}{2} = \mathbf{28}$ |
| **7** | **Exactly $K$ Persons Receive** | Exactly $K$ get $\ge 1$ (rest $0$) | $\binom{r}{K} \times \binom{n-1}{K-1}$ | **Q:** Put $10$ identical balls into $6$ distinct boxes so that exactly $4$ boxes receive balls.<br>**Sol:** $\binom{6}{4}\binom{10-1}{4-1} = 15 \times 84 = \mathbf{1260}$ |
| **8** | **Exactly $K$ Boxes Empty** | $K$ empty $\Rightarrow (r-K)$ active | $\binom{r}{K} \times \binom{n-1}{r-K-1}$ | **Q:** Put $10$ identical balls into $6$ distinct boxes so that exactly $2$ boxes remain empty.<br>**Sol:** Active $= 6-2 = 4 \Rightarrow \binom{6}{2}\binom{9}{3} = 15 \times 84 = \mathbf{1260}$ |
| **9** | **At Least One Box Empty** | $\ge 1$ box stays empty | $\binom{n+r-1}{r-1} - \binom{n-1}{r-1}$ | **Q:** Distribute $6$ identical items into $4$ distinct boxes with at least $1$ box empty.<br>**Sol:** $\binom{6+4-1}{4-1} - \binom{6-1}{4-1} = \binom{9}{3} - \binom{5}{3} = 84 - 10 = \mathbf{74}$ |
| **10** | **Excluded / Fixed Receiver** | $x_A=0$ or $x_A=c$ | $x_A=0: \binom{n+r-2}{r-2}$; $x_A=c: n\to n-c, r\to r-1$ | **Q:** Distribute $10$ sweets among $A, B, C, D$ such that $A$ gets $0$ sweets.<br>**Sol:** $B+C+D=10 \Rightarrow \binom{10+3-1}{3-1} = \binom{12}{2} = \mathbf{66}$ |

---

## 1.3 Block 3: Multi-Variety Selections, Inequalities & Sequences (Categories 11–17)

> **Core Idea:** Choosing $n$ items from $r$ varieties with repetition is identical to $x_1+\dots+x_r = n$.

| # | Category | Condition / Setup | Formula | Worked Example |
|---|---|---|---|---|
| **11** | **Selection with Repetition** | $n$ items from $r$ varieties | $\binom{n+r-1}{r-1}$ | **Q:** In how many ways can you select $6$ ice cream scoops from $4$ available flavors?<br>**Sol:** $\binom{6+4-1}{4-1} = \binom{9}{3} = \mathbf{84}$ |
| **12** | **Every Variety Selected ($\ge 1$)** | At least $1$ of each variety | $\binom{n-1}{r-1}$ | **Q:** Select $8$ fruits from apples, bananas, and oranges so at least $1$ of each is chosen.<br>**Sol:** $\binom{8-1}{3-1} = \binom{7}{2} = \mathbf{21}$ |
| **13** | **Minimum from Varieties** | Variety $i \ge k_i$ | $\binom{n'+r-1}{r-1}$, $\;n'=n-\sum k_i$ | **Q:** Select $10$ books from $3$ genres with $\ge 2$ Math, $\ge 1$ Physics, and $\ge 3$ CS.<br>**Sol:** $n'=10-(2+1+3)=4 \Rightarrow \binom{4+3-1}{3-1} = \binom{6}{2} = \mathbf{15}$ |
| **14** | **Upper Bound ($x_A \le k$)** | "At most $k$" of variety $A$ | $\text{Total} - \text{Violations}(x_A \ge k+1)$ | **Q:** Select $8$ items from $4$ varieties ($A,B,C,D$) with at most $2$ of variety $A$ ($x_A \le 2$).<br>**Sol:** $\binom{11}{3} - \binom{8}{3} = 165 - 56 = \mathbf{109}$ |
| **15** | **Exactly $K$ Varieties Used** | Exactly $K$ of $r$ varieties | $\binom{r}{K} \times \binom{n-1}{K-1}$ | **Q:** Select $7$ scoops from $5$ flavors such that exactly $3$ flavors are used.<br>**Sol:** $\binom{5}{3}\binom{7-1}{3-1} = 10 \times \binom{6}{2} = 10 \times 15 = \mathbf{150}$ |
| **16** | **Inequality ($\sum x_i \le n$)** | Add slack $w \ge 0$ ($r \to r+1$) | $\binom{n+r}{r}$ | **Q:** Find the number of non-negative integer solutions to $x + y + z \le 7$.<br>**Sol:** Add slack $w$: $x+y+z+w=7 \Rightarrow \binom{7+4-1}{4-1} = \binom{10}{3} = \mathbf{120}$ |
| **17** | **Non-Decreasing Sequences** | $1 \le x_1 \le x_2 \le \dots \le x_k \le n$ | $\binom{k+n-1}{k}$ | **Q:** Count non-decreasing sequences of length $4$ chosen from $\\{1, 2, \dots, 10\\}$.<br>**Sol:** $k=4, n=10 \Rightarrow \binom{4+10-1}{4} = \binom{13}{4} = \mathbf{715}$ |

---

## 1.4 Block 4: Multinomial Expansions & Exponent Counting (Categories 18–20)

> **Core Idea:** Each term $a_1^{e_1}\cdots a_r^{e_r}$ in $(a_1+\dots+a_r)^n$ corresponds to an integer solution of $e_1+\dots+e_r = n$.

| # | Category | Setup | Formula | Worked Example |
|---|---|---|---|---|
| **18** | **Total Distinct Terms** | $(a_1+\dots+a_r)^n$ ($e_i \ge 0$) | $\binom{n+r-1}{r-1}$ | **Q:** Find the total number of distinct terms in the expansion of $(a+b+c+d)^8$.<br>**Sol:** $n=8, r=4 \Rightarrow \binom{8+4-1}{4-1} = \binom{11}{3} = \mathbf{165}$ |
| **19** | **Terms with Every Variable** | Every $a_i$ appears ($e_i \ge 1$) | $\binom{n-1}{r-1}$ | **Q:** Find the number of terms in $(x+y+z)^{10}$ that contain all $3$ variables.<br>**Sol:** $n=10, r=3 \Rightarrow \binom{10-1}{3-1} = \binom{9}{2} = \mathbf{36}$ |
| **20** | **Exactly $K$ Variables in Term** | Exactly $K$ of $r$ vars appear | $\binom{r}{K} \times \binom{n-1}{K-1}$ | **Q:** Find the number of terms in $(a+b+c+d+e)^8$ containing exactly $3$ variables.<br>**Sol:** $\binom{5}{3}\binom{8-1}{3-1} = 10 \times \binom{7}{2} = 10 \times 21 = \mathbf{210}$ |

---

## Tricks & Shortcuts

### Trick 1: One-Line Stars & Bars Framework `#10sec` `#high-yield`
- **Rule:** All 20 categories reduce to placing $(r-1)$ dividers among $n$ identical items:
  1. **Minimum demands ($x_i \ge k_i$):** Pre-allocate first ($n' = n - \sum k_i$).
  2. **Inequality ($\le n$):** Add a slack variable $w \ge 0$ ($r \to r+1$).
  3. **Restricted active subset ($K$ of $r$):** Pick $\binom{r}{K}$ first, then $\binom{n-1}{K-1}$.
- **Example:** "Number of terms in $(a+b+c+d+e)^8$ having at most 3 variables" $\Rightarrow$ sum $\binom{5}{K}\binom{7}{K-1}$ for $K = 1, 2, 3$.

### Trick 2: Upper-Bound Violation Subtraction (`x_A <= k`) `#trap` `#10sec`
- **Rule:** To enforce $x_A \le k$, compute **Total $-$ (Violations where $x_A \ge k+1$)** by pre-allocating $k+1$ to $A$.
- **Example:** $x_1+x_2+x_3+x_4 = 8$ ($x_i \ge 0, x_1 \le 2$): Total $= \binom{11}{3} = 165$; Violations ($x_1 \ge 3 \Rightarrow n'=5$) $= \binom{8}{3} = 56 \Rightarrow 165 - 56 = \mathbf{109}$.
