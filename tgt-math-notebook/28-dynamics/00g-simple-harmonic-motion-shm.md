# FT6 — Simple Harmonic Motion (SHM) (Lecture 6)

> **Chapter:** 28-dynamics  
> **Tags:** `#high-yield` `#10sec` `#revise`

---

## Quick-Recall Table (See X → Do Y)

| Question Trigger (If you see...) | Instant Move (10-sec Formula / Trick) | Tag |
|---|---|---|
| SHM differential equation | $f = \frac{d^2x}{dt^2} = v\frac{dv}{dx} = -\mu x$ ($\mu = \omega^2$) | `#high-yield` |
| Speed at displacement $x$ | $v = \pm\sqrt{\mu}\sqrt{a^2 - x^2}$; $\;v_{\max} = \sqrt{\mu}\,a$ (at $O$) | `#high-yield` |
| Time from $x=0$ to $x=a/2$ vs. $a/2$ to $a$ | $t_1 = \frac{T}{12}$ (inner half), $\;t_2 = \frac{T}{6} = 2t_1$ (outer half) | `#10sec` |
| Given $v_{\max}$ and $f_{\max}$ | $\mu = \left(\frac{f_{\max}}{v_{\max}}\right)^2$, $\;a = \frac{v_{\max}^2}{f_{\max}}$ | `#10sec` |
| Speeds $v_1, v_2$ at positions $x_1, x_2$ | $\mu = \frac{v_1^2 - v_2^2}{x_2^2 - x_1^2}$, $\;a = \sqrt{\frac{v_1^2 x_2^2 - v_2^2 x_1^2}{v_1^2 - v_2^2}}$ | `#high-yield` |

---

## 0.17 SHM State Matrix Across Trajectory ($A'OA$ of length $2a$)

| Position | Displacement ($x$) | Velocity ($v$) | Acceleration ($f = -\mu x$) |
|---|---|---|---|
| **Mean Position ($O$)** | $x = 0$ (Min) | $v = \pm\sqrt{\mu}\,a$ (**Max**) | $f = 0$ |
| **Positive Extreme ($A$)** | $x = +a$ (Amplitude) | $v = 0$ (Momentary rest) | $f = -\mu a$ (Max, leftward toward $O$) |
| **Negative Extreme ($A'$)** | $x = -a$ | $v = 0$ (Momentary rest) | $f = +\mu a$ (Max, rightward toward $O$) |

- **1 Full Cycle Metrics:** Extreme-to-extreme distance $= 2a$; Total distance in $1$ cycle $= 4a$; Net displacement $= 0$.
- **Ratios:** $\frac{\lvert f \rvert}{f_{\max}} = \frac{x}{a}$, $\;\frac{v}{v_{\max}} = \sqrt{1 - \frac{x^2}{a^2}}$.

---

## 0.18 Equations of Motion, Time Period & Frequency

| Parameter | Formula | Notes |
|---|---|---|
| **Start from Mean ($t=0, x=0$)** | $x(t) = a\sin(\sqrt{\mu}\,t)$ | $C_2 = 0$ |
| **Start from Extreme ($t=0, x=a$)** | $x(t) = a\cos(\sqrt{\mu}\,t)$ | $C_2 = \frac{\pi}{2}$ |
| **Time Period ($T$)** | $T = \frac{2\pi}{\sqrt{\mu}} = \frac{t_{\text{tot}}}{N}$ | $N$ cycles in $t_{\text{tot}}$ |
| **Frequency ($n$ or $\nu$)** | $n = \frac{1}{T} = \frac{\sqrt{\mu}}{2\pi}$ ($\text{Hz}$) | Angular freq $\sqrt{\mu} = \frac{2\pi}{T} = 2\pi n$ |
| **Elastic String SHM ($m, l, \lambda$)** | $T = 2\pi\sqrt{\frac{ml}{\lambda}}$ | — |

---

## 0.19 Time Distribution Across Trajectory Segments

![SHM Time Segments](./assets/13-shm-time-segments.svg)

| Segment | Phase Shift | Duration |
|---|---|---|
| **Full Cycle ($O \to A \to O \to A' \to O$)** | $2\pi$ | $T$ |
| **Half Cycle ($A \to A'$ or $A' \to A$)** | $\pi$ | $\frac{T}{2}$ |
| **Quarter Cycle ($O \to A$ or $O \to A'$)** | $\frac{\pi}{2}$ | $\frac{T}{4}$ |
| **Inner Half ($O \to \frac{a}{2}$)** | $\frac{\pi}{6}$ | **$t_1 = \frac{T}{12}$** |
| **Outer Half ($\frac{a}{2} \to a$)** | $\frac{\pi}{2} - \frac{\pi}{6} = \frac{\pi}{3}$ | **$t_2 = \frac{T}{6} = 2t_1$** |

---

## Tricks & Shortcuts

### Trick 1: Two-Point Speed–Position Formula ($\mu$ & $a$) `#10sec` `#high-yield`
- **Rule:** Given speeds $v_1, v_2$ at displacements $x_1, x_2$, skip writing two separate equations:
  $$\mu = \frac{v_1^2 - v_2^2}{x_2^2 - x_1^2}, \qquad a = \sqrt{\frac{v_1^2 x_2^2 - v_2^2 x_1^2}{v_1^2 - v_2^2}}$$
- **Example:** $v_1 = 8$ at $x_1 = 3$, and $v_2 = 6$ at $x_2 = 4$: $\mu = \frac{64 - 36}{16 - 9} = \frac{28}{7} = \mathbf{4}$; $\;a = \sqrt{\frac{64(16) - 36(9)}{28}} = \sqrt{\frac{700}{28}} = \mathbf{5}$.

### Trick 2: Half-Speed Position & $T/12$ vs. $T/6$ `#10sec`
- **Rule:**
  1. When $v = \frac{v_{\max}}{2} = \frac{\sqrt{\mu}a}{2}$, position is **$x = \frac{\sqrt{3}}{2}a$**.
  2. Outer half ($\frac{a}{2} \to a$) always takes **double** the time of inner half ($0 \to \frac{a}{2}$): $t_2 = \frac{T}{6} = 2t_1$.
- **Example:** If $f = -18$ at $x = 2$, then $\mu = \frac{18}{2} = 9 \Rightarrow \sqrt{\mu} = 3 \Rightarrow T = \frac{2\pi}{3}$; time from $x=0$ to $x=a/2$ is $\frac{T}{12} = \mathbf{\frac{\pi}{18}}$.
