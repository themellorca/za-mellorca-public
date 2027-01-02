---
hub: impact
record_id: CPS-437
slug: critical-web-services-one-developer-agency-supplier-dependency-financial-risk
title: When One Developer Holds the Keys: The Risk of Website Supplier Dependency
description: Your domain, hosting, email routing and admin logins may sit with a single developer or agency. The arrangement works until they become unavailable, raise prices or part ways, and then control of your online business is not yours.
lead: Your domain, hosting, email routing and admin logins may sit with a single developer or agency. The arrangement works until they become unavailable, raise prices or part ways, and then control of your online business is not yours.
category: Digital Infrastructure
published_date: 2027-01-02
updated_date: 2027-01-02
eyebrow: Digital Infrastructure
commercial_domain: Digital Infrastructure
primary_pain: The domain, hosting, website administration and connected online accounts are controlled by one developer or agency rather than by the business
primary_cost_mechanism: Stalled changes and lost opportunities, weak negotiating position on fees, emergency recovery or rebuild costs if the supplier becomes unavailable, email and website downtime, and security exposure from unreviewed shared credentials
sources:
  - https://www.icann.org/resources/pages/benefits-2013-09-16-en | https://www.icann.org/resources/pages/benefits-2013-09-16-en
  - https://www.ncsc.gov.uk/collection/supply-chain-security | https://www.ncsc.gov.uk/collection/supply-chain-security
summary: Your domain, hosting, email routing and admin logins may sit with a single developer or agency. The arrangement works until they become unavailable, raise prices or part ways, and then control of your online business is not yours.
layout: plain
---
## The phone call nobody wants to make

A Durban property management firm wants to add an online maintenance request form to its website. The owner emails the developer who built the site six years ago. No reply. A week later, a message arrives from the developer's partner: he has emigrated and is not taking on work. The firm then discovers that the domain name is registered in the developer's name, the hosting account is on his personal card, the website administrator password was never shared, and the email for the whole company runs through the same hosting package. Nothing is broken yet. But the business has no way to change, move or even renew the service it depends on.

This situation is common in small and mid-sized businesses. A trusted individual or small agency set things up, the arrangement worked, and over the years the business stopped asking who actually controls its website, domain, email routing, payment plugin settings and analytics accounts. The answer only matters on the day the relationship ends, and by then the cost of finding out is high.

## Why businesses accept the dependency

Supplier dependency rarely starts as a decision. It builds up through convenience:

- **Setup was delegated completely.** The developer registered the domain and opened the hosting account because it was quicker than walking the owner through it.
- **The relationship is personal.** The developer is a friend, a relative or a long-standing contact, and asking for passwords feels like a statement of distrust.
- **Things keep working.** A site that stays online for years gives no prompt to review who holds the keys.
- **Nobody internal owns the website.** Marketing uses it, finance pays for it and operations relies on its forms, but no one is accountable for the underlying assets.
- **Documentation was never part of the brief.** The original quote covered design and build, not a record of how the site is hosted, configured and connected.

## What is actually at risk

The website itself is only the visible part. The critical assets are usually these:

- **The domain name.** Whoever is listed as the registrant controls renewal, transfer and the DNS settings that point the domain at the website and the email service. ICANN's summary of [registrant benefits and responsibilities](https://www.icann.org/resources/pages/benefits-2013-09-16-en) makes clear that the registrant carries responsibility for the registration, must keep contact details accurate and must respond to registrar inquiries. If the registrant is the developer, the business is relying on someone else to meet those obligations.
- **DNS and email routing.** Changing email provider, adding a verification record for a new tool or fixing a mail delivery problem all require DNS access.
- **Hosting and backups.** The hosting account holds the site files, the database and often the only backups.
- **Administrator accounts.** The content management system, the store, the form tool and the analytics and advertising accounts each have their own owner.
- **Custom code.** Bespoke functions may exist only on the server or on the developer's laptop, with no shared repository.

## How dependency becomes cost

### Stalled changes and lost opportunities

When the only person who can make a change is slow or unavailable, campaigns launch late, new services wait for a web page and price changes take weeks. Each delay has an opportunity cost, even if it never appears in the accounts.

### Weak negotiating position

A supplier who knows the business cannot easily leave has little reason to keep prices competitive or response times short. Hosting and maintenance fees creep up because there is no practical alternative. A related piece on [infrastructure only one supplier understands](/impact/infrastructure-only-one-supplier-understands-dependency-negotiating-power-cost/) covers this effect for networks and servers; the website version is often worse because the domain itself can be held hostage.

### Emergency recovery

If the supplier disappears, falls ill, closes or ends the relationship badly, the business pays to recover access. That can mean disputes with registrars, rebuilding a site from scratch because files cannot be retrieved, and days without working email. A simple illustrative case: a site that cost R60,000 to build may cost a similar amount again to rebuild, plus several days of lost enquiries and staff time spent on the recovery, all to regain something the business already paid for.

### Security exposure

Shared or personal credentials that are never rotated, and supplier access that is never reviewed, are security weaknesses in their own right. The guidance on [vendors keeping access after work is complete](/impact/vendors-access-systems-after-work-complete-forgotten-third-party-access-security-cost/) explains why this matters even when the supplier is entirely trustworthy.

## The wider supply chain view

The UK National Cyber Security Centre's [supply chain security guidance](https://www.ncsc.gov.uk/collection/supply-chain-security) notes that many organisations lose sight of their supply chains and that a weak link can cause damage and disruption. Its principles start with understanding the risks and then establishing control. For a small business, that translates into a short, practical question: if this supplier stopped answering tomorrow, which parts of our online presence could we still operate, change and move?

The point is not to replace a good developer or agency. It is to make sure the relationship is a service arrangement the business could exit, rather than a dependency it cannot. As the insight on why [key-person dependency is a systems problem](/insights/key-person-dependency-is-a-systems-problem/) argues, the fix is usually ownership and documentation, not a different person.

## The commercial trigger point

The best time to act is while the relationship is healthy. Common triggers are a domain renewal notice going to someone outside the business, a request for a change that takes weeks, a price increase with no explanation, a planned move to a new email or ecommerce platform, or the supplier mentioning retirement or a change in their own business. Any one of these is a signal to secure ownership before it becomes urgent.

## What better looks like

In a well-run arrangement, the business is the registrant of its own domain, using a role-based company email address rather than one person's mailbox. Hosting, DNS, the content management system, analytics and payment accounts are held in the company's name, with the supplier given their own named login that can be removed. A short handover document lists every account, what it does, who pays for it and when it renews. Code and configuration are stored somewhere the business can reach, and backups exist outside the hosting account. The supplier is still valued; the business can simply continue without them if it has to.

## Practical next actions

1. **Check the domain registrant today.** Look up who is listed as registrant and which email receives renewal notices, and move both to the company if needed.
2. **List every web-related account.** Include registrar, DNS, hosting, email, content management, forms, store, payment gateway, analytics and advertising, with the owner of each.
3. **Move ownership to the business.** Make the company the account owner and give the developer or agency their own user, rather than the other way round.
4. **Ask for a handover pack.** Request hosting details, a list of plugins or custom code, where backups are kept and how changes are deployed.
5. **Keep an independent backup.** Store a recent copy of the site files and database outside the hosting account.
6. **Put it in the contract.** Add clauses covering account ownership, documentation and an orderly exit to any maintenance agreement.

## Common questions

### Will asking for access damage the relationship with our developer?

Most professional suppliers expect clients to own their accounts and are happy to work through named logins. Framing the request as business continuity rather than distrust usually makes the conversation straightforward.

### What should we secure first if we can only do one thing?

Start with the domain name and DNS, because they control both the website and email. Once the business is the registrant with a company email address, most other problems become recoverable.

### Is this only a risk with freelancers, not agencies?

Agencies can create the same dependency if accounts sit under the agency's name or if one staff member holds all the knowledge. The test is the same: could the business keep operating and change supplier if the relationship ended?

A website that only one outside person can operate is not really an asset of the business. Securing ownership is inexpensive while relations are good, and it protects the revenue, email and reputation that depend on the site. Mellorca's work on [resilience and key-person risk](/topics/resilience-and-key-person-risk/) and its [digital infrastructure](/services/digital-infrastructure/) service cover how to put that ownership in place.
