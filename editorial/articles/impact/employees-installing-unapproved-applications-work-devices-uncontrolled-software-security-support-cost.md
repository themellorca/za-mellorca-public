---
hub: impact
record_id: CPS-144
slug: employees-installing-unapproved-applications-work-devices-uncontrolled-software-security-support-cost
title: Unapproved Apps on Work Devices: The Security and Support Cost of Free Software
description: Free utilities, browser extensions and apps connected to work accounts never pass through procurement. Each one adds support work and a route into company data that nobody has reviewed.
lead: Free utilities, browser extensions and apps connected to work accounts never pass through procurement. Each one adds support work and a route into company data that nobody has reviewed.
category: Information Security
published_date: 2026-12-19
updated_date: 2026-12-19
eyebrow: Information Security
commercial_domain: Information Security
primary_pain: Employees install free utilities, portable programs and browser extensions, and connect outside apps to work accounts, without any review or approval
primary_cost_mechanism: Extra support tickets and slower diagnosis, malware and mailbox compromise through unreviewed software, company data uploaded to outside services, licence breaches and larger clean-up projects later
sources:
  - Protecting Against Malicious Use of Remote Monitoring and Management Software - CISA | https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-025a
  - Configure How Users Consent to Applications - Microsoft Entra ID | https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/configure-user-consent
related:
  - The Contractor Who Never Logged Out: The Cost of Forgotten Vendor Access | /impact/vendors-access-systems-after-work-complete-forgotten-third-party-access-security-cost/
  - Guests on the Business Network: The Hidden Cost of Poor Separation | /impact/guest-devices-sharing-network-with-business-systems-poor-network-separation-financial-security-risk/
  - Suppliers With Broad System Access: The Cost When One of Them Is Breached | /impact/third-party-suppliers-broad-access-business-systems-supplier-security-exposure-cost/
summary: Free utilities, browser extensions and apps connected to work accounts never pass through procurement. Each one adds support work and a route into company data that nobody has reviewed.
layout: plain
---
## A free PDF converter and a calendar add-on

At a Gqeberha logistics company, a dispatcher installed a free PDF converter found through a search engine, because the approved software could not merge delivery notes. A sales representative added a browser extension that promised to find email addresses on company websites. A manager connected a free scheduling app to the company email account by clicking "accept" on a permissions screen that asked to read and send mail. None of them paid for anything, and none of them thought they were doing anything wrong.

Within a month, the IT provider was handling pop-up advertising on the dispatcher's computer, a browser that redirected searches, and a support ticket about emails apparently sent by the manager that the manager had not written. The scheduling app had been granted access to the mailbox, and its developer's account had been compromised. Cleaning up took several days across three machines and one mailbox, and two customers had to be warned not to act on the messages they had received.

## Installed, not bought

Unapproved software is often discussed as a spending problem, covered in our article on [software bought without approval](/impact/software-bought-without-approval-shadow-it-cost/). A larger share of the risk comes from software that costs nothing: free utilities, browser extensions, mobile apps, remote-control tools and third-party apps connected to company accounts. These never pass through procurement, so nobody reviews them.

There are four common routes:

- **Desktop installs**, where staff have the rights to install programs. Our article on [unneeded local administrator rights](/impact/local-administrator-rights-unneeded-unmanaged-device-changes-support-security-cost/) covers why those rights are so often left in place.
- **Portable programs** that run without being installed, and so slip past controls that only block installation.
- **Browser extensions**, which can often read and change the content of every website the user visits, including web email and online banking.
- **Connected apps**, where an employee signs in to an outside service with a work account and grants it permission to read mail, files or calendars.

## What the evidence shows

The United States Cybersecurity and Infrastructure Security Agency, with the National Security Agency and MS-ISAC, published an advisory on [malicious use of legitimate remote monitoring and management software](https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-025a). It describes criminals persuading staff to download legitimate remote-access tools as portable executables, which do not require administrator privileges and can run even where installation is blocked or audited. Its recommended mitigations include auditing which tools are authorised, application controls that allow only approved programs, and blocking both the installation and the execution of unauthorised portable tools.

For connected apps, Microsoft's documentation on [configuring how users consent to applications](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/configure-user-consent) explains that by default users can allow an application to access their own mailbox without an administrator's approval. To reduce the risk of malicious applications tricking users into granting access, Microsoft recommends allowing user consent only for apps from verified publishers, and offers an admin consent workflow so staff can request approval for apps they need. Many small businesses have never looked at this setting.

## How uncontrolled software becomes cost

The figures below are illustrative.

### Support time

Every unapproved program adds variation. Conflicts, crashes, adware and slow machines generate tickets that take longer to diagnose because the technician does not know what is installed. If 40 staff each generate one extra support hour a year from unapproved software, and the provider charges R650 an hour, the direct cost is around R26,000 a year, plus the staff time lost while machines are being fixed.

### Security incidents

Free utilities from unofficial download sites can be bundled with unwanted software. Extensions change ownership and are updated with harmful code. Connected apps hold standing access to mailboxes long after anyone remembers granting it. Each is a route into the business that bypasses the controls it has paid for. A compromised mailbox used to send false banking details to customers can lead to direct financial loss and damaged relationships.

### Data leaving the business

Converters, translation tools and AI writing extensions often upload the documents they process. Client contracts, payroll files and ID documents can end up on outside servers with no agreement covering their use. This connects to the risks described in [having no rules for company information entered into AI tools](/impact/no-rules-for-company-information-entered-into-ai-tools-compliance-cost/).

### Licence exposure

Some software is free only for personal use. Using it commercially can breach the licence terms, and software vendors do audit businesses.

### Clean-up projects

When a business eventually standardises its devices, every unapproved program has to be found, assessed and removed or replaced. The longer the drift continues, the larger that project becomes.

## Why businesses tolerate it

Restricting installs feels like an obstacle to getting work done, and staff often install tools because the approved software genuinely does not meet their needs. Owners do not want to be the bottleneck for every small request. IT providers may not have been asked to set controls. Connected-app consent is invisible to most managers; they do not know it exists, let alone that staff have used it.

## The commercial trigger point

The trigger is usually a compromised mailbox traced to a connected app, a remote-access scam that started with a downloaded tool, a malware infection on one machine, or a client security questionnaire asking how software installation is controlled. Another is a device refresh, when the business discovers that no two computers have the same software on them.

## What better looks like

A well-run business keeps a short list of approved software and a quick way for staff to request something new, with an answer in a day or two. Staff do not have administrator rights on their everyday accounts. Application control allows approved programs and blocks others, including portable ones. Browser extensions are limited to an approved list. User consent to connected apps is restricted to verified publishers and low-risk permissions, with an admin approval workflow for the rest. Every quarter, the IT provider reports on installed software and connected apps, and removes anything unapproved. Staff get the tools they need, and the business knows what is running.

## Practical next actions

1. **Find out what is already installed.** Ask your IT provider for a software inventory across all computers and a list of browser extensions.
2. **Review connected apps.** Check which third-party apps have been granted access to company email, files and calendars, and revoke those nobody can justify.
3. **Restrict user consent.** Limit staff to consenting only to verified-publisher apps with low-risk permissions, and switch on an admin approval workflow.
4. **Remove everyday administrator rights.** Give staff standard accounts and handle installs through the IT provider or a self-service catalogue.
5. **Publish an approved software list and a request route.** Make it faster to ask than to work around.
6. **Introduce application control in stages.** Start in audit mode to see what would be blocked, then enforce once the approved list is complete.

Free software is rarely free to the business. The cost shows up later, in support tickets, clean-ups and incidents that began with a single click.
