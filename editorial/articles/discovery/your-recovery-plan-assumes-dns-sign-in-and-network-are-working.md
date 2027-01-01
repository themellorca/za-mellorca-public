---
hub: discovery
record_id: DISC-385
slug: your-recovery-plan-assumes-dns-sign-in-and-network-are-working
title: Your recovery plan assumes DNS, sign-in and network are working
description: Plans list servers and applications, then assume staff can log in and names resolve. How to add the shared services that every recovery step quietly needs.
lead: Plans list servers and applications, then assume staff can log in and names resolve. How to add the shared services that every recovery step quietly needs.
category: Business Continuity & Resilience
published_date: 2027-01-01
updated_date: 2027-01-01
eyebrow: Business Continuity & Resilience
problem_domain: Business Continuity & Resilience
problem_owner: IT manager or infrastructure lead
budget_owner: IT director or operations director
sources:
  - Summary of the Amazon DynamoDB Service Disruption in the Northern Virginia (US-EAST-1) Region | https://aws.amazon.com/message/101925/
  - Cloudflare outage on November 18, 2025 | https://blog.cloudflare.com/18-november-2025-outage/
  - Global services - AWS Fault Isolation Boundaries | https://docs.aws.amazon.com/whitepapers/latest/aws-fault-isolation-boundaries/global-services.html
  - Manage emergency access admin accounts - Microsoft Entra ID | https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/security-emergency-access
  - Architecture strategies for performing failure mode analysis - Microsoft Azure Well-Architected Framework | https://learn.microsoft.com/en-us/azure/well-architected/reliability/failure-mode-analysis
related:
  - Continuity and cyber recovery plans disagree on what comes first | /discovery/continuity-and-cyber-recovery-plans-disagree-on-what-comes-first/
  - Third-party recovery commitments are not linked to contracts | /discovery/when-a-suppliers-recovery-promise-is-not-written-into-your-contract/
  - Recovery environments drift from production | /discovery/why-recovery-environments-quietly-drift-away-from-production/
summary: Plans list servers and applications, then assume staff can log in and names resolve. How to add the shared services that every recovery step quietly needs.
layout: plain
---
Read step one of your recovery plan and ask what has to be working before anybody can carry it out. The answer nearly always includes three things the plan does not mention: name resolution, so that addresses can be found; identity, so that people can sign in; and a network, so that they can reach anything at all. Add those as step zero.

Suppose a wholesaler has a tidy plan for its order system. Step one says: sign in to the cloud console and start the standby server. One morning the sign-in service is unavailable. The standby is healthy. The backup is healthy. Nobody can get in to start it. The document with the emergency phone numbers is on a shared drive that uses the same sign-in.

## The layer nobody lists

Recovery plans are normally written per application by the person who looks after it. DNS, identity and connectivity belong to all applications, so they appear in none of the plans. They are also very reliable, and that makes them easy to forget.

IT managers who search on this topic ask about single points of failure, dependency mapping or what to do if single sign-on is down. The practical goal is a plan that can be followed on the day when the shared layer is the thing that has broken.

## Two recent lessons

In October 2025 a fault in the automation managing DNS for one Amazon Web Services database left an empty DNS record for its endpoint in a single region. Amazon's [own summary](https://aws.amazon.com/message/101925/) describes how the effects spread, including increased sign-in failures for some users of its console. The database had not lost anything. Its name could not be found.

A month later, a faulty configuration file caused failures across Cloudflare's network. Its [post-incident report](https://blog.cloudflare.com/18-november-2025-outage/) says that authentication failed for most users of its Access product until a bypass was put in place, and that most customers without an active session could not log in to the dashboard, because the login page depended on another Cloudflare service that was down. Some of those who wanted to route around the problem could not reach the controls for doing so.

Both companies published detailed accounts, which is to their credit. The lesson for everyone else is that the tool you plan to recover with may share a dependency with the thing that failed.

## What vendors advise

AWS makes the point directly in its guidance on [global services](https://docs.aws.amazon.com/whitepapers/latest/aws-fault-isolation-boundaries/global-services.html). The functions for changing identity and DNS settings are hosted in particular regions, while the functions that use existing settings are spread widely. Its advice is not to rely on being able to make such changes, or on the global console, during recovery. In plain terms: prepare the records and permissions beforehand, because you may not be able to create them on the day.

For sign-in, Microsoft recommends [two or more emergency access accounts](https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/security-emergency-access) that are cloud-only, are not federated, use a different authentication method from normal administrators and are checked at least every 90 days. One of the situations it lists is an identity provider outage that leaves users unable to sign in.

Microsoft's guide to [failure mode analysis](https://learn.microsoft.com/en-us/azure/well-architected/reliability/failure-mode-analysis) names authentication and cloud connectivity as typical external dependencies, to be documented with the flows that use them. It suggests classing dependencies as strong or weak, depending on whether the application can operate without them.

## Ownership and urgency

The IT manager or infrastructure lead owns the map and step zero. Application owners check their own plans against it. The IT or operations director funds second links, spare hardware keys and the time to test.

Supplier outages create the urgency, and news of a large one is a good moment to ask for the time. An office move, a change of internet provider, a move to single sign-on or an audit that asks to see dependencies are others. In South Africa, extended power cuts and cable theft have already taught many firms about the network part. The other two get less attention.

## What it costs to leave out

The outage lasts longer than the fault, as the team spends its first hour discovering why step one does not work. Several applications fail together, although the plan assumed one at a time. Recovery targets agreed with the business turn out to be fiction. And improvised fixes made under pressure, such as switching off security checks, may leave a worse problem behind.

## Why plans miss it

- Each plan stops at the edge of one application.
- Everything worked during the last test, because the shared layer was up.
- DNS may be managed by a web agency, a registrar login or someone who has left.
- The plan is stored inside the environment it is meant to recover.

A related gap is covered in [backups complete but restore dependencies are undocumented](/discovery/backups-complete-but-restore-dependencies-are-undocumented/).

## Writing step zero

**Map the three services.** One page each.

- **DNS:** where each domain is registered, who hosts the records, who can log in, how long changes take to spread, and an exported copy of the records.
- **Identity:** what staff sign in with, which applications rely on it, which can be reached without it, and where emergency accounts are kept.
- **Network:** providers, equipment, VPN, the applications that accept only office addresses, and what a person at home on mobile data can still reach.

**Trace each critical plan through the map.** For every step, write down which of the three it uses. Mark each as strong or weak.

**Prepare a way round each strong dependency.** Emergency accounts with hardware keys in two safes. A second person able to reach the registrar. A mobile data router that has been tested with the VPN. DNS records for the standby created in advance.

**Move the plan.** Keep a current copy where it can be read without your sign-in or network: on paper in two places, or on an encrypted drive.

**Put it in order.** Step zero restores or bypasses network, names and identity, in the order your map suggests. Applications follow, in line with business priority, as discussed in [why recovery plans should be organised around business services](/discovery/why-recovery-plans-should-be-organised-around-business-services-not-servers/).

**Test with the layer removed.** Ask someone to follow the plan from a mobile connection without using normal sign-in. Do it in a controlled way, with the emergency accounts, and record where they get stuck.

## Questions for your next plan review

- Could you open the recovery plan if single sign-on were down?
- Who can change your DNS records, and is there a second person?
- When were your emergency accounts last used in a test?
- Which applications stop working from outside the office network?
- Do your monitoring and messaging tools rely on the services they watch?

## What good looks like

Every recovery plan opens with the same short step zero, and people have practised it. Emergency accounts work and raise an alert when used. DNS records are documented and the standby entries exist. When a large provider has a bad day, the team knows within minutes which plans are affected and which route is still open.

## Where Mellorca fits

Mellorca maps these shared services, closes the gaps in access and connectivity and rewrites plans so that they can be followed, as part of [digital infrastructure](/services/digital-infrastructure/) work. Further reading is under [resilience and key-person risk](/topics/resilience-and-key-person-risk/).

## Practical next actions

1. Take your most important recovery plan and mark every step that needs DNS, sign-in or the network.
2. Find out who holds the login for each domain registrar and DNS host, and add a second person.
3. Create or test two emergency access accounts and store their keys in separate places.
4. Export your DNS records and save them with an offline copy of the plan.
5. Write step zero and place it at the front of every plan.
6. Run one exercise from a mobile connection with normal sign-in off limits, and fix what fails.

## Common questions

### Should we use a second DNS provider?

It can help where even a short outage is very costly, but keeping two in step takes effort. Most smaller firms gain more from documented records, a second person with access and standby entries prepared in advance.

### Are emergency accounts a security risk?

They are powerful, so they need strong authentication, secure storage, an alert on every use and regular checks. Having none is also a risk, because one fault could lock out every administrator.

### Does this apply if everything we use is SaaS?

Yes. You still depend on your domain, your sign-in service and your internet connection to reach those tools. Your plan will be shorter, but step zero matters just as much.

*Method note: the wholesaler is an illustrative example. Incident details are taken from the providers' own reports, and configuration advice should be checked against current vendor documentation before use.*
