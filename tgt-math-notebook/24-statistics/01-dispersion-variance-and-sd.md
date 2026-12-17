# Measures of Dispersion, Variance & Standard Deviation

## Quick-Recall Table (See X → Do Y)

| If you see (X) | Do this immediately (Y) |
| :--- | :--- |
| "Mean deviation is minimum about..." | Always **Median** ($M$); $\sum |x_i - A|$ is minimized at $A = \text{Median}$ |
| "Sum of squares of deviations is minimum about..." | Always **Mean** ($\bar{x}$); $\sum (x_i - A)^2$ is minimized at $A = \bar{x}$ |
| Data shifted by $+a$ ($y_i = x_i + a$) | **Dispersion unchanged**: Range, MD, Variance, SD stay identical! |
| Data scaled by $k$ ($y_i = k x_i$) | $\text{SD}(y) = |k|\,\text{SD}(x)$; $\text{MD}(y) = |k|\,\text{MD}(x)$; $\text{Var}(y) = k^2\text{Var}(x)$ |
| Grouped data with large class midpoints $x_i$ | Use **Step-Deviation Method**: $u_i = \frac{x_i - A}{h}$, $\sigma = h\sqrt{\frac{\sum f_i u_i^2}{N} - \left(\frac{\sum f_i u_i}{N}\right)^2}$ |
| Two distributions with **equal means** | Compare **Variance / SD** (or $CV$): smaller $\sigma$ (or $CV$) = **more consistent** |
| Two distributions with **different means** | Must compare **Coefficient of Variation**: $CV = \frac{\sigma}{\bar{x}} \times 100\%$ |

---

## 1.1 Measures of Dispersion: Overview

Averages (Mean, Median, Mode) tell us the **center** of data, while **Measures of Dispersion** tell us how **spread out** the data is around the center.

| Measure | Type | Formula (Ungrouped) | Key Property |
| :--- | :--- | :--- | :--- |
| **Range** | Absolute | $R = X_{\max} - X_{\min}$ | Depends only on extreme values |
| **Quartile Deviation (QD)** | Absolute | $QD = \frac{Q_3 - Q_1}{2}$ | Not affected by extreme values |
| **Mean Deviation (MD)** | Absolute | $MD(A) = \frac{1}{n}\sum |x_i - A|$ | Ignores signs via modulus; min at $A = \text{Median}$ |
| **Variance ($\sigma^2$)** | Absolute | $\sigma^2 = \frac{1}{n}\sum (x_i - \bar{x})^2$ | Unit is $(\text{unit})^2$; min sum of squares at $\bar{x}$ |
| **Standard Deviation ($\sigma$)** | Absolute | $\sigma = \sqrt{\text{Variance}}$ | Same unit as data; best algebraic measure |
| **Coefficient of Variation ($CV$)** | Relative | $CV = \frac{\sigma}{\bar{x}} \times 100\%$ | Unitless; compares variability across different scales |

---

## 1.2 Mean Deviation (MD)

Mean deviation about a central value $A$ (usually Mean $\bar{x}$ or Median $M$):

| Data Type | Mean Deviation about Mean ($\bar{x}$) | Mean Deviation about Median ($M$) |
| :--- | :--- | :--- |
| **Ungrouped ($n$ items)** | $MD(\bar{x}) = \frac{1}{n}\sum_{i=1}^n |x_i - \bar{x}|$ | $MD(M) = \frac{1}{n}\sum_{i=1}^n |x_i - M|$ |
| **Grouped / Discrete ($N = \sum f_i$)** | $MD(\bar{x}) = \frac{1}{N}\sum_{i=1}^k f_i |x_i - \bar{x}|$ | $MD(M) = \frac{1}{N}\sum_{i=1}^k f_i |x_i - M|$ |

- **For Continuous Frequency Distribution:** $x_i$ is the **midpoint** of the $i$-th class interval, and:
  $$M = l + \left(\frac{\frac{N}{2} - C}{f}\right)h$$
  where $l$ = lower limit of median class, $C$ = cumulative frequency before median class, $f$ = frequency of median class, $h$ = class width.
- **Coefficient of Mean Deviation:** $\frac{MD(\bar{x})}{\bar{x}}$ or $\frac{MD(M)}{M}$.

---

## 1.3 Variance & Standard Deviation (Ungrouped & Grouped)

### 1. Ungrouped Data ($x_1, x_2, \dots, x_n$)
- **Definition Formula:**
  $$\sigma^2 = \frac{1}{n}\sum_{i=1}^n (x_i - \bar{x})^2, \qquad \sigma = \sqrt{\frac{1}{n}\sum_{i=1}^n (x_i - \bar{x})^2}$$
- **Computational (Shortcut) Formula:**
  $$\sigma^2 = \frac{1}{n}\sum_{i=1}^n x_i^2 - \bar{x}^2 = \frac{1}{n}\sum_{i=1}^n x_i^2 - \left(\frac{1}{n}\sum_{i=1}^n x_i\right)^2$$
- **Note on Sample vs Population:** In NCERT / Master Cadre syllabus, variance of a dataset of size $n$ uses $\frac{1}{n}$ (population formula) unless "unbiased sample variance" $s^2 = \frac{1}{n-1}\sum (x_i - \bar{x})^2$ is explicitly asked.

### 2. Grouped / Frequency Data ($N = \sum f_i$)
| Method | Mean ($\bar{x}$) | Variance ($\sigma^2$) | Standard Deviation ($\sigma$) |
| :--- | :--- | :--- | :--- |
| **Direct** | $\frac{\sum f_i x_i}{N}$ | $\frac{\sum f_i (x_i - \bar{x})^2}{N} = \frac{\sum f_i x_i^2}{N} - \bar{x}^2$ | $\sqrt{\frac{\sum f_i x_i^2}{N} - \bar{x}^2}$ |
| **Assumed Mean** ($d_i = x_i - A$) | $A + \frac{\sum f_i d_i}{N}$ | $\frac{\sum f_i d_i^2}{N} - \left(\frac{\sum f_i d_i}{N}\right)^2$ | $\sqrt{\frac{\sum f_i d_i^2}{N} - \left(\frac{\sum f_i d_i}{N}\right)^2}$ |
| **Step-Deviation** ($u_i = \frac{x_i - A}{h}$) | $A + h\frac{\sum f_i u_i}{N}$ | $h^2\left[\frac{\sum f_i u_i^2}{N} - \left(\frac{\sum f_i u_i}{N}\right)^2\right]$ | $h\sqrt{\frac{\sum f_i u_i^2}{N} - \left(\frac{\sum f_i u_i}{N}\right)^2}$ |

---

## 1.4 Properties of Variance & Standard Deviation

1. **Change of Origin & Scale:** If $y_i = \frac{x_i - a}{h}$ (i.e., $x_i = a + h y_i$):
   $$\bar{x} = a + h\bar{y}, \qquad \sigma_x = |h|\,\sigma_y, \qquad \sigma_x^2 = h^2 \sigma_y^2$$
   *(Shift $a$ has ZERO effect on variance or SD; only scaling $h$ matters!)*
2. **Non-Negativity:** $\sigma^2 \ge 0$ and $\sigma \ge 0$. Equality ($\sigma = 0$) holds if and only if all observations are **identical**.
3. **Standard Natural Number Results (Memorize!):**
   - First $n$ natural numbers $1, 2, \dots, n$: $\bar{x} = \frac{n+1}{2}$, $\sigma^2 = \frac{n^2 - 1}{12}$.
   - First $n$ odd natural numbers $1, 3, \dots, 2n-1$: $\bar{x} = n$, $\sigma^2 = \frac{n^2 - 1}{3}$.
   - First $n$ even natural numbers $2, 4, \dots, 2n$: $\bar{x} = n+1$, $\sigma^2 = \frac{n^2 - 1}{3}$.
4. **Combined Variance of Two Groups:** Given sizes $n_1, n_2$, means $\bar{x}_1, \bar{x}_2$, variances $\sigma_1^2, \sigma_2^2$:
   $$\bar{x} = \frac{n_1\bar{x}_1 + n_2\bar{x}_2}{n_1 + n_2}, \qquad \sigma^2 = \frac{n_1(\sigma_1^2 + d_1^2) + n_2(\sigma_2^2 + d_2^2)}{n_1 + n_2}$$
   where $d_1 = \bar{x}_1 - \bar{x}$ and $d_2 = \bar{x}_2 - \bar{x}$.
5. **Empirical Relation (Moderately Skewed / Normal Distribution):**
   $$6\,QD \approx 5\,MD \approx 4\,\sigma \quad \text{or} \quad QD = \frac{2}{3}\sigma, \quad MD = \frac{4}{5}\sigma$$

---

## 1.5 Analysis of Frequency Distributions (Equal Means, Different Variances & CV)

When comparing two series $A$ and $B$:

- **Coefficient of Variation (CV):**
  $$CV = \frac{\sigma}{\bar{x}} \times 100 \quad (\bar{x} \neq 0)$$
- **Case 1: Equal Means ($\bar{x}_A = \bar{x}_B$)**
  - Since $\bar{x}_A = \bar{x}_B$, comparing $CV_A$ and $CV_B$ is equivalent to directly comparing $\sigma_A$ and $\sigma_B$ (or $\sigma_A^2$ and $\sigma_B^2$).
  - The series with **smaller variance / SD** has values clustered more tightly around the mean $\implies$ **more consistent / stable / uniform**.
  - The series with **larger variance / SD** is **more variable / dispersed**.
- **Case 2: Unequal Means ($\bar{x}_A \neq \bar{x}_B$) or Different Units**
  - Direct comparison of $\sigma_A$ and $\sigma_B$ is **invalid** (e.g., heights in cm vs weights in kg, or salaries of CEOs vs clerks).
  - Always use **$CV$**: **smaller $CV \implies$ more consistent**; **larger $CV \implies$ more variable**.

---

## Tricks & Shortcuts

### Trick 1: Variance of Any Arithmetic Progression (AP)
- **Rule:** If $n$ numbers form an AP with common difference $d$, their variance is identical to $d^2$ times the variance of $1, 2, \dots, n$:
  $$\sigma^2 = d^2 \cdot \frac{n^2 - 1}{12}$$
- **Example:** Find the variance of $5, 8, 11, 14, 17$. Here $n = 5$ and $d = 3$.
  $$\sigma^2 = 3^2 \cdot \frac{5^2 - 1}{12} = 9 \cdot \frac{24}{12} = 18$$

### Trick 2: Variance of Two Numbers $a$ and $b$
- **Rule:** For just 2 observations $a$ and $b$, $\text{SD} = \frac{|a - b|}{2}$ and $\text{Variance} = \frac{(a - b)^2}{4}$.
- **Example:** If two observations are $10$ and $22$, $\sigma = \frac{|22 - 10|}{2} = 6$ and $\sigma^2 = 36$ (no need to compute the mean!).

### Trick 3: Missing Observation via Mean & Variance
- **Rule:** Use $\sum x_i = n\bar{x}$ to get the sum of missing observations, and $\sum x_i^2 = n(\sigma^2 + \bar{x}^2)$ to get the sum of their squares. Then solve $(x - y)^2 = 2(x^2 + y^2) - (x + y)^2$!
- **Example:** Mean of 5 items is $4$ and variance is $5.2$. Three items are $1, 2, 6$. Find the other two ($a, b$).
  - $a + b = 5(4) - (1+2+6) = 11$.
  - $a^2 + b^2 = 5(5.2 + 16) - (1 + 4 + 36) = 106 - 41 = 65$.
  - $(a - b)^2 = 2(65) - 11^2 = 130 - 121 = 9 \implies a - b = 3 \implies (a, b) = (7, 4)$.
