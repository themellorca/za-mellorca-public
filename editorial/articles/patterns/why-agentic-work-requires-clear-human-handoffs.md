---
hub: patterns
record_id: PAT-386
slug: why-agentic-work-requires-clear-human-handoffs
title: Why Agentic Work Requires Clear Human Handoffs
description: AI agents move routine cases quickly, then exceptions sit in shared inboxes without context or an owner. Why the handoff back to people decides whether agentic work pays off.
lead: AI agents move routine cases quickly, then exceptions sit in shared inboxes without context or an owner. Why the handoff back to people decides whether agentic work pays off.
category: AI Readiness, Agents & Intelligent Operations
published_date: 2026-12-27
updated_date: 2026-12-27
eyebrow: AI Readiness, Agents & Intelligent Operations
pattern_family: AI Readiness, Agents & Intelligent Operations
observable_condition: AI agents complete routine cases quickly, but the cases they cannot finish land in shared inboxes or exception lists with no owner, no context and no time expectation, and customers wait or repeat themselves.
primary_identification: Undesigned human handoffs: the workflow was built around what the agent does, so the points where work returns to people have no named owner, no context package and no measured waiting time.
commercial_value_dimensions: Productivity, customer experience, operational risk and return on AI investment
sources:
  - Hand off to a live agent - Microsoft Copilot Studio | https://learn.microsoft.com/en-us/microsoft-copilot-studio/advanced-hand-off
  - AI Risk Management Framework | https://www.nist.gov/itl/ai-risk-management-framework
related:
  - Why buying AI does not automatically create business value | /patterns/why-buying-ai-does-not-automatically-create-business-value/
  - Why AI Cannot Fix Fragmented Systems by Itself | /patterns/why-ai-cannot-fix-fragmented-systems-by-itself/
  - When Nobody Knows Who Is Accountable for AI-Executed Work | /patterns/when-nobody-knows-who-is-accountable-for-ai-executed-work/
summary: AI agents move routine cases quickly, then exceptions sit in shared inboxes without context or an owner. Why the handoff back to people decides whether agentic work pays off.
layout: plain
---
## Observable condition

A Durban freight forwarding business has put an AI agent to work on incoming customs queries. The agent reads the email, checks the shipment record, drafts a reply and, where the answer is routine, sends it. For most queries this works well. The trouble starts with the cases that are not routine.

A query about a held container is flagged as "needs human review" and lands in a shared inbox. Nobody is named as its owner. The person who eventually opens it cannot see what the agent already checked, what it told the customer, or why it stopped. They phone the customer to start again. The customer, who had already received an automated acknowledgement promising a reply "shortly", now hears the same questions a second time.

Elsewhere in the same business, an agent that prepares supplier payment batches occasionally hits an invoice that does not match its purchase order. It marks the line as an exception and moves on. The exceptions build up in a list that finance looks at on Fridays, if there is time. By the time anyone looks, some of those suppliers have already called to ask where their money is.

The automated part of the work is fast. The moment work passes back to a person, it slows down, loses context and sometimes stops altogether.

## Realisation

The realisation is that an AI agent does not remove the need for people. It changes where people are needed. Agents handle the expected path. People are still needed for exceptions, judgement calls, approvals above a limit and anything the agent was not designed to handle. Each of those is a handoff, and a handoff that is not designed becomes a gap.

In a fully manual process, handoffs happen between colleagues who share context, sit in the same office and can ask each other questions. When an agent hands work to a person, none of that is guaranteed. The agent cannot walk over and explain. Unless the handoff carries the context, names an owner and sets a time expectation, the person receiving it starts from nothing, and the speed the agent created is lost in the queue that follows.

**Realisation prompt:** for one process where software or an agent now does part of the work, who receives the cases it cannot complete, how do they know, and what do they see when they open one?

## Identification

This is a pattern of undesigned human handoffs in agentic work. The visible symptom is a growing pile of "needs review" items and customers or suppliers who experience a fast start followed by a long silence. The common assumption is that the agent is not good enough yet and needs better instructions. The structural cause is that the process was designed around what the agent does, not around the full flow of work, so the points where work returns to people have no owner, no context and no time standard.

It is related to [when your business wants agents but has no defined workflow](/patterns/when-your-business-wants-agents-but-has-no-defined-workflow/), which looks at the absence of a designed process before agents arrive. This pattern looks at a specific part of the design that is often left out even when the workflow is defined: the return path from machine to person.

## Diagnosis

- **Exceptions go to a place, not a person.** A shared inbox, a channel or a status flag receives the work, so everyone can see it and nobody is responsible for it.
- **Context does not travel.** The person receiving the case cannot see what the agent read, what it decided, what it already told the customer or why it stopped.
- **Handoff triggers are vague.** The agent stops when it is "unsure" rather than at defined thresholds such as a payment value, a missing document or a customer complaint.
- **No time expectation exists for the human step.** The agent replies in seconds, then the case waits days, and nobody measures that waiting.
- **The return to automation is not designed.** Once a person resolves the exception, the case often has to be finished by hand, because there is no route back into the automated flow.

Software vendors have recognised the problem in customer service. [Microsoft's Copilot Studio documentation on handing off to a live agent](https://learn.microsoft.com/en-us/microsoft-copilot-studio/advanced-hand-off) describes passing the full conversation history and relevant variables to the person who takes over, including the last topic discussed and a private message explaining why the conversation was transferred. The same principle applies to any agent handing work back to people: the receiver needs the story so far, not just the case number.

## Commercial impact

The commercial value at stake is productivity, customer experience, risk and the return on the money spent on AI.

Productivity is lost twice: once when the person receiving the case has to reconstruct what happened, and again when the agent's partial work is discarded and redone. A business can end up with the cost of the agent and the cost of the manual process for the same case.

Customer experience suffers because the handoff is exactly where customers notice the seam. A fast automated acknowledgement followed by days of silence can feel worse than a slower but steady manual reply.

Risk rises because exceptions are, by definition, the cases that matter: unusual payments, held goods, complaints and disputes. When these wait unowned, the business carries the exposure for longer. The [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework), published in 2023 for voluntary use, frames trustworthiness as something built into the design, use and evaluation of AI systems, not added after deployment. Human handoffs are part of that design.

The return on AI investment also depends on it. As the discovery note on [human exception queues growing faster than automated throughput](/discovery/human-exception-queues-grow-faster-than-automated-throughput/) describes, automation that sends more work to an unmanaged queue moves the bottleneck rather than removing it.

## Common misidentification

The usual response is to try to make the agent handle more cases, so that fewer reach people. Improving the agent is worthwhile, but some cases should always reach a person, and a better agent still needs a good handoff for those.

Another response is to add a human check to everything. That restores control but removes most of the benefit, and reviewers soon start approving without reading.

A third is to treat the exception queue as a technology problem. It is a work design problem: who owns the case, what they need to see and how quickly they should act.

## Possibility

In a better state, every point where an agent hands work to a person is designed as deliberately as the automated steps. The agent stops at defined thresholds. Each handoff goes to a named role with a backup. The case arrives with a short summary of what the agent did, what it found and why it stopped, together with links to the records it used. The customer is told honestly what happens next. Waiting time at each handoff is measured, and once the person resolves the exception, the case returns to the automated flow to be completed.

The Insight on [designing human approval checkpoints for AI workflows](/insights/designing-human-approval-checkpoints-for-ai-workflows/) sets out how to decide where those checkpoints belong and what they should contain.

## Intervention

Start with one agent or automation already in use. Before adding new capabilities, map every way a case can leave the automated path and design each of those exits.

## Practical next actions

1. **List the exits.** For one automated process, write down every reason the agent stops or passes work on: low confidence, value above a limit, missing data, complaint, policy exception.
2. **Name an owner for each exit.** Assign a role, not a shared inbox, with a named backup for leave and absence.
3. **Define the handoff package.** Agree what the person must see on arrival: what the agent read, what it did, what it told the customer and why it stopped.
4. **Set a time expectation for the human step.** Decide how quickly each type of exception should be picked up and resolved, and tell customers or suppliers what to expect.
5. **Measure the waiting.** Record when each case left the agent and when a person picked it up. Review the slowest exits every week.
6. **Design the way back.** Once a person resolves an exception, let the case continue through the automated steps instead of being finished by hand.

## Diagnostic questions

- When your automation cannot finish a case, who receives it and how do they find out?
- What does that person see when they open the case, and how long does it take them to understand it?
- How long do cases wait between the agent stopping and a person acting?
- Have your customers ever had to repeat information they already gave to an automated system?
- Do exceptions return to the automated flow once resolved, or are they finished entirely by hand?

## Article summary

Agents make the expected path faster, but the value of agentic work depends on what happens when a case leaves that path. Without a named owner, a context package and a time expectation, exceptions wait in shared queues, customers repeat themselves and staff redo work the agent already did. Designing the handoff points with the same care as the automated steps protects the investment and the customer relationship. If this condition is familiar in your business, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can examine where your automated work hands back to people and how Mellorca may be able to help.
