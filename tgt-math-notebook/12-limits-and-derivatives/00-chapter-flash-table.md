# Chapter 12: Limits & Derivatives — Compact Revision Sheet

> **1-Page Revision:** Scan all three tables below before mocks or on exam morning.

## 1. Core Formulas & Definitions

| Concept | Formula / Condition | Key Example / Note |
|---|---|---|
| **Existence of Limit** | $\lim_{x \to a^-} f(x) = \lim_{x \to a^+} f(x) = L$ (finite) | Value $f(a)$ need not equal $L$ |
| **$\limsup$ & $\liminf$** | $\limsup a_n = \max$ limit pt; $\liminf a_n = \min$ limit pt | $\lim a_n = L \iff \limsup a_n = \liminf a_n = L$ |
| **Standard Trig Limits** | $\lim_{x\to 0}\frac{\sin x}{x} = 1$, $\lim_{x\to 0}\frac{\tan x}{x} = 1$, $\lim_{x\to 0}\frac{1-\cos x}{x^2} = \frac{1}{2}$ | $x$ must be in radians |
| **Algebraic & Exp Limits** | $\lim_{x\to a}\frac{x^n-a^n}{x-a} = na^{n-1}$; $\lim_{x\to 0}\frac{a^x-1}{x} = \ln a$ | $\lim_{x\to 0}(1+x)^{1/x} = e$ |
| **Product & Quotient Rules** | $(uv)' = u'v + uv'$; $\left(\frac{u}{v}\right)' = \frac{vu' - uv'}{v^2}$ | $(1/v)' = -v'/v^2$ |
| **Trig Derivatives** | $(\sin x)' = \cos x$, $(\cos x)' = -\sin x$, $(\tan x)' = \sec^2 x$ | "co-" functions ($\cos, \cot, \csc$) have $-$ sign |
| **Lagrange's MVT** | Cont. on $[a,b]$, diff. on $(a,b) \Rightarrow \exists c\in(a,b): f'(c) = \frac{f(b)-f(a)}{b-a}$ | Tangent at $c$ $\parallel$ secant chord |

---

## 2. See X → Do Y (10-Sec Triggers)

| Question Trigger (If you see...) | Instant Move (Shortcut / Mnemonic) | Tag |
|---|---|---|
| $0/0$ or $\infty/\infty$ limit | Differentiate top & bottom separately (L'Hôpital) | `#10sec` |
| $1^\infty$ form $[f(x)]^{g(x)}$ | Compute $\exp\big(\lim g(x)(f(x)-1)\big)$ | `#10sec` |
| $\lim_{x\to 0} \frac{\sin ax}{bx}$ or $\frac{e^{ax}-1}{bx}$ | Directly write $\frac{a}{b}$ | `#10sec` |
| $\lim_{x\to 0} \frac{x\cos x - \sin x}{x^3}$ | Use 2-term Taylor series ($\sin x \approx x - x^3/6$, etc.) | `#10sec` |
| Bounded oscillating $a_n$ | Find subsequential limits; max $= \limsup$, min $= \liminf$ | `#high-yield` |

---

## 3. Trap & Edge-Case Checklist

| Common Trap | Correct Rule | Quick Check |
|---|---|---|
| Applying L'Hôpital blindly | Only valid for **$0/0$** or **$\infty/\infty$**; check form first! | $\lim_{x\to 0}\frac{\cos x}{x}$ is $1/0$ (not $0/0$) |
| Degree vs Radian in $\frac{\sin x^\circ}{x}$ | Convert degrees: $x^\circ = \frac{\pi x}{180}$ rad | $\lim_{x\to 0}\frac{\sin x^\circ}{x} = \frac{\pi}{180}$ |
| Assuming $\limsup(a_n+b_n) = \limsup a_n + \limsup b_n$ | Only inequality holds: $\limsup(a_n+b_n) \le \limsup a_n + \limsup b_n$ | Test $a_n = (-1)^n, b_n = (-1)^{n+1}$ |

---

## Topics in This Chapter
1. [01 — Limits, $\limsup$/$\liminf$, and Derivatives](./01-limits-limsup-and-derivatives.md)
