---
name: technical-prose
description: Write, revise, or review technically exact, natural engineering prose for software libraries, systems programming, API references, architecture documents, specifications, RFCs, READMEs, performance reports, migration guides, and source comments. Use for documentation authoring, semantic precision, editorial reviews, or removing generic AI phrasing without changing technical meaning.
---

# Technical prose

Write for an engineer who needs to understand, use, or change the system. Optimize for the reader's ability to predict behavior, not for perceived sophistication or minimum word count.

## Establish the facts

- Read the relevant project instructions, public interfaces, existing documentation, implementation, and tests. Match established terminology and voice; prefer representative local prose over external styles.
- Establish audience, document purpose, and scope. Infer from the repository where possible; ask only when a missing decision materially changes the result.
- Separate intended public guarantees from observed implementation details, examples, and proposals. Tests provide evidence of behavior, not necessarily a promise to users. Resolve contradictions or report them; never silently settle a design question through wording.
- For substantive work, keep a temporary claim ledger: claim, conditions, status (contract / observation / proposal / unknown), evidence (path and symbol or test). Do not publish the ledger unless useful or requested.

## Compose

Lead with the fact, operation, or decision the reader came for. Order explanations by conceptual dependency. Assume normal domain expertise for the target audience, but no project-specific knowledge beyond the stated prerequisites and what the document has already established. Before relying on a concept, mechanism, constraint, or decision, introduce enough context for the reader to understand its role and relevance. When adding missing context to existing prose, first look for a redundant sentence or clause that the explanation can replace. Preserve concise passages that already answer the reader's question.

Choose structure by purpose:
- Reference: contract, inputs and outputs, relevant preconditions, failure behavior, lifetime, and ordering, then examples. Omit irrelevant categories.
- Explanation: establish the model, show the mechanism, explain consequences and design trade-offs.
- Task guide: goal, prerequisites that matter, ordered actions, observable result.
- RFC: decision or proposal, motivation, semantics, alternatives and costs, unresolved questions.
- Comments: explain the invariant, constraint, or non-obvious reason; do not narrate the code.

Use stable nouns and concrete verbs. Prefer clauses that identify the actor, object, trigger, and consequence. Keep qualifiers next to the claim they govern. Allow longer sentences when they express one relationship clearly; use shorter ones when the reader must track several independent conditions. Use prose for reasoning, lists for parallel items, tables for comparable fields, and code for executable behavior. Prefer the Oxford comma.

Treat code examples as technical explanations. Introduce unfamiliar project-specific concepts before or at their first use in code. Simplify or revise examples when doing so makes the intended behavior easier to understand. Preserve the conditions that demonstrate that behavior.

Treat diagrams as technical explanations. Identify the relationship the reader needs to understand. Use containment for ownership, edges for dependencies, and sequences for ordering where appropriate. Preserve meaningful distinctions and exceptional paths. Keep the original diagram when a revision adds no explanatory value.

Avoid ornamental openings, generic assurances, repeated conclusions, inflated adjectives, gratuitous contrasts, and decorative formatting. Do not replace them with telegraphic fragments, forced contractions, artificial quirks, or arbitrary punctuation bans. Preserve necessary jargon, mathematical notation, uncertainty, negation, and technical repetition.

## Review and deliver

1. **Semantic pass:** Check changed claims against evidence, including quantifiers, modality, order, ownership, exceptional paths, version and platform scope. Compile or run examples with the project's tooling when feasible. Report unverified examples rather than implying they passed.
2. **Editorial pass:** Read as continuous prose. Remove empty sentences, fix ambiguous referents and transitions, preserve author voice, and avoid unrelated churn. Recheck every wording change that could alter a contract. Read in order. At each first use of a project-specific term or mechanism, check whether the reader already has enough information to follow the claim. Move existing explanations earlier where possible.
3. **Reader pass (substantial documents):** Try answering the questions a competent reader would have using only the document and stated prerequisites. Where authorized and available, use a fresh reviewer without implementation context. Resolve gaps against source, not by invention.

In review-only mode, return actionable findings with file and line, severity, reason, and a suggested correction; distinguish semantic defects from stylistic preferences. In edit mode, make the smallest coherent changes that satisfy the task, report material unresolved issues, and leave unrelated content alone. Do not append a ritual summary to the document.

## Load only what helps

- [Semantics](references/semantics.md): contracts, concurrency, reactive graphs, memory, complexity, performance, portability.
- [Editorial patterns](references/editorial.md): diagnose weak prose, with original systems-oriented examples.
- [Exemplars](references/exemplars.md): authentic documentation references and close-reading exercises; use when establishing voice or structure.
- [Diagrams](references/diagrams.md): load when writing or reviewing diagrams, including Mermaid.
- [Review](references/review.md): larger authoring, independent review and evaluation workflow.
- [Vale](references/vale.md): optional local lint guidance; use existing project configuration first. No installation or repository configuration changes unless requested.
