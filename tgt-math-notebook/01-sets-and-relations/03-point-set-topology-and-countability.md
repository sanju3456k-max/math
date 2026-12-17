# 03 — Countability, Supremum/Infimum & Point-Set Topology

> **Chapter:** 01-sets-and-relations  
> **Tags:** `#high-yield` `#revise`

---

## Quick-Recall Table (See X → Do Y)

| Question Trigger (If you see...) | Instant Move (10-sec Formula / Trick) | Tag |
|---|---|---|
| Countable vs. Uncountable sets | $\mathbb{N}, \mathbb{Z}, \mathbb{Q}$ are **countable**; $\mathbb{R}, [a,b], \mathbb{R}\setminus\mathbb{Q}$ are **uncountable** | `#10sec` |
| $\sup(S)$ and $\inf(S)$ of a bounded set | Least Upper Bound ($\sup$) and Greatest Lower Bound ($\inf$)—need not belong to $S$ | `#high-yield` |
| Open, Closed, Compact sets in $\mathbb{R}$ | **Heine-Borel:** $S \subseteq \mathbb{R}$ is **compact** $\iff$ **closed and bounded** | `#high-yield` |

---

## 3.1 Intervals, Countable & Uncountable Sets

| Concept | Definition / Notation | Examples |
|---|---|---|
| **Intervals in $\mathbb{R}$** | Open $(a,b)$, Closed $[a,b]$, Half-open $(a,b]$ or $[a,b)$ | $(0,1)$ has no min or max; $[0,1]$ has $\min=0, \max=1$ |
| **Countable Set** | Finite or in bijection with $\mathbb{N}$ (countably infinite) | $\emptyset$, $\\{1,2,3\\}$, $\mathbb{N}$, $\mathbb{Z}$, $\mathbb{Q}$, countable union of countable sets |
| **Uncountable Set** | Infinite set with no bijection to $\mathbb{N}$ | $\mathbb{R}$, $\mathbb{C}$, any non-degenerate interval $(a,b)$, irrationals $\mathbb{R}\setminus\mathbb{Q}$, $P(\mathbb{N})$ |

---

## 3.2 Supremum, Infimum & Point-Set Topology in $\mathbb{R}$

| Concept | Definition | Key Properties & Examples |
|---|---|---|
| **Supremum ($\sup S$)** | Least upper bound (LUB) of $S$ | For $S = (0,1)$, $\sup S = 1 \notin S$; $\max S$ does not exist |
| **Infimum ($\inf S$)** | Greatest lower bound (GLB) of $S$ | For $S = \\{1/n : n\in\mathbb{N}\\}$, $\inf S = 0 \notin S$, $\sup S = 1 \in S$ |
| **Open Set** | Every point is an interior point (contains an $\epsilon$-nbhd) | $(a,b)$, $\mathbb{R}$, $\emptyset$; arbitrary union & finite intersection of open sets are open |
| **Closed Set** | Contains all its limit points (complement is open) | $[a,b]$, finite sets, $\mathbb{Z}$, $\mathbb{R}$, $\emptyset$; arbitrary intersection & finite union of closed sets are closed |
| **Compact Set** | Every open cover has a finite subcover | In $\mathbb{R}^n$: **Compact $\iff$ Closed & Bounded** (e.g., $[a,b]$ is compact; $(a,b)$ and $\mathbb{Z}$ are not) |

---

## Tricks & Shortcuts

### Trick 1: Cardinality & Compactness 5-Second Check `#10sec`
- **Rule:**
  1. Any set formed by **finite/countable operations on $\mathbb{Q}$** is countable; any **interval $(a,b)$ with $a < b$** is uncountable.
  2. In $\mathbb{R}$, test compactness by two words: **"Closed + Bounded?"** (both Yes $\Rightarrow$ Compact).
- **Example:** Is $S = \\{1/n : n \in \mathbb{N}\\} \cup \\{0\\}$ compact? Yes—it is bounded ($[0,1]$) and contains its only limit point $0$ (closed), hence compact!
