---
title: Translation and AI editing policy
description: Terminology, semantic, and enhancement rules for Chinese Scriptable API translations.
---

# Translation and AI editing policy

## Fidelity

Preserve the complete official text, defaults, version constraints, and warnings. API identifiers, parameters, types, signatures, and code blocks are never translated or rewritten.

## Chinese expression

Long English sentences may be reorganized for clarity, but their meaning and conditions must remain unchanged. Use consistent terms from `glossary/terms.json` throughout the site.

## Explanatory enhancements

Any context not present upstream must be explicitly labeled as a translator note or non-official example. These additions cannot claim behavior that the official documentation does not guarantee and cannot replace testing in Scriptable.
