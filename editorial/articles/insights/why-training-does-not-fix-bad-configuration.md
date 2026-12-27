---
hub: insights
record_id: INS-369
slug: why-training-does-not-fix-bad-configuration
title: Why Training Does Not Fix Bad Configuration
description: After a software rollout, missing data and workarounds are often blamed on users when the real fault is in fields, rules, permissions or automations. How to find and fix configuration defects.
lead: After a software rollout, missing data and workarounds are often blamed on users when the real fault is in fields, rules, permissions or automations. How to find and fix configuration defects.
category: Systems Implementation
published_date: 2026-12-26
updated_date: 2026-12-26
eyebrow: Systems Implementation
sources:
  - Create a business rule in Microsoft Dataverse - Power Apps | https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-create-business-rule
  - Security roles and privileges for Dataverse - Power Platform | https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges
  - NSA and CISA Red and Blue Teams Share Top Ten Cybersecurity Misconfigurations - CISA | https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-278a
related:
  - Why Post-Launch Improvement Should Be Part of Implementation | /insights/why-post-launch-improvement-should-be-part-of-implementation/
  - What to Test Before a New System Goes Live | /insights/what-to-test-before-a-new-system-goes-live/
  - What to Do When a New Platform Is Already Underperforming | /insights/what-to-do-when-a-new-platform-is-already-underperforming/
summary: After a software rollout, missing data and workarounds are often blamed on users when the real fault is in fields, rules, permissions or automations. How to find and fix configuration defects.
layout: plain
---
When a newly rolled-out system produces bad data or odd behaviour, the cause is often a setting, not a person. A required field that is not on the screen people use, a validation rule that never fires, a permission that is too wide or too narrow, or an automation that triggers at the wrong moment will defeat any amount of training. Users cannot follow a rule the system does not show them, and they will find workarounds for a screen that blocks them. The fix is to find and correct the configuration defect, then train on the corrected system.

This matters most in the weeks after go-live of a CRM, ERP, job-management or accounting platform. Complaints arrive, data looks thin, and the obvious response is another training round. Sometimes that is right. Often it treats a symptom while the setting that caused it stays in place.

## How configuration defects disguise themselves as user error

Configuration is everything set up inside a platform without code: fields and which are mandatory, form layouts, picklist values, validation and business rules, default values, security roles, workflow automations and notifications. Each is a decision someone made during the rollout, sometimes quickly and sometimes without seeing how the work is really done. When one of those decisions is wrong, the symptoms look like behaviour problems:

- **"They never fill in the region."** The field may be on the desktop form but not on the mobile form the sales team uses.
- **"They ignore the validation."** The rule may only apply on one form, or only to new records.
- **"They keep exporting to Excel."** They may lack permission to see the records or reports they need inside the system.
- **"They pick the wrong status."** The picklist may include old values from the previous system, or values that mean different things to different teams.
- **"They create duplicate tasks."** An automation may already be creating the task, and people add their own because they cannot see it.

Platform documentation shows how easily this happens. Microsoft's guidance on [business rules in Dataverse](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-create-business-rule), the data layer behind its Power Apps and Dynamics 365 products, lists several cases where a rule simply does not run. A business rule might not execute because a field it references is not included on the form. Some actions only apply to form-scoped rules, some are not available in canvas apps, and editable subgrids do not support business rules at all. Updating a rule does not run it against existing records; rules run when a user opens a form or changes a field. Every one of these produces data that looks as if users ignored a rule, when the rule was never in front of them.

## Permissions: the configuration that fails silently

Access settings are the most common hidden defect, and they fail in both directions. Too little access pushes people into workarounds: asking a colleague to pull a report, keeping a private spreadsheet, or sharing a login. Too much access creates risk that no training can contain. Microsoft's documentation on [security roles and privileges](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges) notes that a user can hold several roles and that privileges are cumulative, so a person gets everything each assigned role allows. It describes organisation-wide access as a level that should be restricted to match the organisation's data security plan. A salesperson given an extra role during testing "just to get them going" may quietly keep the ability to export or delete every customer record.

The US Cybersecurity and Infrastructure Security Agency makes the same point at a larger scale. Its [advisory on the top ten cybersecurity misconfigurations](https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-278a) lists default configurations of software and applications, improper separation of user and administrator privilege, and insufficient access control lists on shares and services among the most common weaknesses it finds. It also notes that these weaknesses appear even in organisations with mature security postures. For a South African business, customer records open to people who do not need them can also become a privacy issue under POPIA.

## Why training cannot reach the defect

Training changes what people know. A configuration defect is not in anyone's head; it is in the system. You can explain to the sales team that region is mandatory, but if the mobile form has no region field, the data will still be missing. You can tell staff not to export customer lists, but if their role allows it, someone will, eventually, for a reasonable-sounding reason. Repeated training on a misconfigured system also teaches a corrosive lesson: that the official way does not work and the real way is the workaround.

Our article on [why software configuration should follow workflow design](/insights/why-software-configuration-should-follow-workflow-design/) covers how to avoid many of these defects before go-live. This piece is about finding the ones that got through.

## A triage for post-rollout complaints

When a complaint or data problem arrives, work through these checks before scheduling training:

1. **Reproduce it as the user.** Log in with a test account that has exactly the same roles as the person affected, on the same device type and form. Administrators see a different system from everyone else.
2. **Check where the rule lives.** Is the requirement or validation set on the table, on one form, or only in someone's head? Does it apply to the screens and devices people actually use?
3. **Check defaults and picklists.** A default value that is wrong will be accepted by busy people every time. Old picklist values from a migration will be chosen by habit.
4. **Check automations against the real sequence of work.** An automation that fires on record creation behaves differently from one that fires on a status change, and people create records at different points than designers assumed.
5. **Check effective access.** List every role each affected user holds and work out the combined result, remembering that privileges add up.
6. **Only then decide on training.** If the system is configured correctly and the person still did not know what to do, train them on that specific point.

## An illustrative example

Consider a hypothetical Durban freight forwarder that moved its client records into a new CRM. Within a month, finance complained that customs codes were missing on a third of new shipments, and the operations team was sent on a refresher course. Nothing changed. When the systems lead logged in as a junior operations clerk, the cause appeared in minutes: the customs code had been made mandatory on the main shipment form, but clerks used a quick-create form for walk-in clients, and that form had no customs field. The same check showed that clerks had inherited an extra role from testing that let them delete shipments. Two configuration changes fixed both problems. The course had taught people a rule the system did not let them follow.

## Keep configuration fixes controlled

Correcting configuration in a live system is itself a change, and a careless fix can create the next defect. Record what was changed and why, test it with real user roles before releasing it, and tell the people affected what will look different. Our guide to [why uncontrolled configuration changes create operational risk](/insights/why-uncontrolled-configuration-changes-create-operational-risk/) sets out a proportionate way to do this. For related reading see our [cloud infrastructure and software](/topics/cloud-infrastructure-and-software/) topic page, and our [systems implementation and integration](/services/systems-implementation-integration/) service covers post-rollout configuration reviews.

## Practical next actions

1. Collect every complaint and data-quality issue raised since the system went live and mark each one as "possible configuration" or "possible knowledge gap".
2. Create a test account for each main user role and walk through the daily work on every form and device people actually use.
3. List all required fields, business rules and validations, and check that each one appears on every screen where the data is captured.
4. Export the security roles assigned to each user, work out the combined access, and remove anything left over from testing or set wider than the job needs.
5. Fix the configuration defects you find through a recorded change, then run short, targeted training only on the points that were genuinely unknown.

## Common questions

### How can we tell a configuration problem from a user problem?

Reproduce the issue using an account with the same roles, form and device as the person affected. If the system lets you make the same error or hides the field you need, it is a configuration problem. If the system guides you correctly and the error still happened, it is more likely a knowledge gap.

### Should the implementation partner fix these defects?

Often, yes, especially within any post-go-live support period. Give them specific, reproduced examples with the user role and screen involved, rather than general complaints about adoption, so the fix is quick and testable.

### Why do administrators not notice these problems?

Administrators usually hold the widest access and use the main desktop forms, so they see a different system from most users. That is why testing with accounts that match real roles, forms and devices is the first step in any review.
