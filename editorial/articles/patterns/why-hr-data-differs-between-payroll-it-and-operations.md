---
hub: patterns
record_id: PAT-189
slug: why-hr-data-differs-between-payroll-it-and-operations
title: Why HR Data Is Different in Payroll, IT and Operations
description: The same employee often has a different title, manager, site or status in each system. Here is why copies of workforce data drift apart and how to give each fact one owner.
lead: The same employee often has a different title, manager, site or status in each system. Here is why copies of workforce data drift apart and how to give each fact one owner.
category: People Operations & Internal Service
published_date: 2026-12-20
updated_date: 2026-12-20
eyebrow: People Operations & Internal Service
pattern_family: People Operations & Internal Service
observable_condition: The same employee appears with different names, titles, managers, sites or status in payroll, the email directory and operational systems, and head counts disagree depending on the source.
primary_identification: Divergent workforce data: no agreed system of record per employee attribute and no flow that carries changes from that record to dependent systems.
commercial_value_dimensions: Administrative capacity, decision quality, access risk and POPIA information quality
sources:
  - What is HR-driven provisioning with Microsoft Entra ID? - Microsoft Entra ID | https://learn.microsoft.com/en-us/entra/identity/app-provisioning/what-is-hr-driven-provisioning
  - Section 16 Quality of information - POPIA | https://popia.co.za/section-16-quality-of-information/
related:
  - Why Internal Service Can Be as Frictional as Customer Service | /patterns/why-internal-service-can-be-as-frictional-as-customer-service/
  - When People Processes Depend on One Person's HR Knowledge | /patterns/when-people-processes-depend-on-one-persons-hr-knowledge/
  - Why does hiring someone create so much internal admin? | /patterns/why-does-hiring-someone-create-so-much-internal-admin/
summary: The same employee often has a different title, manager, site or status in each system. Here is why copies of workforce data drift apart and how to give each fact one owner.
layout: plain
---
## Observable condition

A logistics company in Pietermaritzburg employs about 180 people across a warehouse, a fleet depot and a head office. Ask three systems who works there and you get three different answers.

Payroll lists a warehouse supervisor under her married surname and her old job title. The email directory still shows her previous manager. The shift rostering tool has her at the depot, where she worked two years ago. A driver who resigned in September is no longer on payroll but still appears on the roster and still has a login to the fleet tracking portal. Head count reported to the board differs depending on who prepared it.

Nobody made a single big mistake. Each system was updated by a different person, at a different time, for a different reason.

## Realisation

The realisation is that employee data is not one record but several copies that drift apart. Payroll cares about pay, tax and banking details. IT cares about accounts, groups and licences. Operations cares about sites, shifts and skills. Each team keeps the fields it needs and updates them when it is forced to, usually when something breaks.

The differences are not cosmetic. A wrong manager means approvals go to the wrong person. A wrong site means the roster is planned around someone who is not there. An active login for a former employee is an access risk.

**Realisation prompt:** take five employees who changed role, site or surname in the past year. Check their details in payroll, the email directory and your operational systems. How many match exactly?

## Identification

This is a pattern of divergent workforce data. The visible symptom is employees who look different in each system and head counts that do not agree. The common assumption is that someone was careless with data entry. The structural cause is that there is no agreed system of record for each employee attribute and no flow that carries changes from that record to the systems that depend on it.

It is closely related to [why employee changes trigger work across too many departments](/patterns/why-employee-changes-trigger-work-across-too-many-departments/), which looks at the effort a change creates. This article focuses on why the data itself ends up different and what that means for decisions and risk.

## Diagnosis

- **No owner per field.** Nobody has decided that, for example, HR owns job title and manager, payroll owns banking details and operations owns shift pattern.
- **Changes travel by message.** A promotion is communicated by email or WhatsApp, and each recipient updates their own system if they remember.
- **Different identifiers.** Payroll uses an employee number, IT uses an email address and operations uses a name, so records cannot be matched reliably.
- **Different definitions.** "Active" means paid this month to payroll, has a login to IT and is on the roster to operations.
- **Imports are manual.** Where data does flow, it is through occasional spreadsheet exports and uploads.

## Commercial impact

The commercial value at stake is administrative capacity, decision quality, access risk and compliance.

Capacity is lost reconciling the differences. HR, payroll and IT staff spend time comparing lists and confirming who is right, and managers waste time correcting rosters and approval routes.

Decision quality suffers when head count, cost by site and skills coverage depend on which list is used. Planning a new shift or pricing a contract on the wrong numbers is an expensive mistake.

Access risk grows quietly. Former employees with live logins, or people with access from an old role, are the kind of gap that rarely shows until something goes wrong.

There is a legal dimension too. Section 16 of the Protection of Personal Information Act requires a responsible party to take reasonably practicable steps to ensure personal information is complete, accurate, not misleading and updated where necessary, as set out in the [text of section 16](https://popia.co.za/section-16-quality-of-information/). Several drifting copies of each employee make that harder to show.

## Common misidentification

The usual response is a clean-up project: export everything, compare the lists, fix the differences. It helps for a few weeks, then the copies drift again because the cause has not changed.

Another misreading is that the HR system should simply hold everything. Payroll, IT and operations still need their own systems. The question is which system leads for each field and how changes reach the others.

A third is to treat it as an IT problem. The decisions about who owns which fact, and when a change takes effect, are people-operations decisions.

## Possibility

The possibility is a single agreed source for each employee fact, with changes flowing outward automatically. A promotion, transfer or resignation is captured once, in the system that owns it, and the other systems update from it.

This is now a mainstream design. [Microsoft's overview of HR-driven provisioning](https://learn.microsoft.com/en-us/entra/identity/app-provisioning/what-is-hr-driven-provisioning) describes the HR system as the source of authority for digital identities: hiring creates accounts, updates to name, title or manager flow through to the directory, and terminations disable accounts. It also notes that manual methods such as uploading CSV files are error prone and hard to manage. Similar approaches exist with other HR and identity platforms, and smaller businesses can apply the principle with simpler integrations.

## Intervention

Start with a field ownership table. List the employee attributes that matter, such as legal name, preferred name, employee number, job title, manager, site, cost centre, employment status and start and end dates. For each, name the system of record and the team that owns it.

Agree a common identifier, usually the employee number, and add it to every system that holds employee data. That alone makes reconciliation possible.

Then decide how changes flow. Some can be automated through connectors or provisioning; others may begin as a single change form that notifies every system owner. The goal is that one event updates every copy. An [integration and implementation](/services/systems-implementation-integration/) project can connect the systems once the ownership rules are clear.

## Practical next actions

1. Compare five recently changed employees across payroll, the directory and operational systems and note every difference.
2. Build a table of employee fields with one system of record and one owning team for each.
3. Add the employee number to every system that stores employee data.
4. Agree a shared definition of an active employee and of the effective date of a change.
5. Route all joiner, mover and leaver events through one form or system that notifies or updates the others.
6. Run a monthly comparison of active employees across systems until differences stop appearing.

## Common questions

### Which system should be the source of truth for employee data?

Usually the HR or payroll system for core employment facts such as name, role, manager and status. Other systems can still own their own fields, such as login names or shift patterns, as long as the ownership is written down.

### Do we need expensive software to fix this?

Not necessarily. The ownership table, a common employee number and a single change process deliver much of the value. Automation then makes the flow faster and more reliable.

### Why does this matter for POPIA?

The Act expects reasonably practicable steps to keep personal information accurate and up to date. Several unsynchronised copies of each employee make that harder to achieve and to demonstrate.

## Diagnostic questions

- Do payroll, IT and operations report the same number of active employees today?
- When a manager changes, which systems are updated and who updates them?
- Is there a common identifier that links an employee across every system?
- How quickly are logins removed after a resignation is processed in payroll?

## Bottom line

HR data differs between payroll, IT and operations because each team keeps its own copy and updates it on its own schedule. The cure is not a periodic clean-up but clear ownership of each fact, a shared identifier and a change process that updates every system from one source.

## Article summary

If your systems disagree about who works for you, where they work and who they report to, the issue is how employee changes flow, not the diligence of your staff. Fixing that flow protects decisions, access and compliance at once. This connects to our wider writing on [integration and disconnected systems](/topics/integration-and-disconnected-systems/). If the condition is familiar, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can examine where your employee data diverges and how Mellorca may be able to help.
