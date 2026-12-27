---
hub: patterns
record_id: PAT-362
slug: why-security-controls-get-bypassed-by-bad-processes
title: Why Security Controls Get Bypassed by Bad Processes
description: The policy is sound, but access takes a fortnight, resets wait for one administrator and urgent fixes skip approval. When the process around a control is broken, people route around it.
lead: The policy is sound, but access takes a fortnight, resets wait for one administrator and urgent fixes skip approval. When the process around a control is broken, people route around it.
category: Security, Access & Operational Risk
published_date: 2026-12-26
updated_date: 2026-12-26
eyebrow: Security, Access & Operational Risk
pattern_family: Security, Access & Operational Risk
observable_condition: Security policies are in place and known, yet staff routinely share logins, skip verification steps, keep unprotected devices and release changes as emergencies.
primary_identification: Process-driven control bypass: access, verification, reset, exception and approval processes are slow, unowned or single-person dependent, so working around the control is the rational way to get work done.
commercial_value_dimensions: Financial and fraud risk, governance accuracy, continuity and reputational risk
sources:
  - Engagement and training | https://www.ncsc.gov.uk/collection/10-steps/engagement-and-training
  - Shadow IT guidance | https://www.ncsc.gov.uk/guidance/shadow-it
related:
  - The Risk of Automating a Process With Excessive Permissions | /patterns/the-risk-of-automating-a-process-with-excessive-permissions/
  - When AI agents can act but governance cannot see them | /patterns/when-ai-agents-can-act-but-governance-cannot-see-them/
  - The Operational Pattern Behind Shadow IT | /patterns/what-shadow-it-reveals-about-unmet-operational-demand/
summary: The policy is sound, but access takes a fortnight, resets wait for one administrator and urgent fixes skip approval. When the process around a control is broken, people route around it.
layout: plain
---
## Observable condition

An engineering consultancy in Johannesburg has sensible security controls on paper. Access to project folders is granted by request. Supplier bank detail changes must be verified by a call-back. Laptops require a second sign-in step, and changes to the client portal must be approved before release. An external review last year rated the policies well.

In practice, the folder access request goes to a single IT administrator who works three days a week, and takes a fortnight. So project managers forward files by personal email or share their own logins with new team members. The call-back rule exists, but nobody owns the list of verified supplier numbers, so staff call the number printed on the change request itself. When the second sign-in step fails on a new phone, resetting it needs the same part-time administrator, so a shared "travel laptop" without it is kept in a cupboard. Portal changes wait for a monthly approval meeting, so urgent fixes are released as "emergencies", which now account for most changes.

## Realisation

The realisation is that the controls are not failing; the processes around them are. A control is only as strong as the process people must follow to work with it: how access is requested, how exceptions are handled, how a lost device is reset, how an urgent change is approved. When those processes are slow, unclear or depend on one person, staff do not stop working. They find another route, and the control is bypassed while still appearing in the policy.

The UK's National Cyber Security Centre makes this point in its guidance on [engagement and training](https://www.ncsc.gov.uk/collection/10-steps/engagement-and-training). Good security takes into account how people actually work, and where staff need workarounds to do their jobs, more awareness training will not help until the underlying issues are fixed. Policies should be proportionate, and staff should have a route to challenge processes that do not work in practice.

**Realisation prompt:** pick one security control and ask the people who use it, without blame, how they get their work done when it gets in the way.

## Identification

This is a pattern of security controls bypassed by bad processes. The visible symptom is a gap between policy and practice: rules that exist, are known and are routinely worked around. The common assumption is that staff are careless or need more training. The structural cause is that the operational processes supporting each control, such as provisioning, exceptions, resets and approvals, were never designed for speed or ownership, so bypassing them is the rational way to get work done.

It differs from [why security problems begin with operational convenience](/patterns/why-security-problems-often-begin-with-operational-convenience/). That pattern is about shortcuts people choose to save a few minutes. This one is about controls that are sound in design but cannot be followed in practice, because the process that operates them is slow, unowned or dependent on one person.

## Diagnosis

- **Slow access requests.** Getting legitimate access takes days or weeks, so people share credentials or forward files instead.
- **Unowned reference data.** Verification depends on lists, such as approved supplier numbers, that nobody maintains.
- **Single-person dependencies.** Resets, approvals and exceptions all route to one administrator or manager.
- **No defined emergency route.** Without a quick, recorded way to handle urgent cases, "emergency" becomes the normal path.
- **Exceptions without expiry.** Temporary bypasses, like the cupboard laptop, are never reviewed or removed.
- **Blame culture.** Staff do not report workarounds because they expect to be criticised, so management never sees them.

## Commercial impact

The commercial value at stake is financial and reputational risk, governance and continuity. Bypassed controls fail exactly when needed. A call-back to the number on a fraudulent request confirms the fraud rather than stopping it, and the payment loss lands on the business.

Governance becomes misleading. Policies and audit reports show controls in place, so management and clients believe risk is managed when it is not. For businesses that process personal information, the security safeguards required under South Africa's data protection law depend on controls working in practice, not only on paper.

Productivity suffers either way. Staff waste time on workarounds, IT spends time on avoidable resets and requests, and every unofficial route creates its own exposure. The NCSC's guidance on [shadow IT](https://www.ncsc.gov.uk/guidance/shadow-it) notes that staff usually adopt unofficial tools because they are struggling to complete a task with sanctioned tools or processes, often because request processes are slow, and that the response should include a quick, straightforward way to handle those requests.

## Common misidentification

The first misreading is that staff need more security awareness training. Training cannot make a two-week access process faster.

The second is to tighten the control further. Stricter rules on top of a broken process usually produce more creative workarounds, not more compliance.

The third is to treat each bypass as an individual disciplinary issue. When many people bypass the same control, the process is the cause.

## Possibility

The possibility is to design the process around each control as carefully as the control itself. Access should be quick to grant and remove, verification data should have an owner, resets should not wait on one person, urgent cases should have a defined and recorded route, and exceptions should expire. When following the control is the easiest way to get work done, bypassing it stops being attractive.

Staff become a source of information rather than a risk. A no-blame route for reporting workarounds shows where processes need fixing before an incident does.

## Intervention

List the key controls: access to systems and files, payment and bank detail verification, device sign-in, change approval. For each, map the process people follow and measure how long it takes.

Ask staff, without blame, where they work around each control and why. Record every workaround with its cause.

Fix the processes. Set a target time for access requests and use role-based access so common requests are pre-approved. Assign an owner to verification data. Give a second person the ability to handle resets. Define a recorded urgent-change route that is reviewed afterwards.

Keep a register of exceptions with owners and expiry dates, and review it monthly. Measure how often each control is bypassed and treat a rising number as a process problem to fix.

## Practical next actions

1. List your five most important security controls and map the process behind each.
2. Measure how long access requests and device resets take today.
3. Ask staff, without blame, which controls they work around and why.
4. Assign an owner to verified supplier and bank contact details.
5. Create a defined, recorded route for urgent changes and access.
6. Start an exception register with owners and expiry dates, reviewed monthly.

## Common questions

### Is this not just a training problem?

Training helps people understand why controls matter, but it cannot fix a process that is too slow or unowned. If many people bypass the same control, look at the process first.

### Will faster access processes weaken security?

Not if they are designed well. Role-based access, clear approvals and automatic removal can be both faster and safer than slow manual requests that people avoid.

### How do we find out about workarounds staff hide?

Ask openly and make it clear that reporting a workaround will lead to a fix, not a reprimand. People are more willing to share when they see their reports change something.

## Diagnostic questions

- How long does it take a new team member to get legitimate access to the files they need?
- Who owns the list used to verify supplier bank detail changes?
- What happens when someone's second sign-in step fails and the administrator is away?
- What share of system changes are released as emergencies?
- How many temporary security exceptions are still in place, and when do they expire?

## Bottom line

Security controls are bypassed when the processes around them are slow, unowned or dependent on one person. Designing those processes for speed and ownership, giving urgent cases a defined route and listening to staff about workarounds turns controls on paper into controls that work, protecting the business from fraud, data loss and reputational harm.

## Article summary

If your security policies look strong but staff routinely work around them, the processes behind the controls need attention. Fixing them protects finances, continuity and client trust. Read more on [security, access and compliance](/topics/security-access-and-compliance/), see how a [digital systems audit](/services/digital-systems-audit/) can find where controls and practice diverge, or read [the hidden risk of shared accounts](/patterns/the-hidden-risk-of-shared-accounts/). If this sounds familiar, [start a conversation](/contact/).
