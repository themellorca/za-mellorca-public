---
hub: discovery
record_id: DISC-400
slug: how-to-prove-a-service-has-truly-recovered
title: "It is back up" is not proof: how to know a service has truly recovered
description: A green light tells you a server answers. Agree the evidence that lets you say the business is working again, and who has the authority to say it.
lead: A green light tells you a server answers. Agree the evidence that lets you say the business is working again, and who has the authority to say it.
category: Business Continuity & Resilience
published_date: 2027-01-02
updated_date: 2027-01-02
eyebrow: Business Continuity & Resilience
problem_domain: Business Continuity & Resilience
problem_owner: Owner of the affected business service, with the IT manager supplying technical evidence
budget_owner: Operations director or managing director
sources:
  - https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf | https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf
  - https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-34r1.pdf | https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-34r1.pdf
  - https://learn.microsoft.com/en-us/azure/well-architected/reliability/disaster-recovery | https://learn.microsoft.com/en-us/azure/well-architected/reliability/disaster-recovery
summary: A green light tells you a server answers. Agree the evidence that lets you say the business is working again, and who has the authority to say it.
layout: plain
---
A service has recovered when the people who depend on it can complete their work, with correct data, at normal volume, and somebody with authority has said so on the strength of evidence. Anything short of that is progress.

The distinction sounds fussy until you have declared victory twice in one day. At 11:20 the technician reports that the server is up. At 11:25 the managing director tells customers. At 12:10 the debtors team finds that yesterday's receipts are missing. At 14:00 the system slows to a crawl because everyone has logged in at once. The second apology is harder to write than the first.

## Three people, three meanings

Ask around during an incident and you will hear the word "recovered" used for different things. To the supplier it means their platform is responding. To IT it means the application opens. To the sales desk it means a quote can be sent, accepted and turned into an order. All three are honest, and only the last one matters to a customer.

Without an agreed definition, the loudest or most senior voice decides. The usual result is an early announcement, followed by a slow discovery of what is still broken.

## What the buyer is looking for

Someone searching for recovery validation or a disaster recovery checklist usually already has a checklist for restoring. What is missing is the list that comes after it: the tests that must pass before the word "recovered" may be used, and the record that they did.

## The standards are clear on this point

The [NIST Cybersecurity Framework 2.0](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf) treats it as two separate outcomes. In one, the integrity of restored assets is verified, services are restored and normal operating status is confirmed. In the next, the end of recovery is declared based on criteria, and the documentation is completed. The phrase to notice is "based on criteria". The criteria have to exist before the incident.

NIST's older [contingency planning guide](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-34r1.pdf) shows what they might contain. It separates data testing, which checks that data has been recovered completely and is current to the last available backup, from functionality testing, which checks that the system is ready for normal operations. Only then is recovery declared and logged. Its sample test plan is refreshingly ordinary: log in, run a report, confirm that the last known transaction appears, and write down who checked.

Microsoft's [disaster recovery guidance](https://learn.microsoft.com/en-us/azure/well-architected/reliability/disaster-recovery) adds the human side. It asks teams to name owners for declaring a disaster, for closing an incident and for performing testing and validation. Those can be different people, and it helps if the person who did the repair is not the only one who checks it.

## Four kinds of evidence

For each important service, agree one or two tests under each heading.

- **It works from end to end.** A real user completes a real task: a quote becomes an order, a payment is allocated, a job card is printed. Opening the login page does not count.
- **The data is right.** The last transaction before the failure is present, or you know exactly what is missing. Totals for the day agree with a source outside the system, such as the bank or the card processor.
- **The connections are alive.** A change made in one system appears in the next, and waiting items have cleared.
- **It holds under load.** The service has carried normal traffic for an agreed period, perhaps an hour of ordinary trading, without errors climbing.

Write the expected result beside each test. "Check invoices" can be passed by anybody. "Invoice totals for the 14th equal R-value in last night's report" cannot be passed by accident.

## Use stages, so that you can be honest sooner

Proof takes time and customers want news. Three labels allow both.

1. **Restored.** The technical work is done. Internal testers only.
2. **Working with limits.** The end-to-end tests pass and users are back, with known gaps listed.
3. **Recovered.** All four kinds of evidence are in, the backlog is cleared or has an owner, and the named person has signed.

Tell customers which stage you are in. "Orders are open again, and we are still checking those placed before 09:00" earns more trust than a cheerful message withdrawn an hour later. For the communication side, see [who tells customers what during an outage](/discovery/who-tells-customers-what-during-an-outage/).

## Who owns the declaration

The owner of the business service should declare it: the head of sales operations for ordering, the financial manager for billing. IT supplies the technical evidence and the supplier supplies its own confirmation. The operations director or managing director pays for the tests and receives the record.

Interest in this rises after a supplier outage, because the supplier's status page is then the only evidence anyone has. Status pages describe the supplier's platform. They cannot see your data, your settings or your connections.

## What false recovery costs

Work done on incomplete data has to be found and redone. Staff return, are sent away again and stop believing announcements. Problems found days later are harder to trace to the incident. If a customer or insurer asks how long you were down, the answer depends on an end time nobody recorded. A disputed end time also weakens any claim under a supplier's service agreement.

## Why it was never defined

Recovery plans are written by the people who restore systems, and restoring ends when the system starts. Tests follow the same shape, a limitation we explore in [restore tests that prove the files return, not that the service works](/discovery/restore-tests-prove-the-files-return-not-that-the-service-works/). Everyone is also tired and eager to finish, which is a poor moment to invent a standard.

## Where do you stand?

- For your most important service, who is allowed to say it has recovered?
- What must they see before saying so?
- Could you show a customer the evidence from the last incident?
- Do you know the last transaction recorded before the failure?
- When did you last find a problem after announcing that all was well?

## What good looks like

Each critical service has a one-page recovery proof with six to ten tests, expected results and a named owner. During an incident the page is filled in as tests are run. The declaration carries a time and a name. Afterwards the page goes into the incident file, and tests that missed something are improved.

## Where Mellorca fits

We help service owners write recovery criteria, build the comparison reports behind them and rehearse the declaration, usually starting with a [digital systems audit](/services/digital-systems-audit/). Our [resilience topic](/topics/resilience-and-key-person-risk/) also covers [organising recovery plans around business services](/discovery/why-recovery-plans-should-be-organised-around-business-services-not-servers/), which makes this step far easier.

## Practical next actions

1. Pick one service and write a single sentence that says what "recovered" means for its users.
2. List two tests for each of the four kinds of evidence, with expected results.
3. Name the person who declares recovery and a stand-in.
4. Find an independent source to compare data with, such as bank or card records.
5. Agree the three stage labels and add them to your customer message templates.
6. Use the page in your next restore test and time how long the proof takes.

## Common questions

### Is the supplier's status page enough?

No. It tells you that their platform is working in general. You still need to confirm that your own data, users and connections are complete.

### How long should we watch a service before declaring recovery?

Long enough to see a normal busy period. For many office systems that is an hour or two of ordinary use, while anything with a nightly job should be checked again the next morning.

### What if some data is permanently lost?

You can still declare recovery, provided the loss is measured, recorded and accepted by the service owner. State the exact window affected and how those records will be recreated.

*Method note: the incident timeline is illustrative. NIST publications are written for US federal and general use and are applied here in proportion. They are not South African legal requirements.*
