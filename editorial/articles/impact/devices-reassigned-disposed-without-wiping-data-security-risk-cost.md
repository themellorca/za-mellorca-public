---
hub: impact
record_id: CPS-221
slug: devices-reassigned-disposed-without-wiping-data-security-risk-cost
title: Old Laptops, Live Data: The Risk of Reusing Devices Without Wiping
description: A laptop passed to a new employee, sold to staff or handed to a recycler can still hold client files, saved passwords and email. Deleting files is not the same as removing the data, and the exposure lasts long after the device has gone.
lead: A laptop passed to a new employee, sold to staff or handed to a recycler can still hold client files, saved passwords and email. Deleting files is not the same as removing the data, and the exposure lasts long after the device has gone.
category: Information Security
published_date: 2026-12-21
updated_date: 2026-12-21
eyebrow: Information Security
commercial_domain: Information Security
primary_pain: Laptops, phones, drives and other devices are reassigned, sold, donated, repaired or discarded without the business data on them being securely removed
primary_cost_mechanism: Exposure of client, employee and financial information, incident response and notification costs, account takeover through saved credentials, reputational damage, and legal risk under data protection law
sources:
  - Secure sanitisation and disposal of storage media | https://www.ncsc.gov.uk/guidance/secure-sanitisation-storage-media
  - SP 800-88 Rev. 2, Guidelines for Media Sanitization - CSRC | https://csrc.nist.gov/pubs/sp/800/88/r2/final
  - Decommissioning assets | https://www.ncsc.gov.uk/guidance/decommissioning-assets
related:
  - Laptops Secured, Phones Ignored: The Risk of Incomplete Device Security | /impact/mobile-phones-tablets-unprotected-work-devices-incomplete-device-security-financial-risk/
  - Access That Follows Staff Between Roles: The Cost of Permissions Piling Up | /impact/access-rights-not-reviewed-employees-change-roles-permission-accumulation-cost/
  - Backup admin accounts left unguarded: The risk of attackers switching off recovery | /impact/backup-administrator-accounts-not-separately-protected-attackers-disable-recovery-risk/
summary: A laptop passed to a new employee, sold to staff or handed to a recycler can still hold client files, saved passwords and email. Deleting files is not the same as removing the data, and the exposure lasts long after the device has gone.
layout: plain
---
## The laptop that went to the nephew

A property management company in Gqeberha replaced its sales team's laptops. The old ones were offered to staff at a token price, and one went to an agent's nephew for his studies. Six months later the nephew mentioned that he could still open a spreadsheet of tenant names, ID numbers and bank details, and that the browser remembered the login to the company's rental platform. The files had been deleted from the desktop before the sale. The data had not.

Stories like this rarely become headlines, because most of the time nobody looks. But every reused or discarded device that still holds business data is an exposure the business cannot see and no longer controls.

## How devices leave without being cleaned

- **Reassignment inside the business.** A leaver's laptop is handed to the next new starter after a quick tidy-up, with the previous user's files, cached email and saved passwords still on it.
- **Sales to staff.** Old devices are sold cheaply as a perk, often with only a manual file deletion.
- **Repairs.** A laptop or phone goes to a repair shop with full access to its storage.
- **Recycling and donation.** Devices go to a recycler or a school with no record of what was done to the data.
- **Forgotten storage.** Old servers, external drives, memory cards and even printers and copiers with internal storage are left out of the process completely.

## Why deleting is not enough

The UK National Cyber Security Centre's guidance on [secure sanitisation of storage media](https://www.ncsc.gov.uk/guidance/secure-sanitisation-storage-media) puts it plainly: simply pressing delete is not enough, and any media holding sensitive data should be sanitised before it is reused, sold, repaired or disposed of. The guidance notes that for encrypted devices, a manufacturer's factory reset that deletes the encryption keys is usually adequate for reuse or release. Unencrypted devices need more work, such as overwriting all user-accessible storage and verifying the result, and media that cannot be sanitised properly may need to be physically destroyed.

The US National Institute of Standards and Technology publishes [NIST SP 800-88 Rev. 2, Guidelines for Media Sanitization](https://csrc.nist.gov/pubs/sp/800/88/r2/final), which helps organisations set up a sanitisation programme with techniques matched to the sensitivity of the information. Its definition is useful for any business: sanitisation means making access to the data infeasible for a given level of effort.

The NCSC's [guidance on decommissioning assets](https://www.ncsc.gov.uk/guidance/decommissioning-assets) adds the management side. It recommends sanitising storage before reuse, resale or repair, vetting third parties who handle devices, tracking assets that are handed over, keeping certificates from external providers and updating asset records once the work is done.

## How the gap becomes cost

The figures below are illustrative.

### Incident and notification cost

In South Africa, the Protection of Personal Information Act requires businesses to secure the personal information they hold and to deal with security compromises. Discovering that a sold or recycled laptop contained client records means investigating what was on it, deciding who must be told and managing the fallout. Even a contained incident can consume days of management time and legal advice costing tens of thousands of rand.

### Account takeover

Saved browser passwords, active email sessions and authentication apps on an old phone can give the next owner a route into business systems. If a former device can still reach the accounting platform or bank portal, the potential loss is not limited to data.

### Reputational damage

Clients who learn that their information left the business on a second-hand laptop are unlikely to accept that the files had been deleted. Trust is hard to rebuild, especially in professional services, property, healthcare and finance.

### Lost resale value

Businesses that are worried about data sometimes keep old devices in a cupboard forever or pay for destruction when a verified wipe would have allowed resale or donation. A controlled process recovers that value safely.

## Why the step gets skipped

Wiping feels like a technical detail at the end of a device's life, when attention has moved to the new equipment. Nobody owns it, it is not on the leaver checklist, and there is no record to show whether it happened. The surrounding problems of untracked equipment are covered in [business devices that are not tracked](/impact/business-devices-not-tracked-lost-laptops-phones-replacement-cost/) and [company equipment not recovered when employees leave](/impact/company-equipment-not-recovered-when-employees-leave-asset-loss-cost/). Recovering a device only helps if what happens next is controlled.

## The commercial trigger point

Useful moments to formalise wiping are a hardware refresh, a plan to sell or donate old devices, a change of IT provider, a data protection review or the departure of a senior employee with access to sensitive information. If old devices are sitting in a storeroom, the trigger has already arrived.

## What better looks like

A business with good practice encrypts every laptop and phone from the day it is issued, so that a factory reset is enough to make the data inaccessible when the device moves on. Device management tools can wipe a device remotely, which is valuable if it is lost or not returned. Every reassignment, sale, repair and disposal follows a short procedure: sign out of accounts, wipe or reset, check the result, record the date and the person who did it, and update the asset register. Recyclers and repairers are chosen for their data handling and provide certificates. Old drives, servers, copiers and memory cards are included. This sits within the wider discipline described under [security, access and compliance](/topics/security-access-and-compliance/).

## Practical next actions

1. **Find the backlog.** List every old laptop, phone, drive, server and copier in storage, and every device sold, donated or recycled in the past year.
2. **Turn on encryption.** Confirm that all current laptops and phones are encrypted, so that a reset is an effective wipe.
3. **Write a one-page procedure.** Cover reassignment, sale, repair and disposal, with a record of who wiped what and when.
4. **Add it to the leaver checklist.** Make wiping a required step before any returned device is reissued.
5. **Vet your recycler and repairer.** Ask how they handle data and require a certificate of sanitisation or destruction.
6. **Use remote wipe.** Enrol devices in a management tool so that lost or unreturned devices can be wiped.

If you prefer this to be handled as part of a routine service, [managed digital operations](/services/managed-digital-operations/) can include it.

## Common questions

### Is a factory reset enough?

For a device that was encrypted from the start, a factory reset that removes the encryption keys is usually sufficient. For unencrypted devices, a reset alone may leave recoverable data, so a proper overwrite or destruction is safer.

### What about phones that staff used for work email?

Business phones should be reset before reassignment, just like laptops. For personal phones, device management tools can remove business data and accounts without touching personal content.

### Do printers and copiers really hold data?

Many office copiers and multifunction printers have internal storage that keeps copies of scanned and printed documents. Check with the supplier before returning or disposing of leased machines.
