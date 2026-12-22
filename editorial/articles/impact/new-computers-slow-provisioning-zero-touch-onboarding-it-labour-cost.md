---
hub: impact
record_id: CPS-220
slug: new-computers-slow-provisioning-zero-touch-onboarding-it-labour-cost
title: Days Before a New Laptop Is Ready: The Cost of Slow Device Provisioning
description: A new laptop arrives on Monday and the employee cannot do real work until Thursday. Slow, hands-on preparation ties up technical staff and turns the first days of every new hire into paid waiting.
lead: A new laptop arrives on Monday and the employee cannot do real work until Thursday. Slow, hands-on preparation ties up technical staff and turns the first days of every new hire into paid waiting.
category: Technology Operations
published_date: 2026-12-21
updated_date: 2026-12-21
eyebrow: Technology Operations
commercial_domain: Technology Operations
primary_pain: New and reassigned computers take hours of hands-on work and several days of elapsed time before an employee can use them productively
primary_cost_mechanism: Technician hours spent installing and configuring each device, new employees paid while unable to work, delayed client work and revenue from new hires, and repeated effort every time a device is replaced or reassigned
sources:
  - Overview of Windows Autopilot | https://learn.microsoft.com/en-us/autopilot/overview
  - What is Microsoft Intune? - Microsoft Intune | https://learn.microsoft.com/en-us/intune/intune-service/fundamentals/what-is-intune
related:
  - Supporting Laptops by Phone and Courier: The Cost of No Remote Management | /impact/no-remote-device-management-distributed-employees-manual-support-cost/
  - IT Support Fixing the Same Device Problems Every Month: The Cost of Recurring Incidents | /impact/it-support-fixing-same-device-problems-repeatedly-recurring-incidents-cost/
  - Invisible IT Friction: The Cost of Not Measuring Employee Downtime | /impact/employee-downtime-from-it-problems-not-measured-invisible-friction-cost/
summary: A new laptop arrives on Monday and the employee cannot do real work until Thursday. Slow, hands-on preparation ties up technical staff and turns the first days of every new hire into paid waiting.
layout: plain
---
## Three days to a working laptop

A growing accounting practice in Bloemfontein hires two new clerks for the start of tax season. The laptops are ordered a week ahead and delivered on time. Then the part-time IT technician, who visits on Tuesdays and Fridays, has to unbox them, install the accounting software, connect them to the file server, set up email, map the printer, install the practice management system and apply updates. Each laptop takes about four hours of hands-on work, spread over two visits because an update failed. The clerks spend their first three days shadowing colleagues and reading policies. In tax season, that is three days of billable capacity the practice was counting on.

Nobody in the story did anything wrong. The process itself is the problem: every computer is built by hand, one at a time, by someone who is only on site part of the week.

## Where the time goes

Hand-built preparation usually follows the same sequence:

- Unboxing and removing unwanted pre-installed software.
- Installing operating system updates, often with several restarts.
- Joining the device to the business network or directory.
- Installing each business application, sometimes from files on a shared drive.
- Configuring email, file access, printers and security settings.
- Copying data or settings from an old device, if there is one.

Each step is simple. Together they take several hours of technical attention, and the elapsed time is longer because steps wait for downloads, restarts and the technician's next visit. Errors in this manual sequence, covered in [manual device setup](/impact/manual-device-setup-labour-rework-cost/), add rework on top.

## What modern provisioning does differently

The alternative is to describe the setup once and let the device apply it itself. Microsoft's [overview of Windows Autopilot](https://learn.microsoft.com/en-us/autopilot/overview) explains that, instead of re-imaging each machine, the Windows installation that comes from the manufacturer can be transformed into a business-ready state that applies settings and policies and installs apps. From the user's side, the only interaction needed is to connect to a network and sign in. The same documentation describes Autopilot Reset, which returns an existing device to a business-ready state for a new user, useful when laptops are passed on.

That approach depends on a device management service. Microsoft's [Intune documentation](https://learn.microsoft.com/en-us/intune/intune-service/fundamentals/what-is-intune) describes a cloud-based service for enrolling, configuring, securing and updating devices and deploying apps, with no on-premises infrastructure required. Apple and Google platforms offer comparable zero-touch enrolment. The common principle is that a laptop can be shipped directly to an employee, even one working remotely, and configure itself on first sign-in.

## How slow provisioning becomes cost

The figures below are illustrative.

### Technician labour

If a business prepares 30 devices a year, including new hires, replacements and reassignments, at four hours each and an outsourced rate of R650 an hour, that is R78,000 a year in setup labour. With automated provisioning, hands-on time per device might fall to under an hour for unboxing, checking and handover.

### New-hire waiting time

A new employee earning R30,000 a month who waits two and a half days for a usable computer costs around R3,500 in paid time with little output. Across 15 hires a year, that is more than R50,000, before counting the colleagues who look after them while they wait. The related access problems are described in [new starters waiting for logins and access](/impact/new-starters-waiting-for-logins-access-setup-cost/).

### Delayed revenue

In fee-earning or sales roles, the first productive day is when the new hire starts to pay for themselves. Each day of delay pushes that point back.

### Replacement downtime

When an existing laptop fails, the employee is out of action until a replacement is built. If that takes two days, the cost of a hardware fault is mostly the lost work, not the hardware. This connects to the broader problem of [new employees without equipment](/impact/new-employees-without-equipment-onboarding-cost/).

## Why businesses keep building by hand

Manual preparation is familiar, and it works, eventually. The technician knows the steps. Device management feels like something for large companies, and the licences look like an extra cost while the technician's hours are buried in a monthly invoice. Many businesses also already own the necessary licences as part of their productivity subscriptions but have never configured them.

## The commercial trigger point

Natural moments to change include a hiring wave, a planned laptop refresh, a move to remote or hybrid work, or a change of IT provider. Another is the realisation that a new hire's first week is consistently lost. If the business hires more than a handful of people a year, the setup effort to automate provisioning is usually recovered quickly.

## What better looks like

In a business with modern provisioning, laptops are ordered from a supplier who registers them for automatic enrolment. Each device ships sealed, to the office or the employee's home. On first sign-in it joins the business directory, installs the standard applications for the role, applies security settings and connects to files and email. The technician checks it, rather than building it. When someone leaves, their laptop is reset and handed to the next person the same day. Running this routine consistently is a core part of [managed digital operations](/services/managed-digital-operations/), and it frees technical time for work that actually needs a person. Slow provisioning is also one of the clearest examples of the [manual work and admin](/topics/manual-work-and-admin/) that quietly absorbs skilled time across a growing business.

## Practical next actions

1. **Time the current process.** For the next two devices, record hands-on hours and the elapsed days until the employee is fully productive.
2. **Check your licences.** Confirm whether your existing subscriptions already include a device management service.
3. **Write the standard setup per role.** List the applications, settings, folders and printers each role needs.
4. **Pilot automated provisioning.** Configure it for one role and test it on a single new or reset device.
5. **Ask your supplier about registration.** Arrange for new devices to be registered for automatic enrolment at purchase.
6. **Use resets for reassignment.** Replace manual rebuilds of returned laptops with a reset to the business-ready state.

## Common questions

### Is automated provisioning only worth it for large companies?

No. A business that prepares even a dozen devices a year spends meaningful technician time and new-hire time on setup. Once configured, the same process works for one device or a hundred.

### Can a laptop be sent straight to a remote employee?

Yes, that is one of the main benefits. The employee connects to a network and signs in, and the device configures itself without a technician present.

### What still needs a person?

Someone must design and maintain the standard setup, check devices on arrival and help with any unusual software. The repetitive installation work is what disappears.
