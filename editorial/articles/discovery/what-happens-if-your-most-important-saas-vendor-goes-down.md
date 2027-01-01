---
hub: discovery
record_id: DISC-380
slug: what-happens-if-your-most-important-saas-vendor-goes-down
title: What happens if your most important SaaS vendor goes down?
description: Most firms have never written down how long a SaaS supplier could be out, or what staff would do. A one-page sheet per vendor closes the gap before an outage.
lead: Most firms have never written down how long a SaaS supplier could be out, or what staff would do. A one-page sheet per vendor closes the gap before an outage.
category: Business Continuity & Resilience
published_date: 2027-01-01
updated_date: 2027-01-01
eyebrow: Business Continuity & Resilience
problem_domain: Business Continuity & Resilience
problem_owner: Operations director or business continuity lead, with the IT manager
budget_owner: Managing director or operations director
sources:
  - Google Workspace Terms of Service – Google Workspace | https://workspace.google.com/terms/sla/
  - Shared responsibility in the cloud - Microsoft Azure | https://learn.microsoft.com/en-us/azure/security/fundamentals/shared-responsibility
  - 1. Prepare your business continuity | https://www.ncsc.gov.uk/collection/disruptive-cyber-attacks/preparing/1-prepare-business-continuity
  - Summary of the Amazon DynamoDB Service Disruption in the Northern Virginia (US-EAST-1) Region | https://aws.amazon.com/message/101925/
related:
  - The reports you need most are the ones you cannot run during an outage | /discovery/critical-reports-you-cannot-produce-during-a-system-outage/
  - Who tells customers what during an outage? Fix it before the next one | /discovery/who-tells-customers-what-during-an-outage/
  - Recovery only works while one specialist is reachable | /discovery/recovery-only-works-while-one-specialist-is-reachable/
summary: Most firms have never written down how long a SaaS supplier could be out, or what staff would do. A one-page sheet per vendor closes the gap before an outage.
layout: plain
---
If a critical SaaS vendor stopped working this morning, you would depend on assumptions: that it will be back within the hour, that your data is safe, that somebody can phone someone, that staff will manage in the meantime. Write those assumptions down, one page per vendor, and most of the weak ones become obvious before they are tested for real.

Think of a courier business that runs bookings, driver routes and invoicing on three subscriptions. Its continuity plan covers fire, theft and load-shedding. It mentions the booking platform once, under "suppliers", with a sales contact who has since left. Nobody has recorded what happens to today's deliveries if the platform is unavailable from 08:00 to 14:00.

## The hidden assumption

When software ran on a server in the back office, everybody understood that it could break. With SaaS, that understanding tends to vanish. The vendor is large, so the service is presumed to be always there, and the plan falls silent.

People searching for help here ask about SaaS backup, vendor risk or what to do when a cloud system is down. The question beneath is narrower. What are we taking for granted about this vendor, and is it true?

## What vendors do and do not promise

Look at a typical commitment. The [Google Workspace service level agreement](https://workspace.google.com/terms/sla/) sets monthly uptime of at least 99.9%. Over a 30-day month that still allows about 43 minutes of downtime with no breach. If the target is missed, the remedy is service credits of 3, 7 or 15 days depending on severity, claimed within 30 days, and the agreement calls these the sole and exclusive remedy. Credits extend your subscription. They do not pay for missed deliveries. This is not a criticism of one vendor; read your own agreements with the same eye.

Responsibility is divided as well. Microsoft's [shared responsibility model](https://learn.microsoft.com/en-us/azure/security/fundamentals/shared-responsibility) shows that even with SaaS the customer keeps responsibility for data, configuration, and identities and users. The vendor runs the platform. Whether you can still serve a customer without it is your problem.

Vendors also have vendors. Amazon's [summary of its October 2025 disruption](https://aws.amazon.com/message/101925/) describes a DNS fault affecting one database service in one region that spread to other services, with the overall event lasting more than 14 hours. Businesses with no AWS account of their own could still feel it through tools hosted there. Your vendor's outage may begin somewhere neither of you controls.

The UK's National Cyber Security Centre gives direct advice in its guidance on [preparing for disruptive incidents](https://www.ncsc.gov.uk/collection/disruptive-cyber-attacks/preparing/1-prepare-business-continuity): plan for the abrupt loss of supplier services, understand suppliers' resilience arrangements, and identify workarounds and assess their risks in advance.

## Who should hold the pen

The operations director or continuity lead should own the sheets, because the content is mostly about how work gets done. IT supplies the technical facts. The managing director decides how much risk to accept and what to spend on reducing it.

An outage is the usual prompt, whether yours or one in the news. Others are a client questionnaire about supplier resilience, an insurance renewal, a price increase that starts talk of leaving, or word that a small vendor is struggling.

## What silence costs

The first hour of an outage goes on finding out who to contact. Staff invent their own workarounds, so orders are captured in four places and some are lost when the system returns. Customers hear different stories. Afterwards, records typed in from paper contain errors that surface at month-end. And when a vendor closes or is acquired, the business learns that its export contains half of what it needs.

## Why it never gets written

- SaaS is bought by departments, one card payment at a time, so nobody compiles the list.
- Continuity plans were written for buildings and servers and have not caught up.
- The vendor's status page is mistaken for a plan.
- Asking "what if they fail?" feels like criticism of whoever chose the tool.

The wider point, that these tools deserve the care given to infrastructure, is made in [why SaaS applications are part of your operating infrastructure](/insights/why-saas-applications-are-part-of-your-operating-infrastructure-not-just-subscriptions/).

## The one-page vendor sheet

Choose the vendors whose absence would stop work or payment within a day. For most smaller firms that is between five and ten. For each, answer the following on a single page.

- **What it does for us.** The processes that stop, and the busiest time of day, week or month.
- **How long we can cope.** One hour, one day or one week, decided by the people who do the work.
- **What the vendor commits to.** Uptime, support hours, how incidents are announced, and the remedy.
- **What it depends on.** Hosting provider, sign-in service, and the integrations that would fail with it.
- **What we do meanwhile.** The manual method, the form or list used, who starts it, and how records are captured afterwards.
- **What data we hold ourselves.** Which exports exist, how often they run, where they are kept, and when somebody last opened one.
- **How we would leave.** Notice period, export format and a realistic guess at the time needed.
- **Who to contact.** Account number, support route and an escalation name, readable when the system is down.

Mark each answer as confirmed, assumed or unknown. The unknowns are your task list.

Then test one. Pick a quiet hour, tell the team the booking platform is "down" and run the manual method. Expect to find that the customer list you need is inside the system you have just switched off.

## How exposed are you?

- Can you name the applications whose loss would stop invoicing or delivery within a day?
- When did somebody last open an export from each and check that it was usable?
- Do staff know the manual method, or only that one exists?
- Are vendor contacts stored somewhere that does not depend on the vendor?
- Which of your vendors rely on the same hosting provider or sign-in service?

## What good looks like

Each critical vendor has a current sheet with few unknowns. Staff have practised the manual method. Exports run on a schedule and are opened from time to time. When an outage comes, the person on duty reads the page, starts the workaround at the agreed time and tells customers something accurate.

Contract terms are a separate piece of work, covered in [when a supplier's recovery promise is not written into your contract](/discovery/when-a-suppliers-recovery-promise-is-not-written-into-your-contract/).

## Where Mellorca fits

Mellorca can map which processes rest on which vendors, write the sheets with your teams and set up the exports, starting with a [digital systems audit](/services/digital-systems-audit/). More on this subject sits under [resilience and key-person risk](/topics/resilience-and-key-person-risk/).

## Practical next actions

1. List every subscription from card statements, supplier invoices and sign-in records.
2. Mark those whose loss would stop work, delivery or payment within one day.
3. Complete the one-page sheet for the top three with the people who use them.
4. Tag every answer as confirmed, assumed or unknown and give each unknown an owner.
5. Schedule a data export for each critical tool and open one to check it.
6. Run a one-hour practice without one system and update its sheet with what you learn.

## Common questions

### Does the vendor's uptime guarantee protect us?

It sets an expectation and may give you service credits. It does not cover lost sales or wages, so you still need a way to work during an outage.

### Do we need a second vendor on standby?

Rarely. For most smaller businesses a tested manual method and a recent export are more affordable and more realistic. A standby system makes sense only where even an hour of downtime is intolerable.

### How often should the sheets be reviewed?

Once a year, and whenever a vendor changes its terms, ownership or pricing, or you begin to use the tool for something new. Check the contact details more often, as they date quickest.

*Method note: the courier business is an illustrative example. The 43-minute figure is our arithmetic (0.1% of a 30-day month). Service terms change, so confirm current wording with each vendor.*
