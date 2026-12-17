# Chapter 25: Probability — Flash Table

## 1. Core Formulas & Definitions

| Concept | Formula |
| :--- | :--- |
| **Conditional & Independence** | $P(A \mid B) = \frac{P(A \cap B)}{P(B)}$; Indep $\iff P(A \cap B) = P(A)P(B)$ |
| **Bayes' Theorem** | $P(E_i \mid A) = \frac{P(E_i)P(A \mid E_i)}{\sum_j P(E_j)P(A \mid E_j)}$ |
| **Binomial $B(n, p)$** | $P(X=k) = \binom{n}{k}p^k q^{n-k}$, $\mu = np$, $\sigma^2 = npq$ |
| **Variance & Covariance** | $\text{Var}(aX+b) = a^2\text{Var}(X)$; $\text{Cov}(X,Y) = E[XY] - E[X]E[Y]$ |
| **Characteristic Function** | $\varphi_X(t) = E[e^{itX}]$, $E[X^k] = i^{-k}\varphi_X^{(k)}(0)$ |
| **Markov / Chebyshev** | $P(X \ge a) \le \frac{E[X]}{a}$; $P(|X-\mu| \ge k\sigma) \le \frac{1}{k^2}$ |
| **Jensen's Inequality** | $g(E[X]) \le E[g(X)]$ for convex $g$ |
| **Central Limit Theorem** | $\frac{\bar{X}_n - \mu}{\sigma/\sqrt{n}} \xrightarrow{d} N(0, 1)$ |

## 2. See X → Do Y (10-Sec Triggers)

| See X | Do Y |
| :--- | :--- |
| "Mutually exclusive" | $P(A \cap B) = 0$ and $P(A \cup B) = P(A) + P(B)$ |
| "Independent" | $P(A \cap B) = P(A)P(B)$ |
| Posterior prob $P(\text{cause} \mid \text{effect})$ | Apply Bayes' Theorem |
| Independent sum $X + Y$ | $\varphi_{X+Y}(t) = \varphi_X(t)\varphi_Y(t)$; $\text{Var}(X \pm Y) = \text{Var}(X)+\text{Var}(Y)$ |
| Convergence hierarchy | $\text{a.s.} \implies P \implies d$ and $L^2 \implies P \implies d$ |
| WLLN vs SLLN | WLLN: $\bar{X}_n \xrightarrow{P} \mu$; SLLN: $\bar{X}_n \xrightarrow{\text{a.s.}} \mu$ |

## 3. Trap & Edge-Case Checklist

- **Trap:** Confusing "mutually exclusive" with "independent". **Fix:** For $P(A), P(B) > 0$, mutually exclusive events are **never** independent ($0 \neq P(A)P(B)$).
- **Trap:** Writing $\text{Var}(X - Y) = \text{Var}(X) - \text{Var}(Y)$. **Fix:** For independent $X, Y$, $\text{Var}(X - Y) = \text{Var}(X) + \text{Var}(Y)$ (variances always **add**!).
- **Trap:** Assuming $\text{Cov}(X, Y) = 0 \implies X, Y$ independent. **Fix:** Independence $\implies \text{Cov}=0$, NOT the converse (except for bivariate normal).
- **Trap:** Thinking MGF always exists. **Fix:** MGF may not exist (e.g., Cauchy distribution), whereas Characteristic Function $\varphi_X(t) = E[e^{itX}]$ **always** exists.

## Topics in This Chapter

- [01. Probability, Distributions & Limit Theorems](./01-probability-distributions-and-theorems.md)
