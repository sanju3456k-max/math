# 02 — Cartesian Product, Relations & Types

> **Chapter:** 01-sets-and-relations  
> **Tags:** `#high-yield` `#revise`

---

## Quick-Recall Table (See X → Do Y)

| Question Trigger (If you see...) | Instant Move (10-sec Formula / Trick) | Tag |
|---|---|---|
| Total relations from $A$ ($m$) to $B$ ($n$) | $2^{mn}$ | `#10sec` |
| Reflexive relations on set of size $n$ | $2^{n(n-1)}$ | `#high-yield` |
| Symmetric relations on set of size $n$ | $2^{n(n+1)/2}$ | `#high-yield` |
| Equivalence relations on set of size $n \le 4$ | Bell numbers: $1, 2, 5, 15$ | `#10sec` |

---

## 2.1 Counting Relations

### Pattern 1: Counting Reflexive, Symmetric & Equivalence Relations `#high-yield` `#revise`
- **How to spot it:** "Find the number of reflexive and symmetric relations on a set $A = \{1, 2, 3, 4\}$."
- **Example Question:** How many equivalence relations exist on a set with 3 elements?

<details>
<summary>Show Solution & 10-sec Trick</summary>

1. **Fastest Method:** Use **Bell Numbers** $B_n$ for equivalence relations (number of partitions of $n$ elements):
   - $n=1 \rightarrow 1$
   - $n=2 \rightarrow 2$
   - $n=3 \rightarrow 5$
   - $n=4 \rightarrow 15$
2. **Trap Alert (`#trap`):** Students often confuse *Reflexive + Symmetric* ($2^{n(n-1)/2} = 8$ for $n=3$) with *Equivalence* ($B_3 = 5$), because not every reflexive+symmetric relation is transitive!

</details>

---

## 2.2 Checking Reflexive, Symmetric, Transitive

### Pattern 2: Counter-Example Check on Infinite Sets ($\mathbb{Z}, \mathbb{R}$) `#trap` `#revise`
- **How to spot it:** Relations like $a R b \iff 1 + ab > 0$ or $|a - b| \le 1$ on $\mathbb{R}$.
- **Example Question:** Is $R = \{(a, b) \in \mathbb{R}^2 : 1 + ab > 0\}$ transitive?

<details>
<summary>Show Solution & 10-sec Trick</summary>

1. **Fastest Method:** Test simple boundary numbers $(1, 0, -1, 2, -2)$ to break transitivity fast:
   - $(1, 0) \in R$ since $1 + 0 > 0$, and $(0, -2) \in R$ since $1 + 0 > 0$,
   - But $(1, -2) \notin R$ since $1 + (1)(-2) = -1 \le 0$. Not transitive!
2. **Trap Alert (`#trap`):** Always test $0$ and negative numbers before assuming transitivity.

</details>

---

## Tricks & Shortcuts

### Trick 1: Diagonal vs. Off-Diagonal Matrix Count `#10sec`
- **Rule:** Represent a relation on an $n$-element set as an $n \times n$ binary grid ($n$ diagonal cells, $n^2 - n$ off-diagonal cells):
  - **Reflexive:** Diagonal locked to 1 $\Rightarrow 2^{n^2 - n}$ choices.
  - **Symmetric:** Upper triangle + diagonal free $\Rightarrow 2^{n(n+1)/2}$ choices.
- **Example:** For $n = 3$, reflexive $= 2^{9-3} = 64$; symmetric $= 2^{3\times 4/2} = 64$; both $= 2^{3\times 2/2} = 8$.

### Trick 2: Quick Transitivity Trap Check `#trap`
- **Rule:** Never assume transitivity on $\mathbb{R}$ or $\mathbb{Z}$ from positive examples—always test **$0$, $1$, and $-2$** first.
- **Example:** For $a R b \iff 1 + ab > 0$: $(1,0)$ and $(0,-2)$ are in $R$, but $(1,-2)$ gives $1 - 2 = -1 \le 0$.

---

## 2.3 Cartesian Product & Relation Operations

- **Cartesian Product:** $n(A \times B) = n(A) \cdot n(B)$. $A \times B = B \times A \iff A = B$ (for non-empty sets).
- **Common Elements:** $n\big((A \times B) \cap (B \times A)\big) = [n(A \cap B)]^2$.
- **Special Relations on $A$:** Void ($R = \emptyset$), Universal ($R = A \times A$), Identity ($I_A = \{(a,a) : a \in A\}$), Inverse ($R^{-1} = \{(b,a) : (a,b) \in R\}$).
- **Antisymmetric Relation:** If $aRb$ and $bRa$, then $a = b$.

### Trick 3: Closure of Relations ($R \cap S$, $R \cup S$, $R^{-1}$) `#high-yield` `#10sec`
- **Rule:** If $R$ and $S$ are both Reflexive / Symmetric / Transitive / Equivalence:
  - **$R \cap S$ and $R^{-1}$** preserve **all four** (Reflexive, Symmetric, Transitive, Equivalence).
  - **$R \cup S$** preserves **Reflexive & Symmetric**, but is **NOT** necessarily Transitive or Equivalence.
- **Example:** Union of two equivalence relations need not be an equivalence relation, whereas their intersection is always an equivalence relation.

### Trick 4: Least & Greatest Equivalence Relations `#10sec`
- **Rule:** On any non-empty set $A$, the **least** equivalence relation is the **Identity relation ($I_A$)**, and the **greatest** equivalence relation is the **Universal relation ($A \times A$)**.
- **Example:** For $A = \\{1, 2, 3\\}$, smallest equivalence relation has $3$ pairs; largest has $3^2 = 9$ pairs.
