# Vectors: Dot Product, Cross Product & Scalar Triple Product

> **Chapter:** 18-vectors  
> **Tags:** `#high-yield` `#revise` `#10sec`

---

## Quick-Recall Table (See X → Do Y)

| Question Trigger (If you see...) | Instant Move (10-sec Formula / Trick) | Tag |
|---|---|---|
| Unit vector along $\vec{a}$ | $\hat{a} = \frac{\vec{a}}{\|\vec{a}\|}$; vector of magnitude $k$ along $\vec{a}$ is $k\hat{a}$ | `#10sec` |
| Section formula for $\vec{a}, \vec{b}$ in ratio $m:n$ | Internal: $\frac{m\vec{b}+n\vec{a}}{m+n}$; External: $\frac{m\vec{b}-n\vec{a}}{m-n}$ | `#10sec` |
| Angle / Perpendicularity of $\vec{a}, \vec{b}$ | $\cos\theta = \frac{\vec{a}\cdot\vec{b}}{\|\vec{a}\|\|\vec{b}\|}$; $\vec{a} \perp \vec{b} \iff \vec{a}\cdot\vec{b} = 0$ | `#10sec` |
| Projection of $\vec{a}$ on $\vec{b}$ | Scalar: $\frac{\vec{a}\cdot\vec{b}}{\|\vec{b}\|}$; Vector: $\left(\frac{\vec{a}\cdot\vec{b}}{\|\vec{b}\|^2}\right)\vec{b}$ | `#10sec` |
| Area of triangle / parallelogram | $\triangle = \frac{1}{2}\|\vec{a}\times\vec{b}\|$; $\parallel\text{-gram} = \|\vec{a}\times\vec{b}\|$ (diagonals $\vec{d}_1,\vec{d}_2 \Rightarrow \frac{1}{2}\|\vec{d}_1\times\vec{d}_2\|$) | `#10sec` |
| Collinearity of $\vec{a}, \vec{b}$ | $\vec{a}\times\vec{b} = \vec{0}$ (or $\vec{a} = \lambda\vec{b}$) | `#10sec` |
| Coplanarity of 3 vectors $\vec{a}, \vec{b}, \vec{c}$ | $[\vec{a}\ \vec{b}\ \vec{c}] = \vec{a}\cdot(\vec{b}\times\vec{c}) = 0$ | `#high-yield` |

---

## 1.1 Scalars, Vectors, Magnitude, DCs & Types of Vectors

- **Scalar:** Quantity with magnitude only (e.g., mass, speed, work).
- **Vector:** Quantity with both magnitude and direction (e.g., force, velocity, displacement).
- **Magnitude & Direction:** For $\vec{r} = x\hat{i} + y\hat{j} + z\hat{k}$, magnitude $|\vec{r}| = \sqrt{x^2+y^2+z^2}$.
- **Direction Ratios (DRs):** $(x, y, z)$.
- **Direction Cosines (DCs):** $l = \frac{x}{|\vec{r}|}, m = \frac{y}{|\vec{r}|}, n = \frac{z}{|\vec{r}|}$, with $l^2 + m^2 + n^2 = 1$.

### Types of Vectors
| Type | Definition |
|---|---|
| **Zero (Null) Vector ($\vec{0}$)** | Magnitude $0$; arbitrary direction |
| **Unit Vector ($\hat{a}$)** | Magnitude $1$; $\hat{a} = \frac{\vec{a}}{\|\vec{a}\|}$ |
| **Coinitial Vectors** | Two or more vectors having the same initial point |
| **Collinear (Parallel) Vectors** | Parallel to the same line regardless of magnitude or sense ($\vec{a} = \lambda\vec{b}$) |
| **Equal Vectors** | Same magnitude **and** same direction ($\vec{a} = \vec{b}$) |
| **Negative Vector ($-\vec{a}$)** | Same magnitude as $\vec{a}$, opposite direction |

---

## 1.2 Position Vector & Section Formula

- **Position Vector of $P(x, y, z)$:** $\overrightarrow{OP} = x\hat{i} + y\hat{j} + z\hat{k}$.
- **Vector $\overrightarrow{AB}$:** $\overrightarrow{AB} = \overrightarrow{OB} - \overrightarrow{OA} = \text{PV}(B) - \text{PV}(A)$.
- **Section Formula:** If $R$ divides $AB$ in ratio $m:n$ ($\overrightarrow{OA}=\vec{a}, \overrightarrow{OB}=\vec{b}$):
  - **Internal:** $\overrightarrow{OR} = \frac{m\vec{b} + n\vec{a}}{m + n}$
  - **External:** $\overrightarrow{OR} = \frac{m\vec{b} - n\vec{a}}{m - n}$
  - **Midpoint:** $\frac{\vec{a}+\vec{b}}{2}$; **Centroid of $\triangle ABC$:** $\frac{\vec{a}+\vec{b}+\vec{c}}{3}$.

---

## 1.3 Dot (Scalar) Product & Projection

$$\vec{a}\cdot\vec{b} = |\vec{a}||\vec{b}|\cos\theta = a_1 b_1 + a_2 b_2 + a_3 b_3$$

- **Properties:** Commutative ($\vec{a}\cdot\vec{b} = \vec{b}\cdot\vec{a}$); $\vec{a}\cdot\vec{a} = |\vec{a}|^2$; $\hat{i}\cdot\hat{i}=\hat{j}\cdot\hat{j}=\hat{k}\cdot\hat{k}=1$; $\hat{i}\cdot\hat{j}=0$.
- **Perpendicularity:** $\vec{a} \perp \vec{b} \iff \vec{a}\cdot\vec{b} = 0$.
- **Cauchy–Schwarz Inequality:** $|\vec{a}\cdot\vec{b}| \le |\vec{a}||\vec{b}|$.
- **Projection of $\vec{a}$ on a line along $\vec{b}$:**
  - **Scalar Projection:** $\frac{\vec{a}\cdot\vec{b}}{|\vec{b}|} = \vec{a}\cdot\hat{b}$
  - **Vector Projection:** $\left(\frac{\vec{a}\cdot\vec{b}}{|\vec{b}|^2}\right)\vec{b} = (\vec{a}\cdot\hat{b})\hat{b}$

---

## 1.4 Cross (Vector) Product

$$\vec{a}\times\vec{b} = |\vec{a}||\vec{b}|\sin\theta\,\hat{n} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ a_1 & a_2 & a_3 \\ b_1 & b_2 & b_3 \end{vmatrix}$$

- **Properties:** Anti-commutative ($\vec{a}\times\vec{b} = -(\vec{b}\times\vec{a})$); $\vec{a}\times\vec{a} = \vec{0}$.
- **Cyclic Unit Vectors:** $\hat{i}\times\hat{j}=\hat{k}$, $\hat{j}\times\hat{k}=\hat{i}$, $\hat{k}\times\hat{i}=\hat{j}$ (reverse gives minus).
- **Unit vector $\perp$ to both $\vec{a}$ and $\vec{b}$:** $\pm\frac{\vec{a}\times\vec{b}}{|\vec{a}\times\vec{b}|}$.
- **Lagrange's Identity:** $|\vec{a}\times\vec{b}|^2 + (\vec{a}\cdot\vec{b})^2 = |\vec{a}|^2|\vec{b}|^2$.
- **Areas:**
  - Triangle with adjacent sides $\vec{a}, \vec{b}$: $\frac{1}{2}|\vec{a}\times\vec{b}|$.
  - Triangle with vertices $A, B, C$: $\frac{1}{2}|\overrightarrow{AB}\times\overrightarrow{AC}|$.
  - Parallelogram with adjacent sides $\vec{a}, \vec{b}$: $|\vec{a}\times\vec{b}|$.
  - Parallelogram with diagonals $\vec{d}_1, \vec{d}_2$: $\frac{1}{2}|\vec{d}_1\times\vec{d}_2|$.

---

## 1.5 Scalar Triple Product (STP) & Coplanarity

$$[\vec{a}\ \vec{b}\ \vec{c}] = \vec{a}\cdot(\vec{b}\times\vec{c}) = \begin{vmatrix} a_1 & a_2 & a_3 \\ b_1 & b_2 & b_3 \\ c_1 & c_2 & c_3 \end{vmatrix}$$

- **Cyclic Invariance:** $[\vec{a}\ \vec{b}\ \vec{c}] = [\vec{b}\ \vec{c}\ \vec{a}] = [\vec{c}\ \vec{a}\ \vec{b}] = -[\vec{b}\ \vec{a}\ \vec{c}]$.
- **If any two vectors are equal or parallel:** $[\vec{a}\ \vec{b}\ \vec{c}] = 0$.
- **Geometric Meaning:**
  - **Volume of Parallelepiped** with coterminous edges $\vec{a}, \vec{b}, \vec{c}$: $|[\vec{a}\ \vec{b}\ \vec{c}]|$.
  - **Volume of Tetrahedron** with coterminous edges $\vec{a}, \vec{b}, \vec{c}$: $\frac{1}{6}|[\vec{a}\ \vec{b}\ \vec{c}]|$.
- **Coplanarity:**
  - Three vectors $\vec{a}, \vec{b}, \vec{c}$ are coplanar $\iff [\vec{a}\ \vec{b}\ \vec{c}] = 0$.
  - Four points $A, B, C, D$ are coplanar $\iff [\overrightarrow{AB}\ \overrightarrow{AC}\ \overrightarrow{AD}] = 0$.

---

## Tricks & Shortcuts

### Trick 1: Standard STP Identities `[a+b b+c c+a]` & `[a×b b×c c×a]` `#10sec`
- **Rule:**
  1. $[\vec{a}+\vec{b}\ \ \vec{b}+\vec{c}\ \ \vec{c}+\vec{a}] = 2[\vec{a}\ \vec{b}\ \vec{c}]$
  2. $[\vec{a}-\vec{b}\ \ \vec{b}-\vec{c}\ \ \vec{c}-\vec{a}] = 0$ (always!)
  3. $[\vec{a}\times\vec{b}\ \ \vec{b}\times\vec{c}\ \ \vec{c}\times\vec{a}] = [\vec{a}\ \vec{b}\ \vec{c}]^2$
- **Example:** If volume of parallelepiped with edges $\vec{a}, \vec{b}, \vec{c}$ is $5$, then $[\vec{a}+\vec{b}\ \ \vec{b}+\vec{c}\ \ \vec{c}+\vec{a}] = 2(5) = 10$ and $[\vec{a}\times\vec{b}\ \ \vec{b}\times\vec{c}\ \ \vec{c}\times\vec{a}] = 25$.
- **Watch Out (`#trap`):** Notice the minus-sign version $[\vec{a}-\vec{b}\ \ \vec{b}-\vec{c}\ \ \vec{c}-\vec{a}]$ is **always $0$** because the three vectors sum to $\vec{0}$ (linearly dependent / coplanar).

### Trick 2: $|\vec{a}+\vec{b}+\vec{c}|^2$ Expansion for Unit Vectors `#10sec`
- **Rule:** When $|\vec{a}|=|\vec{b}|=|\vec{c}|=1$ and $\vec{a}+\vec{b}+\vec{c}=\vec{0}$, immediately use:
  $$|\vec{a}+\vec{b}+\vec{c}|^2 = |\vec{a}|^2+|\vec{b}|^2+|\vec{c}|^2 + 2(\vec{a}\cdot\vec{b}+\vec{b}\cdot\vec{c}+\vec{c}\cdot\vec{a}) = 0$$
- **Example:** For 3 unit vectors with $\vec{a}+\vec{b}+\vec{c}=\vec{0}$, $\vec{a}\cdot\vec{b}+\vec{b}\cdot\vec{c}+\vec{c}\cdot\vec{a} = -\frac{1+1+1}{2} = -\frac{3}{2}$.
- **Watch Out (`#trap`):** Remember the factor of $2$ in front of the pairwise dot products!
