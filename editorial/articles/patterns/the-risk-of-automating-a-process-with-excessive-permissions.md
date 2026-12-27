---
hub: patterns
record_id: PAT-369
slug: the-risk-of-automating-a-process-with-excessive-permissions
title: The Risk of Automating a Process With Excessive Permissions
description: To clear permission errors before go-live, workflows and integrations are often handed organisation-wide or administrator rights that nobody narrows afterwards, turning a simple task into a high-value target.
lead: To clear permission errors before go-live, workflows and integrations are often handed organisation-wide or administrator rights that nobody narrows afterwards, turning a simple task into a high-value target.
category: Security, Access & Operational Risk
published_date: 2026-12-26
updated_date: 2026-12-26
eyebrow: Security, Access & Operational Risk
pattern_family: Security, Access & Operational Risk
observable_condition: A workflow or integration that handles one narrow task holds organisation-wide mailbox, file or administrator rights, with credentials in a configuration file and no review since go-live.
primary_identification: Excessive automation permissions: access was widened to clear build errors and never narrowed, because permission scoping is treated as a build obstacle rather than a design decision with an owner.
commercial_value_dimensions: Breach blast radius, financial and reputational risk, governance, resilience and continuity
sources:
  - least privilege - Glossary - CSRC | https://csrc.nist.gov/glossary/term/least_privilege
  - Overview of Microsoft Graph permissions - Microsoft Graph | https://learn.microsoft.com/en-us/graph/permissions-overview
  - OAuth 2.0 Policies - Google for Developers | https://developers.google.com/identity/protocols/oauth2/policies
related:
  - Why Security Controls Get Bypassed by Bad Processes | /patterns/why-security-controls-get-bypassed-by-bad-processes/
  - Why Sensitive Data Travels Through Unnecessary Channels | /patterns/why-sensitive-data-travels-through-unnecessary-channels/
  - When AI agents can act but governance cannot see them | /patterns/when-ai-agents-can-act-but-governance-cannot-see-them/
summary: To clear permission errors before go-live, workflows and integrations are often handed organisation-wide or administrator rights that nobody narrows afterwards, turning a simple task into a high-value target.
layout: plain
---
## Observable condition

A Johannesburg property management company automates the way tenant maintenance requests are handled. When an email arrives in the maintenance mailbox, an automation reads it, creates a job in the job-tracking system, saves attachments to the property's folder and sends the tenant a reference number. During the build, the developer hit permission errors at every step. To get it working before the go-live date, the automation's connection was given full access to every mailbox in the organisation, read and write rights to every file library and an administrator role in the job-tracking system.

The automation has worked well for a year. Nobody has revisited its permissions. Its credentials sit in a configuration file on a shared server, it has no second sign-in step because it is not a person, and its activity is not reviewed. In practice, the most powerful account in the business is a maintenance workflow that only needed one mailbox, one folder and the ability to create jobs.

## Realisation

The realisation is that the permissions an automation receives are usually set by what made the build work, not by what the task requires. Broad access removes errors quickly during development, and once the process runs reliably, there is no trigger to narrow it again. The automation then carries far more power than its job needs, and that power is available to anyone who obtains its credentials or exploits a flaw in its logic.

The principle being missed is a basic one. The NIST glossary definition of [least privilege](https://csrc.nist.gov/glossary/term/least_privilege) describes giving each entity only the minimum resources and permissions it needs to perform its function. Automations are entities in exactly that sense.

**Realisation prompt:** pick your most important automation and write down, in plain words, what it actually needs to read and change. Then compare that with what it has been allowed to do.

## Identification

This is a pattern of automating a process with excessive permissions. The visible symptom is an integration or workflow account with organisation-wide or administrator rights for a task that touches only a small part of the business. The common assumption is that automations are low risk because they follow fixed steps. The structural cause is that permission scoping is treated as a build obstacle to clear rather than a design decision, and nobody owns the job of narrowing access after go-live.

It differs from [why automations should not run on personal credentials](/discovery/why-automations-should-not-run-on-personal-credentials/), which is about the identity an automation uses. An automation can have its own dedicated identity and still be badly over-privileged. It also differs from [when everyone has more system access than their job needs](/patterns/when-everyone-has-more-system-access-than-their-job-needs/), which concerns people; here the account never sleeps, never questions an instruction and is rarely watched.

## Diagnosis

- **Broad access to clear build errors.** When a step fails for lack of rights, the quickest fix is the widest permission available.
- **No post-launch review.** Once the automation works, nobody is asked to reduce its access to what it actually uses.
- **Organisation-wide scopes by default.** Permissions that cover all mailboxes, all files or all users are chosen when a single mailbox or folder would do.
- **Credentials stored loosely.** Secrets and keys sit in configuration files, scripts or shared documents rather than a protected store.
- **No human checks on the account.** Automation accounts are excluded from second sign-in steps and activity reviews because they are "just the system".
- **Scope creep over time.** Each new feature adds permissions, and none are removed when features are retired.

## Commercial impact

The commercial value at stake is resilience, governance, continuity and financial and reputational risk. If an over-privileged automation's credentials are exposed, an attacker inherits everything the automation can do. In the property example, that would mean reading every mailbox and every file library, not just maintenance requests.

Vendor documentation is direct about this. Microsoft's [overview of Microsoft Graph permissions](https://learn.microsoft.com/en-us/graph/permissions-overview) explains that application permissions, used by apps running without a signed-in user, let the app access any data that the permission covers, for example every file in the organisation, and describes granting more privileges than an app needs as poor security practice that increases exposure to unauthorised and unintended access. Google's [OAuth 2.0 policies](https://developers.google.com/identity/protocols/oauth2/policies) likewise require apps to request the smallest set of scopes necessary, to protect client credentials like passwords and to revoke tokens when access is no longer needed.

Errors become larger. A logic bug in an over-privileged automation can change or delete data far beyond its intended area before anyone notices. Recovery takes longer because the scope of possible damage is wide. Clients and auditors who ask how automated access is controlled will find a gap that is hard to explain.

## Common misidentification

The first misreading is that the automation is safe because it only does what it is programmed to do. The risk lies in what someone else could do with its access, or what a bug could do with it.

The second is that narrowing permissions will break the process. Done carefully, with testing, a least-privilege configuration runs the same task with far less exposure.

The third is to treat this as a developer's problem alone. The business decides what the automation is for, so the business must approve what it is allowed to touch.

## Possibility

The possibility is that every automation has a written purpose and a matching, minimal set of permissions, approved by the process owner and reviewed after launch. Organisation-wide and administrator rights become exceptions that need a recorded reason. Credentials live in a protected store, are rotated and are revoked when an automation is retired.

With that discipline in place, automation can expand across the business without each new workflow adding a new high-value target. This belongs to the broader practice of building [AI and automation](/topics/ai-and-automation/) that the business can trust.

## Intervention

List your automations and integrations, including scheduled scripts, low-code flows and connected apps. For each, record what it is meant to do and what permissions it currently holds.

Compare the two. Where an automation holds organisation-wide or administrator rights, identify the narrower permission that would serve the task, such as access to one mailbox or one folder, and test the change in a safe environment before applying it.

Move credentials into a protected secrets store and set a rotation schedule. Make the process owner sign off the permission list. Add a permission review step to the go-live checklist and repeat it whenever the automation changes. When designing new workflows, a [business automation](/services/business-automation/) engagement can build least-privilege access in from the start rather than retrofitting it.

## Practical next actions

1. List every automation and integration and the account or app identity each one uses.
2. Record the permissions each currently holds alongside what its task actually requires.
3. Flag any automation with organisation-wide or administrator rights for urgent review.
4. Narrow permissions one automation at a time, testing each change before going live.
5. Move automation credentials into a protected store and schedule their rotation.
6. Add a permission review to the go-live checklist and to every change request.

## Common questions

### Why would a developer give an automation more access than it needs?

Usually to get past permission errors quickly during the build. Broad access makes the automation work, and once it runs, there is little pressure to go back and narrow it.

### Will reducing permissions break our automations?

It can if done carelessly. Test each change in a safe environment first, narrow one automation at a time and keep the process owner involved so the task still runs as expected.

### Who should approve an automation's permissions?

The owner of the business process the automation serves, with technical advice from whoever builds or supports it. The owner knows what the automation is for and can judge what it should be allowed to touch.

## Diagnostic questions

- Which automations have organisation-wide or administrator access?
- Could you explain, for each automation, why it needs every permission it holds?
- Where are automation credentials stored, and when were they last changed?
- Are automation permissions reviewed after go-live and after each change?
- What could someone do with your most powerful automation's credentials?

## Article summary

Automations are often given broad access to get them working and never narrowed, which can make a simple workflow the most powerful account in the business. Matching each automation's permissions to its actual task, protecting its credentials and reviewing access after every change keeps the benefits of automation without creating a high-value target. If this condition is familiar in your business, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can examine how your automations are permissioned and how Mellorca may be able to help.
