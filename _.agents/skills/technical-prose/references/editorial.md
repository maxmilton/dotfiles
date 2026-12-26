# Editorial patterns

The examples below are invented, not claims about any actual library. Improve prose by recovering the useful information, not by swapping a list of prohibited words.

| Pattern | Weak | Better (assuming the facts are established) |
|---|---|---|
| Empty benefit | The library leverages advanced mechanisms to ensure efficient updates. | A write marks dependent computations dirty. The next read recomputes them. |
| Nominalization | Initialization of the allocator is performed by the caller. | The caller initializes the allocator. |
| Buried condition | The iterator remains valid after an insertion if the insertion does not reallocate the buffer. | If an insertion does not reallocate the buffer, the iterator remains valid. |
| Unclear actor | After disposal, it is no longer tracked. | Disposing the effect removes its subscriptions. |
| False contrast | This isn't just a cache; it's a powerful way to optimize lookups. | The cache stores decoded pages by page number. |
| Unnecessary synonym | The node notifies its subscribers. These observers then notify their listeners. | A node notifies its subscribers. A subscriber that is also a node can notify its own subscribers. |
| Overcompression | Write invalidation. Lazy recomputation. Coherent reads. | A write invalidates dependent computations. They recompute when read. |
| Unsupported certainty | The allocator guarantees optimal performance across workloads. | The allocator uses a free list for each size class. |
| Unhelpful comment | Increment the index. | // Skip the sentinel at index 0. |

The final example requires evidence that index zero is a sentinel.

## Paragraph mechanics

Use the first sentence to orient the reader. Move from already established information to new information, keeping the grammatical subject stable when that helps. Put a causal link into words instead of relying on a vague participle or juxtaposition.

Consider paired examples when a boundary is difficult: one allowed case and one case that changes the outcome. Prefer a small, concrete trace over paragraphs of abstract assurance. Label pseudocode and illustrative examples as such.

Cut signposting that merely describes the next paragraph. Keep signposting that establishes a genuine distinction or helps navigate a long reference. Do not force each paragraph into the same pattern or length.

## Anti-patterns worth inspecting

- Marketing claims, unsupported judgments, “seamless” promises, and empty statements of importance.
- Generic three-part lists, rhetorical negatives, and broad claims of implications without a mechanism.
- Sections with identical formulaic introductions and closers; excessive heading depth for short material.
- Bold labels on every bullet, artificial callouts, repeated takeaways.
- Chat-response residue: offers to help, reports of the writing process, commentary about the prompt.
- Overzealous editing: removing uncertainty, changing technical terms into synonyms, deleting meaningful passive constructions, making every sentence short, or banning semicolons and dashes.

Use these as diagnostic signals, never as evidence of AI authorship. A natural human voice comes from specific thought, proportionate detail, continuity and deliberate rhythm.
