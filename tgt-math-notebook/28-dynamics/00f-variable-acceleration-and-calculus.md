# FT5 — Variable Acceleration & Kinematic Calculus (Lecture 5)

> **Chapter:** 28-dynamics  
> **Tags:** `#high-yield` `#10sec` `#revise`

---

## Quick-Recall Table (See X → Do Y)

| Question Trigger (If you see...) | Instant Move (10-sec Formula / Trick) | Tag |
|---|---|---|
| $t = \alpha x^2 + \beta x$ (time as quadratic in $x$) | $v = (2\alpha x + \beta)^{-1}$ and **$a = -2\alpha v^3$** | `#10sec` |
| $v^2 = A + 2bx$ ($v^2$ linear in $x$) | Differentiate: $2v\frac{dv}{dx} = 2b \implies \mathbf{a = b}$ (constant) | `#10sec` |
| Instantaneous rest or turning point | Set $v = \frac{dx}{dt} = 0$ | `#high-yield` |
| Maximum or minimum velocity | Set $a = \frac{dv}{dt} = 0$ (then plug $t_{\text{peak}}$ into $v(t)$) | `#high-yield` |
| Variable mass system at constant velocity | $F = v\frac{dm}{dt}$ | `#10sec` |

---

## 0.14 Constant vs. Variable Acceleration & Calculus Ladder

![Kinematic Calculus Ladder](./assets/12-kinematic-calculus-ladder.svg)

| Parameter | Constant Acceleration | Variable Acceleration |
|---|---|---|
| **Condition** | $a = \text{constant}$ | $a$ depends on $t$, $v$, or $x$ |
| **Equations** | $v=u+at$, $s=ut+\frac{1}{2}at^2$, $v^2-u^2=2as$ apply | Standard linear equations **cannot** be used—must use **Calculus** |

| Target Quantity | Differential Expression | Integral Expression | Physical Meaning |
|---|---|---|---|
| **Velocity ($v$)** | $v = \frac{ds}{dt} = \frac{dx}{dt}$ | $x = \int v\,dt + C_1$ | Slope of $x\text{–}t$ / Area under $v\text{–}t$ |
| **Acceleration ($a$)** | $a = \frac{dv}{dt} = \frac{d^2x}{dt^2}$ | $v = \int a\,dt + C_2$ | Slope of $v\text{–}t$ / Area under $a\text{–}t$ |
| **Space Form ($a$)** | $a = v\frac{dv}{dx}$ (via $\frac{dv}{dx}\cdot\frac{dx}{dt}$) | $\frac{1}{2}v^2 = \int a\,dx + C_3$ | Time-independent acceleration relation |

---

## 0.15 Three Formulations of Acceleration & Boundary Conditions

| Dependency | Differential Form | Solving Method |
|---|---|---|
| **Time Dependent ($a = f(t)$)** | $\frac{dv}{dt} = f(t)$ | $v(t) = \int f(t)\,dt + C$ |
| **Velocity Dependent ($a = f(v)$)** | $\frac{dv}{dt} = f(v)$ or $v\frac{dv}{dx} = f(v)$ | $\int \frac{dv}{f(v)} = \int dt$ or $\int \frac{v\,dv}{f(v)} = \int dx$ |
| **Displacement Dependent ($a = f(x)$)** | $v\frac{dv}{dx} = f(x)$ | $\frac{1}{2}v^2 = \int f(x)\,dx + C$ |

- **Boundary Conditions:**
  - **Starts from rest at origin:** $t=0 \implies v=0, x=0$.
  - **Initial observation:** $t=0 \implies v=u, x=x_0$.
  - **Logarithmic / Power Integrals:** $\int \frac{f'(x)}{f(x)}\,dx = \ln\lvert f(x)\rvert + C$; $\;\int v^{-n}\,dv = \frac{v^{-n+1}}{-n+1} + C$ ($n \neq 1$).

---

## 0.16 Variable Force & Newton's Second Law

| Force Condition | Mathematical Formulation | Direct Equation |
|---|---|---|
| **Time-Dependent Force $F(t)$** | $F(t) = m\frac{dv}{dt}$ | $\int dv = \frac{1}{m}\int F(t)\,dt$ |
| **Space-Dependent Force $F(x)$** | $F(x) = mv\frac{dv}{dx}$ | $\int F(x)\,dx = \frac{1}{2}mv^2 - \frac{1}{2}mu^2$ |
| **Velocity-Dependent Resistance** | $m\frac{dv}{dt} = -kv^n$ | Retardation opposing velocity |
| **Variable Mass ($v = \text{const}$)** | $F = v\frac{dm}{dt}$ | Rocket thrust, leaking sand trolley |

---

## Tricks & Shortcuts

### Trick 1: Time–Position Quadratic ($t = \alpha x^2 + \beta x$) `#10sec` `#high-yield`
- **Rule:** If $t = \alpha x^2 + \beta x$, differentiating gives $\frac{dt}{dx} = 2\alpha x + \beta \implies v = (2\alpha x + \beta)^{-1}$, and acceleration is immediately:
  $$a = -2\alpha v^3$$
- **Example:** If $t = 3x^2 + 5x$, then $\alpha = 3 \implies a = -2(3)v^3 = \mathbf{-6v^3}$ (no second derivative needed!).

### Trick 2: Exponential Growth & Linear $v^2$ `#10sec`
- **Rule:**
  1. If $\frac{dx}{dt} = x$ with $x(0)=1$, then $x(t) = e^t$. If $\frac{dx}{dt} = x+1$ with $x(0)=0$, then $x(t) = e^t - 1$.
  2. If $v^2 = A + 2bx$, then acceleration is constant **$a = b$**.
- **Example:** If $v^2 = 16 + 10x$, compare with $A + 2bx$: $2b = 10 \implies a = \mathbf{5\text{ m/s}^2}$.
