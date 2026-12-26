# Semantic precision

Use these checks selectively. A one-line comment does not need a miniature specification.

## Contract and evidence

| Category | Question |
|---|---|
| Guarantee | What can callers rely on across supported implementations? |
| Precondition | What must hold before the operation? Who establishes it? |
| Invariant | What holds at every relevant observable boundary? |
| Implementation | What does this revision actually do, but may change? |
| Recommendation | What is useful but not required? |
| Unknown | What is not established by the available evidence? |

Use declarative present tense for established behavior. Use must for obligations, may for permission or a permitted outcome, and should for recommendations. In a normative specification define any special convention explicitly; see RFC 2119 and RFC 8174. Do not turn lowercase modal verbs into RFC keywords just to sound formal.

Distinguish:
- Unspecified: the contract leaves a choice open. Implementation-defined: the implementation selects and documents a choice, where the governing specification uses that term. Undefined behavior: the relevant specification imposes no requirements; do not apply this to an ordinary thrown error.
- Optional feature, nullable value, absent field, omitted argument and defaulted argument.
- No guarantee of order and an explicit guarantee of arbitrary/random order (not equivalent).
- Atomicity, isolation, durability, linearizability, and thread safety. Name precisely which property holds and where.
- Stable API, ABI, serialization format and incidental layout.
- Failure reported to caller, partial result, retry behavior, rollback, panic/trap and contract violation.

## Systems-specific checks

**Ownership and memory:** Identify who owns a resource; when borrows expire; whether aliasing, mutation or movement invalidates references; whether cleanup is deterministic; alignment, initialization and allocation requirements when relevant. Separate logical lifetime from storage lifetime. “Allocation-free” needs a scope that includes callbacks and slow paths or excludes them explicitly.

**Concurrency:** Name the execution context, synchronization boundary, visibility, progress guarantee and allowed interleavings. Do not infer happens-before from wall-clock order. “Lock-free” is not a synonym for mutex-free or wait-free. Separate reentrancy from parallel safety.

**Reactive libraries:** Identify what establishes and removes dependencies, when writes invalidate and recomputation occurs, the observable boundary for batching and glitch freedom, equality semantics, sibling ordering, disposal, cleanup order, nested execution, errors and reentrancy. Distinguish an ownership graph from a dependency graph. A synchronous update does not imply eager recomputation of every dependent.

**Compilers:** Separate source-language semantics, intermediate representation, generated code, and runtime behavior. State assumptions needed for an optimization: aliasing, escape analysis, side effects, observability, target constraints. Avoid implying an optimization always fires when it merely can.

**Complexity:** Name the input variable and operation. Distinguish worst-case, expected and amortized bounds, auxiliary space, output size and preprocessing. A hash lookup's expected constant time is not a worst-case bound. Complexity is not latency.

**Performance:** State the metric and baseline, hardware, runtime/compiler revision, build flags, workload, and measurement method where material. Distinguish steady state from startup and tail latency from averages. Report observed results, not universal superiority. “2× throughput” is different from “half the latency” absent supporting conditions.

**Portability:** Separate specification support from tested targets. Name runtime or engine versions and feature assumptions when they constrain usage. Do not infer browser support solely from syntax transpilation.

## Meaning-preserving edit examples (fictional)

- Source: “Callbacks are invoked in registration order for a single dispatch.” Preserve “single dispatch”; do not promise global order.
- Source: “An unobserved cache entry may be evicted.” Do not edit to “is evicted”; permission does not establish a schedule.
- Source: “The operation allocates no heap memory after initialization, excluding user callbacks.” Do not shorten to “allocation-free.”
- Source: “The implementation currently traverses siblings in reverse insertion order.” Do not present this as a normative order unless the project explicitly guarantees it.
- Source: “The benchmark measured 1.8× throughput at 64 concurrent clients.” Do not turn it into a general speed claim.
