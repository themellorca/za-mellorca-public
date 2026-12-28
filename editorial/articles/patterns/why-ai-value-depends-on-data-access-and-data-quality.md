---
hub: patterns
record_id: PAT-389
slug: why-ai-value-depends-on-data-access-and-data-quality
title: Why AI Value Depends on Data Access and Data Quality
description: An assistant that cannot reach the ERP but can reach an old price list will quote from the price list. Why what AI can see, and how current it is, sets the value it delivers.
lead: An assistant that cannot reach the ERP but can reach an old price list will quote from the price list. Why what AI can see, and how current it is, sets the value it delivers.
category: AI Readiness, Agents & Intelligent Operations
published_date: 2026-12-28
updated_date: 2026-12-28
eyebrow: AI Readiness, Agents & Intelligent Operations
pattern_family: AI Readiness, Agents & Intelligent Operations
observable_condition: An AI assistant gives confident answers from old price lists and exports while the true figures sit in an unconnected ERP, personal mailboxes or scanned PDFs, so staff decide it does not know the business.
primary_identification: AI value bounded by data reach and data fitness: authoritative records are unreachable or unreadable while stale copies are easy to reach, and no one owns which source is authoritative.
commercial_value_dimensions: Revenue, margin, speed, data protection risk and return on AI investment
sources:
  - Data, Privacy, and Security for Microsoft Copilot | https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy
  - Microsoft 365 Copilot connectors overview | https://learn.microsoft.com/en-us/graph/connecting-external-content-connectors-overview
  - Section 16 Quality of information - POPIA | https://popia.co.za/section-16-quality-of-information/
related:
  - Why AI Cannot Fix Fragmented Systems by Itself | /patterns/why-ai-cannot-fix-fragmented-systems-by-itself/
  - Why buying AI does not automatically create business value | /patterns/why-buying-ai-does-not-automatically-create-business-value/
  - The Cost of Giving AI Access Without Observability | /patterns/the-cost-of-giving-ai-access-without-observability/
summary: An assistant that cannot reach the ERP but can reach an old price list will quote from the price list. Why what AI can see, and how current it is, sets the value it delivers.
layout: plain
---
## Observable condition

A Johannesburg industrial parts distributor rolls out an AI assistant across its sales and admin teams. In the first week, a sales rep asks it what the business quoted a long-standing mining customer for a set of bearings last year. The assistant answers confidently, using a price list it found on a shared site. That price list is two years old. The real quote sits in the ERP system, which the assistant cannot see, and in an email the previous account manager sent from a mailbox nobody has opened since they left.

Another colleague asks for the delivery terms agreed with a supplier. The assistant finds nothing, because the signed agreement is a scanned PDF in a personal folder. A third asks for open orders by region and gets a partial answer built from a spreadsheet export someone saved months ago.

Within a month, the team uses the assistant for drafting emails and little else. The general view is that "the AI doesn't know our business".

## Realisation

The realisation is that an AI assistant does not know a business. It works with whatever it is allowed to reach at the moment it is asked, and its answer can be no better than that material. Two separate things decide the value it can produce. The first is access: can it reach the systems and records that actually hold the answer? The second is quality: is what it reaches current, complete and correct?

Most businesses discover these limits only after rollout, because nobody mapped where the important information lives against what the tool can see. The result is an assistant that is blind to the records that matter and fluent about the ones that do not.

**Realisation prompt:** list the five questions your team most needs answered quickly. For each, which system holds the true answer, and can your AI tool reach it?

## Identification

This is a pattern of AI value bounded by data reach and data fitness. The visible symptom is an assistant that gives confident answers from the wrong material, or no answer from the right material. The common assumption is that the AI is not smart enough or not trained on the business. The structural cause is that the authoritative records sit in systems the tool is not connected to, in formats it cannot read or in places its users cannot access, while stale copies sit in places it can.

It overlaps with the problem described in [why important information stays trapped in PDFs and email attachments](/patterns/why-important-information-stays-trapped-in-pdfs-and-email-attachments/), which looks at the cost of unstructured records for people. This pattern looks at the same records from the point of view of an AI tool, and adds the opposite risk: the outdated copy that is easy to reach.

## Diagnosis

- **The system of record is not connected.** The ERP, accounting package or job system holds the true figures, but the assistant only sees documents, email and chat.
- **Access follows the user, and users' access is uneven.** The assistant sees what the person asking can see. Records in a departed employee's mailbox or a personal folder are invisible to everyone else.
- **Stale copies outnumber current ones.** Exports, old price lists and superseded templates sit on shared sites, readable and undated, and the assistant has no way to tell them from the real thing.
- **Key records are unreadable.** Scanned agreements and image-only PDFs hold terms and dates the tool cannot extract reliably.
- **Nobody owns which source is authoritative.** For a given question, there is no agreed answer to which system is the truth, so neither people nor tools can prefer it.

The access side is explicit in vendor documentation. [Microsoft's guidance on data, privacy and security for Copilot](https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy) says it only surfaces organisational data to which the individual user has at least view permission, and that external tools and services can be referenced through connectors or agents. In other words, what the assistant can use is set by permissions and connections the business controls, not by the AI.

## Commercial impact

The commercial value at stake is revenue, margin, speed and risk, together with the return on the AI investment.

Revenue and margin are exposed when answers come from the wrong material. A quote based on an old price list either loses the deal or loses margin, and the rep had no reason to doubt it.

Speed does not improve where it matters. The questions that would save the most time, such as order status, customer history and agreed terms, are the ones the tool cannot answer, so people go back to asking colleagues.

Risk increases when outdated or incomplete personal information is used in decisions or messages. South Africa's data protection law sets an expectation here: [section 16 of POPIA](https://popia.co.za/section-16-quality-of-information/) requires a responsible party to take reasonably practicable steps to ensure personal information is complete, accurate, not misleading and updated where necessary, having regard to the purpose of processing. An assistant that repeats stale customer details makes that harder.

The AI investment itself loses credibility. Once a team decides the tool "doesn't know our business", adoption narrows to low-value drafting, and later improvements struggle to win back trust.

## Common misidentification

The usual response is to try a different AI product. A new tool connected to the same places will reach the same stale copies and miss the same systems of record.

A second response is to give the assistant access to everything. Broad access without deciding which sources are authoritative simply gives it more outdated material to draw on, and widens exposure of information people should not see.

A third is to launch a large data clean-up before using AI at all. Clean data matters, but a clean-up without a map of which questions matter and where their answers live can run for months without improving any answer the team needs.

## Possibility

In a better state, the business knows which systems hold the true answer to its most important questions. The assistant is connected to those sources, directly or through a connector. [Microsoft's overview of Copilot connectors](https://learn.microsoft.com/en-us/graph/connecting-external-content-connectors-overview) describes how external line-of-business data can be synced into the index or fetched in real time, and notes that citations let users preview the source item. Stale copies are archived or clearly marked. Key agreements exist in readable form. Each important data set has an owner who keeps it current.

The assistant then answers fewer questions from guesswork and more from records, and users can see which record each answer came from. The Insight on [why AI makes data quality more important, not less](/insights/why-ai-makes-data-quality-more-important-not-less/) explores the quality side in more depth.

## Intervention

Start with questions, not data. Pick the questions that would save the most time if answered reliably, and trace each one to the system that holds its true answer. This is the practical core of [data, reporting and visibility](/topics/data-reporting-and-visibility/) work, and a structured [digital systems audit](/services/digital-systems-audit/) can map where those records live, who owns them and what currently connects to them.

## Practical next actions

1. **List the top questions.** Ask each team for the three questions they most often need answered and currently answer by asking a colleague.
2. **Trace each question to its source.** Record which system, folder or mailbox holds the authoritative answer and in what format.
3. **Test what the assistant can reach.** Ask it each question and note whether it used the authoritative source, a stale copy or nothing.
4. **Close one access gap.** Connect the most valuable missing system, or move key records into a place the tool and the right people can read.
5. **Retire or label stale copies.** Archive old exports and price lists, or mark them clearly as superseded with a date.
6. **Name an owner for each key data set.** Make one person responsible for keeping it current and for saying which source is authoritative.

## Common questions

### Why does our AI assistant give confident answers that turn out to be wrong?

It answers from whatever material it can reach, and it cannot tell an outdated copy from a current record. If the authoritative system is not connected, the stale copy wins.

### Should we connect the assistant to every system we have?

No. Connect the systems that hold the answers to your most important questions, and decide which source is authoritative first. More access without that decision adds noise and exposure.

### Do we need to clean all our data before using AI?

Not all of it. Focus on the records behind the questions that matter most, make sure they are reachable and current, and expand from there.

## Diagnostic questions

- For your most important business questions, does your AI tool reach the system that holds the true answer?
- How many old exports, price lists or templates sit in shared places without a date or status?
- Are important agreements and records stored in a form a tool can read?
- Does information disappear from everyone's reach when an employee leaves?
- For each key data set, could you name the person responsible for keeping it accurate?

## Article summary

AI value depends on two things the business controls: whether the tool can reach the records that hold the real answers, and whether those records are current and correct. When the system of record is unconnected and stale copies are easy to find, the assistant answers confidently from the wrong material and the team stops trusting it. Mapping key questions to their true sources, closing the most valuable access gaps and retiring old copies changes what the tool can do. If this condition is familiar in your business, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can examine where your important information lives and how Mellorca may be able to help.
