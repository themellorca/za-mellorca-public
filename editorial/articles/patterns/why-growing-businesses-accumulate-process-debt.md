---
hub: patterns
record_id: PAT-292
slug: why-growing-businesses-accumulate-process-debt
title: Why Growing Businesses Accumulate Process Debt
description: Steps added after incidents, controls written for one client and rules agreed 'for now' are never removed. Each made sense once; together they tax every new site, order and hire.
lead: Steps added after incidents, controls written for one client and rules agreed 'for now' are never removed. Each made sense once; together they tax every new site, order and hire.
category: Growth, Scale & Headcount Efficiency
published_date: 2026-12-24
updated_date: 2026-12-24
eyebrow: Growth, Scale & Headcount Efficiency
pattern_family: Growth, Scale & Headcount Efficiency
observable_condition: Core processes gain steps, checks and temporary arrangements over the years, and nobody can explain why many of them exist or remove them safely.
primary_identification: Accumulated process debt: additive process change with no review, expiry or end-to-end owner, so short-term fixes become permanent costs on every transaction.
commercial_value_dimensions: Margin, speed, scalability and risk
sources:
  - https://www.mn.uio.no/ifi/english/people/aca/antonima/papers/PD_2025_published_100197932.pdf | https://www.mn.uio.no/ifi/english/people/aca/antonima/papers/PD_2025_published_100197932.pdf
  - Overview of process mining in Power Automate - Power Automate | https://learn.microsoft.com/en-us/power-automate/process-mining-overview
related:
  - The Pattern Behind Headcount Growing Faster Than Output | /patterns/why-headcount-grows-faster-than-output/
  - When Expansion Creates Duplicate Tools and Duplicate Work | /patterns/when-expansion-creates-duplicate-tools-and-duplicate-work/
  - The Cost of Key-Person Dependency During Growth | /patterns/the-cost-of-key-person-dependency-during-growth/
summary: Steps added after incidents, controls written for one client and rules agreed 'for now' are never removed. Each made sense once; together they tax every new site, order and hire.
layout: plain
---
## Observable condition

A contract cleaning company based in Kimberley employs around two hundred and fifty people across client sites in the Northern Cape. Its process for onboarding a new site has grown over eight years. When a client once complained about a missing induction record, a sign-off step was added. When a supervisor was once paid for hours not worked, a second timesheet check was added. When a large mining client asked for a special safety form, it was added to every site, just in case. During a rapid growth phase, the operations manager agreed that new sites could start before contracts were countersigned, "for now".

Every one of those changes made sense when it was made. None has ever been removed. Starting a new site now takes paperwork from five people, two of the checks duplicate each other, the special safety form is filled in for office cleaning contracts where it does not apply, and several sites are still running on contracts that were never countersigned. Nobody designed this process. It accumulated.

## Realisation

The realisation is that processes, like software, accumulate debt. Each shortcut, temporary rule or extra control added under pressure delivers a short-term benefit: the complaint is answered, the growth opportunity is taken, the risk is covered. But each one also adds a small, permanent cost to every future transaction. Over years of growth those costs compound, and the business ends up paying interest on decisions nobody remembers making.

Researchers in software engineering have started to study this formally. In [Process Debt: Definition, Risks, and Management](https://www.mn.uio.no/ifi/english/people/aca/antonima/papers/PD_2025_published_100197932.pdf), Martini and colleagues compare process debt to technical debt, as something that can bring short-term benefits but often causes harm in the long term, and argue that the debt metaphor can help companies make decisions that serve both the short and long term.

**Realisation prompt:** take one core process and ask, for each step, when it was added and why. Note how many steps nobody can explain.

## Identification

This is a pattern of accumulated process debt. The visible symptom is a process that feels heavier every year, with steps people follow without knowing why, duplicated checks and temporary arrangements that became permanent. The common assumption is that the business has simply become more complex, or that controls are the price of size. The structural cause is that process changes are added in response to events but never reviewed, consolidated or retired, so the process grows by accretion rather than design.

It differs from [why teams keep building manual workarounds](/patterns/why-teams-keep-building-manual-workarounds/). Workarounds are informal tools people build around official systems. Process debt sits inside the official process itself: approved steps, controls and exceptions that were sensible once and are now a standing cost.

## Diagnosis

- **Additive change only.** Steps are added after incidents, audits and client requests, but there is no mechanism for removing them.
- **Temporary decisions without expiry.** Arrangements agreed "for now" during busy periods have no end date and no owner to revisit them.
- **Controls applied universally.** A requirement for one client or one risk is applied to every case because tailoring felt harder.
- **No record of why.** The reason for each step is not written down, so nobody feels safe removing it.
- **No owner of the whole.** Each department owns its own steps, but nobody is responsible for the end-to-end cost of the process.

## Commercial impact

The commercial value at stake is margin, speed and scalability. Process debt is paid on every transaction. Every new site, order or hire carries the full weight of the accumulated steps, so the cost scales directly with growth. A business that doubles in volume also doubles the interest it pays.

Speed suffers. Longer processes take longer to complete, delaying revenue and frustrating clients. New sites start late, new staff wait for paperwork and approvals queue behind unnecessary checks.

Risk can actually rise. Some forms of debt, like the uncountersigned contracts, leave the business exposed. Others create the illusion of control: when people tick boxes they do not understand, the checks that matter are treated with the same indifference as the ones that do not.

## Common misidentification

The first misreading is that the process is bloated because staff are inefficient. People are usually following the process exactly; the process is the problem.

The second is to throw the process away and start again. Some of the accumulated steps protect against real risks, and removing them without understanding why they exist repeats old mistakes.

The third is to digitise the process as it stands. Putting every accumulated step into a workflow tool makes the debt faster to pay but does not reduce it, and makes it harder to change later.

## Possibility

The possibility is to manage process debt deliberately: make it visible, record why steps exist, decide which to keep, and schedule regular repayment. Taking on debt is sometimes the right call during growth. The aim is to take it on knowingly and pay it down before the interest becomes unaffordable.

Where processes run through systems, the actual path work takes can be measured. Microsoft explains that [process mining in Power Automate](https://learn.microsoft.com/en-us/power-automate/process-mining-overview) uses event data from systems of record to show how processes are actually executed, identify bottlenecks and determine the root cause of inefficiencies. Comparing the real path with what the business thinks happens often exposes steps that add delay without adding value.

## Intervention

Pick the process that growth leans on most heavily, such as onboarding a client, a site or an employee. Walk it end to end with the people who do it, listing every step, form and approval.

For each step, record why it was added, what risk or requirement it addresses and whether that still applies. Classify steps as essential, adjustable (needed only in some cases) or redundant.

Remove redundant steps, tailor adjustable ones so they apply only where relevant, and consolidate duplicate checks. Resolve open temporary arrangements, such as unsigned contracts, as a priority.

Then change how the process evolves. Any new step must state its reason and owner, and temporary rules must carry an end date. Review the process once a year to retire what is no longer needed.

## Practical next actions

1. Choose one core process that grows with the business and map every step, form and approval.
2. Record the reason for each step and whether that reason still applies.
3. List every temporary arrangement still in place and give each an owner and end date.
4. Remove redundant steps and limit client-specific requirements to the clients that need them.
5. Require a written reason and owner for any new step added in future.
6. Schedule an annual review of the process to retire steps that no longer earn their place.

## Common questions

### Is process debt always bad?

No. Taking a shortcut to win a contract or meet a deadline can be the right decision. The problem is debt that is never tracked or repaid, so its cost keeps growing unnoticed.

### How do we know which steps are safe to remove?

Start by finding out why each step was added. If the original reason no longer applies or another step already covers it, it is a candidate for removal, ideally agreed with whoever owns the related risk.

### Who should own process debt?

Someone needs to own the end-to-end process rather than individual steps. In a smaller business that is often the operations manager, with authority to approve both additions and removals.

## Diagnostic questions

- Can anyone explain why each step in your core processes exists?
- How many "temporary" arrangements from past busy periods are still in place?
- When did you last remove a step from a process rather than add one?
- Are client-specific or incident-specific controls applied to every case?
- Who is responsible for the end-to-end cost of your most frequent process?

## Bottom line

Growing businesses accumulate process debt because every change adds steps and nothing takes them away. The interest is paid on every transaction, and it grows with volume. Track why steps exist, put end dates on temporary rules and review processes regularly, and the business can keep the controls it needs without carrying the ones it has outgrown.

## Article summary

If your core processes feel heavier every year and nobody can explain half the steps, the business is carrying process debt. Making it visible and paying it down protects margin, speeds up delivery and keeps growth from multiplying old costs. Read more on [systems strategy and scaling operations](/topics/systems-strategy-and-growth/), or see how our [digital operations improvement](/services/digital-operations-improvement/) work simplifies processes before they are digitised. If this sounds familiar, [explore our solutions](/solutions/) or [start a conversation](/contact/) about the processes your growth depends on.
