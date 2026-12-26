---
hub: patterns
record_id: PAT-343
slug: the-cost-of-environments-that-drift-apart
title: The Cost of Environments That Drift Apart
description: It worked in testing, then failed in production. Test, staging and live systems were once identical, but quick fixes, manual tweaks and different versions have pulled them apart.
lead: It worked in testing, then failed in production. Test, staging and live systems were once identical, but quick fixes, manual tweaks and different versions have pulled them apart.
category: Cloud, Infrastructure & Reliability
published_date: 2026-12-25
updated_date: 2026-12-25
eyebrow: Cloud, Infrastructure & Reliability
pattern_family: Cloud, Infrastructure & Reliability
observable_condition: Changes pass in testing and fail in production, issues cannot be reproduced, and test, staging and live systems run different versions and settings after years of manual changes.
primary_identification: Environment drift: environments are built and changed by hand with no shared definition or drift detection, so small fixes in one place accumulate into differences that make testing unreliable.
commercial_value_dimensions: Uptime, revenue protection, release speed, security consistency and scalability
sources:
  - The Twelve-Factor App | https://12factor.net/dev-prod-parity
  - Architecture strategies for using infrastructure as code - Microsoft Azure Well-Architected Framework | https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/infrastructure-as-code-design
  - Detect unmanaged configuration changes to stacks and resources with drift detection - AWS CloudFormation | https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html
related:
  - When Cloud Spend Grows but Reliability Does Not | /patterns/when-cloud-spend-grows-but-reliability-does-not/
  - When nobody knows which services depend on which systems | /patterns/when-nobody-knows-which-services-depend-on-which-systems/
  - Why Disaster Recovery Plans Fail Without Operational Testing | /patterns/why-disaster-recovery-plans-fail-without-operational-testing/
summary: It worked in testing, then failed in production. Test, staging and live systems were once identical, but quick fixes, manual tweaks and different versions have pulled them apart.
layout: plain
---
## Observable condition

A fintech start-up in Sandton provides a payments and reconciliation platform to mid-sized retailers. It runs three environments: one for developers, one for testing with client sample data, and the live platform. When the company started, all three were built the same way on the same day. Since then, the live environment has been patched during incidents, its database upgraded during a weekend maintenance window, and a few security settings tightened at a client's request. The test environment still runs the older database version. The developers' environment has extra tools installed that the others lack.

The result is a familiar sentence in the weekly meeting: it worked in testing. A change to how refunds are matched passed every test and then failed on the live platform because of a setting that existed only there. A month later, a fix that worked on the live system could not be reproduced in testing at all. The team now spends a growing share of each release investigating differences between environments rather than the change itself.

## Realisation

The realisation is that a test environment is only useful to the extent that it resembles production. Every difference between them is a place where a test can pass and reality can fail. Environments rarely drift apart through one big decision. They drift through dozens of small, sensible changes made in one place and not the others: an urgent fix during an incident, a client-specific setting, a version upgrade done where it was needed most.

The Twelve-Factor App methodology, a widely used set of principles for building cloud software, makes this point in its guidance on [keeping development and production as similar as possible](https://12factor.net/dev-prod-parity). It warns that even small incompatibilities between the services used in different environments can let code that passed tests elsewhere break in production, and that this friction discourages frequent deployment.

**Realisation prompt:** ask your technical team to list the differences between your test and live environments. If they cannot do it without investigating, the environments have already drifted.

## Identification

This is a pattern of environment drift. The visible symptom is changes that behave differently in each environment, failures that cannot be reproduced and release time spent chasing differences. The common assumption is that the developers are testing carelessly, or that production is simply more complicated. The structural cause is that environments are built and changed by hand, so there is no single definition of what each should contain and nothing that detects when they diverge.

It is closely related to [why manual server and environment tasks turn into operational risk](/patterns/why-manual-server-and-environment-tasks-turn-into-operational-risk/). That pattern is about the risk in each manual task. This one is about the cumulative effect: after enough manual changes, the business no longer has a trustworthy place to test anything.

## Diagnosis

- **Changes made directly on live systems.** Fixes applied during incidents or at client request are never repeated in the other environments.
- **Different versions everywhere.** Databases, operating systems and supporting software are upgraded in one environment and not the others.
- **No definition of the environment.** There is no file or script that states what each environment should contain, so nothing to compare against.
- **No drift detection.** Nobody checks whether the actual configuration still matches what was intended.
- **Test data unlike real data.** Test environments use small or outdated samples that do not reflect the volume or variety of live records.

## Commercial impact

The commercial value at stake is uptime, revenue protection and scalability. Failures that only appear in production reach clients directly. For a payments platform, a matching error on the live system means incorrect reconciliations, support calls and potential financial disputes for clients.

Release speed suffers. When testing cannot be trusted, teams add manual checks on the live system, release less often and spend time debugging differences instead of building. Diagnosis of real incidents is slower too, because problems cannot be reproduced safely.

Growth gets harder. Building a new environment for a large client, a new region or a recovery site means reconstructing undocumented manual changes, which is slow and error-prone. Security and compliance are also weaker, because settings tightened in one place may be missing in another.

## Common misidentification

The first misreading is that the test team needs to test harder. More tests in an environment that differs from production still miss the differences.

The second is to rebuild the test environment once from a copy of production. Without changing how environments are managed, the copy starts drifting again the next day.

The third is to ban all direct changes to live systems. Urgent fixes are sometimes necessary; the problem is that they are never captured and applied everywhere afterwards.

## Possibility

The possibility is environments defined once, in code, and built from that definition every time. When the definition changes, every environment changes with it. When someone changes a live system by hand, the difference is detected and either captured in the definition or reversed.

Microsoft's Well-Architected guidance on [using infrastructure as code](https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/infrastructure-as-code-design) recommends deploying infrastructure and configuration changes only through code, using the same infrastructure files for every environment, and notes that this minimises the risk of configuration drift. Cloud platforms also provide tooling to detect drift: AWS documents [drift detection in CloudFormation](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html), which compares the actual configuration of resources with their expected definitions and flags any that have changed outside its management.

## Intervention

Start by documenting the gaps. Compare test and live environments for software versions, settings, security configuration and supporting services. Prioritise the differences that have already caused incidents.

Then define the target. Capture the live configuration in infrastructure-as-code templates and configuration files, and use the same definitions, with parameters, to build each environment. Rebuild the test environment from that definition rather than patching it.

Change the habit. Agree that changes go through the shared definition, and that any urgent manual fix is written back into it within a set time. Turn on drift detection where your platform supports it, and review its results as part of each release.

Finally, improve test data. Use realistic, anonymised data at meaningful volumes, handled in line with POPIA, so tests reflect how the live system is actually used.

## Practical next actions

1. List the known differences between your test and live environments, starting with software versions.
2. Identify which recent production failures came from environment differences.
3. Capture the live configuration in code and use it to rebuild the test environment.
4. Agree a rule that urgent manual fixes are written back into the shared definition within a set time.
5. Switch on drift detection or a regular configuration comparison and review it before releases.
6. Refresh test data with realistic, anonymised records that meet POPIA requirements.

## Common questions

### Do small teams really need multiple environments?

Most teams that run their own platform need at least one place to test changes safely. The point is less how many environments you have than whether they match production closely enough to trust.

### Is infrastructure as code worth it for a small business?

Usually yes, once systems are client-facing. It takes some initial effort, but it makes environments repeatable, documents what exists and makes recovery and expansion far quicker.

### What about emergency fixes on the live system?

They will still happen. The discipline is to record them and fold them back into the shared definition promptly, so the other environments catch up and the fix is not lost.

## Diagnostic questions

- Do you hear "it worked in testing" more than once a quarter?
- Could you rebuild your live environment from documentation or code alone?
- Are your test and live environments on the same software versions?
- What happens to manual fixes made on the live system during an incident?
- Does anything alert you when live configuration changes outside the normal process?

## Bottom line

Environments drift apart one sensible change at a time, until testing no longer predicts what will happen in production. The cost appears as client-facing failures, slow releases and painful expansion. Define environments in code, build them all from the same definition and detect drift, and testing becomes something the business can trust again.

## Article summary

If changes keep passing tests and failing in production, your environments have likely drifted apart. Defining them in code and detecting drift protects uptime and speeds up change. Read more on [cloud infrastructure and software](/topics/cloud-infrastructure-and-software/), or see how our [digital infrastructure](/services/digital-infrastructure/) work brings environments back into line. If this sounds familiar, [explore our solutions](/solutions/) or [start a conversation](/contact/) about making your test results mean something.
