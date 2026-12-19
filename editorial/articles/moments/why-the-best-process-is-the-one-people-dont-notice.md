---
hub: moments
record_id: STORY-ANGLE-000161
slug: why-the-best-process-is-the-one-people-dont-notice
title: Why the Best Process Is the One People Don't Notice
description: A good process asks for attention only when a person's judgement is needed. A poor one asks for attention at every step. Why the quietest processes give people back the most, and how to design for quiet.
lead: A good process asks for attention only when a person's judgement is needed. A poor one asks for attention at every step. Why the quietest processes give people back the most, and how to design for quiet.
category: Relief from Friction
published_date: 2026-12-18
updated_date: 2026-12-18
eyebrow: Relief from Friction
thematic_domain: relief_from_friction
human_situation: An office administrator spends her day prompting, chasing and checking steps across invoices, timesheets and quotes, doing much but finishing little.
human_dividend: Attention: routine steps move on their own and processes ask for her only when a judgement is needed.
trade_off: Invisible processes can fail invisibly; redesign takes effort first; some visibility is valued; control and fraud checks must stay.
epistemic_state: HYPOTHESISED: reasoned from operations engineering practice and workplace health guidance, not from measured attention or time in South African businesses; the worked example is illustrative.
sources:
  - Management Standards - Demands - HSE | https://www.hse.gov.uk/stress/standards/demands.htm
  - Mental health at work | https://www.who.int/news-room/fact-sheets/detail/mental-health-at-work
  - Google SRE - What is Toil in SRE: Understanding Its Impact | https://sre.google/sre-book/eliminating-toil/
related:
  - The relief of a password you don't have to reset | /moments/the-relief-of-a-password-you-dont-have-to-reset/
  - The Relief of Not Having to Ask Where Something Is | /moments/the-relief-of-not-having-to-ask-where-something-is/
  - The Joy of a Process That Finishes Itself | /moments/the-joy-of-a-process-that-finishes-itself/
summary: A good process asks for attention only when a person's judgement is needed. A poor one asks for attention at every step. Why the quietest processes give people back the most, and how to design for quiet.
layout: plain
---
Ask people in a small business to describe how a supplier invoice gets paid, and the answer often takes several minutes. Someone receives it by email, saves it to a folder, enters it into the accounts, sends it for approval, follows up on the approval, checks the bank details, loads the payment, reminds the owner to release it, and files the proof. Each step needs someone to notice, remember and act. The process works. It also asks for attention at every turn.

This piece argues that the best administrative processes are the ones people barely notice, because they ask for human attention only when a judgement is needed. It is a hypothesis reasoned from operations engineering practice and workplace health guidance, not a measurement of attention in any business.

## Attention is the scarce resource

Most discussions of process efficiency count minutes. Minutes matter, but the scarcer resource is attention. A process step that takes thirty seconds still interrupts whatever the person was doing, and it has to be remembered until it is done. A day containing dozens of such steps leaves little room for focused work. The fragmentation is familiar from [ten open tabs and five logins](/moments/ten-open-tabs-and-five-logins/).

An illustrative example, not a real case: a plumbing business in Kroonstad with six teams. The office administrator manages job cards, supplier invoices, staff timesheets and customer quotes. None of the individual tasks is hard. But each process requires her to prompt, chase or check at several points. By the end of the day she has done a great deal and finished very little, because every process kept pulling her back.

## The human tax: attention

The cost is attention, and with it the quality of work that needs concentration. When routine processes demand constant small interventions, people lose the long stretches they need for anything requiring thought: resolving a customer complaint properly, planning next month's schedule, spotting a pattern in the accounts.

The UK Health and Safety Executive's management standard on [demands](https://www.hse.gov.uk/stress/standards/demands.htm) asks whether staff can cope with the demands of their jobs and whether workloads are achievable. Workload is usually measured in tasks or hours, but the number of times a process interrupts someone is part of the load too. The World Health Organization's fact sheet on [mental health at work](https://www.who.int/news-room/fact-sheets/detail/mental-health-at-work) lists excessive work pace among the risks to wellbeing. A day of constant small prompts is a fast-paced day, even if the volume of real work is modest.

## What makes a process quiet

Google's site reliability engineering book, in its chapter on [eliminating toil](https://sre.google/sre-book/eliminating-toil/), describes work that is manual, repetitive and automatable as toil, and argues that it should be deliberately reduced so that people can spend their time on work that improves things. The same thinking helps design quiet administrative processes. A quiet process tends to have these features:

- **Routine cases move on their own.** Standard steps, such as filing, matching and reminding, happen without a person prompting them.
- **People are asked only for judgement.** Human attention is requested when a decision is needed, such as approving an unusual amount.
- **Exceptions are clear.** When something goes wrong, it surfaces in one place with enough detail to act on.
- **Status is visible without asking.** Anyone can see where an item is without phoning or emailing someone.

When processes work this way, people often only notice them when they fail, the paradox described in [why smooth systems are noticed only when they fail](/moments/why-smooth-systems-are-noticed-only-when-they-fail/).

## Designing for quiet

Making a process quieter usually starts by counting its touchpoints rather than its minutes. For each process, list every moment a person has to remember, prompt, chase or check. Then ask which of those moments need human judgement and which exist only because the process cannot move on its own. Reminders, routing, filing and status updates are often candidates for automation. Approvals of unusual items, conversations with customers and decisions about exceptions are not.

The aim is not to remove people from processes. It is to make sure that when a process does ask for someone's attention, it is worth giving. Removing the need to hold steps in mind addresses the problem described in [the attention spent remembering what systems should remember](/moments/the-attention-spent-remembering-what-systems-should-remember/).

## Practical next actions

1. **Count touchpoints.** For your three most frequent processes, list every time a person must remember, prompt, chase or check.
2. **Mark judgement steps.** Highlight the touchpoints that need real human judgement, and treat the rest as candidates for removal or automation.
3. **Automate reminders and routing first.** Let systems send reminders, route items for approval and file documents.
4. **Create one exceptions view.** Make sure anything that goes wrong appears in a single list with a named owner.
5. **Make status visible.** Give staff and, where useful, customers a way to see where an item is without asking.

## The business outcome

Quieter processes reduce errors caused by forgotten steps, speed up routine work and free skilled people for work that needs their judgement. The business becomes less dependent on particular individuals remembering everything. Staff in quieter roles tend to be less exhausted, which helps retention.

## The human dividend

The dividend is attention. The office administrator's day contains fewer prompts and more stretches of focused work. Invoices still get paid, timesheets still get processed, quotes still go out, but they no longer pull at her all day. She gives her attention where it counts. That is the quiet relief described in [the quiet relief of work that simply works](/moments/the-quiet-relief-of-work-that-simply-works/).

## The trade-offs

- **Invisible processes can fail invisibly.** Automation needs monitoring, or errors can go unnoticed.
- **Setup takes effort.** Redesigning processes takes time before it saves any.
- **Some visibility is valuable.** People may want to see certain steps happen, so keep summaries and status views.
- **Not all touchpoints can go.** Some checks exist for control and fraud prevention and should stay.

## Why it matters

Attention is one of the most valuable things people bring to work, and it is easily spent on processes that could run without it. Designing processes that stay quiet until judgement is needed gives people back their focus, and lets the work that matters get the attention it deserves.
