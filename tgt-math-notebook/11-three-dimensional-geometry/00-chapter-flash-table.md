# Chapter 11: Three-Dimensional Geometry — Compact Revision Sheet

> **1-Page Revision:** Scan all three tables below before mocks or on exam morning.

## 1. Core Formulas & Definitions

| Concept | Vector / Cartesian Formula | Key Note |
|---|---|---|
| **DCs & DRs** | $l^2+m^2+n^2=1$; $\sin^2\alpha+\sin^2\beta+\sin^2\gamma=2$ | $l = \pm\frac{a}{\sqrt{a^2+b^2+c^2}}$ |
| **Line Equation** | $\vec{r}=\vec{a}+\lambda\vec{b}$ $\leftrightarrow$ $\frac{x-x_1}{a}=\frac{y-y_1}{b}=\frac{z-z_1}{c}$ | General point: $(x_1+a\lambda, y_1+b\lambda, z_1+c\lambda)$ |
| **Shortest Distance** | Skew: $\frac{\|(\vec{a}_2-\vec{a}_1)\cdot(\vec{b}_1\times\vec{b}_2)\|}{\|\vec{b}_1\times\vec{b}_2\|}$; Parallel: $\frac{\|(\vec{a}_2-\vec{a}_1)\times\vec{b}\|}{\|\vec{b}\|}$ | Coplanar $\iff$ numerator $= 0$ |
| **Plane Equation** | $Ax+By+Cz+D=0$; Intercept: $\frac{x}{a}+\frac{y}{b}+\frac{z}{c}=1$ | Normal form: $lx+my+nz=d$ ($d>0$) |
| **Angles** | 2 Lines / 2 Planes: $\cos\theta$; Line & Plane: $\sin\theta = \frac{\|\vec{b}\cdot\vec{n}\|}{\|\vec{b}\|\|\vec{n}\|}$ | Line $\parallel$ Plane $\iff \vec{b}\cdot\vec{n}=0$ |
| **Point-Plane Distance** | $d = \frac{\|Ax_1+By_1+Cz_1+D\|}{\sqrt{A^2+B^2+C^2}}$ | Parallel planes: $\frac{\|D_1-D_2\|}{\sqrt{A^2+B^2+C^2}}$ |

---

## 2. See X → Do Y (10-Sec Triggers)

| Question Trigger (If you see...) | Instant Move (Shortcut / Mnemonic) | Tag |
|---|---|---|
| Ratio in which $XY$-plane divides $AB$ | Directly $-z_1 : z_2$ (similarly $-x_1:x_2$ for $YZ$, $-y_1:y_2$ for $ZX$) | `#10sec` |
| Foot of $\perp$ / Image of point in plane | $\frac{h-x_1}{A}=\frac{k-y_1}{B}=\frac{l-z_1}{C}=-\frac{K(Ax_1+By_1+Cz_1+D)}{A^2+B^2+C^2}$ ($K=1$ foot, $K=2$ image) | `#10sec` |
| Plane through intersection of $P_1=0, P_2=0$ | $P_1 + \lambda P_2 = 0$ | `#10sec` |
| Distance of $(x,y,z)$ from $x$-axis | $\sqrt{y^2 + z^2}$ (drop the $x$!) | `#10sec` |

---

## 3. Trap & Edge-Case Checklist

| Common Trap | Correct Rule | Quick Check |
|---|---|---|
| Using $\cos\theta$ for angle between **line and plane** | It is **$\sin\theta$** $= \frac{\|\vec{b}\cdot\vec{n}\|}{\|\vec{b}\|\|\vec{n}\|}$ | Because $\vec{n}$ is $\perp$ to plane, $\theta_{\text{line-plane}} = 90^\circ - \theta_{\vec{b},\vec{n}}$ |
| Skew vs Parallel lines SD formula | Check if $\vec{b}_1 \parallel \vec{b}_2$ first! | If $\vec{b}_1 \parallel \vec{b}_2$, $\vec{b}_1\times\vec{b}_2 = \vec{0}$ (0/0 error) |
| Line equation not in standard form | Rewrite $2x-4 = 3y+6$ as $\frac{x-2}{1/2} = \frac{y+2}{1/3}$ | Coefficients of $x, y, z$ must be $+1$ |

---

## Topics in This Chapter
1. [01 — 3D Geometry: Lines, Planes & Distances](./01-lines-planes-and-distances-3d.md)
- Diagrams stored in [`./assets/`](./assets/)
