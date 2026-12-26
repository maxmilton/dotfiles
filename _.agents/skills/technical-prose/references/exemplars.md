# Exemplary technical prose: reading map

Prefer the project's best existing documentation. Use the following original sources as reference points, not interchangeable house styles. Read the relevant section when available; no external access is required to use the principles below. Do not import their technical claims into the target project.

| Source | Where to read | Technique to study |
|---|---|---|
| [SQLite architecture](https://www.sqlite.org/arch.html) | B-Tree and Page Cache | Introduce responsibilities, show subsystem boundaries, connect concepts to source filenames. |
| [Go memory model](https://go.dev/ref/mem) | Formal model and synchronization | Define abstract relations before describing observable outcomes; separate examples from guarantees. |
| [Zig language reference](https://ziglang.org/documentation/master/) | Undefined Behavior, Allocators, comptime | Anchor language concepts in small examples and precisely scoped rules. Pin a version when documenting a specific Zig release. |
| [Rust RFC 2094](https://rust-lang.github.io/rfcs/2094-nll.html) | Summary, motivation and detailed design | Present motivating cases and then develop the model that explains them. |
| [Linux memory barriers](https://docs.kernel.org/core-api/wrappers/memory-barriers.html) | Abstract memory access model | Use operational scenarios and explicit limits rather than intuitive claims about ordering. |
| [TigerBeetle documentation](https://docs.tigerbeetle.com/) | Concepts and architecture | Connect design choices to workload constraints and observable behavior. |
| [RFC 8174](https://www.rfc-editor.org/rfc/rfc8174) | Ambiguity of uppercase vs lowercase | Make normative conventions explicit rather than relying on typography. |

## Close-reading exercise

SQLite's architecture description moves from storage representation to page-cache responsibilities and then names the interface file. Emulate the *sequence*: explain what exists, who does what, and where a maintainer can inspect it. The product's own details do not transfer.

The Go memory model introduces a vocabulary for reasoning about memory operations before deriving guarantees. For difficult library semantics, adopt the same discipline: define the relation, name the observation boundary, then show permitted and excluded outcomes.

When reading a local sample, identify its intended reader, sentence subjects, terminology, order of concepts, use of examples and distinction between fact and rationale. Extract these traits; do not copy sentences or impose stylistic quirks mechanically.

## Original practice specimen

Suppose a library explicitly guarantees that writes invalidate cached values without recomputing them, and that reads recompute invalid values:

> A computed value caches the result of its last evaluation. Updating a dependency invalidates that cache. The next read evaluates the computation again and stores the new result.

This is a teaching sample, not an excerpt from the projects above. If the actual library permits eager recomputation, the last sentence must change. If caches are conditional on observation, state that boundary before using this explanation.
