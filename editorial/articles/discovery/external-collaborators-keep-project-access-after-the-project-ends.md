---
hub: discovery
record_id: DISC-012
slug: external-collaborators-keep-project-access-after-the-project-ends
title: External collaborators keep access to project files after the project ends
description: Client teams, consultants and partners invited into project workspaces rarely get removed at close-out. How to tie outside access to the project lifecycle so it ends when the work does.
lead: Client teams, consultants and partners invited into project workspaces rarely get removed at close-out. How to tie outside access to the project lifecycle so it ends when the work does.
category: Identity & Access Lifecycle
published_date: 2026-12-21
updated_date: 2026-12-21
eyebrow: Identity & Access Lifecycle
problem_domain: Identity & Access Lifecycle
problem_owner: Internal project owner, supported by the head of IT
budget_owner: Managing director or practice director
sources:
  - Govern access for external users in entitlement management - Microsoft Entra ID Governance | https://learn.microsoft.com/en-us/entra/id-governance/entitlement-management-external-users
  - Manage sharing settings for SharePoint and OneDrive in Microsoft 365 - SharePoint in Microsoft 365 | https://learn.microsoft.com/en-us/sharepoint/turn-external-sharing-on-or-off
  - https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013protectionofpersonalinforcorrect.pdf | https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013protectionofpersonalinforcorrect.pdf
related:
  - When HR and IT disagree about whether an employee still works here | /discovery/hr-and-it-disagree-about-whether-an-employee-is-still-active/
  - Staff keep old application access after they change roles | /discovery/staff-keep-old-application-access-after-they-change-roles/
  - Dormant user accounts that stay active long after anyone uses them | /discovery/dormant-user-accounts-stay-active-long-after-use-stops/
summary: Client teams, consultants and partners invited into project workspaces rarely get removed at close-out. How to tie outside access to the project lifecycle so it ends when the work does.
layout: plain
---
An engineering consultancy in Centurion runs a six-month design project with a client, an architect's practice and two specialist subconsultants. To make collaboration easy, the project lead invites everyone into a shared project workspace: a team, a document library and a folder of drawings, cost estimates and the client's site information. The project finishes, the final invoice is paid, and the team moves on. Eighteen months later, a new project lead notices that people from all four outside firms can still open the old workspace, including a subconsultant who has since gone to work for a competitor.

Nobody granted that ongoing access on purpose. The invitations were sent when the project started, and closing the project never included taking them back.

## The problem in plain language

External collaborators are people outside the business who work with it on something specific: a client's team on a joint project, an auditor, a consultant, a design partner, a law firm on a transaction. Modern collaboration tools make it easy to invite them into workspaces, shared folders, chat channels and project tools. That is useful while the work is live.

The trouble is that the end of the work is a business event, not a technical one. A project is closed in the project plan, the invoice system or the client's sign-off, but none of those systems tells the collaboration platform that outside access should end. So the invitations stay. Each project adds a few more external people with access to documents that may include commercial terms, pricing, drawings or personal information.

This is related to, but narrower than, the general build-up of guest accounts across a business. The focus here is the project or engagement as the unit: access granted for a defined piece of work should end when that work ends.

## What the business is actually trying to solve

Project leads, practice managers and heads of IT ask questions such as: how do we remove the client's team when the project closes? Which outside people can still see our old project files? Can we give partners access that ends automatically? The real need is to tie external access to the project's lifecycle, so closing a project closes the door as well.

## Evidence and system mechanism

### Access with an end date built in

Identity platforms now let businesses grant outside access as a package with an expiry. Microsoft's guidance on [governing access for external users in entitlement management](https://learn.microsoft.com/en-us/entra/id-governance/entitlement-management-external-users) describes a policy that sets who from which partner organisations may request access, whether approval is needed, whether access reviews are required and when access expires. It gives the example of an expiry of 180 days, after which all access from that package is removed unless extended. By default, when an external user loses their last such assignment, their guest account is blocked from signing in and later removed after 30 days, which the documentation says prevents the proliferation of unnecessary accounts. These settings are configurable.

The same guidance points out a gap that matters for projects: direct one-off invitations work for small, short projects where you know everyone, but become hard to manage when participants change over time. It also recommends stopping guests from inviting other guests, so that every outside person enters through a governed route.

### Expiry at the file and site level

Collaboration platforms add controls where documents live. Microsoft's documentation on [managing sharing settings for SharePoint and OneDrive](https://learn.microsoft.com/en-us/sharepoint/turn-external-sharing-on-or-off) includes an organisation-wide setting under which guest access to a site or OneDrive expires automatically after a set number of days, and a separate setting requiring people who use a verification code to reauthenticate after a set number of days. It also notes that if external sharing is turned off and later turned back on, guests regain access, so switching sharing off for a while is not the same as removing guests.

Other platforms offer comparable controls under different names. The common principle is that the end of access should be set when access is granted, not left for later.

### The POPIA angle

Project workspaces often hold personal information: client contacts, site staff details, tenant lists, employee records in a due diligence folder. Section 19 of the [Protection of Personal Information Act](https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013protectionofpersonalinforcorrect.pdf) requires a responsible party to take reasonable measures to prevent unlawful access to personal information and to regularly verify that safeguards are working. Outside people who keep access after their purpose has ended are a foreseeable risk that the business should be able to show it manages.

## Why this becomes urgent

Common triggers include a client asking at contract renewal who outside the business can see their information, a former collaborator joining a competitor, a dispute where it matters who could see a document, and a security review that counts external users and finds hundreds. For professional services and project-based businesses, client security questionnaires increasingly ask how third-party access ends.

## Economic consequence

- **Confidentiality exposure.** Commercial terms, designs and client data remain visible to people with no current reason to see them.
- **Client trust.** Being unable to say who can see a client's information weakens the business in renewals and tenders.
- **Clean-up effort.** Removing access years later means working out which outside people are still legitimately involved, which is slow and uncertain.
- **Licence and storage creep.** Old workspaces and guest accounts linger, adding clutter that makes current work harder to govern.

Similar dynamics apply to supplier access, covered in [why supplier access survives after engagements end](/discovery/why-supplier-access-survives-after-engagements-end/), and to individual contractors, covered in [contractor accounts created without a reliable end date](/discovery/contractor-accounts-created-without-a-reliable-end-date/).

## Root cause

The root cause is that the person who invites the collaborator is not responsible for removing them, and the project closure process does not include access. Invitations are made individually by project staff, often outside any IT process, so there is no central list of which outside people belong to which project. Without that link, nobody can act when the project ends.

## Practical intervention

Make the workspace the unit. Create one workspace or group per project for outside collaboration, rather than sharing individual files from personal folders. Name it after the project and give it an internal owner.

Set an end date at creation. Record the expected end of the project, and use expiring access packages, guest expiry settings or a scheduled review to make outside access lapse around that date unless the owner extends it.

Add access to the closure checklist. When a project is closed, the owner removes outside members, archives the workspace and confirms that it is done. Tie this step to the final invoice or client sign-off so it is not forgotten.

Clean up the backlog. List external users across your collaboration tools, match them to projects where possible, and ask project owners to confirm who still needs access. Remove the rest.

## Diagnostic questions

- How many external people can currently open your project workspaces, and how many projects are still live?
- Does your project closure checklist include removing outside access?
- Can project staff invite outside people without any record of which project they belong to?
- Have any former collaborators joined competitors while keeping access?

## What good looks like

Every outside collaborator enters through a project workspace with an internal owner and an expected end date. When the project closes, outside access ends as part of the closure routine, or expires automatically. A report of external users by project can be produced on request, and clients can be told exactly who outside the business can see their information. This sits within broader [security, access control and compliance operations](/topics/security-access-and-compliance/).

## Where Mellorca fits

A [digital systems audit](/services/digital-systems-audit/) can list external users across your collaboration tools, match them to projects and show which ones have outlived their purpose. Mellorca can then help set up project workspaces with owners, expiry settings and a closure step that removes outside access as a matter of routine.

## Practical next actions

1. Export the list of external users across your collaboration and file-sharing tools.
2. Match each external user to a project or engagement and ask the internal owner to confirm current need.
3. Remove outside access to closed projects and archive their workspaces.
4. Turn on guest access expiry or expiring access packages where your platform supports them.
5. Add an access removal step to your project closure checklist, linked to final invoicing or sign-off.
6. Require new outside collaboration to happen in a named project workspace with an owner and end date.

## Common questions

### Will expiring guest access disrupt long-running client relationships?

It should not, if the owner receives a reminder before expiry and can extend access. Long relationships simply get renewed on purpose rather than by default.

### Who should own removing outside access when a project ends?

The internal project owner, because they know who was involved and when the work finished. IT can provide the tools and reports, but the decision belongs to the business.

### Is turning off external sharing enough to remove old collaborators?

No. Microsoft's documentation notes that if sharing is turned off and later turned back on, guests regain access. Old collaborators need to be removed from the workspace itself.

*Method note: this article draws on Microsoft's documentation on entitlement management for external users and SharePoint sharing settings, and on section 19 of the Protection of Personal Information Act. The opening scenario is illustrative. Product references show a design pattern and are not recommendations, and this is general information rather than legal advice.*
