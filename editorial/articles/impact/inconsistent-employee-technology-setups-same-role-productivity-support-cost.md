---
hub: impact
record_id: CPS-213
slug: inconsistent-employee-technology-setups-same-role-productivity-support-cost
title: Same Job, Different Setup: The Cost of Inconsistent Employee Technology
description: Two people in the same role end up with different software, different settings and different access, depending on who set up their laptop and when. The differences generate support calls, training gaps and uneven output.
lead: Two people in the same role end up with different software, different settings and different access, depending on who set up their laptop and when. The differences generate support calls, training gaps and uneven output.
category: Technology Operations
published_date: 2026-12-18
updated_date: 2026-12-18
eyebrow: Technology Operations
commercial_domain: Technology Operations
primary_pain: Employees in the same role receive different software, settings, versions and access depending on who prepared their device and when
primary_cost_mechanism: Repeated support tickets for problems unique to individual setups, slower work and errors from missing tools or wrong versions, training that does not match what staff actually have, and security gaps on devices that missed standard settings
sources:
  - Overview of Windows Autopilot | https://learn.microsoft.com/en-us/autopilot/overview
  - Device security guidance | https://www.ncsc.gov.uk/collection/device-security-guidance
related:
  - No List of Technology Suppliers: The Cost of Scattered Spend and Forgotten Obligations | /impact/no-current-list-technology-suppliers-contracts-fragmented-spend-unmanaged-obligations-cost/
  - Connected but Undocumented: The Cost of Integrations Only One Person Understands | /impact/system-connections-undocumented-maintenance-outages-individual-dependency-cost/
  - When Only Your IT Supplier Knows How Things Work: The Cost of Lock-In | /impact/technology-knowledge-held-only-by-outside-provider-supplier-lock-in-cost/
summary: Two people in the same role end up with different software, different settings and different access, depending on who set up their laptop and when. The differences generate support calls, training gaps and uneven output.
layout: plain
---
## Five sales consultants, five different laptops

A financial advisory firm in Stellenbosch has five consultants doing the same job. One has the full desktop version of the planning software; two use the browser version because nobody installed the desktop app; one has an older version that cannot open files saved by the others. Two have the shared client folder synchronised, three do not. One can print to the office printer; the others email documents to the receptionist. Each setup made sense to whoever prepared that laptop on the day. Together they create a team that cannot work the same way.

None of this is a hardware problem. The laptops may even be identical. The inconsistency is in what was installed, how it was configured and what access was granted.

## How setups drift apart

Inconsistency builds up gradually:

- **Different people prepare devices**, such as an outside provider one year, an office manager the next and a new IT contractor after that.
- **Software is installed on request**, so whoever asked gets it, and whoever did not, does not.
- **Versions diverge** because some devices update automatically and others do not.
- **Access is copied from a colleague** rather than defined for the role, carrying over permissions that were never needed.
- **Personal preferences become settings**, such as default save locations, browser choices and email signatures.

After a few years, no two devices in the business are alike, and nobody has a list of what a correct setup for each role looks like.

## What standardisation tools are designed to do

Modern device management makes consistency the default rather than an effort. Microsoft's [overview of Windows Autopilot](https://learn.microsoft.com/en-us/autopilot/overview) describes how a new or reset device can be transformed into a business-ready state that applies settings and policies and installs apps automatically, with devices assigned to configuration groups based on a profile. After deployment, devices are managed through tools such as Intune. Apple and Google platforms offer comparable approaches. The same principle applies at any scale: define the setup once, then let the system apply it.

The UK National Cyber Security Centre's [device security guidance](https://www.ncsc.gov.uk/collection/device-security-guidance) encourages organisations of all sizes to set device policies and give users clear, actionable advice, and publishes recommended configurations for common operating systems. A consistent baseline is easier to secure because there are fewer unknown variations to check.

## How inconsistency becomes cost

The figures below are illustrative.

### Support tickets that cannot be solved once

When every device is different, every problem is a new investigation. If a 40-person business logs 60 support requests a month and a third are caused by setup differences, such as missing drivers, wrong versions or absent shortcuts, that is 20 requests. At an average of 45 minutes each, including the employee's lost time, and a combined cost of R600 an hour, the business spends about R9,000 a month, or R108,000 a year, on problems that a standard setup would prevent.

### Uneven productivity

Staff without the right tools find slower routes. Emailing files to a colleague to print, rebuilding a template that others have, or retyping data because an integration is missing all add minutes to tasks that should take seconds. Managers often read the difference as a difference in ability.

### Training that does not match reality

Training sessions assume everyone has the same screens and features. When they do not, half the room cannot follow, and the lesson is wasted. The wider pattern is described in [software overload that staff cannot learn](/impact/software-overload-staff-cannot-learn-every-application-training-productivity-cost/).

### Security gaps

Devices that missed the standard encryption, update or administrator settings are the ones most likely to be compromised. The risk of unmanaged administrator rights is covered in [local administrator rights](/impact/local-administrator-rights-unneeded-unmanaged-device-changes-support-security-cost/).

## Why businesses tolerate it

Each difference is small, and each was a reasonable response to a request at the time. No single support call looks like a pattern. Defining standards feels like corporate bureaucracy in a business of 30 people. Meanwhile, new hardware is bought with care while what goes onto it is left to whoever happens to set it up. The related costs of hardware variety and manual preparation appear in [mixed laptop models and accessories](/impact/mixed-laptop-models-and-accessories-support-and-procurement-cost/) and [manual device setup](/impact/manual-device-setup-labour-rework-cost/).

## What better looks like

A business with consistent setups has a short written standard for each role: the applications, versions, shared folders, printers, access groups and security settings that every person in that role receives. The standard is applied automatically through device management, so a new starter's laptop is right on the first day and a replaced laptop is identical to the old one. Requests for extra software go through a simple approval, and if approved for one person in a role, are considered for the whole role. Once a quarter, someone compares actual devices against the standard and fixes drift. The setup for new joiners links naturally to faster onboarding, the subject of [new starters waiting for logins and access](/impact/new-starters-waiting-for-logins-access-setup-cost/).

## The commercial trigger point

Good moments to introduce role standards are a hardware refresh, a move to a new device management platform, a change of IT provider or a hiring wave. Each of these touches many devices at once, so applying a standard costs little extra. Another trigger is a support log that shows the same handful of problems recurring on different machines. If the fix is different for every person, the setups are different too, and the business is paying to solve the same problem repeatedly.

## Practical next actions

1. **Pick one role with several people in it.** Compare their devices side by side: applications, versions, shared folders, printers and access.
2. **Write the standard for that role.** One page is enough, agreed with the role's manager.
3. **Bring every device in that role up to the standard.** Note which support requests disappear over the next month.
4. **Move the standard into device management.** Use your platform's tools so new and reset devices receive it automatically.
5. **Repeat for the next role.** Prioritise roles with the most people or the most support requests.
6. **Review drift quarterly.** Compare devices with the standards and update standards when roles change.

Consistency is not about making everyone's laptop identical for its own sake. It is about making sure people doing the same job have the same tools, so that support, training and security only have to be solved once.
