# Review workflow

Use this expanded process for substantial edits, new API documentation, design documents, or reviews of semantic changes. For small edits, use the core skill only.

## Authoring pass

Follow the core workflow. Organize each section around one reader question. Draft from the evidence, mark illustrative code and untested commands, then check the final claims against the ledger.

## Independent reviewer prompts

When supported and authorized, send the relevant files and one of these tasks to a separate agent. Otherwise perform distinct passes yourself; do not claim independence.

Technical reviewer:
> Inspect this documentation against the source and tests. Identify any incorrect or unsupported claim, omitted condition that changes behavior, or unintended promise. Cite exact evidence and offer the smallest correction. Do not perform stylistic rewrites.

Editorial reviewer:
> Review this document for a technically experienced reader. Preserve the stated contracts and author's voice. Identify unclear sentence structure, unexplained concepts, redundant prose or generic language. Suggest local edits. Flag any edit that depends on an unverified technical assumption.

Reader test:
> Using only this document and its stated prerequisites, explain what happens in a representative case and at relevant boundaries. Point out questions you cannot answer and quote the passage responsible. Do not infer missing guarantees from common conventions.

## Findings

Prioritize incorrect guarantees, non-runnable examples, omitted consequential conditions and contradictions. Then address ambiguity and reader friction. Cosmetic preferences come last. Format findings as path:line, severity, explanation, suggested correction, evidence when applicable. For edits, summarize only meaningful changes and unresolved questions outside the document.

## Regression cases

Compare prose edits against these traps:
- “May complete synchronously” becomes “completes synchronously.”
- “Amortized O(1)” becomes “constant time.”
- A benchmark result becomes a portability claim.
- A test's observed sibling order becomes an API guarantee.
- A required condition disappears during shortening.
- Removing AI-like prose leaves a chain of sentence fragments.

Reject any revision introducing these defects. An otherwise elegant edit loses to a plain but exact original.

## Assess a writing agent

Evaluate variants blind against the same source and task; keep source access and reasoning budgets comparable. Score semantic fidelity first (a material factual error fails), then completeness of consequential conditions, reader comprehension, continuity, economy, and preservation of project voice. Use concrete findings rather than an AI detector or a word-count target.
