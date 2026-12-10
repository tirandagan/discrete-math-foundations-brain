---
type: "study"
title: "Proof Techniques Toolkit"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
rosen: "1.6-1.8, 2.1-2.3, 2.5, 5.1-5.2, 9.1, 10.3-10.4, 11.1, 11.4-11.5, 13.4-13.5"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/study"
  - "confidence/evidence-based"
  - "topic/proof-techniques"
confidence: "evidence-based"
related:
  - "[[Direct Proof]]"
  - "[[Indirect Proof]]"
  - "[[Mathematical Induction]]"
  - "[[Exam Question Bank]]"
  - "[[Misconception Catalog]]"
  - "[[Notes Sheet Guide]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
---

# Proof Techniques Toolkit

**Every proof technique in CS 810-B on one page: the signal that tells you to use it, a fill-in template in the instructor's phrasing, and a tiny worked example.**

The course treats proof as "the most important skill you will learn this semester" (L02, L03). The skill has two halves: choosing the technique from the shape of the claim, and writing it in the expected order (premise, definitions, algebra, conclusion). The decision tree below handles the first half; the 21 templates handle the second. The templates use the stock phrases the instructor teaches in L03: *We prove ... by ...*, *Let $x$ be an arbitrary ...*, *By the definition of ...*, *Since ..., ...*, *Therefore ...*.

> [!abstract] At a glance
> - 21 techniques in six families: core logic (1-6), sets (7-9), functions (10-13), induction (14-15), relations and graphs (16-18), limits of computation (19-21).
> - Read the claim's quantifiers and connective first; the [[Course Map]] shows where each technique is introduced.
> - Grading reminder: "proof idea" points reward the right technique and key move; "fully correct" points reward the details in the template ([[Grader Insights]]).
> - Drill with [[Exam Question Bank]] (each question names its type); traps live in the [[Misconception Catalog]].

## Picture it

![[study-proof-decision-tree.svg]]
*Notice: the branch is chosen by the claim's shape, not its topic. An "if-then" claim about graphs still lives in column B, and "iff" always splits into two runs through the tree.*

## Before any proof: a five-line warm-up

```text
Claim in formal logic:   ∀x ( P(x) → Q(x) )        ← translate first (Module 1)
Premise I may assume:    P(x) for an arbitrary x
Goal I must reach:       Q(x)
Definitions to unpack:   even = 2k, a | b means b = ak, A ⊆ B means ...
Technique:               direct / contrapositive / contradiction / cases / induction ...
```

Write the premise and the goal in words before any algebra. L02 and L03 describe proofs as written forward but discovered by working from both ends toward the middle.

---

## Family 1: core logic (Modules 1 and 2)

### 1. Direct proof
**Use when:** the claim is $P \to Q$ (or $\forall x\, (P(x) \to Q(x))$) and unpacking $P$ gives an equation you can push toward $Q$. Concept: [[Direct Proof]].
```text
Proof. Let x be an arbitrary [object] such that [P(x)].
By the definition of [P], [unpack: x = 2k for some integer k].
[Algebra toward the form Q needs: ... = 2( ... )].
Since [k is an integer], [the bracket] is an integer.
Therefore [Q(x)] by the definition of [Q].  ∎
```
**Tiny example.** If $m, n$ are odd, $mn$ is odd: $m = 2k+1$, $n = 2j+1$, so $mn = 2(2kj + k + j) + 1$, and $2kj + k + j$ is an integer.

### 2. Proof by example and by counterexample
**Use when:** the claim is $\exists x\, P(x)$ (give a witness) or you must refute $\forall x\, P(x)$ (give one $x$ with $\neg P(x)$). Concept: [[Proof by Example and Counterexample]].
```text
Proof. Consider x = [specific value].
[Verify each required property of x.]
Therefore there exists an x such that [P(x)], namely x = [value].  ∎
-- or, to disprove ∀x P(x) --
Consider x = [value]. [Show P(x) fails.] So the claim is false.
```
**Tiny example.** "561 and 884 share a factor greater than 1": $561 = 17 \cdot 33$ and $884 = 17 \cdot 52$ (HW3). Never use an example to prove a universal claim.

### 3. Proof by contrapositive
**Use when:** the claim is $P \to Q$ but $\neg Q$ hands you an equation and $P$ does not (for example "if $n^2$ is even then $n$ is even"). Concept: [[Proof by Contrapositive]].
```text
Proof. We prove the contrapositive: if [¬Q], then [¬P].
Let x be an arbitrary [object] such that [¬Q(x)].
[Direct argument from ¬Q(x) to ¬P(x).]
Therefore [¬P(x)], so by contraposition, if [P(x)] then [Q(x)].  ∎
```
**Tiny example.** If $5n + 3$ is even then $n$ is odd: assume $n$ even, $n = 2k$, so $5n + 3 = 2(5k + 1) + 1$ is odd.

### 4. Proof by contradiction
**Use when:** the claim says something is impossible ("no integer is both even and odd", "no largest ...", "irrational"), or every direct route stalls. Concept: [[Proof by Contradiction]].
```text
Proof. Suppose, for contradiction, that [¬claim]  (for P → Q: P and ¬Q).
[Unpack the assumption with definitions.]
[Derive a statement that is false or contradicts an assumption.]  ⇒⇐
This is impossible, so [the claim] holds.  ∎
```
**Tiny example.** No integer is both even and odd: $x = 2j = 2k + 1$ gives $j - k = \frac12$, not an integer $\Rightarrow\Leftarrow$ (HW3 sample solution).

### 5. Proof by cases
**Use when:** the premise naturally splits into finitely many exhaustive possibilities: parity, remainders from the Division Algorithm, the Trichotomy Principle ($x < y$, $x = y$, $x > y$). Concept: [[Proof by Cases]].
```text
Proof. Let x be arbitrary. By [the Division Algorithm / trichotomy],
x falls into one of the cases [list them; they must cover everything].
(Case 1: [condition]) [argument] so [claim].
(Case 2: [condition]) [argument] so [claim].
In every case [claim], so [claim] holds.  ∎
```
**Tiny example.** The remainder of $n^2$ on division by 4 is 0 or 1: if $n = 2k$ then $n^2 = 4k^2 + 0$; if $n = 2k + 1$ then $n^2 = 4(k^2 + k) + 1$.

### 6. If and only if
**Use when:** the claim is $P \leftrightarrow Q$ ("iff", "exactly when", "is equivalent to"). Concept: [[Proving If and Only If]].
```text
Proof. (→) Suppose [P]. [Any technique.] So [Q].
(←) Suppose [Q]  — or prove the contrapositive: suppose [¬P] —. [Argument.] So [P].
Since both directions hold, [P] iff [Q].  ∎
```
**Tiny example.** $n$ is even iff $7n + 4$ is even: ($\to$) $n = 2k$ gives $2(7k + 2)$; ($\leftarrow$) contrapositive, $n = 2k + 1$ gives $2(7k + 5) + 1$.

---

## Family 2: sets (Module 3)

### 7. Set equality by element chasing
**Use when:** you must show $A = B$ for sets given by definitions or operations. Concept: [[Subset and Set Equality Proofs]].
```text
Proof. (A ⊆ B) Let x be an arbitrary element of A. [Unpack: x ∈ ... and x ∉ ...]
[Reason with ∧ / ∨ / ¬.] So x ∈ B.
(B ⊆ A) Let x be an arbitrary element of B. [...] So x ∈ A.
Since A ⊆ B and B ⊆ A, A = B.  ∎
```
**Tiny example.** $A - (B \cup C) = (A - B) \cap (A - C)$: $x \in A$, $x \notin B \cup C$ iff $x \in A$, $x \notin B$, $x \notin C$.

### 8. Subset, proper subset and non-equality
**Use when:** the claim is $A \subseteq B$, $A \subset B$ or $A \ne B$ (L12 checklist).
```text
A ⊆ B:  Let x ∈ A be arbitrary. [...] Therefore x ∈ B, so A ⊆ B.
A ⊂ B:  [Prove A ⊆ B.] Also y = [value] ∈ B but y ∉ A.
A ≠ B:  Consider y = [value]. y ∈ A but y ∉ B (or the reverse).
A = ∅:  Let x be arbitrary; suppose x ∈ A ... ⇒⇐, so no x is in A.
```
**Tiny example.** $a\mathbb{Z} \subseteq b\mathbb{Z}$ when $b \mid a$: $x = aj$ and $a = bm$ give $x = b(mj)$ (HW4).

### 9. Closure
**Use when:** "$S$ is closed under $\star$". Pick two arbitrary members, combine, and show the result fits the definition of $S$. To show "not closed", give one pair whose result leaves $S$. Concept: [[Set Closure]].
```text
Proof. Let x and y be arbitrary elements of S. By the definition of S,
x = [form with a] and y = [form with b] for some [a, b].
Consider x ⋆ y = [algebra] = [form with expression in a, b].
Since [expression] is [an integer / in the right range], x ⋆ y ∈ S.
As this holds for any pair, S is closed under ⋆.  ∎
```
**Tiny example.** $\{2^k \mid k \in \mathbb{N}\}$ is closed under multiplication: $2^a 2^b = 2^{a+b}$ (practice midterm Q2).

---

## Family 3: functions and cardinality (Module 3)

### 10. One-to-one
**Use when:** "$f$ is one-to-one / injective". Start from equal outputs; end at equal inputs. Concept: [[One-to-One and Onto Functions]].
```text
Proof. Let x, y ∈ [domain] be arbitrary with f(x) = f(y).
By the definition of f, [formula(x) = formula(y)].
[Algebra] so x = y. Therefore f is one-to-one.  ∎
-- not one-to-one: give x ≠ y with f(x) = f(y) --
```
**Tiny example.** $h(x) = e^x$: $e^x = e^y$, take $\ln$, $x = y$ (HW4).

### 11. Onto
**Use when:** "$f$ is onto / surjective". Start from an arbitrary target; solve for a source; check the source is in the domain.
```text
Proof. Let y be an arbitrary element of [codomain].
Consider x = [solve y = f(x) for x]. Note x ∈ [domain] because [...].
Then f(x) = [substitute] = y. So every y has a preimage; f is onto.  ∎
-- not onto: name one y and show f(x) ≠ y for every x --
```
**Tiny example.** $g(x) = x^2$ on $\mathbb{R}$ is not onto: $y = -1$, and $x^2 \ge 0$ for every real $x$ (HW4).

### 12. Bijection
**Use when:** "$f$ is a bijection / one-to-one correspondence / invertible". Do 10 and 11, label both. Concept: [[Bijections and Inverses]].
```text
Proof. (onto) [template 11]   (one-to-one) [template 10]
Since f is onto and one-to-one, f is a bijection.  ∎
```
**Tiny example.** $f(x) = x + 2$ on $\mathbb{Z}$: preimage $y - 2$; $x + 2 = y + 2$ gives $x = y$.

### 13. Cardinality
**Use when:** "$|A| = |B|$" or "$A$ is countable". Define a function (often with a parameter, like $n$ in $n\mathbb{Z}$), check it lands in the codomain, then prove bijection. Concepts: [[Set Cardinality]], [[Countability]].
```text
Proof. Consider f : A → B, f(x) = [formula]. Note f(x) ∈ B because [...].
[Template 12.] Since there is a bijection between A and B, |A| = |B|.  ∎
```
**Tiny example.** $|n\mathbb{Z}| = |\mathbb{Z}|$ via $f(x) = nx$ (HW4); $\mathbb{Z}$ is countable via the "zig-zag" map from $\mathbb{N}$ (L07, L25).

---

## Family 4: induction (Module 4)

### 14. Mathematical induction
**Use when:** "for all $n \ge b$" over integers, especially sums, divisibility, inequalities and recursive definitions. Concept: [[Mathematical Induction]].
```text
Proof. (Base case: n = b) [Compute both sides at b; show the claim.]
(Induction step) Suppose [P(k)] for some k ≥ b, and consider [P(k+1)].
[Rewrite the k+1 expression to expose the k expression.]
By the induction hypothesis, [replace]. [Algebra] = [P(k+1) form].
Therefore [P(n)] for all n ≥ b by induction.  ∎
```
**Tiny example.** $6 \mid 7^n - 1$: $7^{k+1} - 1 = 7(7^k - 1) + 6 = 7(6j) + 6$.
> [!exam] Structure points
> The induction rubric awards 5 of 25 points for structure alone: labelled base case, hypothesis with "for some $k \ge b$", visible use of the hypothesis, and the closing "by induction".

### 15. Strong induction (and multiple base cases)
**Use when:** the step needs the claim at a value other than $k$: a factor of $k + 1$, $(k+1)/2$, or $k - 1$ and $k - 2$ (recurrences, stamps, coins). Concept: [[Strong Induction]].
```text
Proof. (Base cases: n = b_min, ..., b_max) [Check each.]
(Induction step) Suppose [P(n)] for all n with b_min ≤ n ≤ k, for some k ≥ b_max,
and consider [P(k+1)]. Since k ≥ b_max, [k+1−s] ≥ b_min, so [P(k+1−s)] holds.
[Build P(k+1) from it.]
Therefore [P(n)] for all n ≥ b_min by strong induction.  ∎
```
**Tiny example.** Postage of 12 cents or more from 4s and 5s: bases 12-15, then $k + 1 = (k - 3) + 4$. A step that reaches back $s$ values needs $s$ consecutive base cases (L10).

---

## Family 5: relations, graphs and algorithms (Modules 5 and 6)

### 16. Relation properties
**Use when:** "$R$ is reflexive / symmetric / antisymmetric / transitive / an equivalence relation / a partial order". Concepts: [[Properties of Relations]], [[Equivalence Relations and Classes]].
```text
Reflexive:     Let x ∈ S be arbitrary. [Show x R x.]
Symmetric:     Suppose x R y. [Unpack.] So y R x.
Antisymmetric: Suppose x R y and y R x. [Unpack.] So x = y.
Transitive:    Suppose x R y and y R z. [Unpack both, combine.] So x R z.
Equivalence relation = reflexive + symmetric + transitive (label all three).
Disproving any property: one specific pair.
```
**Tiny example.** "$x - y$ is even" on $\mathbb{N}$ is transitive: $x - y = 2j$ and $y - z = 2k$ give $x - z = 2(j + k)$ (L10).

### 17. Graph proofs
**Use when:** any claim about walks, paths, connectivity, subgraphs, degrees, isomorphism or trees. Concepts: [[Paths, Cycles and Connectivity]], [[Graph Isomorphism]], [[Trees]].
```text
Connectivity:  Name the paths: P : u = p0, p1, ..., pk = v. Glue/cut them into
               an (x, y)-walk; "a walk implies a path", so x and y are connected.
Subgraph:      Show V1 ⊆ V2 and E1 ⊆ E2 (induced: also every E2-edge inside V1 is in E1).
Isomorphism:   Define f, note it is a bijection, show (u,v) ∈ E1 iff (f(u),f(v)) ∈ E2.
Not ≅:         Name an invariant (degrees, connectivity, cycle lengths) that differs.
Graph induction: Let G be an arbitrary graph with k+1 vertices (edges);
               REMOVE a vertex/edge to get a k-sized graph; apply the IH; add it back.
```
**Tiny example.** Connectivity is transitive: glue an $(a,b)$-path and a $(b,c)$-path into an $(a,c)$-walk (L14). Always draw a picture first.
> [!warning] Grow-versus-shrink
> L14 and L15 show a false "proof" that every graph with minimum degree 1 is connected. The flaw: it builds the $(k+1)$-vertex graph by adding a vertex to a $k$-vertex graph, which cannot produce every $(k+1)$-vertex graph. Start from an arbitrary $(k+1)$-sized graph and shrink.

### 18. Algorithm correctness
**Use when:** "prove the algorithm returns a correct solution" (FindMin, Kruskal, Prim, BFS distances, topological sort). Concepts: [[Proving Algorithms Correct]], [[Kruskal's Algorithm]].
```text
Loop invariant:  State what is true after iteration i. Prove it by induction on i:
                 (Base) before the loop; (Step) one iteration preserves it.
                 At termination the invariant is the correctness claim.
Greedy (MST):    Suppose the output T is not optimal; among all MSTs pick M sharing the
                 most edges with T ("maximum counterexample"). Let e be the first edge
                 the algorithm chose that is not in M; swap it in and show the weight
                 does not increase while agreement grows ⇒⇐.
```
**Tiny example.** FindMin: after processing index $i$, $\text{data}[\min] \le \text{data}[j]$ for all $j \le i$; one more iteration keeps it true (L17).

---

## Family 6: limits of computation (Module 8)

### 19. Pumping lemma
**Use when:** "prove $L$ is not regular". Play the game: the adversary picks $p$ and the split; you pick $w$ and $i$. Concepts: [[Pumping Lemma]], [[Regular Languages]].
```text
Proof. Let p be an arbitrary positive integer. Consider w = [string built from p].
Note w ∈ L and |w| ≥ p.
Let w = xyz be an arbitrary division with |y| ≥ 1 and |xy| ≤ p.
Since |xy| ≤ p, y consists of [1 to p copies of the first symbol].
Consider xy^i z for i = [2 or 0]: it equals [string], which is not in L because [...].
By the pumping lemma, L is not regular.  ∎
```
**Tiny example.** $\{0^n1^n\}$: $w = 0^p1^p$, $y = 0^j$, $xy^2z$ has more 0s than 1s (L23-L25).

### 20. Diagonalization
**Use when:** "prove $S$ is uncountable", or a language no machine can accept ($L_d$). Concept: [[Diagonalization]].
```text
Proof. Suppose S were countable, with a bijection f : ℕ → S.
Write f(0), f(1), f(2), ... as rows; let d_ii be the i-th entry of row i.
Build x by changing every diagonal entry: x_i ≠ d_ii for all i.
Then x ∈ S, but x ≠ f(i) for every i (they differ at entry i). So f is not onto. ⇒⇐  ∎
```
**Tiny example.** $[0, 1)$ is uncountable: digit $e_i = 2$ if $d_{ii} = 1$, else 1 (Cantor's argument as given in L25).

### 21. Reduction
**Use when:** "prove $L$ is undecidable (or unrecognizable)". Assume a decider for $L$ and use it to decide a language already known to be undecidable. Concepts: [[Problem Reductions]], [[Halting Problem]].
```text
Proof. Suppose L were decidable, with decider D.
Consider the machine M' that, on input ⟨M, w⟩ [an instance of the known language]:
   constructs [a machine A built from M and w], runs D on ⟨A⟩, and answers [as D / opposite].
If [M accepts w], then [⟨A⟩ ∈ L], so M' accepts; otherwise M' rejects.
So M' decides [L_u / L_h], which is undecidable. ⇒⇐  ∎
```
**Tiny example.** $L_h$ is undecidable: a halting decider would let you decide $L_u$ by checking halting first, then simulating (L26).

---

## Choosing between neighbours

| If you are torn between... | Pick | Because |
|---|---|---|
| direct vs contrapositive | contrapositive | when $\neg Q$ gives an equation ($n = 2k$) and $P$ does not |
| contrapositive vs contradiction | contrapositive | it has a clear goal ($\neg P$); contradiction is the fallback when no goal is visible |
| induction vs strong induction | strong | whenever the step uses anything other than $P(k)$; strong is never wrong, just longer |
| cases vs contradiction | cases | when the cases are few and exhaustive (parity, remainders, trichotomy) |
| example vs argument | argument | example only for $\exists$ or to refute $\forall$ |

## Sources

- CS 810-B L02-L05 (proof phrases, direct, example, cases, contrapositive, contradiction, iff), L06-L07 (set and function proof strategies), L08-L11 (induction templates, relation properties), L12 (the "How do I prove..." checklist), L13-L18 (graph proof strategies, correctness proofs), L23-L26 (pumping lemma game, diagonalization, reductions); in-class marked versions for worked examples.
- CS 810-B HW3, HW4 and HW5 sample solutions and the practice midterm sample solution (phrasing of complete answers).
- Rosen 8th ed., §1.6-1.8, §2.1-2.3, §2.5, §5.1-5.2, §9.1, §10.3-10.4, §11.1, §11.4-11.5, §13.4-13.5.

## Related

- [[Direct Proof]] · [[Indirect Proof]] · [[Proof by Contrapositive]] · [[Proof by Contradiction]] · [[Proof by Cases]] · [[Proving If and Only If]]
- [[Mathematical Induction]] · [[Strong Induction]] · [[Subset and Set Equality Proofs]] · [[One-to-One and Onto Functions]]
- [[Exam Question Bank]] · [[Misconception Catalog]] · [[Midterm Review Pack]] · [[Final Exam Review Pack]] · [[Notes Sheet Guide]]
