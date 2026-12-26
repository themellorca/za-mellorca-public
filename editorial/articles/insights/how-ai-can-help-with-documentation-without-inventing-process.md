---
hub: insights
record_id: INS-346
slug: how-ai-can-help-with-documentation-without-inventing-process
title: How AI Can Help With Documentation Without Inventing Process
description: AI can draft procedures quickly, but it will also fill gaps with plausible steps nobody follows. Here is how to use it on real evidence, mark unknowns and keep a person accountable.
lead: AI can draft procedures quickly, but it will also fill gaps with plausible steps nobody follows. Here is how to use it on real evidence, mark unknowns and keep a person accountable.
category: AI in Business Operations
published_date: 2026-12-25
updated_date: 2026-12-25
eyebrow: AI in Business Operations
sources:
  - https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf | https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf
  - Reduce hallucinations | https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations
related:
  - Why AI Pilots Do Not Automatically Become Business Operations | /insights/why-ai-pilots-do-not-automatically-become-business-operations/
  - Why AI Projects Need Operational Owners | /insights/why-ai-projects-need-operational-owners/
  - What AI Changes About the Digital Operating Model | /insights/what-ai-changes-about-the-digital-operating-model/
summary: AI can draft procedures quickly, but it will also fill gaps with plausible steps nobody follows. Here is how to use it on real evidence, mark unknowns and keep a person accountable.
layout: plain
---
Use AI to turn evidence into a draft, never to supply the process itself. Give the tool a recording, a set of emails or a system export showing how the work was actually done, tell it to write only what that material supports, and make it mark every gap as a question for a named person. Used that way, an AI assistant can cut the time it takes to document a procedure from days to hours. Used the other way, asking it to "write an SOP for supplier onboarding", it will produce a neat, confident document describing a process your business has never run.

That second outcome is more dangerous than having no documentation. A missing procedure is an obvious gap. A plausible but invented one gets filed, trusted and followed, and the difference between what the document says and what people do only shows up when something goes wrong.

## Why AI drafts drift away from reality

Language models are built to produce fluent, likely-sounding text. When they lack information, they tend to fill the space with what such a document usually contains. The US National Institute of Standards and Technology lists this as a core generative AI risk in its [Generative AI Profile](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf), calling it confabulation: the production of confidently stated but erroneous or false content that can mislead users.

In documentation, confabulation looks harmless. Typical inventions include:

- **Approval steps that do not exist,** such as "the finance manager reviews and approves all new supplier bank details" when in practice nobody checks them.
- **Systems you do not use,** such as a ticketing tool or a shared drive folder structure borrowed from a generic template.
- **Tidy timelines,** such as "within two business days", that nobody agreed to.
- **Controls that sound compliant,** such as "personal information is stored securely in line with POPIA", with no description of what is actually done.
- **Missing exceptions,** because the model writes the clean version and leaves out the workaround everyone uses on Fridays.

The first and fourth are the most serious. A documented control that is not performed gives managers, auditors and customers false assurance. If a supplier's bank details are later changed fraudulently, the document will say a check happened that never did.

## Start from evidence, not a prompt

The fix is to change what the AI is given and what it is allowed to do. Instead of asking for a procedure, give it material that records the real work and ask it to describe only that. Useful evidence includes:

- A transcript of a screen recording or walkthrough of someone doing the task.
- Notes from a short interview with the person who does the work, including the "what if" questions.
- Emails or chat threads from a few recent cases, with personal information removed or the tool approved for that data.
- System exports, such as an audit log showing which fields were changed, by whom and in what order.
- The existing document, if there is one, so the AI can compare it with what the evidence shows.

Before you paste customer, employee or supplier records into any AI tool, check whether that tool is approved for personal information in your business. Often the walkthrough transcript is enough and contains far less sensitive data than a mailbox export.

## Instruct the tool to admit what it does not know

Vendor guidance on reducing invented content is consistent and simple to apply. Anthropic's documentation on [reducing hallucinations](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations) recommends explicitly giving the model permission to say it does not know, asking it to extract word-for-word quotes before doing the task, having it cite a supporting quote for each claim and retract any claim it cannot support, and restricting it to the documents provided rather than its general knowledge. The same page cautions that these techniques reduce invented content but do not eliminate it, so critical information must still be validated.

Translated into a documentation instruction, that becomes something like this:

- "Use only the transcript and emails below. Do not add steps, roles, systems or timeframes from general knowledge."
- "For every step, quote the line in the evidence that shows it happens."
- "Where the evidence does not say who does something, when, or what happens if it fails, write OPEN QUESTION and state what needs to be asked."
- "List separately anything you think is missing for a sound process, labelled RECOMMENDATION, not as part of the procedure."

The last instruction matters. AI is often good at spotting that a process has no check on bank detail changes. That observation is valuable, but it belongs in a list of proposed improvements for the process owner to decide on, not written into the procedure as if it already happens.

## A worked example

Consider a hypothetical Durban freight agent that wants to document how new customer credit accounts are opened. The credit controller records a 20-minute walkthrough of opening two accounts. The transcript goes to an approved AI tool with the instructions above.

The draft comes back with nine steps, each tied to a quote from the transcript. It also lists five open questions: who approves credit limits above a certain value, what happens when a trade reference does not respond, whether the credit application form is stored in the accounting system or a shared folder, who updates the limit when a customer's payment pattern changes, and what the controller does when she is on leave. Separately, it recommends a check that the company registration details on the application match the official record.

The credit controller and the finance manager spend 30 minutes answering the open questions. Two answers reveal that nobody actually knows the approval threshold; it has never been written down. That is a process decision, so the finance manager makes it and the document records it with her name and the date. The recommendation is logged for a later decision. The finished procedure is shorter than a template would have been, and every line in it is true.

## Keep a person accountable for every document

AI can draft, compare and flag, but it cannot own a procedure. Every AI-assisted document needs a named process owner who confirms it matches reality before it is published. A practical review asks three questions: does each step happen as described, are the exceptions covered, and is anything here a control we do not actually perform? It also helps to record that AI was used and what evidence the draft was built from, so a later reader can see the basis for each step.

This is also where the limits of AI become useful information. If the open questions cannot be answered, the business does not have a defined process, and no tool can document one into existence. That situation is covered in [why AI cannot fix an undefined process](/insights/why-ai-cannot-fix-an-undefined-process/).

## Use AI to keep documents current, not just to create them

The more lasting benefit is maintenance. Procedures drift as systems and people change, a pattern described in [why process documentation goes out of date](/insights/why-process-documentation-goes-out-of-date/). An AI tool can compare a current procedure with a fresh walkthrough or recent audit log and list the differences: a step that no longer happens, a new field being captured, a different person approving. The process owner then decides whether the document or the practice should change. This keeps the tool in its proper role, highlighting differences for a person to judge.

For businesses building AI into everyday operations, our wider guidance on [AI and automation](/topics/ai-and-automation/) covers where these tools fit, and our [business automation and AI workflow service](/services/business-automation-ai-workflows/) can help set up evidence-based documentation routines.

## Practical next actions

1. Pick one process that is done often and record a real walkthrough of it, rather than asking anyone to describe it from memory.
2. Check that the AI tool you plan to use is approved for the kind of information in your evidence, and remove personal information where it is not needed.
3. Use an instruction that limits the tool to the evidence, requires a supporting quote for each step, and forces gaps to be listed as open questions.
4. Keep AI recommendations in a separate list for the process owner to decide on, never inside the procedure itself.
5. Have the named owner answer the open questions, confirm every step and record their name, the review date and the evidence used.
6. Schedule a periodic comparison of each procedure against a fresh walkthrough or log, and update whichever is wrong.

## Common questions

### Can we let AI write procedures from scratch and correct them later?

It is risky, because a confident draft tends to be accepted with light edits, and invented steps or controls survive the review. Starting from evidence and listing gaps as questions makes it much harder for an invented step to slip through.

### What if the walkthrough shows the process is a mess?

Document what actually happens first, including the workarounds, and treat the AI's recommendations as a separate improvement list. Writing an idealised version over a messy reality just hides the problems from the people who need to fix them.

### Do the anti-hallucination instructions make the draft reliable?

They reduce invented content but do not remove it, which vendor guidance says plainly. A named person still needs to confirm each step against what happens in practice before the document is published.
