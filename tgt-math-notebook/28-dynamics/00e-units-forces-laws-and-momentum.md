# FT4 — Units, Mass/Weight, Newton's Laws, Momentum & Impulse (Lecture 4)

> **Chapter:** 28-dynamics  
> **Tags:** `#high-yield` `#10sec` `#revise`

---

## Quick-Recall Table (See X → Do Y)

| Question Trigger (If you see...) | Instant Move (10-sec Formula / Trick) | Tag |
|---|---|---|
| Convert Newton to Dynes / km to cm | $1\text{ N} = 10^5\text{ dynes}$; $\;1\text{ km} = 10^5\text{ cm}$ | `#10sec` |
| Stopping distance under resisting force $F$ | $x = \frac{mu^2}{2F}$ | `#10sec` |
| Bullet penetrates depth $s$ and stops ($v=0$) | $a = \frac{-u^2}{2s}$, $\;F = \frac{-mu^2}{2s}$ | `#high-yield` |
| Equal force $F$ on masses $m_1, m_2$ | $\frac{m_1}{m_2} = \frac{a_2}{a_1} = \frac{v_2/t_2}{v_1/t_1}$ | `#10sec` |
| Max force for $x(t) = A\sin(\omega t)$ | $a_{\max} = \omega^2 A \implies F_{\max} = m\omega^2 A$ | `#10sec` |

---

## 0.11 Systems of Measurement & Metric Prefix Ladder

| Prefix | Multiplier | Distance (Base: $\text{m}$) | Mass (Base: $\text{g}$) |
|---|---|---|---|
| **Kilo-** | $10^3$ | $1\text{ km} = 1000\text{ m}$ | $1\text{ kg} = 1000\text{ g}$ |
| **Hecto-** | $10^2$ | $1\text{ hm}$ | $1\text{ hg}$ |
| **Deca-** | $10^1$ | $1\text{ dam}$ | $1\text{ dag}$ |
| **Base** | $10^0$ | $\text{Metre (m)}$ | $\text{Gram (g)}$ |
| **Deci-** | $10^{-1}$ | $1\text{ dm}$ | $1\text{ dg}$ |
| **Centi-** | $10^{-2}$ | $1\text{ cm}$ | $1\text{ cg}$ |
| **Milli-** | $10^{-3}$ | $1\text{ mm}$ | $1\text{ mg}$ |

| System | Distance | Mass | Time | Force Unit & Conversion |
|---|---|---|---|---|
| **MKS / SI** | $\text{m}$ | $\text{kg}$ | $\text{s}$ | $\text{Newton (N)} = 1\text{ kg}\cdot\text{m/s}^2$ |
| **CGS** | $\text{cm}$ | $\text{g}$ | $\text{s}$ | $\text{Dyne} = 1\text{ g}\cdot\text{cm/s}^2$ ($\mathbf{1\text{ N} = 10^5\text{ dynes}}$) |
| **FPS** | $\text{ft}$ | $\text{lb}$ | $\text{s}$ | $\text{Poundal}$ ($g \approx 32\text{ ft/s}^2$) |

- **Standard Equalities:** $1\text{ km} = 10^5\text{ cm}$, $\;1\text{ kg} = 10^5\text{ cg}$, $\;1\text{ hr} = 3600\text{ s}$, $\;g = 9.8\text{ m/s}^2 = 980\text{ cm/s}^2$.

---

## 0.12 Mass vs. Weight & Planetary Gravity

| Property | Mass ($m$) | Weight ($W = mg$) |
|---|---|---|
| **Definition** | Intrinsic quantity of matter ($V \times \rho$) | Gravitational pull exerted on the body |
| **Quantity Type** | Scalar (measure of inertia) | Vector (directed toward center of planet) |
| **Constancy** | **Constant everywhere** (Earth, Moon, space) | **Varies** with local $g$ |
| **Units** | $\text{g}$ (CGS), $\text{kg}$ (SI) | $\text{Dyne}$ (CGS), $\text{Newton}$ (SI) |

- **Gravity Variations ($m = 1\text{ kg}$):** Earth: $g \approx 9.8\text{ m/s}^2 \Rightarrow W = 9.8\text{ N}$; Moon: $g_{\text{moon}} \approx \frac{1}{6} g_{\text{earth}} \approx 1.63\text{ m/s}^2 \Rightarrow W \approx \frac{1}{6}W_{\text{earth}}$; Mars: $g_{\text{mars}} \approx 3.7\text{ m/s}^2 \Rightarrow W = 3.7\text{ N}$.

---

## 0.13 Forces, Newton's Laws, Momentum & Impulse

| Law / Concept | Mathematical Statement | Key Application / Example |
|---|---|---|
| **Force Types** | Push / Pull; Contact (friction, normal) vs. Non-contact (gravity, magnetic) | Vector quantity |
| **1st Law (Inertia)** | Body stays at rest or uniform motion unless net external force acts | Coin drops into glass when card is flicked; passengers lurch on braking |
| **2nd Law ($F$ & $p$)** | $F = \frac{dp}{dt} = ma$ (or $F = v\frac{dm}{dt}$ for variable mass at $a=0$) | $F = mv\frac{dv}{ds} = m\frac{d^2s}{dt^2}$; $\;\Delta p = \int F\,dt$ |
| **3rd Law** | $F_{\text{action}} = -F_{\text{reaction}}$ | Swimming, bird flight, ball bouncing off wall |
| **Linear Momentum ($p$)** | $p = mv$ ($\text{kg}\cdot\text{m/s}$ or $\text{g}\cdot\text{cm/s}$) | Continuous quantity of motion |
| **Impulse ($I$)** | $I = F\Delta t = \Delta p = m(v - u)$ ($\text{N}\cdot\text{s}$ or $\text{dyne}\cdot\text{s}$) | Sudden jerk/impact during braking or collision |

---

## Tricks & Shortcuts

### Trick 1: Force, Stopping Distance & Bullet Penetration `#10sec` `#high-yield`
- **Rule:**
  1. Velocity generated from rest by constant force $F$ in time $t$: **$v = \frac{Ft}{m}$**.
  2. Stopping distance under constant resisting force $F$: **$x = \frac{mu^2}{2F}$**.
  3. Bullet penetrating depth $s$ and stopping: **$a = \frac{-u^2}{2s}$** and **$F = \frac{-mu^2}{2s}$**.
- **Example:** A $20\text{ g}$ ($0.02\text{ kg}$) bullet at $200\text{ m/s}$ stops after penetrating $0.1\text{ m}$: $F = \frac{0.02 \times 200^2}{2 \times 0.1} = \mathbf{4000\text{ N}}$.

### Trick 2: Equal Force Mass–Acceleration Ratio `#10sec`
- **Rule:** When the same force $F$ acts on two masses $m_1, m_2$, use $\frac{m_1}{m_2} = \frac{a_2}{a_1} = \frac{v_2/t_2}{v_1/t_1}$.
- **Example:** If $F$ gives $m_1$ an acceleration of $4\text{ m/s}^2$ and $m_2$ an acceleration of $12\text{ m/s}^2$, then $\frac{m_1}{m_2} = \frac{12}{4} = \mathbf{3 : 1}$.
