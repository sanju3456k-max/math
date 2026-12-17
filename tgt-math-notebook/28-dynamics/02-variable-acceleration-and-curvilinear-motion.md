# 02 — Variable Acceleration & Curvilinear Motion

> **Chapter:** 28-dynamics  
> **Tags:** `#high-yield` `#revise`

---

## Quick-Recall Table (See X → Do Y)

| Question Trigger (If you see...) | Instant Move (10-sec Formula / Trick) | Tag |
|---|---|---|
| Acceleration given as $a(t)$, $a(x)$, or $a(v)$ | Use $a = \frac{dv}{dt} = v\frac{dv}{dx}$ and integrate | `#10sec` |
| SHM equation $\ddot{x} + \omega^2 x = 0$ | $T = \frac{2\pi}{\omega}$, $v^2 = \omega^2(A^2 - x^2)$, $v_{\max} = \omega A$ | `#high-yield` |
| Elastic string of natural length $l_0$, modulus $\lambda$ | Tension $T = \frac{\lambda x}{l_0}$; Energy $U = \frac{\lambda x^2}{2l_0}$ | `#10sec` |
| Projectile Range $R$, Height $H$, Flight $T$ | $R = \frac{u^2\sin 2\alpha}{g}$, $H = \frac{u^2\sin^2\alpha}{2g}$, $T = \frac{2u\sin\alpha}{g}$ | `#high-yield` |
| Vertical circle complete-loop condition | $v_{\text{bottom}} \ge \sqrt{5gr}$, $v_{\text{mid}} \ge \sqrt{3gr}$, $v_{\text{top}} \ge \sqrt{gr}$ | `#high-yield` |
| Central force $F(r)$ orbit | $h = r^2\dot{\theta} = \text{const}$ (areal velocity $\frac{1}{2}h$); $\frac{d^2 u}{d\theta^2} + u = \frac{F(1/u)}{mh^2 u^2}$ | `#high-yield` |

---

## 2.1 Variable Acceleration & Simple Harmonic Motion (SHM)

![SHM Oscillation](./assets/04-shm-oscillation.svg)

| Concept | Formula / Relation | Key Values |
|---|---|---|
| **Variable Acceleration Forms** | $a = \frac{dv}{dt} = \frac{d^2x}{dt^2} = v\frac{dv}{dx}$ | Integrate $v\,dv = a(x)\,dx$ when $a$ is a function of $x$ |
| **SHM Differential Equation** | $\frac{d^2x}{dt^2} = -\omega^2 x$ | Displacement $x = A\sin(\omega t + \phi)$ or $A\cos(\omega t + \phi)$ |
| **Velocity in SHM** | $v = \pm\omega\sqrt{A^2 - x^2}$ | At mean ($x=0$): $v_{\max} = \omega A$; at extremes ($x=\pm A$): $v = 0$ |
| **Acceleration in SHM** | $a = -\omega^2 x$ | At mean ($x=0$): $a = 0$; at extremes ($x=\pm A$): $|a|_{\max} = \omega^2 A$ |
| **Time Period & Frequency** | $T = \frac{2\pi}{\omega}$, $\;f = \frac{1}{T} = \frac{\omega}{2\pi}$ | Independent of amplitude $A$ |
| **Simple Pendulum (small $\theta$)** | $T = 2\pi\sqrt{\frac{l}{g}}$ | Seconds pendulum ($T = 2\text{ s}$): $l \approx 0.994\text{ m}$ |

---

## 2.2 Elastic String (Hooke's Law & Oscillations)

| Concept | Formula | Key Property |
|---|---|---|
| **Hooke's Law (Modulus $\lambda$, natural length $l_0$)** | $T = \frac{\lambda x}{l_0} = kx$ ($k = \frac{\lambda}{l_0}$) | Only holds in **tension** ($x > 0$); goes slack if $x \le 0$ |
| **Elastic Potential Energy** | $W = \frac{\lambda x^2}{2l_0} = \frac{1}{2}Tx$ | Work done stretching from $x_1$ to $x_2$: $\frac{\lambda(x_2^2 - x_1^2)}{2l_0}$ |
| **Vertical Equilibrium Extension ($e$)** | $mg = \frac{\lambda e}{l_0} \implies e = \frac{mgl_0}{\lambda}$ | Period of vertical SHM: $T = 2\pi\sqrt{\frac{ml_0}{\lambda}} = 2\pi\sqrt{\frac{e}{g}}$ |

---

## 2.3 Curvilinear Motion in a Plane

| Coordinate System | Velocity Components | Acceleration Components |
|---|---|---|
| **Cartesian $(x, y)$** | $v_x = \dot{x}$, $\;v_y = \dot{y}$ | $a_x = \ddot{x}$, $\;a_y = \ddot{y}$ |
| **Tangential & Normal $(\hat{t}, \hat{n})$** | $v = \dot{s}$ (along tangent) | $a_t = \ddot{s} = v\frac{dv}{ds}$, $\;a_n = \frac{v^2}{\rho}$ ($\rho$ = radius of curvature) |
| **Polar $(r, \theta)$** | $v_r = \dot{r}$, $\;v_\theta = r\dot{\theta}$ | $a_r = \ddot{r} - r\dot{\theta}^2$, $\;a_\theta = r\ddot{\theta} + 2\dot{r}\dot{\theta} = \frac{1}{r}\frac{d}{dt}(r^2\dot{\theta})$ |

---

## 2.4 Projectile Motion

![Projectile Motion](./assets/05-projectile-motion.svg)

| Parameter (Launch speed $u$ at angle $\alpha$) | Formula | Key Property |
|---|---|---|
| **Equation of Trajectory** | $y = x\tan\alpha - \frac{gx^2}{2u^2\cos^2\alpha}$ | Always a **parabola** |
| **Time of Flight ($T$)** | $T = \frac{2u\sin\alpha}{g}$ | $t_{\text{up}} = t_{\text{down}} = \frac{u\sin\alpha}{g}$ |
| **Maximum Height ($H$)** | $H = \frac{u^2\sin^2\alpha}{2g}$ | Speed at highest point $= u\cos\alpha$ (horizontal only) |
| **Horizontal Range ($R$)** | $R = \frac{u^2\sin 2\alpha}{g}$ | Max range $R_{\max} = \frac{u^2}{g}$ at $\alpha = 45^\circ$ |
| **Equal Range Angles** | $\alpha$ and $(90^\circ - \alpha)$ | Same $R$ for complementary angles; $H_1 H_2 = \frac{R^2}{16}$ |
| **Range on Inclined Plane ($\beta$)** | $R = \frac{u^2}{g\cos^2\beta}[\sin(2\alpha - \beta) - \sin\beta]$ | Max range up plane: $\frac{u^2}{g(1 + \sin\beta)}$ at $\alpha = \frac{\pi}{4} + \frac{\beta}{2}$ |

---

## 2.5 Motion in a Circle

![Circular and Vertical Circle](./assets/06-circular-and-vertical-circle.svg)

| Type of Circular Motion | Radial / Centripetal | Tangential / Tension | Critical Condition |
|---|---|---|---|
| **Uniform Circular Motion** | $a_r = \frac{v^2}{r} = \omega^2 r$ | $a_t = 0$ (constant speed) | $v = \omega r$ |
| **Non-Uniform Circular Motion** | $a_r = \frac{v^2}{r}$ | $a_t = r\alpha = \frac{dv}{dt}$ | Net $a = \sqrt{a_r^2 + a_t^2}$ |
| **Vertical Circle (String, radius $r$)** | $T - mg\cos\theta = \frac{mv^2}{r}$ | $v^2 = u^2 - 2gr(1 - \cos\theta)$ | Loop complete iff $u \ge \sqrt{5gr}$ |
| **Vertical Circle (Light Rod)** | Rod can push or pull | Same energy equation | Loop complete iff $u \ge \sqrt{4gr}$ ($v_{\text{top}} \ge 0$) |

---

## 2.6 Motion Under Constraints

| Constraint Case (Smooth surface / curve) | Governing Equation | Leaving / Separation Condition |
|---|---|---|
| **Particle sliding outside smooth sphere ($r$)** | $mg\cos\theta - R = \frac{mv^2}{r}$ | Leaves sphere when **$R = 0$**; if started from top ($u=0$), leaves at $\cos\theta = \frac{2}{3}$ ($h = \frac{r}{3}$ below top) |
| **Particle inside smooth vertical circle** | $R - mg\cos\theta = \frac{mv^2}{r}$ | Same critical speeds as string ($\sqrt{5gr}$ at bottom); oscillates if $u \le \sqrt{2gr}$ |
| **Conical Pendulum (length $l$, half-angle $\theta$)** | $T\sin\theta = m\omega^2(l\sin\theta)$, $\;T\cos\theta = mg$ | Time period $T_p = 2\pi\sqrt{\frac{l\cos\theta}{g}}$ |

---

## 2.7 Central Force Motion

| Concept | Formula / Law | Key Result |
|---|---|---|
| **Transverse Acceleration ($a_\theta = 0$)** | $\frac{1}{r}\frac{d}{dt}(r^2\dot{\theta}) = 0 \implies r^2\dot{\theta} = h$ (const) | **Kepler's 2nd Law:** Areal velocity $\frac{dA}{dt} = \frac{h}{2} = \text{const}$ |
| **Differential Equation of Orbit ($u = 1/r$)** | $\frac{d^2 u}{d\theta^2} + u = \frac{P}{h^2 u^2}$ ($P = F/m$ inward) | Also in pedal $(p, r)$ form: $P = \frac{h^2}{p^3}\frac{dp}{dr}$ |
| **Inverse-Square Law ($P = \mu / r^2 = \mu u^2$)** | $\frac{d^2 u}{d\theta^2} + u = \frac{\mu}{h^2}$ | Conic section $lu = 1 + e\cos\theta$: $e<1$ Ellipse, $e=1$ Parabola, $e>1$ Hyperbola |
| **Speed in Central Orbit** | $v^2 = h^2\left[u^2 + \left(\frac{du}{d\theta}\right)^2\right] = \frac{h^2}{p^2}$ | For ellipse ($a, b$): $v^2 = \mu\left(\frac{2}{r} - \frac{1}{a}\right)$, $T = \frac{2\pi a^{3/2}}{\sqrt{\mu}}$ |

### Pattern 1: Inverse-Square Orbit Speed & Period `#high-yield` `#revise`
- **How to spot it:** Central force $F \propto 1/r^2$ asking for orbit shape, speed at aphelion/perihelion, or time period.
- **Example Question:** A particle moves in an ellipse of semi-major axis $a$ under central acceleration $\mu/r^2$. Find its speed at distance $r$.

<details>
<summary>Show Solution & 10-sec Trick</summary>

1. **Fastest Method:** Use the vis-viva formula $v^2 = \mu\left(\frac{2}{r} - \frac{1}{a}\right)$ directly; at $r = a$, $v = \sqrt{\mu/a}$.
2. **Trap Alert (`#trap`):** For a **hyperbola**, the sign flips to $v^2 = \mu\left(\frac{2}{r} + \frac{1}{a}\right)$; for a **parabola**, $v^2 = \frac{2\mu}{r}$.

</details>

---

## Tricks & Shortcuts

### Trick 1: Projectile $R$–$H$–$T$ Ratio Shortcuts `#10sec` `#high-yield`
- **Rule:** Keep these 3 instant identities ready for projectile MCQs:
  1. $\frac{H}{R} = \frac{\tan\alpha}{4} \implies \text{when } R = 4H,\; \alpha = 45^\circ$.
  2. $R = \frac{gT^2}{2\tan\alpha}$ and $H = \frac{gT^2}{8}$ (height depends **only** on time of flight $T$!).
  3. At complementary angles $\alpha$ and $90^\circ-\alpha$: $R_1 = R_2 = R$, $\;T_1 T_2 = \frac{2R}{g}$, and $H_1 H_2 = \frac{R^2}{16}$.
- **Example:** If $H = \frac{R}{2}$, then $\frac{H}{R} = \frac{1}{2} = \frac{\tan\alpha}{4} \implies \tan\alpha = 2$.

### Trick 2: Vertical Elastic String SHM Period `#10sec`
- **Rule:** If a mass $m$ hangs in equilibrium stretching an elastic string by $e$, its vertical oscillation period is **identical** to a simple pendulum of length $e$:
  $$T = 2\pi\sqrt{\frac{e}{g}}$$
- **Example:** A mass stretches an elastic string by $e = 0.4\text{ m}$ at equilibrium ($g = 10\text{ m/s}^2$). Period $= 2\pi\sqrt{0.4/10} = 0.4\pi\text{ s}$ (no need for $\lambda$ or $l_0$!).

### Trick 3: Sphere Separation Angle $\cos\theta = 2/3$ `#10sec` `#trap`
- **Rule:** A particle sliding from rest from the **top** of a smooth sphere of radius $r$ **always** loses contact at $\cos\theta = \frac{2}{3}$ (vertical drop $h = \frac{r}{3}$), **independent of mass $m$ and radius $r$**.
- **Example:** Even if $r = 12\text{ m}$, it leaves the sphere at $h = \frac{12}{3} = 4\text{ m}$ below the top!
