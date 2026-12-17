# Chapter 23: Mathematical Reasoning — Compact Revision Sheet

> **1-Page Revision:** Scan all three tables below before mocks or on exam morning.

## 1. Core Formulas & Definitions

| Concept | Formula / Condition | Key Example / Note |
|---|---|---|
| **Valid Statement** | Assertive/Declarative sentence (True or False, never both) | Imperative, Exclamatory, Interrogative, Paradox = **NOT statements** |
| **Negation ($\sim p$)** | *"It is false / not true / not the case that $p$"* | Flips $T \leftrightarrow F$; $\sim(\sim p) \equiv p$ (Involution) |
| **Disjunction ($p \lor q$)** | False **only** when both $p, q$ are $F$ | Wording: *"$p$ or $q$"* |
| **Conjunction ($p \land q$)** | True **only** when both $p, q$ are $T$ | Wording: *"$p$ and $q$"* |
| **Conditional ($p \Rightarrow q$)** | $\equiv \sim p \lor q$; False **only** when $p=T, q=F$ (**"TFF"**) | *"$p$ is sufficient for $q$"*; *"$q$ is necessary for $p$"* |
| **Biconditional ($p \Leftrightarrow q$)** | True when both $T$ or both $F$ | *"$p$ iff $q$"*; *"$p$ is necessary & sufficient for $q$"* |
| **De Morgan & Complement** | $\sim(p\lor q) \equiv \sim p \land \sim q$; $\sim(p\land q) \equiv \sim p \lor \sim q$ | $p \lor \sim p = T$; $p \land \sim p = C$; $p \lor T = T$; $p \land C = C$ |

---

## 2. See X → Do Y (10-Sec Triggers)

| Question Trigger (If you see...) | Instant Move (Shortcut / Rule) | Tag |
|---|---|---|
| Equivalent to $p \Rightarrow q$ | Pick **Contrapositive** ($\sim q \Rightarrow \sim p$); $(\sim q\Rightarrow\sim p)\Leftrightarrow(p\Rightarrow q)$ is Tautology | `#high-yield` |
| Converse ($q \Rightarrow p$) vs. Inverse | Both are logically equivalent: $(q \Rightarrow p) \equiv (\sim p \Rightarrow \sim q)$ | `#10sec` |
| Is $p \Rightarrow q$ Tautology / Contradiction? | Treat as sets: $p\subseteq q \Rightarrow$ Tautology; $p\cap q=\emptyset \Rightarrow$ Contradiction; overlap $\Rightarrow$ Contingency | `#10sec` |
| Is $p \Leftrightarrow q$ a Tautology? | Tautology only if $p = q$; otherwise Contingency | `#10sec` |
| Find the **Dual** of a statement | Swap $\land \leftrightarrow \lor$ and $T \leftrightarrow C$ (do **not** change $\sim$) | `#10sec` |

---

## 3. Trap & Edge-Case Checklist

| Common Trap | Correct Rule | Quick Check |
|---|---|---|
| Treating $p \Rightarrow q$ as $F$ when $p=F$ | $F \Rightarrow T$ and $F \Rightarrow F$ are both **True** | Remember **"TFF"**: only $T \Rightarrow F$ is $F$ |
| Confusing Converse with Contrapositive | Converse swaps ($q \Rightarrow p$); Contrapositive swaps **and negates** ($\sim q \Rightarrow \sim p$) | Conditional $\equiv$ Contrapositive (NOT Converse) |
| Negating quantifiers/connectives partially | $\sim(p \land q)$ flips $\land$ to $\lor$ as well as negating $p, q$ | Apply De Morgan's Law completely |

---

## Topics in This Chapter
1. [01 — Statements, Logical Connectives & Laws](./01-statements-connectives-and-laws.md)
- Diagrams stored in [`./assets/`](./assets/)
