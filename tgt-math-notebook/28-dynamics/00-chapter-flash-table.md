# Chapter 28: Dynamics — Compact Revision Sheet

> **1-Page Revision:** Full chapter compilation covering **Part 1 (Rectilinear)** & **Part 2 (Variable Acceleration & Curvilinear)**.

## 1. Core Formulas & Definitions

| Concept | Formula / Condition | Key Example / Note |
|---|---|---|
| **Distance, Displacement & Avg Speed** | $\text{Distance} \ge \lvert\text{Displacement}\rvert$; $v_{\text{avg}} = \frac{\text{Total Dist}}{\text{Total Time}}$ | Two equal halves: $v_{\text{avg}} = \frac{2uv}{u+v}$ |
| **Constant Acceleration** | $v=u+at$, $s=ut+\frac{1}{2}at^2$, $v^2=u^2+2as$ | $n$-th sec: $s_n = u + \frac{a}{2}(2n-1)$ |
| **Free Fall & Upward Throw** | $v = \sqrt{2gh}$; $H_{\max} = \frac{u^2}{2g}$, $T = \frac{2u}{g}$ | Free fall ratios $= 1:3:5:\dots$ |
| **Connected Particles (Pulley)** | Atwood: $a=\frac{m_1-m_2}{m_1+m_2}g$, $T=\frac{2m_1 m_2}{m_1+m_2}g$ | Incline+hanging: $a=\frac{m_2-m_1\sin\alpha}{m_1+m_2}g$ |
| **Smooth Incline (angle $\alpha$)** | $a = g\sin\alpha$, $R = mg\cos\alpha$ | Chord from top of circle: $t = 2\sqrt{r/g}$ |
| **SHM ($\ddot{x} = -\omega^2 x$)** | $v = \pm\omega\sqrt{A^2 - x^2}$, $T = \frac{2\pi}{\omega}$ | $v_{\max} = \omega A$ (mean); $|a|_{\max} = \omega^2 A$ (extreme) |
| **Elastic String (Hooke's Law)** | $T = \frac{\lambda x}{l_0}$, Energy $U = \frac{\lambda x^2}{2l_0}$ | Vertical SHM period $T = 2\pi\sqrt{\frac{e}{g}}$ ($e = \frac{mgl_0}{\lambda}$) |
| **Curvilinear & Polar** | $a_t = \ddot{s}$, $a_n = \frac{v^2}{\rho}$ | $a_r = \ddot{r} - r\dot{\theta}^2$, $a_\theta = \frac{1}{r}\frac{d}{dt}(r^2\dot{\theta})$ |
| **Projectile ($u, \alpha$)** | $R = \frac{u^2\sin 2\alpha}{g}$, $H = \frac{u^2\sin^2\alpha}{2g}$, $T = \frac{2u\sin\alpha}{g}$ | Max $R = \frac{u^2}{g}$ at $45^\circ$; $v_{\text{top}} = u\cos\alpha$ |
| **Vertical Circle (radius $r$)** | String: $u_{\text{bot}} \ge \sqrt{5gr}$, $v_{\text{top}} \ge \sqrt{gr}$ | Rod: $u_{\text{bot}} \ge \sqrt{4gr}$; Conical: $T_p = 2\pi\sqrt{\frac{l\cos\theta}{g}}$ |
| **Central Force ($P = \mu u^2$)** | $r^2\dot{\theta} = h$; $\frac{d^2u}{d\theta^2}+u = \frac{P}{h^2u^2}$ | Ellipse speed: $v^2 = \mu\left(\frac{2}{r}-\frac{1}{a}\right)$, $T = \frac{2\pi a^{3/2}}{\sqrt{\mu}}$ |

---

## 2. See X → Do Y (10-Sec Triggers)

| Question Trigger (If you see...) | Instant Move (Shortcut / Rule) | Tag |
|---|---|---|
| **Two equal distances at speeds $u, v$** | Use Harmonic Mean $v_{\text{avg}} = \frac{2uv}{u+v}$ (round-trip avg velocity $= 0$) | `#10sec` |
| Speed in $\text{km/h}$ / Stopping distance ($v=0$) | $\text{m/s} = \text{km/h} \times \frac{5}{18}$; Stopping distance $s = \frac{-u^2}{2a}$ | `#10sec` |
| Distances $s_n$ and $s_m$ in $n^{\text{th}}$ & $m^{\text{th}}$ sec | $a = \frac{s_n - s_m}{n - m}$ directly | `#10sec` |
| Dropped from rest ($u=0, g=10$) | $h = 5t^2$, half-height time $t = \frac{T_0}{\sqrt{2}}$, cross-planet $H_1 g_1 = H_2 g_2$ | `#10sec` |
| Bullet / stopping under force $F$ | $x = \frac{mu^2}{2F}$, $F_{\text{wall}} = \frac{-mu^2}{2s}$, $1\text{ N} = 10^5\text{ dynes}$ | `#high-yield` |
| $t = \alpha x^2 + \beta x$ or $v^2 = A + 2bx$ | $a = -2\alpha v^3$ (quadratic $t$); $a = b$ (linear $v^2$) | `#10sec` |
| SHM $0 \to a/2$ vs. $a/2 \to a$ / 2-point speeds | $t_1 = \frac{T}{12}$, $t_2 = \frac{T}{6} = 2t_1$; $\mu = \frac{v_1^2 - v_2^2}{x_2^2 - x_1^2}$ | `#10sec` |
| Platonic solids / Projectile $R$ vs. $H$ | $V - E + F = 2$ (5 solids); $R\tan\theta = 4H$, $H = R_{\max}/4$ | `#10sec` |
| Rough table ($\mu'$) + hanging mass $m_1$ | $f = \frac{m_1 - \mu' m_2}{m_1 + m_2}g$, $T = \frac{m_1 m_2(1 + \mu')}{m_1 + m_2}g$ | `#high-yield` |
| Any frictionless pulley-string system | $a = \frac{\text{Net Driving Force}}{\text{Total Mass}}$, then $T = m_2(g \mp a)$ | `#10sec` |
| Last 1 sec of upward throw | Distance $= \frac{g}{2}$ (independent of $u$) | `#10sec` |
| Projectile $H$ vs. $R$ or $T$ | $\frac{H}{R} = \frac{\tan\alpha}{4}$; $H = \frac{gT^2}{8}$; complementary $\alpha$: $H_1 H_2 = \frac{R^2}{16}$ | `#10sec` |
| Vertical elastic string SHM period | Use $T = 2\pi\sqrt{\frac{e}{g}}$ directly from static extension $e$ | `#10sec` |
| Particle sliding off top of smooth sphere | Leaves at $\cos\theta = \frac{2}{3}$ (drop $h = \frac{r}{3}$) | `#10sec` |

---

## 3. Trap & Edge-Case Checklist

| Common Trap | Correct Rule | Quick Check |
|---|---|---|
| Thrust on Atwood pulley $= T$ | String pulls down on both sides $\Rightarrow$ thrust $= 2T$ | $2T = \frac{4m_1 m_2}{m_1 + m_2}g$ |
| Elastic string pushing when compressed | Elastic string only pulls ($x > 0$); goes slack if $x \le 0$ | Unlike a spring, no compression force |
| Using $\sqrt{5gr}$ for a light rod | Rod can support $v_{\text{top}} = 0$, so $u_{\text{bot}} \ge \sqrt{4gr}$ | String needs $\sqrt{5gr}$; rod needs $\sqrt{4gr}$ |

---

## Topics in This Chapter
0. [FT1 — Foundations of Motion & Kinematics (Lecture 1)](./00b-foundations-of-motion-and-kinematics.md)
0b. [FT2 — Equations of Motion & v–t Graph Derivations (Lecture 2)](./00c-equations-of-motion-and-vt-graphs.md)
0c. [FT3 — Motion Under Gravity & Mental Shortcuts (Lecture 3)](./00d-motion-under-gravity-and-shortcuts.md)
0d. [FT4 — Units, Mass/Weight, Newton's Laws, Momentum & Impulse (Lecture 4)](./00e-units-forces-laws-and-momentum.md)
0e. [FT5 — Variable Acceleration & Kinematic Calculus (Lecture 5)](./00f-variable-acceleration-and-calculus.md)
0f. [FT6 — Simple Harmonic Motion (SHM) (Lecture 6)](./00g-simple-harmonic-motion-shm.md)
0g. [FT7 — Projectile Motion & Platonic Solids (Lecture 7)](./00h-projectile-motion-and-platonic-solids.md)
0h. [FT8 — Elastic Strings & Connected Bodies (Lecture 8)](./00i-elastic-strings-and-connected-bodies.md)
1. [01 — Constant Acceleration & Rectilinear Motion](./01-constant-acceleration-and-rectilinear-motion.md)
2. [02 — Variable Acceleration & Curvilinear Motion](./02-variable-acceleration-and-curvilinear-motion.md)
- Diagrams stored in [`./assets/`](./assets/)
