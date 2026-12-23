---
hub: patterns
record_id: PAT-264
slug: when-spreadsheet-access-becomes-a-governance-problem
title: When Spreadsheet Access Becomes a Governance Problem
description: A workbook full of personal and financial data has been shared by link, copied and forwarded for years. Nobody can say who can open it today, and sheet passwords give false comfort.
lead: A workbook full of personal and financial data has been shared by link, copied and forwarded for years. Nobody can say who can open it today, and sheet passwords give false comfort.
category: Spreadsheet Dependency & Shadow Operations
published_date: 2026-12-23
updated_date: 2026-12-23
eyebrow: Spreadsheet Dependency & Shadow Operations
pattern_family: Spreadsheet Dependency & Shadow Operations
observable_condition: A spreadsheet holding personal and financial data has been shared by links, copies and individual shares for years, and nobody can say who can open it today.
primary_identification: Access governance by accident: access to sensitive workbooks is granted one share at a time with no owner, no review and no link to roles, while sheet protection is mistaken for security.
commercial_value_dimensions: Privacy and compliance risk, data accuracy, continuity and controlled growth
sources:
  - Protection and security in Excel - Microsoft Support | https://support.microsoft.com/en-us/excel/protection-and-security-in-excel
  - Share files and folders in Microsoft OneDrive - Microsoft Support | https://support.microsoft.com/en-us/office/share-onedrive-files-and-folders-9fcc2f7d-de0c-4cec-93b0-a82024800c07
  - Understanding permission levels in SharePoint - SharePoint in Microsoft 365 | https://learn.microsoft.com/en-us/sharepoint/understanding-permission-levels
  - Section 19 Security measures on integrity and confidentiality of personal information - POPIA | https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/
related:
  - When Shared Spreadsheets Become Informal Databases | /patterns/when-shared-spreadsheets-become-informal-databases/
  - When the Real Problem Is the Process Behind the Spreadsheet | /patterns/when-the-real-problem-is-the-process-behind-the-spreadsheet/
  - When Data Is Structured for Reporting Instead of Operations | /patterns/when-data-is-structured-for-reporting-instead-of-operations/
summary: A workbook full of personal and financial data has been shared by link, copied and forwarded for years. Nobody can say who can open it today, and sheet passwords give false comfort.
layout: plain
---
## Observable condition

A Pretoria property management company with about sixty staff keeps its tenant register in one workbook. It holds names, ID numbers, contact details, lease dates, deposit amounts and arrears notes for several hundred units. Leasing agents need it to check availability, the debtors clerk needs it to chase arrears, and the maintenance coordinator needs it for tenant phone numbers.

Over three years the file has been shared many times. Someone sent an edit link to a contractor who was helping with a rent review. A former leasing agent still has it in her personal OneDrive because she once saved a copy there. Two sheets are password protected because they hold bank details, and the finance manager believes that keeps them safe. When an auditor asks who can open the register today, nobody can answer with confidence.

## Realisation

The realisation is that access to an important spreadsheet is rarely decided. It accumulates. Every share, forward, download and copy adds a person or a place that can see the data, and almost nothing removes them. The file looks like a single document on a shared drive, but in practice it is a collection of permissions, links and copies that nobody has ever reviewed as a whole.

That matters most when the workbook holds personal or financial information, because the business remains responsible for it wherever the copies have gone.

**Realisation prompt:** choose the spreadsheet that holds the most sensitive data in your business. Open its sharing settings and list every person and link that can reach it. Then ask how many copies exist outside that file.

## Identification

This is a pattern of access governance by accident. The visible symptom is a valuable workbook whose list of viewers and editors nobody can state. The common assumption is that a password on a sheet, or the fact that the file sits on the company drive, means it is controlled. The structural cause is that access to the data is managed one share at a time by whoever happens to own the file, with no owner, no review and no link between a person's role and what they can open.

It sits close to [when everyone has more system access than their job needs](/patterns/when-everyone-has-more-system-access-than-their-job-needs/), which looks at business applications. This pattern is about the spreadsheets beside those applications, where the same data often ends up with far weaker control.

## Diagnosis

- **Protection is mistaken for security.** Microsoft is explicit in its guidance on [protection and security in Excel](https://support.microsoft.com/en-us/excel/protection-and-security-in-excel) that worksheet level protection is not intended as a security feature; it stops people changing locked cells. It does not decide who can open the file.
- **Links travel further than intended.** Microsoft's page on [sharing OneDrive files and folders](https://support.microsoft.com/en-us/office/share-onedrive-files-and-folders-9fcc2f7d-de0c-4cec-93b0-a82024800c07) explains that an Anyone link lets anyone with the link open the item without signing in, including people it is forwarded to, and that a person keeps the highest permission they hold from any source.
- **Sharing quietly breaks inheritance.** SharePoint documentation on [permission levels](https://learn.microsoft.com/en-us/sharepoint/understanding-permission-levels) notes that when a user shares a document with someone who does not have access, SharePoint automatically stops permission inheritance on that document. The file then has its own access list, separate from the folder everyone thinks governs it.
- **Copies escape every control.** Downloads, email attachments and personal drive copies carry the data with none of the original's permissions.
- **Nobody owns the data.** The person who created the file controls sharing, but nobody is accountable for whether the access list still matches who needs it.

## Commercial impact

The commercial value at stake is risk, continuity, accuracy and the ability to scale without losing control.

The legal exposure is real for any workbook holding personal information. Section 19 of the Protection of Personal Information Act, as published on [popia.co.za](https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/), requires a responsible party to secure the integrity and confidentiality of personal information through appropriate, reasonable technical and organisational measures, to identify foreseeable risks, and to verify that safeguards are effective. A tenant register that former staff and contractors can still open is hard to defend against that standard.

Accuracy suffers as well. When editors include people who no longer work on the data, changes appear that nobody can explain. Continuity suffers when the only person who knows how the file is shared leaves. And as the business grows, each new staff member is granted access by forwarding a link, so the problem scales with headcount.

## Common misidentification

The first misreading is that the answer is a stronger password. A password on opening the file helps, but passwords are shared as freely as links and cannot be revoked for one person.

The second is to treat this as an IT problem alone. IT can tighten defaults, but only the business can say who should see tenant ID numbers and why.

The third is to ban sharing outright. People share because they need the data to work. Without a better route, they will email attachments instead, which is harder to control.

## Possibility

The possibility is that access to important spreadsheets becomes a deliberate decision with an owner. Each sensitive workbook has a named data owner. Access is granted to groups that match roles rather than to individuals by link. Sensitive columns, such as ID and bank numbers, are moved out of the general file into a place only finance can open. The access list is reviewed on a schedule and whenever someone changes role or leaves.

For many businesses, this is also the moment to ask whether a register that several teams depend on belongs in a spreadsheet at all, or in a list or system that can show each role only what it needs.

## Intervention

Start with an inventory of the handful of spreadsheets that hold personal, financial or commercially sensitive data. For each one, record the owner, what it contains and every person, group and link with access.

Remove Anyone links and edit access that no longer has a purpose. Replace individual shares with a small number of role-based groups on the folder or site, so that access follows the role. Where the file must reach outsiders, use links to specific people with an expiry date.

Split the workbook so that the most sensitive fields sit in a separate, tightly held file or system, and the widely used part no longer needs to contain them. Agree with staff where copies may and may not be kept.

Finally, link spreadsheet access to joiner, mover and leaver steps, so that someone checks these files when a person's role changes.

## Practical next actions

1. List the five spreadsheets that hold the most sensitive data and name an owner for each.
2. Export or screenshot the current access list for each file, including links.
3. Remove Anyone links, former staff and contractors whose work has ended.
4. Move access to role-based groups rather than individual shares.
5. Separate ID numbers, bank details and similar fields from the general working file.
6. Add a spreadsheet access check to your leaver and role-change steps, and review each file quarterly.

## Common questions

### Is a password on a worksheet enough to protect sensitive data?

No. Sheet protection controls what people can change, not who can open the file or copy its contents. Decide who may open the file and control that through sharing and storage settings.

### Who should own access to a shared spreadsheet?

The manager responsible for the data it contains, not necessarily the person who built it. IT can set safe defaults, but the business owner decides who needs access and why.

### How often should spreadsheet access be reviewed?

Review sensitive files on a regular schedule, such as quarterly, and whenever someone joins, changes role or leaves. Event-driven checks catch most of the access that would otherwise linger.

## Diagnostic questions

- Can you list everyone who can open your most sensitive spreadsheet today?
- How many of its sharing links work for people outside the business?
- Do former staff or contractors still have access to any workbook with personal information?
- Are bank or ID numbers stored in files that many people use for other purposes?
- Who would notice if a new person were given access to that file tomorrow?

## Bottom line

A spreadsheet's access list is a record of every convenient share ever made. Unless someone owns it and reviews it, it drifts away from who actually needs the data. Giving sensitive workbooks an owner, role-based access and a separate home for the most sensitive fields turns an accidental exposure into a managed one.

## Article summary

If you cannot say who can open your most important spreadsheets, access has grown by accident rather than design. That creates privacy, accuracy and continuity risk that grows with every new hire. Our pages on [security, access and compliance](/topics/security-access-and-compliance/) and our [digital systems audit](/services/digital-systems-audit/) explain how we help businesses find and close these gaps. If this sounds familiar, [explore our solutions](/solutions/) or [start a conversation](/contact/) about where your sensitive spreadsheets sit.
