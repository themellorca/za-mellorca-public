---
hub: discovery
record_id: DISC-011
slug: new-branch-openings-trigger-a-surge-of-manual-account-setup
title: Every new office or branch triggers a surge of manual account setup
description: A new site means twenty accounts on one Monday, typed by hand from a spreadsheet. How to let role and location drive access so the next opening is a data task, not an IT project.
lead: A new site means twenty accounts on one Monday, typed by hand from a spreadsheet. How to let role and location drive access so the next opening is a data task, not an IT project.
category: Identity & Access Lifecycle
published_date: 2026-12-21
updated_date: 2026-12-21
eyebrow: Identity & Access Lifecycle
problem_domain: Identity & Access Lifecycle
problem_owner: Head of IT, with HR owning role and location data
budget_owner: COO or managing director
sources:
  - What is HR-driven provisioning with Microsoft Entra ID? - Microsoft Entra ID | https://learn.microsoft.com/en-us/entra/identity/app-provisioning/what-is-hr-driven-provisioning
  - Manage rules for dynamic membership groups in Microsoft Entra ID - Microsoft Entra ID | https://learn.microsoft.com/en-us/entra/identity/users/groups-dynamic-membership
  - https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf | https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf
related:
  - Contractor accounts are created without a reliable end date | /discovery/contractor-accounts-created-without-a-reliable-end-date/
  - Leavers keep their accounts when offboarding is a manual checklist | /discovery/leavers-keep-their-accounts-when-offboarding-is-a-manual-checklist/
  - Staff keep old application access after they change roles | /discovery/staff-keep-old-application-access-after-they-change-roles/
summary: A new site means twenty accounts on one Monday, typed by hand from a spreadsheet. How to let role and location drive access so the next opening is a data task, not an IT project.
layout: plain
---
A retail group based in Johannesburg opens its first branch in Gqeberha. Twenty-two people start on the same Monday: a branch manager, a stock controller, cashiers, sales staff and a driver. The IT team of three spends the previous week creating accounts by hand. Each person needs an email address, a login for the point-of-sale system, access to the stock system, the right shared folders, the branch distribution list, a printer, and for some, the courier portal and the accounting package. Names are typed from a spreadsheet HR emailed across. On opening day, four people cannot log in, two have been given the head office finance folders by mistake because their accounts were copied from the wrong template, and the branch distribution list is missing half the team.

The next branch opens three months later, and the same scramble happens again.

## The problem in plain language

Most businesses can cope with new starters arriving one or two at a time. A new office, branch, depot or acquired site changes that. Suddenly ten, twenty or fifty accounts must be ready on the same day, each with access that depends on the location as well as the job. The manual process that works for single starters becomes a week of overtime, and its errors multiply with the volume.

The manual surge is a symptom. The underlying issue is that access depends on a person remembering, for each account, which groups, applications and resources belong to a given role at a given location. Nothing in the systems knows that a stock controller in the new branch should automatically get the same access as stock controllers elsewhere, plus the branch's own folders and printers.

## What the business is actually trying to solve

Heads of IT and operations directors put it practically. How do we get a whole branch set up before opening day without IT working through the weekend? Why does every new site go wrong in the same way? How do we stop copying accounts from the wrong person? The real need is for location and role to drive access automatically, so a new site becomes a data entry task in the HR system rather than a project for IT.

## Evidence and system mechanism

### Let the HR record start the process

Identity platforms are built to take new people from the HR system. Microsoft's explanation of [HR-driven provisioning](https://learn.microsoft.com/en-us/entra/identity/app-provisioning/what-is-hr-driven-provisioning) describes the HR system becoming the source of authority for digital identities: when a new employee is created there, the creation triggers a user account in the directory, and updates to fields such as name, title or manager flow through automatically. It notes that IT teams historically relied on manual methods such as CSV uploads or custom scripts, and calls these error prone, insecure and hard to manage. For businesses without a supported cloud HR system, it describes API-driven inbound provisioning that can take exports from other HR systems, including flat files and CSV, and apply rule-based attribute mapping.

### Let attributes decide membership

Once accounts carry accurate attributes, access can follow them. Microsoft's documentation on [rules for dynamic membership groups](https://learn.microsoft.com/en-us/entra/identity/users/groups-dynamic-membership) explains that a group can be filled automatically by a rule based on user attributes. When an attribute changes, the rules are re-evaluated and the user is added to or removed from groups. The attributes available include department, job title, city, office name and company name. A rule such as office equals the new branch, combined with department equals stores, can place every stock controller in the right group without anyone adding them by hand.

The documentation also includes a warning worth taking seriously: the security of a rule-driven group is only as strong as the control over who can edit the attributes it uses. If staff can change their own office or department fields, they can change their own access. Dynamic groups also carry a licensing requirement on that platform, so check costs before designing around them.

### Define what each account type should get

NIST's [Security and Privacy Controls for Information Systems and Organizations (SP 800-53 Revision 5)](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf) asks organisations, in its account management control, to define prerequisites and criteria for group and role membership and to specify authorised users, group memberships and access for each account. Its enhancement on automated account management describes using automated mechanisms to create, modify and disable accounts and to notify account managers. In practice this means writing down, before the branch opens, what a cashier, a stock controller or a branch manager at any location should receive.

## Why this becomes urgent

The trigger is growth: a new branch, a second warehouse, an acquisition or a regional office. The first site is often handled with heroics. By the second or third, the cost of the manual approach is obvious, and errors on opening day are visible to customers. Load shedding, connectivity delays at a new site and late HR paperwork all compress the window further.

## Economic consequence

- **Lost trading time.** Staff who cannot log in on opening day cannot sell, receive stock or serve customers.
- **IT overtime and diversion.** A small team spends days on repetitive setup instead of other work.
- **Over-access.** Accounts copied from the wrong template give branch staff access to head office data they do not need.
- **Clean-up later.** Errors made under pressure surface months later as audit findings or support tickets.

The labour side of slow setup is covered in [the payroll cost of new starters waiting for logins](/impact/new-starters-waiting-for-logins-access-setup-cost/), and the wider risk of growth on weak processes in [new branches copying inconsistent processes](/impact/opening-new-branches-copying-inconsistent-processes-scaling-bad-operations-cost/).

## Root cause

The root cause is that access is assigned person by person rather than derived from role and location. Location is rarely captured consistently in the HR record, so even where automation exists, it has nothing reliable to act on. And the definition of what each role at each type of site should receive lives in IT staff's heads or in old accounts that are copied, carrying their mistakes forward.

## Practical intervention

Standardise location and role data first. Agree a fixed list of site names and job titles in the HR system and make the location field mandatory for every employee.

Build a site template. Define the standard access for each role, separating what is common across sites from what is specific to a site, such as branch folders, printers and distribution lists.

Connect HR to the directory. Use your identity platform's HR provisioning, or a scheduled import from the HR export, so new people appear as accounts with the right attributes.

Drive groups from attributes. Use rule-based groups, or a scripted equivalent, so that role and location place people into the right groups and applications automatically. Lock down who can edit those attributes.

Rehearse before opening. Load the new branch's staff into HR at least a week ahead, check the accounts and access that result, and fix the template rather than the individual accounts. For the everyday version of this problem, see [why new employees wait days for system access](/discovery/why-new-employees-wait-for-system-access/).

## Diagnostic questions

- How many hours did IT spend setting up accounts for your last new site?
- Is every employee's location recorded in the HR system using a consistent list?
- Can you write down the standard access for a cashier or stock controller at any branch?
- How often are new accounts created by copying an existing person's account?

## What good looks like

Opening a site means adding its name to the location list, setting up its shared resources once, and loading staff into HR. Accounts and access follow automatically from role and location, and IT spends its time checking a sample rather than typing. Opening day starts with everyone able to log in, and the next site is easier than the last. This connects to broader work on [systems strategy and scaling operations](/topics/systems-strategy-and-growth/).

## Where Mellorca fits

Mellorca can define role and site templates with your HR and operations teams, connect your HR system to your directory, and build the rules that turn role and location into access. Through [business automation and AI workflows](/services/business-automation-ai-workflows/), we set up the provisioning so that the next site opening is a data task rather than an IT project.

## Practical next actions

1. Agree a fixed list of site names and job titles, and make location mandatory in the HR system.
2. Write down the standard access for your five most common roles, split into company-wide and site-specific items.
3. Connect the HR system to your directory through native provisioning or a scheduled import.
4. Create rule-based groups for each role and site, and restrict who can edit the attributes they use.
5. Load the next site's staff at least a week before opening and test the resulting access.
6. After each opening, record what went wrong and update the template rather than individual accounts.

## Common questions

### Do we need an expensive HR system to automate account setup?

No. Many identity platforms can take a regular export or file from a simpler HR or payroll system. What matters most is that the export contains consistent role and location data.

### What about applications that are not connected to our directory?

Those still need a step, but it can be a task created automatically for the application owner when a new person appears, with the role and location already filled in. Over time, connect the most-used ones.

### Can rule-based groups give someone the wrong access?

Yes, if the data feeding them is wrong or editable by the wrong people. That is why location and role values should come from HR and be locked against self-service changes.

*Method note: this article draws on Microsoft's documentation on HR-driven provisioning and dynamic membership groups and on NIST SP 800-53 Revision 5. The opening scenario is illustrative. Product references show a design pattern and are not recommendations, and licensing should be confirmed with your provider.*
