# FT2 — Equations of Motion & v–t Graph Derivations (Lecture 2)

> **Chapter:** 28-dynamics  
> **Tags:** `#high-yield` `#10sec` `#revise`

---

## Quick-Recall Table (See X → Do Y)

| Question Trigger (If you see...) | Instant Move (10-sec Formula / Trick) | Tag |
|---|---|---|
| Speed given in $\text{km/h}$ | Multiply by $\frac{5}{18}$ to convert to $\text{m/s}$ | `#10sec` |
| Stopping distance under retardation $a$ ($v=0$) | $s = \frac{-u^2}{2a}$ (convert $u$ to $\text{m/s}$ first!) | `#10sec` |
| Two-stage braking ($u_1 \to u_2$ in $s_1$, then stops) | Find $a$ from $u_2^2 - u_1^2 = 2as_1$, then remaining $s_2 = \frac{-u_2^2}{2a}$ | `#high-yield` |
| Distances $s_n$ in $n^{\text{th}}$ sec & $s_m$ in $m^{\text{th}}$ sec | $a = \frac{s_n - s_m}{n - m}$ directly | `#10sec` |

---

## 0.6 Fundamental Kinematic Parameters & v–t Graph Roles

| Physical Quantity | Definition & Symbol | Vector / Scalar | Role on $v\text{–}t$ Graph |
|---|---|---|---|
| **Displacement ($s$)** | Direct straight-line distance from start to final point | Vector (Right $= +$, Left $= -$) | **Area** under the $v\text{–}t$ graph |
| **Initial Velocity ($u$)** | Velocity at start of observation ($t = 0$) | Vector | Starting height on the $y$-axis |
| **Final Velocity ($v$)** | Velocity at end of interval $t$ (or at a point) | Vector | Height on $y$-axis at time $t$ |
| **Acceleration ($a$)** | Rate of change of velocity ($\frac{dv}{dt}$) | Vector ($\text{m/s}^2$) | **Slope** of the $v\text{–}t$ graph |
| **Zero Acceleration** | No change in velocity ($a = 0$) | — | Horizontal line parallel to $t$-axis ($\text{slope} = 0$) |
| **Retardation** | Negative acceleration when braking / slowing down | Vector ($a < 0$) | Negative slope; $a$ is negative in stopping problems |
| **Time ($t$)** | Independent variable driving motion | Scalar ($\text{s}$) | Plotted along the $x$-axis |

---

## 0.7 Visual Derivations on the v–t Graph

![v-t Graph Derivations](./assets/10-vt-graph-derivations.svg)

| Equation | Master Formula | Graphical / Algebraic Derivation | Rearrangements & Use |
|---|---|---|---|
| **1st Equation** | $v = u + at$ | Slope of $v\text{–}t$ line $= \frac{dv}{dt} = a = \frac{v - u}{t}$ | $t = \frac{v - u}{a}$, $\;a = \frac{v - u}{t}$ |
| **2nd Equation** | $s = ut + \frac{1}{2}at^2$ | Total Area $=$ Rectangle $(ut)$ $+$ Triangle $(\frac{1}{2}\cdot t \cdot at)$ | Finds displacement $s$ in time $t$ |
| **3rd Equation** | $v^2 - u^2 = 2as$ | Trapezium Area $s = \frac{1}{2}(u + v)t$ with $t = \frac{v - u}{a}$ | Time-independent relation |
| **4th Equation** | $s_n = u + \frac{a}{2}(2n - 1)$ | $s_n = s(n) - s(n - 1)$ | Distance in $n^{\text{th}}$ second only |

---

## 0.8 Calculus Formulations in Kinematics

| Quantity / Condition | Differential Form | Chain Rule / Space Form | Integral Relation |
|---|---|---|---|
| **Velocity ($v$)** | $v = \frac{ds}{dt}$ | — | $s = \int v\,dt$ |
| **Acceleration ($a$)** | $a = \frac{dv}{dt} = \frac{d^2s}{dt^2}$ | $a = v\frac{dv}{ds}$ | $v = \int a\,dt$ |
| **Instantaneous Rest** | Set $v = \frac{ds}{dt} = 0$ | Solves for $t$ or $s$ at rest | — |
| **Initial Moment** | Set $t = 0$ | Evaluates starting $s$ or $u$ | — |

---

## Tricks & Shortcuts

### Trick 1: "Without Pen" Stopping Distance & Unit Conversion `#10sec` `#high-yield`
- **Rule:** Convert $\text{km/h} \to \text{m/s}$ by multiplying by **$\frac{5}{18}$** ($1\text{ km/h} = \frac{1000}{3600} = \frac{5}{18}\text{ m/s}$). Then for a body coming to rest ($v = 0$) under retardation $a$, use $s = \frac{-u^2}{2a}$ directly.
- **Example:** A car at $72\text{ km/h}$ ($72 \times \frac{5}{18} = 20\text{ m/s}$) brakes with retardation $4\text{ m/s}^2$ ($a = -4$): $s = \frac{-(20)^2}{2(-4)} = \frac{400}{8} = \mathbf{50\text{ m}}$.

### Trick 2: Acceleration from Two Separate $n^{\text{th}}$ Seconds `#10sec`
- **Rule:** If distances covered in the $n^{\text{th}}$ and $m^{\text{th}}$ seconds are $s_n$ and $s_m$, find acceleration in one step without solving simultaneous equations:
  $$a = \frac{s_n - s_m}{n - m}$$
- **Example:** A particle covers $12\text{ m}$ in the $3^{\text{rd}}$ sec and $20\text{ m}$ in the $5^{\text{th}}$ sec: $a = \frac{20 - 12}{5 - 3} = \mathbf{4\text{ m/s}^2}$.

### Trick 3: Backup Method for $n^{\text{th}}$ Second `#trap`
- **Rule:** If you ever doubt the sign or formula $s_n = u + (2n-1)\frac{a}{2}$, compute **$s(n) - s(n-1)$** directly using $s = ut + \frac{1}{2}at^2$.
- **Example:** For the $5^{\text{th}}$ second, simply calculate $s(5) - s(4)$.
