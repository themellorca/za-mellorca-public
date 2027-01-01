---
hub: insights
record_id: INS-425
slug: what-a-maintainable-digital-foundation-looks-like
title: What a Maintainable Digital Foundation Looks Like
description: A maintainable foundation is one an ordinary capable person can understand, change safely and hand over. The visible signs: few well-chosen systems, clear records, owned accounts, current documentation, recorded changes and regular review.
lead: A maintainable foundation is one an ordinary capable person can understand, change safely and hand over. The visible signs: few well-chosen systems, clear records, owned accounts, current documentation, recorded changes and regular review.
category: Data and Systems
published_date: 2026-12-31
updated_date: 2026-12-31
eyebrow: Data and Systems
sources:
  - Define your purchasing strategy | https://www.gov.uk/guidance/define-your-purchasing-strategy
  - Section 19 Security measures on integrity and confidentiality of personal information - POPIA | https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/
  - Docs as code | https://www.writethedocs.org/guide/docs-as-code/
  - SP 800-128, Guide for Security-Focused Configuration Management of Information Systems - CSRC | https://csrc.nist.gov/pubs/sp/800/128/upd1/final
  - Technical Debt | https://martinfowler.com/bliki/TechnicalDebt.html
related:
  - What a Trusted Operational Data Foundation Looks Like | /insights/what-a-trusted-operational-data-foundation-looks-like/
  - How Cloud Services Change Business Infrastructure Decisions | /insights/how-cloud-services-change-business-infrastructure-decisions/
  - Why Real-Time Data Is Not Always Necessary | /insights/why-real-time-data-is-not-always-necessary/
summary: A maintainable foundation is one an ordinary capable person can understand, change safely and hand over. The visible signs: few well-chosen systems, clear records, owned accounts, current documentation, recorded changes and regular review.
layout: plain
---
Some businesses have digital setups that seem to run themselves. Changes are made without drama, new staff get up to speed quickly, and problems are found and fixed before customers notice. Others have setups that only one person understands, where every change is risky and every departure is a crisis. The difference is rarely the brand of software. It is whether the foundation is maintainable.

A maintainable digital foundation is one that a capable person who did not build it can understand, change safely and hand over. This article describes what that looks like in practice, so you can recognise it, or recognise what is missing.

## 1. Few, well-chosen systems with clear jobs

A maintainable foundation has no more systems than it needs, and each one has a clear job. There are not three tools doing the same thing in different departments. Where specialised tools exist, their roles are documented and their boundaries are clear. Our article on [what a smaller, better-connected software stack looks like](/insights/what-a-smaller-better-connected-software-stack-looks-like/) develops this.

## 2. One home for each kind of record

Customers, products, prices, orders, invoices and staff each have a defined system of record. Other systems receive copies through integrations but do not compete to be the truth. When figures disagree, there is a clear answer about which one is right.

## 3. Integrations that are simple, few and documented

Systems are connected through a manageable number of integrations, each with a documented purpose, data mapping, owner and failure behaviour. There is no tangle of direct connections that nobody can draw. Platform-specific code or configuration is kept in identified places, so replacing one system does not mean unpicking many others.

## 4. Configuration over customisation

Platforms are used largely as intended. Business rules are expressed through standard configuration, fields and workflows rather than custom code. The UK Government's guidance on [defining a purchasing strategy](https://www.gov.uk/guidance/define-your-purchasing-strategy) makes the reason clear: customisations and workarounds can raise costs, complicate maintenance and block future upgrades. Where customisation exists, it is small, documented and justified.

## 5. Accounts and access owned by the business

Every important platform has at least two administrators. Integrations use business-owned service accounts with limited permissions. Domains, DNS and subscriptions are registered to the business. Former staff and contractors have had their access removed. In South Africa, maintaining safeguards and regularly verifying that they work is also part of the duty under [section 19 of POPIA](https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/).

## 6. Documentation that matches the system

There is a current inventory of systems, integrations and automations with owners and purposes. Each critical system has a runbook covering how it works, how to recognise common failures and how to recover. Documentation is updated as part of every change. The [docs-as-code approach](https://www.writethedocs.org/guide/docs-as-code/) from software teams, where documentation follows the same workflow as the change it describes, captures the principle well.

## 7. Changes are recorded and reversible

Meaningful changes are logged with what changed, why, who made it and how to undo it. Important changes are tested before they reach live systems. When something breaks, the first question, "what changed?", can be answered in minutes. NIST's guide to [security-focused configuration management](https://csrc.nist.gov/pubs/sp/800/128/upd1/final) frames this kind of discipline as a way of reducing organisational risk while supporting business functions, which is exactly what it does in a smaller business too.

## 8. Cruft is paid down where it hurts

Every setup accumulates rough edges: old fields nobody uses, automations that were patched instead of fixed, reports that no longer match how the business works. Martin Fowler describes the extra effort this adds to every change as the interest on [technical debt](https://martinfowler.com/bliki/TechnicalDebt.html), and recommends paying it down in the areas that change most often. A maintainable foundation does this deliberately, setting aside time each month for clean-up in the systems that are changed frequently, and leaving stable areas alone.

## 9. Problems are found by monitoring

Critical integrations and automations have alerts or checks that catch failures quickly. Most problems are spotted by the operations function rather than reported by customers or staff. Alerts are few and meaningful, so people act on them.

## 10. A regular rhythm of review

A monthly or quarterly review looks at incidents, changes, upcoming vendor deadlines and improvement priorities, with someone who can make decisions present. Systems are periodically checked against whether they still fit the business.

## How to tell if your foundation is maintainable

Three simple tests reveal a lot:

- **The handover test.** If your main administrator or provider left tomorrow, could a capable replacement take over within a few weeks using what is written down?
- **The change test.** Could you rename a commonly used field, or replace a minor tool, and know in advance what else would be affected?
- **The question test.** Can someone answer "which system holds the correct customer address?" and "what would stop if the CRM went down?" without a meeting?

If any answer is no, you have found where to start.

## A hypothetical example

Consider a hypothetical Cape Town architecture practice whose systems had been set up over a decade by successive office managers. When the latest one resigned, the partners found that nobody else could explain how the project billing integration worked. Over the following year they reduced their tools from fourteen to nine, documented each remaining integration, moved access to business accounts, introduced a change log and set up a quarterly review. When the next office manager joined, they were productive within a fortnight.

Building this kind of foundation is the focus of our [digital infrastructure](/services/digital-infrastructure/) work. For the wider strategic view, see our [systems strategy and growth](/topics/systems-strategy-and-growth/) topic and our piece on [why maintainability matters more than cleverness in automation](/insights/why-maintainability-matters-more-than-cleverness-in-automation/).

## Practical next actions

1. Run the handover, change and question tests on your current setup.
2. Record the system of record for each important kind of data.
3. Confirm two business-owned administrators on every important platform and remove stale access.
4. Create or update an inventory and a runbook for each critical system.
5. Introduce a change log and a monthly slot for paying down cruft in frequently changed systems.
6. Set a regular review rhythm with a decision-maker present.

## Common questions

### What makes a digital setup maintainable?

A capable person who did not build it can understand it, change it safely and hand it over, because it is simple, documented, owned by the business and regularly reviewed.

### Is maintainability the same as using fewer tools?

Fewer tools usually help, but maintainability also depends on clear records, documented integrations, owned access and good change habits.

### How long does it take to make a foundation maintainable?

Most smaller businesses can make substantial progress in six to twelve months by tackling the most fragile areas first.
