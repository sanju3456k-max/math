# 01 — Linear Inequalities, Sign Schemes & Graphical Solutions

> **Chapter:** 07-linear-inequalities  
> **Tags:** `#high-yield` `#revise`

---

## Quick-Recall Table (See X → Do Y)

| Question Trigger (If you see...) | Instant Move (10-sec Formula / Trick) | Tag |
|---|---|---|
| Multiply/divide inequality by $-k$ ($k > 0$) | **Flip** the inequality sign ($< \leftrightarrow >$, $\le \leftrightarrow \ge$) | `#10sec` |
| $\|x\| < a$ ($a > 0$) | $-a < x < a$, i.e., $x \in (-a, a)$ | `#10sec` |
| $\|x\| > a$ ($a > 0$) | $x < -a$ or $x > a$, i.e., $x \in (-\infty, -a) \cup (a, \infty)$ | `#10sec` |
| $(x - a)(x - b) < 0$ ($a < b$) | $x \in (a, b)$ (strictly between the roots) | `#10sec` |
| $(x - a)(x - b) > 0$ ($a < b$) | $x \in (-\infty, a) \cup (b, \infty)$ (outside the roots) | `#10sec` |
| Even power $(x - c)^{2k}$ in wavy curve | Sign **does NOT change** across $x = c$ (it bounces!) | `#high-yield` |
| Denominator $(x - d)$ in $\ge 0$ or $\le 0$ | $x = d$ is **ALWAYS excluded** (open circle / parenthesis) | `#high-yield` |
| 2-variable half-plane $ax + by \le c$ | Draw line $ax + by = c$; test $(0,0)$ to pick the shaded side | `#10sec` |

---

## 1.1 Algebraic Solutions in One Variable & Number Line

A **linear inequality** in one variable $x$ has the form $ax + b < 0$, $ax + b \le 0$, $ax + b > 0$, or $ax + b \ge 0$ ($a \ne 0$).

**Rules of Inequality Operations:**
1. **Addition/Subtraction:** Adding or subtracting the same real number on both sides **preserves** the inequality sign.
2. **Positive Multiplication/Division:** Multiplying or dividing by $k > 0$ **preserves** the sign.
3. **Negative Multiplication/Division:** Multiplying or dividing by $k < 0$ **reverses** the sign ($a < b \implies -a > -b$).
4. **Reciprocal Rule (same sign):** If $0 < a < b$, then $\frac{1}{a} > \frac{1}{b}$. *(Never cross-multiply by an unknown expression containing $x$ whose sign you don't know!)*

![Number Line Intervals and Wavy-Curve Sign Scheme](./assets/01-number-line-intervals.svg)

| Inequality | Interval Notation | Number Line Endpoint |
|---|---|---|
| $a < x < b$ | $(a, b)$ (open) | Open circles $\circ$ at $a$ and $b$ |
| $a \le x \le b$ | $[a, b]$ (closed) | Solid dots $\bullet$ at $a$ and $b$ |
| $a < x \le b$ | $(a, b]$ (half-open) | $\circ$ at $a$, $\bullet$ at $b$ |
| $x \ge c$ | $[c, \infty)$ | $\bullet$ at $c$, arrow right ($\infty$ always uses `(` or `)`) |

---

## 1.2 Wavy-Curve Method (Sign Scheme)

Used to solve polynomial and rational inequalities like $\frac{(x-1)(x-2)^2}{(x-3)} \ge 0$:

1. **Standardize:** Move everything to LHS (RHS $= 0$). Make the leading coefficient of every $(x - r_i)$ factor **positive** (factor out $-1$ and flip inequality if needed).
2. **Find Critical Points:** Set every numerator and denominator factor to $0$. Plot them in increasing order on the number line.
   - Numerator roots: $\bullet$ if $\le$ or $\ge$; $\circ$ if $<$ or $>$.
   - **Denominator roots:** **ALWAYS $\circ$** (never include division by zero!).
3. **Assign Signs from Right to Left:**
   - Start with **`+`** in the rightmost interval (to the right of the largest root).
   - Moving left across each critical point $r$:
     - **Odd multiplicity** (power $1, 3, 5, \dots$): **Flip sign** ($+ \leftrightarrow -$).
     - **Even multiplicity** (power $2, 4, 6, \dots$): **Keep same sign** (curve bounces).
4. **Read Solution:** Pick `+` intervals for $>0 / \ge 0$, and `−` intervals for $<0 / \le 0$.
   - *Don't forget isolated points!* For $\ge 0$ or $\le 0$, any numerator root with even power (like $x = 2$ in $(x-1)(x-2)^2(x-3) \ge 0$) makes LHS $= 0$, so include $\\{2\\}$!

---

## 1.3 Graphical Solutions of Linear Inequalities in Two Variables

A linear inequality $ax + by < c$ (or $\le, >, \ge$) divides the $xy$-plane into two **half-planes**.

| Step | Action | Key Rule |
|---|---|---|
| **1. Boundary Line** | Replace inequality with $=$: $ax + by = c$ | **Dashed line** for $<, >$; **Solid line** for $\le, \ge$ |
| **2. Test Point** | Plug $(0, 0)$ (if line doesn't pass through origin) | If true, shade the **origin side**; if false, shade the **opposite side** |
| **3. Origin Line** | If $c = 0$ (line passes through $(0,0)$) | Pick $(1, 0)$ or $(0, 1)$ as test point instead |

**System of Linear Inequalities (Feasible Region):**
- Graph each inequality on the same coordinate plane.
- The **solution set (feasible region)** is the **intersection** (common shaded region) of all half-planes.
- Usually includes non-negativity constraints $x \ge 0, y \ge 0$ (restricts to Quadrant I).
- If the half-planes have no common intersection (e.g., $x + y \le 2$ and $x + y \ge 5$), the system has **no solution** (infeasible).

---

## Tricks & Shortcuts

### Trick 1: Never Cross-Multiply an Inequality with $x$ in Denominator
- **Rule:** If you see $\frac{2x - 1}{x + 3} \le 1$, DO NOT multiply by $(x + 3)$ because its sign is unknown. Instead, bring $1$ to LHS: $\frac{2x - 1}{x + 3} - 1 \le 0 \implies \frac{x - 4}{x + 3} \le 0$, then use wavy curve!
- **Example:** $\frac{x - 4}{x + 3} \le 0$ gives critical points $-3$ (open) and $4$ (closed) $\implies x \in (-3, 4]$.

### Trick 2: Instant $|ax + b| \le c$ & $|ax + b| \ge c$
- **Rule:** For $c > 0$:
  - $|u| \le c \iff -c \le u \le c$ (single interval).
  - $|u| \ge c \iff u \le -c$ OR $u \ge c$ (union of two rays).
  - If $c < 0$: $|u| \le c$ has **no solution** ($\emptyset$); $|u| \ge c$ holds for **all $x \in \mathbb{R}$**.
- **Example:** $|2x - 3| < 5 \implies -5 < 2x - 3 < 5 \implies -2 < 2x < 8 \implies x \in (-1, 4)$.

### Trick 3: Quick Check for Isolated Points in $\ge 0$ / $\le 0$
- **Rule:** After writing intervals from wavy curve for $\ge 0$ or $\le 0$, check every **even-power numerator root** $r$. If $r$ is not already inside your intervals and doesn't make denominator zero, add $\cup \\{r\\}$.
- **Example:** $(x-2)^2(x-5) \ge 0$ has `+` only on $[5, \infty)$, but $x = 2$ gives $0 \ge 0$, so solution is $\\{2\\} \cup [5, \infty)$.
