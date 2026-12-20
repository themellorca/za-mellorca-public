---
hub: insights
record_id: INS-200
slug: what-a-business-should-fix-before-spending-more-on-ai
title: What a Business Should Fix Before Spending More on AI
description: When AI results disappoint, the usual instinct is a better tool or a bigger licence. Often the problem is underneath: unclear processes, poor data, disconnected systems and missing ownership. What to fix first, and how to tell which fix matters most.
lead: When AI results disappoint, the usual instinct is a better tool or a bigger licence. Often the problem is underneath: unclear processes, poor data, disconnected systems and missing ownership. What to fix first, and how to tell which fix matters most.
category: AI and Automation
published_date: 2026-12-20
updated_date: 2026-12-20
eyebrow: AI and Automation
sources:
  - The Government Data Quality Framework | https://www.gov.uk/government/publications/the-government-data-quality-framework/the-government-data-quality-framework
  - Section 16 Quality of information - POPIA | https://popia.co.za/section-16-quality-of-information/
  - AI strategy - Guidance to set your organization's AI strategy - Cloud Adoption Framework | https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai/strategy
related:
  - Why AI Cannot Fix an Undefined Process | /insights/why-ai-cannot-fix-an-undefined-process/
  - Why giving AI access to more systems is not automatically better | /insights/why-giving-ai-access-to-more-systems-is-not-automatically-better/
  - How to Monitor AI Usage Costs Before They Surprise You | /insights/how-to-monitor-ai-usage-costs-before-they-surprise-you/
summary: When AI results disappoint, the usual instinct is a better tool or a bigger licence. Often the problem is underneath: unclear processes, poor data, disconnected systems and missing ownership. What to fix first, and how to tell which fix matters most.
layout: plain
---
A common pattern is emerging in businesses that adopted AI early. The first tools produced some quick wins, then results levelled off. Answers are sometimes wrong, staff do not fully trust the output, and the time saved is smaller than promised. The natural response is to look for a better product, a premium tier or a custom build.

Before doing that, it is worth asking whether the limitation is the AI at all. In many cases, the same problems that slowed the business before AI are now slowing the AI.

## Fix one: the process the AI is supporting

If the underlying process is unclear, inconsistent or full of workarounds, AI cannot make it reliable. Ask whether the process has a clear start and end, whether staff agree on the rules, and whether exceptions are handled consistently. If two people would handle the same case differently, the AI has no stable standard to follow. Write the process down, agree the rules and remove steps that exist only because of old system limitations.

## Fix two: the data it relies on

AI works from the business's records and documents. The UK Government's [Data Quality Framework](https://www.gov.uk/government/publications/the-government-data-quality-framework/the-government-data-quality-framework) describes data quality as fitness for purpose and sets out six dimensions: completeness, uniqueness, consistency, timeliness, validity and accuracy. It favours treating issues at source rather than applying temporary fixes, and recommends root cause analysis to find why quality problems arise.

Apply those dimensions to the data your AI uses. Are customer records complete? Are there duplicates? Do price lists and product descriptions agree across systems? Are policy documents current? For personal information, South African law adds an obligation: [section 16 of POPIA](https://popia.co.za/section-16-quality-of-information/) requires a responsible party to take reasonably practicable steps to ensure personal information is complete, accurate, not misleading and updated where necessary, having regard to the purpose for which it is processed.

## Fix three: the connections between systems

If the information the AI needs is spread across a CRM, an accounting system, a spreadsheet and someone's inbox, the AI either works with partial information or relies on staff to gather it. Microsoft's Cloud Adoption Framework guidance on [AI adoption](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai/strategy) advises identifying the organisational data each AI capability requires and ensuring it can be accessed securely and governed appropriately. Often the most valuable AI investment is an integration that brings the right data together.

## Fix four: ownership

Every AI use needs someone who owns the outcome, and every data source it uses needs someone who keeps it current. Without owners, nobody notices when quality slips, nobody updates the documents, and nobody decides whether the AI is worth keeping. Assigning owners costs nothing and frequently does more for results than any upgrade.

## Fix five: how success is measured

If the business cannot say what improvement it expected and whether it happened, it cannot judge whether more spending would help. Agree a small set of outcome measures, record a baseline and review them monthly. Sometimes this reveals that the AI is working well and the problem lies elsewhere; sometimes it shows that a use case should be dropped.

## How to tell which fix matters most

Take a sample of thirty cases where the AI's output was wrong or needed heavy correction, and classify the cause of each:

- the process was unclear or the case was an undocumented exception;
- the data or documents were wrong, missing or out of date;
- the information existed but the AI could not reach it;
- the AI misunderstood correct, available information.

Only the last category points to the AI itself. In practice, many businesses find that most failures fall into the first three.

Count the cases in each category and start with the largest. If most failures come from stale documents, an owner and an update routine will do more than any new tool. If most come from unreachable information, an integration is the priority. Repeat the exercise after each fix, because the balance shifts as the biggest problems are removed, and the AI's own weaknesses only become clear once the foundations stop masking them.

## An illustration

Consider a hypothetical Stellenbosch wine exporter that was about to upgrade to a more expensive AI service because its assistant gave unreliable answers about shipment status and export documents. A review of thirty poor answers found that eleven came from shipment records not updated after changes, nine from export document templates that existed in three versions, six from information held only in a freight forwarder's emails, and four from the AI misreading correct data. The exporter assigned an owner to shipment records, consolidated the templates and set up a feed from the forwarder's portal. Answer quality improved substantially without the upgrade.

## Then decide on spending

Once the foundations are sound, a better AI tool may well be worth buying, and it will perform better because it has better material to work with. Our articles on [why AI makes data quality more important](/insights/why-ai-makes-data-quality-more-important-not-less/) and [preparing CRM data for automation and AI](/insights/how-to-prepare-crm-data-for-automation-and-ai/) go deeper into the data side. The [data, reporting and visibility topic](/topics/data-reporting-and-visibility/) collects related reading, and a [digital systems audit](/services/digital-systems-audit/) is a structured way to find which foundation is holding your AI back.

## Practical next actions

1. Collect thirty recent cases where AI output was wrong or heavily corrected and classify the cause of each.
2. Write down and agree the rules for any process where failures came from unclear handling.
3. Check the data and documents the AI uses against the six quality dimensions and fix problems at source.
4. Connect the systems that hold information the AI needs but cannot reach.
5. Name owners for each AI use and each data source, set outcome measures, and only then review AI spending.

## Common questions

### Will a more advanced AI model fix poor data?

Rarely. A more capable model can sometimes cope better with messy input, but it cannot know that a price list is outdated or that a customer record is wrong. Correct source data remains essential.

### How long does it take to fix these foundations?

Ownership and measures can be set up in weeks. Data and integration fixes take longer, but tackling the sources behind the most frequent failures usually brings quick improvement.

### Should we pause AI use while we fix things?

Usually not. Keep using AI where it works, keep human review in place where it does not, and use the failures as a guide to what to fix next.
