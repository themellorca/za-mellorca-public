---
hub: impact
record_id: CPS-222
slug: equipment-warranties-support-agreements-expiring-unnoticed-repair-replacement-cost
title: Warranties Nobody Was Tracking: The Cost of Surprise Repairs and Replacements
description: Laptops, servers, firewalls and printers quietly pass the end of their warranty or vendor support. The business only finds out when something breaks and the repair, rush replacement and downtime all land at once.
lead: Laptops, servers, firewalls and printers quietly pass the end of their warranty or vendor support. The business only finds out when something breaks and the repair, rush replacement and downtime all land at once.
category: Digital Infrastructure
published_date: 2026-12-21
updated_date: 2026-12-21
eyebrow: Digital Infrastructure
commercial_domain: Digital Infrastructure
primary_pain: Warranty, maintenance and vendor support dates for laptops, servers, network equipment and printers are not recorded, so they expire without anyone deciding what to do
primary_cost_mechanism: Out-of-warranty repair bills, rush replacements at full price, longer downtime while parts or replacements are sourced, and security exposure from equipment that no longer receives updates
sources:
  - Obsolete products | https://www.ncsc.gov.uk/collection/device-security-guidance/managing-deployed-devices/obsolete-products
  - Windows 10 Home and Pro - Microsoft Lifecycle | https://learn.microsoft.com/en-us/lifecycle/products/windows-10-home-and-pro
  - Decommissioning assets | https://www.ncsc.gov.uk/guidance/decommissioning-assets
related:
  - No map of the network: The support and downtime cost of guesswork | /impact/no-documented-network-map-equipment-connections-support-downtime-cost/
  - Business data locked in apps nobody understands: The cost of vendor dependency | /impact/business-data-locked-in-applications-nobody-understands-export-vendor-dependency-risk/
  - Old computers kept too long: The false saving on hardware | /impact/ageing-computers-false-hardware-savings-cost/
summary: Laptops, servers, firewalls and printers quietly pass the end of their warranty or vendor support. The business only finds out when something breaks and the repair, rush replacement and downtime all land at once.
layout: plain
---
## The server that was covered, until it was not

A logistics firm in Kempton Park bought a server five years ago with a three-year next-business-day support agreement. Nobody wrote down the end date. When a disk controller failed on a Monday morning, the office manager phoned the manufacturer and learned that the agreement had lapsed two years earlier. A replacement part had to be sourced from a third-party supplier, which took four days. The dispatch team worked from printed spreadsheets and phone calls for most of the week, and the eventual bill for the part and emergency labour was higher than an extended support agreement would have cost for the whole period.

The failure was not unusual. Hardware fails. What made it expensive was that the business did not know its cover had ended and had made no decision about what should replace it.

## Why expiry dates slip by

- **Dates live on paper.** Warranty terms are on the invoice or the box, filed away and forgotten.
- **Purchases are spread out.** Laptops, firewalls, switches, printers and servers were bought at different times from different suppliers, each with its own terms.
- **Nobody gets a reminder.** Some vendors send renewal notices to whoever bought the equipment, who may have left.
- **Software support also ends.** Operating systems and firmware reach end of support on published dates, independent of hardware warranties.

## Support dates are published, if anyone looks

Vendors publish support lifecycles. Microsoft's lifecycle page for [Windows 10 Home and Pro](https://learn.microsoft.com/en-us/lifecycle/products/windows-10-home-and-pro), for example, shows that support ended in October 2025. Devices still running it no longer receive regular security updates. A business that tracked that date would have planned upgrades or replacements well before it arrived.

The UK National Cyber Security Centre's guidance on [obsolete products](https://www.ncsc.gov.uk/collection/device-security-guidance/managing-deployed-devices/obsolete-products) recommends checking how long a vendor will support a product before buying it, planning migrations around published end-of-support dates and not treating extended support as a permanent fix. It notes that the only fully effective way to remove the risk of an obsolete product is to stop using it. The NCSC's guidance on [decommissioning assets](https://www.ncsc.gov.uk/guidance/decommissioning-assets) goes further, advising that the end of an asset's life should be considered at the point it is bought.

## How unnoticed expiry becomes cost

The figures below are illustrative.

### Repair at full price

A laptop screen replaced under warranty costs nothing. Out of warranty, the same repair might cost R4,000 to R6,000, and a motherboard can approach the price of a new machine. Across a fleet of 40 laptops, a few avoidable repairs a year add up quickly.

### Rush replacement

When equipment fails without cover, the business buys whatever is in stock, at whatever price, often without the configuration or compatibility it would have chosen. The emergency purchasing pattern is described in [buying devices only when they break](/impact/buying-devices-only-when-they-break-emergency-replacement-cost/).

### Longer downtime

Support agreements usually include response times. Without them, the business waits for parts or a technician's availability. For central equipment such as a server or firewall, every day of waiting affects everyone. The specific risk for servers is covered in [an ageing server with no replacement date](/impact/ageing-server-no-replacement-date-failure-and-end-of-support-cost/).

### Security exposure

Firewalls, routers and operating systems past end of support stop receiving security fixes. The business keeps using them because they still work, while the risk quietly increases.

## Why the cost is tolerated

Tracking dates sounds like administration with no immediate benefit. Equipment that is working feels fine. And because failures are spread out over years, nobody sees the pattern of repair invoices and emergency purchases that a register would have prevented. Expiry dates are one part of a wider gap in supplier and contract records, explored in [no current list of technology suppliers and contracts](/impact/no-current-list-technology-suppliers-contracts-fragmented-spend-unmanaged-obligations-cost/).

There is also a quieter cost. Without known end dates, every budget conversation about technology starts from scratch, and replacement competes with every other request as if it were optional. A register turns those conversations into a schedule: the business can see that four laptops, one firewall and the server all reach the end of their cover in the same financial year, and can spread the spend or negotiate a combined purchase instead of discovering the problem one failure at a time.

## The commercial trigger point

Good moments to build a register are after an expensive out-of-warranty repair, before the annual budget, when a major operating system reaches end of support, when changing IT providers or after an insurance or audit question about equipment age. Once the list exists, the budget for the next three years almost writes itself.

## What better looks like

A business that handles this well keeps a single register of its technology equipment, with purchase date, supplier, warranty end date, support agreement end date and the vendor's end-of-support date for the operating system or firmware. Reminders are set 90 days before each date, so that someone decides whether to extend cover, replace the item or accept the risk. Replacement is planned in the budget, and new purchases are chosen with their support life in mind. Planning hardware in this way is part of keeping [infrastructure and software](/topics/cloud-infrastructure-and-software/) under control, and a [digital infrastructure](/services/digital-infrastructure/) review can set the register up in a few days.

## Practical next actions

1. **List the equipment.** Start with servers, firewalls, routers, switches, laptops and multifunction printers.
2. **Find the dates.** Use invoices, vendor warranty lookup pages and supplier records to fill in warranty and support end dates.
3. **Add end-of-support dates.** Record the published support end date for each operating system and firmware version.
4. **Set reminders.** Put a reminder 90 days before each expiry in a shared calendar or ticket system with a named owner.
5. **Decide case by case.** For each upcoming expiry, choose to extend, replace or accept the risk, and record the reason.
6. **Buy with the end in mind.** For new equipment, check warranty length and vendor support life before choosing the model.

## Common questions

### Is extended warranty always worth buying?

Not always. For critical equipment such as servers and firewalls, guaranteed response times are usually worth it. For low-cost devices, it may be cheaper to self-insure and replace on a schedule.

### How do we find warranty dates for equipment we already own?

Most manufacturers offer a warranty lookup using the serial number. Your supplier may also be able to provide purchase records.

### What should we do with equipment that is out of support but still working?

Decide deliberately. If it is exposed to the internet or holds sensitive data, plan replacement soon. If not, record the risk, set a review date and include replacement in the next budget.
