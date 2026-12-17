# FT8 — Elastic Strings & Connected Bodies (Lecture 8)

> **Chapter:** 28-dynamics  
> **Tags:** `#high-yield` `#10sec` `#revise`

---

## Quick-Recall Table (See X → Do Y)

| Question Trigger (If you see...) | Instant Move (10-sec Formula / Trick) | Tag |
|---|---|---|
| Hooke's Law for elastic string ($l, \lambda, x$) | $T = \frac{\lambda x}{l}$ ($T = 0$ if $x \le 0$) | `#10sec` |
| Horizontal or Vertical Elastic String SHM | $\mu = \frac{\lambda}{ml}$, $\;T_{\text{period}} = 2\pi\sqrt{\frac{ml}{\lambda}} = 2\pi\sqrt{\frac{l_1}{g}}$ | `#high-yield` |
| Rough Horizontal Table ($\mu'$) + Hanging $m_1$ | $f = \frac{m_1 - \mu' m_2}{m_1 + m_2}g$, $\;T = \frac{m_1 m_2(1 + \mu')}{m_1 + m_2}g$ ($m_1 > \mu' m_2$) | `#high-yield` |
| Atwood Pulley Tension Harmonic Mean | $T = \frac{2m_1 m_2}{m_1 + m_2}g$ (Harmonic Mean of $m_1 g$ and $m_2 g$); Thrust $P = 2T$ | `#10sec` |

---

## 0.23 Hooke's Law & Horizontal / Vertical Elastic SHM

### A. Hooke's Law & Elastic Work / Energy

| Concept | Easy Rule / Formula | Key Insight |
|---|---|---|
| **Extension ($x$) & Modulus ($\lambda$)** | $x = L - l$ ($L$ = stretched, $l$ = natural length) | $\lambda$ is the force needed to **double** the natural length ($x = l \implies T = \lambda$) |
| **Hooke's Law (Tension $T$)** | $T = \frac{\lambda x}{l}$ | Valid **only when stretched** ($x > 0$); if $x \le 0$, string goes **slack ($T = 0$)** |
| **Work / Elastic Energy ($0 \to x$)** | $W = \frac{\lambda x^2}{2l} = \frac{1}{2}Tx$ | Stored as elastic potential energy |
| **Work from $x_1$ to $x_2$** | $W = \frac{\lambda(x_2^2 - x_1^2)}{2l} = \left(\frac{T_1 + T_2}{2}\right)(x_2 - x_1)$ | **Average Tension $\times$ Extra Extension** (`#10sec`) |

### B. Horizontal Elastic String on a Smooth Table

![Horizontal Elastic String](./assets/14-horizontal-elastic-string.svg)

| Stage / Parameter | Formula / Behavior | Easy Explanation |
|---|---|---|
| **While Stretched ($B \to A$, $x > 0$)** | $m\ddot{x} = -\frac{\lambda x}{l} \implies \mu = \frac{\lambda}{ml}$ | Pure SHM towards natural end $A$ ($x = 0$) |
| **Speed & Max Speed (at $A$)** | $v = \sqrt{\frac{\lambda}{ml}(b^2 - x^2)}$, $\;v_{\max} = b\sqrt{\frac{\lambda}{ml}}$ | Time from $B$ ($x=b$) to $A$ ($x=0$) $= \frac{T}{4} = \frac{\pi}{2}\sqrt{\frac{ml}{\lambda}}$ |
| **After Passing $A$ ($x \le 0$, Slack!)** | $T = 0$ (no compression force!) | Glides freely across $A \to O \to A'$ (distance $2l$) at **constant speed $v_{\max}$** in time $\frac{2l}{v_{\max}}$ |
| **Full Back-and-Forth Cycle** | $T_{\text{total}} = 2\pi\sqrt{\frac{ml}{\lambda}} + \frac{4l}{v_{\max}}$ | SHM time on both ends $+$ constant-speed slack travel across $2l$ |

### C. Vertical Suspended Elastic String Under Gravity

![Vertical Elastic String](./assets/15-vertical-elastic-string.svg)

| Stage / Parameter | Formula / Relation | Key Condition / Exam Note |
|---|---|---|
| **Static Equilibrium ($B$)** | $mg = \frac{\lambda l_1}{l} \implies l_1 = \frac{mgl}{\lambda}$ | $l_1$ = static extension below natural end $A$ |
| **Displaced by $x$ below $B$** | $F_{\text{net}} = mg - \frac{\lambda(l_1+x)}{l} = -\frac{\lambda x}{l}$ | Gravity $mg$ cancels $\frac{\lambda l_1}{l}$ — leaving pure SHM about $B$! |
| **Vertical SHM Period** | $T_{\text{period}} = 2\pi\sqrt{\frac{ml}{\lambda}} = 2\pi\sqrt{\frac{l_1}{g}}$ | Same period as a simple pendulum of length $l_1$ |
| **Condition for Pure SHM (`#trap`)** | Amplitude **$a \le l_1$** | String stays taut everywhere; if $a > l_1$, string goes **slack** above $A$ (free fall under $g$) |
| **Particle Dropped from $O$** | $mg(l + x_{\max}) = \frac{\lambda x_{\max}^2}{2l}$ | Use **Energy Conservation** (Gravity PE lost $=$ Elastic PE gained) |

---

## 0.24 Master Comparative Table for Connected Bodies (Pulley Systems)

| Pulley System ($m_1$ driving / $m_2$ other) | Diagram | Acceleration ($f$) | String Tension ($T$) | Pulley Thrust ($P$) |
|---|---|---|---|---|
| **1. Atwood (Vertical $m_2 > m_1$)** | ![Atwood Machine](./assets/01-atwood-pulley.svg) | $f = \left(\frac{m_2 - m_1}{m_1 + m_2}\right)g$ | $T = \left(\frac{2m_1 m_2}{m_1 + m_2}\right)g$ | $P = 2T = \left(\frac{4m_1 m_2}{m_1 + m_2}\right)g$ |
| **2. Smooth Horizontal Table ($m_2$) + Hanging ($m_1$)** | ![Smooth Table](./assets/07-horizontal-table-pulley.svg) | $f = \left(\frac{m_1}{m_1 + m_2}\right)g$ | $T = \left(\frac{m_1 m_2}{m_1 + m_2}\right)g$ | $P = \sqrt{2}\,T$ |
| **3. Rough Horizontal Table ($\mu'$, $m_2$) + Hanging ($m_1$)** | ![Rough Table](./assets/16-rough-table-pulley.svg) | $f = \left(\frac{m_1 - \mu' m_2}{m_1 + m_2}\right)g$ ($m_1 > \mu' m_2$) | $T = \left(\frac{m_1 m_2(1 + \mu')}{m_1 + m_2}\right)g$ | $P = \sqrt{2}\,T$ |
| **4. Smooth Incline ($\alpha$, $m_2$) + Hanging ($m_1$)** | ![Smooth Incline](./assets/03-constrained-incline-pulley.svg) | $f = \left(\frac{m_1 - m_2\sin\alpha}{m_1 + m_2}\right)g$ | $T = \left(\frac{m_1 m_2(1 + \sin\alpha)}{m_1 + m_2}\right)g$ | Depends on geometry |
| **5. Double Incline ($\alpha, \beta$)** | ![Double Incline](./assets/08-double-incline-pulley.svg) | $f = \left(\frac{m_1\sin\alpha - m_2\sin\beta}{m_1 + m_2}\right)g$ | $T = \frac{m_1 m_2(\sin\alpha + \sin\beta)}{m_1 + m_2}g$ | Depends on apex angle |

---

## Tricks & Shortcuts

### Trick 1: Equilibrium Extension to Modulus & Period `#10sec`
- **Rule:** From static extension $l_1$, get modulus via **$\lambda = \frac{mgl}{l_1}$** and oscillation period directly via **$T = 2\pi\sqrt{\frac{l_1}{g}}$**.
- **Example:** Mass $m = 1\text{ kg}$, natural length $l = 1\text{ m}$, extension $l_1 = 0.25\text{ m}$ ($g=10$): $\lambda = \frac{1 \times 10 \times 1}{0.25} = \mathbf{40\text{ N}}$.

### Trick 2: Atwood & Pulley Equilibrium Trap `#trap`
- **Rule:** Maximum tension in an Atwood machine occurs when $m_1 = m_2 = m \implies T_{\max} = mg$ ($f = 0$). Also, if an upward pulling force $F$ equals $mg$, acceleration is **$f = 0$**.
- **Example:** Pulling force $20\text{ N}$ on a string holding $m = 2\text{ kg}$ ($g=10$): $mg = 20\text{ N} = F \implies f = \mathbf{0}$.
