# 01 — Vector Spaces & Linear Transformations

> **Chapter:** 19-vector-spaces-and-linear-algebra  
> **Tags:** `#high-yield` `#revise`

---

## Quick-Recall Table (See X → Do Y)

| Question Trigger (If you see...) | Instant Move (10-sec Formula / Trick) | Tag |
|---|---|---|
| Is $W \subseteq V$ a subspace? | Check 2 things: $0 \in W$ and $\alpha u + \beta v \in W$ for all $\alpha,\beta \in F, u,v \in W$ | `#10sec` |
| Dimension of $W_1 + W_2$ | $\dim(W_1 + W_2) = \dim(W_1) + \dim(W_2) - \dim(W_1 \cap W_2)$ | `#high-yield` |
| Linear independence of $n$ vectors in $\mathbb{R}^n$ | Form $n \times n$ matrix $A$: **LI $\iff \det(A) \ne 0$** | `#10sec` |
| Dimension of $M_{m \times n}(\mathbb{R})$ / $P_n(\mathbb{R})$ | $\dim(M_{m \times n}) = mn$; $\dim(P_n) = n + 1$ | `#10sec` |
| Dimension of $\mathbb{C}$ over $\mathbb{R}$ vs $\mathbb{C}$ | $\dim_{\mathbb{R}}(\mathbb{C}) = 2$; $\dim_{\mathbb{C}}(\mathbb{C}) = 1$ | `#high-yield` |
| Is $T : V \to W$ linear? | Check $T(\alpha u + \beta v) = \alpha T(u) + \beta T(v)$ (and $T(0) = 0$) | `#10sec` |
| Rank-Nullity Theorem ($T : V \to W$) | $\text{rank}(T) + \text{nullity}(T) = \dim(V)$ | `#high-yield` |
| Dimension of $\text{Hom}(V, W)$ | $\dim(\text{Hom}(V, W)) = \dim(V) \cdot \dim(W)$ | `#10sec` |

---

## 1.1 Vector Spaces & Subspaces

A **vector space** $V(F)$ over a field $F$ (usually $\mathbb{R}$ or $\mathbb{C}$) is a set $V$ with vector addition ($+$) and scalar multiplication ($\cdot$) satisfying:
1. $(V, +)$ is an **abelian group** (closed, associative, zero vector $0$, additive inverse $-v$, commutative).
2. Scalar axioms: $1 \cdot v = v$, $(\alpha \beta)v = \alpha(\beta v)$, $\alpha(u + v) = \alpha u + \alpha v$, $(\alpha + \beta)v = \alpha v + \beta v$.

**Subspace Criterion:**
A non-empty subset $W \subseteq V$ is a **subspace** iff $\alpha u + \beta v \in W$ for all $\alpha, \beta \in F$ and $u, v \in W$.
- **Quick Rejection:** If $0 \notin W$, then $W$ is **NOT** a subspace!
- **Operations on Subspaces ($W_1, W_2$):**
  - **Intersection $W_1 \cap W_2$:** **Always** a subspace.
  - **Union $W_1 \cup W_2$:** Is a subspace **iff $W_1 \subseteq W_2$ or $W_2 \subseteq W_1$**.
  - **Sum $W_1 + W_2 = \\{w_1 + w_2 : w_1 \in W_1, w_2 \in W_2\\}$:** Always the smallest subspace containing $W_1 \cup W_2$.
  - **Direct Sum ($V = W_1 \oplus W_2$):** $V = W_1 + W_2$ and $W_1 \cap W_2 = \\{0\\}$.

---

## 1.2 Linear Dependence, Independence, Basis & Dimension

A **linear combination** of $v_1, \dots, v_k \in V$ is $\sum_{i=1}^k c_i v_i$ ($c_i \in F$). Their **linear span** $L(S)$ is the set of all such combinations (the smallest subspace containing $S$).

| Concept | Definition / Condition | Key Facts |
|---|---|---|
| **Linearly Independent (LI)** | $\sum_{i=1}^k c_i v_i = 0 \implies c_1 = \dots = c_k = 0$ | No vector is a linear combination of the others |
| **Linearly Dependent (LD)** | $\exists$ non-zero $c_i$ such that $\sum_{i=1}^k c_i v_i = 0$ | Any set containing **$0$** is **always LD** |
| **Basis ($B$)** | $B$ is **LI** AND **spans $V$** ($L(B) = V$) | Every $v \in V$ has a **unique** representation in $B$ |
| **Dimension ($\dim V$)** | Number of vectors in any basis of $V$ | $\dim(\\{0\\}) = 0$ |

**Standard Vector Space Dimensions:**

| Vector Space $V$ | Field $F$ | Dimension $\dim_F(V)$ |
|---|---|---|
| $\mathbb{R}^n$ | $\mathbb{R}$ | $n$ |
| $\mathbb{C}^n$ | $\mathbb{C}$ / $\mathbb{R}$ | $n$ (over $\mathbb{C}$) / $2n$ (over $\mathbb{R}$) |
| $M_{m \times n}(F)$ (all $m\times n$ matrices) | $F$ | $mn$ |
| Symmetric $n \times n$ matrices | $\mathbb{R}$ | $\frac{n(n+1)}{2}$ |
| Skew-symmetric $n \times n$ matrices | $\mathbb{R}$ | $\frac{n(n-1)}{2}$ |
| $P_n(F)$ (polynomials of degree $\le n$) | $F$ | $n + 1$ |

- **Dimension Formula for Two Subspaces:**
  $$\dim(W_1 + W_2) = \dim(W_1) + \dim(W_2) - \dim(W_1 \cap W_2)$$
- **Maximality/Minimality in $n$-dim $V$:**
  - Any set of $> n$ vectors is **LD**.
  - Any LI set of $n$ vectors is automatically a **basis**.
  - Any spanning set of $n$ vectors is automatically a **basis**.

---

## 1.3 Linear Transformations & Their Algebra

A map $T : V \to W$ (over the same field $F$) is a **linear transformation (LT)** if:
$$T(\alpha u + \beta v) = \alpha T(u) + \beta T(v) \quad \forall u, v \in V,\; \alpha, \beta \in F$$
- **Necessary Property:** $T(0_V) = 0_W$ and $T(-v) = -T(v)$.
- **Algebra of LTs ($\text{Hom}(V, W)$):**
  - $(T_1 + T_2)(v) = T_1(v) + T_2(v)$
  - $(c T)(v) = c\, T(v)$
  - Composition $(S \circ T)(v) = S(T(v))$ (corresponds to matrix multiplication).
  - $\text{Hom}(V, W)$ is itself a vector space of dimension **$\dim(V) \cdot \dim(W)$**.

**Kernel (Null Space) & Range (Image):**
- **Kernel:** $\ker(T) = \\{v \in V : T(v) = 0_W\\}$ (a subspace of $V$). $\text{nullity}(T) = \dim(\ker T)$.
- **Range:** $\text{Im}(T) = \\{T(v) : v \in V\\}$ (a subspace of $W$). $\text{rank}(T) = \dim(\text{Im}\, T)$.
- **Injectivity (1–1):** $T$ is 1–1 $\iff \ker(T) = \\{0\\} \iff \text{nullity}(T) = 0$.
- **Surjectivity (Onto):** $T$ is onto $\iff \text{Im}(T) = W \iff \text{rank}(T) = \dim(W)$.

---

## 1.4 Rank-Nullity Theorem

For any linear transformation $T : V \to W$ where $V$ is finite-dimensional:
$$\text{rank}(T) + \text{nullity}(T) = \dim(V)$$
$$\dim(\text{Im}\, T) + \dim(\ker T) = \dim(V)$$

- **Special Case ($\dim V = \dim W = n$):**
  $$T \text{ is 1–1} \iff T \text{ is onto} \iff T \text{ is invertible (isomorphism)} \iff \det([T]) \ne 0$$
- **Matrix Link:** If $T(X) = AX$ for an $m \times n$ matrix $A$, then $\text{rank}(T) = \text{rank}(A)$ and $\text{nullity}(T) = n - \text{rank}(A)$.

---

## Tricks & Shortcuts

### Trick 1: 3-Second Subspace Test for Solution Sets
- **Rule:** A subset of $\mathbb{R}^n$ defined by equations is a subspace **iff** every equation is **linear AND homogeneous** (constant term $= 0$, no $x^2, xy, \sin x, |x|$).
- **Example:** $W = \\{(x,y,z) : 2x - y + 3z = 0\\}$ IS a subspace ($\dim = 3 - 1 = 2$); $W' = \\{(x,y,z) : x + y = 1\\}$ is NOT ($0 \notin W'$).

### Trick 2: Dimension of Solution Space of Homogeneous Equations
- **Rule:** If $W \subseteq \mathbb{R}^n$ is defined by $k$ linearly independent homogeneous linear equations, then $\dim(W) = n - k$.
- **Example:** In $\mathbb{R}^4$, the subspace $x + y + z + w = 0$ and $x - y = 0$ has $2$ independent equations, so $\dim(W) = 4 - 2 = 2$.

### Trick 3: Counting Linearly Independent Vectors via Row Echelon Form
- **Rule:** Place the given vectors as **rows** of a matrix and row-reduce. The number of **non-zero rows** equals the dimension of their span (and the max number of LI vectors).
- **Example:** For $(1, 2, 3), (2, 4, 6), (0, 1, 1)$: row 2 is $2 \times \text{row 1}$, so it reduces to $0$. Remaining $2$ rows are non-proportional $\implies$ rank $= 2 \implies$ LD set, span has $\dim = 2$.
