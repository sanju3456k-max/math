# 01 — Graphical Method, Half-Planes & Extreme Points

> **Chapter:** 26-linear-programming  
> **Tags:** `#high-yield` `#revise`

---

## Quick-Recall Table (See X → Do Y)

| Question Trigger (If you see...) | Instant Move (10-sec Formula / Trick) | Tag |
|---|---|---|
| Intercept form of $3x + 4y = 12$ | $\frac{x}{4} + \frac{y}{3} = 1 \Rightarrow$ intercepts $(4,0)$ and $(0,3)$ | `#10sec` |
| Two corner points yield same max/min $Z$ | Infinitely many optimal solutions along that boundary segment | `#high-yield` |
| Feasible region shape | Always a **convex** polygon (never concave) | `#10sec` |

---

## 1.1 Half-Planes & Origin Test

- **Open vs. Closed Half-Planes:**
  - $3x + 4y > 12$ and $3x + 4y < 12$ represent **open half-planes** (boundary excluded).
  - $3x + 4y \ge 12$ and $3x + 4y \le 12$ represent **closed half-planes** (boundary included).
- **Inside vs. Outside Test (Origin / Point Test):**
  - Plug $(0,0)$ into the inequality: if it gives **True**, the shaded region lies **towards $(0,0)$**; if **False**, away from $(0,0)$.
  - *Example ($5x + 4y \le 20$):* $(0,1) \Rightarrow 4 \le 20$ (Inside); $(0,0) \Rightarrow 0 \le 20$ (Inside); $(4,5) \Rightarrow 40 \le 20$ (Outside); $(6,0) \Rightarrow 30 \le 20$ (Outside).

---

## 1.2 LPP Terminology & Fundamental Theorem

- **Decision Variables:** $x, y$ in $Z = ax + by$.
- **Objective Function:** Linear function $Z$ to be maximized or minimized.
- **Constraints & Non-negative Restrictions:** Linear inequalities (e.g., $3x+4y \le 12$, $4x+3y \le 12$) plus $x \ge 0, y \ge 0$.
- **Feasible Solution:** Set of $(x,y)$ satisfying all constraints **and** non-negative restrictions (points inside/on the feasible region).
- **Fundamental Theorem of Extreme Points:** The maximum or minimum of $Z$ subject to linear constraints occurs at the **boundary or corner points** of the feasible region.
- **Convex vs. Concave Region:**

![Convex vs Concave Region](./assets/01-convex-vs-concave.svg)

---

## Tricks & Shortcuts

### Trick 1: Corner-Point Evaluation & Infinite Optima `#10sec` `#trap`
- **Rule:** Evaluate $Z = ax + by$ only at the **corner points** of the feasible region. If **two** corner points give the exact same optimal value, there are **infinitely many optimal solutions** (all points on the segment between them).
- **Example:** For $Z = 5x + 4y$ on corners $(0,3)$, $(4,0)$, $(\frac{12}{7}, \frac{12}{7})$: $Z(0,3)=12$ (Min), $Z(4,0)=20$ (Max), $Z(\frac{12}{7},\frac{12}{7}) = \frac{108}{7} \approx 15.4$.
