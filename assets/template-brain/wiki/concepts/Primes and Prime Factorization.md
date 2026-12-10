---
type: "concept"
title: "Primes and Prime Factorization"
domain: "Logic, proofs and foundational discrete mathematics (Stevens CS 810-B, Rosen 8th ed.)"
status: "evergreen"
created: "2026-12-10"
updated: "2026-12-10"
module: 2
rosen: "4.3"
tags:
  - "domain/logic-proofs-and-foundational-discrete-mathematics-at-the-gradua"
  - "type/concept"
  - "confidence/evidence-based"
  - "module/2"
  - "topic/number-theory"
confidence: "evidence-based"
related:
  - "[[Divisibility]]"
  - "[[Proving If and Only If]]"
  - "[[Proof by Contradiction]]"
  - "[[Strong Induction]]"
  - "[[L05 Indirect Proofs]]"
  - "[[L04 Proof Techniques and Divisibility]]"
source_urls:
  - "https://www.mheducation.com/highered/product/discrete-mathematics-applications-rosen/M9781259676512.html"
  - "https://mathcs.clarku.edu/~djoyce/java/elements/elements.html"
  - "https://mathshistory.st-andrews.ac.uk/Biographies/Euclid/"
---

# Primes and Prime Factorization

**An integer $n > 1$ is prime when its only positive factors are 1 and $n$, and composite when it is a product of two integers greater than 1; every integer greater than 1 is exactly one of the two, and factors uniquely into primes.** Primes are the atoms of [[Divisibility]] and the setting for the course's first proofs by contradiction.

> [!definition] Prime and composite (L05 slides 11 and 12)
> - $n$ is **prime** iff $n > 1$ and the only positive integer factors of $n$ are $1$ and $n$.
> - $n$ is **composite** iff there exist integers $a, b > 1$ with $n = ab$.
> - $1$ is neither prime nor composite.

> [!theorem] Fundamental Theorem of Arithmetic (Rosen §4.3)
> Every integer $n > 1$ can be written as a product of primes, uniquely up to the order of the factors. Example: $240 = 2^4 \cdot 3 \cdot 5$. The existence half is a classic [[Strong Induction]] proof; uniqueness needs the fact that a prime dividing a product divides one of the factors.

## Intuition

A composite number splits into two smaller pieces; keep splitting and you must stop, because the pieces shrink. The pieces that refuse to split are the primes. "Composite" and "not prime" are two descriptions of the same thing, and proving that equivalence carefully is a two-direction [[Proving If and Only If]] exercise.

## Picture

```mermaid
flowchart TD
    A["n > 1"] --> B{"positive factor other than 1 and n?"}
    B -->|"no"| P["prime"]
    B -->|"yes: n = ab, a, b > 1"| C["composite"]
    C --> D["split a and b again"]
    D --> E["stops: factors shrink"]
    E --> F["product of primes (FTA)"]
```
*Notice: the "yes" branch is exactly the definition of composite, which is why "composite iff not prime" holds for $n > 1$.*

## Worked examples

> [!example] For $n > 1$: composite iff not prime (L05 slide 12)
> *Proof.* $(\to)$ If $n$ is composite, $n = ab$ with $a, b > 1$. Then $a \neq 1$, and since $b > 1$, $a = n/b < n$, so $a \neq n$. Thus $n$ has a positive factor other than $1$ and $n$, so $n$ is not prime.
> $(\leftarrow)$ If $n > 1$ is not prime, it has a positive factor $a$ with $a \neq 1$ and $a \neq n$. Since $a \mid n$, $n = ab$ for some integer $b$; as $n, a > 0$, $b > 0$. Since $a$ is a positive integer other than 1, $a > 1$. Also $b = n/a \neq 1$ because $a \neq n$, and $b$ is positive, so $b > 1$. Hence $n$ is composite. $\square$

> [!example] No even number greater than 2 is prime (L05 slide 16)
> *Proof.* Suppose, for contradiction, that $n > 2$ is even and prime. Since $n$ is even, $n = 2k$ for some integer $k$, and $n > 2$ forces $k > 1$. So $n$ is a product of two integers greater than 1, hence composite. But no number is both prime and composite (previous example). $\Rightarrow\Leftarrow$ $\square$

> [!example] There are infinitely many primes (Euclid; L05 slide 20)
> *Proof.* Suppose, for contradiction, there are finitely many primes $p_1, \dots, p_n$. Let $N = p_1 p_2 \cdots p_n + 1$. $N > 1$, so it has a prime factor $p$ (by the FTA, or by the smallest-factor exercise below), and $p = p_i$ for some $i$. Then $p_i \mid N$ and $p_i \mid p_1 \cdots p_n$, so $p_i$ divides their difference, $1$. Impossible, since $p_i > 1$. $\square$
> This argument appears in Euclid's *Elements*, Book IX, Proposition 20 ([D. Joyce edition](https://mathcs.clarku.edu/~djoyce/java/elements/elements.html)). Note that $N$ itself need not be prime: $2\cdot3\cdot5\cdot7\cdot11\cdot13 + 1 = 30031 = 59 \cdot 509$.

> [!example] Exercises from the L05 short deck (hints only)
> - The smallest factor greater than 1 of a composite number is prime. *Hint:* contradiction; a composite smallest factor would have a smaller factor, which by transitivity divides $n$.
> - Every prime $p > 3$ leaves remainder 1 or 5 on division by 6. *Hint:* contrapositive; remainders 0, 2, 3, 4 make $p$ divisible by 2 or 3.

## Non-example

$1$ is not prime (the definition demands $n > 1$), and $91 = 7 \cdot 13$ is not prime even though it "looks" prime (L04 slide 11). A number with no small factors may still be composite; you must check up to $\sqrt{n}$.

## Common mistakes

> [!warning] Common mistake
> - Treating "not prime" as "composite" for $n \le 1$; the equivalence needs $n > 1$.
> - In Euclid's proof, claiming $p_1 \cdots p_n + 1$ is prime. It only has a prime factor not on the list.
> - Forgetting to show **both** factors exceed 1 when proving compositeness.

## Where it appears

- [[L04 Proof Techniques and Divisibility]] (91 is composite, factor tree of 240); [[L05 Indirect Proofs]] slides 11, 12, 16 and 20.
- HW3 problem 2 (a common factor of 561 and 884, [[HW3 Walkthrough]]); FTA existence returns with [[Strong Induction]].

> [!exam] On the exam
> Prime and composite definitions are fair game for the non-induction proof question; write them out before you start. Euclid's proof is a model of [[Proof by Contradiction]] ([[Exam Question Bank]]).

## Sources

- CS 810-B L05 Indirect Proofs slides, Fall 2026, plain, marked and short versions (slides 11, 12, 16, 20; short-deck exercises); L04 Proof Techniques slides 7, 10, 11 and 18.
- Rosen §4.3 (primes, the Fundamental Theorem of Arithmetic, infinitude of primes); Euclid, *Elements* IX.20; [MacTutor: Euclid](https://mathshistory.st-andrews.ac.uk/Biographies/Euclid/).

## Related

- [[Divisibility]] · [[Proving If and Only If]] · [[Proof by Contradiction]] · [[Proof by Example and Counterexample]] · [[Strong Induction]]
- [[L04 Proof Techniques and Divisibility]] · [[L05 Indirect Proofs]] · [[HW3 Walkthrough]]
