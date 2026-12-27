---
hub: patterns
record_id: PAT-370
slug: why-security-visibility-must-extend-across-integrations
title: Why Security Visibility Must Extend Across Integrations
description: Sign-ins, email and laptops are watched closely, but connected apps, API keys and service accounts moving data between systems sit outside the monitoring, so misuse can go unseen.
lead: Sign-ins, email and laptops are watched closely, but connected apps, API keys and service accounts moving data between systems sit outside the monitoring, so misuse can go unseen.
category: Security, Access & Operational Risk
published_date: 2026-12-26
updated_date: 2026-12-26
eyebrow: Security, Access & Operational Risk
pattern_family: Security, Access & Operational Risk
observable_condition: Security monitoring and provider reports cover user sign-ins, email and devices, but nobody can say which connected apps access core data, how much they move or when new ones were approved.
primary_identification: Integration visibility gap: monitoring was scoped for people and devices before integrations multiplied, so connected apps, API keys and service accounts operate outside inventory and oversight.
commercial_value_dimensions: Data exposure, incident response time, governance accuracy, resilience and reputational risk
sources:
  - API9:2023 Improper Inventory Management - OWASP API Security Top 10 | https://api-security.owasp.org/editions/2023/en/0xa9-improper-inventory-management
  - Sign-in logs in Microsoft Entra ID - Microsoft Entra ID | https://learn.microsoft.com/en-us/entra/identity/monitoring-health/concept-sign-ins
related:
  - Why AI adoption creates a new access-control problem | /patterns/why-ai-adoption-creates-a-new-access-control-problem/
  - Why do former employees still have access? | /patterns/why-do-former-employees-still-have-access/
  - When Operational Workarounds Create Security Exposure | /patterns/when-operational-workarounds-create-security-exposure/
summary: Sign-ins, email and laptops are watched closely, but connected apps, API keys and service accounts moving data between systems sit outside the monitoring, so misuse can go unseen.
layout: plain
---
## Observable condition

A Bloemfontein agricultural supplies business has invested sensibly in security over the past few years. Staff sign in with a second step, laptops have endpoint protection, email is filtered and an outside provider reviews alerts. Meanwhile, the business has connected its online store to its accounting package, its CRM to its email marketing platform, a delivery tracking service to its order system and a reporting tool to almost everything. Several of these connections were set up by vendors or by staff using a "connect" button and an administrator's approval.

When the provider's monthly report arrives, it covers user sign-ins, blocked emails and device alerts. It says nothing about the integrations. Nobody can say which connected apps have access to the accounting data, how much data the reporting tool pulled last month, or whether a new app was authorised in the CRM last week. If one of those connections began copying customer records to an unknown destination, nothing in the current monitoring would show it.

## Realisation

The realisation is that security visibility has been built around people and devices, while a growing share of the business's data now moves between systems without a person involved. Integrations sign in, read and write data, and pass it to other services, but they sit outside the view of monitoring that was designed to watch users. The more connected the business becomes, the larger that unwatched area grows.

The OWASP API Security Top 10 entry on [improper inventory management](https://api-security.owasp.org/editions/2023/en/0xa9-improper-inventory-management) describes the risk when sensitive data is shared with third parties without an inventory of the data flow or visibility into what is shared, and recommends keeping an inventory of integrated services, their role, the data they exchange and its sensitivity.

**Realisation prompt:** ask whoever monitors your security which of your system-to-system connections they can see. If the answer is a list of users and devices only, the integrations are outside the picture.

## Identification

This is a pattern of security visibility that stops at the edge of each system. The visible symptom is monitoring and reporting that cover sign-ins, email and devices, with no view of connected apps, API keys, service accounts or the volume of data passing between systems. The common assumption is that if each application is secure, the connections between them are too. The structural cause is that monitoring was scoped when the business ran on a few separate tools, and integrations were added later by different people without anyone extending visibility to cover them.

It differs from [when new software creates new access blind spots](/patterns/when-new-software-creates-new-access-blind-spots/), which is about people's access to newly adopted applications. It also differs from [API credentials shared across unrelated integrations](/discovery/api-credentials-shared-across-unrelated-integrations/), which is a specific credential practice. This pattern is about the monitoring itself: whether anyone can see what integrations are doing once they are running.

## Diagnosis

- **Monitoring scoped to users.** Alerts and reports were designed around human sign-ins, so machine identities are filtered out or never collected.
- **No inventory of connections.** Nobody holds a list of which apps are connected to which systems, with what access.
- **Consent without review.** Connected apps are approved through a single click and never looked at again.
- **Logs spread across vendors.** Each platform keeps its own integration records, and nobody brings them together.
- **No baseline of normal.** Without knowing how much data an integration usually moves, an unusual spike cannot be recognised.
- **Providers asked only about the familiar.** The outside security provider monitors what it was contracted to watch, which rarely includes integrations.

## Commercial impact

The commercial value at stake is resilience, governance, continuity and financial and reputational risk. A compromised or misbehaving integration can move large volumes of customer or financial data quietly, because it is expected to access that data. Without visibility, the business may learn of the problem from a customer, a partner or a regulator rather than from its own monitoring.

The data to improve this often already exists. Microsoft's documentation on [sign-in logs in Microsoft Entra ID](https://learn.microsoft.com/en-us/entra/identity/monitoring-health/concept-sign-ins) lists service principal and managed identity sign-ins as their own log types alongside user sign-ins, and describes using them to see which resources were accessed by those non-human identities. Many businesses pay for this capability and never look at it.

Investigations take longer when integrations are invisible. After an incident, the business must contact several vendors to piece together what each connection did. Governance weakens because security reports suggest full coverage while a large part of the data flow is unmonitored. Clients who ask how integrations with their data are controlled receive uncertain answers.

## Common misidentification

The first misreading is that each vendor secures its own platform, so integrations are covered. Vendors secure their service; what your connected apps are allowed to do with your data is your decision and your responsibility to watch.

The second is that more alerts will solve it. Without an inventory and a sense of normal behaviour, integration alerts are noise.

The third is that integrations are an IT plumbing matter with no security dimension. Every integration is an identity with access to business data.

## Possibility

The possibility is security visibility that includes every system-to-system connection. Each integration is listed with its purpose, owner, access and the data it exchanges. Sign-ins and activity by service accounts and connected apps are collected alongside user activity. Normal volumes are known, so unusual behaviour stands out. New app approvals are reviewed rather than accepted silently.

That visibility turns integrations from blind spots into managed parts of the estate, which matters more with each new connection. It sits naturally within the wider work on [integration and disconnected systems](/topics/integration-and-disconnected-systems/).

## Intervention

Build an integration inventory. For each core system, list the connected apps, API keys, service accounts and scheduled data transfers, with an owner, purpose, access level and the data involved.

Extend monitoring. Turn on and review sign-in and activity logs for non-human identities where your platforms provide them. Ask your security provider to include integration activity, new app approvals and unusual data volumes in their scope and reports.

Set baselines for important integrations, such as typical daily records moved, and alert on large deviations. Require review before new connected apps are approved, and remove connections that no owner claims. Ongoing oversight of this kind fits within [managed digital operations](/services/managed-digital-operations/), where integrations are watched as part of routine running.

## Practical next actions

1. List every connected app, API key and service account attached to your core systems.
2. Assign an owner to each integration and record the data it accesses.
3. Switch on and review sign-in logs for service accounts and connected apps.
4. Ask your security provider whether integration activity is in their monitoring scope.
5. Note normal data volumes for key integrations and flag large changes.
6. Require a review before any new app is connected to business data.

## Common questions

### Are integrations really a security risk if the vendors are reputable?

Yes, because the risk lies in the access you grant, not only in the vendor. A connected app with broad access to your data can be misused or misconfigured regardless of who built it.

### Do we need a new security tool to see integration activity?

Often not at first. Many platforms already log activity by service accounts and connected apps; the first step is to switch those logs on, review them and bring them into your existing monitoring.

### Who should own each integration?

The manager whose process depends on the integration should own it, with technical support from IT or the provider. The owner confirms it is still needed and that its access is appropriate.

## Diagnostic questions

- Can you list every app connected to your accounting, CRM and store systems?
- Does your security monitoring include service accounts and connected apps?
- Would you notice if an integration suddenly moved far more data than usual?
- Who reviews new connected app approvals, and when was the last review?
- How many vendors would you need to contact to investigate an integration incident?

## Article summary

When security monitoring covers people and devices but not the connections between systems, a growing share of business data moves without anyone watching. Listing integrations, giving each an owner and bringing their activity into routine monitoring closes that gap before an incident exposes it. If this condition is familiar in your business, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can examine how far your security visibility reaches and how Mellorca may be able to help.
