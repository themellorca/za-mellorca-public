---
hub: impact
record_id: CPS-192
slug: shared-wifi-password-never-changed-weak-access-control-security-support-cost
title: The Wi-Fi password everyone knows: The cost of never changing shared access
description: The same office Wi-Fi password has been used for years and is known to former staff, contractors, visitors and neighbours. Nobody can remove one person's access without disrupting everyone, so nothing ever changes.
lead: The same office Wi-Fi password has been used for years and is known to former staff, contractors, visitors and neighbours. Nobody can remove one person's access without disrupting everyone, so nothing ever changes.
category: Information Security
published_date: 2026-12-20
updated_date: 2026-12-20
eyebrow: Information Security
commercial_domain: Information Security
primary_pain: One Wi-Fi password is shared by all staff and has not changed for years, so former employees, contractors and visitors can still connect and access cannot be withdrawn from any individual
primary_cost_mechanism: Unauthorised devices on the business network, exposure of internal systems and data, bandwidth consumed by people who should not be connected, support disruption when the password finally has to change, and weaker evidence of reasonable security measures
sources:
  - Securing Wireless Networks - CISA | https://www.cisa.gov/news-events/news/securing-wireless-networks
  - SP 800-153, Guidelines for Securing Wireless Local Area Networks (WLANs) - CSRC | https://csrc.nist.gov/pubs/sp/800/153/final
related:
  - The Contractor Who Never Logged Out: The Cost of Forgotten Vendor Access | /impact/vendors-access-systems-after-work-complete-forgotten-third-party-access-security-cost/
  - Unapproved Apps on Work Devices: The Security and Support Cost of Free Software | /impact/employees-installing-unapproved-applications-work-devices-uncontrolled-software-security-support-cost/
  - Suppliers With Broad System Access: The Cost When One of Them Is Breached | /impact/third-party-suppliers-broad-access-business-systems-supplier-security-exposure-cost/
summary: The same office Wi-Fi password has been used for years and is known to former staff, contractors, visitors and neighbours. Nobody can remove one person's access without disrupting everyone, so nothing ever changes.
layout: plain
---
## The password on the whiteboard

A recruitment agency in Rosebank has used the same Wi-Fi password since it moved into its offices seven years ago. It was written on the kitchen whiteboard for a while. Every new employee is told it on day one. Interns, contractors, the cleaning company and several clients have connected over the years. At least a dozen former employees still have it saved on their phones, and the office is close enough to a coffee shop that some of them could connect from there. When an IT review finds unknown devices on the network, the agency realises it has no idea who they belong to and no way of removing them without changing the password for everyone.

That is the pain: a shared credential that never changes becomes, over time, a credential that almost anyone could have.

## Why the password never changes

Changing a shared Wi-Fi password is disruptive. Every laptop, phone, printer, card machine and smart device has to be reconnected. Some devices are hard to reach or configure. Staff complain. Nobody is sure which devices will break. So the change is postponed, and each year the list of people who know the password gets longer.

Meanwhile, the risk grows quietly:

- **Former staff** keep access long after they leave.
- **Contractors and visitors** who were given the password for a day keep it forever.
- **Devices nobody manages**, such as personal phones and tablets, connect to the same network as business systems.
- **The password itself** is often weak, because it had to be easy to share.

## What the guidance recommends

CISA's guidance on [securing wireless networks](https://www.cisa.gov/news-events/news/securing-wireless-networks) describes strong passwords that are changed periodically as a first line of defence. It also recommends changing default administrator passwords on routers and access points, using WPA3 encryption where equipment supports it, and using a guest network with a separate password so that visitors never receive the main credentials.

For organisations, the US National Institute of Standards and Technology publishes [guidelines for securing wireless local area networks](https://csrc.nist.gov/pubs/sp/800/153/final). It notes that wireless security depends on how well the components, including client devices and access points, are protected across the network's whole life cycle, and recommends secure configuration and ongoing monitoring. A password that has not changed in years is a clear sign that the life cycle is not being managed.

## How a stale shared password becomes cost

The figures below are illustrative.

### Exposure of business systems

Anyone on the staff Wi-Fi is usually on the same network as file shares, printers, cameras and sometimes servers. A former employee's phone with malware, or a visitor's infected laptop, can reach those systems. A serious incident causing three days of disruption in a business earning R50,000 a day is R150,000 in lost or delayed revenue before recovery costs.

### Bandwidth and performance

Unknown devices streaming video or downloading updates compete with business traffic. Staff experience slow cloud applications and poor video calls, and support time is spent chasing performance problems that are really unauthorised usage.

### The eventual forced change

When the password finally has to change, often after an incident or a dispute with a departing employee, it happens in a hurry. Reconnecting 40 devices, some of them awkward printers and card machines, can take a technician most of a day, with staff disruption on top.

### Weaker evidence of reasonable care

If personal information held by the business is exposed, it helps to show that access was controlled. A password known to dozens of past and present people is hard to defend as a reasonable safeguard.

## Why it is tolerated

The cost of changing is visible and immediate, while the risk of not changing is invisible. Wi-Fi feels like a utility rather than an access control. The same pattern appears with other shared credentials, discussed in [shared passwords and lost accountability](/impact/shared-passwords-lost-accountability-breach-exposure/), and with access that outlives employment, covered in [former employees retaining system access](/impact/former-employees-retaining-system-access/).

## What better looks like

A better setup separates who connects and how:

- **Staff devices** managed by the business connect using individual credentials or certificates, so access can be withdrawn for one person without affecting anyone else.
- **Guests and contractors** use a separate guest network, isolated from business systems, with a password that changes regularly, as described in [guest devices sharing the business network](/impact/guest-devices-sharing-network-with-business-systems-poor-network-separation-financial-security-risk/).
- **Fixed devices** such as printers and card machines are placed on their own segment with their own credentials.
- **Personal phones** use the guest network unless there is a business reason otherwise.

Where individual credentials are not yet practical, a simpler step is to change the staff password on a schedule and whenever someone leaves, and to stop giving it to anyone who is not staff. Getting this right is part of sound [digital infrastructure](/services/digital-infrastructure/) and a basic element of [security, access and compliance](/topics/security-access-and-compliance/).

## Practical next actions

1. **Count who knows the password.** Estimate current staff, former staff, contractors and visitors who have it. The number usually makes the case.
2. **Set up a guest network.** Isolate it from business systems and move visitors, contractors and personal phones onto it.
3. **List devices that use the staff network.** Note the awkward ones, such as printers and card machines, before you change anything.
4. **Change the staff password in a planned window.** Use a strong passphrase and WPA3 or WPA2 encryption, and reconnect devices from your list.
5. **Make it part of offboarding.** Change shared credentials when staff with access leave, until individual access is in place.
6. **Plan for individual access.** Ask your provider about per-user or certificate-based Wi-Fi for business-managed devices.

## Common questions

### How often should we change the office Wi-Fi password?

Whenever someone with access leaves and on a regular schedule otherwise. Moving to individual credentials for staff devices removes most of the disruption.

### Is a guest network really separate from our business network?

Only if it is configured to be isolated. Test it by connecting a phone to the guest network and checking that it cannot reach office printers or computers.

### Will changing the password break our card machines and printers?

It may, which is why you should list those devices first and plan the change outside trading hours. Placing them on their own network segment makes future changes easier.

A Wi-Fi password is an access control, not a convenience. Treating it that way, with separate networks, planned changes and individual access where possible, closes one of the most common open doors in a small business office.
