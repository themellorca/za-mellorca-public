---
hub: insights
record_id: INS-147
slug: how-to-design-better-human-in-the-loop-work
title: How to Design Better Human-in-the-Loop Work
description: Putting a person beside an AI or automated system is only half the design. How to shape the reviewer's job itself: volume, pacing, information, authority, skills and feedback.
lead: Putting a person beside an AI or automated system is only half the design. How to shape the reviewer's job itself: volume, pacing, information, authority, skills and feedback.
category: AI in Business Operations
published_date: 2026-12-19
updated_date: 2026-12-19
eyebrow: AI in Business Operations
sources:
  - Article 14: Human Oversight - EU Artificial Intelligence Act | https://artificialintelligenceact.eu/article/14/
  - Artificial Intelligence Playbook for the UK Government (HTML) | https://www.gov.uk/government/publications/ai-playbook-for-the-uk-government/artificial-intelligence-playbook-for-the-uk-government-html
  - Get started with Power Automate approvals - Power Automate | https://learn.microsoft.com/en-us/power-automate/get-started-approvals
related:
  - Why AI Pilots Do Not Automatically Become Business Operations | /insights/why-ai-pilots-do-not-automatically-become-business-operations/
  - What Existing Systems Need to Change Before AI Can Scale | /insights/what-existing-systems-need-to-change-before-ai-can-scale/
  - Why work gets lost between teams | /insights/why-work-gets-lost-between-teams/
summary: Putting a person beside an AI or automated system is only half the design. How to shape the reviewer's job itself: volume, pacing, information, authority, skills and feedback.
layout: plain
---
"Keep a human in the loop" has become the standard answer to the risks of AI and automation. It is usually treated as a single decision: put a person somewhere in the flow and the risk is handled. In practice, the quality of that oversight depends on the person's actual job. How many items do they see an hour? What information do they have? Can they say no without a fight? Do they ever see what happened after they approved something? A person placed in a poorly designed role becomes a delay, a rubber stamp, or both.

Our article on [designing human approval checkpoints for AI workflows](/insights/designing-human-approval-checkpoints-for-ai-workflows/) covers where to place checkpoints and which actions need approval. This piece is about the other half: designing the human work so that the person in the loop can do it well, keep doing it well, and make the system better over time.

## Start from what oversight is supposed to achieve

The clearest statement of what a human overseer should be able to do comes from Article 14 of the EU AI Act, which applies to high-risk AI systems. The [text of Article 14](https://artificialintelligenceact.eu/article/14/) says the people assigned oversight should be able to understand the system's capabilities and limitations and monitor its operation, remain aware of the tendency to over-rely on its output, interpret that output correctly, decide not to use it or to override or reverse it, and intervene or stop the system. Most South African businesses are not directly subject to the Act, and this is not legal advice, but the list is a useful design checklist for any human-in-the-loop role.

Each of those abilities depends on job design. A reviewer cannot spot anomalies if they only ever see one item at a time. They cannot resist over-reliance if they are measured purely on throughput. They cannot override if overriding takes ten minutes and approving takes one click.

## Five types of human-in-the-loop work

Different roles need different designs, so be clear which one you are building.

- **Approver:** confirms or rejects a proposed action before it takes effect, such as a payment or a customer message.
- **Exception handler:** takes the cases the system flagged as uncertain or out of bounds.
- **Sampler:** reviews a selection of completed work after the fact to measure quality.
- **Corrector:** fixes outputs and records why, so the system or its rules can improve.
- **Supervisor:** watches overall behaviour, volumes and error patterns, and can pause the system.

Many businesses assign one person all five roles without saying so. Naming them makes it easier to see which ones are missing.

## Design the volume and pace

The most common failure is volume. A person asked to approve hundreds of similar items a day will start approving by default, because the alternative is falling behind. Work out how many items the reviewer can genuinely assess in a day at the level of care the risk requires, and design the flow to send no more than that. Use thresholds and confidence levels so that low-risk, high-confidence items pass without review, and the person sees the cases where their attention matters.

Pace matters too. Reviewing in short focused blocks is more reliable than treating approvals as interruptions to other work. If the role must respond quickly, plan cover for breaks, leave and busy periods. Microsoft's documentation on [Power Automate approvals](https://learn.microsoft.com/en-us/power-automate/get-started-approvals) shows options such as first-to-respond and sequential approval, which can spread load across several people or add a second reviewer only where needed.

## Give the person what they need to decide

A reviewer should not have to open four systems to judge one item. Put in front of them the proposed action, the inputs the system used, the reason it was flagged, relevant history and what will happen when they approve. Where the system produces a confidence score or explanation, show it, but present the evidence first so the person forms a view before seeing the system's recommendation. That ordering helps counter the over-reliance Article 14 warns about.

## Make disagreement easy and safe

If rejecting or changing an output is harder than accepting it, people will accept. Give the reviewer one-step options to reject, edit or escalate, with a short reason field. Make it clear, in writing and in how managers respond, that overriding the system is part of the job and not a sign of poor productivity. Track override rates: a rate near zero is as worrying as a very high one, because it may mean nobody is really looking.

## Close the feedback loop

People get better at judging when they see outcomes. A reviewer who approves a customer refund should be able to see, later, whether the customer came back or complained. A corrector who fixes AI-drafted replies should see whether their corrections changed the system's behaviour. The UK Government's [AI Playbook](https://www.gov.uk/government/publications/ai-playbook-for-the-uk-government/artificial-intelligence-playbook-for-the-uk-government-html) asks for meaningful human control at the right stage, regular checks on live tools, and systems that let users report issues that lead to human review. Those reports, along with reviewer corrections, are the raw material for improvement, but only if someone collects them and acts on them.

## Protect the skills the role depends on

If the system handles almost everything, the person in the loop may lose the very skill they are there to apply. An accounts clerk who only ever sees flagged invoices may forget what a normal one looks like. Rotate reviewers through some unassisted work, include known test cases in the queue from time to time, and keep reference material up to date. These are small costs compared with an oversight role that has quietly become a formality.

## Record what the human did

Every review, override and escalation should leave a record: who, when, what they saw and what they decided. This protects the reviewer, supports later investigation, and gives managers the data to tune thresholds. Our guide to [keeping a reliable record of what your AI agents did](/insights/how-to-keep-a-reliable-record-of-what-your-ai-agents-did/) covers the system side of the same trail.

## An illustrative example

Consider a hypothetical insurance brokerage that uses an AI tool to draft responses to policyholder queries. Initially one administrator approves every draft, about 200 a day. Approval rates climb above 99 percent and a few inaccurate answers about cover reach clients.

The redesign splits the work. Simple factual replies with high confidence go out with a 5 percent sample reviewed the next day. Anything mentioning claims, cancellations or cover limits goes to a reviewer queue capped at about 40 a day, shown with the policy schedule alongside the draft. Rejections require a one-line reason, and a weekly session reviews those reasons with the person who maintains the AI prompts. Two administrators rotate through the queue and also handle some queries without AI help each week.

For the wider question of what the system should be allowed to do on its own, see [how to define boundaries for AI agents](/insights/how-to-define-boundaries-for-ai-agents/).

## Practical next actions

1. List every point where a person reviews or corrects automated or AI output, and name which of the five roles each one is.
2. Measure current volume per reviewer per day and set a realistic cap based on the care the risk requires.
3. Redesign the review screen so evidence appears first and rejecting or escalating takes no more effort than approving.
4. Track approval, override and escalation rates, and investigate rates that are very high or very low.
5. Set up a regular session where reviewer corrections and user complaints are used to change rules, prompts or thresholds.
6. Rotate reviewers through some unassisted work and add known test cases to keep judgement sharp.
