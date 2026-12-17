# 01 — Matrices, Determinants & Eigenvalues

> **Chapter:** 02-matrices-and-determinants  
> **Tags:** `#high-yield` `#revise`

---

## Quick-Recall Table (See X → Do Y)

| Question Trigger (If you see...) | Instant Move (10-sec Formula / Trick) | Tag |
|---|---|---|
| Express $A$ as symmetric + skew-symmetric | $A = \frac{1}{2}(A + A^T) + \frac{1}{2}(A - A^T)$ | `#10sec` |
| Odd-order skew-symmetric determinant | $\det(A) = 0$ immediately (for $n = 1, 3, 5, \dots$) | `#10sec` |
| $\det(kA)$ for $n \times n$ matrix $A$ | $\det(kA) = k^n \det(A)$ | `#10sec` |
| $\det(\text{adj } A)$ or $\text{adj}(\text{adj } A)$ | $|\text{adj } A| = |A|^{n-1}$; $\text{adj}(\text{adj } A) = |A|^{n-2} A$ | `#high-yield` |
| Inverse of $2 \times 2$ matrix $\begin{pmatrix} a & b \\ c & d \end{pmatrix}$ | $\frac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$ (swap diag, negate off-diag) | `#10sec` |
| Consistency of $AX = B$ | Consistent $\iff \text{rank}(A) = \text{rank}([A \mid B])$ | `#high-yield` |
| Sum & product of eigenvalues | $\sum \lambda_i = \text{tr}(A)$ (diagonal sum), $\prod \lambda_i = \det(A)$ | `#10sec` |
| Cayley-Hamilton for $2 \times 2$ matrix | $A^2 - (\text{tr } A)A + (\det A)I = O$ | `#high-yield` |

---

## 1.1 Types of Matrices & Basic Operations

A matrix of order $m \times n$ has $m$ rows and $n$ columns: $A = [a_{ij}]_{m \times n}$.

| Matrix Type | Definition / Condition | Key Property / Example |
|---|---|---|
| **Row / Column Matrix** | $1 \times n$ (1 row) / $m \times 1$ (1 column) | Order $1 \times 3$ or $3 \times 1$ |
| **Zero (Null) Matrix ($O$)** | $a_{ij} = 0$ for all $i, j$ | Additive identity: $A + O = A$ |
| **Square Matrix** | $m = n$ (order $n$) | Principal diagonal: $a_{11}, a_{22}, \dots, a_{nn}$ |
| **Diagonal Matrix** | Square matrix with $a_{ij} = 0$ for $i \ne j$ | Denoted $\text{diag}(d_1, d_2, \dots, d_n)$ |
| **Scalar Matrix** | Diagonal matrix with $a_{ii} = k$ (constant) | $kI_n$ |
| **Identity Matrix ($I_n$)** | Diagonal matrix with $a_{ii} = 1$ | Multiplicative identity: $AI = IA = A$ |
| **Upper / Lower Triangular** | Upper: $a_{ij} = 0$ ($i > j$); Lower: $a_{ij} = 0$ ($i < j$) | Determinant = product of diagonal entries |

---

## 1.2 Transpose, Symmetric & Skew-Symmetric Matrices

The **transpose** $A^T$ (or $A'$) is obtained by interchanging rows and columns: $(A^T)_{ij} = a_{ji}$.

- **Transpose Properties:** $(A^T)^T = A$, $(A \pm B)^T = A^T \pm B^T$, $(kA)^T = kA^T$, **$(AB)^T = B^T A^T$** (reversal law).

| Property | Symmetric Matrix | Skew-Symmetric Matrix |
|---|---|---|
| **Condition** | $A^T = A$ ($a_{ij} = a_{ji}$) | $A^T = -A$ ($a_{ij} = -a_{ji}$) |
| **Diagonal Entries** | Any real/complex numbers | **Must all be $0$** ($a_{ii} = -a_{ii} \Rightarrow a_{ii} = 0$) |
| **Determinant** | Any value | **Always $0$ if order $n$ is odd**; perfect square if $n$ is even |
| **Building Blocks** | $A + A^T$, $AA^T$, $A^T A$ are symmetric | $A - A^T$ is skew-symmetric |
| **Powers ($k \in \mathbb{N}$)** | $A^k$ is symmetric for all $k$ | $A^{2k}$ is symmetric; $A^{2k+1}$ is skew-symmetric |

> **Unique Decomposition Theorem:** Every square matrix $A$ can be uniquely expressed as the sum of a symmetric and a skew-symmetric matrix:
> $$A = \underbrace{\frac{1}{2}(A + A^T)}_{\text{Symmetric}} + \underbrace{\frac{1}{2}(A - A^T)}_{\text{Skew-Symmetric}}$$

---

## 1.3 Matrix Multiplication, Non-Commutativity & Zero Divisors

For $A_{m \times n}$ and $B_{p \times q}$, the product $AB$ exists **iff $n = p$**, and the resulting order is $m \times q$.

- **Associative & Distributive:** $(AB)C = A(BC)$ and $A(B+C) = AB + AC$.
- **Non-Commutativity:** In general, **$AB \ne BA$**. Even if both $AB$ and $BA$ exist, they may have different orders or different entries.
- **Zero Divisors ($AB = O$ with $A \ne O, B \ne O$):** Unlike real numbers, the product of two non-zero matrices can be the zero matrix!
  - *Classic $2 \times 2$ Example:*
    $$A = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix} \ne O, \quad B = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix} \ne O \implies AB = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix} = O$$
  - *Note:* If $AB = O$ and $A$ is invertible, then $B$ must be $O$ (multiply by $A^{-1}$).

---

## 1.4 Elementary Operations & Invertible Matrices

**Three Elementary Row (or Column) Operations:**
1. Interchange two rows: $R_i \leftrightarrow R_j$.
2. Multiply a row by a non-zero scalar: $R_i \to k R_i$ ($k \ne 0$).
3. Add a scalar multiple of one row to another: $R_i \to R_i + k R_j$.

- **Invertible Matrix:** A square matrix $A$ of order $n$ is invertible (non-singular) iff $|A| \ne 0$, i.e., there exists $B$ such that $AB = BA = I_n$.
- **Uniqueness of Inverse:** If $B$ and $C$ are both inverses of $A$, then $B = BI = B(AC) = (BA)C = IC = C$. Hence **the inverse of a square matrix, if it exists, is unique**.
- **Properties of Inverse:** $(A^{-1})^{-1} = A$, **$(AB)^{-1} = B^{-1}A^{-1}$**, $(A^T)^{-1} = (A^{-1})^T$, $|A^{-1}| = \frac{1}{|A|}$.
- **Finding $A^{-1}$ via Row Operations:** Write $[A \mid I_n]$ and apply row operations until $A$ becomes $I_n$; the right side transforms into $A^{-1}$: $[I_n \mid A^{-1}]$.

---

## 1.5 Determinants (up to $3 \times 3$), Minors, Cofactors & Area of Triangle

- **$2 \times 2$ Determinant:** $\begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc$.
- **$3 \times 3$ Determinant:** Expand along Row 1:
  $$\begin{vmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix} = a_1(b_2c_3 - b_3c_2) - b_1(a_2c_3 - a_3c_2) + c_1(a_2b_3 - a_3b_2)$$

| Property of Determinants | Effect on $\det(A)$ |
|---|---|
| Transpose: $\det(A^T)$ | **Unchanged**: $\det(A^T) = \det(A)$ |
| Swap two rows/columns ($R_i \leftrightarrow R_j$) | **Sign flips**: $\det \to -\det$ |
| Two rows/columns identical or proportional | **$\det = 0$** |
| Multiply 1 row/column by $k$ | **$\det \to k\det$** |
| Multiply entire $n \times n$ matrix by $k$: $\det(kA)$ | **$k^n \det(A)$** |
| Row operation $R_i \to R_i + k R_j$ | **Unchanged** |
| Product rule: $\det(AB)$ | $\det(A)\det(B)$ |

**Minors & Cofactors:**
- **Minor $M_{ij}$:** Determinant of the submatrix obtained by deleting row $i$ and column $j$.
- **Cofactor $C_{ij}$:** $C_{ij} = (-1)^{i+j} M_{ij}$.
- **Key Identities:**
  - $\sum_{j=1}^n a_{ij} C_{ij} = \det(A)$ (sum of products with **own** row cofactors = $\det(A)$).
  - $\sum_{j=1}^n a_{ij} C_{kj} = 0$ for $i \ne k$ (sum of products with **another** row's cofactors = $0$).

**Area of Triangle with vertices $(x_1, y_1), (x_2, y_2), (x_3, y_3)$:**
$$\Delta = \frac{1}{2} \left| \begin{vmatrix} x_1 & y_1 & 1 \\ x_2 & y_2 & 1 \\ x_3 & y_3 & 1 \end{vmatrix} \right|$$
- **Collinearity Condition:** Three points are collinear iff $\Delta = 0$.

---

## 1.6 Adjoint, Inverse & Systems of Linear Equations

- **Adjoint:** $\text{adj}(A) = [C_{ij}]^T$ (transpose of the cofactor matrix).
- **Fundamental Adjoint Identity:** $A(\text{adj } A) = (\text{adj } A)A = |A| I_n$.
- **Inverse Formula:** $A^{-1} = \frac{1}{|A|} \text{adj}(A)$ (exists iff $|A| \ne 0$).
- **Key Determinant & Adjoint Formulas ($n \times n$ matrix):**
  - $|\text{adj } A| = |A|^{n-1}$
  - $\text{adj}(\text{adj } A) = |A|^{n-2} A$
  - $|\text{adj}(\text{adj } A)| = |A|^{(n-1)^2}$
  - $\text{adj}(AB) = (\text{adj } B)(\text{adj } A)$

**Rank & Consistency of $AX = B$ (Rouché–Capelli Theorem):**
Let $A$ be $m \times n$ and $[A \mid B]$ be the augmented matrix.

| Condition on Ranks | System Type | Number of Solutions |
|---|---|---|
| $\text{rank}(A) \ne \text{rank}([A \mid B])$ | **Inconsistent** | **No solution** ($0$) |
| $\text{rank}(A) = \text{rank}([A \mid B]) = n$ (no. of variables) | **Consistent** | **Unique solution** ($1$) |
| $\text{rank}(A) = \text{rank}([A \mid B]) < n$ | **Consistent** | **Infinitely many solutions** ($n - r$ free parameters) |

- **Homogeneous System ($AX = O$):** Always consistent ($X = O$ is always a solution).
  - Non-trivial (infinitely many) solutions exist iff $\text{rank}(A) < n$ (for square $A$: iff $|A| = 0$).
- **Cramer's Rule (for $n \times n$ with $\Delta = |A| \ne 0$):** $x_i = \frac{\Delta_i}{\Delta}$, where $\Delta_i$ replaces column $i$ of $A$ with $B$.
  - If $\Delta = 0$ and all $\Delta_i = 0$ → infinitely many (or no) solutions (check rank/planes).
  - If $\Delta = 0$ and at least one $\Delta_i \ne 0$ → **no solution**.

---

## 1.7 Eigenvalues, Eigenvectors & Cayley-Hamilton Theorem

For a square matrix $A$, a scalar $\lambda$ is an **eigenvalue** and a non-zero vector $X$ is an **eigenvector** if:
$$AX = \lambda X \iff (A - \lambda I)X = O$$

- **Characteristic Equation:** $|A - \lambda I| = 0$.
- **Trace & Determinant Rules:**
  - $\sum_{i=1}^n \lambda_i = \text{tr}(A) = a_{11} + a_{22} + \dots + a_{nn}$
  - $\prod_{i=1}^n \lambda_i = \det(A)$
- **Eigenvalue Transformations (if $\lambda$ is an eigenvalue of $A$):**

| Matrix | Eigenvalue |
|---|---|
| $kA$ | $k\lambda$ |
| $A^m$ ($m \in \mathbb{N}$) | $\lambda^m$ |
| $A + kI$ | $\lambda + k$ |
| $A^{-1}$ (if invertible) | $1/\lambda$ |
| $A^T$ | $\lambda$ (same eigenvalues) |
| $\text{adj}(A)$ (if invertible) | $|A|/\lambda$ |

- **Special Matrices:**
  - Triangular / Diagonal matrix → eigenvalues are its **diagonal entries**.
  - Orthogonal matrix ($A^T A = I$) → $|\lambda| = 1$.
  - Real symmetric matrix → all eigenvalues are **real**; eigenvectors of distinct eigenvalues are orthogonal.
  - Idempotent ($A^2 = A$) → $\lambda \in \\{0, 1\\}$.
  - Involutory ($A^2 = I$) → $\lambda \in \\{1, -1\\}$.
  - Nilpotent ($A^k = O$) → all $\lambda = 0$.

**Cayley-Hamilton Theorem:**
Every square matrix satisfies its own characteristic equation.
- For $2 \times 2$: $\lambda^2 - (\text{tr } A)\lambda + |A| = 0 \implies A^2 - (\text{tr } A)A + |A|I = O$.
- **Application:** Used to compute $A^{-1}$ and higher powers $A^n$ without direct multiplication.

---

## Tricks & Shortcuts

### Trick 1: 5-Second $3 \times 3$ Adjoint & Inverse Check
- **Rule:** For any $3 \times 3$ matrix $A$, write the determinant $|A|$ first. If $|A| = 0$, $A^{-1}$ does not exist. For $A^{-1}$ MCQs, multiply just **Row 1 of $A$** with **Column 1 of the option** (must give $1$) and **Column 2 of the option** (must give $0$).
- **Example:** If $A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$, $|A| = 4 - 6 = -2$, so $A^{-1} = -\frac{1}{2}\begin{pmatrix} 4 & -2 \\ -3 & 1 \end{pmatrix} = \begin{pmatrix} -2 & 1 \\ 3/2 & -1/2 \end{pmatrix}$.

### Trick 2: Finding Eigenvalues of $2 \times 2$ Matrix Mentally
- **Rule:** Use $\lambda_1 + \lambda_2 = \text{tr}(A)$ and $\lambda_1 \lambda_2 = \det(A)$. Look for two numbers whose sum is the trace and product is the determinant!
- **Example:** For $A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}$, $\text{tr}(A) = 7$ and $\det(A) = 12 - 2 = 10$. Numbers with sum $7$ and product $10$ are **$2$ and $5$** ($\lambda = 2, 5$).

### Trick 3: Cayley-Hamilton to Find $A^{-1}$ Instantly
- **Rule:** If $A^2 - 5A + 6I = O$, multiply by $A^{-1}$ to get $A - 5I + 6A^{-1} = O \implies A^{-1} = \frac{1}{6}(5I - A)$.
- **Example:** For $A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}$, $A^2 - 7A + 10I = O \implies A^{-1} = \frac{1}{10}(7I - A) = \frac{1}{10}\begin{pmatrix} 3 & -1 \\ -2 & 4 \end{pmatrix}$.
