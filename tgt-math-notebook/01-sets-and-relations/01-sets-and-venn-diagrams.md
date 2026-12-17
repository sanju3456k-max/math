# 01 — Sets, Operations & Venn Diagrams

> **Chapter:** 01-sets-and-relations  
> **Tags:** `#high-yield` `#revise`

---

## Quick-Recall Table (See X → Do Y)

| Question Trigger (If you see...) | Instant Move (10-sec Formula / Trick) | Tag |
|---|---|---|
| Subsets of set with $n$ elements | Total = $2^n$, Proper = $2^n - 1$ | `#10sec` |
| $n(A \cup B \cup C)$ | $\sum n(A) - \sum n(A \cap B) + n(A \cap B \cap C)$ | `#high-yield` |
| $(A \cup B)'$ or $(A \cap B)'$ | De Morgan's Law: flip union $\leftrightarrow$ intersection | `#10sec` |

---

## 1.1 Subsets & Power Set

### Pattern 1: Number of Elements in Power Set of Power Set `#10sec` `#revise`
- **How to spot it:** Questions asking $n(P(P(A)))$ or $n(P(P(\emptyset)))$.
- **Example Question:** If $A = \emptyset$, find $n(P(P(P(A))))$.

<details>
<summary>Show Solution & 10-sec Trick</summary>

1. **Fastest Method:** Start from the inside out:
   - $n(\emptyset) = 0$
   - $n(P(\emptyset)) = 2^0 = 1$
   - $n(P(P(\emptyset))) = 2^1 = 2$
   - $n(P(P(P(\emptyset)))) = 2^2 = 4$
2. **Trap Alert (`#trap`):** Do not confuse $\emptyset$ (0 elements) with $\{\emptyset\}$ (1 element).

</details>

---

## 1.2 Venn Diagrams & Cardinality

### Pattern 2: 3-Set Survey / "At Least One" & "Exactly Two" `#high-yield` `#revise`
- **How to spot it:** Word problems with 3 subjects/newspapers/languages asking for *"at least two"* or *"exactly one"*.
- **Diagram:**

![3-Set Inclusion-Exclusion](./assets/01-venn-3-sets.svg)

- **Example Question:** In a class of 100, if $n(A), n(B), n(C)$ and pairwise intersections are given, find elements in **exactly two** sets.

<details>
<summary>Show Solution & 10-sec Trick</summary>

1. **Fastest Method:**
   - **Exactly two:** $n(A \cap B) + n(B \cap C) + n(C \cap A) - 3\,n(A \cap B \cap C)$
   - **At least two:** $n(A \cap B) + n(B \cap C) + n(C \cap A) - 2\,n(A \cap B \cap C)$
2. **Trap Alert (`#trap`):** Remember the multiplier is **$-3$** for *exactly two*, and **$-2$** for *at least two*.

</details>

---

## Tricks & Shortcuts

### Trick 1: Value-Substitution for Set Identities `#10sec`
- **Rule:** For any identity involving 2 or 3 sets (like $(A - B) \cup (B - A)$ vs. $(A \cup B) - (A \cap B)$), assign small sets $A = \\{1, 2\\}$, $B = \\{2, 3\\}$ and test options in 10 seconds.
- **Example:** Check which option equals $A - (B \cup C)$: take $A=\\{1,2,3\\}, B=\\{2\\}, C=\\{3\\} \Rightarrow A-(B\cup C)=\\{1\\}$. Test $(A-B)\cap(A-C) = \\{1,3\\}\cap\\{1,2\\} = \\{1\\}$ (Match!).

### Trick 2: Max/Min Intersection Bound `#10sec`
- **Rule:** In a universal set $U$, $\min n(A \cap B) = \max(0, n(A) + n(B) - n(U))$ and $\max n(A \cap B) = \min(n(A), n(B))$.
- **Example:** Out of 100 students, 70 like Math and 60 like Physics. Minimum liking both $= 70 + 60 - 100 = 30$; maximum $= \min(70, 60) = 60$.

---

## 1.3 Set Representations, Types & Identities

### A. Representations & Types of Sets

| Type / Form | Definition / Condition | Example |
|---|---|---|
| **Roster / Listing Method** | Elements listed inside braces | $A = \\{2, 4, 6, 8\\}$ |
| **Set-Builder / Rule Method** | Defined by a common property | $A = \\{x : x \text{ is a multiple of } 2 < 10\\}$ |
| **Empty / Null Set** | Contains $0$ elements ($n(A) = 0$) | $\\{\\} = \emptyset$ |
| **Singleton Set** | Contains exactly $1$ element | $\\{a\\}$ |
| **Pair Set** | Contains exactly $2$ elements | $\\{a, b\\}$ |
| **Finite / Infinite Set** | Countable vs. endless elements | $\\{x : x \in \text{days of week}\\}$ vs. $\\{x : x \in \mathbb{Z}\\}$ |
| **Equivalent Sets** | Same cardinality: $n(A) = n(B)$ | $\\{a,b,c,d\\}$ and $\\{1,2,3,4\\}$ |
| **Equal Sets ($A = B$)** | $n(A) = n(B)$ **and** exact same elements | $\\{a,b,c,d\\}$ and $\\{b,a,d,c\\}$ |
| **Comparable / Non-Comparable** | Comparable if $A \subseteq B$ or $B \subseteq A$; else non-comparable | $\\{1,2\\} \subseteq \\{1,2,3\\}$ |

### B. Subset Counts & Cardinality Bounds ($n(A) = n$)

| Concept | Formula | Notes |
|---|---|---|
| **Total Subsets ($n(P(A))$)** | $2^n$ | $\emptyset$ and $A$ are always included |
| **Proper Subsets** | $2^n - 1$ | Excludes $A$ itself (Improper subset $= 1$) |
| **Trivial Subsets** | $2$ | Always $\emptyset$ and $A$ |
| **Non-Trivial Subsets** | $2^n - 2$ | Excludes both $\emptyset$ and $A$ |
| **Intersection Bounds** | $0 \le n(A \cap B) \le \min(n(A), n(B))$ | Least $= 0$, Greatest $= \min$ |
| **Union Bounds** | $\max(n(A), n(B)) \le n(A \cup B) \le n(A) + n(B)$ | Least $= \max$, Greatest $= n(A)+n(B)$ |

### C. Quick Identities & Containment

| Condition / Set Pair | Union ($\cup$) | Intersection ($\cap$) |
|---|---|---|
| **With Empty Set ($\emptyset$)** | $A \cup \emptyset = A$ | $A \cap \emptyset = \emptyset$ |
| **With Universal Set ($U$)** | $A \cup U = U$ | $A \cap U = A$ |
| **With Itself ($A$)** | $A \cup A = A$ | $A \cap A = A$ |
| **When $A \subseteq B$** | $A \cup B = B$ | $A \cap B = A$ |
| **Nested Chain ($A_1 \subseteq A_2 \subseteq \dots \subseteq A_n$)** | $\bigcup_{i=1}^n A_i = A_n$ | $\bigcap_{i=1}^n A_i = A_1$ |

### Trick 3: Quadrilateral & Triangle Subset Mnemonics `#10sec`
- **Rule:** Use **`S C Rec on Rhombus C P C T C Q`** (Square $\subset$ Rectangle/Rhombus $\subset$ Parallelogram $\subset$ Trapezium $\subset$ Quadrilateral; Kite is separate) and **`E C I C S`** (Equilateral $\subset$ Isosceles $\subset$ Scalene) to solve set-containment MCQs in 5 seconds.
- **Example:** "Every square is a rhombus, and every rhombus is a parallelogram" $\Rightarrow$ True by `S C Rhombus C P`.

![Quadrilateral Hierarchy](./assets/02-quadrilateral-hierarchy.svg)
