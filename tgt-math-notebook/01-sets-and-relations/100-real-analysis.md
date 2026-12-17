# Module 1: Set Cardinality & Countability

> **Study Flow:** Big Picture $\to$ Definitions $\to$ Theorems & Operations $\to$ Benchmarks $\to$ Exam Tricks $\to$ Pitfalls $\to$ Revision Matrix

---

## 1. The Big Picture & Exam Scope

* **Core Intuition**
  * Sets are judged by size (cardinality) against natural numbers $\mathbb{N}$.
  * **Countable** ($\le \aleph_0$): Can be listed or mapped into $\mathbb{N}$.
  * **Uncountable** ($> \aleph_0$): Too big to list; exceeds $\aleph_0$.

* **Where It Applies**
  * Number sets: $\mathbb{N}, \mathbb{W}, \mathbb{Z}, \mathbb{Q}, \mathbb{A}, \mathbb{R}, \mathbb{Q}^c, \mathbb{T}$.
  * Larger structures: Function spaces, power sets, and Cartesian products.

* **Exam Focus**
  * Classifying given sets, sequences, intervals, or function families.
  * Checking closure under unions, intersections, set differences, and products.

* **Link to Topology in $\mathbb{R}$**
  * Every neighbourhood or non-empty open set in $\mathbb{R}$ contains an open interval, which automatically makes it **uncountable**.

---

## 2. Fundamental Definitions

* **Countable Set** — Any one of:
  1. Empty set ($\emptyset$)
  2. Finite set
  3. Countably infinite (denumerable) set

* **Countably Infinite (Denumerable) Set**
  * Infinite set $S$ with a bijection to $\mathbb{N}$ ($S \sim \mathbb{N}$).
  * Cardinality: **$\aleph_0$**.

* **Uncountable Set**
  * Not countable; cardinality is **greater than $\aleph_0$**.

* **Equivalence of Cardinality**
  * $|A| = |B|$ when a one-to-one and onto (bijective) map $f: A \to B$ exists.

* **Algebraic Number ($\mathbb{A}$)**
  * Root of a non-zero polynomial of finite degree with rational (or integer) coefficients.

* **Transcendental Number ($\mathbb{T}$)**
  * Not algebraic—not a root of any non-zero finite-degree polynomial with rational coefficients (e.g., $e, \pi$).

---

## 3. Key Theorems & Algebraic Rules

### A. Mapping & Injection Rules

* **Injective Map Criterion**
  * Exists one-to-one $f: A \to \mathbb{N} \implies A$ is **countable**.
  * *Note:* Bijection is needed specifically for **countably infinite** sets.

* **Cardinality Comparison via Injection**
  * Exists one-to-one $f: A \to B \implies |A| \le |B|$.
  * $B$ countable $\implies A$ is **countable** *(converse not guaranteed)*.
  * $A$ uncountable $\implies B$ is **uncountable** *(converse not guaranteed)*.

### B. Subsets, Supersets & Infinite Sets

* **Superset Theorem:** Superset of an uncountable set is **uncountable**.
* **Subset Theorem:** Subset of a countable set is **countable**.
* **Infinite Set Properties:**
  * Every infinite set contains a countably infinite (denumerable) subset.
  * Every infinite set is equivalent to at least one of its proper subsets.

### C. Set Operations (Union, Difference, Product)

* **Countable Union**
  * Countable union of countable sets is **countable**.
  * *Proof idea:* Place $A_i = \{a_{1i}, a_{2i}, \dots\}$ in a 2D grid $\{a_{ji} \mid j, i \in \mathbb{N}\}$ and enumerate diagonally/systematically.

* **Set Difference**
  * $A$ uncountable and $B$ countable $\implies A \setminus B$ is **uncountable**.
  * *Examples:* $\mathbb{R} \setminus \{0\}$, $\mathbb{R} \setminus \mathbb{N}$, $\mathbb{R} \setminus \mathbb{Q}$.

* **Cartesian Products**
  * Two countable sets: $A \times B \sim \mathbb{N} \times \mathbb{N} \sim \mathbb{N}$ $\implies$ **Countable**.
  * Finite product of countable sets $\implies$ **Countable**.
  * Infinite product of sets with at least $2$ elements (e.g., $\prod_{i=1}^{\infty} \{0, 1\}$) $\implies$ **Uncountable**.
  * Union of finite products $\bigcup_{n=1}^{\infty} \left(\prod_{i=1}^{n} \{0, 1\}\right)$ $\implies$ **Countable** *(countable union of finite sets)*.

---

## 4. Benchmark Sets & Function Spaces

### Standard Number & Interval Sets

| Category | Standard Examples |
| :--- | :--- |
| **Countable** | $\emptyset$, finite sets, $\mathbb{N}, \mathbb{W}, \mathbb{Z}, \mathbb{Q}, \mathbb{P}, \mathbb{A}$, ranges like $\{1, 4, 9, \dots\}$ ($f(n)=n^2$) or $\{2n : n \in \mathbb{N}\}$ |
| **Uncountable** | $\mathbb{R}, \mathbb{Q}^c, \mathbb{T}$, non-degenerate intervals $(0,1), [0,1], (0,1]$, power sets $2^{\mathbb{N}}, 2^{\mathbb{Q}}, 2^{\mathbb{R}}, 2^{\mathbb{C}}$ |

### Function Spaces

* $S_1 = \{f \mid f: \mathbb{N} \to \{0, 1\}\}$ $\to$ $2^{\aleph_0}$ choices $\to$ **Uncountable**
* $S_2 = \{f \mid f: \{0, 1\} \to \mathbb{N}\}$ $\to$ $\aleph_0 \times \aleph_0$ choices $\to$ **Countably Infinite**
* $S_3 = \{f \mid f: \mathbb{N} \to \{0, 1\},\; f(1) = 1\}$ $\to$ $1 \times 2^{\aleph_0}$ choices $\to$ **Uncountable**

### Subsets & Polynomials

* **Finite subsets of $\mathbb{N}$** $\to$ **Countable**
* **All subsets of a countably infinite set ($2^{\mathbb{N}}$)** $\to$ **Uncountable**
* **All polynomials with real coefficients** $\to$ **Uncountable**

---

## 5. Exam Shortcuts & Key Insights

* **Recurring Decimals & Prime Radicals**
  * $S = \{a \in \mathbb{R} \mid a \text{ is a recurring decimal}\}$: Every recurring decimal is rational ($S \subseteq \mathbb{Q}$) $\implies$ **Countable**.
  * $T = \{b \in \mathbb{R} \mid b = \sqrt{p/q};\; p, q \text{ prime}\}$: Indexed by $(p, q) \in \mathbb{P} \times \mathbb{P} \subseteq \mathbb{N} \times \mathbb{N}$ $\implies$ **Countable**.

> **Exam Trick — $A \times B$ with $A$ Countable & $B$ Uncountable:**
> Do not jump straight to "Uncountable."
> * If $A = \emptyset$: $\emptyset \times B = \emptyset$ (**Countable**).
> * If $A$ is non-empty: $A \times B$ is **Uncountable**.
> * General answer: **Countable or Uncountable**.

* **Why $e$ and $\pi$ Are Not Algebraic**
  * Writing $x - \pi = 0$ does not qualify because coefficients must be **rational (or integer)**, and $\pi$ is not in $\mathbb{Q}$.

---

## 6. Common Pitfalls to Avoid

1. **Power Set of $\emptyset$:** It is $\{\emptyset\}$ with $2^0 = 1$ element, **not** $\emptyset$.
2. **Finite vs. Infinite Cartesian Products:** Finite products of countable sets are countable, whereas $\prod_{i=1}^{\infty} \{0, 1\}$ is **uncountable**.
3. **Injective vs. Bijective:** Injectivity into $\mathbb{N}$ proves **countability**; bijectivity with $\mathbb{N}$ proves **countably infinite**.
4. **Subsets of Uncountable Sets:** An uncountable set can still have countable subsets (e.g., $\mathbb{N} \subset \mathbb{R}$).

---

## 7. Quick-Reference Revision Matrix

| Expression / Set | Condition | Result |
| :--- | :--- | :--- |
| $\emptyset$, Finite Set | — | Countable |
| $\mathbb{N}, \mathbb{W}, \mathbb{Z}, \mathbb{Q}, \mathbb{P}, \mathbb{A}$ | Equivalent to $\mathbb{N}$ | Countably Infinite ($\aleph_0$) |
| $\mathbb{R}, \mathbb{Q}^c, \mathbb{T}, (a,b), [a,b], 2^{\mathbb{N}}$ | Non-degenerate ($a$ is less than $b$) | Uncountable |
| $A \cup B$ | $A$ countable, $B$ finite | Countable |
| $\bigcup_{i=1}^{\infty} A_i$ | Each $A_i$ countable | Countable |
| $A \setminus B$ | $A$ uncountable, $B$ countable | Uncountable |
| $\prod_{i=1}^{n} A_i$ | Finite $n$, each $A_i$ countable | Countable |
| $\prod_{i=1}^{\infty} A_i$ | Each factor has at least $2$ elements (e.g., $\{0, 1\}$) | Uncountable |
| $A \times B$ | $A$ countable, $B$ uncountable | Countable (if $A=\emptyset$) or Uncountable |
| $f: A \to B$ (1–1) | $B$ countable / $A$ uncountable | $A$ countable / $B$ uncountable |