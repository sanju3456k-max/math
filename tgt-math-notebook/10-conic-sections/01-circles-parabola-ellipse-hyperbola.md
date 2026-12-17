# Conic Sections: Circles, Parabola, Ellipse & Hyperbola

> **Chapter:** 10-conic-sections  
> **Tags:** `#high-yield` `#revise` `#10sec`

---

## Quick-Recall Table (See X → Do Y)

| Question Trigger (If you see...) | Instant Move (10-sec Formula / Trick) | Tag |
|---|---|---|
| Circle $x^2+y^2+2gx+2fy+c=0$ | Centre $(-g, -f)$, Radius $r = \sqrt{g^2+f^2-c}$ | `#10sec` |
| Circle with diameter endpoints $(x_1,y_1), (x_2,y_2)$ | $(x-x_1)(x-x_2)+(y-y_1)(y-y_2)=0$ | `#10sec` |
| Parabola $y^2 = 4ax$ | Focus $(a,0)$, Directrix $x=-a$, Latus Rectum $= 4a$ | `#10sec` |
| Ellipse $\frac{x^2}{a^2}+\frac{y^2}{b^2}=1$ ($a>b$) | $c^2 = a^2-b^2$, $e = \frac{c}{a} < 1$, Foci $(\pm c, 0)$, LR $= \frac{2b^2}{a}$ | `#10sec` |
| Hyperbola $\frac{x^2}{a^2}-\frac{y^2}{b^2}=1$ | $c^2 = a^2+b^2$, $e = \frac{c}{a} > 1$, Foci $(\pm c, 0)$, LR $= \frac{2b^2}{a}$ | `#10sec` |
| Classify $ax^2+2hxy+by^2+2gx+2fy+c=0$ | First check $\Delta \ne 0$; then $h^2 - ab$: $<0$ Ellipse, $=0$ Parabola, $>0$ Hyperbola | `#high-yield` |

---

## 1.1 Sections of a Cone & Degenerate Cases

A **double-napped right circular cone** has semi-vertical angle $\alpha$. When a plane cuts it at an angle $\beta$ with the axis:

### Non-Degenerate Conics (Plane does NOT pass through vertex)
| Condition on $\beta$ | Conic Section | Eccentricity ($e = \frac{PF}{PM}$) |
|---|---|---|
| $\beta = 90^\circ$ | **Circle** | $e = 0$ |
| $\alpha < \beta < 90^\circ$ | **Ellipse** | $0 < e < 1$ |
| $\beta = \alpha$ | **Parabola** | $e = 1$ |
| $0 \le \beta < \alpha$ | **Hyperbola** | $e > 1$ |

### Degenerate Conics (Plane passes through vertex)
| Condition on $\beta$ | Degenerate Figure |
|---|---|
| $\alpha < \beta \le 90^\circ$ | **A single point** (the vertex) |
| $\beta = \alpha$ | **A single straight line** (generator of the cone) |
| $0 \le \beta < \alpha$ | **A pair of intersecting straight lines** |

### Algebraic Classification of $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$
Let $\Delta = abc + 2fgh - af^2 - bg^2 - ch^2 = \begin{vmatrix} a & h & g \\ h & b & f \\ g & f & c \end{vmatrix}$.
- **If $\Delta = 0$ (Degenerate):**
  - $h^2 - ab < 0 \Rightarrow$ Point
  - $h^2 - ab = 0 \Rightarrow$ Pair of parallel/coincident lines
  - $h^2 - ab > 0 \Rightarrow$ Pair of intersecting lines
- **If $\Delta \ne 0$ (Non-degenerate):**
  - $a = b$ and $h = 0 \Rightarrow$ Circle
  - $h^2 - ab < 0 \Rightarrow$ Ellipse
  - $h^2 - ab = 0 \Rightarrow$ Parabola
  - $h^2 - ab > 0 \Rightarrow$ Hyperbola (Rectangular if $a + b = 0$)

![Conic Sections Overview](./assets/01-conic-sections-overview.svg)

---

## 1.2 Circle

- **Standard Form:** $(x - h)^2 + (y - k)^2 = r^2$, Centre $(h, k)$, Radius $r$.
- **General Form:** $x^2 + y^2 + 2gx + 2fy + c = 0$
  - Centre $= (-g, -f)$, Radius $= \sqrt{g^2 + f^2 - c}$.
  - Real circle if $g^2 + f^2 - c > 0$; point circle if $= 0$; imaginary if $< 0$.
- **Diameter Form:** $(x - x_1)(x - x_2) + (y - y_1)(y - y_2) = 0$.
- **Parametric Form:** $x = h + r\cos\theta$, $y = k + r\sin\theta$.

---

## 1.3 Parabola ($e = 1$)

A parabola is the locus of a point equidistant from a fixed point (**focus**) and a fixed line (**directrix**).

| Property | $y^2 = 4ax$ (Right) | $y^2 = -4ax$ (Left) | $x^2 = 4ay$ (Up) | $x^2 = -4ay$ (Down) |
|---|---|---|---|---|
| **Vertex** | $(0,0)$ | $(0,0)$ | $(0,0)$ | $(0,0)$ |
| **Focus** | $(a,0)$ | $(-a,0)$ | $(0,a)$ | $(0,-a)$ |
| **Directrix** | $x = -a$ | $x = a$ | $y = -a$ | $y = a$ |
| **Axis** | $y = 0$ ($x$-axis) | $y = 0$ | $x = 0$ ($y$-axis) | $x = 0$ |
| **Latus Rectum (LR)** | $4a$ | $4a$ | $4a$ | $4a$ |
| **Focal Distance of $(x,y)$** | $x + a$ | $a - x$ | $y + a$ | $a - y$ |

---

## 1.4 Ellipse ($0 < e < 1$)

An ellipse is the locus of a point $P$ such that $PF_1 + PF_2 = 2a$ (constant).

| Property | Horizontal ($\frac{x^2}{a^2}+\frac{y^2}{b^2}=1, a>b$) | Vertical ($\frac{x^2}{b^2}+\frac{y^2}{a^2}=1, a>b$) |
|---|---|---|
| **Centre** | $(0,0)$ | $(0,0)$ |
| **Vertices** | $(\pm a, 0)$ | $(0, \pm a)$ |
| **Major / Minor Axis** | $2a$ (along $x$) / $2b$ (along $y$) | $2a$ (along $y$) / $2b$ (along $x$) |
| **$c$ and Eccentricity $e$** | $c = \sqrt{a^2 - b^2}$, $e = \frac{c}{a} = \sqrt{1 - \frac{b^2}{a^2}}$ | $c = \sqrt{a^2 - b^2}$, $e = \frac{c}{a}$ |
| **Foci** | $(\pm ae, 0) = (\pm c, 0)$ | $(0, \pm ae) = (0, \pm c)$ |
| **Directrices** | $x = \pm \frac{a}{e}$ | $y = \pm \frac{a}{e}$ |
| **Latus Rectum (LR)** | $\frac{2b^2}{a}$ | $\frac{2b^2}{a}$ |

---

## 1.5 Hyperbola ($e > 1$)

A hyperbola is the locus of a point $P$ such that $|PF_1 - PF_2| = 2a$ (constant).

| Property | Horizontal ($\frac{x^2}{a^2}-\frac{y^2}{b^2}=1$) | Conjugate ($\frac{y^2}{a^2}-\frac{x^2}{b^2}=1$) |
|---|---|---|
| **Centre** | $(0,0)$ | $(0,0)$ |
| **Vertices** | $(\pm a, 0)$ | $(0, \pm a)$ |
| **Transverse / Conjugate Axis** | $2a$ (along $x$) / $2b$ (along $y$) | $2a$ (along $y$) / $2b$ (along $x$) |
| **$c$ and Eccentricity $e$** | $c = \sqrt{a^2 + b^2}$, $e = \frac{c}{a} = \sqrt{1 + \frac{b^2}{a^2}}$ | $c = \sqrt{a^2 + b^2}$, $e = \frac{c}{a}$ |
| **Foci** | $(\pm ae, 0) = (\pm c, 0)$ | $(0, \pm ae) = (0, \pm c)$ |
| **Directrices** | $x = \pm \frac{a}{e}$ | $y = \pm \frac{a}{e}$ |
| **Latus Rectum (LR)** | $\frac{2b^2}{a}$ | $\frac{2b^2}{a}$ |
| **Asymptotes** | $y = \pm \frac{b}{a}x$ | $y = \pm \frac{a}{b}x$ |

- **Rectangular (Equilateral) Hyperbola:** $a = b \implies x^2 - y^2 = a^2$ (or $xy = c^2$), eccentricity $e = \sqrt{2}$.

---

## Tricks & Shortcuts

### Trick 1: Eccentricity of Conjugate Hyperbolas `#10sec`
- **Rule:** If $e_1$ and $e_2$ are eccentricities of a hyperbola and its conjugate hyperbola, then:
  $$\frac{1}{e_1^2} + \frac{1}{e_2^2} = 1$$
- **Example:** If $e_1 = 2$, then $\frac{1}{4} + \frac{1}{e_2^2} = 1 \implies e_2 = \frac{2}{\sqrt{3}}$.
- **Watch Out (`#trap`):** This relation is for a hyperbola and its **conjugate**, not for an ellipse and hyperbola.

### Trick 2: Latus Rectum of Shifted Parabola $y = Ax^2 + Bx + C$ `#10sec`
- **Rule:** For $y = Ax^2 + Bx + C$ (or $x = Ay^2 + By + C$), the length of the latus rectum is simply $\frac{1}{|A|}$!
- **Example:** For $y = 3x^2 - 6x + 5$, $\text{LR} = \frac{1}{3}$. For $x = -2y^2 + 4y$, $\text{LR} = \frac{1}{2}$.
- **Watch Out (`#trap`):** Make sure the linear variable ($y$ or $x$) has coefficient $1$ before reading $A$.
