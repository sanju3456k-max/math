# FT3 — Motion Under Gravity & Mental Shortcuts (Lecture 3)

> **Chapter:** 28-dynamics  
> **Tags:** `#high-yield` `#10sec` `#revise`

---

## Quick-Recall Table (See X → Do Y)

| Question Trigger (If you see...) | Instant Move (10-sec Formula / Trick) | Tag |
|---|---|---|
| Dropped from rest ($u=0, g=10$) for $t\text{ s}$ | $h = 5t^2$ ($5\text{m}, 20\text{m}, 45\text{m}, 80\text{m}$); $v = 10t$ | `#10sec` |
| Ratio of fall times from heights $H_1, H_2$ | $\frac{t_1}{t_2} = \sqrt{\frac{H_1}{H_2}}$ | `#10sec` |
| Time to reach half-height ($H/2$) when dropped ($T_0$) | $t = \frac{T_0}{\sqrt{2}}$ | `#high-yield` |
| Same $u$ across two planets ($g_1, g_2$) | $H_1 g_1 = H_2 g_2$ | `#10sec` |
| Return velocity at launch level ($h = 0$) | $\lvert v \rvert = u \implies v = -u$ | `#10sec` |

---

## 0.9 Motion Under Gravity & Velocity Decay

![Gravity Symmetry](./assets/11-vertical-gravity-symmetry.svg)

| Concept | Mechanical Behavior | Rule / Value ($g \approx 9.8 \approx 10\text{ m/s}^2$) |
|---|---|---|
| **Upward Projection** | Velocity decreases uniformly until $v = 0$ at peak | $a = -g$; $v(t) = u - 10t$ (drops by $10\text{ m/s}$ every sec) |
| **Highest Point State** | Instantaneous rest ($v = 0$) before falling | Set $v = 0$; $t_{\max} = \frac{u}{g}$, $\;H_{\max} = \frac{u^2}{2g}$ |
| **Free Fall Build-up ($u=0$)** | Velocity increases by $g$ every second | $a = +g$; $v(t) = 10t$, $\;h = 5t^2$ |
| **Total Time of Flight** | Ascent time $+$ Descent time | $T_{\text{flight}} = \frac{2u}{g}$ |

---

## 0.10 Master Gravitational Equations Matrix

| Motion Scenario | Direction / Initial State | Velocity Eq. ($v$) | Height / Displacement Eq. ($h$) | Time-Independent Eq. |
|---|---|---|---|---|
| **Free Fall / Downward** | Thrown or falling down ($a = +g$) | $v = u + gt$ | $h = ut + \frac{1}{2}gt^2$ | $v^2 - u^2 = 2gh$ |
| **Upward Projection** | Thrown vertically up ($a = -g$) | $v = u - gt$ | $h = ut - \frac{1}{2}gt^2$ | $v^2 - u^2 = -2gh$ |
| **Dropped from Rest** | Released from rest ($u = 0, a = +g$) | $v = gt$ | $h = \frac{1}{2}gt^2$ | $v = \sqrt{2gh}$ |
| **$n^{\text{th}}$ Second Gravity** | Motion during $n^{\text{th}}$ second | — | $s_n = u \pm \frac{g}{2}(2n - 1)$ | — |
| **Thrown Down from Tower $H$** | Measured downward from release | $v = u + gt$ | $H = ut + \frac{1}{2}gt^2$ | $v^2 = u^2 + 2gH$ |

---

## Tricks & Shortcuts

### Trick 1: 10-per-Second Mental Ladder ($g = 10\text{ m/s}^2$) `#10sec`
- **Rule:** For upward throw, subtract $10\text{ m/s}$ each second ($u \to u-10 \to \dots \to 0$). For free fall ($u=0$), add $10\text{ m/s}$ each second and use **$h = 5t^2$**.
- **Example:** Thrown up at $40\text{ m/s}$: after $3\text{ s}$, $v = 40 - 30 = \mathbf{10\text{ m/s}}$; peak at $t = 4\text{ s}$, $H_{\max} = 5(4)^2 = \mathbf{80\text{ m}}$.

### Trick 2: Half-Height Time & Cross-Planet Ratios `#high-yield` `#10sec`
- **Rule:**
  1. Dropped from rest in total time $T_0$: time to fall the **first half** ($H/2$) is **$\frac{T_0}{\sqrt{2}}$**.
  2. Same initial speed $u$ on two planets ($g_1, g_2$): **$H_1 g_1 = H_2 g_2$** (since $H_{\max} = \frac{u^2}{2g}$).
- **Example:** If total fall time is $10\text{ s}$, time to reach $H/2$ is $\frac{10}{\sqrt{2}} = \mathbf{5\sqrt{2}\text{ s}}$.
