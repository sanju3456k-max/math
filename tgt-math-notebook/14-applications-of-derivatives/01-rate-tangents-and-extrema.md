# Applications of Derivatives: Rates, Tangents & Extrema

> **Chapter:** `14-applications-of-derivatives`  
> **Tags:** `#high-yield` `#calculus` `#10sec`

---

## Quick-Recall Table (See X → Do Y)

| Question Trigger (If you see...) | Instant Move (10-sec Formula / Trick) | Tag |
|---|---|---|
| Rate of change of $y$ w.r.t. $x$ (or time $t$) | Compute $\frac{dy}{dx}$ or chain rule $\frac{dy}{dt} = \frac{dy}{dx}\cdot\frac{dx}{dt}$ | `#10sec` |
| Interval where $f(x)$ is increasing / decreasing | Solve $f'(x) > 0$ (inc.) or $f'(x) < 0$ (dec.) using wavy-curve | `#10sec` |
| Tangent & Normal at $(x_0, y_0)$ | Tangent slope $m = f'(x_0)$; Normal slope $= -\frac{1}{m}$ | `#10sec` |
| Approximate value like $\sqrt{25.3}$ or $(0.99)^5$ | Linear approx: $f(a + \Delta x) \approx f(a) + f'(a)\Delta x$ | `#10sec` |
| Local Max vs Local Min at $f'(c)=0$ | $f''(c) < 0 \Rightarrow \text{Max}$; $f''(c) > 0 \Rightarrow \text{Min}$ | `#10sec` |
| Orthogonal curves $C_1 \perp C_2$ | $m_1 \cdot m_2 = -1$ at intersection point | `#high-yield` |

---

## 1.1 Rate of Change of Quantities

If $y = f(x)$, then:
- **Average rate of change** on $[x, x+\Delta x]$: $\frac{\Delta y}{\Delta x} = \frac{f(x+\Delta x)-f(x)}{\Delta x}$.
- **Instantaneous rate of change** at $x$: $\frac{dy}{dx} = f'(x)$.
- **Related Rates (Time $t$):** If $x = x(t)$ and $y = y(t)$, then:
  $$\frac{dy}{dt} = \frac{dy}{dx} \cdot \frac{dx}{dt}$$
- **Marginal Cost / Revenue:** $MC(x) = \frac{dC}{dx}$, $MR(x) = \frac{dR}{dx}$.

---

## 1.2 Increasing & Decreasing Functions

Let $f$ be continuous on $[a, b]$ and differentiable on $(a, b)$:

| Condition on $(a, b)$ | Behavior of $f(x)$ |
|---|---|
| $f'(x) > 0$ for all $x \in (a, b)$ | **Strictly Increasing** on $[a, b]$ |
| $f'(x) \ge 0$ for all $x \in (a, b)$ (not identically $0$ on any subinterval) | **Increasing** (non-decreasing) |
| $f'(x) < 0$ for all $x \in (a, b)$ | **Strictly Decreasing** on $[a, b]$ |
| $f'(x) \le 0$ for all $x \in (a, b)$ | **Decreasing** (non-increasing) |

> **Wavy-Curve Steps:** Find critical points ($f'(x)=0$ or undefined) $\to$ plot on number line $\to$ check sign of $f'(x)$ in each interval.

---

## 1.3 Tangents, Normals & Angle of Intersection

At point $P(x_0, y_0)$ on $y = f(x)$, let $m = \left.\frac{dy}{dx}\right|_{(x_0, y_0)}$:

| Quantity | Formula | Special Case |
|---|---|---|
| **Equation of Tangent** | $y - y_0 = m(x - x_0)$ | $m = 0 \Rightarrow$ horizontal tangent $y = y_0$ |
| **Equation of Normal** | $y - y_0 = -\frac{1}{m}(x - x_0)$ | $m = 0 \Rightarrow$ vertical normal $x = x_0$ |
| **Length of Tangent** | $\left\|\frac{y_0 \sqrt{1+m^2}}{m}\right\|$ | Segment between $P$ and $x$-axis |
| **Length of Normal** | $\left\|y_0 \sqrt{1+m^2}\right\|$ | Segment between $P$ and $x$-axis |
| **Subtangent / Subnormal** | Subtangent $= \left\|\frac{y_0}{m}\right\|$; Subnormal $= \|y_0 m\|$ | For parabola $y^2=4ax$, subnormal $= 2a$ (constant!) |
| **Angle between two curves** | $\tan\theta = \left\|\frac{m_1 - m_2}{1 + m_1 m_2}\right\|$ | Orthogonal if $m_1 m_2 = -1$ |

---

## 1.4 Linear Approximation & Differentials

For small increment $\Delta x$:
$$f(x + \Delta x) \approx f(x) + f'(x)\,\Delta x \quad \text{or} \quad \Delta y \approx dy = f'(x)\,dx$$
- **Absolute Error:** $\Delta y \approx f'(x)\Delta x$
- **Relative Error:** $\frac{\Delta y}{y}$
- **Percentage Error:** $\frac{\Delta y}{y} \times 100\%$

**Example:** Approximate $\sqrt{36.6}$.
Take $f(x) = \sqrt{x}$, $x = 36$, $\Delta x = 0.6$.
$\sqrt{36.6} \approx \sqrt{36} + \frac{1}{2\sqrt{36}}(0.6) = 6 + \frac{0.6}{12} = 6.05$.

---

## 1.5 Maxima & Minima (First & Second Derivative Tests)

A **critical point** $c$ is where $f'(c) = 0$ or $f'(c)$ does not exist.

### 1. First Derivative Test (Works even if $f''$ doesn't exist)
- $f'(x)$ changes sign **$+ \to -$** at $c$ $\implies$ **Local Maximum** at $c$.
- $f'(x)$ changes sign **$- \to +$** at $c$ $\implies$ **Local Minimum** at $c$.
- No sign change $\implies$ **Point of Inflection** (neither max nor min).

### 2. Second Derivative Test (Fastest for smooth functions)
If $f'(c) = 0$:
- $f''(c) < 0 \implies$ **Local Maximum**
- $f''(c) > 0 \implies$ **Local Minimum**
- $f''(c) = 0 \implies$ **Test fails** (use Higher Derivative Test: find first non-zero $f^{(n)}(c)$; if $n$ is odd $\to$ inflection; if $n$ is even $\to$ $f^{(n)}(c)<0$ Max, $>0$ Min).

### 3. Absolute (Global) Extrema on Closed Interval $[a, b]$
Compute $f(x)$ at:
1. All critical points inside $(a, b)$, AND
2. Endpoints $x = a$ and $x = b$.
The largest value is the **Global Maximum**; the smallest is the **Global Minimum**.

### 4. Classic Applied Optimization Results (Memorize for MCQs!)

| Applied Problem | Optimal Result |
|---|---|
| Rectangle of fixed perimeter $P$ with max area | **Square** of side $P/4$ |
| Rectangle of fixed area $A$ with min perimeter | **Square** of side $\sqrt{A}$ |
| Rectangle inscribed in a circle of radius $R$ with max area | **Square** of side $R\sqrt{2}$ (area $= 2R^2$) |
| Cylinder inscribed in a sphere of radius $R$ with max volume | Height $h = \frac{2R}{\sqrt{3}}$, radius $r = R\sqrt{\frac{2}{3}}$ |
| Cone of max volume inscribed in a sphere of radius $R$ | Height $h = \frac{4R}{3}$ ($V_{\max} = \frac{8}{27} V_{\text{sphere}}$) |
| Open box / cylinder of given volume with min surface area | Cylinder: $h = r$ (height = radius) |

---

## Tricks & Shortcuts

### Trick 1: $x^{1/x}$ Maximum & Inequality Comparison `#10sec`
- **Rule:** $f(x) = x^{1/x}$ ($x > 0$) attains its **global maximum at $x = e \approx 2.718$**, is strictly increasing on $(0, e)$, and strictly decreasing on $(e, \infty)$.
- **Example:** Which is larger: $e^\pi$ or $\pi^e$?
  Since $e < \pi$ and $f(x) = x^{1/x}$ decreases on $(e, \infty)$: $e^{1/e} > \pi^{1/\pi} \implies e^\pi > \pi^e$.

### Trick 2: Tangent to $x^m y^n = c$ at $(x_0, y_0)$ `#10sec`
- **Rule:** For $x^m y^n = c$, the slope at $(x_0, y_0)$ is immediately $\frac{dy}{dx} = -\frac{m y_0}{n x_0}$, and the tangent equation is $\frac{m x}{x_0} + \frac{n y}{y_0} = m + n$.
- **Example:** Tangent to $x y = c^2$ ($m=1, n=1$) at $(x_0, y_0)$ is $\frac{x}{x_0} + \frac{y}{y_0} = 2$.

### Trick 3: Percentage Error in Power Formulas `#10sec`
- **Rule:** If $Q = k \frac{A^a B^b}{C^c}$, then for small errors:
  $$\frac{\Delta Q}{Q} \approx a\frac{\Delta A}{A} + b\frac{\Delta B}{B} - c\frac{\Delta C}{C}$$
- **Example:** If radius of a sphere has $2\%$ error, volume $V = \frac{4}{3}\pi r^3$ has $3 \times 2\% = 6\%$ error.
