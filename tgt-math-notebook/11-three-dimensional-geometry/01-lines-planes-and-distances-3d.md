# 3D Geometry: Lines, Planes & Distances

> **Chapter:** 11-three-dimensional-geometry  
> **Tags:** `#high-yield` `#revise` `#10sec`

---

## Quick-Recall Table (See X → Do Y)

| Question Trigger (If you see...) | Instant Move (10-sec Formula / Trick) | Tag |
|---|---|---|
| Direction Cosines (DCs) $l, m, n$ | $l^2 + m^2 + n^2 = 1$; from DRs $(a,b,c)$: $l = \pm\frac{a}{\sqrt{a^2+b^2+c^2}}$ | `#10sec` |
| Line through $(x_1,y_1,z_1)$ with DRs $(a,b,c)$ | $\frac{x-x_1}{a} = \frac{y-y_1}{b} = \frac{z-z_1}{c}$ ($\vec{r} = \vec{a} + \lambda\vec{b}$) | `#10sec` |
| Coplanarity of 2 lines | $[(\vec{a}_2 - \vec{a}_1)\ \vec{b}_1\ \vec{b}_2] = 0$ (determinant $= 0$) | `#10sec` |
| Shortest distance between skew lines | $d = \frac{\|(\vec{a}_2 - \vec{a}_1)\cdot(\vec{b}_1 \times \vec{b}_2)\|}{\|\vec{b}_1 \times \vec{b}_2\|}$ | `#high-yield` |
| Shortest distance between parallel lines | $d = \frac{\|(\vec{a}_2 - \vec{a}_1) \times \vec{b}\|}{\|\vec{b}\|}$ | `#10sec` |
| Angle $\theta$ between line ($\vec{b}$) & plane ($\vec{n}$) | $\sin\theta = \frac{\|\vec{b}\cdot\vec{n}\|}{\|\vec{b}\|\|\vec{n}\|}$ (**$\sin\theta$**, NOT $\cos\theta$!) | `#10sec` |
| Distance of $(x_1,y_1,z_1)$ from $Ax+By+Cz+D=0$ | $d = \frac{\|Ax_1+By_1+Cz_1+D\|}{\sqrt{A^2+B^2+C^2}}$ | `#10sec` |

---

## 1.1 3D Coordinate Axes, Planes, Distance & Section Formula

Three mutually perpendicular axes ($X, Y, Z$) divide space into **8 octants**.
- **Coordinate Planes:**
  - $XY$-plane: $z = 0$
  - $YZ$-plane: $x = 0$
  - $ZX$-plane: $y = 0$
- **Distance of $P(x, y, z)$ from:**
  - Origin: $\sqrt{x^2 + y^2 + z^2}$
  - $x$-axis: $\sqrt{y^2 + z^2}$ (and similarly $\sqrt{x^2+z^2}$ from $y$-axis, $\sqrt{x^2+y^2}$ from $z$-axis)
  - $XY$-plane: $|z|$ (and $|x|$ from $YZ$-plane, $|y|$ from $ZX$-plane)
- **Distance Formula:** $PQ = \sqrt{(x_2-x_1)^2 + (y_2-y_1)^2 + (z_2-z_1)^2}$.
- **Section Formula:** Point dividing $P(x_1,y_1,z_1)$ and $Q(x_2,y_2,z_2)$ in ratio $m:n$:
  - **Internal:** $\left(\frac{mx_2+nx_1}{m+n}, \frac{my_2+ny_1}{m+n}, \frac{mz_2+nz_1}{m+n}\right)$
  - **External:** $\left(\frac{mx_2-nx_1}{m-n}, \frac{my_2-ny_1}{m-n}, \frac{mz_2-nz_1}{m-n}\right)$

---

## 1.2 Direction Cosines (DCs) & Direction Ratios (DRs)

- **Direction Cosines $(l, m, n)$:** If a directed line makes angles $\alpha, \beta, \gamma$ with $+X, +Y, +Z$ axes:
  $$l = \cos\alpha, \quad m = \cos\beta, \quad n = \cos\gamma \implies l^2 + m^2 + n^2 = 1$$
  Also $\sin^2\alpha + \sin^2\beta + \sin^2\gamma = 2$.
- **Direction Ratios $(a, b, c)$:** Any three numbers proportional to $(l, m, n)$:
  $$l = \pm\frac{a}{\sqrt{a^2+b^2+c^2}}, \quad m = \pm\frac{b}{\sqrt{a^2+b^2+c^2}}, \quad n = \pm\frac{c}{\sqrt{a^2+b^2+c^2}}$$
- **DRs of line joining $P(x_1,y_1,z_1)$ and $Q(x_2,y_2,z_2)$:** $(x_2-x_1,\ y_2-y_1,\ z_2-z_1)$.

---

## 1.3 Equations of a Line in Space

| Form | Vector Equation | Cartesian Equation |
|---|---|---|
| **Point $\vec{a}(x_1,y_1,z_1)$ & Direction $\vec{b}(a,b,c)$** | $\vec{r} = \vec{a} + \lambda\vec{b}$ | $\frac{x-x_1}{a} = \frac{y-y_1}{b} = \frac{z-z_1}{c}$ |
| **Two Points $\vec{a}(x_1,y_1,z_1)$ & $\vec{b}(x_2,y_2,z_2)$** | $\vec{r} = \vec{a} + \lambda(\vec{b}-\vec{a})$ | $\frac{x-x_1}{x_2-x_1} = \frac{y-y_1}{y_2-y_1} = \frac{z-z_1}{z_2-z_1}$ |

- **Any general point on a line** $\frac{x-x_1}{a} = \frac{y-y_1}{b} = \frac{z-z_1}{c} = \lambda$ is $(x_1 + a\lambda,\ y_1 + b\lambda,\ z_1 + c\lambda)$.

---

## 1.4 Coplanar & Skew Lines, Shortest Distance

![Skew Lines and Point-to-Plane Distance](./assets/01-3d-skew-lines-plane.svg)

Given two lines $L_1: \vec{r} = \vec{a}_1 + \lambda\vec{b}_1$ and $L_2: \vec{r} = \vec{a}_2 + \mu\vec{b}_2$:
- **Skew Lines:** Neither parallel ($\vec{b}_1 \times \vec{b}_2 \ne \vec{0}$) nor intersecting (non-coplanar).
- **Shortest Distance ($d$):**
  - **Skew lines:**
    $$d = \frac{|(\vec{a}_2 - \vec{a}_1) \cdot (\vec{b}_1 \times \vec{b}_2)|}{|\vec{b}_1 \times \vec{b}_2|}$$
    In Cartesian form, numerator is $\left|\begin{vmatrix} x_2-x_1 & y_2-y_1 & z_2-z_1 \\ a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \end{vmatrix}\right|$.
  - **Coplanarity Condition:** Lines intersect / are coplanar $\iff d = 0 \iff \begin{vmatrix} x_2-x_1 & y_2-y_1 & z_2-z_1 \\ a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \end{vmatrix} = 0$.
  - **Parallel lines ($\vec{b}_1 = \vec{b}_2 = \vec{b}$):** $d = \frac{|(\vec{a}_2 - \vec{a}_1) \times \vec{b}|}{|\vec{b}|}$.

---

## 1.5 Equations of a Plane

| Form | Vector Equation | Cartesian Equation |
|---|---|---|
| **Normal Form** (unit normal $\hat{n}$, dist $d>0$ from origin) | $\vec{r}\cdot\hat{n} = d$ | $lx + my + nz = d$ |
| **One-Point & Normal $\vec{n}(A,B,C)$** | $(\vec{r} - \vec{a})\cdot\vec{n} = 0$ | $A(x-x_1) + B(y-y_1) + C(z-z_1) = 0$ |
| **General Form** | $\vec{r}\cdot\vec{n} = q$ | $Ax + By + Cz + D = 0$ |
| **Intercept Form** ($x, y, z$ intercepts $a, b, c$) | — | $\frac{x}{a} + \frac{y}{b} + \frac{z}{c} = 1$ |
| **Three Non-Collinear Points** | $(\vec{r}-\vec{a})\cdot[(\vec{b}-\vec{a})\times(\vec{c}-\vec{a})]=0$ | $\begin{vmatrix} x-x_1 & y-y_1 & z-z_1 \\ x_2-x_1 & y_2-y_1 & z_2-z_1 \\ x_3-x_1 & y_3-y_1 & z_3-z_1 \end{vmatrix} = 0$ |
| **Family of Planes** (through $P_1 \cap P_2$) | $\vec{r}\cdot(\vec{n}_1+\lambda\vec{n}_2) = d_1+\lambda d_2$ | $P_1 + \lambda P_2 = 0$ |

---

## 1.6 Angles & Distances in 3D

### Angles
| Pair | Formula | Parallel Condition | Perpendicular Condition |
|---|---|---|---|
| **Two Lines** ($\vec{b}_1, \vec{b}_2$) | $\cos\theta = \frac{\|\vec{b}_1\cdot\vec{b}_2\|}{\|\vec{b}_1\|\|\vec{b}_2\|}$ | $\frac{a_1}{a_2}=\frac{b_1}{b_2}=\frac{c_1}{c_2}$ | $a_1a_2+b_1b_2+c_1c_2=0$ |
| **Two Planes** ($\vec{n}_1, \vec{n}_2$) | $\cos\theta = \frac{\|\vec{n}_1\cdot\vec{n}_2\|}{\|\vec{n}_1\|\|\vec{n}_2\|}$ | $\frac{A_1}{A_2}=\frac{B_1}{B_2}=\frac{C_1}{C_2}$ | $A_1A_2+B_1B_2+C_1C_2=0$ |
| **Line ($\vec{b}$) & Plane ($\vec{n}$)** | **$\sin\theta = \frac{\|\vec{b}\cdot\vec{n}\|}{\|\vec{b}\|\|\vec{n}\|}$** | $Aa+Bb+Cc=0$ | $\frac{a}{A}=\frac{b}{B}=\frac{c}{C}$ |

### Distance of a Point from a Plane & Parallel Planes
- **Point $P(x_1,y_1,z_1)$ to $Ax+By+Cz+D=0$:** $d = \frac{|Ax_1+By_1+Cz_1+D|}{\sqrt{A^2+B^2+C^2}}$ (Vector: $\frac{|\vec{a}\cdot\vec{n}-q|}{|\vec{n}|}$).
- **Parallel Planes $Ax+By+Cz+D_1=0$ & $Ax+By+Cz+D_2=0$:** $d = \frac{|D_1 - D_2|}{\sqrt{A^2+B^2+C^2}}$.

---

## Tricks & Shortcuts

### Trick 1: Ratio in Which Coordinate Planes Divide Segment $AB$ `#10sec`
- **Rule:** Segment joining $A(x_1,y_1,z_1)$ and $B(x_2,y_2,z_2)$ is divided by:
  - $YZ$-plane ($x=0$) in ratio **$-x_1 : x_2$**
  - $ZX$-plane ($y=0$) in ratio **$-y_1 : y_2$**
  - $XY$-plane ($z=0$) in ratio **$-z_1 : z_2$**
  (Positive ratio = internal division; negative = external division.)
- **Example:** $XY$-plane divides $A(2,3,-4)$ and $B(1,-2,8)$ in ratio $-(-4):8 = 4:8 = 1:2$ (internally).
- **Watch Out (`#trap`):** For a general plane $Ax+By+Cz+D=0$, ratio is $-\frac{Ax_1+By_1+Cz_1+D}{Ax_2+By_2+Cz_2+D}$.

### Trick 2: Foot of $\perp$ & Image of a Point in a Plane `#10sec`
- **Rule:** For $P(x_1,y_1,z_1)$ and plane $Ax+By+Cz+D=0$:
  $$\frac{h-x_1}{A} = \frac{k-y_1}{B} = \frac{l-z_1}{C} = -\frac{K(Ax_1+By_1+Cz_1+D)}{A^2+B^2+C^2}$$
  where **$K = 1$** for Foot of Perpendicular and **$K = 2$** for Image!
- **Example:** Foot of $\perp$ from $(1,2,3)$ on $x+y+z-9=0$: $\frac{h-1}{1}=\frac{k-2}{1}=\frac{l-3}{1}=-\frac{1+2+3-9}{3}=1 \implies (2,3,4)$.
- **Watch Out (`#trap`):** Don't forget the minus sign in $-\frac{K(\dots)}{A^2+B^2+C^2}$.
