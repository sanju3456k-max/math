# 01 — Groups, Sylow Theorems & Rings

> **Chapter:** 21-abstract-algebra  
> **Tags:** `#high-yield` `#revise`

---

## Quick-Recall Table (See X → Do Y)

| Question Trigger (If you see...) | Instant Move (10-sec Formula / Trick) | Tag |
|---|---|---|
| Group $G$ of prime order $p$ | Always **cyclic** and **abelian**; no proper non-trivial subgroups | `#10sec` |
| Group $G$ of order $p^2$ ($p$ prime) | Always **abelian** (may be $\mathbb{Z}_{p^2}$ or $\mathbb{Z}_p \times \mathbb{Z}_p$); center $Z(G) \ne \\{e\\}$ | `#high-yield` |
| Number of generators of cyclic group $\mathbb{Z}_n$ | **$\phi(n)$** (elements $k$ with $\gcd(k, n) = 1$) | `#10sec` |
| Subgroup $H$ of index $2$ in $G$ ($[G:H]=2$) | Always **normal** in $G$ ($H \trianglelefteq G$) | `#10sec` |
| Order of permutation $\sigma$ in $S_n$ | **LCM of lengths** of its disjoint cycles | `#10sec` |
| First Isomorphism Theorem (Groups) | $G / \ker(\phi) \cong \text{Im}(\phi)$ | `#high-yield` |
| Prime vs Maximal Ideal in comm. ring $R$ with $1$ | $I$ is **prime** $\iff R/I$ is an **ID**; $I$ is **maximal** $\iff R/I$ is a **Field** | `#high-yield` |
| Hierarchy of Integral Domains | $\text{Field} \subset \text{ED} \subset \text{PID} \subset \text{UFD} \subset \text{ID}$ | `#high-yield` |

---

## 1.1 Groups, Subgroups & Lagrange's Theorem

A **group** $(G, *)$ is a non-empty set with a binary operation $*$ satisfying:
1. **Closure:** $a * b \in G$.
2. **Associativity:** $(a * b) * c = a * (b * c)$.
3. **Identity:** $\exists e \in G$ with $a * e = e * a = a$.
4. **Inverse:** $\forall a \in G$, $\exists a^{-1} \in G$ with $a * a^{-1} = a^{-1} * a = e$.
- If $a * b = b * a$ for all $a, b \in G$, $G$ is **Abelian**.
- **Socks-Shoes Property:** $(ab)^{-1} = b^{-1}a^{-1}$.

**Subgroup Test:** $H \subseteq G$ ($H \ne \emptyset$) is a subgroup ($H \le G$) iff $ab^{-1} \in H$ for all $a, b \in H$.
- **Lagrange's Theorem:** For a finite group $G$ and subgroup $H \le G$, **$|H|$ divides $|G|$**, and $|G| = |H| \cdot [G : H]$ (index = number of left/right cosets).
  - *Corollary:* For any $a \in G$, $\text{ord}(a) \mid |G|$ and $a^{|G|} = e$.
  - *(Converse of Lagrange is FALSE in general: $A_4$ has order $12$ but NO subgroup of order $6$!)*

---

## 1.2 Cyclic Groups

A group $G = \langle a \rangle$ is **cyclic** if every element is $a^k$ ($k \in \mathbb{Z}$) for some generator $a \in G$.

- Every cyclic group is **abelian** (converse is false: Klein-4 group $V_4 = \mathbb{Z}_2 \times \mathbb{Z}_2$ is abelian but not cyclic).
- **Subgroups of a Cyclic Group:** Every subgroup of a cyclic group is cyclic. For $\mathbb{Z}_n$, there is **exactly one subgroup of order $d$** for each divisor $d \mid n$.
- **Order of $a^k$ in $\mathbb{Z}_n$:** $\text{ord}(a^k) = \frac{n}{\gcd(n, k)}$.
- **Number of Generators:**
  - Finite $\mathbb{Z}_n$: **$\phi(n)$** generators.
  - Infinite $(\mathbb{Z}, +)$: **$2$** generators ($1$ and $-1$).

---

## 1.3 Normal Subgroups, Quotient Groups & Homomorphisms

A subgroup $N \le G$ is **normal** ($N \trianglelefteq G$) if $g N g^{-1} = N$ for all $g \in G$ (equivalently, left cosets $=$ right cosets: $gN = Ng$).

- **Always Normal:** $\\{e\\}$, $G$, Center $Z(G)$, any subgroup of an abelian group, any subgroup of index $2$, and $\ker(\phi)$ of any homomorphism.
- **Quotient (Factor) Group ($G/N$):** When $N \trianglelefteq G$, the set of cosets $\\{gN : g \in G\\}$ forms a group under $(aN)(bN) = (ab)N$, with $|G/N| = [G:N] = |G|/|N|$.
- **Homomorphism:** $\phi : G \to G'$ such that $\phi(ab) = \phi(a)\phi(b)$.
  - $\phi(e_G) = e_{G'}$, $\phi(a^{-1}) = \phi(a)^{-1}$, $\text{ord}(\phi(a)) \mid \text{ord}(a)$.
  - **Kernel:** $\ker(\phi) = \\{g \in G : \phi(g) = e_{G'}\\} \trianglelefteq G$. $\phi$ is 1–1 $\iff \ker(\phi) = \\{e\\}$.
  - **First Isomorphism Theorem:** $G / \ker(\phi) \cong \text{Im}(\phi)$.

---

## 1.4 Permutation Groups & Cayley's Theorem

- **Symmetric Group ($S_n$):** Set of all bijections on $\\{1, 2, \dots, n\\}$ under composition. $|S_n| = n!$. ($S_n$ is non-abelian for $n \ge 3$.)
- **Disjoint Cycles:** Every permutation can be written uniquely as a product of disjoint cycles. Its **order** is the **LCM** of the cycle lengths.
- **Even/Odd Permutations:** A cycle of length $k$ is a product of $k - 1$ transpositions (even if $k$ is odd; odd if $k$ is even).
- **Alternating Group ($A_n$):** Normal subgroup of all **even** permutations in $S_n$. $|A_n| = \frac{n!}{2}$ ($n \ge 2$).
- **Cayley's Theorem:** Every group $G$ is **isomorphic to a subgroup of a permutation group** (specifically, $G$ embeds into $\text{Sym}(G)$, or $S_n$ if $|G| = n$).

---

## 1.5 Class Equation & Sylow Theorems

**Class Equation of a Finite Group $G$:**
$$|G| = |Z(G)| + \sum_{x \notin Z(G)} [G : C_G(x)]$$
where $Z(G) = \\{z \in G : zg = gz \;\forall g\\}$ is the **center** and $C_G(x)$ is the **centralizer** of $x$.
- **Key Consequence:** Any $p$-group ($|G| = p^k$, $k \ge 1$) has a **non-trivial center** ($|Z(G)| > 1$). Hence every group of order **$p^2$ is abelian**.

**Sylow Theorems (for $|G| = p^k m$ with $p \nmid m$):**
1. **Sylow I (Existence):** $G$ has at least one **Sylow $p$-subgroup** (subgroup of order $p^k$).
2. **Sylow II (Conjugacy):** All Sylow $p$-subgroups are **conjugate** to each other (so a Sylow $p$-subgroup is **normal iff $n_p = 1$**).
3. **Sylow III (Counting $n_p$):** The number $n_p$ of Sylow $p$-subgroups satisfies:
   $$n_p \equiv 1 \pmod p \qquad \text{AND} \qquad n_p \mid m$$

---

## 1.6 Rings, Ideals, Quotient Rings & Factorization Domains

A **ring** $(R, +, \cdot)$ is an abelian group under $+$, a semigroup under $\cdot$ (associative), and satisfies left/right distributive laws.
- **Integral Domain (ID):** Commutative ring with unity ($1 \ne 0$) and **no zero divisors** ($ab = 0 \implies a=0$ or $b=0$).
- **Field:** Commutative ring with unity ($1 \ne 0$) where every non-zero element has a multiplicative inverse. *(Every finite ID is a field!)*

**Ideals & Quotient Rings:**
A subring $I \subseteq R$ is a (two-sided) **ideal** if $rI \subseteq I$ and $Ir \subseteq I$ for all $r \in R$. Then $R/I$ is the **quotient ring**.

| Ideal Type ($I \subsetneq R$, comm. ring with $1$) | Element Condition | Quotient Ring $R/I$ |
|---|---|---|
| **Prime Ideal** | $ab \in I \implies a \in I$ or $b \in I$ | $R/I$ is an **Integral Domain** |
| **Maximal Ideal** | No ideal $J$ strictly between $I$ and $R$ | $R/I$ is a **Field** |

- Every maximal ideal is prime (converse holds in finite commutative rings with $1$, or PIDs for non-zero ideals).

**Hierarchy of Domains:**
$$\text{Field} \subset \text{Euclidean Domain (ED)} \subset \text{Principal Ideal Domain (PID)} \subset \text{Unique Factorization Domain (UFD)} \subset \text{Integral Domain (ID)}$$

| Domain | Defining Property | Classic Examples | Counterexample (Strictly Smaller) |
|---|---|---|---|
| **ED** | Has Euclidean norm $d(a)$ allowing division algorithm | $\mathbb{Z}$, $F[x]$, $\mathbb{Z}[i]$ | $\mathbb{Z}\left[\frac{1+\sqrt{-19}}{2}\right]$ is PID, not ED |
| **PID** | Every ideal is generated by a single element: $I = \langle a \rangle$ | $\mathbb{Z}$, $F[x]$ | $\mathbb{Z}[x]$ is UFD, not PID ($\langle 2, x \rangle$ not principal) |
| **UFD** | Every non-zero non-unit factors uniquely into irreducibles | $\mathbb{Z}$, $F[x]$, $\mathbb{Z}[x]$ | $\mathbb{Z}[\sqrt{-5}]$ is ID, not UFD ($6 = 2\cdot 3 = (1+\sqrt{-5})(1-\sqrt{-5})$) |

---

## Tricks & Shortcuts

### Trick 1: Proving a Group of Order $pq$ or $p^2 q$ is NOT Simple via Sylow III
- **Rule:** Use $n_p \equiv 1 \pmod p$ and $n_p \mid m$. If the only valid value is $n_p = 1$, that Sylow $p$-subgroup is **normal** (so $G$ is not simple).
- **Example:** For $|G| = 15 = 3 \cdot 5$: $n_5 \equiv 1 \pmod 5$ and $n_5 \mid 3 \implies n_5 = 1$. Also $n_3 \equiv 1 \pmod 3$ and $n_3 \mid 5 \implies n_3 = 1$. Both are normal, so $G \cong \mathbb{Z}_{15}$ (cyclic!).

### Trick 2: Finding Prime & Maximal Ideals of $\mathbb{Z}$ and $F[x]$
- **Rule:** In $\mathbb{Z}$, $\langle n \rangle$ is prime $\iff n = 0$ or $n$ is prime; $\langle n \rangle$ is maximal $\iff n$ is prime. In $F[x]$, $\langle f(x) \rangle$ ($f \ne 0$) is prime $\iff$ maximal $\iff$ $f(x)$ is **irreducible** over $F$.
- **Example:** $\mathbb{R}[x] / \langle x^2 + 1 \rangle \cong \mathbb{C}$ (a field, since $x^2+1$ is irreducible over $\mathbb{R}$), whereas $\mathbb{R}[x] / \langle x^2 - 1 \rangle$ is NOT even an ID (since $x^2-1 = (x-1)(x+1)$).

### Trick 3: Counting Homomorphisms $\mathbb{Z}_m \to \mathbb{Z}_n$
- **Rule:** A homomorphism $\phi : \mathbb{Z}_m \to \mathbb{Z}_n$ is completely determined by $\phi(1)$, whose order must divide $\gcd(m, n)$. Total homomorphisms $= \gcd(m, n)$.
- **Example:** Number of group homomorphisms from $\mathbb{Z}_{12}$ to $\mathbb{Z}_{18}$ is $\gcd(12, 18) = 6$.
