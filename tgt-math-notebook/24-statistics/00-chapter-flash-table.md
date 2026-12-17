# Chapter 24: Statistics — Flash Table

## 1. Core Formulas & Definitions

| Concept | Formula |
| :--- | :--- |
| **Mean Deviation** | $MD(A) = \frac{1}{N}\sum f_i |x_i - A|$ ($A = \bar{x}$ or $M$) |
| **Variance (Direct)** | $\sigma^2 = \frac{1}{N}\sum f_i (x_i - \bar{x})^2 = \frac{\sum f_i x_i^2}{N} - \bar{x}^2$ |
| **Variance (Step-Deviation)** | $\sigma^2 = h^2\left[\frac{\sum f_i u_i^2}{N} - \left(\frac{\sum f_i u_i}{N}\right)^2\right]$, $u_i = \frac{x_i - A}{h}$ |
| **Change of Origin & Scale** | If $y = \frac{x - a}{h}$, then $\sigma_x = |h|\sigma_y$ and $\sigma_x^2 = h^2\sigma_y^2$ |
| **Combined Variance** | $\sigma^2 = \frac{n_1(\sigma_1^2 + d_1^2) + n_2(\sigma_2^2 + d_2^2)}{n_1 + n_2}$, $d_i = \bar{x}_i - \bar{x}$ |
| **Coefficient of Variation** | $CV = \frac{\sigma}{\bar{x}} \times 100\%$ |
| **AP Variance ($n$ terms, diff $d$)** | $\sigma^2 = d^2\frac{n^2 - 1}{12}$ |

## 2. See X → Do Y (10-Sec Triggers)

| See X | Do Y |
| :--- | :--- |
| Minimize $\sum |x_i - A|$ | Choose $A = \text{Median}$ |
| Minimize $\sum (x_i - A)^2$ | Choose $A = \text{Mean } (\bar{x})$ |
| Linear transform $y = ax + b$ | $\sigma_y = |a|\sigma_x$ (ignore $+b$) |
| Equal means, compare consistency | Smaller $\sigma^2$ (or $\sigma$) = more consistent |
| Different means / units, compare consistency | Compute $CV = \frac{\sigma}{\bar{x}}\times 100$; smaller $CV$ = more consistent |
| Normal / symmetric relation | $4\sigma \approx 5\,MD \approx 6\,QD$ |

## 3. Trap & Edge-Case Checklist

- **Trap:** Taking $\sigma_y = a\sigma_x$ when $a < 0$ (e.g., $y = 5 - 2x$). **Fix:** Always use absolute value $|a|$: $\sigma_y = |-2|\sigma_x = 2\sigma_x$ (SD is never negative!).
- **Trap:** Forgetting $h^2$ in step-deviation variance (multiplying by $h$ instead of $h^2$). **Fix:** SD scales by $h$, Variance scales by $h^2$.
- **Trap:** Saying "larger $CV$ means more consistent". **Fix:** **Smaller $CV$ = more consistent**; larger $CV$ = more variable.
- **Trap:** Using $\frac{n^2-1}{12}$ for first $n$ odd/even numbers. **Fix:** Odd/even numbers have $d = 2$, so $\sigma^2 = 4\cdot\frac{n^2-1}{12} = \frac{n^2-1}{3}$.

## Topics in This Chapter

- [01. Measures of Dispersion, Variance & Standard Deviation](./01-dispersion-variance-and-sd.md)
