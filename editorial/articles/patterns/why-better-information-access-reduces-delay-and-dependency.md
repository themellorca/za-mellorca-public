---
hub: patterns
record_id: PAT-225
slug: why-better-information-access-reduces-delay-and-dependency
title: Why Better Information Access Reduces Both Delay and Dependency
description: Slow turnaround and over-reliance on a few experts often share one cause: routine answers reachable only through a person. Better access reduces both waiting and key-person risk.
lead: Slow turnaround and over-reliance on a few experts often share one cause: routine answers reachable only through a person. Better access reduces both waiting and key-person risk.
category: Knowledge, Documents & Information Retrieval
published_date: 2026-12-22
updated_date: 2026-12-22
eyebrow: Knowledge, Documents & Information Retrieval
pattern_family: Knowledge, Documents & Information Retrieval
observable_condition: Sales, warehouse and admin staff regularly wait for the same few people to confirm discounts, price lists or certificates that already exist somewhere.
primary_identification: Person-mediated information access: authoritative routine information is not stored where others can reach and trust it, so key people become the access route, causing both delay and dependency.
commercial_value_dimensions: Turnaround speed, team and expert capacity, operational resilience and key-person risk
sources:
  - Microsoft Search Overview | https://learn.microsoft.com/en-us/microsoftsearch/overview-microsoft-search
  - Muda, Mura, Muri - Get a Quick Introduction - Lean Enterprise Institute | https://www.lean.org/lexicon-terms/muda/
  - Enable and configure versioning for a list or library - Microsoft Support | https://support.microsoft.com/en-us/office/enable-and-configure-versioning-for-a-list-or-library-1555d642-23ee-446a-990a-bcab618c7a37
related:
  - When Customer Information Lives Inside Email Threads | /patterns/when-customer-information-lives-inside-email-threads/
  - When AI search fails because the underlying knowledge is chaotic | /patterns/when-ai-search-fails-because-knowledge-is-chaotic/
  - Why Procedure Knowledge Disappears When Someone Leaves | /patterns/why-procedure-knowledge-disappears-when-someone-leaves/
summary: Slow turnaround and over-reliance on a few experts often share one cause: routine answers reachable only through a person. Better access reduces both waiting and key-person risk.
layout: plain
---
## Observable condition

A mining supplies distributor in Kimberley has a sales desk, a small warehouse team and an office that handles quotes, account applications and supplier queries. The work is not complicated, but much of it waits. A sales representative waits for the branch manager to confirm a customer's agreed discount. The warehouse waits for the buyer to say which supplier certificate goes with a batch. A new administrator waits for a colleague to send the latest price list because she is not sure which of the four in the shared folder is current.

The people being asked are always the same: the branch manager, the buyer and one experienced administrator. They are capable and helpful, and they are interrupted constantly. When any of them is out, work slows noticeably.

## Realisation

The realisation is that two problems the owner thinks of separately, slow turnaround and over-reliance on a few people, have the same root. Both come from information that can only be reached through a person.

When staff cannot access the information they need directly, they have to ask. Asking creates waiting, because the person who knows is busy. It also creates dependency, because the business learns to route every question through the same few people. Improve access, and both problems shrink together.

**Realisation prompt:** for one day, note every time work paused because someone needed information from a colleague. How many of those answers already existed somewhere in a document or system?

## Identification

This is a pattern of person-mediated information access. The visible symptoms are waiting and bottlenecks around key individuals. The common assumption is that those individuals are simply the experts and that this is the price of experience. The structural cause is that authoritative information is not stored where others can reach and trust it, so the expert becomes the access route.

The waiting it creates is described in [why waiting between people takes longer than the work](/patterns/why-waiting-between-people-takes-longer-than-the-work/). This article focuses on why opening up access reduces both the waiting and the dependency at once.

## Diagnosis

- **Authoritative information sits in personal places.** Agreed discounts, current price lists and supplier certificates live in inboxes, desktops or one person's spreadsheet.
- **Shared copies are not trusted.** Several versions exist, so staff ask a person to confirm which is right.
- **Access is all or nothing.** Because sensitive and routine information are stored together, routine information is locked away with the sensitive material.
- **Answers are given, not published.** When the expert answers, the answer goes to one person and is not made available to the next.
- **Waiting is not measured.** The business sees the experts as busy but cannot see how much of the team's time is spent waiting for them.

## Commercial impact

The commercial value at stake is speed, capacity, resilience and the productivity of the most experienced people.

Speed improves when quotes, orders and queries no longer pause for confirmation. In a competitive supply market, the business that answers first often wins the order.

Capacity is released twice: the person waiting can keep working, and the expert is not interrupted. Experienced people can return to the work only they can do, such as negotiating with suppliers or developing key accounts.

Resilience improves because absence no longer stalls work. Leave, illness and resignations become manageable events rather than disruptions.

Lean practitioners have long treated waiting as waste. The [Lean Enterprise Institute's definition of muda](https://www.lean.org/lexicon-terms/muda/) describes waste as any activity that consumes resources without creating value for the customer, and it gives the example of employees waiting because of an uneven flow of work. Waiting for information is the office version of the same waste.

## Common misidentification

The usual response is to hire another experienced person to share the load. That helps briefly, but it adds a second access route rather than removing the need for one.

Another is to ask the experts to respond faster. They already respond as fast as they can; the design routes too much through them.

A third is to open every folder to everyone. Wider access without structure creates privacy and security risk and still leaves people unsure which version to trust.

## Possibility

The possibility is a business where routine information is published once, kept current by an owner and reachable by anyone who needs it, while sensitive information stays protected. A sales representative checks a customer's agreed terms on the account record. The warehouse sees which certificate belongs to a batch on the receiving record. The administrator finds one price list marked as current.

Modern workplace search supports this without loosening control. [Microsoft's overview of Microsoft Search](https://learn.microsoft.com/en-us/microsoftsearch/overview-microsoft-search) notes that users see only results they already have permission to access, and that administrators can promote authoritative answers such as policies and tools for particular groups. Access improves without anyone seeing what they should not.

Trust is the other half of access. [Microsoft's guidance on versioning in SharePoint lists and libraries](https://support.microsoft.com/en-us/office/enable-and-configure-versioning-for-a-list-or-library-1555d642-23ee-446a-990a-bcab618c7a37) explains how a single document can keep its history, with earlier versions viewable and restorable, so the business no longer needs several copies to feel safe. One current document with a history replaces four uncertain ones.

## Intervention

Begin by listing the questions that most often go to your key people, and classify each answer as routine or sensitive.

For routine answers, choose one authoritative home, usually the customer, supplier or product record in your main system, or a single controlled document. Assign an owner to keep it current.

Separate routine from sensitive information so access can be widened safely. Replace duplicate files with one versioned document.

Agree with the experts that when they answer a routine question, the answer is published to its home rather than sent privately. Measure how often the same questions recur, and expect the number to fall.

## Practical next actions

1. Track the questions sent to your three most-asked people for one week.
2. Mark each answer as routine or sensitive.
3. Give each routine answer one authoritative home and a named owner.
4. Replace duplicate copies of key documents with a single versioned document.
5. Widen access to routine information while keeping sensitive information restricted.
6. Repeat the one-week count after a month to see how much the interruptions have fallen.

## Common questions

### Does wider access create security risk?

Only if routine and sensitive information are mixed. Separating them lets you open routine information while sensitive material stays limited to the people who need it.

### Will our experts feel less valued?

Usually the opposite. Fewer interruptions give them time for the judgement-heavy work that makes their experience valuable.

### How quickly does this show results?

The most frequently asked questions tend to be a short list, so publishing those answers can reduce interruptions noticeably within weeks.

## Diagnostic questions

- Who are the people everyone waits for, and what do they get asked most?
- How many of those answers already exist in a document or system?
- Which important documents exist in more than one copy?
- What happens to turnaround when one of your key people is away?

## Bottom line

When information can only be reached through a person, the business pays twice: in waiting and in dependency. Publishing routine answers to one trusted, accessible place reduces both at the same time, speeding up work and freeing experienced people for the decisions that really need them.

## Article summary

If your team regularly waits for the same few people to answer routine questions, better information access is likely to improve both speed and resilience. This is central to Mellorca's work on [resilience and key-person risk](/topics/resilience-and-key-person-risk/), and it often forms part of a [digital systems architecture and roadmap](/services/digital-systems-architecture-roadmap/). If this is familiar, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can look at where information in your business is reachable only through people.
