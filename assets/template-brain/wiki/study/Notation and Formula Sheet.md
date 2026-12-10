---
type: "study"
title: "Notation and Formula Sheet"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
rosen: "1.1-1.6, 2.1-2.3, 2.5, 4.1, 6.1, 6.3, 6.5, 8.1-8.2, 8.5, 9.1, 9.5, 10.1-10.4, 11.1, 13.3-13.5"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/study"
  - "confidence/evidence-based"
  - "topic/notation"
confidence: "evidence-based"
related:
  - "[[Notes Sheet Guide]]"
  - "[[Proof Techniques Toolkit]]"
  - "[[Counting]]"
  - "[[Graphs]]"
  - "[[Linear Recurrences with Constant Coefficients]]"
  - "[[Deterministic Finite Automata]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
---

# Notation and Formula Sheet

**Every symbol and formula used in CS 810-B, in tables you can scan in seconds: logic, sets, functions, relations, graphs, counting, recurrences and machines.**

Notation is where small slips become wrong answers: $\subseteq$ for $\in$, $\binom{n}{k}$ for $P(n,k)$, a sign flipped in a characteristic polynomial. This sheet follows the notation on the CS 810-B slides (which matches Rosen with a few local choices, noted where they differ). Copy what you need onto your page with the [[Notes Sheet Guide]].

> [!abstract] At a glance
> - Eight tables, one per module, plus the counting formula card and the LRCC recipe.
> - Course conventions: $\mathbb{N} = \{0, 1, 2, \dots\}$; $[n] = \{1, \dots, n\}$; graphs are simple and undirected unless stated; a DFA is written $\langle \Sigma, Q, \delta, q_0, Q_{acc}\rangle$.
> - Every worked number below was checked with `python3`.

![[study-formula-card.svg]]
*Notice: the counting formula is decided by two yes-or-no questions before any arithmetic. The four amber strips are the add-ons: repeated letters, overlaps, complements and the recurrence recipe.*

## 1. Logic (Module 1)

| Symbol | Read as | Notes |
|---|---|---|
| $\neg P$ | not $P$ | |
| $P \land Q$, $P \lor Q$ | and, or (inclusive) | $\land$ binds tighter than $\to$ and $\leftrightarrow$ (HW1) |
| $P \to Q$ | if $P$ then $Q$; $P$ only if $Q$; $P$ is sufficient for $Q$ | false only for T → F |
| $P \leftrightarrow Q$ | $P$ iff $Q$ | $(P \to Q) \land (Q \to P)$ |
| $\equiv$ | is logically equivalent to | same column in a truth table |
| $\forall x\, P(x)$, $\exists x\, P(x)$ | for all / there exists | universal pairs with $\to$, existential with $\land$ |
| $\therefore$ | therefore | used in inference tables |
| $\Rightarrow\Leftarrow$ | contradiction | end of a contradiction argument |

| Equivalence | Formula |
|---|---|
| Implication | $P \to Q \equiv \neg P \lor Q$ |
| Contrapositive | $P \to Q \equiv \neg Q \to \neg P$ |
| Negated implication | $\neg(P \to Q) \equiv P \land \neg Q$ |
| De Morgan | $\neg(P \land Q) \equiv \neg P \lor \neg Q$, $\neg(P \lor Q) \equiv \neg P \land \neg Q$ |
| Quantifier negation | $\neg\forall x\,P(x) \equiv \exists x\,\neg P(x)$, $\neg\exists x\,P(x) \equiv \forall x\,\neg P(x)$ |
| Distribution | $P \land (Q \lor R) \equiv (P \land Q) \lor (P \land R)$ |

| Inference rule | From | Conclude |
|---|---|---|
| Modus ponens | $P$, $P \to Q$ | $Q$ |
| Modus tollens | $\neg Q$, $P \to Q$ | $\neg P$ |
| Hypothetical syllogism | $P \to Q$, $Q \to R$ | $P \to R$ |
| Disjunctive syllogism | $P \lor Q$, $\neg P$ | $Q$ |
| Addition / simplification | $P$ / $P \land Q$ | $P \lor Q$ / $P$ |
| Conjunction | $P$, $Q$ | $P \land Q$ |
| Resolution | $P \lor Q$, $\neg P \lor R$ | $Q \lor R$ |
| Universal instantiation / generalization | $\forall x\,P(x)$ / $P(c)$ for arbitrary $c$ | $P(c)$ / $\forall x\,P(x)$ |
| Existential instantiation / generalization | $\exists x\,P(x)$ / $P(c)$ | $P(c)$ for a new $c$ / $\exists x\,P(x)$ |

## 2. Numbers (Module 2)

| Notation | Meaning |
|---|---|
| $a \mid b$, $a \nmid b$ | $a$ divides $b$ ($b = ak$ for an integer $k$) / does not |
| $a = qd + r$, $0 \le r < d$ | Division Algorithm: quotient $q$, remainder $r$ (unique, $d > 0$) |
| $\mathbb{N}, \mathbb{Z}, \mathbb{Z}^+, \mathbb{Q}, \mathbb{R}$ | naturals (from 0), integers, positive integers, rationals, reals |
| $n\mathbb{Z}$ | multiples of $n$: $\{x \in \mathbb{Z} \mid \exists k \in \mathbb{Z},\ x = kn\}$ (HW4) |
| $a \equiv b \pmod m$ | $m \mid b - a$ (L11; excluded from the midterm per L12) |

## 3. Sets (Module 3)

| Notation | Meaning |
|---|---|
| $x \in S$, $x \notin S$ | membership |
| $\{x \in U \mid P(x)\}$ | set-builder notation |
| $\emptyset$, $U$ | empty set, universe |
| $A \subseteq B$, $A \subset B$ | subset, proper subset |
| $A \cup B$, $A \cap B$, $A - B$ (or $A \setminus B$), $\overline{A}$ (or $A^c$) | union, intersection, difference, complement |
| $A \times B$ | Cartesian product, $\lvert A \times B\rvert = \lvert A\rvert\lvert B\rvert$ |
| $\mathcal{P}(S)$ | power set, $\lvert\mathcal{P}(S)\rvert = 2^{\lvert S\rvert}$ |
| $[n]$ | $\{1, 2, \dots, n\}$ |
| $(a, b)$, $[a, b]$, $[a, b)$ | open, closed, half-open intervals |

## 4. Functions and cardinality (Module 3)

| Notation | Meaning |
|---|---|
| $f : A \to B$ | function with domain $A$, codomain $B$ |
| range of $f$ | $\{f(x) \mid x \in A\} \subseteq B$ |
| one-to-one (injective) | $\forall x, y \in A,\ f(x) = f(y) \to x = y$ |
| onto (surjective) | $\forall y \in B\ \exists x \in A,\ f(x) = y$ |
| bijection | one-to-one and onto; has an inverse $f^{-1}$ |
| $g \circ f$ | composition, $(g \circ f)(x) = g(f(x))$ |
| $\lvert S\rvert$ | cardinality; $\lvert A\rvert = \lvert B\rvert$ iff a bijection exists; $\lvert S\rvert = n$ iff $\lvert S\rvert = \lvert[n]\rvert$ |
| countable | finite or $\lvert S\rvert = \lvert\mathbb{N}\rvert$ |

## 5. Relations (Module 5)

| Notation | Meaning |
|---|---|
| $R \subseteq S \times S$, $a\,R\,b$ | relation on $S$; $(a, b) \in R$ |
| reflexive / symmetric | $\forall x,\ xRx$ / $xRy \to yRx$ |
| antisymmetric / transitive | $xRy \land yRx \to x = y$ / $xRy \land yRz \to xRz$ |
| $[x]$ | equivalence class $\{y \in S \mid x R y\}$ |
| equivalence relation / partial order | R + S + T / R + A + T |
| number of relations on an $n$-set | $2^{n^2}$ |

## 6. Graphs (Module 6)

| Notation | Meaning |
|---|---|
| $G = (V, E)$, $V(G)$, $E(G)$ | graph, its vertex set, its edge set |
| order, size | $\lvert V\rvert$, $\lvert E\rvert$ |
| $N(v)$ or $N_G(v)$ | neighborhood: vertices adjacent to $v$ |
| $\deg(v)$ or $\deg_G(v)$ | degree, $\deg(v) = \lvert N(v)\rvert$ |
| $\Delta(G)$, $\delta(G)$ | maximum, minimum degree |
| $d(u, v)$ or $d_G(u, v)$ | distance: length of a shortest $(u,v)$-path |
| $\operatorname{diam}(G)$ | greatest distance between two vertices |
| $P_n$, $C_n$, $K_n$, $Q_n$ | path, cycle, complete graph, hypercube |
| $G - v$, $G - (u, v)$, $G_1 \cup G_2$ | vertex removal, edge removal, union |
| $\overline{G}$ | complement: same vertices, exactly the missing edges (HW6) |
| $G_1 \cong G_2$ | isomorphic: an edge-preserving bijection $V_1 \to V_2$ exists |
| $G \cdot (u, v)$ | edge contraction (HW7 hint) |

| Formula | Value |
|---|---|
| Handshake Lemma | $\sum_{v \in V} \deg(v) = 2\lvert E\rvert$ |
| Edges of $P_n$, $C_n$, $K_n$, $Q_n$ | $n - 1$, $n$, $\frac{n(n-1)}{2}$, $n\,2^{n-1}$ |
| Vertices of $Q_n$; diameter of $Q_n$ | $2^n$; $n$ |
| Tree on $n$ vertices | $n - 1$ edges, at least 2 leaves if $n \ge 2$ |
| $\overline{G}$ edges | $\frac{n(n-1)}{2} - \lvert E(G)\rvert$ |
| MST algorithm cost (L17) | $O(m \lg n)$ for Kruskal and Prim; BFS and DFS $O(n + m)$ |

## 7. Counting (Module 7)

| Situation | Formula | Example |
|---|---|---|
| Ordered, no repeats ($k$-permutation) | $P(n,k) = (n)_k = \frac{n!}{(n-k)!}$ | podium from 8: $336$ |
| Ordered, repeats allowed | $n^k$ | 4-digit PINs: $10^4$ |
| All orderings of $n$ objects | $n!$ | $4! = 24$ |
| Unordered, no repeats (combination) | $\binom{n}{k} = \frac{n!}{k!\,(n-k)!}$ | $\binom{10}{3} = 120$ |
| Unordered, repeats (stars and bars), $n$ objects into $k$ kinds | $\binom{n+k-1}{k-1} = \binom{n+k-1}{n}$ | 5 balls, 3 colors: $21$ |
| Multinomial (repeated letters) | $\frac{n!}{n_1!\,n_2!\cdots n_r!}$ | BOOKKEEPER: $151{,}200$ |
| Sum rule / product rule | $\lvert A\rvert + \lvert B\rvert$ (exclusive) / $\lvert A\rvert\cdot\lvert B\rvert$ (independent) | |
| Complement (subtraction rule) | total $-$ outcomes without the property | at least one yellow: $9^4 - 6^4 = 5265$ |
| Division rule | $n / x$ when each outcome is counted $x$ times | 4 people round a table: $24/4 = 6$ |
| Inclusion-exclusion, 2 sets | $\lvert A \cup B\rvert = \lvert A\rvert + \lvert B\rvert - \lvert A \cap B\rvert$ | |
| Inclusion-exclusion, 3 sets | $\sum\lvert A_i\rvert - \sum\lvert A_i \cap A_j\rvert + \lvert A_1 \cap A_2 \cap A_3\rvert$ | 1..1000 divisible by 3, 5 or 7: $543$ |
| General inclusion-exclusion | $\left\lvert\bigcup_{i=1}^n P_i\right\rvert = \sum_{\emptyset \ne X \subseteq \{P_i\}} (-1)^{\lvert X\rvert + 1}\left\lvert\bigcap_{P_i \in X} P_i\right\rvert$ | |

## 8. Recurrences (Module 7): the LRCC recipe

For $a_n = c_1 a_{n-1} + c_2 a_{n-2} + \dots + c_k a_{n-k} + f(n)$ with $f(n) = (b_0 + b_1 n + \dots + b_x n^x)s^n$:

| Step | Action | Example: $a_n = 2a_{n-1} + n$, $a_0 = 1$ (L22) |
|---|---|---|
| 1 | Characteristic polynomial $c(x) = x^k - c_1 x^{k-1} - \dots - c_k$ (ignore $f$) | $x - 2$ |
| 2 | Roots of $c(x) = 0$, with multiplicities (synthetic division for cubics) | $x = 2$ |
| 3 | General form: $d_i r_i^n$ per distinct root; root of multiplicity $m$ gives $(d_1 + d_2 n + \dots + d_m n^{m-1})r^n$; forcing adds $n^m(e_0 + \dots + e_x n^x)s^n$, $m$ = multiplicity of $s$ as a root | $d\,2^n + e_0 + e_1 n$ ($s = 1$ is not a root, $m = 0$) |
| 4 | Solve for the constants with initial conditions, generating extra terms from the recurrence as needed | $a_1 = 3$, $a_2 = 8$ give $a_n = 3\cdot 2^n - n - 2$ |
| 5 | Verify by (strong) induction if asked | |

| Classic | Closed form |
|---|---|
| $a_n = a_{n-1} + d$ | $a_0 + dn$ |
| $a_n = r\,a_{n-1}$ | $a_0 r^n$ |
| Tower of Hanoi $H_n = 2H_{n-1} + 1$, $H_1 = 1$ | $2^n - 1$ |
| Fibonacci $F_n = F_{n-1} + F_{n-2}$, $F_0 = 0$, $F_1 = 1$ | $\frac{1}{\sqrt5}\left(\frac{1+\sqrt5}{2}\right)^n - \frac{1}{\sqrt5}\left(\frac{1-\sqrt5}{2}\right)^n$ |

## 9. Automata and computability (Module 8)

| Notation | Meaning |
|---|---|
| $\Sigma$ | alphabet, a finite set of symbols (often $\{0, 1\}$) |
| $\epsilon$ (or $\lambda$) | the empty string |
| $\Sigma^*$, $L^*$, $L^+$ | all strings; Kleene star (0 or more pieces); Kleene plus (1 or more) |
| $\lvert w\rvert$, $w^R$, $xy$ | length, reverse, concatenation; $y^i$ = $y$ repeated $i$ times |
| $M = \langle \Sigma, Q, \delta, q_0, Q_{acc}\rangle$ | DFA: states $Q$, transition function $\delta : Q \times \Sigma \to Q$, start $q_0$, accepting states $Q_{acc} \subseteq Q$ |
| $L(M)$ | $\{w \in \Sigma^* \mid M \text{ accepts } w\}$ |
| regular | $L = L(M)$ for some DFA $M$ |
| pumping lemma | $R(L) \to \exists p\,\forall w \in L,\ \lvert w\rvert \ge p \to \exists x, y, z:\ w = xyz \land \lvert y\rvert \ge 1 \land \lvert xy\rvert \le p \land \forall i \ge 0,\ xy^iz \in L$ |
| $\langle M\rangle$, $\langle M, w\rangle$ | binary encoding of a Turing machine (and input) |
| recognizable / decidable | $L = L(M)$ for a TM $M$ / some TM accepts $L$ and halts and rejects on everything else |
| $L_d$, $L_u$, $L_h$ | $\{\langle M\rangle \mid \langle M\rangle \notin L(M)\}$ (unrecognizable); $\{\langle M, w\rangle \mid w \in L(M)\}$ and $\{\langle M, w\rangle \mid M \text{ halts on } w\}$ (recognizable, undecidable) |

## Sources

- CS 810-B lecture decks: L01-L02 (logic symbols, inference table), L04-L05 (divisibility, Division Algorithm), L06-L07 (set and function notation), L10-L11 (relations, modular notation), L13-L15 (graph notation), L17 (algorithm costs), L19-L22 (counting rules and LRCC recipe, worked examples), L23-L26 (DFA 5-tuple, Kleene star, encodings); HW4, HW6 and HW7 statements for $n\mathbb{Z}$, $\overline{G}$ and contraction notation.
- Rosen 8th ed., §1.1-1.6, §2.1-2.3, §2.5, §4.1, §6.1, §6.3, §6.5, §8.1-8.2, §8.5, §9.1, §9.5, §10.1-10.4, §11.1, §13.3-13.5. OEIS A000045 for the Fibonacci numbers: https://oeis.org/A000045

## Related

- [[Notes Sheet Guide]] · [[Proof Techniques Toolkit]] · [[Module Quizzes]] · [[Course Map]]
- [[Truth Tables and Logical Equivalence]] · [[Set Operations]] · [[Degree and the Handshake Lemma]] · [[Inclusion-Exclusion]] · [[Characteristic Equation]] · [[Pumping Lemma]]
