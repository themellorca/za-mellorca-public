---
hub: insights
record_id: INS-146
slug: why-some-manual-work-is-actually-exception-handling
title: Why Some Manual Work Is Actually Exception Handling
description: A task can look repetitive and still exist to catch what the standard process cannot. How to tell routine manual work from exception handling before you automate it away or count it as savings.
lead: A task can look repetitive and still exist to catch what the standard process cannot. How to tell routine manual work from exception handling before you automate it away or count it as savings.
category: Process Design
published_date: 2026-12-19
updated_date: 2026-12-19
eyebrow: Process Design
sources:
  - Google SRE - What is Toil in SRE: Understanding Its Impact | https://sre.google/sre-book/eliminating-toil/
  - Jidoka - Lean Enterprise Institute | https://www.lean.org/lexicon-terms/jidoka/
  - Employ robust error handling - Power Automate | https://learn.microsoft.com/en-us/power-automate/guidance/coding-guidelines/error-handling
related:
  - How to Handle Work That Does Not Fit the Standard Process | /insights/how-to-handle-work-that-does-not-fit-the-standard-process-without-breaking-it/
  - Why Manual Work Often Hides Poor Ownership | /insights/why-manual-work-often-hides-poor-ownership/
  - Why Processes Break Between Departments | /insights/why-processes-break-between-departments-and-how-to-close-the-gaps/
summary: A task can look repetitive and still exist to catch what the standard process cannot. How to tell routine manual work from exception handling before you automate it away or count it as savings.
layout: plain
---
When a business sets out to reduce manual work, the first step is usually an inventory: who touches what, how often and for how long. The inventory then becomes a list of savings. The trouble is that some of the entries on that list are not routine work at all. They are the moments where a person notices that something is wrong and puts it right. Remove them, or automate them as if they were routine, and the errors they were quietly catching start flowing straight through to customers, suppliers and the books.

This is a common reason automation projects deliver less than promised. The business counted the hours of a person who checks every order before it goes to the warehouse, assumed the check was a habit, and automated the handover. Within weeks, wrong addresses, duplicate orders and unapproved discounts were reaching the warehouse. The check was never routine. It was exception handling that happened to be performed on every order because nobody could tell in advance which ones would be wrong.

## Two kinds of manual work that look alike

**Routine manual work** follows the same steps every time, and the outcome is predictable. Copying an order from an email into the system, renaming files, sending a standard confirmation. A person adds nothing that a well-defined rule could not.

**Exception handling** is work where a person spots that a case does not fit the expected pattern and decides what to do about it. A credit limit that has been exceeded, a delivery address that does not match the customer's history, a supplier invoice for more than was ordered. The value lies in the noticing and the decision, not in the keystrokes.

Google's site reliability engineering book makes a related distinction in its chapter on [eliminating toil](https://sre.google/sre-book/eliminating-toil/). Toil is manual, repetitive and automatable, and leaves the service in the same state afterwards. The book notes that solving a novel problem, or doing something for the first time, is not toil. In business operations the line is less tidy, because exception handling is often buried inside a routine task, so you have to look closely to separate them.

## How to tell which one you are looking at

Watch the task being done on a sample of real cases and ask four questions.

- **How often does the person change anything?** If they pass 98 out of 100 cases unchanged, the task is mostly inspection, and the two they changed are the real work.
- **What do they look at before acting?** If they glance at the customer's history, the stock position or last month's price, they are checking for something unusual.
- **What happens when they are away?** If errors rise when a particular person is on leave, that person is catching exceptions, whether or not anyone has described it that way.
- **Can they explain the rule?** Routine work has rules people can state. Exception handling often relies on pattern recognition that is hard to articulate at first, but can usually be drawn out with examples.

## The production line already solved this

Manufacturing faced the same question decades ago. The Lean Enterprise Institute's lexicon entry on [jidoka](https://www.lean.org/lexicon-terms/jidoka/) describes giving machines and operators the ability to detect an abnormal condition and stop immediately, so the cause can be found and removed. It also describes separating human work from machine work: once equipment can tell good parts from bad on its own, a person no longer has to watch every cycle and can look after several machines instead.

The business equivalent is straightforward. Let the system process the cases that match the expected pattern. Give it explicit checks for the abnormal conditions that the person used to spot. When a check fails, stop that case and route it to a person with the context they need. The person's job changes from inspecting everything to handling the cases that actually need them.

## Designing the route to a person

Workflow tools support this pattern directly. Microsoft's guidance on [error handling in Power Automate](https://learn.microsoft.com/en-us/power-automate/guidance/coding-guidelines/error-handling) describes run-after settings that send a flow down an alternative path when an action fails or times out, and grouping actions into try and catch scopes so that failures are logged and someone is notified. The same idea applies to business exceptions, not just technical errors: a rule that detects an unusual case should create a task for a person, not simply halt.

A good exception route has five parts:

- a clear reason, stated in plain language, for why the case was stopped;
- the information the person needs to decide, in one place;
- a named role responsible for the queue, with cover when they are away;
- a time limit and an escalation if the case sits too long;
- a way back into the standard flow once the case is resolved.

Our article on [how exceptions should be designed into a workflow](/insights/how-exceptions-should-be-designed-into-a-workflow/) covers states, owners and time limits in more depth.

## Do not count exception work as savings

When building the business case for automation, separate the two kinds of work. Routine hours can be counted as savings. Exception hours should be counted as work that remains, ideally done faster and with better information. If you count the whole task as saved, the business case will promise more than it can deliver, and the people who still have to handle exceptions will be planned out of existence. Our guide to [calculating the real cost of a repetitive task](/insights/how-to-calculate-the-real-cost-of-a-repetitive-task/) shows how to separate the components.

## An illustrative example

Consider a hypothetical building supplies wholesaler where a sales administrator reviews every quote before it is sent. The automation team sees 120 quotes a day and plans to send them automatically. A closer look at a week of quotes shows that the administrator changes about one in fifteen: a price below the minimum margin, a product that has been discontinued, a delivery to an area the trucks do not serve, or a customer who is on stop.

The redesign encodes those four checks as rules. Quotes that pass go straight out. Quotes that fail go to the administrator's queue with the reason highlighted. The administrator now handles about eight quotes a day properly instead of skimming 120, and over the following months adds two more checks based on patterns in the queue.

## Use the exceptions to improve the process

An exception queue is also a source of evidence. If the same reason appears every day, it may be a gap in the standard process rather than a true exception. Review the reasons monthly and ask whether each common one should become a rule, be fixed upstream, or stay with a person. Our article on [diagnosing a business that runs on exceptions](/insights/how-to-diagnose-a-business-that-runs-on-exceptions/) describes how to count and sort them.

## Practical next actions

1. For each manual task on your automation list, observe a sample of real cases and record how often the person changes or stops something.
2. Write down what they check and why, using real examples to draw out rules they apply without stating.
3. Split the task into routine handling and exception handling, and count only the routine portion as savings.
4. Turn each known abnormal condition into an explicit check that stops the case and routes it to a named role with context.
5. Give the exception queue an owner, cover arrangements, time limits and an escalation path.
6. Review exception reasons monthly and decide which should become rules, upstream fixes or permanent human work.
