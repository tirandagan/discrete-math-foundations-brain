# Share text for CS 810-B classmates

## Short version (chat / Discord / WhatsApp)

I built a study brain for CS 810-B that you can plug into Claude Code (or open in Obsidian). It isn't ChatGPT guessing at "discrete math": it's built from our actual course, covering all 26 of Hendrix's lectures (including the in-class worked examples), all 7 homeworks, the sample solutions, the practice midterm and Rosen 8th ed. So it answers in his notation and proof style, and it knows how he grades: proof-idea points plus fully-correct points, and structure points on induction.

Ask it things like "give me a midterm-style divisibility proof and grade my answer with his rubric" or "negate this and simplify so ¬ only touches single predicates."

https://github.com/tirandagan/discrete-math-foundations-brain

## Longer version (email / Canvas post)

**A study partner built from our CS 810-B course, not from the whole internet**

I built a "knowledge brain" for CS 810-B (Logic, Proofs, and Foundational Math). It's a set of notes that an AI agent reads *before* it answers you, so its answers are grounded in what we actually covered. It is not a retrained model; the difference is what it reads and the rules it follows.

**Why it's different from just asking ChatGPT**

- **Same material, same notation.** It follows Hendrix's 27 lectures in order, and it draws its worked examples from the in-class "marked" slides. General chatbots use whatever convention they picked up somewhere, such as different precedence rules or a different pumping-lemma statement. That's how you lose points.
- **It knows how we're graded.** Every homework problem has a walkthrough showing what earns the "proof idea" points and what earns the "fully correct" points, plus the deductions people typically take. The Grader Insights note collects the phrases and structure his sample solutions use ("Let x be arbitrary…", "there exists an integer k, namely…", numbered inference lines with justifications).
- **It knows the exam format.** The midterm was 4 questions: formal logic, a non-induction proof, an induction proof, and a set/function/relation question, with one page of notes allowed. The brain counts which question types showed up across the homework and the practice midterm. It has a bank of 60+ practice questions in that style and a practice final with rubrics.
- **It catches the course's own typos.** Several slide and solution slips are flagged and corrected. For example, the follower example in L2, the 19² arithmetic in L4, and the practice-midterm Q3 statement about regular languages, which isn't actually a characterization of regularity.
- **Pictures.** Every lecture has illustrated SVG explanations, such as the quantifier "game board", Venn atlases, induction dominoes, Kruskal and Prim step-throughs, and DFA traces.
- **Honest about what it doesn't know.** The final-exam format isn't in our materials, so anything about the final is labeled as an inference from course patterns. HW6 and HW7 never had released solutions, so their walkthroughs give hints first and then a solution clearly marked unofficial.

**Example questions you can ask it**

1. "Give me a question like practice-midterm Q1 (prove if a | b+1 then a | b²−1) but with different numbers, then grade my proof out of 20: 10 for proof idea, 10 for fully correct."
2. "Negate ∀x ∃y ∀z (P(x,y) → Q(y,z)) and simplify it so every ¬ applies to a single predicate, the way HW1 wants."
3. "Using logical inference with numbered lines and justifications, show ∃x R(x,x) follows from these premises: … Check whether I used existential instantiation with a fresh constant."
4. "Prove that the set of perfect squares is closed under multiplication, in the same style as the powers-of-2 question on the practice midterm."
5. "Write an induction proof that 7ⁿ − 1 is divisible by 6 and tell me where I'd lose the 5 structure points."
6. "Is f: ℤ → ℤ, f(x) = 3x + 1 one-to-one? Onto? Prove both the way HW4 does it."
7. "Prove that if G is not connected, its complement is connected, and show me which invariant to check first."
8. "Run Kruskal on this weighted graph step by step, then explain the cut-property argument for why it's correct."
9. "How many ways can I arrange 5 red, 3 blue and 2 green tokens in a row? Then give me a stars-and-bars question in the HW7 style."
10. "Solve aₙ = 5aₙ₋₁ − 6aₙ₋₂ + 2ⁿ with a₀ = 1, a₁ = 4, and then verify the answer by induction."
11. "Use the pumping lemma to show {0ⁿ1ⁿ | n ≥ 0} is not regular, and write 'L is not regular' in formal logic like practice-midterm Q3(b)."
12. "Quiz me on Module 6, one question at a time, and grade each answer."
13. "Give me a 7-day study plan for the final and a layout for my one page of notes."

**How to use it**

- *Claude Code:* run `/plugin marketplace add tirandagan/discrete-math-foundations-brain`, then `/plugin install discrete-math-foundations-brain@tirandagan-discrete-math-foundations-brain`, and ask away.
- *Obsidian:* clone the repo and open the `assets/template-brain` folder as a vault. Start at **Start Here**.

It's an unofficial study aid. It doesn't replace the lectures or office hours, and please follow the course's academic-integrity rules on graded work.
