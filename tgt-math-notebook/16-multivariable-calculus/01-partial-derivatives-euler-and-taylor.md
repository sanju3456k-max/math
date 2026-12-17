# Multivariable Calculus: Partial Derivatives, Euler & Taylor Theorems

> **Chapter:** `16-multivariable-calculus`  
> **Tags:** `#high-yield` `#calculus` `#10sec`

---

## Quick-Recall Table (See X → Do Y)

| Question Trigger (If you see...) | Instant Move (10-sec Formula / Trick) | Tag |
|---|---|---|
| Limit of $\frac{x^a y^b}{x^c + y^d}$ as $(x,y)\to(0,0)$ | Test paths $y = mx$ and $y = mx^k$ to check path-dependence | `#10sec` |
| $u = f(x, y)$ homogeneous of degree $n$ | **Euler's Theorem:** $x u_x + y u_y = n u$ | `#10sec` |
| $u = \sin^{-1}\left(\frac{x^2+y^2}{x+y}\right)$ (function of homogeneous) | Take $z = \sin u$ (degree $n=1$); $x u_x + y u_y = n \frac{f(u)}{f'(u)} = \tan u$ | `#10sec` |
| $x^2 u_{xx} + 2xy u_{xy} + y^2 u_{yy}$ for degree $n$ | Directly equals $n(n - 1)u$ | `#10sec` |
| Functional dependence of $u(x,y), v(x,y)$ | Check **Jacobian** $\frac{\partial(u, v)}{\partial(x, y)} = 0$ identically | `#high-yield` |
| Inverse Jacobian $J$ and $J'$ | $J \cdot J' = \frac{\partial(u,v)}{\partial(x,y)} \cdot \frac{\partial(x,y)}{\partial(u,v)} = 1$ | `#10sec` |

---

## 1.1 Limit & Continuity of Functions of Two Variables

- **Simultaneous Limit:** $\lim_{(x,y) \to (a,b)} f(x,y) = L$ means $f(x,y) \to L$ along **EVERY** path (straight lines $y = mx$, parabolas $y = kx^2$, polar $x=r\cos\theta, y=r\sin\theta$) approaching $(a, b)$.
- **Iterated Limits:** $\lim_{x \to a}\left(\lim_{y \to b} f(x,y)\right)$ and $\lim_{y \to b}\left(\lim_{x \to a} f(x,y)\right)$.
  - **Key Fact:** Simultaneous limit exists $\implies$ iterated limits (if they exist) are equal. **Converse is FALSE!**
  - Example: $f(x,y) = \frac{xy}{x^2+y^2}$ at $(0,0)$ has both iterated limits $= 0$, but along $y = mx$, limit $= \frac{m}{1+m^2}$ (depends on $m$), so simultaneous limit **does NOT exist**.
- **Continuity at $(a, b)$:** $\lim_{(x,y)\to(a,b)} f(x,y) = f(a,b)$.

---

## 1.2 Partial Differentiation & Change of Variables

- **First-order Partial Derivatives:**
  $$f_x = \frac{\partial f}{\partial x} = \lim_{h\to 0}\frac{f(x+h, y)-f(x,y)}{h} \quad (y \text{ held constant})$$
  $$f_y = \frac{\partial f}{\partial y} = \lim_{k\to 0}\frac{f(x, y+k)-f(x,y)}{k} \quad (x \text{ held constant})$$
- **Chain Rule / Change of Variables:**
  - If $z = f(x, y)$ where $x = x(t), y = y(t)$:
    $$\frac{dz}{dt} = \frac{\partial z}{\partial x}\frac{dx}{dt} + \frac{\partial z}{\partial y}\frac{dy}{dt}$$
  - If $z = f(x, y)$ where $x = x(u, v), y = y(u, v)$:
    $$\frac{\partial z}{\partial u} = \frac{\partial z}{\partial x}\frac{\partial x}{\partial u} + \frac{\partial z}{\partial y}\frac{\partial y}{\partial u}, \qquad \frac{\partial z}{\partial v} = \frac{\partial z}{\partial x}\frac{\partial x}{\partial v} + \frac{\partial z}{\partial y}\frac{\partial y}{\partial v}$$

---

## 1.3 Differentiability in 2 Variables & Schwarz's / Young's Theorems

$f(x, y)$ is **differentiable at $(a, b)$** if:
$$f(a+h, b+k) - f(a, b) = h f_x(a,b) + k f_y(a,b) + \sqrt{h^2+k^2}\,\varepsilon(h,k)$$
where $\varepsilon(h, k) \to 0$ as $(h, k) \to (0, 0)$.

- **Hierarchy:**
  $$\text{Continuous } f_x, f_y \implies \text{Differentiable} \implies \text{Continuous} \text{ \& } f_x, f_y \text{ exist}$$
  *(Existence of $f_x, f_y$ alone does NOT imply continuity or differentiability!)*

### Mixed Partial Derivatives: Schwarz's vs Young's Theorem
When does $f_{xy}(a, b) = f_{yx}(a, b)$?

| Theorem | Sufficient Condition at $(a, b)$ | Conclusion |
|---|---|---|
| **Schwarz's Theorem (Clairaut's)** | $f_x, f_y, f_{xy}$ exist in a neighborhood of $(a,b)$ and $f_{xy}$ is **continuous** at $(a,b)$ | $f_{xy}(a, b) = f_{yx}(a, b)$ |
| **Young's Theorem** | $f_x, f_y$ exist in a neighborhood of $(a,b)$ and both $f_x, f_y$ are **differentiable** at $(a,b)$ | $f_{xy}(a, b) = f_{yx}(a, b)$ |

> **Classic Counterexample:** $f(x,y) = xy\frac{x^2-y^2}{x^2+y^2}$ ($f(0,0)=0$) has $f_{xy}(0,0) = -1$ and $f_{yx}(0,0) = +1$ because $f_{xy}$ is discontinuous at $(0,0)$.

---

## 1.4 Inverse & Implicit Function Theorems

- **Implicit Function Theorem:** Given $F(x, y) = 0$ with $F(a, b) = 0$: if $F, F_x, F_y$ are continuous near $(a, b)$ and **$F_y(a, b) \ne 0$**, then there exists a unique differentiable function $y = g(x)$ near $a$ with:
  $$\frac{dy}{dx} = -\frac{F_x}{F_y}$$
- **Inverse Function Theorem:** Let $\mathbf{F}(x, y) = (u(x,y), v(x,y))$ be $C^1$ near $(a, b)$. If the **Jacobian determinant** $J = \frac{\partial(u,v)}{\partial(x,y)} \ne 0$ at $(a, b)$, then $\mathbf{F}$ is locally invertible near $(a, b)$ and the inverse has Jacobian $J^{-1}$.

---

## 1.5 Euler's Theorem on Homogeneous Functions

A function $f(x, y)$ is **homogeneous of degree $n$** if $f(tx, ty) = t^n f(x, y)$ for all $t > 0$.

1. **First-Order Euler's Theorem:**
   $$x \frac{\partial f}{\partial x} + y \frac{\partial f}{\partial y} = n f$$
2. **Second-Order Euler's Theorem:**
   $$x^2 \frac{\partial^2 f}{\partial x^2} + 2xy \frac{\partial^2 f}{\partial x \partial y} + y^2 \frac{\partial^2 f}{\partial y^2} = n(n - 1) f$$
3. **Deduction for Composite $u = g^{-1}(f(x,y))$ (i.e., $g(u) = f(x,y)$ homogeneous of degree $n$):**
   $$x \frac{\partial u}{\partial x} + y \frac{\partial u}{\partial y} = n \frac{g(u)}{g'(u)} = \phi(u)$$
   $$x^2 u_{xx} + 2xy u_{xy} + y^2 u_{yy} = \phi(u)[\phi'(u) - 1]$$

---

## 1.6 Taylor's Theorem for 2 Variables

Around $(a, b)$, let $h = x - a$, $k = y - b$:
$$f(a+h, b+k) = f(a,b) + \left(h\frac{\partial}{\partial x} + k\frac{\partial}{\partial y}\right)f(a,b) + \frac{1}{2!}\left(h\frac{\partial}{\partial x} + k\frac{\partial}{\partial y}\right)^2 f(a,b) + \dots$$
Explicitly up to 2nd order:
$$f(a+h, b+k) \approx f + (h f_x + k f_y) + \frac{1}{2}\big(h^2 f_{xx} + 2hk f_{xy} + k^2 f_{yy}\big)$$

### Local Extrema in 2 Variables ($r = f_{xx}, s = f_{xy}, t = f_{yy}$ at $f_x = f_y = 0$)
Compute discriminant $D = rt - s^2$:
- $D > 0$ and $r < 0 \implies$ **Local Maximum**
- $D > 0$ and $r > 0 \implies$ **Local Minimum**
- $D < 0 \implies$ **Saddle Point**
- $D = 0 \implies$ **Inconclusive**

---

## 1.7 Jacobians & Properties

For $u_1, u_2, \dots, u_n$ as functions of $x_1, x_2, \dots, x_n$:
$$J = \frac{\partial(u_1, u_2)}{\partial(x_1, x_2)} = \begin{vmatrix} \frac{\partial u_1}{\partial x_1} & \frac{\partial u_1}{\partial x_2} \\ \frac{\partial u_2}{\partial x_1} & \frac{\partial u_2}{\partial x_2} \end{vmatrix}$$

| Property | Statement |
|---|---|
| **Chain Rule** | $\frac{\partial(u, v)}{\partial(x, y)} \cdot \frac{\partial(x, y)}{\partial(r, s)} = \frac{\partial(u, v)}{\partial(r, s)}$ |
| **Inverse Property** | $J \cdot J' = \frac{\partial(u, v)}{\partial(x, y)} \cdot \frac{\partial(x, y)}{\partial(u, v)} = 1$ |
| **Functional Dependence** | $u, v$ are functionally dependent $\iff \frac{\partial(u, v)}{\partial(x, y)} = 0$ identically |
| **Implicit System $F_1(x,y,u,v)=0, F_2=0$** | $\frac{\partial(u, v)}{\partial(x, y)} = (-1)^2 \frac{\partial(F_1, F_2)/\partial(x, y)}{\partial(F_1, F_2)/\partial(u, v)}$ |

---

## Tricks & Shortcuts

### Trick 1: Degree-Counting for Euler's Theorem `#10sec`
- **Rule:** To find the degree $n$ of a rational expression $\frac{P(x,y)}{Q(x,y)}$, just subtract: $n = \deg(\text{Numerator}) - \deg(\text{Denominator})$. If inside a function $g(u)$, apply $x u_x + y u_y = n\frac{g(u)}{g'(u)}$.
- **Example:** If $u = \tan^{-1}\left(\frac{x^3 + y^3}{x - y}\right)$, then $\tan u = \frac{x^3+y^3}{x-y}$ has degree $n = 3 - 1 = 2$.
  Immediately: $x u_x + y u_y = 2 \frac{\tan u}{\sec^2 u} = \sin 2u$.

### Trick 2: Quick Path-Failure Test for 2-Variable Limits `#10sec`
- **Rule:** For $\frac{x^p y^q}{x^{2p} + y^{2q}}$ as $(x,y)\to(0,0)$, match the powers in the denominator by choosing $y^q = m x^p$ (i.e., $y = m^{1/q} x^{p/q}$). The limit becomes $\frac{m}{1 + m^2}$, proving the limit **does not exist**!
- **Example:** $\lim_{(x,y)\to(0,0)} \frac{x^2 y}{x^4 + y^2}$: set $y = m x^2 \implies \frac{m x^4}{x^4 + m^2 x^4} = \frac{m}{1+m^2}$ (depends on $m$ $\implies$ DNE).

### Trick 3: Jacobian of Roots of a Polynomial `#10sec`
- **Rule:** If $u = x+y+z$, $v = xy+yz+zx$, $w = xyz$ (elementary symmetric polynomials), the Jacobian $\frac{\partial(u,v,w)}{\partial(x,y,z)} = (x-y)(y-z)(z-x)$ (up to sign, Vandermonde).
- **Example:** For $u = x+y, v = xy$, $\frac{\partial(u,v)}{\partial(x,y)} = \begin{vmatrix} 1 & 1 \\ y & x \end{vmatrix} = x - y$.
