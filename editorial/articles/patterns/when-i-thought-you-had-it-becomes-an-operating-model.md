---
hub: patterns
record_id: PAT-311
slug: when-i-thought-you-had-it-becomes-an-operating-model
title: When “I Thought You Had It” Becomes an Operating Model
description: A request lands in a shared inbox or group chat, several people see it, and nobody acts because each assumes someone else will. How assumed ownership becomes routine.
lead: A request lands in a shared inbox or group chat, several people see it, and nobody acts because each assumes someone else will. How assumed ownership becomes routine.
category: Approvals, Handoffs & Bottlenecks
published_date: 2026-12-18
updated_date: 2026-12-18
eyebrow: Approvals, Handoffs & Bottlenecks
pattern_family: Approvals, Handoffs & Bottlenecks
observable_condition: Requests posted in shared inboxes, group chats or meetings are seen by several people, each assumes another will act, and the work waits until someone chases it.
primary_identification: Assumed ownership: work enters through shared channels with no assignment step, so ownership is inferred from habit and acknowledgement instead of being declared.
commercial_value_dimensions: Response time, customer retention, lost revenue, internal rework and visibility of workload
sources:
  - How to Define Team Roles and Responsibilities - Atlassian | https://www.atlassian.com/team-playbook/plays/roles-and-responsibilities
  - https://www.microsoft.com/en-us/worklab/work-trend-index/will-ai-fix-work | https://www.microsoft.com/en-us/worklab/work-trend-index/will-ai-fix-work
  - Overview of cloud flows - Power Automate | https://learn.microsoft.com/en-us/power-automate/overview-cloud
related:
  - When waiting for approval costs more than the approval protects | /patterns/when-waiting-for-approval-costs-more-than-the-approval-protects/
  - When work sits waiting more than it moves | /patterns/when-work-sits-waiting-more-than-it-moves/
  - Why teams keep chasing sign-off | /patterns/why-teams-keep-chasing-sign-off/
summary: A request lands in a shared inbox or group chat, several people see it, and nobody acts because each assumes someone else will. How assumed ownership becomes routine.
layout: plain
---
## Observable condition

A customer emails the shared sales inbox asking for an urgent quote. Three people read it. Each assumes one of the others will reply, because one usually handles that customer, another handles that product, and the third is new. Two days later the customer phones, annoyed. In the post-mortem conversation, everyone says the same thing: "I thought you had it."

The same thing happens in the operations chat group, where someone posts that a delivery vehicle has a problem, and in the weekly meeting, where an action is agreed but not assigned. It is not an occasional slip. Across the business, a steady share of work waits because it was seen by many and owned by none.

An illustrative example: a property management company in Cape Town with a shared maintenance inbox and a WhatsApp group for each building. Tenant requests are posted, acknowledged with a thumbs-up and then left. Monthly reviews regularly find requests that were seen by several staff but never actioned.

## Realisation

The realisation is that shared visibility without assigned ownership creates the opposite of what was intended. Shared inboxes and group chats were adopted so that nothing would be missed. But when everyone can see a request and nobody is assigned to it, each person reasonably assumes someone better placed will respond. The channel makes work visible to many and accountable to no one.

This is a design issue, not a character issue. Good systems separate seeing from owning: a request arrives, it is assigned to one person, and others can see that it is assigned. Teams can also agree ownership in advance. [Atlassian's roles and responsibilities play](https://www.atlassian.com/team-playbook/plays/roles-and-responsibilities) suggests team members list what they believe their role covers, compare that with others' expectations, and give any unclaimed task a primary owner or backup.

**Realisation prompt:** in your shared inboxes and group chats, how would anyone know that a request has an owner?

## Identification

This is an assumed-ownership pattern. The visible symptom is work that waits after being seen. The common assumption is that individuals are not taking initiative. The structural cause is that work enters through shared channels that have no assignment step, so ownership is inferred rather than declared.

Related patterns: [when nobody knows who owns the next step](/patterns/when-nobody-knows-who-owns-the-next-step/), [the pattern behind work that gets stuck between departments](/patterns/the-pattern-behind-work-that-gets-stuck-between-departments/) and [the business process that only works because someone remembers](/patterns/the-business-process-that-only-works-because-someone-remembers/). This article focuses on how shared channels produce assumed ownership as a routine way of working.

## Diagnosis

- **Work arrives in shared channels.** Group inboxes, team chats and meeting discussions are the entry points.
- **No assignment step exists.** Nothing in the channel turns a message into a task with one owner.
- **Acknowledgement looks like action.** A reaction or "noted" reply signals that someone has seen it, which others read as someone handling it.
- **Ownership rules are unwritten.** Who handles which customer, product or building is known by habit and breaks down when people are away.
- **Status is invisible.** There is no view showing which requests are open, who owns each and how long they have waited.

## Commercial impact

The commercial value at stake is response time, customer retention, lost revenue and internal efficiency.

Requests that wait because everyone assumed someone else had them become late quotes, missed service calls and unanswered complaints. Some of those customers buy elsewhere. Others stay but lose confidence, and future work becomes harder to win. Internally, time goes on finding out what happened, apologising and re-doing work under pressure.

The pattern also hides capacity problems. When requests are not assigned, nobody can see how much work each person is carrying, so overload and idle time go unnoticed. Managers end up personally checking channels to make sure nothing is missed, which becomes its own coordination burden. Research summarised in [Microsoft's 2023 Work Trend Index](https://www.microsoft.com/en-us/worklab/work-trend-index/will-ai-fix-work) found that people spent 57% of their Microsoft 365 time communicating rather than creating, and unowned requests add to that load through follow-ups and chasing.

## Common misidentification

The usual response is to remind everyone to take ownership, or to blame the person who should have acted. That may work for a week. Without a structural assignment step, the same ambiguity returns. Another response is to add another channel, such as a separate urgent group, which creates one more place for unowned work to sit.

## Possibility

In a better state, every request entering a shared channel is turned into an owned item quickly, either automatically by rule or by a named person on duty. The owner is visible to everyone, so nobody else assumes it is theirs. Ownership rules for customers, products or sites are written down, with backups for absence. A simple open-items view shows what is waiting, who owns it and for how long. Shared channels stay useful for visibility, while accountability sits with one person per request. Automation can help: [Microsoft's Power Automate overview](https://learn.microsoft.com/en-us/power-automate/overview-cloud) describes automated flows triggered by events such as the arrival of an email, which can create and assign a task.

## Intervention

Start with the shared channel where unowned requests cause the most customer impact, and add an assignment step to it.

## Practical next actions

1. **Find the shared entry points.** List every shared inbox, chat group and meeting where requests arrive.
2. **Sample the waiting.** Check last month's requests in one channel and count those that waited more than a day with no clear owner.
3. **Add an assignment step.** Use rules or a daily duty role so every request gets one named owner quickly.
4. **Make ownership visible.** Show the owner on the request itself, so others know not to act and not to assume.
5. **Write down ownership rules.** Record who owns which customers, products or sites, with backups for leave.
6. **Track open items.** Review a list of open, owned requests and their age at a short daily or weekly check.

## Diagnostic questions

- How does a request in your shared inbox get an owner?
- Does a thumbs-up in a group chat mean someone is handling it?
- Who covers a colleague's customers or sites when they are on leave?
- How many customer complaints last quarter began with an unanswered request?
- Can you see how many open requests each person currently owns?

## Article summary

When work arrives in shared inboxes and group chats without an assignment step, many people see it and nobody owns it. The result is late responses, lost customers and managers checking channels themselves. Separating seeing from owning, with visible owners and written rules, ends the I-thought-you-had-it routine. If this condition is familiar in your business, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can examine where requests wait without an owner in your business and how Mellorca may be able to help.
