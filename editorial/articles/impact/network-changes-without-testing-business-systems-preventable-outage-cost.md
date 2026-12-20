---
hub: impact
record_id: CPS-191
slug: network-changes-without-testing-business-systems-preventable-outage-cost
title: Untested network changes: The cost of outages nobody saw coming
description: A firewall rule is tightened, a router is replaced or a setting is changed during working hours. Without checking what depends on it, card machines, phones or remote access stop working and the business pays for an outage it caused itself.
lead: A firewall rule is tightened, a router is replaced or a setting is changed during working hours. Without checking what depends on it, card machines, phones or remote access stop working and the business pays for an outage it caused itself.
category: Digital Infrastructure
published_date: 2026-12-20
updated_date: 2026-12-20
eyebrow: Digital Infrastructure
commercial_domain: Digital Infrastructure
primary_pain: Changes to routers, firewalls, switches and Wi-Fi are made without checking which business systems depend on them, without a rollback plan and often during working hours
primary_cost_mechanism: Self-inflicted outages of payments, phones, remote access and cloud systems, idle staff and lost sales during the outage, emergency support time to diagnose and reverse changes, and security gaps when rushed fixes open more than needed
sources:
  - SP 800-128, Guide for Security-Focused Configuration Management of Information Systems - CSRC | https://csrc.nist.gov/pubs/sp/800/128/upd1/final
  - Securing Network Infrastructure Devices - CISA | https://www.cisa.gov/news-events/news/securing-network-infrastructure-devices
  - Prepare your organization's network for Teams - Microsoft Teams | https://learn.microsoft.com/en-us/microsoftteams/prepare-network
related:
  - Shared passwords at work: The cost of losing accountability and control | /impact/shared-passwords-lost-accountability-breach-exposure/
  - No map of the network: The support and downtime cost of guesswork | /impact/no-documented-network-map-equipment-connections-support-downtime-cost/
  - Subscriptions that outlive the employee: The cost of orphaned software | /impact/orphaned-software-subscriptions-after-employee-leaves-cost/
summary: A firewall rule is tightened, a router is replaced or a setting is changed during working hours. Without checking what depends on it, card machines, phones or remote access stop working and the business pays for an outage it caused itself.
layout: plain
---
## The quick fix that stopped the tills

A restaurant group in Fourways asks its IT contractor to tighten security on the firewall after a scare at another business. The contractor applies a stricter set of rules on a Friday afternoon, checks that the office computers can still browse the web, and leaves. At 18:30, in the middle of the dinner rush, the card machines in two restaurants start declining transactions. The online ordering tablets stop receiving orders. The cloud phone system drops calls. Nobody connects these failures to the firewall change until the next morning. The group loses a Friday night's card sales across two sites and spends Saturday morning paying the contractor to undo his work.

The intention was good. The change was not tested against the systems that depended on the network.

## Why network changes are risky

The network carries everything. A single router, firewall or switch setting can affect:

- **Payments**, through card machines and point-of-sale systems that need specific connections.
- **Voice**, through cloud phone systems that are sensitive to firewall rules and network quality.
- **Remote access** for staff and suppliers.
- **Cloud applications** and integrations that rely on particular ports or addresses.
- **Security cameras, printers and building systems.**

In a small business, nobody usually has a list of what depends on what. The person making the change checks the obvious things and assumes the rest will be fine.

## What good change practice looks like

The US National Institute of Standards and Technology's [guide to security-focused configuration management](https://csrc.nist.gov/pubs/sp/800/128/upd1/final) treats configuration as something to be managed and monitored, so that systems stay secure and business functions continue to be supported. In practice, that means knowing the current configuration, controlling changes and being able to return to a known good state.

CISA's guidance on [securing network infrastructure devices](https://www.cisa.gov/news-events/news/securing-network-infrastructure-devices) advises backing up configurations and storing them offline, and checking device configurations regularly. A saved configuration is what makes a quick rollback possible when a change goes wrong.

Microsoft's guidance on [preparing a network for Teams](https://learn.microsoft.com/en-us/microsoftteams/prepare-network) shows how specific these dependencies are. It links dropped calls to firewall or proxy blockers, poor audio to jitter or packet loss, and recommends particular port, VPN and Wi-Fi settings for good call quality. A security change that ignores those requirements can quietly break calling for the whole office.

## How untested changes become cost

The figures below are illustrative.

### Lost sales during the outage

If two restaurants each take R40,000 in card payments on a Friday evening and most of that cannot be processed, the business loses a large part of R80,000 in sales, plus the goodwill of guests who leave without paying or do not return.

### Idle staff

An office of 30 people without working phones or cloud access for two hours, at an illustrative R250 an hour, costs R15,000 in wages for no output.

### Emergency support

Diagnosing a self-inflicted outage is slow when nobody suspects the change. Several hours of after-hours support to find and reverse it can cost more than the original work.

### Rushed fixes that create new risk

When an outage is traced to a security change, the quickest fix is often to open everything up again. The business ends up less secure than before the change, a pattern similar to [delaying security updates until something breaks](/impact/delaying-security-updates-until-something-breaks-known-weakness-financial-risk/).

## Why it keeps happening

Network changes look small and technical. They are often made by one person, sometimes remotely, without telling the business. There is no list of critical systems to check against, and no saved configuration to roll back to. Changes made during working hours seem efficient but leave no safe window. And because the network is rarely documented, the dependencies are invisible, which is the same problem described in [changing one application breaks other processes](/impact/changing-one-application-breaks-other-processes-undocumented-dependency-cost/).

## What better looks like

Simple change discipline is enough for most small businesses. Before a change, the person making it writes down what will change, why, which business systems could be affected and how to reverse it. The current configuration is saved. The change is scheduled for a quiet period, and someone from the business is told. Afterwards, a short checklist is run: card payments, phones, remote access, key cloud applications and printers. If anything fails, the saved configuration is restored immediately. Ageing equipment that makes changes riskier, discussed in [old network switches and routers](/impact/old-network-switches-routers-hidden-office-bottleneck-productivity-cost/), is replaced on a plan.

This discipline is a core part of well-run [digital infrastructure](/services/digital-infrastructure/), and it sits within the wider [cloud, infrastructure and software](/topics/cloud-infrastructure-and-software/) decisions every growing business has to make.

## Practical next actions

1. **List the systems that depend on the network.** Payments, phones, remote access, cloud applications, cameras and printers, with who to call if each fails.
2. **Create a post-change checklist.** A short list of tests to run after any network change, taking ten minutes.
3. **Require a saved configuration before every change.** Ask your provider to confirm the backup before they start.
4. **Agree change windows.** Schedule non-urgent changes outside trading hours, and tell a named person in the business.
5. **Ask for a rollback plan.** Every change should state how it will be reversed and how long that takes.
6. **Keep a change log.** Date, what changed, who made it and the result, so the next fault can be traced quickly.

## Common questions

### Is formal change management overkill for a small business?

A full process may be, but a one-paragraph plan, a saved configuration and a ten-minute test checklist are not. They take minutes and prevent the most common self-inflicted outages.

### What if a change is urgent, such as a security fix?

Urgent changes still benefit from a saved configuration and a quick post-change test. Making the change quickly does not have to mean making it blindly.

### How do we know which systems to test after a change?

Start with anything that earns money or serves customers directly, such as payments, phones and order systems. Add other systems as you learn what depends on the network.

Many network outages are not caused by failures but by changes. A few minutes of planning and testing before and after each change is one of the cheapest forms of downtime prevention a business can buy.
