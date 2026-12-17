# 01 — Statements, Logical Connectives & Laws

> **Chapter:** 23-mathematical-reasoning  
> **Tags:** `#high-yield` `#revise`

---

## Quick-Recall Table (See X → Do Y)

| Question Trigger (If you see...) | Instant Move (10-sec Formula / Trick) | Tag |
|---|---|---|
| $p \Rightarrow q$ truth value | False **only** when $p = T, q = F$ ("TFF") | `#10sec` |
| $p \Leftrightarrow q$ truth value | True when both $p, q$ are $T$ or both $F$ | `#10sec` |
| Contrapositive of $p \Rightarrow q$ | $\sim q \Rightarrow \sim p$ (logically equivalent to $p \Rightarrow q$) | `#high-yield` |
| Converse & Inverse of $p \Rightarrow q$ | Converse: $q \Rightarrow p$; Inverse: $\sim p \Rightarrow \sim q$ (both equivalent) | `#10sec` |

---

## 1.1 Statements, Negation & Compound Variants

### A. What Counts as a Logical Statement?

| Sentence Type | Is It a Statement? | Key Rule & Examples |
|---|---|---|
| **Assertive / Declarative** | **Yes** | Either True or False, never both (**Law of Excluded Middle**) — e.g., *"The Sun is a star."* |
| **Imperative** | **No** | Orders, requests, suggestions — e.g., *"Do your homework."*, *"Sit down."* |
| **Exclamatory** | **No** | Emotions, wishes — e.g., *"Wow! That's a great six."*, *"May God help you!"* |
| **Interrogative** | **No** | Questions — e.g., *"Where do you live?"*, *"Can you do this?"* |
| **Paradox** | **No** | Simultaneously true & false — cannot be assigned a unique truth value |

### B. Negation ($\sim p$) & Conditional Variants ($p \Rightarrow q$)

| Concept | Formula / Phrasing | Equivalent To |
|---|---|---|
| **Negation ($\sim p$)** | *"It is false that $p$"*, *"It is not true that $p$"*, *"It is not the case that $p$"*, or adding *"not"* | Flips $T \leftrightarrow F$ |
| **Conditional** | $p \Rightarrow q$ | **Contrapositive** ($\sim q \Rightarrow \sim p$) |
| **Contrapositive** | $\sim q \Rightarrow \sim p$ | **Conditional** ($p \Rightarrow q$) |
| **Converse** | $q \Rightarrow p$ | **Inverse** ($\sim p \Rightarrow \sim q$) |
| **Inverse** | $\sim p \Rightarrow \sim q$ | **Converse** ($q \Rightarrow p$) |

---

## 1.2 Truth Tables & Connective Wording

### A. Combined Truth Table

| $p$ | $q$ | Disjunction ($p \lor q$) | Conjunction ($p \land q$) | Conditional ($p \Rightarrow q \equiv \sim p \lor q$) | Biconditional ($p \Leftrightarrow q$) |
|---|---|---|---|---|---|
| $T$ | $T$ | $T$ | $T$ | $T$ | $T$ |
| $T$ | $F$ | $T$ | $F$ | **$F$** | $F$ |
| $F$ | $T$ | $T$ | $F$ | $T$ | $F$ |
| $F$ | $F$ | $F$ | $F$ | $T$ | **$T$** |

### B. Exam Wording & Key Rules

| Connective | Exam Wording | When Is It True / False? |
|---|---|---|
| **Disjunction ($p \lor q$)** | *"$p$ or $q$"* | **False** only when both $p, q$ are False |
| **Conjunction ($p \land q$)** | *"$p$ and $q$"* | **True** only when both $p, q$ are True |
| **Conditional ($p \Rightarrow q$)** | *"If $p$ then $q$"*, *"$p$ implies $q$"*, *"$p$ is sufficient for $q$"*, *"$q$ is necessary for $p$"* | **False** only when $p = T, q = F$ (**"TFF"**) |
| **Biconditional ($p \Leftrightarrow q$)** | *"$p$ iff $q$"*, *"$p$ is necessary and sufficient for $q$"* | **True** when both $p, q$ are $T$ or both $F$ |

> **Terminology:** In $p \Rightarrow q$, $p$ is the **hypothesis / antecedent** and $q$ is the **conclusion / consequent**.

---

## 1.3 Tautology, Contradiction, Contingency & Laws

### A. Classification of Compound Statements

| Type | Definition | Classic Example |
|---|---|---|
| **Tautology ($T$)** | Always **True** for all truth values | $p \lor \sim p$ |
| **Fallacy / Contradiction ($C$)** | Always **False** for all truth values | $p \land \sim p$ |
| **Contingency** | Sometimes True, sometimes False | $\sim p \cup q$ (depends on $p, q$) |

### B. Core Logical Laws

| Law | Formula 1 | Formula 2 |
|---|---|---|
| **De Morgan's Law** | $\sim(p \lor q) \equiv \sim p \land \sim q$ | $\sim(p \land q) \equiv \sim p \lor \sim q$ |
| **Involution Law** | $\sim(\sim p) \equiv p$ | — |
| **Complement Laws** | $p \lor \sim p = T$, $\;\sim T = C$ | $p \land \sim p = C$, $\;\sim C = T$ |
| **Identity Laws** | $p \lor T = T$, $\;p \lor C = p$ | $p \land T = p$, $\;p \land C = C$ |
| **Duality** | Replace $\land \leftrightarrow \lor$ ($T \leftrightarrow C$) | Dual of $(p \land q) \lor r$ is $(p \lor q) \land r$ |

---

## Tricks & Shortcuts

### Trick 1: Equivalent Pairs Shortcut `#10sec`
- **Rule:** **Conditional $\equiv$ Contrapositive** ($p \Rightarrow q \equiv \sim q \Rightarrow \sim p$), and **Converse $\equiv$ Inverse** ($q \Rightarrow p \equiv \sim p \Rightarrow \sim q$). Therefore, $(\sim q \Rightarrow \sim p) \Leftrightarrow (p \Rightarrow q)$ is **always a tautology**.
- **Example:** In MCQs asking for a statement equivalent to "If it rains, I stay home", immediately pick the contrapositive: "If I do not stay home, it did not rain."

### Trick 2: Venn-Set Test for Tautology / Contradiction / Contingency `#10sec` `#high-yield`
- **Rule:** Treat $p$ and $q$ as sets in $p \Rightarrow q$:
  - If **$p \subseteq q$** $\Rightarrow$ Always **Tautology**.
  - If **$p \cap q = \emptyset$** (nothing common) $\Rightarrow$ **Contradiction**.
  - If **$p \cap q \ne \emptyset$** (partial overlap) $\Rightarrow$ **Contingency**.
  - For **$p \Leftrightarrow q$**: Tautology if $p = q$, otherwise Contingency.
- **Example:** Test $(p \land q) \Rightarrow p$: since $(P \cap Q) \subseteq P$, it is immediately a **Tautology** without drawing a truth table.
