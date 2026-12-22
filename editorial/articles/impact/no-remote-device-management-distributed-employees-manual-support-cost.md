---
hub: impact
record_id: CPS-215
slug: no-remote-device-management-distributed-employees-manual-support-cost
title: Supporting Laptops by Phone and Courier: The Cost of No Remote Management
description: With staff working from home, branches and other provinces, every update, install and lost-device response becomes a phone call or a courier trip. Central device management makes that work repeatable and secure.
lead: With staff working from home, branches and other provinces, every update, install and lost-device response becomes a phone call or a courier trip. Central device management makes that work repeatable and secure.
category: Technology Operations
published_date: 2026-12-21
updated_date: 2026-12-21
eyebrow: Technology Operations
commercial_domain: Technology Operations
primary_pain: Business laptops and phones used by remote, hybrid and branch staff cannot be updated, configured, secured or wiped centrally, so every task is handled manually
primary_cost_mechanism: Technician hours on routine device tasks, employee downtime while waiting or without a device, courier and logistics costs, and data-breach exposure from unencrypted or unwipeable lost devices
sources:
  - What is Microsoft Intune? - Microsoft Intune | https://learn.microsoft.com/en-us/intune/intune-service/fundamentals/what-is-intune
  - Overview of Windows Autopilot | https://learn.microsoft.com/en-us/autopilot/overview
  - Endpoint analytics overview - Microsoft Intune | https://learn.microsoft.com/en-us/intune/endpoint-analytics/
related:
  - IT Support Fixing the Same Device Problems Every Month: The Cost of Recurring Incidents | /impact/it-support-fixing-same-device-problems-repeatedly-recurring-incidents-cost/
  - Days Before a New Laptop Is Ready: The Cost of Slow Device Provisioning | /impact/new-computers-slow-provisioning-zero-touch-onboarding-it-labour-cost/
  - Connected but Undocumented: The Cost of Integrations Only One Person Understands | /impact/system-connections-undocumented-maintenance-outages-individual-dependency-cost/
summary: With staff working from home, branches and other provinces, every update, install and lost-device response becomes a phone call or a courier trip. Central device management makes that work repeatable and secure.
layout: plain
---
## A courier bag full of laptops

An insurance brokerage with offices in Johannesburg and Durban has 45 staff, about half of whom work from home on most days and several of whom live in smaller towns. When a laptop needs an update, a new application or a fix, the IT contractor either talks the employee through it on the phone, connects using a remote viewing tool the employee has to accept, or asks for the laptop to be couriered to the office. Last month a sales consultant in George lost her laptop at an airport. Nobody could tell whether it was encrypted, and there was no way to lock or wipe it. The brokerage spent the following week changing passwords and checking which client files had been on the device.

That is the pain of having no remote-management capability for distributed employee devices. Every update, installation, setting change and security response depends on manual effort, and the further staff are from the office, the more that effort costs.

## Why manual support no longer fits

Manual device support made sense when everyone sat in one building and a technician could walk from desk to desk. Hybrid work, branch offices and staff in other provinces changed that. Without central management, the business has no consistent way to:

- See which devices it owns, who has them and what state they are in.
- Push security updates and confirm they have been installed.
- Install or remove applications without the employee's involvement.
- Enforce settings such as encryption, screen locks and firewall rules.
- Lock or wipe a lost or stolen device.
- Prepare a replacement device without handling it physically.

Each of these becomes a phone call, a support session or a courier trip.

## What remote management is designed to do

Modern device management platforms make these tasks central and repeatable. Microsoft's overview of [what Microsoft Intune is](https://learn.microsoft.com/en-us/intune/intune-service/fundamentals/what-is-intune) describes a cloud-based service that enrols, configures, secures and updates devices across Windows, macOS, iOS and Android, deploys and protects apps, and allows a lost or stolen managed device to be wiped. For personal phones, it can protect only the work apps and their data, allowing organisation data to be removed when someone leaves without touching personal content. Apple and Google offer comparable management approaches, and several other vendors provide similar tools.

Microsoft's overview of [Windows Autopilot](https://learn.microsoft.com/en-us/autopilot/overview) explains how a new or reset device can be brought to a business-ready state, applying settings, policies and apps automatically, with the employee only needing to connect to a network and sign in. That means a replacement laptop can be shipped directly to a remote employee without passing through the office.

Once devices are managed, the business can also see how they perform. Microsoft's [endpoint analytics overview](https://learn.microsoft.com/en-us/intune/endpoint-analytics/) describes reports on startup performance, application reliability and readiness for remote work, which help a support team find problems before staff report them.

## How manual support becomes cost

The figures below are illustrative.

### Technician time

If a 45-person business has 50 device-related support tasks a month and each takes 30 minutes longer without central management, that is 25 hours of technician time. At R600 an hour, that is R15,000 a month, or R180,000 a year.

### Employee downtime

Each of those tasks also takes the employee's time, often more than the technician's, because they wait, follow instructions or go without a device while it is couriered. The broader effect is discussed in [routine IT support delays](/impact/routine-it-support-delays-productivity-cost/).

### Courier and logistics

Shipping laptops between home offices, branches and the IT provider adds courier fees and several days without a working device each time.

### Security exposure

Devices that miss updates, lack encryption or cannot be wiped remotely turn a lost laptop into a possible data breach. Unmanaged update practices are covered in [updates that are not automatic](/impact/operating-system-application-updates-not-automatic-outdated-devices-cost/), and the cost of losing track of devices in [business devices that are not tracked](/impact/business-devices-not-tracked-lost-laptops-phones-replacement-cost/).

## Why the problem persists

Many small businesses already pay for licences that include device management but have never set it up. Others see it as a large-company tool. Manual support works well enough with ten people in one office, and the cost grows gradually as staff spread out. The IT provider may bill by the hour, so manual work is not their problem to solve. And moving existing devices into management requires a one-off effort that is easy to postpone.

## What better looks like

In a managed environment, every business device is enrolled when it is issued. Security settings, encryption and updates are applied automatically, and the support team can see which devices are compliant. Applications are installed from a central catalogue. A new starter receives a laptop by courier, signs in at home and finds it ready to work. A lost device is locked or wiped within minutes. Personal phones used for work have their business apps protected without the business controlling the whole phone. Support staff spend their time on real problems instead of routine tasks.

Remote management is one of the clearest wins in [managed digital operations](/services/managed-digital-operations/), and it underpins secure use of [cloud infrastructure and software](/topics/cloud-infrastructure-and-software/) by staff who are rarely in the office.

## The commercial trigger point

Good moments to start include a lost or stolen device, a hardware refresh, a shift to hybrid work, opening a branch, a change of IT provider, or a client or insurer asking how the business protects data on laptops. Checking existing licences often shows that the capability is already paid for.

## Practical next actions

1. **Check what you already own.** Review current Microsoft 365, Google Workspace or other licences for included device management.
2. **List every business device.** Record user, location, operating system and whether it is encrypted.
3. **Enrol a pilot group.** Start with a few remote staff and apply basic security settings and updates.
4. **Define a standard baseline.** Set encryption, screen lock, update rules and the core application set.
5. **Enrol the remaining devices.** Move every business laptop and phone into management, and enrol new devices on issue.
6. **Test remote lock and wipe.** Confirm the process works before a device is actually lost.
7. **Review device reports monthly.** Look for devices that are out of date, unhealthy or not checking in.

## Common questions

### Is remote device management only for large companies?

No. Many small business licences already include it, and the benefit is often larger for small teams that cannot afford a technician to visit each person.

### Will employees lose privacy on their own phones?

Not if the business manages only work apps on personal phones. That approach protects business data while leaving personal content alone.

### How long does it take to set up?

A basic setup for a small business can be done in days, with enrolment of existing devices spread over a few weeks. The main effort is agreeing the standard settings.

When staff work everywhere, support has to reach everywhere. Remote management turns each device from a manual task into part of a system the business can see, secure and maintain.
