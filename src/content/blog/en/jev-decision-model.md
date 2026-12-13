---
title: 'Jev: a model that decides instead of generating'
description: "TypeSafe AI's Jev is not an LLM. Notes from an ML engineer on what a typed decision model could change in agent pipelines."
date: 2026-09-18
tags: ['llm', 'machine-learning', 'ai-agents']
linkedin: 'https://www.linkedin.com/feed/update/urn:li:share:7506767716096176128/'
---

The most-discussed thing in AI this week: Jev.

Diogo Almeida (ChatGPT co-inventor, now TypeSafe AI) came out of 2 years in stealth with a fundamentally different kind of model. Jev is not an LLM — it can't generate text. It's a **decision model**: it returns typed, structured outputs with calibrated probabilities for classification, routing, and scoring tasks.

## What caught my attention as an ML engineer

- **Parallel generation instead of autoregressive decoding** → 70–500 ms latency
- **$0.042 / 1M input tokens**, output tokens free
- **Outputs are constrained to a type schema.** It can't fabricate text, though it can still misclassify. Type errors are impossible; content errors are not
- **New training method:** RLCD (instead of RLHF/RLVR)

## Where it fits

This doesn't replace GPT or Claude. It's a new layer between deterministic code and LLM calls — for high-volume decisions like routing, intent detection, and safety tagging.

No paper yet, and the benchmarks and calibration claims come from TypeSafe themselves, so I'm staying skeptical. But if the numbers hold up, this changes how we build agent pipelines.
