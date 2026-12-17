# Straight Lines: Forms, Families & Distances

> **Chapter:** 09-straight-lines  
> **Tags:** `#high-yield` `#revise` `#10sec`

---

## Quick-Recall Table (See X → Do Y)

| Question Trigger (If you see...) | Instant Move (10-sec Formula / Trick) | Tag |
|---|---|---|
| Shift origin to $(h, k)$ | Substitute $x = X + h$, $y = Y + k$ (new coords $X = x-h, Y = y-k$) | `#10sec` |
| Slope from two points $(x_1,y_1), (x_2,y_2)$ | $m = \frac{y_2 - y_1}{x_2 - x_1}$ | `#10sec` |
| Slope from general line $Ax + By + C = 0$ | $m = -\frac{A}{B}$, $x$-intercept $= -\frac{C}{A}$, $y$-intercept $= -\frac{C}{B}$ | `#10sec` |
| Angle $\theta$ between lines with slopes $m_1, m_2$ | $\tan\theta = \left\|\frac{m_1 - m_2}{1 + m_1 m_2}\right\|$ | `#10sec` |
| Parallel / Perpendicular condition | Parallel: $m_1 = m_2$; Perpendicular: $m_1 m_2 = -1$ | `#10sec` |
| Line through intersection of $L_1=0$ & $L_2=0$ | $L_1 + \lambda L_2 = 0$; find $\lambda$ from the extra condition | `#10sec` |
| Distance of $(x_1, y_1)$ from $Ax + By + C = 0$ | $d = \frac{\|Ax_1 + By_1 + C\|}{\sqrt{A^2 + B^2}}$ | `#10sec` |
| Distance between parallel lines $Ax+By+C_1=0$, $Ax+By+C_2=0$ | $d = \frac{\|C_1 - C_2\|}{\sqrt{A^2 + B^2}}$ | `#10sec` |

---

## 1.1 Shifting of Origin (Translation of Axes)

If the origin $(0,0)$ is shifted to a new point $(h, k)$ without changing the direction of the axes:
- **Old coordinates $(x, y)$ in terms of new $(X, Y)$:**
  $$x = X + h, \qquad y = Y + k$$
- **New coordinates $(X, Y)$ in terms of old $(x, y)$:**
  $$X = x - h, \qquad Y = y - k$$
- **Note:** Shifting the origin does **not** change the slope of a line or the distance between two points.

---

## 1.2 Slope & Angle Between Two Lines

- **Slope (Gradient) $m$:** If a line makes angle $\theta$ ($0^\circ \le \theta < 180^\circ$, $\theta \ne 90^\circ$) with the positive $x$-axis, then $m = \tan\theta$.
- **Through two points $(x_1, y_1)$ and $(x_2, y_2)$:** $m = \frac{y_2 - y_1}{x_2 - x_1}$ ($x_1 \ne x_2$).
- **Collinearity of 3 points $A, B, C$:** $\text{Slope}(AB) = \text{Slope}(BC)$.

### Angle Between Two Lines
If two non-vertical lines have slopes $m_1$ and $m_2$, the acute angle $\theta$ between them is:
$$\tan\theta = \left|\frac{m_1 - m_2}{1 + m_1 m_2}\right|$$

| Condition | Slope Criterion | General Form ($A_1 x + B_1 y + C_1 = 0$, $A_2 x + B_2 y + C_2 = 0$) |
|---|---|---|
| **Parallel** | $m_1 = m_2$ | $\frac{A_1}{A_2} = \frac{B_1}{B_2} \ne \frac{C_1}{C_2}$ (coincident if $= \frac{C_1}{C_2}$) |
| **Perpendicular** | $m_1 m_2 = -1$ | $A_1 A_2 + B_1 B_2 = 0$ |
| **Horizontal / Vertical** | $m = 0$ / $m = \text{undefined}$ | $y = k$ / $x = h$ |

---

## 1.3 All Forms of the Equation of a Line

| Form Name | Given Data | Equation |
|---|---|---|
| **Parallel to $x$-axis** | Distance $k$ from $x$-axis | $y = k$ ($y=0$ is $x$-axis) |
| **Parallel to $y$-axis** | Distance $h$ from $y$-axis | $x = h$ ($x=0$ is $y$-axis) |
| **Point-Slope Form** | Point $(x_1, y_1)$, slope $m$ | $y - y_1 = m(x - x_1)$ |
| **Slope-Intercept Form** | Slope $m$, $y$-intercept $c$ | $y = mx + c$ (if $x$-intercept $d$: $y = m(x-d)$) |
| **Two-Point Form** | Points $(x_1, y_1)$ and $(x_2, y_2)$ | $y - y_1 = \frac{y_2 - y_1}{x_2 - x_1}(x - x_1)$ |
| **Intercept Form** | $x$-intercept $a$, $y$-intercept $b$ | $\frac{x}{a} + \frac{y}{b} = 1$ ($a, b \ne 0$) |
| **Normal Form** | Length of $\perp$ from origin $p > 0$, angle $\omega$ of normal with $+x$-axis | $x\cos\omega + y\sin\omega = p$ |
| **General Form** | Constants $A, B, C$ ($A, B$ not both $0$) | $Ax + By + C = 0$ |

### Converting General Form $Ax + By + C = 0$ to Normal Form
Divide by $\pm\sqrt{A^2 + B^2}$ choosing the sign so that the RHS constant $p$ becomes **positive**:
- If $C < 0$: $\frac{A}{\sqrt{A^2+B^2}}x + \frac{B}{\sqrt{A^2+B^2}}y = \frac{-C}{\sqrt{A^2+B^2}}$.
- If $C > 0$: $\frac{-A}{\sqrt{A^2+B^2}}x + \frac{-B}{\sqrt{A^2+B^2}}y = \frac{C}{\sqrt{A^2+B^2}}$.

---

## 1.4 Family of Lines Through Intersection

If $L_1 \equiv A_1 x + B_1 y + C_1 = 0$ and $L_2 \equiv A_2 x + B_2 y + C_2 = 0$ are two intersecting lines, then **any line** passing through their point of intersection has the equation:
$$L_1 + \lambda L_2 = 0 \qquad (\lambda \in \mathbb{R})$$
- **Fixed-Point Trick:** If a line with parameter $k$ can be rewritten as $L_1 + k L_2 = 0$, it **always** passes through the fixed intersection point of $L_1 = 0$ and $L_2 = 0$.

---

## 1.5 Distance of a Point from a Line & Between Parallel Lines

1. **Perpendicular distance of $(x_1, y_1)$ from $Ax + By + C = 0$:**
   $$d = \frac{|Ax_1 + By_1 + C|}{\sqrt{A^2 + B^2}}$$
2. **Distance from origin $(0,0)$:** $d = \frac{|C|}{\sqrt{A^2 + B^2}}$.
3. **Distance between two parallel lines $Ax + By + C_1 = 0$ and $Ax + By + C_2 = 0$:**
   $$d = \frac{|C_1 - C_2|}{\sqrt{A^2 + B^2}}$$

### Pattern 1: Foot of Perpendicular & Image of a Point `#revise`
- **How to spot it:** Question asks for the foot of the perpendicular $M(h,k)$ or reflection/image $Q(h,k)$ of $P(x_1, y_1)$ in the line $Ax + By + C = 0$.
- **Example Question:** Find the image of $(1, 2)$ in the line $x - 3y + 4 = 0$.

<details>
<summary>Show Solution & 10-sec Trick</summary>

1. **Fastest Method (Direct Ratio Formula):**
   - **Foot of $\perp$:** $\frac{h - x_1}{A} = \frac{k - y_1}{B} = -\frac{Ax_1 + By_1 + C}{A^2 + B^2}$
   - **Image ($2\times$ factor):** $\frac{h - x_1}{A} = \frac{k - y_1}{B} = -\frac{2(Ax_1 + By_1 + C)}{A^2 + B^2}$
   Here $\frac{h - 1}{1} = \frac{k - 2}{-3} = -\frac{2(1 - 6 + 4)}{1 + 9} = \frac{2}{10} = \frac{1}{5} \implies h = \frac{6}{5}, k = \frac{7}{5}$.
2. **Trap Alert (`#trap`):** Remember the factor of $2$ is for **Image**, and $1$ is for **Foot of $\perp$**.

</details>

---

## Tricks & Shortcuts

### Trick 1: Instant Parallel & Perpendicular Line `#10sec`
- **Rule:** Given $Ax + By + C = 0$:
  - Any **parallel** line is $Ax + By + k = 0$.
  - Any **perpendicular** line is $Bx - Ay + k = 0$ (swap $A, B$ and flip one sign).
- **Example:** Line $\perp$ to $3x - 4y + 5 = 0$ through $(1, 2)$: write $4x + 3y = 4(1) + 3(2) = 10 \implies 4x + 3y - 10 = 0$.
- **Watch Out (`#trap`):** Don't forget to flip the sign of **only one** of the swapped coefficients.

### Trick 2: Area of Parallelogram / Rhombus Formed by 4 Lines `#10sec`
- **Rule:** If 4 lines are $a_1 x + b_1 y + c_1 = 0$, $a_1 x + b_1 y + d_1 = 0$, $a_2 x + b_2 y + c_2 = 0$, $a_2 x + b_2 y + d_2 = 0$, the area of the parallelogram is:
  $$\text{Area} = \left|\frac{(c_1 - d_1)(c_2 - d_2)}{a_1 b_2 - a_2 b_1}\right|$$
- **Example:** For $x + y = 1, x + y = 3, x - y = 0, x - y = 4$: $\text{Area} = \left|\frac{(1-3)(0-4)}{1(-1) - 1(1)}\right| = \frac{8}{2} = 4$.
- **Watch Out (`#trap`):** Make sure both pairs of parallel lines have identical $(a, b)$ coefficients before taking $c_1 - d_1$.
