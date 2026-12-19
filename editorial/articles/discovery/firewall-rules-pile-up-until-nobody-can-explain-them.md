---
hub: discovery
record_id: DISC-315
slug: firewall-rules-pile-up-until-nobody-can-explain-them
title: Firewall rules pile up until nobody can explain why they exist
description: Every project adds network access rules and almost none are removed. How rule sets grow beyond anyone's understanding, what that costs when a compliance review asks for justification, and how to bring them back under control.
lead: Every project adds network access rules and almost none are removed. How rule sets grow beyond anyone's understanding, what that costs when a compliance review asks for justification, and how to bring them back under control.
category: Cloud, Infrastructure & Platform Operations
published_date: 2026-12-18
updated_date: 2026-12-18
eyebrow: Cloud, Infrastructure & Platform Operations
problem_domain: Cloud, Infrastructure & Platform Operations
problem_owner: Infrastructure or cloud platform lead
budget_owner: CIO, CTO or CFO
sources:
  - SP 800-41 Rev. 1, Guidelines on Firewalls and Firewall Policy - CSRC | https://csrc.nist.gov/pubs/sp/800/41/r1/final
  - Control traffic to your AWS resources using security groups - Amazon Virtual Private Cloud | https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html
  - Firewall Insights overview - Network Intelligence Center - Firewall Insights - Google Cloud Documentation | https://docs.cloud.google.com/network-intelligence-center/docs/firewall-insights/concepts/overview
  - Section 19 Security measures on integrity and confidentiality of personal information - POPIA | https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/
related:
  - Why manual changes keep bypassing your infrastructure-as-code | /discovery/manual-changes-bypass-infrastructure-as-code/
  - When your cloud accounts reflect history instead of who owns what | /discovery/cloud-accounts-structured-by-history-not-ownership/
  - When test and production environments quietly stop matching | /discovery/when-test-and-production-environments-quietly-stop-matching/
summary: Every project adds network access rules and almost none are removed. How rule sets grow beyond anyone's understanding, what that costs when a compliance review asks for justification, and how to bring them back under control.
layout: plain
---
A Durban logistics company prepares for a customer security assessment and is asked a simple question: why is each rule on the perimeter firewall there? The network team exports the rule set and finds more than four hundred entries. Some name servers that were switched off years ago. Several allow traffic from address ranges nobody recognises. A handful are marked "temp" with no date. The engineer who built most of them left in 2022. Nobody wants to delete anything in case a warehouse scanner or a payroll interface stops working, so the answer to the assessor is a promise to investigate.

## The problem in plain language

Network rules decide which systems may talk to which, on which ports. They live on perimeter firewalls, internal segmentation devices and, increasingly, in cloud security groups attached to individual workloads. Adding a rule is easy and usually urgent: a new supplier connection, a project deadline, an incident at night. Removing a rule is hard because nobody is sure what depends on it. Over years the rule set becomes a record of every decision the business ever made about network access, with the reasons stripped out. It still enforces something, but nobody can say exactly what, or whether it should.

## What the buyer is actually trying to solve

The infrastructure or cloud platform lead searching for this problem usually wants answers to four practical questions. Which rules are actually used? Which rules are redundant because another rule already covers the same traffic? Which rules are broader than they need to be? And who can tell us whether a rule is still needed? Behind those questions sits a fifth one that arrives with audits and customer questionnaires: can we show that our network access reflects a deliberate, reviewed decision rather than accumulated history?

## Evidence and system mechanism

### Rule sets are meant to be managed over a lifecycle

The United States National Institute of Standards and Technology publishes [guidelines on firewalls and firewall policy](https://csrc.nist.gov/pubs/sp/800/41/r1/final) (SP 800-41 Revision 1). Its scope covers not only choosing and configuring a firewall but also testing, deploying and managing it, together with establishing a firewall policy. The framing matters: a rule set is treated as something with a lifecycle and a governing policy, not a one-time configuration.

### Cloud platforms make rules easier to create, not easier to understand

Amazon's documentation on [VPC security groups](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html) describes security groups as virtual firewalls whose inbound and outbound rules specify source, port range and protocol. Its best practices recommend authorising only specific people to create and modify security groups, creating the minimum number of groups needed to decrease the risk of error, restricting administrative ports to specific address ranges, and not opening large port ranges. Each of those recommendations exists because the opposite pattern is common: many groups, created by many people, with wide ranges added for convenience. AWS also notes quotas on the number of rules per group, which some teams discover only when a deployment fails.

### Tooling can now show which rules are dead, shadowed or too broad

Google Cloud's [Firewall Insights](https://docs.cloud.google.com/network-intelligence-center/docs/firewall-insights/concepts/overview) documentation describes four kinds of finding: shadowed rules that overlap with rules of higher or equal priority, allow and deny rules with no hits during the observation period, overly permissive rules with unused attributes or broad address and port ranges, and hit counts drawn from rule logging. These categories match what most teams find when they finally look closely at an old rule set, on any platform. The useful point is that rule usage can be measured rather than guessed.

### South African compliance expects safeguards to be verified

Section 19 of the [Protection of Personal Information Act](https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/) requires a responsible party to identify foreseeable risks to personal information, establish and maintain safeguards, regularly verify that the safeguards are effectively implemented, and update them in response to new risks or deficiencies. A network rule set that nobody can explain is difficult to present as a verified safeguard.

## Why this becomes urgent

The usual trigger is a new compliance requirement: a customer security questionnaire that asks for evidence of periodic rule review, an ISO 27001 project, a card payment assessment, or a regulator's information request. Other triggers include a firewall replacement or cloud migration, where every rule must be translated and somebody has to decide what to carry across; a security incident in which an old rule turned out to be the entry point; and a platform hitting its rule quota. In each case the business discovers that it cannot change the rule set safely because it does not know what the rules do.

## Economic consequence

The direct cost is labour. Engineers spend days tracing a single rule through change tickets, email and memory, and every migration is slowed by the same exercise. Audit preparation becomes a project. The indirect costs are larger. Unused but permissive rules widen the paths an attacker can use. Change windows grow longer because nobody trusts the effect of a new rule on old ones. Replacement projects carry hundreds of unexplained rules onto new hardware or into the cloud, so the business pays to migrate its own clutter. And when a rule is removed without understanding, the resulting outage can stop operations that depended on it.

## Root cause

- **No owner per rule.** Rules are created by the network team on behalf of a requester, but the requester is not recorded as the owner.
- **No reason or expiry captured.** The change request may hold the reason, but the rule itself does not, and temporary rules have no end date.
- **Removal has no process.** Projects have a step to open access and no step to close it when they end.
- **Usage is not measured.** Rule logging and hit counts are off or never reviewed, so dead rules look the same as busy ones.
- **Several places to manage rules.** Perimeter devices, internal firewalls and cloud security groups are edited separately with different conventions.

## What good looks like

Every rule carries a short description, a business owner, the system it serves and, where relevant, an expiry date. Rules are grouped by application or service, so that retiring a system means retiring its rule group. Hit counts are collected and reviewed on a schedule, and rules with no traffic over an agreed period go to their owner for a keep or remove decision. Broad rules are narrowed over time. Rule changes go through version control or a change process that records the reason. When an assessor asks why a rule exists, the answer is a lookup, not an investigation.

This problem sits alongside [patch exceptions that never expire](/discovery/patch-exceptions-that-never-expire/), [infrastructure resources without a clear business owner](/discovery/infrastructure-resources-without-a-clear-business-owner/) and [DNS records left behind after services are retired](/discovery/dns-records-left-behind-after-services-are-retired/). All three share the same pattern: something easy to create, with no step to remove it.

## Diagnostic questions

- How many rules are on your main firewalls and cloud security groups today, and how many have a recorded owner?
- Do you collect hit counts, and when did anyone last review rules with no traffic?
- How many rules allow traffic from any address or across wide port ranges?
- When a project or supplier relationship ends, who closes its network access?
- Could you answer an auditor's question about a specific rule within an hour?

## Practical next actions

1. Export every rule set, including cloud security groups, into one inventory with source, destination, port, description and last change date.
2. Turn on rule logging or hit counting where it is off, and collect at least one full business cycle of usage, including month-end.
3. Flag rules with no hits, rules shadowed by others and rules with broad ranges, and send each one to a named owner for a keep, narrow or remove decision.
4. Add owner, reason and expiry fields to the rule request process, and make temporary rules expire by default.
5. Group rules by application so that system retirement includes closing its network access.
6. Schedule a recurring review and keep its record as evidence for customers and auditors.

## Where Mellorca fits

Mellorca helps infrastructure teams build a single inventory of network rules, measure what is used, and design the ownership and review routine that keeps the rule set explainable. This work sits within [digital infrastructure](/services/digital-infrastructure/) and usually starts with a usage-based review of the existing rule sets.

## Method note

This article draws on the NIST firewall policy guideline, AWS documentation on security groups, Google Cloud documentation on firewall rule analysis and the text of POPIA section 19. Usage-based clean-up depends on an observation period long enough to include rare but legitimate traffic, such as annual or quarter-end jobs. The opening example is illustrative.
