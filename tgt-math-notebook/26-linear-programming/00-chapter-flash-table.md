# Chapter 26: Linear Programming (LPP) — Compact Revision Sheet

> **1-Page Revision:** Scan all three tables below before mocks or on exam morning.

## 1. Core Formulas & Definitions

| Concept | Formula / Condition | Key Example / Note |
|---|---|---|
| **Intercept Form of Line** | $\frac{x}{a} + \frac{y}{b} = 1$ | $3x+4y=12 \Rightarrow \frac{x}{4}+\frac{y}{3}=1$, intercepts $(4,0), (0,3)$ |
| **Open vs. Closed Half-Plane** | Strict ($>, <$) $\Rightarrow$ **Open** (boundary excluded) | Slack ($\ge, \le$) $\Rightarrow$ **Closed** (boundary included) |
| **LPP Components** | Decision variables ($x, y$), Objective $Z = ax+by$, Constraints, $x,y \ge 0$ | Feasible solution satisfies **both** constraints & $x,y \ge 0$ |
| **Feasible Region Geometry** | Bounded or unbounded **convex** polygon | Never concave (line segment between any 2 points stays inside) |
| **Fundamental Extreme Point Thm** | Optimal (Max/Min) $Z$ occurs at a **corner point** of feasible region | Evaluate $Z$ at corners only |

---

## 2. See X → Do Y (10-Sec Triggers)

| Question Trigger (If you see...) | Instant Move (Shortcut / Rule) | Tag |
|---|---|---|
| Which side of $ax+by \le c$ to shade? | Plug in **$(0,0)$**: True $\Rightarrow$ shade **towards** $(0,0)$; False $\Rightarrow$ **away** | `#10sec` |
| Find Max/Min of $Z = ax+by$ | Compute $Z$ only at **corner points** of the feasible region | `#high-yield` |
| Two corner points give same Max/Min $Z$ | **Infinitely many** optimal solutions (all points on joining segment) | `#trap` |

---

## 3. Trap & Edge-Case Checklist

| Common Trap | Correct Rule | Quick Check |
|---|---|---|
| Testing $(0,0)$ when line passes through origin | $(0,0)$ cannot test a line like $y = 2x$ | Pick any off-line point like $(1,0)$ or $(0,1)$ |
| Picking an interior point for Max/Min $Z$ | Optimal $Z$ for linear objective always lies on boundary/corners | Check all corner points + non-negativity $x\ge 0, y\ge 0$ |

---

## Topics in This Chapter
1. [01 — Graphical Method, Half-Planes & Extreme Points](./01-graphical-method-and-theorems.md)
- Diagrams stored in [`./assets/`](./assets/)
