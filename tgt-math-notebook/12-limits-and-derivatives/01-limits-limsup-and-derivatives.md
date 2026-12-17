# Limits, $\limsup$/$\liminf$, and Derivatives

> **Chapter:** `12-limits-and-derivatives`  
> **Tags:** `#high-yield` `#calculus` `#10sec`

---

## Quick-Recall Table (See X → Do Y)

| Question Trigger (If you see...) | Instant Move (10-sec Formula / Trick) | Tag |
|---|---|---|
| $\frac{0}{0}$ or $\frac{\infty}{\infty}$ form | Apply **L'Hôpital's Rule**: differentiate numerator & denominator separately | `#10sec` |
| $\lim_{x\to 0} \frac{\sin ax}{bx}$, $\frac{\tan ax}{bx}$, $\frac{e^{ax}-1}{bx}$ | Answer is immediately $\frac{a}{b}$ | `#10sec` |
| $\lim_{x\to 0} (1 + ax)^{b/x}$ or $1^\infty$ form | Answer $= e^{ab}$; general $1^\infty$: $\exp\big(\lim g(x)(f(x)-1)\big)$ | `#10sec` |
| $\lim_{x\to a} \frac{x^n - a^n}{x - a}$ | Directly equals $n a^{n-1}$ | `#10sec` |
| Bounded oscillating sequence (e.g., $(-1)^n + \frac{1}{n}$) | $\limsup = \max$ limit point; $\liminf = \min$ limit point | `#high-yield` |
| Derivative of $\frac{f(x)}{g(x)}$ | Quotient rule: $\frac{g f' - f g'}{g^2}$ ("Lo d-Hi minus Hi d-Lo over Lo-Lo") | `#10sec` |

---

## 1.1 Intuitive Idea of a Limit & Existence

A limit $\lim_{x \to a} f(x) = L$ means: as $x$ gets arbitrarily close to $a$ (from both left and right, without necessarily equaling $a$), $f(x)$ gets arbitrarily close to $L$.

- **Left-Hand Limit (LHL):** $\lim_{x \to a^-} f(x) = \lim_{h \to 0} f(a - h)$
- **Right-Hand Limit (RHL):** $\lim_{x \to a^+} f(x) = \lim_{h \to 0} f(a + h)$
- **Existence Criterion:** $\lim_{x \to a} f(x)$ exists $\iff \text{LHL} = \text{RHL} = \text{finite number}$.

### Standard Limits Reference

| Limit Expression | Value | Condition / Note |
|---|---|---|
| $\lim_{x \to 0} \frac{\sin x}{x}$ | $1$ | $x$ in **radians** |
| $\lim_{x \to 0} \frac{\tan x}{x}$ | $1$ | Also $\lim_{x \to 0} \frac{\arcsin x}{x} = \lim_{x \to 0} \frac{\arctan x}{x} = 1$ |
| $\lim_{x \to 0} \frac{1 - \cos x}{x^2}$ | $\frac{1}{2}$ | General: $\lim_{x \to 0} \frac{1 - \cos ax}{x^2} = \frac{a^2}{2}$ |
| $\lim_{x \to a} \frac{x^n - a^n}{x - a}$ | $n a^{n-1}$ | Valid for all $n \in \mathbb{R}$, $a > 0$ |
| $\lim_{x \to 0} \frac{a^x - 1}{x}$ | $\ln a$ | For $a = e$: $\lim_{x \to 0} \frac{e^x - 1}{x} = 1$ |
| $\lim_{x \to 0} \frac{\ln(1 + x)}{x}$ | $1$ | Equivalent to $\lim_{x \to 0} (1 + x)^{1/x} = e$ |
| $\lim_{x \to \infty} \left(1 + \frac{a}{x}\right)^{bx}$ | $e^{ab}$ | Classic $1^\infty$ indeterminate form |

### 7 Indeterminate Forms
$$\frac{0}{0}, \quad \frac{\infty}{\infty}, \quad 0 \times \infty, \quad \infty - \infty, \quad 1^\infty, \quad 0^0, \quad \infty^0$$
- **Algebraic strategy:** Factorize, rationalize, or divide by the highest power of $x$ (for $x \to \infty$).
- **Sandwich (Squeeze) Theorem:** If $g(x) \le f(x) \le h(x)$ near $a$ and $\lim_{x \to a} g(x) = \lim_{x \to a} h(x) = L$, then $\lim_{x \to a} f(x) = L$.

---

## 1.2 Limit Superior ($\limsup$) and Limit Inferior ($\liminf$)

For any bounded sequence $\\{a_n\\}$:
- **Limit Superior ($\limsup_{n \to \infty} a_n$):** The **greatest** subsequential limit (or $\lim_{n \to \infty} \sup_{k \ge n} a_k$).
- **Limit Inferior ($\liminf_{n \to \infty} a_n$):** The **smallest** subsequential limit (or $\lim_{n \to \infty} \inf_{k \ge n} a_k$).

### Key Properties of $\limsup$ and $\liminf$

| Property | Mathematical Statement |
|---|---|
| Ordering | $\liminf_{n \to \infty} a_n \le \limsup_{n \to \infty} a_n$ always |
| Convergence criterion | $\lim_{n \to \infty} a_n = L \iff \liminf a_n = \limsup a_n = L$ |
| Negation | $\limsup (-a_n) = -\liminf a_n$ |
| Subadditivity / Superadditivity | $\liminf a_n + \liminf b_n \le \liminf (a_n + b_n) \le \limsup (a_n + b_n) \le \limsup a_n + \limsup b_n$ |
| Multiplication by $c > 0$ | $\limsup (c \, a_n) = c \limsup a_n$ |

**Example:** Let $a_n = (-1)^n \left(1 + \frac{1}{n}\right)$.
- Even subsequence $a_{2k} = 1 + \frac{1}{2k} \to 1$.
- Odd subsequence $a_{2k+1} = -\left(1 + \frac{1}{2k+1}\right) \to -1$.
- Thus $\limsup a_n = 1$ and $\liminf a_n = -1$. Since $\limsup \ne \liminf$, $\\{a_n\\}$ diverges.

---

## 1.3 Derivative as Rate of Change & Slope of Tangent

The **derivative** of $f(x)$ at $x = a$ (First Principle / Ab-Initio) is:
$$f'(a) = \lim_{h \to 0} \frac{f(a+h) - f(a)}{h}$$

- **Physical Meaning:** Instantaneous rate of change of $y = f(x)$ with respect to $x$ (e.g., velocity $v = \frac{ds}{dt}$).
- **Geometric Meaning:** Slope of the tangent line to the curve $y = f(x)$ at $(a, f(a))$.
- **Left & Right Derivatives:**
  $$L f'(a) = \lim_{h \to 0^-} \frac{f(a+h)-f(a)}{h}, \qquad R f'(a) = \lim_{h \to 0^+} \frac{f(a+h)-f(a)}{h}$$
  $f$ is differentiable at $a \iff L f'(a) = R f'(a) = \text{finite}$.

---

## 1.4 Algebra of Derivatives (Sum, Difference, Product, Quotient Rules)

Let $u = f(x)$ and $v = g(x)$ be differentiable functions:

| Rule | Formula |
|---|---|
| Constant Multiple | $\frac{d}{dx}(c \, u) = c \, u'$ |
| Sum / Difference | $\frac{d}{dx}(u \pm v) = u' \pm v'$ |
| **Product Rule (Leibniz)** | $\frac{d}{dx}(u \cdot v) = u' v + u v'$ |
| **Quotient Rule** | $\frac{d}{dx}\left(\frac{u}{v}\right) = \frac{v u' - u v'}{v^2}, \quad v \ne 0$ |
| Reciprocal Rule | $\frac{d}{dx}\left(\frac{1}{v}\right) = -\frac{v'}{v^2}$ |

---

## 1.5 Derivatives of Polynomial & Trigonometric Functions

| Function $f(x)$ | Derivative $f'(x)$ | Function $f(x)$ | Derivative $f'(x)$ |
|---|---|---|---|
| $c$ (constant) | $0$ | $\sin x$ | $\cos x$ |
| $x^n$ | $n x^{n-1}$ | $\cos x$ | $-\sin x$ |
| $\sqrt{x}$ | $\frac{1}{2\sqrt{x}}$ | $\tan x$ | $\sec^2 x$ |
| $\frac{1}{x}$ | $-\frac{1}{x^2}$ | $\cot x$ | $-\csc^2 x$ |
| $\sec x$ | $\sec x \tan x$ | $\csc x$ | $-\csc x \cot x$ |

> **Memory Hook:** Every **"co-"** trigonometric function ($\cos x$, $\cot x$, $\csc x$) has a **negative** sign in its derivative!

---

## 1.6 Mean Value Theorem (Lagrange's MVT)

If $f : [a, b] \to \mathbb{R}$ satisfies:
1. $f$ is **continuous** on $[a, b]$, and
2. $f$ is **differentiable** on $(a, b)$,

then there exists at least one $c \in (a, b)$ such that:
$$f'(c) = \frac{f(b) - f(a)}{b - a}$$

- **Geometric Meaning:** At some interior point $c$, the tangent to the curve is **parallel** to the secant chord joining $(a, f(a))$ and $(b, f(b))$.
- **Special Case (Rolle's Theorem):** If $f(a) = f(b)$, then $f'(c) = 0$ (horizontal tangent).
- **Important Corollary:** If $f'(x) = 0$ for all $x \in (a, b)$, then $f(x)$ is constant on $[a, b]$.

---

## Tricks & Shortcuts

### Trick 1: $1^\infty$ Exponential Shortcut `#10sec`
- **Rule:** Whenever $\lim_{x \to a} [f(x)]^{g(x)}$ gives the $1^\infty$ form (i.e., $f(x) \to 1$ and $g(x) \to \infty$), directly evaluate:
  $$\lim_{x \to a} [f(x)]^{g(x)} = \exp\Big(\lim_{x \to a} g(x)\,[f(x) - 1]\Big)$$
- **Example:** Find $\lim_{x \to \infty} \left(\frac{x+3}{x-1}\right)^{2x}$.
  Here $f(x) - 1 = \frac{x+3}{x-1} - 1 = \frac{4}{x-1}$, and $g(x) = 2x$.
  Limit $= \exp\left(\lim_{x \to \infty} 2x \cdot \frac{4}{x-1}\right) = e^8$.

### Trick 2: Series Expansion for Fast $0/0$ Limits `#10sec`
- **Rule:** When L'Hôpital gets messy (higher powers of $x$), replace functions near $x = 0$ by their 2-term Taylor expansions:
  - $\sin x \approx x - \frac{x^3}{6}$, $\cos x \approx 1 - \frac{x^2}{2}$, $\tan x \approx x + \frac{x^3}{3}$
  - $e^x \approx 1 + x + \frac{x^2}{2}$, $\ln(1+x) \approx x - \frac{x^2}{2}$
- **Example:** $\lim_{x \to 0} \frac{x \cos x - \sin x}{x^3} = \lim_{x \to 0} \frac{x(1 - \frac{x^2}{2}) - (x - \frac{x^3}{6})}{x^3} = \lim_{x \to 0} \frac{-\frac{1}{3}x^3}{x^3} = -\frac{1}{3}$.

### Trick 3: $\limsup$ / $\liminf$ of Periodic + Vanishing Sequences `#10sec`
- **Rule:** For $a_n = p(n) + \epsilon_n$ where $p(n)$ is periodic/oscillating and $\epsilon_n \to 0$, $\limsup a_n = \max(\text{values of } p)$ and $\liminf a_n = \min(\text{values of } p)$.
- **Example:** For $a_n = \sin\left(\frac{n\pi}{2}\right) + \frac{5}{n}$, the values of $\sin(n\pi/2)$ cycle through $\\{1, 0, -1, 0\\}$ while $5/n \to 0$. Immediately $\limsup a_n = 1$ and $\liminf a_n = -1$.
