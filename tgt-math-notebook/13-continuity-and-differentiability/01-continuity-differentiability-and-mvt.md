# Continuity, Differentiability & Mean Value Theorems

> **Chapter:** `13-continuity-and-differentiability`  
> **Tags:** `#high-yield` `#calculus` `#10sec`

---

## Quick-Recall Table (See X → Do Y)

| Question Trigger (If you see...) | Instant Move (10-sec Formula / Trick) | Tag |
|---|---|---|
| Continuity at $x = a$ | Check $\text{LHL} = \text{RHL} = f(a)$ | `#10sec` |
| Sharp corner (e.g., $|x - a|$) | **Continuous** at $x = a$, **NOT differentiable** at $x = a$ | `#10sec` |
| $[f(x)]^{g(x)}$ differentiation | Take $\ln$ on both sides, or use $y' = y \left[g'\ln f + g \frac{f'}{f}\right]$ | `#10sec` |
| Parametric $x = x(t), y = y(t)$ | $\frac{dy}{dx} = \frac{dy/dt}{dx/dt}$; and $\frac{d^2y}{dx^2} = \frac{d}{dt}\left(\frac{dy}{dx}\right) \div \frac{dx}{dt}$ | `#high-yield` |
| Inverse trig like $\tan^{-1}\left(\frac{2x}{1-x^2}\right)$ | Substitute $x = \tan\theta$ first to simplify to $2\tan^{-1} x$ | `#10sec` |
| Rolle's vs Lagrange's MVT | Rolle: $f(a)=f(b) \Rightarrow f'(c)=0$; Lagrange: $f'(c) = \frac{f(b)-f(a)}{b-a}$ | `#10sec` |

---

## 1.1 Continuity & Types of Discontinuity

A function $f(x)$ is **continuous at $x = a$** if:
$$\lim_{x \to a^-} f(x) = \lim_{x \to a^+} f(x) = f(a) \quad (\text{all finite})$$

- **Continuity on $[a, b]$:** Continuous on $(a, b)$, right-continuous at $a$ ($\lim_{x\to a^+} f(x) = f(a)$), and left-continuous at $b$ ($\lim_{x\to b^-} f(x) = f(b)$).
- **Algebra of Continuous Functions:** Sum, difference, product, quotient ($g(a)\ne 0$), and composition of continuous functions are continuous.

| Type of Discontinuity | Condition | Classic Example |
|---|---|---|
| **Removable** | $\text{LHL} = \text{RHL} \ne f(a)$ (or $f(a)$ undefined) | $f(x) = \frac{\sin x}{x}$ at $x = 0$ |
| **Jump (1st Kind)** | $\text{LHL} \ne \text{RHL}$ (both finite) | $f(x) = [x]$ (floor) at $x \in \mathbb{Z}$, or $\frac{|x|}{x}$ at $0$ |
| **Essential / Infinite (2nd Kind)** | At least one of LHL, RHL does not exist or is $\pm\infty$ | $f(x) = \frac{1}{x}$ or $\sin\left(\frac{1}{x}\right)$ at $x = 0$ |

---

## 1.2 Uniform Continuity

$f : D \to \mathbb{R}$ is **uniformly continuous** on $D$ if for every $\varepsilon > 0$, there exists $\delta > 0$ (depending **only on $\varepsilon$**, NOT on the point $x$) such that:
$$|x - y| < \delta \implies |f(x) - f(y)| < \varepsilon \quad \forall x, y \in D$$

### Quick Tests for Uniform Continuity

| Criterion | Result |
|---|---|
| **Heine-Cantor Theorem** | Continuous on a **closed & bounded** interval $[a, b]$ $\implies$ **Uniformly Continuous** |
| **Bounded Derivative** | If $f'(x)$ is bounded on $(a, b)$ (i.e., $|f'(x)| \le M$), then $f$ is uniformly continuous on $(a, b)$ |
| **Infinite Interval $(0, \infty)$** | $\sin x$, $\cos x$, $\frac{1}{1+x^2}$ are uniformly continuous; $x^2$, $e^x$, $\sin(x^2)$ are **NOT** |
| **Open Interval $(0, 1)$** | Continuous on $(0, 1)$ is uniformly continuous $\iff \lim_{x\to 0^+} f(x)$ and $\lim_{x\to 1^-} f(x)$ exist finitely! |

> **Example:** $f(x) = \frac{1}{x}$ on $(0, 1)$ is continuous, **NOT** uniformly continuous (blows up as $x \to 0^+$). On $[1, \infty)$, $\frac{1}{x}$ **is** uniformly continuous ($|f'(x)| = \frac{1}{x^2} \le 1$).

---

## 1.3 Differentiability & Chain Rule

$f$ is **differentiable at $x = a$** if $L f'(a) = R f'(a) = \text{finite}$.

- **Golden Rule:** $\text{Differentiable} \implies \text{Continuous}$, but $\text{Continuous} \not\implies \text{Differentiable}$.
  - Classic counterexample: $f(x) = |x|$ is continuous everywhere, not differentiable at $x = 0$ ($Lf'(0) = -1, Rf'(0) = +1$).
  - $f(x) = x|x|$ **is** differentiable at $x = 0$ ($f'(0) = 0$).
- **Chain Rule (Composite Function):** If $y = f(g(x))$, then:
  $$\frac{dy}{dx} = f'(g(x)) \cdot g'(x)$$

---

## 1.4 Derivatives of Inverse Trigonometric Functions

| Function $y$ | Derivative $\frac{dy}{dx}$ | Domain of Differentiability |
|---|---|---|
| $\sin^{-1} x$ | $\frac{1}{\sqrt{1 - x^2}}$ | $x \in (-1, 1)$ |
| $\cos^{-1} x$ | $-\frac{1}{\sqrt{1 - x^2}}$ | $x \in (-1, 1)$ |
| $\tan^{-1} x$ | $\frac{1}{1 + x^2}$ | $x \in \mathbb{R}$ |
| $\cot^{-1} x$ | $-\frac{1}{1 + x^2}$ | $x \in \mathbb{R}$ |
| $\sec^{-1} x$ | $\frac{1}{|x|\sqrt{x^2 - 1}}$ | $|x| > 1$ |
| $\csc^{-1} x$ | $-\frac{1}{|x|\sqrt{x^2 - 1}}$ | $|x| > 1$ |

---

## 1.5 Implicit Differentiation, $\log_e x$, $e^x$, and Logarithmic Differentiation

- **Exponential & Logarithmic Derivatives:**
  $$\frac{d}{dx}(e^x) = e^x, \quad \frac{d}{dx}(a^x) = a^x \ln a, \quad \frac{d}{dx}(\ln x) = \frac{1}{x}, \quad \frac{d}{dx}(\log_a x) = \frac{1}{x \ln a}$$
- **Implicit Differentiation:** Given $F(x, y) = 0$, differentiate both sides w.r.t. $x$, treating $y$ as $y(x)$ (multiply $\frac{dy}{dx}$ whenever differentiating a $y$-term), then solve for $\frac{dy}{dx}$.
  - **Shortcut:** $\frac{dy}{dx} = -\frac{\partial F / \partial x}{\partial F / \partial y}$.
- **Logarithmic Differentiation:** Used for $y = [f(x)]^{g(x)}$ or messy products/quotients:
  1. Take $\ln$: $\ln y = g(x) \ln f(x)$.
  2. Differentiate: $\frac{1}{y}\frac{dy}{dx} = g'(x)\ln f(x) + g(x)\frac{f'(x)}{f(x)}$.

---

## 1.6 Parametric Forms & Second-Order Derivatives

If $x = f(t)$ and $y = g(t)$:
1. **First Derivative:**
   $$\frac{dy}{dx} = \frac{dy/dt}{dx/dt} = \frac{g'(t)}{f'(t)}$$
2. **Second-Order Derivative ($\frac{d^2 y}{dx^2}$):**
   $$\frac{d^2 y}{dx^2} = \frac{d}{dx}\left(\frac{dy}{dx}\right) = \frac{\frac{d}{dt}\left(\frac{dy}{dx}\right)}{\frac{dx}{dt}}$$

> **Trap Alert (`#trap`):** $\frac{d^2y}{dx^2} \ne \frac{d^2y/dt^2}{d^2x/dt^2}$! You MUST divide $\frac{d}{dt}\left(\frac{dy}{dx}\right)$ by $\frac{dx}{dt}$.

---

## 1.7 Rolle's Theorem & Lagrange's Mean Value Theorem

![Geometric Interpretation of Rolle's and Lagrange's Mean Value Theorems](./assets/01-rolles-and-lagrange-mvt.svg)

| Theorem | Hypotheses on $[a, b]$ | Conclusion | Geometric Interpretation |
|---|---|---|---|
| **Rolle's Theorem** | 1. Continuous on $[a,b]$<br>2. Differentiable on $(a,b)$<br>3. $f(a) = f(b)$ | $\exists c \in (a,b)$ such that $f'(c) = 0$ | At least one point $c$ has a **horizontal tangent** ($\parallel$ $x$-axis) |
| **Lagrange's MVT** | 1. Continuous on $[a,b]$<br>2. Differentiable on $(a,b)$ | $\exists c \in (a,b)$ such that $f'(c) = \frac{f(b)-f(a)}{b-a}$ | At least one point $c$ has a tangent **parallel to the secant** joining $(a,f(a))$ and $(b,f(b))$ |

---

## Tricks & Shortcuts

### Trick 1: Power-Tower / Variable-Power Derivative Shortcut `#10sec`
- **Rule:** For $y = [f(x)]^{g(x)}$, use the 1-line formula:
  $$\frac{dy}{dx} = [f(x)]^{g(x)} \left[ g'(x)\ln f(x) + \frac{g(x)f'(x)}{f(x)} \right]$$
- **Example:** Differentiate $y = x^{\sin x}$.
  $y' = x^{\sin x}\left[\cos x \cdot \ln x + \frac{\sin x}{x}\right]$.

### Trick 2: Implicit Derivative via Partial Derivatives `#10sec`
- **Rule:** For any implicit equation $F(x, y) = c$, $\frac{dy}{dx} = -\frac{F_x}{F_y}$ (treat $y$ as constant in $F_x$, and $x$ as constant in $F_y$).
- **Example:** For $x^3 + y^3 = 3axy$, write $F = x^3 + y^3 - 3axy = 0$.
  $\frac{dy}{dx} = -\frac{3x^2 - 3ay}{3y^2 - 3ax} = \frac{ay - x^2}{y^2 - ax}$.

### Trick 3: Infinite Nested Radicals / Exponents `#10sec`
- **Rule:** For $y = \sqrt{f(x) + \sqrt{f(x) + \dots}}$, rewrite as $y^2 = f(x) + y \implies \frac{dy}{dx} = \frac{f'(x)}{2y - 1}$.
- **Example:** If $y = \sqrt{\sin x + \sqrt{\sin x + \dots}}$, then $(2y - 1)\frac{dy}{dx} = \cos x \implies \frac{dy}{dx} = \frac{\cos x}{2y - 1}$.
