# Chapter 08: Trigonometric Functions — Compact Revision Sheet

> **1-Page Revision:** Scan all three tables below before mocks or on exam morning.

## 1. Core Formulas & Definitions

| Concept | Formula / Identity | Key Note |
|---|---|---|
| **Degree $\leftrightarrow$ Radian** | $\text{Rad} = \text{Deg}\times\frac{\pi}{180}$; $l = r\theta$ | $\theta$ must be in radians; $1\text{ rad} \approx 57.3^\circ$ |
| **Pythagorean Identities** | $\sin^2 x + \cos^2 x = 1$; $1+\tan^2 x = \sec^2 x$; $1+\cot^2 x = \csc^2 x$ | From unit circle $x^2+y^2=1$ |
| **Sum & Difference** | $\sin(x\pm y)=\sin x\cos y \pm \cos x\sin y$; $\cos(x\pm y)=\cos x\cos y \mp \sin x\sin y$ | $\tan(x\pm y)=\frac{\tan x \pm \tan y}{1 \mp \tan x\tan y}$ |
| **Double Angle ($2x$)** | $\sin 2x = 2\sin x\cos x$; $\cos 2x = \cos^2 x - \sin^2 x = 2\cos^2 x - 1 = 1 - 2\sin^2 x$ | $1+\cos 2x=2\cos^2 x$, $1-\cos 2x=2\sin^2 x$ |
| **Triple Angle ($3x$)** | $\sin 3x = 3\sin x - 4\sin^3 x$; $\cos 3x = 4\cos^3 x - 3\cos x$ | $\tan 3x = \frac{3\tan x - \tan^3 x}{1 - 3\tan^2 x}$ |
| **General Solutions** | $\sin\theta=\sin\alpha \Rightarrow n\pi+(-1)^n\alpha$; $\cos\theta=\cos\alpha \Rightarrow 2n\pi\pm\alpha$ | $\tan\theta=\tan\alpha \Rightarrow n\pi+\alpha$ ($n\in\mathbb{Z}$) |

---

## 2. See X → Do Y (10-Sec Triggers)

| Question Trigger (If you see...) | Instant Move (Shortcut / Mnemonic) | Tag |
|---|---|---|
| Quadrant sign of trig function | **ASTC**: Q1 All $+$, Q2 $\sin/+$, Q3 $\tan/+$, Q4 $\cos/+$ | `#10sec` |
| Max / Min of $a\cos x + b\sin x$ | $\pm\sqrt{a^2+b^2}$ | `#10sec` |
| $\sin\theta\sin(60^\circ-\theta)\sin(60^\circ+\theta)$ | $\frac{1}{4}\sin 3\theta$ (same for $\cos \to \frac{1}{4}\cos 3\theta$; $\tan \to \tan 3\theta$) | `#10sec` |
| $\sec\theta + \tan\theta = k$ | $\sec\theta - \tan\theta = \frac{1}{k} \Rightarrow$ add/subtract | `#10sec` |
| $\sin^2\theta = \sin^2\alpha$ or $\cos^2\theta = \cos^2\alpha$ | Directly $\theta = n\pi \pm \alpha$ | `#10sec` |

---

## 3. Trap & Edge-Case Checklist

| Common Trap | Correct Rule | Quick Check |
|---|---|---|
| Using degrees in $l = r\theta$ | Convert degrees to radians first | $60^\circ \to \frac{\pi}{3}$ before $l=r\theta$ |
| $\cos C - \cos D$ missing minus sign | $\cos C - \cos D = -2\sin\frac{C+D}{2}\sin\frac{C-D}{2}$ | Or $2\sin\frac{C+D}{2}\sin\frac{D-C}{2}$ |
| Solving $a\cos\theta + b\sin\theta = c$ blindly | Check $|c| \le \sqrt{a^2+b^2}$ first | If $|c| > \sqrt{a^2+b^2}$, **no solution** |
| Dividing by $\sin\theta$ or $\cos\theta$ in equations | Never cancel a variable trig factor; factor it out | Cancelling loses $\sin\theta=0$ roots |

---

## Topics in This Chapter
1. [01 — Trigonometric Identities, Graphs & Equations](./01-trig-identities-graphs-and-equations.md)
- Diagrams stored in [`./assets/`](./assets/)
