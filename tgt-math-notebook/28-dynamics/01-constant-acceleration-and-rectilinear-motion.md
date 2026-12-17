# 01 — Constant Acceleration & Rectilinear Motion

> **Chapter:** 28-dynamics  
> **Tags:** `#high-yield` `#revise`

---

## Quick-Recall Table (See X → Do Y)

| Question Trigger (If you see...) | Instant Move (10-sec Formula / Trick) | Tag |
|---|---|---|
| Distance covered in the $n$-th second | $s_n = u + \frac{a}{2}(2n - 1)$ | `#10sec` |
| Body dropped from rest ($u = 0$) | $v = \sqrt{2gh}$, $t = \sqrt{\frac{2h}{g}}$; consecutive second distances $= 1 : 3 : 5 : \dots$ | `#10sec` |
| Projected vertically upward with $u$ | $H_{\max} = \frac{u^2}{2g}$, $t_{\text{up}} = \frac{u}{g}$, Total flight $T = \frac{2u}{g}$ | `#high-yield` |
| Two masses $m_1 > m_2$ over smooth pulley | $a = \frac{m_1 - m_2}{m_1 + m_2}g$, $\;T = \frac{2m_1 m_2}{m_1 + m_2}g$ | `#high-yield` |
| Smooth incline of angle $\alpha$ | $a = g\sin\alpha$ (down), $R = mg\cos\alpha$ | `#10sec` |
| $m_1$ on smooth incline $\alpha$ + $m_2$ hanging | $a = \frac{m_2 - m_1\sin\alpha}{m_1 + m_2}g$, $\;T = \frac{m_1 m_2 (1 + \sin\alpha)}{m_1 + m_2}g$ | `#high-yield` |

---

## 1.1 Motion of a Particle with Constant Acceleration

| Quantity / Relation | Formula | When to Use |
|---|---|---|
| **Velocity–Time** | $v = u + at$ | Missing $s$ |
| **Displacement–Time** | $s = ut + \frac{1}{2}at^2$ | Missing $v$ |
| **Velocity–Displacement** | $v^2 = u^2 + 2as$ | Missing $t$ |
| **Average Velocity** | $s = \left(\frac{u + v}{2}\right)t$ | Missing $a$ |
| **Distance in $n$-th second** | $s_n = u + \frac{a}{2}(2n - 1)$ | Motion during $[n-1, n]$ |

> **Notation:** $u$ = initial velocity, $v$ = final velocity, $a$ = constant acceleration, $t$ = time, $s$ = displacement.

---

## 1.2 Falling Bodies & Motion Under Gravity

| Case ($a = +g$ downward, $u = 0$ if dropped) | Formula | Key Property |
|---|---|---|
| **Velocity after time $t$ / height $h$** | $v = gt = \sqrt{2gh}$ | Independent of mass |
| **Distance fallen in $t$ seconds** | $h = \frac{1}{2}gt^2 \propto t^2$ | Time to fall $h$: $t = \sqrt{\frac{2h}{g}}$ |
| **Distance in $n$-th second ($u=0$)** | $s_n = \frac{g}{2}(2n - 1)$ | Ratio in 1st, 2nd, 3rd sec $= 1 : 3 : 5 : \dots$ (**Galileo's Law of Odd Numbers**) |
| **Thrown downward with $u$** | $v = u + gt$, $\;h = ut + \frac{1}{2}gt^2$ | $v^2 = u^2 + 2gh$ |

---

## 1.3 Body Projected Vertically Upward

| Quantity ($a = -g$) | Formula | Key Symmetry / Note |
|---|---|---|
| **Time to reach max height ($t_{\text{up}}$)** | $t_{\text{up}} = \frac{u}{g}$ | At max height, $v = 0$ (acceleration is still $g$ downward) |
| **Maximum Height ($H_{\max}$)** | $H_{\max} = \frac{u^2}{2g}$ | $H_{\max} \propto u^2$ (doubling $u \Rightarrow 4\times$ height) |
| **Total Time of Flight ($T$)** | $T = \frac{2u}{g}$ | $t_{\text{up}} = t_{\text{down}} = \frac{u}{g}$ |
| **Speed at any height $h$** | $v = \pm\sqrt{u^2 - 2gh}$ | Same speed going up and coming down at same level |
| **Thrown up from tower of height $H$** | $-H = ut - \frac{1}{2}gt^2$ | Hits ground with $v = \sqrt{u^2 + 2gH}$ |

---

## 1.4 Motion of Two Particles Connected by a String

![Atwood Machine](./assets/01-atwood-pulley.svg)

![Smooth Horizontal Table and Hanging Mass](./assets/07-horizontal-table-pulley.svg)

| System Setup (Light, inextensible string; smooth pulley) | Acceleration ($a$) | Tension ($T$) | Pressure on Pulley |
|---|---|---|---|
| **Vertical Atwood ($m_1 > m_2$)** | $a = \frac{m_1 - m_2}{m_1 + m_2}g$ | $T = \frac{2m_1 m_2}{m_1 + m_2}g$ | $2T = \frac{4m_1 m_2}{m_1 + m_2}g$ |
| **$m_1$ on smooth horizontal table, $m_2$ hanging** | $a = \frac{m_2}{m_1 + m_2}g$ | $T = \frac{m_1 m_2}{m_1 + m_2}g$ | $\sqrt{2}\,T$ (at $45^\circ$) |

### Pattern 1: Atwood Machine Quick Check `#high-yield` `#revise`
- **How to spot it:** Two unequal masses hung over a fixed smooth pulley, asking for $a$, $T$, or thrust on the pulley.
- **Example Question:** Masses $6\text{ kg}$ and $4\text{ kg}$ are connected over a smooth pulley. Find $a$ and $T$.

<details>
<summary>Show Solution & 10-sec Trick</summary>

1. **Fastest Method:**
   - $a = \frac{6 - 4}{6 + 4}g = \frac{2}{10}g = \frac{g}{5}$
   - $T = \frac{2(6)(4)}{6 + 4}g = \frac{48}{10}g = 4.8g$
2. **Trap Alert (`#trap`):** Thrust on the pulley is **$2T$** (not $T$), i.e., $9.6g$.

</details>

---

## 1.5 Motion Along a Smooth Inclined Plane

![Smooth Inclined Plane](./assets/02-smooth-inclined-plane.svg)

| Motion Direction (Angle $\alpha$, height $h$, length $l = h/\sin\alpha$) | Acceleration | Final Speed at Bottom / Time | Normal Reaction ($R$) |
|---|---|---|---|
| **Sliding Down (from rest)** | $a = g\sin\alpha$ | $v = \sqrt{2gl\sin\alpha} = \sqrt{2gh}$, $\;t = \sqrt{\frac{2l}{g\sin\alpha}}$ | $R = mg\cos\alpha$ |
| **Projected Up (with $u$)** | $a = -g\sin\alpha$ | Max distance $s = \frac{u^2}{2g\sin\alpha}$, $\;t = \frac{u}{g\sin\alpha}$ | $R = mg\cos\alpha$ |
| **Chord of a Vertical Circle** | $a = g\cos\theta$ | Time along **any** smooth chord from highest point $= \sqrt{\frac{4r}{g}}$ | Independent of chord angle! |

---

## 1.6 Constrained Motion Along a Smooth Inclined Plane

![Constrained Motion on Smooth Incline](./assets/03-constrained-incline-pulley.svg)

![Double Smooth Incline](./assets/08-double-incline-pulley.svg)

| Setup (Pulley at top of smooth incline) | Acceleration ($a$) | Tension ($T$) | Direction Condition |
|---|---|---|---|
| **$m_1$ on incline ($\alpha$), $m_2$ hanging vertically** | $a = \frac{m_2 - m_1\sin\alpha}{m_1 + m_2}g$ | $T = \frac{m_1 m_2(1 + \sin\alpha)}{m_1 + m_2}g$ | $m_2$ moves down if $m_2 > m_1\sin\alpha$ |
| **Double incline: $m_1$ on $\alpha$, $m_2$ on $\beta$** | $a = \frac{m_1\sin\alpha - m_2\sin\beta}{m_1 + m_2}g$ | $T = \frac{m_1 m_2(\sin\alpha + \sin\beta)}{m_1 + m_2}g$ | $m_1$ slides down if $m_1\sin\alpha > m_2\sin\beta$ |

---

## Tricks & Shortcuts

### Trick 1: Net Driving Force Shortcut for Connected Bodies `#10sec` `#high-yield`
- **Rule:** For **any** frictionless pulley-string system, skip writing separate $F=ma$ equations—use:
  $$a = \frac{\text{Net Driving Force}}{\text{Total Mass}}$$
  and plug $a$ into the simpler hanging mass equation $T = m_2(g - a)$ (if moving down) or $T = m_2(g + a)$ (if moving up).
- **Example:** $m_1 = 4\text{ kg}$ on a $30^\circ$ smooth incline, $m_2 = 3\text{ kg}$ hanging: Driving force $= (3 - 4\sin 30^\circ)g = (3 - 2)g = g$; Total mass $= 7\text{ kg} \Rightarrow a = \frac{g}{7}$, $T = 3\left(g - \frac{g}{7}\right) = \frac{18g}{7}$.

### Trick 2: Equal-Time Chord Theorem (Vertical Circle) `#10sec`
- **Rule:** A particle sliding from rest along **any** smooth chord starting from the highest point (or ending at the lowest point) of a vertical circle of radius $r$ takes the **exact same time** $t = 2\sqrt{\frac{r}{g}}$ as falling freely down the vertical diameter $2r$.
- **Example:** Time to slide down a smooth chord inclined at $60^\circ$ to the vertical in a circle of radius $r$ is simply $\sqrt{\frac{4r}{g}}$—no angle calculation needed!

### Trick 3: Last-Second Distance Without $u$ `#trap` `#10sec`
- **Rule:** If a body is projected vertically upward and covers distance $s$ in the **last second** of its ascent (before $v=0$), that distance is **always $\frac{g}{2} \approx 4.9\text{ m}$**, completely independent of initial speed $u$!
- **Example:** A ball is thrown up at $50\text{ m/s}$ vs. $100\text{ m/s}$—the distance covered in the last $1\text{ s}$ before reaching the top is $\frac{g}{2}$ in both cases.
