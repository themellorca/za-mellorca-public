---
hub: discovery
record_id: DISC-390
slug: manual-fallback-procedures-that-cannot-handle-real-transaction-volume
title: Your manual fallback works for ten orders. What about four hundred?
description: Paper forms and spreadsheets look like a sound backup plan until a normal day arrives. A simple calculation shows how long yours would hold.
lead: Paper forms and spreadsheets look like a sound backup plan until a normal day arrives. A simple calculation shows how long yours would hold.
category: Business Continuity & Resilience
published_date: 2027-01-02
updated_date: 2027-01-02
eyebrow: Business Continuity & Resilience
problem_domain: Business Continuity & Resilience
problem_owner: Operations manager for the affected process, with the continuity or IT lead
budget_owner: Operations director or managing director
sources:
  - https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-34r1.pdf | https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-34r1.pdf
  - https://www.ncsc.gov.uk/collection/disruptive-cyber-attacks/preparing/1-prepare-business-continuity | https://www.ncsc.gov.uk/collection/disruptive-cyber-attacks/preparing/1-prepare-business-continuity
  - https://www.gov.uk/service-manual/technology/test-your-services-performance | https://www.gov.uk/service-manual/technology/test-your-services-performance
summary: Paper forms and spreadsheets look like a sound backup plan until a normal day arrives. A simple calculation shows how long yours would hold.
layout: plain
---
"We will do it manually" appears in many continuity plans, usually without a number next to it. The number decides whether the sentence is true. Four hundred orders a day at six minutes each is forty hours of work, and a team of three has perhaps twenty-one.

That is the whole argument, and it takes one line of arithmetic. Yet it is rarely done, because the fallback is normally tried with a handful of sample transactions in a quiet meeting room, where it works.

## What goes wrong at volume

A manual process does not slow down gently. Work arrives at its usual rate while the team clears it at a fraction of that rate, so the pile grows every hour. By mid-afternoon people are skipping fields. By the second day nobody is sure which forms have been captured. When the system returns, the pile has to be typed in while the new day's work is also arriving.

Imagine a pharmaceutical wholesaler in Polokwane whose order platform is hosted by a supplier. The supplier has an outage at 08:00. The plan says to take orders by phone on a printed form. The form asks for a customer code, but the codes are in the system that is down. Stock levels are in the same place. Two people answer phones that normally do not ring, because customers normally order online. The paper plan was sound in principle and never had a chance.

## The question behind the search

People look for manual workaround templates or downtime procedures. A template gives you a form. What you need to know is how many transactions the form can carry per hour, for how long, and which ones should go first when it cannot carry them all.

## What the guidance says about limits

The standard texts are cautious about manual working. The US standards institute NIST, in its [contingency planning guide](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-34r1.pdf), lists performing business processes by manual means as one recovery approach, and adds that it is typically acceptable only for short-term disruptions. Its sample plan includes an appendix for alternate processing procedures, with examples such as manual forms, capturing data on workstations for later upload, and queuing data input. Two of those three examples postpone the work. They do not finish it.

The UK's National Cyber Security Centre takes a similar line in its advice on [preparing for business continuity](https://www.ncsc.gov.uk/collection/disruptive-cyber-attacks/preparing/1-prepare-business-continuity). It says manual workarounds may provide short-term mitigation, asks organisations to risk assess them, and recommends testing plans regularly because many fail in practice.

Software teams have a habit worth borrowing. The UK government's service manual advises testing digital services with [realistic traffic loads](https://www.gov.uk/service-manual/technology/test-your-services-performance), then raising the load until something breaks and recording the breaking point. A manual process has a breaking point as well. Almost nobody writes it down.

## Do the sum

For each critical process, collect four figures:

1. **Arrivals.** Transactions per hour on an ordinary day, and on your busiest day. Take these from the system, not from memory.
2. **Handling time.** Minutes to complete one by hand, timed with a real form and an ordinary member of staff.
3. **Hands.** People who could truly be released, trained and seated. Leave out anyone who will be busy managing the incident.
4. **Re-entry time.** Minutes to capture each manual record once the system is back.

Capacity per hour is sixty divided by handling time, multiplied by hands. Suppose fifty orders arrive each hour, handling takes six minutes and three people are free. Capacity is thirty an hour, so the backlog grows by twenty every hour. After five hours, a hundred orders are waiting and a hundred and fifty more need to be typed in. At three minutes each, re-entry alone takes seven and a half hours of labour.

These are invented figures. Yours will differ, and the pattern will probably not.

## Who should own the figure

The operations manager for each process should own its capacity figure, because IT cannot know how long a picking slip takes to write. The continuity lead or IT manager brings the figures together. The operations director or managing director decides how much shortfall is acceptable and pays to close the rest.

A supplier outage is the usual trigger, since it removes a system you cannot repair yourself. Customer questionnaires, insurance renewals and a rapid rise in order volume also raise the question. Growth is easy to miss: a fallback that coped two years ago can fail today without anyone changing it.

## What the shortfall costs

Lost orders are the obvious item. Add overtime for re-entry, errors made in haste, duplicate deliveries, invoices that go out late, and customers who were told yes when the answer was no. The re-entry period is often longer than the outage and rarely appears in the plan. It has its own hazards, described in [restored data that nobody reconciles](/discovery/restored-data-that-nobody-reconciles-against-downstream-systems/).

## Closing the gap

There are four levers, and hiring more people for the day is the weakest of them.

- **Accept less.** Decide in advance which transactions are processed by hand. Hospital orders before retail, existing customers before new ones, anything above a set value first.
- **Capture less.** Strip the form to the fields needed to fulfil and bill. Everything else can wait for re-entry.
- **Prepare the data.** A daily export of customer codes, prices and stock, stored somewhere the outage cannot reach, removes most of the lookup time. The same preparation helps with [reports you cannot run during an outage](/discovery/critical-reports-you-cannot-produce-during-a-system-outage/).
- **Queue instead of process.** Sometimes it is better to take the request, promise a time and wait. A simple web form or shared sheet, set up beforehand, can also be imported later and cut re-entry sharply.

If the shortfall is still large, manual working is not your fallback for that process. Put the money into faster recovery, a second supplier or a stand-by system, and say so in the plan.

## Check your own plan

- Does each manual procedure state how many transactions per hour it can carry?
- Was it tested with the volume of a normal morning?
- Which information on the form can only be found in the failed system?
- Who decides which customers are served first?
- How long would re-entry take after a full day offline?

## What good looks like

The plan says something like: "By hand we can process thirty priority orders an hour for six hours. After that we stop accepting standard orders and switch to the message below." Staff have practised it at that rate. Managers know the point at which the fallback runs out, so the decision to escalate is made before the pile does it for them.

## Where Mellorca fits

We help teams measure fallback capacity, simplify the forms, and build capture tools that can be imported afterwards, through [digital operations improvement](/services/digital-operations-improvement/). Related guidance sits under [resilience and key-person risk](/topics/resilience-and-key-person-risk/), including why [tests in quiet weeks hide peak capacity gaps](/discovery/recovery-tests-in-quiet-weeks-hide-peak-capacity-gaps/).

## Practical next actions

1. Choose the one process that would hurt most if its system failed at 08:00 tomorrow.
2. Pull its hourly transaction counts for the last month.
3. Time three people completing the manual version with real details.
4. Calculate hourly capacity, the backlog after one day and the re-entry time.
5. Write a priority rule for what is processed when capacity is short.
6. Schedule a daily export of the reference data the manual form needs.
7. Repeat the sum every six months, or after any large change in volume.

## Common questions

### How long should a manual fallback be expected to last?

Work it out from your own backlog. The limit is the point where re-entry and waiting customers can no longer be cleared in a reasonable time, which for a busy process may be hours and not days.

### Do we have to test at full volume?

No. An hour at the normal arrival rate with the real team is enough to show whether work piles up. Use copies of yesterday's transactions so that nothing live is affected.

### Is a spreadsheet better than paper?

Usually, because it can be imported later. Make sure it is stored where you can reach it during the outage, and give each row a unique number so that nothing is captured twice.

*Method note: the wholesaler and all volumes in the worked example are illustrative. Use your own measured figures. The guidance cited is written mainly for government and larger organisations and is applied here in proportion to a smaller business.*
