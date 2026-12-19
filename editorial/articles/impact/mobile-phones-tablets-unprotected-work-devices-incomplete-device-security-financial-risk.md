---
hub: impact
record_id: CPS-143
slug: mobile-phones-tablets-unprotected-work-devices-incomplete-device-security-financial-risk
title: Laptops Secured, Phones Ignored: The Risk of Incomplete Device Security
description: Many businesses encrypt and manage their laptops but leave the phones and tablets used for email, files and payment approvals unprotected. A single lost phone can then expose client data and banking access.
lead: Many businesses encrypt and manage their laptops but leave the phones and tablets used for email, files and payment approvals unprotected. A single lost phone can then expose client data and banking access.
category: Information Security
published_date: 2026-12-19
updated_date: 2026-12-19
eyebrow: Information Security
commercial_domain: Information Security
primary_pain: Laptops are encrypted and managed while phones and tablets used for email, files, client messages and payment approvals have no screen lock policy, app protection or remote wipe
primary_cost_mechanism: Client and employee data exposure and POPIA notification, account takeover and payment fraud via unprotected second factors, data retained by departing staff, and manual recovery labour after each lost device
sources:
  - Bring your own device (BYOD) | https://www.ncsc.gov.uk/collection/device-security-guidance/bring-your-own-device
  - App Protection Policies Overview - Microsoft Intune | https://learn.microsoft.com/en-us/intune/app-management/protection/overview
  - Section 19 Security measures on integrity and confidentiality of personal information - POPIA | https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/
related:
  - Guests on the Business Network: The Hidden Cost of Poor Separation | /impact/guest-devices-sharing-network-with-business-systems-poor-network-separation-financial-security-risk/
  - Passwords in Spreadsheets and Chats: The Business Risk of Insecure Storage | /impact/business-passwords-stored-documents-spreadsheets-chat-credential-risk/
  - Remote Access Without Strong Controls: The Risk of Exposing Internal Systems | /impact/remote-access-tools-without-strong-security-controls-exposed-internal-systems-financial-risk/
summary: Many businesses encrypt and manage their laptops but leave the phones and tablets used for email, files and payment approvals unprotected. A single lost phone can then expose client data and banking access.
layout: plain
---
## The laptop was encrypted. The phone was not even locked.

A Pretoria accounting practice had done the sensible things with its laptops: disk encryption, automatic updates, antivirus, multi-factor authentication and remote wipe. Then a senior manager's phone was taken from a car at a petrol station. It had no screen lock because the manager found the PIN irritating. The phone was signed in to work email, held the firm's file-sharing app with offline copies of client tax files, carried WhatsApp groups where clients sent ID documents and bank statements, and received the one-time codes used to approve banking payments. The firm had no way to wipe the work data, no record that the phone was used for work, and no idea which client files had been synced to it.

The firm spent the following week changing passwords, calling the bank, reviewing which client records might have been exposed and deciding whether to notify clients and the Information Regulator. None of its laptop controls helped, because the risk had moved to a device nobody was managing.

## Why mobile devices are left out

Phones and tablets arrive in the business informally. Staff add their work email to a personal phone on their first day. A tablet is bought for site visits or deliveries. A director's phone becomes the device that receives banking approvals. Because none of these were issued through IT, they are not included when laptops are secured. Yet for many staff the phone is now where they read most email, approve most requests and photograph most documents.

Typical gaps include:

- no screen lock, or a four-digit code shared with family members;
- work email and files available on any phone that knows the password;
- company files saved to personal photo galleries, downloads folders or personal cloud storage;
- business conversations and client documents held in personal messaging apps;
- no ability to remove work data when a phone is lost or an employee leaves;
- outdated operating systems on older phones that no longer receive security updates.

## What good practice says

The UK National Cyber Security Centre's guidance on [bring your own device](https://www.ncsc.gov.uk/collection/device-security-guidance/bring-your-own-device) identifies the main risks of personal devices used for work: protecting company data stored on or accessed from the device, protecting company systems from devices the business does not fully control, respecting the owner's privacy, and meeting legal obligations. It also warns that a scheme which is too awkward for staff will push them towards unofficial workarounds that increase risk.

Technology now allows a middle path between ignoring personal phones and taking full control of them. Microsoft's documentation on [Intune app protection policies](https://learn.microsoft.com/en-us/intune/app-management/protection/overview) describes protecting company data at the app level, including on employee-owned devices that are not enrolled in device management. Policies can require a PIN to open work apps, prevent copying company data into personal apps, stop saving to personal storage, and wipe company data from apps without touching the employee's personal content. Comparable controls exist in other mobile management platforms.

## How incomplete device security becomes money

The figures below are illustrative.

### Data exposure and notification

A lost or stolen phone with open access to work email and synced files can expose client and employee personal information. Section 19 of the [Protection of Personal Information Act](https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/) requires reasonable technical and organisational measures to prevent unauthorised access to personal information. If the business cannot show which data was on the device, it may need to assume the worst and notify more people than necessary, with the legal, administrative and reputational cost that follows.

### Account takeover through the phone

Phones often hold the second factor for multi-factor authentication and banking approvals. An unlocked phone in the wrong hands can make those protections much weaker. The cost of a single fraudulent payment can exceed the cost of securing every phone in the business for several years. Our article on [accounts without multi-factor authentication](/impact/accounts-without-mfa-financial-risk/) explains why the second factor matters; leaving the device that holds it unprotected undermines it.

### Departing employees keep company data

When an employee leaves, a laptop is returned and wiped. The personal phone leaves with them, still holding work email, files and client conversations. Without app-level controls, the business has no way to remove that data. This adds to the problems described in [incomplete offboarding](/impact/former-employees-still-active-systems-incomplete-offboarding-cost/).

### Recovery labour

Each lost phone triggers password resets, session revocations, calls to the bank and a review of what was on it. Without central management, this is done by hand and takes far longer. For a business that loses or replaces five or six phones a year, the cumulative IT and management time is significant.

### A simple cost comparison

App protection or basic mobile management for 30 users often adds a modest monthly amount per user to existing licences, and setup might take an IT provider one or two days. A single incident involving a lost phone with client data, a fraudulent payment approval or a dispute over data held by a departing employee can easily cost more than several years of those controls.

## Why businesses tolerate the gap

Owners are reluctant to manage staff-owned phones and staff are wary of giving the business control over personal devices. Mobile security also feels less urgent than laptops, because the threat seems remote. Many businesses simply do not know how many phones access company data, a question explored in [not knowing which devices access company information](/impact/not-knowing-which-devices-access-company-information-unmanaged-endpoint-risk-cost/).

## The commercial trigger point

The trigger is usually a lost or stolen phone, a departing employee who keeps client data, a client's security questionnaire that asks about mobile devices, or a fraud attempt that relied on an intercepted one-time code. At each point the business discovers that its device security stops at the laptop.

## What better looks like

A business with complete device security knows which phones and tablets access company data. Company-owned devices are enrolled in management. Personal devices may access work email and files only through managed apps that require a PIN, prevent copying into personal apps and can be wiped of company data on request. A minimum operating system version is enforced, so outdated phones cannot connect. Staff understand the rules, and the business can remove its data within minutes when a phone is lost or an employee leaves, without touching personal photos or messages.

## Practical next actions

1. **Count the phones and tablets in use for work.** Your email or identity platform can usually list mobile devices that have signed in.
2. **Require a screen lock on every device used for work.** Make it a condition of access, not a recommendation.
3. **Apply app-level protection to personal devices.** Restrict copying and saving of company data and enable selective wipe of work data.
4. **Enrol company-owned phones and tablets in management.** Treat them like laptops, with updates, encryption and remote wipe.
5. **Move client documents out of personal messaging apps.** Provide an approved channel for clients to send documents.
6. **Add mobile devices to the leaver checklist.** Remove company data from phones on the last working day.

Securing laptops while ignoring phones leaves the door open on the device staff use most. Closing that gap is usually cheaper than handling the first lost phone.
