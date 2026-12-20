---
hub: impact
record_id: CPS-193
slug: printers-cameras-smart-devices-unmanaged-network-devices-security-financial-risk
title: Printers, Cameras and Smart Devices: The Unmanaged Risk on Your Network
description: Printers, security cameras, attendance clocks and smart gadgets are often plugged in by suppliers and never checked again. Default logins, missing updates and stored data make them an easy route into business systems.
lead: Printers, security cameras, attendance clocks and smart gadgets are often plugged in by suppliers and never checked again. Default logins, missing updates and stored data make them an easy route into business systems.
category: Information Security
published_date: 2026-12-20
updated_date: 2026-12-20
eyebrow: Information Security
commercial_domain: Information Security
primary_pain: Printers, cameras and smart devices are connected to the business network by suppliers or staff without anyone checking passwords, updates, remote access or stored data
primary_cost_mechanism: Incident recovery and downtime when an unmanaged device is compromised, exposure of personal information held on devices, slower diagnosis and support time, and call-out fees from supplier dependency
sources:
  - Smart devices: using them safely in your home | https://www.ncsc.gov.uk/guidance/smart-devices-in-the-home
  - Network security fundamentals | https://www.ncsc.gov.uk/guidance/network-security-fundamentals
  - Securing Network Infrastructure Devices - CISA | https://www.cisa.gov/news-events/news/securing-network-infrastructure-devices
related:
  - Unapproved Apps on Work Devices: The Security and Support Cost of Free Software | /impact/employees-installing-unapproved-applications-work-devices-uncontrolled-software-security-support-cost/
  - Passwords in Spreadsheets and Chats: The Business Risk of Insecure Storage | /impact/business-passwords-stored-documents-spreadsheets-chat-credential-risk/
  - Suppliers With Broad System Access: The Cost When One of Them Is Breached | /impact/third-party-suppliers-broad-access-business-systems-supplier-security-exposure-cost/
summary: Printers, security cameras, attendance clocks and smart gadgets are often plugged in by suppliers and never checked again. Default logins, missing updates and stored data make them an easy route into business systems.
layout: plain
---
## The camera nobody remembered installing

A logistics business in Germiston has a busy warehouse, a small office and a reception area. Over five years the network has collected devices: two multifunction printers, a label printer, eight security cameras and their recorder, a smart TV in the boardroom, a biometric clock for staff attendance, a smart alarm panel, a wireless speaker someone brought in for the canteen and a temperature sensor on the cold room. Each was plugged in by whoever needed it, usually the supplier who sold it. When the business finally asked an outside technician for a list of everything on the network, nobody could say who had installed half of it, what password it used or whether it had ever been updated.

That is the tolerated pain this article examines: printers, cameras and smart devices joining the business network without anyone overseeing their security. Each one seems harmless. Together they form a group of small computers that the business does not manage, sitting on the same network as its accounts, files and customer data.

## Why these devices are different from laptops

Staff laptops usually get some attention. They have antivirus software, updates arrive automatically and someone notices when they stop working. Printers, cameras and smart devices rarely get any of that. They are bought as appliances, installed once and forgotten. Yet most of them run full operating systems, hold stored data, accept remote connections and come with default administrator passwords.

The UK National Cyber Security Centre's guidance on [using smart devices safely](https://www.ncsc.gov.uk/guidance/smart-devices-in-the-home) sets out the basics: change any default password at setup, switch on automatic updates where the device supports them, and check the manufacturer's stated support end date before buying, avoiding devices that are already out of support or close to it. The guidance is written for households, but the same advice applies with more force in a business, where the device shares a network with systems that hold money and personal information.

## How unmanaged devices become a business risk

The NCSC's [network security fundamentals](https://www.ncsc.gov.uk/guidance/network-security-fundamentals) make a point that applies directly here: attackers often get in through systems on the network that the organisation is not aware of, which may have been left unsecured or never properly retired. An unmanaged camera recorder or a printer with an open web interface is exactly that kind of system.

The common routes from a forgotten device to a business problem include:

- **Default passwords.** Many devices ship with a well-known administrator login. If it is never changed, anyone who reaches the device can take control of it.
- **Missing updates.** Firmware flaws are published and fixed, but the fix only helps if someone installs it.
- **Remote access left open.** Camera systems and building controls are often set up so the supplier or owner can view them from outside, sometimes through a direct opening in the router.
- **Stored data.** Printers keep copies of scanned and printed documents; recorders keep footage; attendance clocks hold staff fingerprints or ID numbers.
- **A foothold.** Once a device is compromised, it sits inside the network and can be used to look for other targets.

## How the risk turns into cost

The figures below are illustrative and should be replaced with the business's own numbers.

### Incident recovery

If a compromised device is used to spread malicious software to office computers, the cost is the same as any other incident: downtime, recovery work, possibly lost data and the management time spent dealing with it. For a business that turns over R80,000 a day, two days of disruption is R160,000 in delayed or lost revenue before a technician's invoice arrives.

### Personal information exposure

Camera footage, scanned identity documents on a printer and biometric records on an attendance clock are all personal information. A South African business that loses control of them has to deal with notification duties and questions about whether it took reasonable steps to protect that information. The legal and reputational cost of that conversation is far higher than the cost of changing a password.

### Support time and slow diagnosis

Unknown devices also create everyday cost. When the network slows down or an address conflict knocks a till offline, the technician has to work out what each unfamiliar device is before fixing anything. Where nobody has a list, as described in [not knowing which devices access company information](/impact/not-knowing-which-devices-access-company-information-unmanaged-endpoint-risk-cost/), a one-hour fix becomes a half-day investigation.

### Supplier dependency

When only the installer knows the login for the camera recorder or the alarm panel, the business pays a call-out fee every time it needs a change and has no way to act quickly in an emergency.

## Why the problem persists

These devices are usually bought by facilities, security or office staff rather than whoever looks after IT. The supplier installs them, confirms they work and leaves. Nobody's job description includes checking a printer's firmware. The equipment keeps working, so there is no signal that anything is wrong. Even where a business has secured its laptops and accounts, the devices in the corridor are left out, a pattern related to [old internet-facing equipment that no longer gets security updates](/impact/old-internet-facing-equipment-no-security-updates-preventable-compromise-cost/).

## What better looks like

A business with oversight of its devices keeps a simple register: what each device is, where it sits, who supplied it, who holds the administrator login, when it was last updated and when the manufacturer stops supporting it. Default passwords are changed at installation and stored in the business's password manager rather than the supplier's notebook. Cameras, printers and smart equipment sit on their own network segment, so they can reach what they need and nothing else; the separation principle is the same one covered in [keeping guest devices off business systems](/impact/guest-devices-sharing-network-with-business-systems-poor-network-separation-financial-security-risk/). Remote viewing goes through a supported, authenticated service rather than an open port. New devices are approved before they are bought, so security questions are asked while there is still a choice of product.

This sits inside a wider view of [security, access and compliance](/topics/security-access-and-compliance/), and it is usually most efficient to fix during a broader [digital systems audit](/services/digital-systems-audit/) that maps the whole network at once.

## The commercial trigger point

Useful moments to act include a new camera or access-control installation, a printer lease renewal, an office move, a change of IT provider, or a security questionnaire from a large customer or insurer asking about connected devices. Any of these creates a natural reason to list what is on the network and bring it under control at little extra cost.

## Practical next actions

1. **List every non-computer device on the network.** Walk the building and check the router's list of connected devices; note make, model, location and supplier.
2. **Change every default password.** Record the new credentials in the business password manager, not on a sticker or in the supplier's records only.
3. **Check update and support status.** Install current firmware and note the manufacturer's support end date for each device.
4. **Close direct remote access.** Remove router port openings for cameras and building systems, and use a vendor service with proper sign-in instead.
5. **Separate the devices.** Move printers, cameras and smart equipment onto their own network segment with only the connections they need.
6. **Add an approval step.** Require that any new connected device is checked before purchase and recorded at installation.

## Common questions

### Are printers really a security risk?

Yes. Modern printers run their own software, store copies of documents and can be reached over the network. If their passwords and updates are neglected, they can be misused like any other computer.

### Who should be responsible for these devices?

One named person or provider should own the register and the logins, even if facilities staff buy and use the equipment. Shared responsibility usually means nobody checks.

### Do we need to replace devices that no longer get updates?

Not always immediately, but unsupported devices should be isolated from business systems and scheduled for replacement. Checking the support end date before buying avoids the problem next time.

Every connected device is a small computer the business has invited inside. The cost of knowing what they are and locking them down is modest; the cost of discovering them during an incident is not.
