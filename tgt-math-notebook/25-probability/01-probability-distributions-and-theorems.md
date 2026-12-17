# Probability, Distributions & Limit Theorems

## Quick-Recall Table (See X → Do Y)

| If you see (X) | Do this immediately (Y) |
| :--- | :--- |
| "Independent events $A, B$" | $P(A \cap B) = P(A)P(B)$ (NOT $P(A \cap B) = 0$, which is mutually exclusive!) |
| "At least one occurs" | Use complement: $1 - P(\text{none occurs})$ |
| "Given that $A$ occurred, find prob of cause $E_i$" | **Bayes' Theorem**: $P(E_i \mid A) = \frac{P(E_i)P(A \mid E_i)}{\sum P(E_j)P(A \mid E_j)}$ |
| $n$ independent trials, constant $p$, count $X$ | **Binomial** $B(n, p)$: $\mu = np$, $\sigma^2 = npq$, $P(X=k) = \binom{n}{k}p^k q^{n-k}$ |
| Tail bound with only $\mu$ (and $X \ge 0$) | **Markov's Inequality**: $P(X \ge a) \le \frac{E[X]}{a}$ |
| Tail bound with $\mu$ and $\sigma^2$ | **Chebyshev's Inequality**: $P(|X - \mu| \ge k\sigma) \le \frac{1}{k^2}$ |
| Characteristic function $\varphi_X(t) = E[e^{itX}]$ | $k$-th moment: $E[X^k] = i^{-k}\varphi_X^{(k)}(0)$; sum of indep. RVs $\implies$ multiply $\varphi$ |
| Standardized sum of i.i.d. RVs ($n \to \infty$) | **Central Limit Theorem**: $\frac{\bar{X}_n - \mu}{\sigma/\sqrt{n}} \xrightarrow{d} N(0, 1)$ |

---

## 1.1 Random Experiments, Sample Spaces & Axiomatic Probability

- **Random Experiment:** An experiment whose outcome cannot be predicted with certainty, though all possible outcomes are known.
- **Sample Space ($S$):** Set of all possible outcomes (sample points).
- **Event ($E$):** Any subset $E \subseteq S$.

### Kolmogorov's Axioms of Probability
For a sample space $S$ and events $A, B \subseteq S$:
1. **Non-negativity:** $P(A) \ge 0$.
2. **Normalization:** $P(S) = 1$.
3. **Countable Additivity:** For mutually exclusive events $A_1, A_2, \dots$ ($A_i \cap A_j = \emptyset$), $P\left(\bigcup_{i=1}^\infty A_i\right) = \sum_{i=1}^\infty P(A_i)$.

### Core Identities
- $P(\emptyset) = 0$, $P(A') = 1 - P(A)$, $0 \le P(A) \le 1$.
- **Addition Theorem:** $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.
- **De Morgan's Laws:** $P(A' \cap B') = 1 - P(A \cup B)$; $P(A' \cup B') = 1 - P(A \cap B)$.

---

## 1.2 Conditional Probability, Multiplication Theorem & Independence

- **Conditional Probability:** Probability of $A$ given $B$ has occurred ($P(B) > 0$):
  $$P(A \mid B) = \frac{P(A \cap B)}{P(B)}$$
- **Multiplication Theorem:**
  $$P(A \cap B) = P(A)P(B \mid A) = P(B)P(A \mid B)$$
  For 3 events: $P(A \cap B \cap C) = P(A)P(B \mid A)P(C \mid A \cap B)$.
- **Independent Events:** $A$ and $B$ are independent iff $P(A \cap B) = P(A)P(B)$.
  - If $A, B$ are independent, then $(A, B')$, $(A', B)$, and $(A', B')$ are also independent!
  - **Pairwise vs Mutual Independence:** For 3 events, mutual independence requires pairwise independence **AND** $P(A \cap B \cap C) = P(A)P(B)P(C)$.

---

## 1.3 Law of Total Probability & Bayes' Theorem

Let $E_1, E_2, \dots, E_n$ be a **partition** of $S$ (mutually exclusive and exhaustive, $P(E_i) > 0$). For any event $A$:

- **Law of Total Probability:**
  $$P(A) = \sum_{i=1}^n P(E_i) P(A \mid E_i)$$
- **Bayes' Theorem (Posterior Probability):**
  $$P(E_i \mid A) = \frac{P(E_i) P(A \mid E_i)}{\sum_{j=1}^n P(E_j) P(A \mid E_j)}$$

![Bayes Theorem Partition and Binomial Distribution](./assets/01-binomial-and-bayes.svg)

---

## 1.4 Random Variables, Mean & Variance

A **Random Variable (RV)** $X: S \to \mathbb{R}$ assigns a real number to each outcome.

| Property | Discrete RV (PMF $p(x_i) = P(X=x_i)$) | Continuous RV (PDF $f(x)$) |
| :--- | :--- | :--- |
| **Validity** | $p(x_i) \ge 0$, $\sum_i p(x_i) = 1$ | $f(x) \ge 0$, $\int_{-\infty}^{\infty} f(x)\,dx = 1$ |
| **CDF $F(x) = P(X \le x)$** | $\sum_{x_i \le x} p(x_i)$ | $\int_{-\infty}^{x} f(t)\,dt$, and $f(x) = F'(x)$ |
| **Mean ($\mu = E[X]$)** | $\sum_i x_i p(x_i)$ | $\int_{-\infty}^{\infty} x f(x)\,dx$ |
| **Variance ($\sigma^2 = \text{Var}(X)$)** | $E[X^2] - (E[X])^2 = \sum x_i^2 p(x_i) - \mu^2$ | $\int_{-\infty}^{\infty} x^2 f(x)\,dx - \mu^2$ |

- **Linearity of Expectation:** $E[aX + bY + c] = aE[X] + bE[Y] + c$ (always true, even if dependent!).
- **Variance Scaling:** $\text{Var}(aX + b) = a^2\text{Var}(X)$.
- **Sum of Independent RVs:** $\text{Var}(X \pm Y) = \text{Var}(X) + \text{Var}(Y)$ (note the $+$ sign even for $X - Y$!).

---

## 1.5 Bernoulli Trials & Binomial Distribution

- **Bernoulli Trial:** A single experiment with 2 outcomes: Success (prob $p$) and Failure (prob $q = 1 - p$).
  - Mean $= p$, Variance $= pq$.
- **Binomial Distribution $X \sim B(n, p)$:** Number of successes in $n$ independent Bernoulli trials:
  $$P(X = k) = \binom{n}{k} p^k q^{n-k}, \quad k = 0, 1, \dots, n$$
  - **Mean:** $\mu = np$.
  - **Variance:** $\sigma^2 = npq$ (note: $\text{Mean} > \text{Variance}$ always for Binomial!).
  - **Mode:** Integer part of $(n+1)p$. If $(n+1)p$ is an integer $m$, it is bimodal at $m$ and $m-1$.

---

## 1.6 Expectation, Moments, Marginal & Conditional Distributions

### Moments & Moment Generating Function (MGF)
- **$r$-th Raw Moment (about origin):** $\mu_r' = E[X^r]$.
- **$r$-th Central Moment (about mean):** $\mu_r = E[(X - \mu)^r]$ ($\mu_1 = 0$, $\mu_2 = \sigma^2$).
- **MGF:** $M_X(t) = E[e^{tX}]$, with $\mu_r' = M_X^{(r)}(0)$.

### Joint, Marginal & Conditional Distributions (2D RV $(X, Y)$)
| Concept | Discrete $(X, Y)$ | Continuous $(X, Y)$ |
| :--- | :--- | :--- |
| **Joint** | $p(x, y) = P(X=x, Y=y)$ | $f(x, y) \ge 0$, $\iint f(x, y)\,dx\,dy = 1$ |
| **Marginal of $X$** | $p_X(x) = \sum_y p(x, y)$ | $f_X(x) = \int_{-\infty}^{\infty} f(x, y)\,dy$ |
| **Conditional $Y \mid X=x$** | $p_{Y|X}(y \mid x) = \frac{p(x, y)}{p_X(x)}$ | $f_{Y|X}(y \mid x) = \frac{f(x, y)}{f_X(x)}$ |
| **Independence** | $p(x, y) = p_X(x) p_Y(y)$ | $f(x, y) = f_X(x) f_Y(y)$ |

- **Covariance:** $\text{Cov}(X, Y) = E[(X - \mu_X)(Y - \mu_Y)] = E[XY] - E[X]E[Y]$.
  - If $X, Y$ are independent $\implies \text{Cov}(X, Y) = 0$ (converse is NOT always true!).

---

## 1.7 Characteristic Functions

The **Characteristic Function (CF)** of any RV $X$ is:
$$\varphi_X(t) = E[e^{itX}] = E[\cos(tX)] + i\,E[\sin(tX)], \quad t \in \mathbb{R}$$

- **Key Advantage over MGF:** Always exists for **every** random variable (since $|e^{itX}| = 1$).
- **Properties:**
  1. $\varphi_X(0) = 1$ and $|\varphi_X(t)| \le 1$.
  2. $\varphi_X(-t) = \overline{\varphi_X(t)}$ (Hermitian); $\varphi_X(t)$ is real-valued iff $X$ is symmetric about $0$.
  3. **Linear Transform:** $\varphi_{aX + b}(t) = e^{ibt}\varphi_X(at)$.
  4. **Independent Sum:** If $X, Y$ are independent, $\varphi_{X+Y}(t) = \varphi_X(t)\varphi_Y(t)$.
  5. **Moments:** $E[X^k] = \frac{1}{i^k}\varphi_X^{(k)}(0)$ (when $E[|X|^k] < \infty$).
  6. **Uniqueness Theorem:** Two RVs have the same distribution iff they have the same characteristic function.

---

## 1.8 Probability Inequalities

| Inequality | Condition | Statement |
| :--- | :--- | :--- |
| **Markov's** | $X \ge 0$, $a > 0$ | $P(X \ge a) \le \frac{E[X]}{a}$ |
| **Chebyshev's** | Finite $\mu, \sigma^2$, $k > 0$ | $P(|X - \mu| \ge k\sigma) \le \frac{1}{k^2}$ (or $P(|X - \mu| \ge \epsilon) \le \frac{\sigma^2}{\epsilon^2}$) |
| **Jensen's** | $g(x)$ is **convex** ($g'' \ge 0$) | $g(E[X]) \le E[g(X)]$ (e.g., $(E[X])^2 \le E[X^2]$) |
| **Jensen's (Concave)** | $g(x)$ is **concave** ($g'' \le 0$) | $E[g(X)] \le g(E[X])$ (e.g., $E[\ln X] \le \ln E[X]$) |

---

## 1.9 Modes of Convergence, Laws of Large Numbers & CLT

### Modes of Convergence ($X_n \to X$ as $n \to \infty$)
1. **Almost Sure Convergence ($X_n \xrightarrow{\text{a.s.}} X$):** $P(\lim_{n\to\infty} X_n = X) = 1$.
2. **Convergence in Mean Square ($X_n \xrightarrow{L^2} X$):** $\lim_{n\to\infty} E[(X_n - X)^2] = 0$.
3. **Convergence in Probability ($X_n \xrightarrow{P} X$):** $\lim_{n\to\infty} P(|X_n - X| > \epsilon) = 0$ for all $\epsilon > 0$.
4. **Convergence in Distribution ($X_n \xrightarrow{d} X$):** $\lim_{n\to\infty} F_{X_n}(x) = F_X(x)$ at all continuity points of $F_X$ (equivalent to $\varphi_{X_n}(t) \to \varphi_X(t)$).

- **Hierarchy:**
  $$\text{a.s.} \implies \text{in } P \implies \text{in } d \qquad \text{and} \qquad L^2 \implies \text{in } P \implies \text{in } d$$
  *(Converse holds: $\xrightarrow{d} c$ (a constant) $\implies \xrightarrow{P} c$.)*

### Laws of Large Numbers & Central Limit Theorem
Let $X_1, X_2, \dots$ be i.i.d. with mean $\mu$ and $\bar{X}_n = \frac{1}{n}\sum_{i=1}^n X_i$:
- **Weak Law of Large Numbers (WLLN):** $\bar{X}_n \xrightarrow{P} \mu$ (proved easily using Chebyshev's inequality when $\sigma^2 < \infty$).
- **Strong Law of Large Numbers (SLLN):** $\bar{X}_n \xrightarrow{\text{a.s.}} \mu$ (holds iff $E[|X_1|] < \infty$).
- **Central Limit Theorem (CLT):** If $0 < \sigma^2 < \infty$, then:
  $$Z_n = \frac{\bar{X}_n - \mu}{\sigma / \sqrt{n}} = \frac{\sum_{i=1}^n X_i - n\mu}{\sigma\sqrt{n}} \xrightarrow{d} N(0, 1)$$

---

## Tricks & Shortcuts

### Trick 1: Complementary Probability for "At Least One"
- **Rule:** Whenever a problem asks for $P(\text{at least one success})$ in independent trials or draws, compute $1 - P(\text{all fail})$.
- **Example:** A problem is given to 3 students with solving probabilities $\frac{1}{2}, \frac{1}{3}, \frac{1}{4}$. Probability it is solved $= 1 - \left(1-\frac{1}{2}\right)\left(1-\frac{1}{3}\right)\left(1-\frac{1}{4}\right) = 1 - \frac{1}{2}\cdot\frac{2}{3}\cdot\frac{3}{4} = 1 - \frac{1}{4} = \frac{3}{4}$.

### Trick 2: Identifying a Valid Binomial Mean & Variance
- **Rule:** For a Binomial distribution $B(n, p)$, $\mu = np$ and $\sigma^2 = npq$. Since $0 < q < 1$, **Mean is always strictly greater than Variance** ($\mu > \sigma^2$), and $q = \frac{\sigma^2}{\mu}$, $p = 1 - q$, $n = \frac{\mu}{p}$ (must be a positive integer!).
- **Example:** If $\mu = 4$ and $\sigma^2 = 3$, then $q = \frac{3}{4}$, $p = \frac{1}{4}$, and $n = \frac{4}{1/4} = 16$. If someone claims $\mu = 4, \sigma^2 = 5$, it is **impossible** for a Binomial RV!

### Trick 3: Characteristic Function of Standard Distributions
- **Rule:** Memorize the 3 most-tested CFs to spot distributions or find sums instantly:
  - **Bernoulli($p$):** $q + pe^{it}$; **Binomial($n,p$):** $(q + pe^{it})^n$.
  - **Poisson($\lambda$):** $e^{\lambda(e^{it} - 1)}$.
  - **Normal $N(\mu, \sigma^2)$:** $e^{i\mu t - \frac{1}{2}\sigma^2 t^2}$.
- **Example:** If $X \sim N(1, 4)$ and $Y \sim N(2, 5)$ are independent, $\varphi_{X+Y}(t) = \varphi_X(t)\varphi_Y(t) = e^{i(3)t - \frac{1}{2}(9)t^2}$, so $X + Y \sim N(3, 9)$ immediately!
