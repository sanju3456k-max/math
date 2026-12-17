# Chapter 18: Vectors — Compact Revision Sheet

> **1-Page Revision:** Scan all three tables below before mocks or on exam morning.

## 1. Core Formulas & Definitions

| Concept | Formula | Key Note |
|---|---|---|
| **Unit Vector & DCs** | $\hat{a}=\frac{\vec{a}}{\|\vec{a}\|}$; $l=\frac{x}{\|\vec{r}\|}, m=\frac{y}{\|\vec{r}\|}, n=\frac{z}{\|\vec{r}\|}$ | $l^2+m^2+n^2=1$ |
| **Section Formula** | Internal: $\frac{m\vec{b}+n\vec{a}}{m+n}$; External: $\frac{m\vec{b}-n\vec{a}}{m-n}$ | Centroid: $\frac{\vec{a}+\vec{b}+\vec{c}}{3}$ |
| **Dot Product & Projection** | $\vec{a}\cdot\vec{b}=\|\vec{a}\|\|\vec{b}\|\cos\theta$; Proj of $\vec{a}$ on $\vec{b}$: $\frac{\vec{a}\cdot\vec{b}}{\|\vec{b}\|}$ | $\vec{a}\perp\vec{b}\iff\vec{a}\cdot\vec{b}=0$ |
| **Cross Product & Areas** | $\vec{a}\times\vec{b}=\|\vec{a}\|\|\vec{b}\|\sin\theta\,\hat{n}$ | $\triangle=\frac{1}{2}\|\vec{a}\times\vec{b}\|$; $\parallel$-gram $=\|\vec{a}\times\vec{b}\|$ |
| **Lagrange's Identity** | $\|\vec{a}\times\vec{b}\|^2 + (\vec{a}\cdot\vec{b})^2 = \|\vec{a}\|^2\|\vec{b}\|^2$ | Links dot & cross magnitudes |
| **Scalar Triple Product** | $[\vec{a}\ \vec{b}\ \vec{c}] = \vec{a}\cdot(\vec{b}\times\vec{c}) = \det[\vec{a},\vec{b},\vec{c}]$ | Parallelepiped vol $=\|[\vec{a}\ \vec{b}\ \vec{c}]\|$; Tetrahedron $=\frac{1}{6}\|[\vec{a}\ \vec{b}\ \vec{c}]\|$ |

---

## 2. See X → Do Y (10-Sec Triggers)

| Question Trigger (If you see...) | Instant Move (Shortcut / Mnemonic) | Tag |
|---|---|---|
| Coplanarity of 3 vectors / 4 points | $[\vec{a}\ \vec{b}\ \vec{c}] = 0$ / $[\overrightarrow{AB}\ \overrightarrow{AC}\ \overrightarrow{AD}] = 0$ | `#10sec` |
| $[\vec{a}+\vec{b}\ \ \vec{b}+\vec{c}\ \ \vec{c}+\vec{a}]$ | Directly $2[\vec{a}\ \vec{b}\ \vec{c}]$ | `#10sec` |
| $[\vec{a}-\vec{b}\ \ \vec{b}-\vec{c}\ \ \vec{c}-\vec{a}]$ | Always **$0$** | `#10sec` |
| $[\vec{a}\times\vec{b}\ \ \vec{b}\times\vec{c}\ \ \vec{c}\times\vec{a}]$ | Directly $[\vec{a}\ \vec{b}\ \vec{c}]^2$ | `#10sec` |
| Unit vectors with $\vec{a}+\vec{b}+\vec{c}=\vec{0}$ | Square both sides $\Rightarrow \sum \vec{a}\cdot\vec{b} = -\frac{3}{2}$ | `#10sec` |

---

## 3. Trap & Edge-Case Checklist

| Common Trap | Correct Rule | Quick Check |
|---|---|---|
| Scalar vs Vector projection of $\vec{a}$ on $\vec{b}$ | Scalar $= \frac{\vec{a}\cdot\vec{b}}{\|\vec{b}\|}$; Vector $= \frac{\vec{a}\cdot\vec{b}}{\|\vec{b}\|^2}\vec{b}$ | Watch denominator: $\|\vec{b}\|$ vs $\|\vec{b}\|^2$ |
| Parallelogram area given **diagonals** $\vec{d}_1,\vec{d}_2$ | Area $= \frac{1}{2}\|\vec{d}_1\times\vec{d}_2\|$ (has $\frac{1}{2}$!) | Adjacent sides: no $\frac{1}{2}$; diagonals: $\frac{1}{2}$ |
| Vector $\perp$ to both $\vec{a}, \vec{b}$ | Don't forget $\pm$ for **unit** $\perp$ vectors: $\pm\frac{\vec{a}\times\vec{b}}{\|\vec{a}\times\vec{b}\|}$ | Two opposite unit normals exist |

---

## Topics in This Chapter
1. [01 — Vectors: Dot Product, Cross Product & Scalar Triple Product](./01-vectors-dot-cross-and-stp.md)
