# Reviewing diagrams

Start with the question a reader should be able to answer by tracing the diagram. Choose the simplest representation that makes the answer visible.

- For ownership, group the resources whose lifetime ends together. Leave independent resources outside. Use labelled edges when a group would imply exclusive or static ownership incorrectly.
- For dependencies, choose one arrow direction and say what it means. Keep each node's role and the object it acts on identifiable. Give unrelated relationships distinct encodings.
- For ordering, show the participants and the operations that cross boundaries. Distinguish requests from execution. Keep optional steps and alternatives explicit.
- For state transitions, label the event or condition that distinguishes each outcome. Show the scope of the trace. Avoid implying that a single run describes the entire lifetime.

Trace the revised diagram against the source, including failures, cancellation and cleanup where relevant. Check that the caption and surrounding prose still match it. Render at the intended width when possible. Check crossings, clipped labels and the distance between a decision and its outcomes. If a change only rearranges the layout or repeats the prose without making the answer easier to find, keep the original.

If the revised diagram becomes difficult to read at the document's normal width, simplify it, change its orientation, or retain the original. When rendering is unavailable, prefer conservative layout changes.
