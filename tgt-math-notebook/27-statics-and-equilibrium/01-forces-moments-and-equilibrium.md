# Forces, Moments, Couples & Equilibrium

## Quick-Recall Table (See X → Do Y)

| If you see (X) | Do this immediately (Y) |
| :--- | :--- |
| Two forces $P, Q$ at angle $\theta$ | Resultant $R = \sqrt{P^2 + Q^2 + 2PQ\cos\theta}$; direction $\tan\phi = \frac{Q\sin\theta}{P + Q\cos\theta}$ |
| Equal forces $P = Q$ at angle $\theta$ | $R = 2P\cos\left(\frac{\theta}{2}\right)$ (bisects the angle!) |
| Several coplanar concurrent forces | Resolve along $x, y$: $X = \sum F_i\cos\theta_i$, $Y = \sum F_i\sin\theta_i \implies R = \sqrt{X^2 + Y^2}$ |
| Couple of two forces $F$ at distance $p$ | Moment $M = F \cdot p$ is **independent of reference point**; only another couple can balance it |
| 2 concurrent forces in equilibrium | Must be **equal in magnitude, opposite in direction, collinear** |
| 3 concurrent forces $P, Q, R$ in equilibrium | Use **Lami's Theorem**: $\frac{P}{\sin\alpha} = \frac{Q}{\sin\beta} = \frac{R}{\sin\gamma}$ |
| Forces $\lambda\vec{OA}$ and $\mu\vec{OB}$ at $O$ | **$\lambda$-$\mu$ Theorem**: Resultant $= (\lambda+\mu)\vec{OC}$ where $C$ divides $AB$ in ratio $\mu : \lambda$ |
| Coplanar non-concurrent equilibrium | $\sum X = 0$, $\sum Y = 0$, AND $\sum G = 0$ (sum of moments about any point $= 0$) |

---

## 1.1 Newton's Laws of Motion & Rigid Body

- **Force:** An external agency that changes or tends to change the state of rest or uniform motion of a body. It is a vector quantity (magnitude, direction, point/line of application).
- **Rigid Body:** A body in which the distance between any two particles remains **constant** under the action of external forces (no deformation).
- **Principle of Transmissibility:** A force acting on a rigid body may be applied at any point along its **line of action** without changing its external effect (statical equivalence).

### Newton's Three Laws
1. **First Law (Inertia):** A body remains at rest or in uniform straight-line motion unless acted upon by an unbalanced external force.
2. **Second Law:** Rate of change of momentum is proportional to the applied force: $\vec{F} = m\vec{a}$.
3. **Third Law:** To every action, there is an equal and opposite reaction ($\vec{F}\_{AB} = -\vec{F}\_{BA}$).

---

## 1.2 Parallelogram Law & Collinear Forces

### Parallelogram Law of Forces
If two forces $P$ and $Q$ acting at a point $O$ at an angle $\theta$ are represented in magnitude and direction by two adjacent sides of a parallelogram, their **resultant** $R$ is represented by the diagonal passing through $O$:

$$R = \sqrt{P^2 + Q^2 + 2PQ\cos\theta}, \qquad \tan\phi = \frac{Q\sin\theta}{P + Q\cos\theta}$$
where $\phi$ is the angle $R$ makes with force $P$.

| Special Case | Angle $\theta$ | Resultant $R$ | Direction / Note |
| :--- | :---: | :--- | :--- |
| **Collinear (Like)** | $0^\circ$ | $R_{\max} = P + Q$ | Along common line of action |
| **Collinear (Unlike)** | $180^\circ$ | $R_{\min} = \lvert P - Q \rvert$ | Along the larger force |
| **Perpendicular** | $90^\circ$ | $R = \sqrt{P^2 + Q^2}$ | $\tan\phi = \frac{Q}{P}$ |
| **Equal Forces ($P = Q$)** | $\theta$ | $R = 2P\cos\left(\frac{\theta}{2}\right)$ | $\phi = \frac{\theta}{2}$ (bisects angle) |
| **Equal Forces at $120^\circ$** | $120^\circ$ | $R = P$ | $\phi = 60^\circ$ |

---

## 1.3 Resolution of Forces & Coplanar Concurrent Forces

- **Resolved Parts:** A force $F$ making angle $\theta$ with the $x$-axis has rectangular components:
  $$F_x = F\cos\theta, \qquad F_y = F\sin\theta$$
- **Resultant of Coplanar Concurrent Forces (including 3 forces $P, Q, R$):**
  1. Resolve each force along two perpendicular axes ($x$ and $y$):
     $$X = \sum_{i} F_i\cos\theta_i, \qquad Y = \sum_{i} F_i\sin\theta_i$$
  2. Resultant magnitude and direction:
     $$R = \sqrt{X^2 + Y^2}, \qquad \tan\theta = \frac{Y}{X}$$
- **For 3 Coplanar Concurrent Forces $P, Q, R$:**
  $$R_{\text{res}}^2 = P^2 + Q^2 + R^2 + 2PQ\cos(P,Q) + 2QR\cos(Q,R) + 2RP\cos(R,P)$$

---

## 1.4 Moment of a Force, Varignon's Theorem & Generalized Moments

- **Moment of a Force $F$ about a point $O$:**
  $$M_O = F \cdot d$$
  where $d$ is the **perpendicular distance** from $O$ to the line of action of $F$.
  - **Sign Convention:** Counter-clockwise (CCW) $= +$, Clockwise (CW) $= -$.
  - $M_O = 0$ if $F = 0$ OR the line of action passes through $O$ ($d = 0$).
- **Varignon's Theorem (Principle of Moments):** The algebraic sum of the moments of two (or any system of) coplanar concurrent forces about any point $O$ in their plane equals the **moment of their resultant** about $O$:
  $$M_O(\vec{R}) = M_O(\vec{F}_1) + M_O(\vec{F}_2)$$
- **Generalized Theorem of Moments:** For *any* system of coplanar forces (concurrent or non-concurrent) that reduces to a single resultant $\vec{R}$, the algebraic sum of moments of all forces about any point $O$ equals the moment of $\vec{R}$ about $O$:
  $$\sum M_O(\vec{F}_i) = M_O(\vec{R})$$

---

## 1.5 Couple & Theorem on Moments of a Couple

- **Couple:** Two **equal, parallel, and opposite** (unlike) forces not acting along the same straight line.
  - Resultant force of a couple is **zero** ($\sum \vec{F} = \vec{0}$), so it produces **pure rotation** (no translation).
- **Moment of a Couple:** $M = F \cdot p$, where $p$ is the perpendicular distance (arm) between the two forces.
- **Theorem on Moments of a Couple:** The algebraic sum of the moments of the two forces forming a couple about **any point** in their plane is **constant** and equal to the moment of the couple ($F \cdot p$), independent of the choice of the point!
- **Equivalence & Resultant:**
  - Two couples in the same plane are equivalent iff their moments are equal (same magnitude & sense).
  - Resultant of several coplanar couples is a single couple with moment $M = \sum M_i$.
  - A couple **cannot** be balanced by a single force; it can only be balanced by an equal and opposite couple.

---

## 1.6 Equilibrium of Coplanar Concurrent Forces & Lami's Theorem

- **Equilibrium of 2 Concurrent Forces:** Two forces are in equilibrium iff they are **equal in magnitude, opposite in direction, and collinear**.
- **Equilibrium Conditions for Coplanar Concurrent Forces:**
  1. **Analytical:** $X = \sum F_i\cos\theta_i = 0$ AND $Y = \sum F_i\sin\theta_i = 0$.
  2. **Graphical (Polygon of Forces):** The vector polygon of forces closes.
  3. **For 3 Forces (Triangle of Forces):** Three forces in equilibrium can be represented in magnitude and direction by the sides of a closed triangle taken in order.

### Lami's Theorem
If three coplanar concurrent forces $P, Q, R$ acting at a point $O$ are in equilibrium, then each force is proportional to the sine of the angle between the other two forces:
$$\frac{P}{\sin\alpha} = \frac{Q}{\sin\beta} = \frac{R}{\sin\gamma}$$
where $\alpha = \angle(Q, R)$, $\beta = \angle(R, P)$, $\gamma = \angle(P, Q)$, and $\alpha + \beta + \gamma = 360^\circ$.

![Lami's Theorem Diagram](./assets/01-lamis-theorem.svg)

---

## 1.7 $\lambda$-$\mu$ Theorem

**Statement:** If two forces acting at a point $O$ are represented in magnitude and direction by $\lambda\vec{OA}$ and $\mu\vec{OB}$, then their resultant is represented by $(\lambda + \mu)\vec{OC}$, where $C$ is a point on $AB$ dividing it internally in the ratio $\mu : \lambda$ (i.e., $\lambda \cdot AC = \mu \cdot CB$):
$$\lambda\vec{OA} + \mu\vec{OB} = (\lambda + \mu)\vec{OC}$$

- **Special Case ($\lambda = \mu = 1$):** $\vec{OA} + \vec{OB} = 2\vec{OC}$, where $C$ is the **midpoint** of $AB$.

---

## 1.8 Equilibrium Conditions for Coplanar Non-Concurrent Forces

A system of coplanar non-concurrent forces is in **complete equilibrium** (neither translates nor rotates) iff any one of the following equivalent sets of 3 independent conditions holds:

| Form | Conditions | When to Use |
| :--- | :--- | :--- |
| **Standard Form** | $\sum X = 0$, $\sum Y = 0$, $\sum G = 0$ | Most common: zero net horizontal force, vertical force, and moment about any point |
| **Two-Moment Form** | $\sum X = 0$, $\sum G_A = 0$, $\sum G_B = 0$ | Line $AB$ must NOT be perpendicular to the $x$-axis |
| **Three-Moment Form** | $\sum G_A = 0$, $\sum G_B = 0$, $\sum G_C = 0$ | Points $A, B, C$ must be **non-collinear** |

---

## Tricks & Shortcuts

### Trick 1: Finding the Angle Between Two Forces Given $R$
- **Rule:** Use $\cos\theta = \frac{R^2 - P^2 - Q^2}{2PQ}$. Memorize standard values:
  - $R = P+Q \implies \theta = 0^\circ$; $R = |P-Q| \implies \theta = 180^\circ$.
  - $R^2 = P^2 + Q^2 \implies \theta = 90^\circ$.
  - $P = Q = R \implies \theta = 120^\circ$.
- **Example:** Forces $3\text{ N}$ and $5\text{ N}$ give a resultant of $7\text{ N}$. $\cos\theta = \frac{49 - 9 - 25}{2(3)(5)} = \frac{15}{30} = \frac{1}{2} \implies \theta = 60^\circ$.

### Trick 2: Lami's Theorem with Triangle Sides (Converse)
- **Rule:** If 3 forces in equilibrium are perpendicular to the sides $a, b, c$ of a triangle (or proportional to sides $a, b, c$), then by Triangle of Forces / Lami's Theorem, $\frac{P}{a} = \frac{Q}{b} = \frac{R}{c}$.
- **Example:** Three forces $3, 4, 5$ in equilibrium must form a right-angled triangle, so the angle between the $3$ and $4$ forces (as external angles) is $180^\circ - 90^\circ = 90^\circ$!

### Trick 3: $\lambda$-$\mu$ Theorem for Triangle Centers
- **Rule:** For $\triangle ABC$ and any point $O$, if forces $\vec{OA}, \vec{OB}, \vec{OC}$ act at $O$, their resultant is $3\vec{OG}$ where $G$ is the **centroid** ($\lambda=\mu=\nu=1$). If forces are $a\vec{OA}, b\vec{OB}, c\vec{OC}$, resultant is $(a+b+c)\vec{OI}$ where $I$ is the **incenter**.
- **Example:** If $\vec{OA} + \vec{OB} + \vec{OC} = \vec{0}$, then $G$ must coincide with $O$, meaning $O$ is the **centroid** of $\triangle ABC$.
