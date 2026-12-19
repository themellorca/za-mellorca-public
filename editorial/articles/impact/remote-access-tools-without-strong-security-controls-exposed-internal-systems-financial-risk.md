---
hub: impact
record_id: CPS-145
slug: remote-access-tools-without-strong-security-controls-exposed-internal-systems-financial-risk
title: Remote Access Without Strong Controls: The Risk of Exposing Internal Systems
description: Remote desktop left open to the internet and remote-control apps protected only by a password are common routes for ransomware and fraud. The fix is mostly configuration, but the risk stays invisible until it is used.
lead: Remote desktop left open to the internet and remote-control apps protected only by a password are common routes for ransomware and fraud. The fix is mostly configuration, but the risk stays invisible until it is used.
category: Information Security
published_date: 2026-12-19
updated_date: 2026-12-19
eyebrow: Information Security
commercial_domain: Information Security
primary_pain: Remote desktop and remote-control tools are exposed to the internet or left running unattended, protected only by passwords, without multi-factor authentication or session logs
primary_cost_mechanism: Ransomware downtime and lost trading days, remote-control payment fraud, incident response and rebuild costs, personal-information exposure and insurer or client consequences
sources:
  - Guide to Securing Remote Access Software - CISA | https://www.cisa.gov/resources-tools/resources/guide-securing-remote-access-software
  - Protecting Against Malicious Use of Remote Monitoring and Management Software - CISA | https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-025a
  - Identity and access management | https://www.ncsc.gov.uk/collection/10-steps/identity-and-access-management
related:
  - Passwords in Spreadsheets and Chats: The Business Risk of Insecure Storage | /impact/business-passwords-stored-documents-spreadsheets-chat-credential-risk/
  - Sensitive files open to everyone: The cost of permissions nobody manages | /impact/sensitive-files-open-to-everyone-unmanaged-permissions-overexposure-privacy-cost/
  - Laptops Secured, Phones Ignored: The Risk of Incomplete Device Security | /impact/mobile-phones-tablets-unprotected-work-devices-incomplete-device-security-financial-risk/
summary: Remote desktop left open to the internet and remote-control apps protected only by a password are common routes for ransomware and fraud. The fix is mostly configuration, but the risk stays invisible until it is used.
layout: plain
---
## The server anyone could knock on

A Bloemfontein wholesaler ran its stock and accounting software on a small server in the back office. To let the financial manager work from home, the IT technician had opened the server's remote desktop port to the internet, protected by a username and password. Separately, the owner had installed a popular remote-control app on the reception computer years earlier so a software supplier could dial in, and it had been left running with a saved password. Neither had multi-factor authentication. Neither was logged.

One Monday the stock system would not open. Files on the server had been encrypted overnight and a ransom note was on the desktop. The investigation later found repeated password-guessing attempts against the exposed remote desktop over several weeks, followed by a successful sign-in using a weak password. The business could not invoice for nine trading days while systems were rebuilt and data was recovered from backups that were, fortunately, held elsewhere.

## Convenience that opens a door

Remote access is now normal. Staff work from home, IT providers support machines without visiting, and software vendors troubleshoot directly. The tools that make this possible are legitimate and useful. The problem is not that businesses use remote access; it is that they use it without the controls that make it safe.

Common weak arrangements include:

- remote desktop on a server or computer exposed directly to the internet;
- remote-control apps installed permanently, set to accept connections unattended;
- remote access protected only by a password, often shared or reused;
- several different remote tools on the same machines, added by different suppliers over time;
- no record of who connected, when, or what they did.

## What the evidence shows

The United States Cybersecurity and Infrastructure Security Agency's [guide to securing remote access software](https://www.cisa.gov/resources-tools/resources/guide-securing-remote-access-software) warns that cyber threat actors increasingly co-opt these tools to reach victim systems. A related joint advisory on [malicious use of legitimate remote monitoring and management software](https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-025a) describes a campaign in which criminals used well-known remote-access products to take control of victims' computers in a refund scam. It notes that this kind of software generally does not trigger antivirus alerts, so the attacker's activity looks like normal support. It recommends auditing which remote tools are authorised, allowing only approved ones, permitting them only through approved routes such as a VPN, blocking common remote-access ports at the network edge and reviewing logs for unusual use.

The UK National Cyber Security Centre's guidance on [identity and access management](https://www.ncsc.gov.uk/collection/10-steps/identity-and-access-management) adds the identity side: require multi-factor authentication for administrative access, use separate accounts for privileged work, and log and monitor sign-in events for signs of compromise such as unexpected locations or repeated failed attempts.

## How weak remote access becomes cost

The figures below are illustrative and should be replaced with your own.

### Downtime

Remote access gives an attacker the same view of the system as a legitimate user, which is why it is a common route for ransomware. If a business turns over R1.2 million a month across about 22 trading days, each day without the ability to trade or invoice puts roughly R55,000 of revenue at risk, before counting staff paid to wait and customers who go elsewhere. Our article on [not knowing the hourly cost of downtime](/impact/not-knowing-hourly-cost-of-downtime/) explains how to calculate your own figure.

### Fraud

Remote-control scams often target finance staff or owners, either by persuading them to install a tool or by abusing one that is already there. An attacker with control of a computer that is signed in to online banking or the accounting system can capture or redirect payments.

### Incident response and rebuild

Once an attacker has used remote access, the business cannot easily tell what else they touched. Outside investigators are usually needed, systems may have to be rebuilt rather than cleaned, and every password may need to change. These costs rise quickly when there are no logs to narrow down what happened.

### Data exposure

If the system reached through remote access holds customer, supplier or employee personal information, the business must assess whether it has been compromised and may need to notify the Information Regulator and affected people.

### Supplier and insurer consequences

Cyber insurers now ask specifically about exposed remote desktop and multi-factor authentication on remote access. An inaccurate answer can affect a claim. Clients may also ask suppliers how remote access is secured before awarding contracts.

## Why businesses tolerate it

Remote access was usually set up in a hurry, to solve an immediate problem: a lockdown, a supplier who needed to dial in, a manager working from home. It worked, so nobody revisited it. Owners often do not know which tools are installed or which ports are open, and suppliers are reluctant to change an arrangement that lets them support customers quickly. The risk is invisible until it is used. Related problems with [shared passwords](/impact/shared-passwords-lost-accountability-breach-exposure/) and [supplier access left open after work is done](/impact/vendors-access-systems-after-work-complete-forgotten-third-party-access-security-cost/) often sit alongside weak remote access.

## The commercial trigger point

The trigger is often an incident: ransomware, a remote-control scam or a suspicious session someone notices. Others include an insurer's questionnaire, an IT provider change that reveals how many remote tools are installed, or a scan showing remote desktop open to the internet. Acting before any of these is far cheaper, because the fix is mostly configuration.

## What better looks like

In a well-run business, no remote desktop or management port is exposed directly to the internet. Staff reach internal systems through a VPN or a secure remote-access service that requires multi-factor authentication. The business uses one approved remote-support tool, configured so that sessions must be accepted by the person at the computer or are limited to named support staff with multi-factor authentication. Every session is logged with who connected and when. Old and duplicate remote tools are removed. Supplier remote access is granted for a specific task and closed afterwards. The IT provider reviews remote-access logs and alerts on unusual activity, and the arrangement is checked whenever a supplier changes.

## Practical next actions

1. **Check what is exposed to the internet.** Ask your IT provider to confirm whether remote desktop or other remote-access ports are open on your internet connection, and close them.
2. **List every remote-access tool installed.** Include tools added by software suppliers, former IT providers and staff, and remove all but one approved tool.
3. **Require multi-factor authentication for all remote access.** Apply it to VPNs, remote-support portals and any cloud-hosted remote desktop.
4. **Switch off unattended access where it is not essential.** Require the person at the computer to accept support sessions.
5. **Turn on and keep session logs.** Record who connected, from where and when, and have someone review unusual activity.
6. **Brief finance staff on remote-control scams.** Make clear that nobody should install remote software at the request of a caller, however convincing.

Remote access is a door into the business. With strong controls it is a locked door with a record of everyone who used it. Without them it is an open one.
