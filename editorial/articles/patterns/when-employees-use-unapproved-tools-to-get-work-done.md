---
hub: patterns
record_id: PAT-361
slug: when-employees-use-unapproved-tools-to-get-work-done
title: When Employees Use Unapproved Tools to Get Work Done
description: Personal file-sharing accounts, free signing apps and public AI chatbots creep into daily work. Why staff adopt them, what it exposes, and how to meet the need safely.
lead: Personal file-sharing accounts, free signing apps and public AI chatbots creep into daily work. Why staff adopt them, what it exposes, and how to meet the need safely.
category: Security, Access & Operational Risk
published_date: 2026-12-26
updated_date: 2026-12-26
eyebrow: Security, Access & Operational Risk
pattern_family: Security, Access & Operational Risk
observable_condition: Staff use personal file-sharing accounts, free signing or form tools and public AI chatbots for business work because the approved tools are slower or lack something they need.
primary_identification: Unmet needs met informally: a gap between what the work requires and what approved tools and request processes provide leads staff to adopt unmanaged tools outside the business's sight.
commercial_value_dimensions: Legal and reputational risk, continuity, productivity and control of technology spending
sources:
  - Shadow IT guidance | https://www.ncsc.gov.uk/guidance/shadow-it
  - https://inforegulator.org.za/popia/ | https://inforegulator.org.za/popia/
related:
  - Why do former employees still have access? | /patterns/why-do-former-employees-still-have-access/
  - The Operational Pattern Behind Shadow IT | /patterns/what-shadow-it-reveals-about-unmet-operational-demand/
  - When everyone has more system access than their job needs | /patterns/when-everyone-has-more-system-access-than-their-job-needs/
summary: Personal file-sharing accounts, free signing apps and public AI chatbots creep into daily work. Why staff adopt them, what it exposes, and how to meet the need safely.
layout: plain
---
## Observable condition

At a Cape Town property management company, the official file server is slow from home and cannot share documents with outside contractors. So the maintenance coordinator opened a free file-sharing account with a personal email address and uses it to send quotes and photographs to plumbers and electricians. The leasing team found the approved e-signature process too cumbersome and signs lease renewals through a free online tool one of them discovered. Several staff paste tenant emails into a public AI chatbot to draft replies faster.

None of this was approved, and none of it was done to cause harm. Each person found a faster way to get their work done. Management learned about most of it only when a contractor asked why links kept expiring, and when a tenant queried how their ID document had reached a stranger.

## Realisation

The realisation is that unapproved tools are a signal before they are a breach. They show where the approved way of working does not meet people's needs: storage that cannot be shared, processes that are too slow, tools that lack a feature staff consider essential. Staff are solving real problems, but they are solving them outside any control the business can see.

The UK National Cyber Security Centre's guidance on [shadow IT](https://www.ncsc.gov.uk/guidance/shadow-it) makes the same point. It describes shadow IT as unknown assets used for business purposes, including personal cloud accounts and unapproved AI tools, and notes that staff usually turn to them because approved options fall short, request processes are slow, or they do not realise the risk.

**Realisation prompt:** if you asked your team, without blame, which tools they use that IT did not provide, how long would the list be?

## Identification

This is a pattern of unmet needs met informally. The visible symptom is business data in personal accounts and unapproved services. The common assumption is that staff are careless or disobedient and need firmer rules. The structural cause is a gap between what the work requires and what the approved tools and request processes provide, combined with no simple route to ask for something better, so people route around the gap on their own.

The Pattern [why critical work ends up outside the approved system](/patterns/why-critical-work-ends-up-outside-the-approved-system/) focuses on processes that drift into spreadsheets and side systems. This pattern focuses on the tools themselves: personal accounts, free services and AI tools adopted by individuals without approval.

## Diagnosis

- **Approved tools miss a real need.** File sharing with outsiders, mobile access, quick signatures or drafting help are not covered by what the business provides.
- **Asking is slower than doing.** Requesting a new tool involves an unclear process and a long wait, while a free account takes two minutes.
- **No list of what is approved.** Staff do not know which tools are allowed, so they cannot tell when they are stepping outside the line.
- **Risk is not understood.** People do not connect pasting a tenant's details into a free tool with the business's legal obligations for that information.
- **Nobody looks.** The business has no way of discovering which services are in use, so informal tools spread quietly.
- **Leaving staff take access with them.** When the coordinator resigns, the personal account holding two years of contractor quotes goes too.

## Commercial impact

The commercial value at stake is legal and reputational risk, continuity, productivity and control of technology spending.

The legal risk in South Africa is specific. The [Information Regulator's overview of POPIA](https://inforegulator.org.za/popia/) explains that section 19 requires a responsible party to secure the integrity and confidentiality of personal information, identify foreseeable risks and maintain appropriate safeguards. Tenant, client or employee information held in personal or unvetted services sits outside the safeguards the business can demonstrate.

Continuity suffers. Records held in personal accounts are lost when people leave, and the business may not even know what it has lost.

Costs scatter. Individual subscriptions are paid on personal cards and claimed back, duplicating tools the business already owns. The Impact note on [software bought without approval](/impact/software-bought-without-approval-shadow-it-cost/) describes that cost.

There is also a productivity signal being missed. The workaround shows that staff need something the business has not provided. Ignoring it leaves the underlying friction in place.

## Common misidentification

The instinctive response is to ban unapproved tools and discipline people who use them. Blame drives the behaviour out of sight, so the business loses what visibility it had, and the original need remains unmet.

Another is to lock everything down technically. Over-restriction slows legitimate work and encourages more creative workarounds, often on personal devices.

A third is to treat it purely as an IT matter. The cause is usually a gap in process design or provision, which managers, not only IT, are responsible for.

## Possibility

The better state is a business where staff can find out quickly which tools are approved, ask for a new one through a simple and fast route, and receive a decision in days rather than months. Useful tools that people adopted on their own are assessed and either brought under business management, with business accounts and data controls, or replaced by approved alternatives that meet the same need.

The NCSC guidance recommends exactly this: understand the needs behind shadow IT, avoid unnecessary lockdowns, provide a fast and simple way to request services, and build a positive security culture so people report what they use. The Insight [before you buy another tool, ask these questions](/insights/before-you-buy-another-tool-ask-these-questions/) offers a useful checklist for assessing requests consistently.

## Intervention

Start with an amnesty rather than an audit. Ask each team, in a no-blame conversation, which tools, accounts and services they use for work that the business did not provide, and what problem each one solves.

Sort the results into three groups: tools to adopt properly under business accounts, tools to replace with an approved alternative that meets the same need, and tools to stop using, with a clear explanation of why.

Publish a short list of approved tools and a one-page request route with a target turnaround. Move business data out of personal accounts into business-managed storage, and add a check for informal accounts to the offboarding process.

## Practical next actions

1. **Run a no-blame tool survey.** Ask each team which unprovided tools they use and what need each one meets.
2. **Classify the information involved.** Note where personal information about clients, tenants or staff is held in each tool.
3. **Decide adopt, replace or stop for each tool.** Prioritise tools that hold personal information or business-critical records.
4. **Publish an approved-tools list.** Keep it short, current and easy to find.
5. **Create a fast request route.** Name who decides, what information is needed and how quickly a decision will be made.
6. **Add informal accounts to offboarding.** Before someone leaves, confirm that business data in any account they used has been moved to business storage.

## Diagnostic questions

- Which tools do your staff use for work that the business did not provide?
- Where is personal information about your clients or staff held outside business-managed systems?
- How long does it take to get a new tool approved, and does anyone know how to ask?
- What would staff do if their approved tool could not share a file with a contractor today?
- When someone leaves, how do you recover business information from accounts they set up?

## Article summary

When employees use unapproved tools, they are usually solving a real problem the business has not solved for them. Banning the tools hides the problem; understanding the need, offering a fast way to request better tools and bringing useful ones under proper management reduces legal and continuity risk while keeping the productivity staff were looking for. If this condition is familiar in your business, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can examine where your approved tools fall short and how Mellorca may be able to help.
