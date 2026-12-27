---
hub: patterns
record_id: PAT-375
slug: why-security-architecture-is-part-of-commercial-resilience
title: Why Security Architecture Is Part of Commercial Resilience
description: How systems are separated, how administrator rights are arranged and where backups live decide whether one bad click stops a factory. Why leadership should treat security design as a continuity decision.
lead: How systems are separated, how administrator rights are arranged and where backups live decide whether one bad click stops a factory. Why leadership should treat security design as a continuity decision.
category: Security, Access & Operational Risk
published_date: 2026-12-27
updated_date: 2026-12-27
eyebrow: Security, Access & Operational Risk
pattern_family: Security, Access & Operational Risk
observable_condition: A single compromised office device spreads to production, finance, dispatch and backups because systems share one network and administrator account, while security assurance to customers lists products rather than design.
primary_identification: Security architecture treated as technical detail: systems were connected by convenience and never designed around which business functions must keep running, so the blast radius of any incident is the whole business.
commercial_value_dimensions: Resilience, revenue continuity, customer retention and recovery cost
sources:
  - Secure design principles | https://www.ncsc.gov.uk/collection/cyber-security-design-principles
  - SP 800-160 Vol. 2 Rev. 1, Developing Cyber-Resilient Systems: A Systems Security Engineering Approach - CSRC | https://csrc.nist.gov/pubs/sp/800/160/v2/r1/final
related:
  - Why Security Controls Get Bypassed by Bad Processes | /patterns/why-security-controls-get-bypassed-by-bad-processes/
  - When AI agents can act but governance cannot see them | /patterns/when-ai-agents-can-act-but-governance-cannot-see-them/
  - The Risk of Automating a Process With Excessive Permissions | /patterns/the-risk-of-automating-a-process-with-excessive-permissions/
summary: How systems are separated, how administrator rights are arranged and where backups live decide whether one bad click stops a factory. Why leadership should treat security design as a continuity decision.
layout: plain
---
## Observable condition

A food packaging manufacturer in Ekurhuleni runs two sites: an office and warehouse, and a production plant a few kilometres away. One morning, a salesperson opens an attachment that looks like a customer order. By the afternoon, files on the shared drive are being encrypted, and by evening the production scheduling PCs, the ERP server and the dispatch system are all affected.

The production machinery itself was never targeted. It stopped because the scheduling and dispatch systems sat on the same network as the office laptops, signed in with the same shared administrator account, and the backup server was reachable from all of them. The plant could not plan runs or print delivery notes. Retail customers with tight delivery windows started asking where their stock was.

A few months earlier, one of those customers had sent a security questionnaire as part of a contract renewal. The answers listed the firewall, the antivirus product and the backup service. All were in place. None of them changed how far the incident could spread.

## Realisation

The size of the incident was decided years before it happened, by how the systems were connected. Security architecture means how systems are separated, how identity and administrator rights are arranged, where backups live and what can reach what. It determines how much of the business is affected when something goes wrong, and therefore how much of the business keeps trading.

That makes it a commercial question, not a technical detail. The choice to put everything on one network with one administrator account was made for convenience, and it set the business's exposure to a single bad click.

**Realisation prompt:** if one office laptop were compromised tomorrow, which other systems could it reach, and which customer commitments would you be unable to meet as a result?

## Identification

This is a pattern of security architecture treated as a technical detail rather than a business design decision. The visible symptom is incidents and outages that spread much further than expected, and customer assurance answered with a list of products. The common assumption is that security is a matter of buying the right tools. The structural cause is that the architecture grew by convenience and was never designed around which business functions must keep running.

The recovery side of the same problem is covered in the pattern on [why backups do not equal business resilience](/patterns/why-backups-do-not-equal-business-resilience/), and the cost of one specific design choice is examined in the Impact page on [critical systems that are not separated from employee traffic](/impact/critical-systems-not-separated-from-employee-traffic-flat-network-financial-security-cost/). This pattern takes a step back: it is about leadership treating architecture decisions as decisions about revenue and continuity.

## Diagnosis

- **Everything is connected by default.** Office devices, production systems, finance and backups share one network and one identity setup because that was simplest to install.
- **Administrator power is concentrated.** One shared account, or a small number of everyday accounts, can change everything, so taking over one account means taking over the business.
- **Recovery lives inside the blast zone.** Backups and recovery tools can be reached and damaged from the same environment they are meant to restore.
- **Nobody has mapped functions to systems.** The business has never written down which systems production, dispatch and invoicing depend on, so nobody knows what must be protected first.
- **Architecture is decided one purchase at a time.** Each new system is connected wherever is easiest by whoever installs it, so the overall design is the accidental sum of many installs.

Established design guidance treats this as a deliberate engineering choice. The National Cyber Security Centre's [cyber security design principles](https://www.ncsc.gov.uk/collection/cyber-security-design-principles) group their advice into establishing the context, making compromise difficult, making disruption difficult, making compromise detection easier and reducing the impact of compromise, on the assumption that an attacker who gains a foothold will try to move further. NIST's [guidance on developing cyber-resilient systems](https://csrc.nist.gov/pubs/sp/800/160/v2/r1/final) describes the aim as systems that can anticipate, withstand, recover from and adapt to adverse conditions, and frames it as reducing the business risk of depending on technology. Both put the outcome, not the product, at the centre.

## Commercial impact

The commercial value at stake is resilience, revenue continuity, customer retention and the cost and duration of recovery.

When architecture limits how far an incident spreads, a compromised laptop is an inconvenience. When it does not, the same laptop can stop production, dispatch and invoicing together, and the business loses trading days, not just files.

Customers notice the difference. Retailers and larger buyers increasingly ask suppliers how they are protected, and a business that can describe how its critical functions are separated and recovered gives a more credible answer than one that lists products. Losing a key account after a long outage can cost more than the incident itself.

Recovery cost depends on architecture too. Rebuilding a few separated systems is a contained job. Rebuilding a whole environment where everything trusted everything else takes longer, costs more and leaves more doubt about whether the attacker is truly gone.

## Common misidentification

The usual response is to buy another security product. Products matter, but a better antivirus does not change the fact that one account can reach everything.

Another response is to rely on cyber insurance. Insurance can help with costs, but it does not keep the factory running or restore a customer's confidence.

A third is to treat architecture as a one-off project for the IT provider. Without a business view of which functions matter most, the provider can only guess what to protect first.

## Possibility

In a better state, leadership has a short list of the business functions that must keep running, and the systems each one depends on. Those systems are separated from everyday office devices so that a problem in one area does not automatically reach the others. Administrator rights use separate, protected accounts. Backups are kept where a compromised environment cannot reach them, and recovery is tested in the order the business needs. Every new system is connected according to that design, not wherever is easiest.

## Intervention

Start with the business, not the network diagram. Once leadership has agreed what must keep running, the architecture work has a clear brief and can be done in stages.

## Practical next actions

1. **Name the critical functions.** Agree with leadership which activities, such as production, dispatch, invoicing or customer service, must keep running or recover first.
2. **Map their dependencies.** For each function, list the systems, devices, accounts and suppliers it relies on.
3. **Trace what can reach them.** Ask your IT provider to show which other devices and accounts can connect to those systems today.
4. **Separate administrator access.** Replace shared administrator accounts with individual, protected accounts used only for administration.
5. **Move recovery out of reach.** Make sure at least one backup copy cannot be changed or deleted from the main environment, and test restoring a critical system.
6. **Set a connection rule for new systems.** Require every new system to be placed and connected according to the agreed design before it goes live.

## Common questions

### Is security architecture only relevant for large businesses?

No. Smaller businesses often have flatter, more shared setups, so one compromised account can reach more of the business. Proportionate changes, such as separating critical systems and administrator accounts, can make a large difference without a large budget.

### Do we need to rebuild everything to improve our architecture?

Usually not. Most improvements can be made in stages, starting with the systems behind your most critical functions and the accounts that can reach them. Each stage reduces how far a future incident can spread.

### How does this help with customer security questionnaires?

It lets you answer with how your critical functions are protected and recovered, rather than with a list of products. Customers can judge that kind of answer more easily, and it is easier to keep accurate as your systems change.

## Diagnostic questions

- Which business functions must keep running if one office device is compromised?
- Can everyday office devices reach your production, finance or dispatch systems directly?
- How many accounts can change everything in your environment, and are any of them shared?
- Could your backups be reached and damaged from the same network they protect?
- Who decides where a new system is connected, and against what design?

## Article summary

Security architecture decides how far an incident spreads and therefore how much of the business keeps trading. When systems are connected for convenience, with shared administrator accounts and backups inside the same environment, one compromised device can stop production, dispatch and invoicing together. Treating architecture as a leadership decision, starting from critical business functions, turns security into part of commercial resilience. Design and delivery of that kind of separation sits within [digital infrastructure](/services/digital-infrastructure/), and related reading is collected under [resilience and key-person risk](/topics/resilience-and-key-person-risk/). If this condition is familiar in your business, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can examine how your systems are connected and what that means for continuity and how Mellorca may be able to help.
