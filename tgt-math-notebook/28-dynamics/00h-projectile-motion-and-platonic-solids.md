# FT7 — Projectile Motion & Platonic Solids (Lecture 7)

> **Chapter:** 28-dynamics  
> **Tags:** `#high-yield` `#10sec` `#revise`

---

## Quick-Recall Table (See X → Do Y)

| Question Trigger (If you see...) | Instant Move (10-sec Formula / Trick) | Tag |
|---|---|---|
| Euler's Formula for convex 3D polyhedra | $V - E + F = 2$ (only **5** Platonic solids exist) | `#10sec` |
| Component launch speeds $u_x, u_y$ given | $T = \frac{2u_y}{g}$, $\;H = \frac{u_y^2}{2g}$, $\;R = \frac{2u_x u_y}{g}$, $\;\tan\theta = \frac{u_y}{u_x}$ | `#high-yield` |
| Max horizontal range $R_{\max}$ given ($\theta = 45^\circ$) | $R_{\max} = \frac{u^2}{g}$ and max height $H = \frac{R_{\max}}{4}$ | `#10sec` |
| Relation $R = kH$ given | $\tan\theta = \frac{4}{k}$ (from $R\tan\theta = 4H$) | `#10sec` |
| Complementary angles ($\theta$ & $90^\circ-\theta$) | $R_1/R_2 = 1$, $\;T_1/T_2 = \tan\theta$, $\;H_1/H_2 = \tan^2\theta$ | `#high-yield` |

---

## 0.20 Introductory Geometry: The Five Platonic Solids ($V - E + F = 2$)

| Platonic Solid | Faces ($F$) | Face Shape | Vertices ($V$) | Edges ($E$) | Euler Check ($V - E + F = 2$) |
|---|---|---|---|---|---|
| **Tetrahedron** | $4$ | Equilateral Triangles | $4$ | $6$ | $4 - 6 + 4 = 2$ |
| **Cube (Hexahedron)** | $6$ | Squares | $8$ | $12$ | $8 - 12 + 6 = 2$ |
| **Octahedron** | $8$ | Equilateral Triangles | $6$ | $12$ | $6 - 12 + 8 = 2$ |
| **Dodecahedron** | $12$ | Regular Pentagons | $20$ | $30$ | $20 - 30 + 12 = 2$ |
| **Icosahedron** | $20$ | Equilateral Triangles | $12$ | $30$ | $12 - 30 + 20 = 2$ |

---

## 0.21 Projectile Decomposition, Key Points & Master Equations

| Axis | Acceleration | Velocity | Position |
|---|---|---|---|
| **Horizontal ($x$)** | $a_x = 0$ | $v_x = u_x = u\cos\theta$ (Constant) | $x = (u\cos\theta)t$ |
| **Vertical ($y$)** | $a_y = -g$ | $v_y(t) = u\sin\theta - gt$ | $y = (u\sin\theta)t - \frac{1}{2}gt^2$ |

| Key Point | $v_y$ | $v_x$ | Total Speed ($v$) |
|---|---|---|---|
| **Launch ($O$)** | $u\sin\theta$ | $u\cos\theta$ | $u = \sqrt{u_x^2 + u_y^2}$ |
| **Peak / Apex ($H$)** | $0$ | $u\cos\theta$ | $u\cos\theta$ (non-zero!) |
| **Impact ($R, 0$)** | $-u\sin\theta$ | $u\cos\theta$ | $u$ (equal magnitude) |

| Parameter | Standard Form | Component Form |
|---|---|---|
| **Time of Ascent ($t_{\max}$)** | $\frac{u\sin\theta}{g}$ | $\frac{u_y}{g}$ |
| **Total Time of Flight ($T$)** | $\frac{2u\sin\theta}{g}$ | $\frac{2u_y}{g}$ |
| **Maximum Height ($H$)** | $\frac{u^2\sin^2\theta}{2g}$ | $\frac{u_y^2}{2g}$ |
| **Horizontal Range ($R$)** | $\frac{u^2\sin 2\alpha}{g}$ ($\theta$) | $\frac{2u_x u_y}{g}$ |
| **Trajectory Equation** | $y = x\tan\theta - \frac{gx^2}{2u^2\cos^2\theta}$ | $y = x\tan\theta\left(1 - \frac{x}{R}\right)$ |

- **System Units:** SI: $g = 9.8 \approx 10\text{ m/s}^2$; FPS (feet): $g \approx 32\text{ ft/s}^2$.

---

## 0.22 Complementary Angles ($\theta$ vs. $90^\circ - \theta$)

| Parameter | $\theta_1 = \theta$ | $\theta_2 = 90^\circ - \theta$ | Ratio ($\theta_1 / \theta_2$) | Example ($30^\circ$ vs. $60^\circ$) |
|---|---|---|---|---|
| **Range ($R$)** | $\frac{u^2\sin 2\theta}{g}$ | $\frac{u^2\sin 2\theta}{g}$ | **$1$** | $1$ (Same range!) |
| **Time of Flight ($T$)** | $\frac{2u\sin\theta}{g}$ | $\frac{2u\cos\theta}{g}$ | **$\tan\theta$** | $\frac{1}{\sqrt{3}}$ |
| **Max Height ($H$)** | $\frac{u^2\sin^2\theta}{2g}$ | $\frac{u^2\cos^2\theta}{2g}$ | **$\tan^2\theta$** | $\frac{1}{3}$ |

---

## Tricks & Shortcuts

### Trick 1: Instant Flight Parameters from $(u_x, u_y)$ `#10sec` `#high-yield`
- **Rule:** When $u_x$ and $u_y$ are given directly, never compute $\theta$ first—use $T = \frac{2u_y}{g}$, $H = \frac{u_y^2}{2g}$, and $R = \frac{2u_x u_y}{g}$.
- **Example:** Given $u_x = 6\text{ m/s}, u_y = 8\text{ m/s}$ ($g=10$): $u = \mathbf{10\text{ m/s}}$, $T = \frac{16}{10} = \mathbf{1.6\text{ s}}$, $H = \frac{64}{20} = \mathbf{3.2\text{ m}}$, $R = \frac{96}{10} = \mathbf{9.6\text{ m}}$.

### Trick 2: The $R \tan\theta = 4H$ & $H = R_{\max}/4$ Shortcut `#10sec`
- **Rule:** If $R = kH$, then **$\tan\theta = \frac{4}{k}$**. For max range ($\theta = 45^\circ$), **$H = \frac{R_{\max}}{4}$**.
- **Example:** If a person throws a stone a max distance $R_{\max} = 100\text{ m}$, the max height reached is $\frac{100}{4} = \mathbf{25\text{ m}}$. If $R = \frac{4}{3}H$, then $\tan\theta = 3$.
