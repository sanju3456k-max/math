# Chapter 01: Sets & Relations — Compact Revision Sheet

> **1-Page Revision:** Scan all three tables below before mocks or on exam morning.

## 1. Core Formulas & Definitions

| Concept | Formula / Condition | Key Example / Note |
|---|---|---|
| **Set Types** | Equivalent: $n(A)=n(B)$; Equal: same elements + size; Comparable: $A\subseteq B$ or $B\subseteq A$ | $\emptyset = \\{\\}$ ($n=0$); Singleton $\\{a\\}$ ($n=1$) |
| **Subset Counts ($n(A)=n$)** | Total $= 2^n$; Proper $= 2^n-1$; Improper $= 1$; Trivial $= 2$; Non-trivial $= 2^n-2$ | $A=\\{1,2,3\\} \Rightarrow 8$ total, $7$ proper, $6$ non-trivial |
| **2-Set & 3-Set Cardinality** | $n(A\cup B) = n(A)+n(B)-n(A\cap B)$ | Exactly one $= n(A)+n(B)-2n(A\cap B)$ |
| **3-Set Exact / At Least Two** | Exactly two $= \sum n(A\cap B) - 3n(A\cap B\cap C)$ | At least two $= \sum n(A\cap B) - 2n(A\cap B\cap C)$ |
| **Bounds & Containment** | $0 \le n(A\cap B) \le \min$; $\max \le n(A\cup B) \le n(A)+n(B)$ | If $A_1\subseteq\dots\subseteq A_n$: $\bigcup A_i=A_n$, $\bigcap A_i=A_1$ |
| **Cartesian Product** | $n(A\times B)=n(A)n(B)$; $A\times B=B\times A \iff A=B$ | $n((A\times B)\cap(B\times A)) = [n(A\cap B)]^2$ |
| **Relation Counts ($n(A)=n$)** | Total $= 2^{n^2}$; Reflexive $= 2^{n(n-1)}$; Symmetric $= 2^{n(n+1)/2}$ | Both Refl. & Symm. $= 2^{n(n-1)/2}$; Equiv. ($n\le 4$): $1,2,5,15$ |

---

## 2. See X → Do Y (10-Sec Triggers)

| Question Trigger (If you see...) | Instant Move (Shortcut / Mnemonic) | Tag |
|---|---|---|
| Set identity MCQ with $A, B, C$ | Plug small sets $A=\\{1,2\\}, B=\\{2,3\\}$ and eliminate options | `#10sec` |
| $(A\cup B)'$ or $(A\cap B)'$ | De Morgan's Law: flip $\cup \leftrightarrow \cap$ and complement each | `#10sec` |
| Symmetric difference $A \Delta B$ | $(A - B) \cup (B - A) = (A \cup B) - (A \cap B)$ | `#10sec` |
| Quadrilateral / Triangle subsets | `S C Rec on Rhombus C P C T C Q` (Kite outside T) & `E C I C S` | `#10sec` |
| Closure of $R\cap S$, $R\cup S$, $R^{-1}$ | $R\cap S$ & $R^{-1}$ preserve all 4; $R\cup S$ fails Transitive & Equiv. | `#high-yield` |
| Least / Greatest equivalence relation | Least $= I_A$ (Identity); Greatest $= A \times A$ (Universal) | `#10sec` |

---

## 3. Trap & Edge-Case Checklist

| Common Trap | Correct Rule | Quick Check |
|---|---|---|
| Confusing $\emptyset$ with $\\{\emptyset\\}$ | $n(\emptyset) = 0$, whereas $n(\\{\emptyset\\}) = 1$ | Check $n(P(P(\emptyset))) = 2^1 = 2$ |
| Equating Refl.+Symm. with Equivalence | Not every Reflexive+Symmetric relation is Transitive | For $n=3$: Refl.+Symm. $= 8$, Equivalence $= 5$ |
| Assuming transitivity on $\mathbb{R}$ from $+ve$ pairs | Test **$0$, $1$, and $-2$** first | $1+ab>0$: $(1,0),(0,-2)\in R$ but $(1,-2)\notin R$ |

---

## Topics in This Chapter
1. [01 — Sets, Operations & Venn Diagrams](./01-sets-and-venn-diagrams.md)
2. [02 — Cartesian Product, Relations & Types](./02-relations-and-types.md)
- Diagrams stored in [`./assets/`](./assets/)
