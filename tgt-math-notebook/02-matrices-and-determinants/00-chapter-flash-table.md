# Chapter 02: Matrices & Determinants — Compact Revision Sheet

> **1-Page Revision:** Scan all three tables below before mocks or on exam morning.

## 1. Core Formulas & Definitions

| Concept | Formula / Condition | Key Example / Note |
|---|---|---|
| **Transpose & Symmetry** | $(AB)^T = B^T A^T$; Symm: $A^T = A$; Skew: $A^T = -A$ | $A = \frac{1}{2}(A+A^T) + \frac{1}{2}(A-A^T)$ |
| **Determinant Scaling** | $\det(kA) = k^n \det(A)$; $\det(AB) = \det(A)\det(B)$ | $\det(A^T) = \det(A)$; $\det(A^{-1}) = 1/\det(A)$ |
| **Adjoint & Inverse** | $A(\text{adj } A) = |A|I_n$; $A^{-1} = \frac{1}{|A|}\text{adj } A$ | $|\text{adj } A| = |A|^{n-1}$; $\text{adj}(\text{adj } A) = |A|^{n-2}A$ |
| **Area of Triangle** | $\Delta = \frac{1}{2}\left\|\det\begin{pmatrix}x_1 & y_1 & 1\\x_2 & y_2 & 1\\x_3 & y_3 & 1\end{pmatrix}\right\|$ | Collinear $\iff \Delta = 0$ |
| **Rank & Consistency** | Consistent $\iff \text{rank}(A) = \text{rank}([A \mid B]) = r$ | Unique if $r = n$; $\infty$ solns if $r < n$ |
| **Eigenvalues ($\lambda$)** | $|A - \lambda I| = 0$; $\sum \lambda_i = \text{tr}(A)$; $\prod \lambda_i = |A|$ | $A^k \to \lambda^k$; $A^{-1} \to 1/\lambda$; $\text{adj } A \to |A|/\lambda$ |
| **Cayley-Hamilton ($2\times 2$)** | $A^2 - (\text{tr } A)A + (\det A)I = O$ | $A^{-1} = \frac{1}{\det A}((\text{tr } A)I - A)$ |

---

## 2. See X → Do Y (10-Sec Triggers)

| Question Trigger (If you see...) | Instant Move (Shortcut / Mnemonic) | Tag |
|---|---|---|
| Odd-order skew-symmetric matrix $\det$ | Answer is **$0$** immediately | `#10sec` |
| Sum of $a_{ij} C_{kj}$ ($i \ne k$) | Different row's cofactors $\implies$ **$0$** | `#10sec` |
| $2 \times 2$ inverse | Swap diagonal, negate off-diagonal, divide by $(ad-bc)$ | `#10sec` |
| Eigenvalues of $2 \times 2$ matrix | Find two numbers with sum $= \text{tr}(A)$ and product $= \det(A)$ | `#10sec` |
| Eigenvalues of triangular/diagonal matrix | Read off the **diagonal entries** directly | `#10sec` |
| Homogeneous $AX = O$ non-trivial soln | Set $\det(A) = 0$ | `#high-yield` |

---

## 3. Trap & Edge-Case Checklist

| Common Trap | Correct Rule | Quick Check |
|---|---|---|
| Assuming $AB = O \implies A=O$ or $B=O$ | Non-zero matrices can multiply to $O$ | $\begin{pmatrix}1&0\\0&0\end{pmatrix}\begin{pmatrix}0&0\\0&1\end{pmatrix} = O$ |
| Writing $(AB)^{-1} = A^{-1}B^{-1}$ | Reversal law applies: $(AB)^{-1} = B^{-1}A^{-1}$ | Same for $(AB)^T = B^T A^T$ |
| Writing $\det(kA) = k\det(A)$ | Pull $k$ out from **each** of the $n$ rows: $k^n \det(A)$ | For $3\times 3$, $\det(2A) = 8\det(A)$ |
| Confusing Cramer $\Delta = \Delta_i = 0$ as always $\infty$ solns | Can still be **inconsistent** (parallel planes)! | Always verify with rank of $[A \mid B]$ |

---

## Topics in This Chapter
1. [01 — Matrices, Determinants & Eigenvalues](./01-matrices-determinants-and-eigenvalues.md)
