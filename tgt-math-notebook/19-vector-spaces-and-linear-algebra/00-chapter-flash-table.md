# Chapter 19: Vector Spaces & Linear Algebra — Compact Revision Sheet

> **1-Page Revision:** Scan all three tables below before mocks or on exam morning.

## 1. Core Formulas & Definitions

| Concept | Formula / Condition | Key Example / Note |
|---|---|---|
| **Subspace Test** | $W \ne \emptyset$ and $\alpha u + \beta v \in W$ | $W_1 \cap W_2$ always subspace; $W_1 \cup W_2$ iff one $\subseteq$ other |
| **Linear Independence** | $\sum c_i v_i = 0 \implies$ all $c_i = 0$ | For $n$ vectors in $\mathbb{R}^n$: LI $\iff \det(A) \ne 0$ |
| **Standard Dimensions** | $\dim(\mathbb{R}^n)=n$; $\dim(M_{m\times n})=mn$; $\dim(P_n)=n+1$ | $\dim_{\mathbb{R}}(\mathbb{C}) = 2$; Symm $n\times n$: $\frac{n(n+1)}{2}$ |
| **Sum of Subspaces** | $\dim(W_1+W_2) = \dim W_1 + \dim W_2 - \dim(W_1\cap W_2)$ | Direct sum $W_1 \oplus W_2 \iff W_1 \cap W_2 = \\{0\\}$ |
| **Rank-Nullity Theorem** | $\text{rank}(T) + \text{nullity}(T) = \dim(V)$ | $T$ is 1–1 $\iff \ker(T) = \\{0\\}$ |
| **Space of LTs** | $\dim(\text{Hom}(V, W)) = \dim(V) \cdot \dim(W)$ | When $\dim V = \dim W$: 1–1 $\iff$ onto $\iff$ invertible |

---

## 2. See X → Do Y (10-Sec Triggers)

| Question Trigger (If you see...) | Instant Move (Shortcut / Mnemonic) | Tag |
|---|---|---|
| Does $W$ form a subspace? | First check **$0 \in W$** and check for non-linear terms ($x^2, \|x\|$) | `#10sec` |
| Are 3 vectors in $\mathbb{R}^3$ LI or LD? | Compute $3\times 3$ determinant: $\det \ne 0 \Rightarrow$ LI, $\det = 0 \Rightarrow$ LD | `#10sec` |
| Given $\dim(V)=5$ and $\ker(T)$ has $\dim 2$ | $\text{rank}(T) = 5 - 2 = 3$ immediately | `#10sec` |
| $\dim$ of subspace with $k$ indep. hom. eqns in $\mathbb{R}^n$ | $\dim = n - k$ | `#10sec` |
| Is $T(x, y) = (x+1, y)$ linear? | $T(0,0) = (1,0) \ne (0,0) \implies$ **NOT linear** | `#10sec` |

---

## 3. Trap & Edge-Case Checklist

| Common Trap | Correct Rule | Quick Check |
|---|---|---|
| Thinking $W_1 \cup W_2$ is a subspace | Union of two subspaces is a subspace **iff** $W_1 \subseteq W_2$ or $W_2 \subseteq W_1$ | $x$-axis $\cup$ $y$-axis is NOT closed under $+$ |
| Forgetting field $F$ in $\dim(\mathbb{C}^n)$ | $\dim_{\mathbb{C}}(\mathbb{C}^n) = n$, but **$\dim_{\mathbb{R}}(\mathbb{C}^n) = 2n$** | Basis of $\mathbb{C}$ over $\mathbb{R}$ is $\\{1, i\\}$ |
| Thinking $\dim(P_n) = n$ | Degree $\le n$ has $1, x, x^2, \dots, x^n$ $\implies$ **$n + 1$** basis elements | $\dim(P_2) = 3$ |

---

## Topics in This Chapter
1. [01 — Vector Spaces & Linear Transformations](./01-vector-spaces-and-linear-transformations.md)
