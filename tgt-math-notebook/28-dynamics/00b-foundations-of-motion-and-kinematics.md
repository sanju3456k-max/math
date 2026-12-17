# FT1 — Foundations of Motion & Kinematics (Lecture 1)

> **Chapter:** 28-dynamics  
> **Tags:** `#high-yield` `#10sec` `#revise`

---

## Quick-Recall Table (See X → Do Y)

| Question Trigger (If you see...) | Instant Move (10-sec Formula / Trick) | Tag |
|---|---|---|
| Two equal halves at speeds $u, v$ (or $A\to B$ at $u$, $B\to A$ at $v$) | $v_{\text{avg}} = \frac{2uv}{u + v}$ (Harmonic Mean) | `#10sec` |
| Journey with mid-way stoppage / rest time | **Must add** stoppage time to Total Time in $\frac{\text{Total Distance}}{\text{Total Time}}$ | `#trap` |
| Distance vs. Displacement comparison | $\text{Distance} \ge \lvert\text{Displacement}\rvert$ (Distance $\ge 0$; Displacement $+, -, 0$) | `#10sec` |
| Moving in $+ve$ direction while slowing down | Acceleration is **negative** (Retardation: $v < u \implies a < 0$) | `#trap` |

---

## 0.1 Reference Point, Rest & Relative Motion

| Concept | Definition & Meaning | Real-World Example | Key Principle |
|---|---|---|---|
| **Reference Point** | Chosen fixed point or origin used to observe position | Origin $(0,0)$ in 2D, $(0,0,0)$ in 3D, or *"w.r.t. $x$"* | Position and motion cannot be defined without a reference point |
| **State of Rest** | Position stays unchanged over time w.r.t. reference point | Two friends sitting side-by-side on a moving train | Zero change in position relative to the observer |
| **State of Motion** | Position changes with time w.r.t. reference point | Train passengers relative to a tree or platform | Rest & motion are **relative**—same object can be at rest and in motion simultaneously |

---

## 0.2 Types & Dimensions of Motion

### A. By Dimensions (Coordinates Needed)

| Dimension | Coordinates | Geometric Path / Constraint | Examples |
|---|---|---|---|
| **1D (Rectilinear / Linear)** | $1$ coordinate | Strictly along a straight line (horizontal or vertical) | Slider on a straight rail, ball thrown straight up and falling |
| **2D (Planar)** | $2$ coordinates $(x, y)$ | Confined to a plane, not restricted to a straight line | Car on flat ground, bead on a fixed horizontal circular ring |
| **3D (Spatial)** | $3$ coordinates $(x, y, z)$ | Open space involving height/altitude | Flying drone, football kicked into the air |

### B. By Path & Pattern

| Motion Type | Path / Behavior | Examples | Exam Selection Rule |
|---|---|---|---|
| **Linear / Rectilinear** | Straight-line path without turns | Car on a straight highway | A single motion can simultaneously be 1D, oscillatory, and non-uniform |
| **Circular / Rotational** | Along a circular path or around an axis | Bead on a ring, point on rotating disc | Prioritize the **primary defining pattern** (Oscillatory, Linear, Circular) over general tags like 1D |
| **Oscillatory / Vibratory** | To-and-fro about a fixed mean position | Pendulum, vibrating string, sewing machine needle | — |

---

## 0.3 Scalar vs. Vector & Distance vs. Displacement

![Distance vs Displacement](./assets/09-distance-vs-displacement.svg)

| Feature | Distance (Scalar) | Displacement (Vector) |
|---|---|---|
| **Definition** | Actual total path traveled | Shortest direct vector from initial to final position |
| **Allowed Values** | Always non-negative ($\ge 0$) | Can be **positive, negative, or zero** |
| **Uniqueness** | Not unique (many routes possible) | **Unique** straight-line vector |
| **Inequality** | $\text{Distance} \ge \lvert\text{Displacement}\rvert$ | Equal only for 1D motion without reversing |

- **Other Kinematics Examples:** **Scalars** = Distance, Speed, Time; **Vectors** = Displacement, Velocity, Acceleration.

---

## 0.4 Speed, Average Speed & Velocity

### A. Speed vs. Velocity

| Parameter | Speed (गति) | Velocity (वेग) |
|---|---|---|
| **Quantity Type** | Scalar ($\ge 0$) | Vector ($4\text{ m/s East} \neq 4\text{ m/s West}$) |
| **Core Formula** | $\text{Speed} = \frac{\text{Distance}}{\text{Time}}$ | $\text{Average Velocity} = \frac{\text{Displacement}}{\text{Time}} = \frac{x_f - x_i}{\Delta t}$ |
| **SI Unit** | $\text{m/s}$ | $\text{m/s}$ |
| **Path Dependence** | Depends on entire path traveled | Depends **only** on initial & final positions |

### B. Average Speed Scenarios

| Scenario | Formula | Important Rules & Notes |
|---|---|---|
| **General Average Speed** | $\text{Average Speed} = \frac{\text{Total Distance}}{\text{Total Time}}$ | **Total Time** includes stoppage/rest intervals |
| **Distance from Speed & Time** | $\text{Distance} = \text{Speed} \times \text{Time}$ | Convert mismatched units (min/hr/sec) first |
| **Two Equal Distances ($x, x$)** | $v_{\text{avg}} = \frac{2uv}{u + v}$ | Harmonic Mean of $u$ and $v$ (e.g., $A\to B$ at $u$, $B\to A$ at $v$) |

---

## 0.5 Acceleration, Uniformity & Sign Rules

| Concept | Definition / Formula | Key Insight & Misconception Check |
|---|---|---|
| **Acceleration ($a$)** | $a = \frac{v - u}{t}$ | $u$ = initial velocity, $v$ = final velocity, $t$ = time |
| **Uniform Acceleration** | Equal changes in velocity in equal time intervals | Steady rate of increase/decrease |
| **Non-Uniform Acceleration** | Unequal changes in velocity in equal time intervals | Rate of velocity change varies over time |
| **Negative Acceleration (Retardation)** | Velocity decreases over time ($v < u \implies a < 0$) | **Independent of position sign:** moving in $+ve$ direction while slowing down still has $a < 0$ |

---

## Tricks & Shortcuts

### Trick 1: Harmonic Mean for Equal Distances `#10sec` `#high-yield`
- **Rule:** Whenever a body covers **two equal distances** at speeds $u$ and $v$ (e.g., going $A \to B$ and returning $B \to A$), never take $\frac{u+v}{2}$—use $v_{\text{avg}} = \frac{2uv}{u+v}$ (and note $\text{Avg Velocity} = 0$ for a round trip!).
- **Example:** A car goes $A \to B$ at $40\text{ km/h}$ and returns at $60\text{ km/h}$: $v_{\text{avg}} = \frac{2 \times 40 \times 60}{40 + 60} = \mathbf{48\text{ km/h}}$; Average Velocity $= \mathbf{0}$.

### Trick 2: Stoppage Time & Sign-of-Acceleration Traps `#trap`
- **Rule:** (1) Always include mid-journey **rest/stoppage time** in Total Time when finding average speed. (2) Slowing down while moving forward ($+x$) still gives **negative acceleration** ($a < 0$).
- **Example:** A train travels $100\text{ m}$ in $10\text{ s}$, stops for $10\text{ s}$, then travels $100\text{ m}$ in $10\text{ s}$: $v_{\text{avg}} = \frac{200}{10 + 10 + 10} = \mathbf{6.67\text{ m/s}}$.
