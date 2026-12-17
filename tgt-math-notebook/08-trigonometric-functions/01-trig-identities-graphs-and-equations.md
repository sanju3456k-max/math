# Trigonometric Identities, Graphs & General Equations

> **Chapter:** 08-trigonometric-functions  
> **Tags:** `#high-yield` `#revise` `#10sec`

---

## Quick-Recall Table (See X → Do Y)

| Question Trigger (If you see...) | Instant Move (10-sec Formula / Trick) | Tag |
|---|---|---|
| Convert degrees $\leftrightarrow$ radians | $\text{Radians} = \text{Deg} \times \frac{\pi}{180}$, $\text{Deg} = \text{Rad} \times \frac{180}{\pi}$; $1\text{ rad} \approx 57^\circ 16' 22''$ | `#10sec` |
| Arc length $l$, radius $r$, angle $\theta$ | $l = r\theta$ ($\theta$ **must** be in radians) | `#10sec` |
| $\sin(90^\circ \pm \theta)$, $\cos(180^\circ - \theta)$, etc. | $90^\circ, 270^\circ$: flip co-function; $180^\circ, 360^\circ$: keep same; sign by ASTC | `#10sec` |
| $a\cos x + b\sin x$ max / min value | Max $= \sqrt{a^2+b^2}$, Min $= -\sqrt{a^2+b^2}$ | `#10sec` |
| $\sin\theta = \sin\alpha$ | $\theta = n\pi + (-1)^n \alpha$, $n \in \mathbb{Z}$ | `#10sec` |
| $\cos\theta = \cos\alpha$ | $\theta = 2n\pi \pm \alpha$, $n \in \mathbb{Z}$ | `#10sec` |
| $\tan\theta = \tan\alpha$ | $\theta = n\pi + \alpha$, $n \in \mathbb{Z}$ | `#10sec` |
| $\sin^2\theta = \sin^2\alpha$ (or $\cos^2, \tan^2$) | $\theta = n\pi \pm \alpha$, $n \in \mathbb{Z}$ | `#10sec` |

---

## 1.1 Angles, Radians & Degrees

An **angle** is the measure of rotation of a ray from its initial side to its terminal side.
- **Positive angle:** Anticlockwise rotation.
- **Negative angle:** Clockwise rotation.

| Unit | Definition | Conversion Formula |
|---|---|---|
| **Degree ($^\circ$)** | $1$ full revolution $= 360^\circ$; $1^\circ = 60'$; $1' = 60''$ | $\text{Degrees} = \text{Radians} \times \frac{180}{\pi}$ |
| **Radian ($\text{rad}$)** | Angle subtended at centre of circle of radius $r$ by arc of length $l = r$ | $\text{Radians} = \text{Degrees} \times \frac{\pi}{180}$ |
| **Arc–Angle Relation** | For radius $r$ and arc length $l$ | $\theta = \frac{l}{r}$ (in radians); Sector area $= \frac{1}{2}r^2\theta$ |

**Common Values:** $30^\circ = \frac{\pi}{6}$, $45^\circ = \frac{\pi}{4}$, $60^\circ = \frac{\pi}{3}$, $90^\circ = \frac{\pi}{2}$, $180^\circ = \pi$, $270^\circ = \frac{3\pi}{2}$, $360^\circ = 2\pi$.

---

## 1.2 Unit Circle, Pythagorean Identities & ASTC Signs

On the **unit circle** $x^2 + y^2 = 1$ centred at the origin, if a ray at angle $\theta$ intersects the circle at $P(x, y)$:
- $\cos\theta = x$, $\sin\theta = y$, $\tan\theta = \frac{y}{x}$ ($x \ne 0$).
- Since $x^2 + y^2 = 1$, we get the fundamental identity:
  $$\sin^2 x + \cos^2 x = 1$$
- Dividing by $\cos^2 x$ and $\sin^2 x$ gives:
  $$1 + \tan^2 x = \sec^2 x \qquad 1 + \cot^2 x = \csc^2 x$$

![Unit Circle and ASTC Sign Rule](./assets/01-unit-circle-astc.svg)

### Signs in Quadrants (ASTC: "Add Sugar To Coffee")

| Quadrant | Angle Range | Positive Functions | Negative Functions |
|---|---|---|---|
| **Q1** | $(0, \frac{\pi}{2})$ | **All** (all 6 positive) | None |
| **Q2** | $(\frac{\pi}{2}, \pi)$ | **$\sin, \csc$** | $\cos, \sec, \tan, \cot$ |
| **Q3** | $(\pi, \frac{3\pi}{2})$ | **$\tan, \cot$** | $\sin, \csc, \cos, \sec$ |
| **Q4** | $(\frac{3\pi}{2}, 2\pi)$ | **$\cos, \sec$** | $\sin, \csc, \tan, \cot$ |

### Negative Angles (Even / Odd Symmetry)
- **Even:** $\cos(-x) = \cos x$, $\sec(-x) = \sec x$.
- **Odd:** $\sin(-x) = -\sin x$, $\csc(-x) = -\csc x$, $\tan(-x) = -\tan x$, $\cot(-x) = -\cot x$.

---

## 1.3 Domain, Range, Period & Graphs of Trigonometric Functions

| Function | Domain | Range | Period | Key Graph Behaviour |
|---|---|---|---|---|
| $\sin x$ | $\mathbb{R}$ | $[-1, 1]$ | $2\pi$ | Passes through $(0,0)$; peaks at $\frac{\pi}{2}$ ($+1$), troughs at $\frac{3\pi}{2}$ ($-1$) |
| $\cos x$ | $\mathbb{R}$ | $[-1, 1]$ | $2\pi$ | Passes through $(0,1)$; zero at $\frac{\pi}{2}, \frac{3\pi}{2}$; symmetric about $y$-axis |
| $\tan x$ | $\mathbb{R} \setminus \\{(2n+1)\frac{\pi}{2}\\}$ | $\mathbb{R}$ | $\pi$ | Strictly increasing on $(-\frac{\pi}{2}, \frac{\pi}{2})$; vertical asymptotes at odd $\frac{\pi}{2}$ |
| $\cot x$ | $\mathbb{R} \setminus \\{n\pi\\}$ | $\mathbb{R}$ | $\pi$ | Strictly decreasing on $(0, \pi)$; vertical asymptotes at $n\pi$ |
| $\sec x$ | $\mathbb{R} \setminus \\{(2n+1)\frac{\pi}{2}\\}$ | $(-\infty,-1] \cup [1,\infty)$ | $2\pi$ | U-shaped branches above $1$ and below $-1$; never in $(-1,1)$ |
| $\csc x$ | $\mathbb{R} \setminus \\{n\pi\\}$ | $(-\infty,-1] \cup [1,\infty)$ | $2\pi$ | U-shaped branches above $1$ and below $-1$; asymptotes at $n\pi$ |

---

## 1.4 Compound, Multiple ($2x, 3x$) & Transformation Identities

### Sum & Difference Formulas ($\sin(x\pm y), \cos(x\pm y), \tan(x\pm y)$)
- $\sin(x + y) = \sin x \cos y + \cos x \sin y$
- $\sin(x - y) = \sin x \cos y - \cos x \sin y$
- $\cos(x + y) = \cos x \cos y - \sin x \sin y$
- $\cos(x - y) = \cos x \cos y + \sin x \sin y$
- $\tan(x \pm y) = \frac{\tan x \pm \tan y}{1 \mp \tan x \tan y}$
- $\sin(x+y)\sin(x-y) = \sin^2 x - \sin^2 y = \cos^2 y - \cos^2 x$
- $\cos(x+y)\cos(x-y) = \cos^2 x - \sin^2 y = \cos^2 y - \sin^2 x$

### Double-Angle ($2x$) & Half-Angle Formulas
- $\sin 2x = 2\sin x \cos x = \frac{2\tan x}{1 + \tan^2 x}$
- $\cos 2x = \cos^2 x - \sin^2 x = 2\cos^2 x - 1 = 1 - 2\sin^2 x = \frac{1 - \tan^2 x}{1 + \tan^2 x}$
- $\tan 2x = \frac{2\tan x}{1 - \tan^2 x}$
- **Power-reduction (very frequent in integration):**
  $$1 + \cos 2x = 2\cos^2 x \qquad 1 - \cos 2x = 2\sin^2 x$$

### Triple-Angle ($3x$) Formulas
- $\sin 3x = 3\sin x - 4\sin^3 x$
- $\cos 3x = 4\cos^3 x - 3\cos x$
- $\tan 3x = \frac{3\tan x - \tan^3 x}{1 - 3\tan^2 x}$

### Sum-to-Product & Product-to-Sum
- $\sin C + \sin D = 2\sin\left(\frac{C+D}{2}\right)\cos\left(\frac{C-D}{2}\right)$
- $\sin C - \sin D = 2\cos\left(\frac{C+D}{2}\right)\sin\left(\frac{C-D}{2}\right)$
- $\cos C + \cos D = 2\cos\left(\frac{C+D}{2}\right)\cos\left(\frac{C-D}{2}\right)$
- $\cos C - \cos D = -2\sin\left(\frac{C+D}{2}\right)\sin\left(\frac{C-D}{2}\right) = 2\sin\left(\frac{C+D}{2}\right)\sin\left(\frac{D-C}{2}\right)$

---

## 1.5 General Solutions of Trigonometric Equations

- **Principal Solution:** Value of $\theta$ in $[0, 2\pi)$ satisfying the equation.
- **General Solution** ($n \in \mathbb{Z}$):

| Equation | General Solution | Special Case ($\text{RHS} = 0$) |
|---|---|---|
| $\sin\theta = \sin\alpha$ | $\theta = n\pi + (-1)^n \alpha$ | $\sin\theta = 0 \Rightarrow \theta = n\pi$ |
| $\cos\theta = \cos\alpha$ | $\theta = 2n\pi \pm \alpha$ | $\cos\theta = 0 \Rightarrow \theta = (2n+1)\frac{\pi}{2}$ |
| $\tan\theta = \tan\alpha$ | $\theta = n\pi + \alpha$ | $\tan\theta = 0 \Rightarrow \theta = n\pi$ |
| $\sin^2\theta = \sin^2\alpha$ (or $\cos^2, \tan^2$) | $\theta = n\pi \pm \alpha$ | — |

### Pattern 1: General Solution of $a\cos\theta + b\sin\theta = c$ `#revise`
- **How to spot it:** Linear combination of $\sin\theta$ and $\cos\theta$.
- **Example Question:** Solve $\sqrt{3}\cos\theta + \sin\theta = \sqrt{2}$.

<details>
<summary>Show Solution & 10-sec Trick</summary>

1. **Fastest Method:** Divide by $\sqrt{a^2+b^2} = \sqrt{3+1} = 2$:
   $$\frac{\sqrt{3}}{2}\cos\theta + \frac{1}{2}\sin\theta = \frac{\sqrt{2}}{2} \implies \cos\left(\theta - \frac{\pi}{6}\right) = \cos\frac{\pi}{4}$$
   Hence $\theta - \frac{\pi}{6} = 2n\pi \pm \frac{\pi}{4} \implies \theta = 2n\pi + \frac{\pi}{6} \pm \frac{\pi}{4}$.
2. **Trap Alert (`#trap`):** No real solution exists if $|c| > \sqrt{a^2+b^2}$!

</details>

---

## Tricks & Shortcuts

### Trick 1: Product of Cosines / Sines in GP `#10sec`
- **Rule:** $\cos\theta \cos 2\theta \cos 2^2\theta \cdots \cos 2^{n-1}\theta = \frac{\sin(2^n\theta)}{2^n \sin\theta}$ (when $\sin\theta \ne 0$). Also $\sin\theta \sin(60^\circ-\theta)\sin(60^\circ+\theta) = \frac{1}{4}\sin 3\theta$ and $\cos\theta \cos(60^\circ-\theta)\cos(60^\circ+\theta) = \frac{1}{4}\cos 3\theta$.
- **Example:** $\cos 20^\circ \cos 40^\circ \cos 80^\circ = \frac{1}{4}\cos(3\times 20^\circ) = \frac{1}{4}\cos 60^\circ = \frac{1}{8}$.
- **Watch Out (`#trap`):** For $\tan\theta \tan(60^\circ-\theta)\tan(60^\circ+\theta)$, there is NO $\frac{1}{4}$ factor — it equals $\tan 3\theta$.

### Trick 2: $\tan A + \tan B + \tan C$ in a Triangle `#10sec`
- **Rule:** If $A + B + C = \pi$ (or $n\pi$), then $\tan A + \tan B + \tan C = \tan A \tan B \tan C$ and $\cot A \cot B + \cot B \cot C + \cot C \cot A = 1$.
- **Example:** In $\triangle ABC$, if $\tan A = 1, \tan B = 2$, then $\tan C = \frac{1+2}{1\cdot 2 - 1} = 3$ (so $1+2+3 = 1\cdot 2\cdot 3 = 6$).
- **Watch Out (`#trap`):** Fails if any angle is $\frac{\pi}{2}$ (where $\tan$ is undefined).

### Trick 3: Instant $\sec\theta + \tan\theta$ Pair `#10sec`
- **Rule:** If $\sec\theta + \tan\theta = k$, then $\sec\theta - \tan\theta = \frac{1}{k}$, so $\sec\theta = \frac{k + 1/k}{2}$ and $\tan\theta = \frac{k - 1/k}{2}$. Same holds for $\csc\theta \pm \cot\theta$.
- **Example:** If $\sec\theta + \tan\theta = 3$, then $\sec\theta - \tan\theta = \frac{1}{3} \implies \sec\theta = \frac{5}{3}, \tan\theta = \frac{4}{3}$.
- **Watch Out (`#trap`):** Check the sign of $k$ to identify the quadrant of $\theta$.
