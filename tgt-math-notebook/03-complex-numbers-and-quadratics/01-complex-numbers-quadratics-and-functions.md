# 01 — Complex Numbers, Quadratics & Elementary Functions

> **Chapter:** 03-complex-numbers-and-quadratics  
> **Tags:** `#high-yield` `#revise`

---

## Quick-Recall Table (See X → Do Y)

| Question Trigger (If you see...) | Instant Move (10-sec Formula / Trick) | Tag |
|---|---|---|
| Powers of $i$: $i^n$ | Divide $n$ by $4$, keep remainder $r$: $i^0=1, i^1=i, i^2=-1, i^3=-i$ | `#10sec` |
| Sum of 4 consecutive powers of $i$ | $i^n + i^{n+1} + i^{n+2} + i^{n+3} = 0$ always | `#10sec` |
| Modulus of quotient $\left\|\frac{z_1}{z_2}\right\|$ | $\frac{\|z_1\|}{\|z_2\|}$ (never rationalize first!) | `#10sec` |
| Cube roots of unity ($1, \omega, \omega^2$) | $1 + \omega + \omega^2 = 0$ and $\omega^3 = 1$ | `#high-yield` |
| Square root of $a + ib$ | $\pm\left(\sqrt{\frac{r+a}{2}} + i\text{sgn}(b)\sqrt{\frac{r-a}{2}}\right)$, where $r = \sqrt{a^2+b^2}$ | `#high-yield` |
| Roots of $ax^2 + bx + c = 0$ | Sum $\alpha + \beta = -b/a$, Product $\alpha\beta = c/a$, $D = b^2 - 4ac$ | `#10sec` |
| De Moivre's Theorem | $(\cos\theta + i\sin\theta)^n = \cos(n\theta) + i\sin(n\theta)$ | `#10sec` |
| $\cos(iz)$ or $\sin(iz)$ | $\cos(iz) = \cosh z$; $\sin(iz) = i\sinh z$ | `#high-yield` |

---

## 1.1 Algebraic Properties of Complex Numbers

A complex number is $z = x + iy$ where $x = \text{Re}(z) \in \mathbb{R}$, $y = \text{Im}(z) \in \mathbb{R}$, and $i = \sqrt{-1}$ ($i^2 = -1$).

- **Equality:** $a + ib = c + id \iff a = c$ and $b = d$. *(Inequalities like $z_1 > z_2$ are NOT defined in $\mathbb{C}$.)*
- **Conjugate ($\bar{z}$):** If $z = x + iy$, then $\bar{z} = x - iy$.
  - $z + \bar{z} = 2\text{Re}(z)$, $z - \bar{z} = 2i\,\text{Im}(z)$
  - $z$ is purely real $\iff z = \bar{z}$; $z$ is purely imaginary $\iff z = -\bar{z}$.
  - $\overline{z_1 \pm z_2} = \bar{z}_1 \pm \bar{z}_2$, $\overline{z_1 z_2} = \bar{z}_1 \bar{z}_2$, $\overline{(z_1/z_2)} = \bar{z}_1 / \bar{z}_2$.
- **Modulus ($|z|$):** $|z| = \sqrt{x^2 + y^2} \ge 0$.
  - **$z\bar{z} = |z|^2$** (gives multiplicative inverse: $z^{-1} = \frac{\bar{z}}{|z|^2}$).
  - $|z_1 z_2| = |z_1||z_2|$, $\left|\frac{z_1}{z_2}\right| = \frac{|z_1|}{|z_2|}$ ($z_2 \ne 0$).
  - **Triangle Inequality:** $||z_1| - |z_2|| \le |z_1 + z_2| \le |z_1| + |z_2|$.

---

## 1.2 Argand Plane, Polar Form & Euler's Formula

Every complex number $z = x + iy$ corresponds to a point $P(x, y)$ in the **Argand (complex) plane**.

![Argand Plane and Polar Form](./assets/01-argand-polar-plane.svg)

- **Polar Form:** $z = r(\cos\theta + i\sin\theta) = r\,\text{cis}\,\theta$, where $r = |z| = \sqrt{x^2 + y^2}$ and $\theta = \arg(z)$.
- **Euler's Form:** $e^{i\theta} = \cos\theta + i\sin\theta$, so $z = r e^{i\theta}$.
- **Principal Argument ($\text{Arg}(z) \in (-\pi, \pi]$):** Let $\alpha = \tan^{-1}\left|\frac{y}{x}\right| \in (0, \pi/2)$.

| Quadrant of $z = x + iy$ | Sign of $(x, y)$ | Principal Argument $\theta = \text{Arg}(z)$ |
|---|---|---|
| **Quadrant I** | $(+, +)$ | $\alpha$ |
| **Quadrant II** | $(-, +)$ | $\pi - \alpha$ |
| **Quadrant III** | $(-, -)$ | $-(\pi - \alpha) = \alpha - \pi$ |
| **Quadrant IV** | $(+, -)$ | $-\alpha$ |

- **Argument Properties:** $\arg(z_1 z_2) = \arg(z_1) + \arg(z_2) + 2k\pi$, $\arg(z_1/z_2) = \arg(z_1) - \arg(z_2) + 2k\pi$, $\arg(\bar{z}) = -\arg(z)$.

---

## 1.3 Square Root of a Complex Number & Cube Roots of Unity

**Square Root of $z = a + ib$:**
Let $r = |z| = \sqrt{a^2 + b^2}$. Then:
$$\sqrt{a + ib} = \pm \left( \sqrt{\frac{r + a}{2}} + i \cdot \text{sgn}(b) \sqrt{\frac{r - a}{2}} \right)$$
where $\text{sgn}(b) = +1$ if $b > 0$ and $-1$ if $b < 0$.

**Cube Roots of Unity ($z^3 = 1$):**
The three roots are $1, \omega, \omega^2$, where:
$$\omega = \frac{-1 + i\sqrt{3}}{2} = e^{i 2\pi/3}, \qquad \omega^2 = \frac{-1 - i\sqrt{3}}{2} = e^{i 4\pi/3} = \bar{\omega}$$
- **Core Identities:**
  1. $1 + \omega + \omega^2 = 0$
  2. $\omega^3 = 1$ (so $\omega^{3k} = 1$, $\omega^{3k+1} = \omega$, $\omega^{3k+2} = \omega^2$)
  3. $1 + \omega^n + \omega^{2n} = \begin{cases} 3 & \text{if } 3 \mid n \\ 0 & \text{if } 3 \nmid n \end{cases}$
  4. $x^2 + x + 1 = (x - \omega)(x - \omega^2)$ and $a^3 + b^3 + c^3 - 3abc = (a+b+c)(a+b\omega+c\omega^2)(a+b\omega^2+c\omega)$.

---

## 1.4 Fundamental Theorem of Algebra & Quadratic Equations in $\mathbb{C}$

- **Fundamental Theorem of Algebra (FTA):** Every non-constant polynomial $P(z)$ of degree $n \ge 1$ with complex coefficients has **at least one root in $\mathbb{C}$**, and hence **exactly $n$ roots in $\mathbb{C}$** (counted with multiplicity).
- **Conjugate Root Theorem:** If $P(z)$ has **real coefficients**, non-real roots occur in **conjugate pairs** ($\alpha + i\beta$ and $\alpha - i\beta$).

**Quadratic Equation $az^2 + bz + c = 0$ ($a \ne 0$):**
- **Roots:** $z = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$.
- **Vieta's Formulas:** $\alpha + \beta = -\frac{b}{a}$, $\alpha\beta = \frac{c}{a}$, $|\alpha - \beta| = \frac{\sqrt{|D|}}{|a|}$.
- **Nature of Roots (when $a, b, c \in \mathbb{R}$):**
  - $D > 0$: Two distinct real roots.
  - $D = 0$: Equal real roots ($-b/2a$).
  - $D < 0$: Two complex conjugate roots.

---

## 1.5 Power Series, Exponential, Trigonometric & Hyperbolic Functions

For any $z \in \mathbb{C}$, the elementary functions are defined via convergent power series (radius of convergence $R = \infty$):

| Function | Power Series / Definition | Key Properties |
|---|---|---|
| **Exponential** | $e^z = \sum_{n=0}^\infty \frac{z^n}{n!} = 1 + z + \frac{z^2}{2!} + \dots$ | $e^{z_1+z_2} = e^{z_1}e^{z_2}$; periodic with period **$2\pi i$**; $e^z \ne 0$ |
| **Sine** | $\sin z = \frac{e^{iz} - e^{-iz}}{2i} = \sum_{n=0}^\infty (-1)^n \frac{z^{2n+1}}{(2n+1)!}$ | Odd function; **unbounded** on $\mathbb{C}$! |
| **Cosine** | $\cos z = \frac{e^{iz} + e^{-iz}}{2} = \sum_{n=0}^\infty (-1)^n \frac{z^{2n}}{(2n)!}$ | Even function; $\sin^2 z + \cos^2 z = 1$ holds in $\mathbb{C}$ |
| **Hyperbolic Sine** | $\sinh z = \frac{e^z - e^{-z}}{2} = \sum_{n=0}^\infty \frac{z^{2n+1}}{(2n+1)!}$ | $\sinh(iz) = i\sin z$; $\sin(iz) = i\sinh z$ |
| **Hyperbolic Cosine** | $\cosh z = \frac{e^z + e^{-z}}{2} = \sum_{n=0}^\infty \frac{z^{2n}}{(2n)!}$ | $\cosh(iz) = \cos z$; $\cos(iz) = \cosh z$ |

- **Hyperbolic Identity:** $\cosh^2 z - \sinh^2 z = 1$ *(note the minus sign!)*.
- **Complex $\sin(x+iy)$ & $\cos(x+iy)$:**
  - $\sin(x + iy) = \sin x \cosh y + i \cos x \sinh y$
  - $\cos(x + iy) = \cos x \cosh y - i \sin x \sinh y$

---

## Tricks & Shortcuts

### Trick 1: Instant Square Root of $a + ib$ Without Algebra
- **Rule:** Compute $r = \sqrt{a^2 + b^2}$. Then real part is $\sqrt{(r+a)/2}$ and imaginary part is $\sqrt{(r-a)/2}$ with the same sign as $b$.
- **Example:** Find $\sqrt{3 + 4i}$. Here $r = \sqrt{3^2 + 4^2} = 5$. Real part $= \sqrt{(5+3)/2} = 2$; Imag part $= \sqrt{(5-3)/2} = 1$. Since $b = +4 > 0$, answer is **$\pm(2 + i)$**.

### Trick 2: Powers of $\frac{1+i}{1-i}$ and $\frac{1-i}{1+i}$
- **Rule:** Memorize $\frac{1+i}{1-i} = i$ and $\frac{1-i}{1+i} = -i$. Also $(1+i)^2 = 2i$ and $(1-i)^2 = -2i$.
- **Example:** $\left(\frac{1+i}{1-i}\right)^{100} = i^{100} = (i^4)^{25} = 1$.

### Trick 3: Evaluating Expressions with $\omega$ (Cube Root of Unity)
- **Rule:** Replace $\omega^3 \to 1$ and $1 + \omega \to -\omega^2$ (or $1 + \omega^2 \to -\omega$, $\omega + \omega^2 \to -1$) to collapse sums to a single term before raising to powers.
- **Example:** $(1 + \omega - \omega^2)^6 = (-\omega^2 - \omega^2)^6 = (-2\omega^2)^6 = 64\,\omega^{12} = 64(1) = 64$.
