# Optional Vale integration

Use Vale as a narrow diagnostic, not a semantic verifier. The bundled local style has two suggestion-level rules for conspicuous filler and promotional wording. It deliberately does not ban technical terms, passive voice, modal verbs, dashes or sentence lengths.

If Vale is installed and the project has no configuration, run the following from the project root. Replace the placeholder with the absolute path to this skill.

```sh
vale --config "/path/to/technical-prose/assets/vale/.vale.ini" docs
```

If the repository already uses Vale, prefer its config. To adopt these rules permanently, copy the TechnicalProse style directory into the repository's configured StylesPath and add TechnicalProse to its existing BasedOnStyles setting for documentation. Do not overwrite its config or change CI failure policy implicitly. The supplied configuration is self-contained: no package synchronization or network access is needed.

Inspect every suggested edit in context. Keep accurate or intentionally quoted phrases; add local vocabulary and terminology rules only with maintainer agreement. Do not automatically fix lint suggestions.
