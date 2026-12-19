---
hub: impact
record_id: CPS-146
slug: sensitive-files-open-to-everyone-unmanaged-permissions-overexposure-privacy-cost
title: Sensitive files open to everyone: The cost of permissions nobody manages
description: Payroll sheets, ID copies and client contracts often sit in folders the whole company can open, because tightening permissions feels like too much work. The exposure stays invisible until a leak, a departing employee or an AI assistant surfaces it.
lead: Payroll sheets, ID copies and client contracts often sit in folders the whole company can open, because tightening permissions feels like too much work. The exposure stays invisible until a leak, a departing employee or an AI assistant surfaces it.
category: Information Security
published_date: 2026-12-19
updated_date: 2026-12-19
eyebrow: Information Security
commercial_domain: Information Security
primary_pain: Sensitive files and folders stay open to the whole company, or to anyone with a link, because setting and maintaining proper permissions feels too difficult
primary_cost_mechanism: Privacy breach response and notification work, regulatory exposure, internal disclosure of pay and personal data, leaked client and pricing information, and higher clean-up effort when access is finally restricted
sources:
  - Section 19 Security measures on integrity and confidentiality of personal information - POPIA | https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/
  - Manage sharing settings for SharePoint and OneDrive in Microsoft 365 - SharePoint in Microsoft 365 | https://learn.microsoft.com/en-us/sharepoint/turn-external-sharing-on-or-off
related:
  - Suppliers With Broad System Access: The Cost When One of Them Is Breached | /impact/third-party-suppliers-broad-access-business-systems-supplier-security-exposure-cost/
  - Unapproved Apps on Work Devices: The Security and Support Cost of Free Software | /impact/employees-installing-unapproved-applications-work-devices-uncontrolled-software-security-support-cost/
  - Remote Access Without Strong Controls: The Risk of Exposing Internal Systems | /impact/remote-access-tools-without-strong-security-controls-exposed-internal-systems-financial-risk/
summary: Payroll sheets, ID copies and client contracts often sit in folders the whole company can open, because tightening permissions feels like too much work. The exposure stays invisible until a leak, a departing employee or an AI assistant surfaces it.
layout: plain
---
## The folder everybody can open

A Durban logistics firm moved its files to the cloud three years ago. To get people working quickly, the IT contractor gave every employee access to the main company drive. Inside it, over time, appeared a folder of scanned identity documents for drivers, a spreadsheet of salaries and bank details, signed client contracts with rate schedules, and a disciplinary file. Nobody chose to make these visible to forty people. They simply landed where everything else lived.

The problem surfaced when a new administrator searched for a delivery template and found a colleague's payslip instead. Within a week, salary figures were being discussed in the warehouse. The owner then asked a harder question: if a junior clerk can open this, who else can, and what has already been copied?

## Why broad access becomes the default

Few businesses decide to expose sensitive files. They drift there for understandable reasons:

- **Speed at setup.** Giving everyone access to one big shared drive avoids complaints in the first week.
- **Fear of blocking work.** Managers worry that restricted folders will lead to staff being locked out at the wrong moment.
- **Convenient links.** Staff share a folder with a client or accountant using a link that anyone can open, and the link never expires.
- **No owner.** Nobody is named as responsible for who can see payroll, HR or client files, so nobody reviews it.
- **Complexity.** Inherited permissions, broken inheritance and old guest accounts make the real picture hard to read, so it is left alone.

The result is a file system where the most sensitive information is protected by nothing more than the hope that people will not look.

## What the law expects

Section 19 of the [Protection of Personal Information Act](https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/) requires a responsible party to take appropriate, reasonable technical and organisational measures to prevent unlawful access to personal information. It also expects the business to identify foreseeable internal and external risks, maintain safeguards against them, check regularly that those safeguards work, and update them as risks change. A drive where any staff member can browse identity documents and salary data is difficult to describe as a reasonable safeguard, particularly when restricting it would take hours rather than months.

Internal exposure matters as much as external. The Act is concerned with unlawful access, and a staff member opening HR files they have no reason to see is still access that the business failed to prevent.

## How the tools make overexposure easy

Modern file platforms give administrators fine control, but the defaults and the habits of users tend towards openness. Microsoft's documentation on [sharing settings for SharePoint and OneDrive](https://learn.microsoft.com/en-us/sharepoint/turn-external-sharing-on-or-off) describes several levels, from links that anyone can open without signing in, through sharing with verified guests, to internal-only sharing. It notes that with anonymous links, forwarded links work for anyone and the business cannot track who has access or who has opened the file. The same page explains that administrators can force anonymous links to expire, restrict them to view-only, set guest access to expire automatically and change the default link type staff see when they click share.

In many smaller businesses none of these settings has ever been opened. The platform is running on whatever was chosen on day one.

## How overexposure turns into cost

The examples below are illustrative.

### Breach response and notification

If a folder of client personal information is found to have been reachable by an anonymous link that circulated by email, the business must work out what was exposed, to whom and for how long. That usually means paying an IT provider or specialist for log review, and taking legal advice on whether the Information Regulator and affected people must be notified. A modest investigation of this kind can easily consume R40,000 to R120,000 in outside fees and internal time before any claim or complaint is considered.

### Internal disclosure

When pay, disciplinary or medical information becomes known inside the business, the cost shows up as grievances, resignations and management time. Replacing one experienced employee who leaves over a salary disclosure can cost several months of their salary once recruitment and lost output are counted.

### Leaked commercial information

Rate cards, margins and client contracts are valuable to competitors. A salesperson who leaves with a copy of every client agreement because they could open the folder does not need to break any system to do damage.

### Clean-up debt

The longer broad access remains, the more files accumulate, the more links are created and the more guest accounts exist. Restricting permissions after five years is a project. Restricting them after five months is an afternoon.

### New tools inherit the exposure

AI assistants and enterprise search find whatever a user is permitted to open. If permissions are too broad, these tools surface sensitive content on request. This is covered further in [AI tools reaching more business data than needed](/impact/ai-access-more-business-data-than-needed-oversharing-overexposure-financial-risk/).

## Why the problem survives

Nobody experiences a cost on the days the exposure goes unnoticed. The work of fixing it lands on a busy person, and the benefit is invisible. Meanwhile, access tends to grow rather than shrink: staff are added to groups when they need something and never removed. The same pattern appears at system level in [employees holding more access than their job requires](/impact/employees-more-system-access-than-job-requires-excess-permissions-cost/) and in [uncontrolled system access](/impact/uncontrolled-system-access-financial-risk/). Where files are scattered across personal folders and inboxes as well, as described in [business data scattered across email and personal folders](/impact/business-data-scattered-email-spreadsheets-applications-personal-folders-fragmented-information-cost/), the business cannot even say where its sensitive information is.

## The commercial trigger point

The trigger is usually one of four events: an employee sees something they should not, a client asks how their personal information is protected, a departing staff member is suspected of copying files, or the business prepares to switch on an AI assistant across its documents. Each forces the same question, and the honest answer is often that nobody knows who can see what.

## What better looks like

In a well-run business, sensitive information lives in a small number of clearly named locations: HR, payroll, finance, client contracts. Each has a named owner who decides who has access, and access is given to groups that match roles rather than to individuals one by one. Everyone else can still use the general company drive freely. Links to outside parties default to specific people, anonymous links expire automatically, and guest access lapses unless renewed. Once a quarter, each owner looks at the membership list for their area and removes anyone who no longer needs it. This is not a heavy process. It is a few minutes per area, and it changes the exposure from everyone to the handful of people who actually need the information.

## Practical next actions

1. **List your sensitive categories.** Write down where payroll, HR, identity documents, client contracts and financial records are stored today.
2. **Move them into restricted locations.** Create separate sites or folders for each category with access limited to a named group.
3. **Name an owner for each location.** Make one person responsible for approving and reviewing access.
4. **Change the default sharing link.** Set new links to specific people or internal-only, and require anonymous links to expire.
5. **Set guest expiry.** Make outside access lapse automatically after a set number of days unless the owner renews it.
6. **Run a quarterly access review.** Ask each owner to confirm group membership and remove anyone who has changed role or left.
7. **Check before switching on AI search.** Fix permissions on sensitive areas before giving staff tools that can find anything they are allowed to open.

Broad file access feels free because its cost arrives all at once and later. Narrowing it around the few areas that genuinely matter is one of the cheapest risk reductions a growing business can make.
