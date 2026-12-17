# Chapter 27: Statics & Equilibrium — Flash Table

## 1. Core Formulas & Definitions

| Concept | Formula |
| :--- | :--- |
| **Parallelogram Law** | $R = \sqrt{P^2 + Q^2 + 2PQ\cos\theta}$, $\tan\phi = \frac{Q\sin\theta}{P + Q\cos\theta}$ |
| **Equal Forces ($P = Q$)** | $R = 2P\cos(\theta/2)$ along angle bisector |
| **Resolved Resultant** | $X = \sum F_i\cos\theta_i$, $Y = \sum F_i\sin\theta_i$, $R = \sqrt{X^2 + Y^2}$ |
| **Moment of a Force** | $M_O = F \cdot d$ (CCW $+$, CW $-$) |
| **Moment of a Couple** | $M = F \cdot p$ (constant about any point in plane) |
| **Lami's Theorem** | $\frac{P}{\sin\alpha} = \frac{Q}{\sin\beta} = \frac{R}{\sin\gamma}$ ($\alpha+\beta+\gamma = 360^\circ$) |
| **$\lambda$-$\mu$ Theorem** | $\lambda\vec{OA} + \mu\vec{OB} = (\lambda + \mu)\vec{OC}$ ($AC:CB = \mu:\lambda$) |
| **Non-Concurrent Equilibrium** | $\sum X = 0$, $\sum Y = 0$, $\sum G = 0$ (or $\sum G_A=\sum G_B=\sum G_C=0$, non-collinear) |

## 2. See X → Do Y (10-Sec Triggers)

| See X | Do Y |
| :--- | :--- |
| $R_{\max}$ and $R_{\min}$ of two forces | $P + Q = R_{\max}$, $\lvert P - Q \rvert = R_{\min}$ |
| 3 concurrent forces in equilibrium | Apply Lami's Theorem $\frac{P}{\sin\alpha} = \frac{Q}{\sin\beta} = \frac{R}{\sin\gamma}$ |
| Couple acting on a rigid body | Only another couple of equal & opposite moment can balance it |
| Sum of moments about any point | By Varignon's / Generalized Theorem, equals moment of resultant $\vec{R}$ |
| $\vec{OA} + \vec{OB}$ | Equals $2\vec{OC}$ where $C$ is midpoint of $AB$ |
| 3 non-collinear points with $\sum G = 0$ | Guarantees complete coplanar equilibrium |

## 3. Trap & Edge-Case Checklist

- **Trap:** In Lami's theorem, taking $\alpha$ as the angle *adjacent* to $P$. **Fix:** $\alpha$ is the angle **opposite** to $P$ (i.e., between $Q$ and $R$).
- **Trap:** Thinking a single force can balance a couple. **Fix:** A couple has zero net force and non-zero net moment; a single force cannot have zero force and non-zero moment.
- **Trap:** Using 3 collinear points for the Three-Moment equilibrium condition. **Fix:** If $A, B, C$ are collinear, $\sum G_A = \sum G_B = \sum G_C = 0$ still allows a resultant force *along* line $ABC$! Points must be **non-collinear**.
- **Trap:** Swapping $\lambda$ and $\mu$ in the division ratio of $AB$. **Fix:** $\lambda\vec{OA} + \mu\vec{OB} = (\lambda+\mu)\vec{OC}$ divides $AB$ in ratio **$\mu : \lambda$** (not $\lambda : \mu$).

## Topics in This Chapter

- [01. Forces, Moments, Couples & Equilibrium](./01-forces-moments-and-equilibrium.md)
