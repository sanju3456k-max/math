# Chapter 21: Abstract Algebra — Compact Revision Sheet

> **1-Page Revision:** Scan all three tables below before mocks or on exam morning.

## 1. Core Formulas & Definitions

| Concept | Formula / Condition | Key Example / Note |
|---|---|---|
| **Lagrange's Theorem** | $\|H\|$ divides $\|G\|$; $\text{ord}(a) \mid \|G\|$ | Converse fails: $A_4$ ($12$) has no subgroup of order $6$ |
| **Cyclic Groups** | $\mathbb{Z}_n$ has $\phi(n)$ generators; $\text{ord}(a^k) = \frac{n}{\gcd(n,k)}$ | Unique subgroup of order $d$ for each $d \mid n$ |
| **Normal & Quotient** | $N \trianglelefteq G \iff gNg^{-1} = N$; $\|G/N\| = \|G\|/\|N\|$ | First Isom: $G/\ker\phi \cong \text{Im}\phi$ |
| **Permutations ($S_n, A_n$)** | $\|S_n\| = n!$; $\|A_n\| = n!/2$; $\text{ord}(\sigma) = \text{LCM}(\text{cycle lengths})$ | Cayley: $G \hookrightarrow \text{Sym}(G)$ |
| **Class Eqn & Sylow** | $\|G\| = \|Z(G)\| + \sum [G:C_G(x)]$; $n_p \equiv 1\;(p)$ and $n_p \mid m$ | $n_p = 1 \iff$ Sylow $p$-subgroup is normal |
| **Prime & Maximal Ideals** | $I$ prime $\iff R/I$ ID; $I$ maximal $\iff R/I$ Field | Maximal $\implies$ Prime (in comm. ring with $1$) |
| **Domain Hierarchy** | $\text{Field} \subset \text{ED} \subset \text{PID} \subset \text{UFD} \subset \text{ID}$ | $\mathbb{Z}[x]$ is UFD, not PID; $\mathbb{Z}[\sqrt{-5}]$ is ID, not UFD |

---

## 2. See X → Do Y (10-Sec Triggers)

| Question Trigger (If you see...) | Instant Move (Shortcut / Mnemonic) | Tag |
|---|---|---|
| Group of order $p$ or $p^2$ ($p$ prime) | Order $p \Rightarrow$ **cyclic**; Order $p^2 \Rightarrow$ **abelian** | `#10sec` |
| Order of $(1\,2\,3)(4\,5)$ in $S_5$ | $\text{lcm}(3, 2) = 6$ | `#10sec` |
| Number of homomorphisms $\mathbb{Z}_m \to \mathbb{Z}_n$ | $\gcd(m, n)$ | `#10sec` |
| Is $\langle f(x) \rangle$ maximal in $F[x]$? | Yes $\iff f(x)$ is **irreducible** over $F$ | `#high-yield` |
| Subgroup of index $2$ | Always **normal** in $G$ | `#10sec` |

---

## 3. Trap & Edge-Case Checklist

| Common Trap | Correct Rule | Quick Check |
|---|---|---|
| Assuming abelian $\implies$ cyclic | False! $V_4 = \mathbb{Z}_2 \times \mathbb{Z}_2$ is abelian, not cyclic | Max element order in $V_4$ is $2 < 4$ |
| Assuming converse of Lagrange's Theorem | False in general; only holds for cyclic/nilpotent/Sylow prime powers | $A_4$ has no subgroup of order $6$ |
| Assuming prime ideal $\implies$ maximal ideal | False in general: $\langle x \rangle$ in $\mathbb{Z}[x]$ is prime ($\mathbb{Z}[x]/\langle x\rangle \cong \mathbb{Z}$), not maximal | $\langle 0 \rangle$ in $\mathbb{Z}$ is prime, not maximal |

---

## Topics in This Chapter
1. [01 — Groups, Sylow Theorems & Rings](./01-groups-and-rings.md)
