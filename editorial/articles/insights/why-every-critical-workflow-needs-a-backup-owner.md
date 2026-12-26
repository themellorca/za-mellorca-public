---
hub: insights
record_id: INS-348
slug: why-every-critical-workflow-needs-a-backup-owner
title: Why Every Critical Workflow Needs a Backup Owner
description: A backup owner is a second named person who can run and decide on a critical workflow when the main owner is away. What a real backup needs beyond a name, and how to keep them ready.
lead: A backup owner is a second named person who can run and decide on a critical workflow when the main owner is away. What a real backup needs beyond a name, and how to keep them ready.
category: Process Design
published_date: 2026-12-25
updated_date: 2026-12-25
eyebrow: Process Design
sources:
  - Google SRE - On Call Engineer Best Practices for IT Services | https://sre.google/sre-book/being-on-call/
  - Manage emergency access admin accounts - Microsoft Entra ID | https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/security-emergency-access
  - OPS02-BP01 Resources have identified owners - Operational Excellence Pillar | https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_ops_model_def_resource_owners.html
related:
  - How to Route New Customers to the Right Team Automatically | /insights/how-to-route-new-customers-to-the-right-team-automatically/
  - How to Build Controls Into a Service Workflow | /insights/how-to-build-controls-into-a-service-workflow/
  - How to Handle Work That Does Not Fit the Standard Process | /insights/how-to-handle-work-that-does-not-fit-the-standard-process-without-breaking-it/
summary: A backup owner is a second named person who can run and decide on a critical workflow when the main owner is away. What a real backup needs beyond a name, and how to keep them ready.
layout: plain
---
Every critical workflow needs a backup owner because the main owner will, sooner or later, be unavailable at the moment the workflow must run: on leave during payroll week, ill on the day a large supplier payment is due, or simply unreachable when a client's onboarding stalls. A backup owner is a second named person who has the access, the authority and the recent practice to run that workflow and make its routine decisions without the main owner. A name on a list is not enough. The backup has to be able to act.

In many small and mid-sized businesses, critical work has quietly concentrated in one person. The bookkeeper runs payroll. The office manager releases payments. One technician knows how to restore the server. Each of them is reliable, which is why nobody worried. The risk only becomes obvious when that person is away and the business discovers that "Thandi can cover" meant Thandi had watched it done once, two years ago.

## Which workflows count as critical

A workflow is critical if missing it for a few days would stop revenue, break a legal or contractual obligation, or seriously harm customers or staff. Typical examples include:

- Running payroll and submitting payroll-related returns.
- Releasing supplier and creditor payments.
- Invoicing and following up overdue debtors.
- Processing and dispatching customer orders.
- Granting and removing access to core systems.
- Restoring a key system or integration when it fails.

Most businesses have between five and fifteen workflows of this kind. Each one needs a backup.

## What a real backup owner has

### Access that works today

The most common failure is access. The backup is named, but their login was never created, their two-factor authentication is tied to the main owner's phone, or the bank only lists one authorised signatory. Microsoft's guidance on [emergency access accounts](https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/security-emergency-access) describes a closely related risk for system administration: an organisation can lose administrative control if the person with the most recent administrator access leaves, or if sign-in depends on one person's device. It recommends at least two emergency accounts, not tied to any individual's phone, with every use monitored. The same principle applies to business workflows: the backup must have their own working access, not a borrowed password.

### Authority to decide

Running a workflow involves small decisions: approving a slightly unusual payment, extending a deadline for a good customer, rejecting an incomplete order. If the backup has no authority to make those calls, they will wait for the main owner, and the workflow stops anyway. Write down which decisions the backup may make alone, which need a manager, and the limits that apply, such as payment values.

### Recent practice

Google's site reliability engineering book, in its chapter on [being on call](https://sre.google/sre-book/being-on-call/), warns that people who are out of touch with production for long periods lose confidence, and that knowledge gaps are often discovered only when an incident occurs. It recommends regular practice exercises to keep skills current. A backup who last ran payroll a year ago, on an older version of the software, is not a dependable backup.

The same chapter describes teams that run a secondary on-call rotation that catches pages the primary misses. That is the essence of a backup owner: someone already expected to step in, not someone who must be persuaded once a crisis has started.

### Current documentation

The backup needs a short, current procedure for the workflow, kept somewhere they can reach. Our guide on [moving operational knowledge out of people's heads](/insights/how-to-move-operational-knowledge-out-of-peoples-heads/) covers how to capture it without a large documentation project.

## Make sure notices reach the backup

Many workflows are triggered by an email: a bank notification, a supplier's failed-payment notice, a software renewal warning, a SARS correspondence alert. If those go only to the main owner's personal mailbox, the backup never learns that action is needed. The AWS Well-Architected guidance on [resources having identified owners](https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_ops_model_def_resource_owners.html) recommends company-owned shared addresses for operational, billing and security contacts so that multiple people receive notifications and can respond even if someone is on leave, changes role or leaves. Moving important notifications to a shared address is one of the cheapest backup measures available.

## Test the arrangement

A backup arrangement that has never been tested is an assumption. Twice a year, for each critical workflow, have the backup run it for real while the main owner is available but does not help. Planned leave is a natural opportunity. Record what went wrong: missing access, unclear steps, decisions the backup did not feel able to make. Fix each gap and record the date of the successful test against the workflow.

Microsoft recommends checking emergency access at least every 90 days and after any change in IT staff. A similar trigger works for business backups: review the arrangement whenever the main owner or the backup changes role or leaves.

## Keep the load fair

Being a backup is real work. It takes time to practise, and it adds pressure during the main owner's leave. Recognise it in job descriptions and workload planning, and avoid making one capable person the backup for everything. If the same name appears as backup on most critical workflows, you have moved the key-person risk rather than reduced it. Our article on [why key-person dependency is a systems problem](/insights/key-person-dependency-is-a-systems-problem/) covers the wider design question, and [what happens when the only person who understands the system leaves](/insights/what-happens-when-the-only-person-who-understands-the-system-leaves/) shows what is at stake.

For more on reducing reliance on individuals, see our [resilience and key-person risk topic](/topics/resilience-and-key-person-risk/). If you would like an outside team to act as a dependable second line for your critical systems, our [managed digital operations service](/services/managed-digital-operations/) can provide that cover.

## Practical next actions

1. List the workflows that would stop revenue, break an obligation or harm people if missed for a few days.
2. Name a main owner and a different backup owner for each, avoiding one person backing up everything.
3. Give each backup their own working access, including authentication not tied to the main owner's device and bank or system authorisations where needed.
4. Write down which decisions the backup may make alone, with limits.
5. Move important notifications for each workflow to shared company addresses the backup can see.
6. Have each backup run their workflow unaided at least twice a year, fix the gaps found and record the test date.

## Common questions

### Can the business owner be the backup for everything?

It is common but risky. The owner is often the busiest person and the least practised in routine workflows, and it concentrates the risk in one person again. Spread backup duties across several people and keep the owner for decisions above agreed limits.

### Is sharing the main owner's password a reasonable shortcut?

No. Shared passwords hide who did what and often fail when two-factor authentication is tied to one person's phone. Give the backup their own access with the right permissions, so that every action is traceable.

### How often should the backup practise?

At least twice a year for each critical workflow, and whenever the main owner or the backup changes role. Practising during the main owner's planned leave, with them still reachable, is the easiest way to start.
