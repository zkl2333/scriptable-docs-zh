---
title: Sync and translation workflow
description: The complete path from upstream sync to review, verification, and static build.
---

# Sync and translation workflow

This repository separates upstream capture, Chinese translation, and explanatory enhancements so that AI-assisted editing cannot silently alter the API itself.

## 1. Sync the official content

Run `npm run docs:sync` to fetch the official sitemap, normalize each document into Markdown, and record its content hash. Files under `src/content/docs/en/api/` are generated and must not be edited manually.

## 2. Prepare the translation queue

Run `npm run translate:queue`. New or changed pages enter a prioritized queue, starting with commonly used widget APIs such as `ListWidget`, `WidgetStack`, `WidgetText`, `Color`, and `DrawContext`.

## 3. Translate and review

AI drafts follow `prompts/translate.md` and use `translationStatus: draft`. A page can be marked `translationStatus: reviewed` only after its defaults, limitations, code blocks, and terminology have been checked.

## 4. Verify and build

Run `npm run verify` and `npm run docs:build`. Before publication, `npm run verify:strict` also rejects missing or outdated translations.
