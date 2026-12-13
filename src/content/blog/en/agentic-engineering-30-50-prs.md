---
title: '30–50 PRs a day. Without writing code.'
description: "Lessons from Kun Chen's agentic engineering workflow, and what we changed at SuhbatScore.uz."
date: 2026-10-30
tags: ['agentic-engineering', 'ai-agents', 'claude-code', 'suhbatscore']
linkedin: 'https://www.linkedin.com/feed/update/urn:li:share:7521809667321331712/'
---

Kun Chen was an L8 Principal Engineer at Meta, Microsoft and Atlassian. Today he doesn't write code or read diffs line by line. He runs 20–30 AI agents at once. By his own account, that means 30–50 PRs a day.

I studied his videos and articles. One idea stands out:

> 🧭 **Human time belongs at the start and the end of a task.** Start: a clear plan. End: a decision. Everything in between (implementation, testing, review, fixes) is done by agents. The longer that middle runs on its own, the more tasks you can run in parallel.

**Reading diffs is the bottleneck.** AI writes code faster than you. If you review every change yourself, your team moves at your review speed. So Kun acts like an engineering manager: he doesn't read every PR, he builds the process and quality gates.

## 5 lessons from his system I found most useful

1. **Keep the global memory file small.** His `CLAUDE.md` is 27 lines, because it costs tokens on every request. Rarely needed knowledge moves into skills.
2. **When an agent makes a mistake, don't fix it yourself.** Explain it and have the agent write the lesson into memory. Next time it gets it right.
3. **Review in a fresh context.** An agent that didn't write the code reviews it. Business decisions go back to a human.
4. **A bug fix starts by reproducing the bug.** Otherwise the agent fixes a problem that doesn't exist. Unit tests can be green while the product is broken. Proof means a screenshot, video or log.
5. **Don't trust "this is expensive to build."** Models estimate work in human weeks and pick the cheap, fragile option. In reality, they write it in minutes.

Per Kun's write-up, 68% of changes in his validation pipeline had a bug caught. His claim, not independently verified, but the lesson is clear: an agent saying "done" doesn't mean it's done.

## What we changed at SuhbatScore.uz

We use AI to evaluate call center conversations. Mistakes here are expensive: payroll, billing, clients' CRM data. So we adapted Kun's ideas:

- UI decisions are drawn as HTML mockups first; code comes after a variant is chosen
- every bug is reproduced with an e2e or automated test before it's fixed
- before implementation, several specialized agents critique the plan

One exception: for code that touches money or writes to external systems, we never "skip the diff." Risk is set by which part of the codebase a change touches, not by the agent's judgment.

I see this daily at SuhbatScore: agents write the code, I set the direction and own the quality. The developer becomes the captain, and the agents become the crew.

*How do you work with AI agents? Still reading every diff yourself?* Sources and the full guide are in the comments of the original post.
