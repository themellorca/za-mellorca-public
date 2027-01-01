---
hub: insights
record_id: INS-421
slug: how-to-evaluate-a-new-platform-beyond-its-feature-list
title: How to Evaluate a New Platform Beyond Its Feature List
description: Feature lists look alike and demos look perfect. The questions that separate platforms in practice: data control, integration, change policy, operator obligations, admin effort, cost growth and exit.
lead: Feature lists look alike and demos look perfect. The questions that separate platforms in practice: data control, integration, change policy, operator obligations, admin effort, cost growth and exit.
category: Software Selection
published_date: 2026-12-30
updated_date: 2026-12-30
eyebrow: Software Selection
sources:
  - Managing technical lock-in in the cloud | https://www.gov.uk/guidance/managing-technical-lock-in-in-the-cloud
  - API Versions - GitHub Docs | https://docs.github.com/en/rest/about-the-rest-api/api-versions
  - Section 21 Security measures regarding information processed by operator - POPIA | https://popia.co.za/section-21-security-measures-regarding-information-processed-by-operator/
  - Define your purchasing strategy | https://www.gov.uk/guidance/define-your-purchasing-strategy
related:
  - How to Design for Portability Without Chasing Perfection | /insights/how-to-design-for-portability-without-chasing-perfection/
  - What Questions Should You Ask Before Hiring a Systems Partner? | /insights/what-questions-should-you-ask-before-hiring-a-systems-partner/
  - What Vendor Lock-In Actually Means | /insights/what-vendor-lock-in-actually-means/
summary: Feature lists look alike and demos look perfect. The questions that separate platforms in practice: data control, integration, change policy, operator obligations, admin effort, cost growth and exit.
layout: plain
---
Most platform evaluations start and end with features. A spreadsheet lists what the business needs, each vendor's demo shows that it can do most of it, and the cheapest or friendliest option wins. Months later the business discovers that exports are incomplete, the API is limited, the vendor changes things without notice, and every small adjustment needs a paid consultant.

Features matter, but in a mature product category most vendors meet most requirements. What separates platforms in practice is everything around the features: how you control your data, how it connects, how it changes, how it is run and what it will cost over time. This article sets out those questions.

## 1. Who controls the data?

Ask how you get your data out, not just how you get it in. Can you export everything, including history, attachments, notes and the relationships between records? In what format? Is there a limit, a delay or a charge? Ask for a sample export during the trial and open it.

The UK Government's guidance on [managing technical lock-in](https://www.gov.uk/guidance/managing-technical-lock-in-in-the-cloud) recommends choosing software-as-a-service products that let you export your data. The UK's purchasing guidance goes further, saying contracts should be explicit about data ownership, including data the service creates while operating. That is a sensible standard for any business.

## 2. How well does it connect?

A platform that cannot connect to the rest of your systems will create manual work. Ask whether it has a documented API, what it covers, whether there are limits on how many requests you can make, whether it supports webhooks for real-time events, and which integration tools have ready-made connectors for it. Then check that the specific data you need to move is actually available through those methods. Our guide on [what to ask about APIs before buying business software](/insights/what-to-ask-about-apis-before-buying-business-software/) goes deeper.

## 3. How does it change, and how will you know?

All cloud platforms change. What matters is whether changes are predictable and announced. Ask whether the vendor publishes a changelog, a deprecation policy and notice periods. Mature vendors are specific: GitHub, for example, states in its [API versioning documentation](https://docs.github.com/en/rest/about-the-rest-api/api-versions) that previous API versions remain supported for at least 24 months after a new one is released, and lists what it counts as a breaking change. A vendor that cannot tell you how it handles breaking changes is a vendor whose changes you will discover in production.

Also ask whether there is a sandbox or test environment, and on which plans. Without one, testing changes safely is much harder.

## 4. What are the vendor's obligations for your information?

If the platform will hold personal information about customers, staff or suppliers, the vendor is almost certainly processing it on your behalf. Under POPIA, [section 21](https://popia.co.za/section-21-security-measures-regarding-information-processed-by-operator/) requires a responsible party to ensure, through a written contract, that an operator maintains the required security measures, and requires the operator to notify the responsible party without delay where there are reasonable grounds to believe information has been accessed by an unauthorised person. Ask for the vendor's data processing terms, where data is stored, which subcontractors are used and how breaches are reported.

## 5. How much effort is it to run?

Every platform needs administration: users, permissions, configuration, troubleshooting and updates. Ask the vendor, and ideally a few existing customers of similar size, how much time administration takes. Look at the admin interface during the trial, not just the user interface. Check whether ordinary configuration changes can be made by your own staff or require the vendor or a partner.

Ask about audit logs too. Can you see who changed what, and for how long are records kept?

## 6. How does cost grow?

Entry prices are designed to be attractive. Ask how pricing changes as you add users, records, storage, automation runs or API calls. Ask which features are on which tiers, and which features you are likely to need in two years. Ask about price increase history and caps. Then model the cost at your expected size in three years, not just today. Our article on [why cheap SaaS can become expensive operations](/insights/why-cheap-saas-can-become-expensive-operations/) covers the common traps.

## 7. How do you leave?

Ask about contract length, renewal terms, notice periods and exit assistance. Ask what happens to your data after cancellation and how long you have to retrieve it. The UK purchasing guidance recommends break clauses and planning for retirement as part of the product lifecycle; those are reasonable expectations for any business contract.

## 8. Does it fit the way you work?

Finally, return to fit, but test it properly. Instead of watching the vendor's demo, run your own scenarios: a real customer journey, an exception, a month-end process. Our guide on [buying software without letting the demo make the decision](/insights/how-to-buy-business-software-without-letting-the-demo-make-the-decision/) describes how to structure this.

## Turning answers into a decision

Score each shortlisted platform on these eight areas as well as features. Weight them according to how critical the platform will be. A platform that will hold customer records and connect to five other systems should be judged heavily on data control, integration and change policy. A standalone tool for one team can be judged more on fit and cost.

## A hypothetical example

Consider a hypothetical Durban property developer choosing between two client relationship platforms that both met its feature list. On the wider questions, one offered complete exports, a documented API with webhooks, a public deprecation policy and a sandbox on its middle tier. The other exported only contact records, had no webhook support and published no change policy. The first was slightly more expensive, but the business chose it because it would sit at the centre of its sales and handover process.

Evaluating platforms this way is part of a [digital systems audit](/services/digital-systems-audit/) or selection exercise. For more on the platforms themselves, see our [cloud infrastructure and software](/topics/cloud-infrastructure-and-software/) topic.

## Practical next actions

1. Request and open a full sample export from each shortlisted platform.
2. Check API coverage, limits and webhook support for the specific data you need to move.
3. Ask each vendor for its changelog, deprecation policy, notice periods and sandbox availability.
4. Obtain data processing terms and confirm storage location, subcontractors and breach notification.
5. Model cost at your expected size in three years, including tier changes and usage charges.
6. Score platforms on all eight areas as well as features, weighted by how critical the platform will be.

## Common questions

### Why not just choose the platform with the most features?

In mature categories most platforms meet most needs. Data control, integration, change policy and cost growth usually have a bigger effect on long-term success.

### What should we ask a vendor about data protection?

Ask for their data processing terms, where data is stored, which subcontractors are involved, what security measures they maintain and how they will notify you of a breach.

### How can we check how much administration a platform needs?

Use the admin interface during the trial and ask existing customers of a similar size how much time they spend on administration each month.
