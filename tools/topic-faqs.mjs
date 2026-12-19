// Common questions for each topic page, written the Jotform Content Way.
// Each topic answers the questions a visitor brings to it, in plain language,
// and the last answer points to the Mellorca service that fits. The same text
// feeds the visible FAQ and the page's FAQPage structured data, so the two
// can never drift apart. Answers are plain text; `service` adds one link.

export const TOPIC_FAQS = {
  'ai-and-automation': [
    { q: 'What should a business automate first?', a: 'Start with work that is frequent, rule-based and already well understood, such as moving data between systems or sending routine updates. Automating a process nobody has agreed on only makes the confusion faster.' },
    { q: 'Why do automations break after they go live?', a: 'Most break because something around them changes: a field is renamed, a password expires or an application is updated. Automations need an owner, monitoring and a plan for exceptions, not only a build.' },
    { q: 'How much should an AI agent be allowed to do on its own?', a: 'Give it the narrowest permissions the task needs, decide in advance which outputs a person must review, and keep a record of what it did. Widen its limits only once it has earned trust on real work.', service: ['/services/business-automation-ai-workflows/', 'Business Automation & AI Workflows'] },
  ],
  'integration-and-disconnected-systems': [
    { q: 'How do I know my systems are not properly connected?', a: 'The usual signs are people re-keying the same information, exports and imports done by hand, and two systems giving different answers to the same question.' },
    { q: 'Is it better to replace systems or connect them?', a: 'Often connecting is cheaper and less disruptive. Replacement makes sense when a system cannot hold the data or rules the business needs, or when connecting it would cost more over time than changing it.' },
    { q: 'What makes an integration reliable?', a: 'A clear owner, one agreed source for each piece of data, alerts when a sync fails, and a way to replay or correct records without duplicating them.', service: ['/services/systems-implementation-integration/', 'Systems Implementation & Integration'] },
  ],
  'data-reporting-and-visibility': [
    { q: 'Why do our reports show different numbers?', a: 'Usually because they pull from different systems, use different definitions for the same measure, or were built at different times. Agreeing on definitions and one source for each figure fixes most disagreements.' },
    { q: 'How do we stop rebuilding the same spreadsheet every week?', a: 'Find where the data comes from, connect those sources once, and let the report refresh itself. The manual rebuild is a symptom of data that does not flow.' },
    { q: 'What should management reporting show?', a: 'A small number of measures tied to decisions leaders actually make, each with a named owner and a clear definition, rather than every number the systems can produce.', service: ['/services/digital-systems-audit/', 'Digital Systems Audit'] },
  ],
  'finance-and-revenue-operations': [
    { q: 'Where does revenue usually leak between quote and payment?', a: 'Common gaps are work delivered but never invoiced, prices that differ between the quote and the invoice, and payments that cannot be matched to the right invoice.' },
    { q: 'How can we shorten the time it takes to get paid?', a: 'Send accurate invoices as soon as work is done, make paying easy, and follow up on overdue amounts on a fixed rhythm instead of when someone remembers.' },
    { q: 'Should finance processes be automated?', a: 'Routine steps such as invoice creation, payment matching and reminders are good candidates. Keep people on exceptions, approvals and anything that needs judgement.', service: ['/services/digital-operations-improvement/', 'Digital Operations Improvement'] },
  ],
  'sales-and-customer-operations': [
    { q: 'Why do customers have to chase us for updates?', a: 'Usually because the information they need sits in a system or inbox the person they are talking to cannot see. Sharing one customer record across sales, service and delivery removes most of the chasing.' },
    { q: 'How do we keep CRM records accurate?', a: 'Make the CRM the place where work actually happens, keep required fields few, and connect it to the systems that already hold order and billing data so nobody types it twice.' },
    { q: 'What goes wrong in the handoff from sales to delivery?', a: 'Promises made during the sale are not written down where the delivery team will see them. A short, required handoff record closes that gap.', service: ['/services/systems-implementation-integration/', 'Systems Implementation & Integration'] },
  ],
  'inventory-and-order-operations': [
    { q: 'Why do stock levels differ between our systems?', a: 'Stock changes in one place and the others update late or not at all, or each system counts stock differently. One system should own the stock figure and the rest should read from it.' },
    { q: 'How do orders fall through the cracks?', a: 'Orders get lost where they pass between people or systems, for example from the sales channel to the warehouse. Tracking each order through clear statuses shows where it stopped.' },
    { q: 'How can we sell on more channels without overselling?', a: 'Connect every channel to the same stock figure, update it as orders arrive, and hold back a small buffer on fast-moving items.', service: ['/services/business-automation/', 'Business Automation'] },
  ],
  'security-access-and-compliance': [
    { q: 'Where should a growing business start with security?', a: 'Know who has access to what, remove accounts people no longer need, switch on multi-factor sign-in and keep tested backups. These basics prevent many common incidents.' },
    { q: 'How do we stay ready for an audit?', a: 'Keep evidence as part of normal work, such as access reviews, change records and logs, so it is there when an auditor asks instead of being rebuilt in a rush.' },
    { q: 'How often should access be reviewed?', a: 'Review access when people join, move or leave, and run a full review on a regular cycle. Accounts with broad or administrative rights deserve the most frequent checks.', service: ['/services/digital-infrastructure/', 'Digital Infrastructure'] },
  ],
  'cloud-infrastructure-and-software': [
    { q: 'Why is our cloud bill higher than expected?', a: 'Common causes are resources left running after a project ends, oversized services and no one reviewing usage. Tagging each resource with an owner and reviewing the bill monthly brings it under control.' },
    { q: 'How do we control the number of software subscriptions?', a: 'Keep one list of every application with its owner, cost, renewal date and users. Review it before each renewal and remove tools that duplicate others.' },
    { q: 'How do we know our backups will work?', a: 'Only by testing a restore. Restore a real sample on a regular schedule and record how long it took and what was missing.', service: ['/services/managed-digital-operations/', 'Managed Digital Operations'] },
  ],
  'manual-work-and-admin': [
    { q: 'How do we measure how much manual work we have?', a: 'Ask teams to note repetitive tasks for a week: what they do, how often and how long it takes. The totals usually show a few tasks that take far more time than anyone expected.' },
    { q: 'Which manual work is worth removing?', a: 'Work that is frequent, repetitive and error-prone pays back fastest. Rare tasks or tasks that need judgement are often better left with people.' },
    { q: 'Why do approvals take so long?', a: 'Approvals stall when nobody can see what is waiting, who must act, or what the deadline is. A visible queue with reminders and clear limits on who approves what speeds them up.', service: ['/services/digital-operations-improvement/', 'Digital Operations Improvement'] },
  ],
  'resilience-and-key-person-risk': [
    { q: 'What is key-person risk?', a: 'It is the risk that work stops or goes wrong when one particular person is away, because only they know how something works or hold the access to it.' },
    { q: 'How do we reduce dependence on one person?', a: 'Write down how critical tasks are done, share access through proper accounts rather than personal ones, and have a second person practise each critical task.' },
    { q: 'What should a business continuity plan cover?', a: 'The few processes the business cannot stop, what they depend on, who acts when something fails, and how quickly each must be back. Test the plan, because an untested plan usually fails when needed.', service: ['/services/digital-systems-audit/', 'Digital Systems Audit'] },
  ],
  'systems-strategy-and-growth': [
    { q: 'How do we know we have outgrown our systems?', a: 'Signs include more workarounds than real processes, reports nobody trusts, and growth that needs more admin staff rather than more customers served.' },
    { q: 'What should we fix first?', a: 'Find the bottleneck that limits the whole operation, not the most visible complaint. Fixing other things first moves work faster into the same constraint.' },
    { q: 'Do we need a systems roadmap?', a: 'If several changes compete for the same budget and people, yes. A roadmap orders them by value and dependency so each change makes the next one easier.', service: ['/services/digital-systems-architecture-roadmap/', 'Digital Systems Architecture & Roadmap'] },
  ],
  'people-time-and-wellbeing': [
    { q: 'How do poor systems affect people at work?', a: 'They create repeated, low-value work, constant interruptions and worry about mistakes. Over time that wears down attention, morale and trust.' },
    { q: 'Can better systems give people time back?', a: 'Yes, when the time saved is protected for better work or rest rather than filled with more of the same tasks. Measure the hours returned and decide on purpose how they are used.' },
    { q: 'How should a business introduce change without overwhelming staff?', a: 'Involve the people who do the work, change one thing at a time, explain why, and give support until the new way feels normal.', service: ['/services/digital-operations/', 'Digital Operations'] },
  ],
};

export function faqText(item) {
  return item.service ? `${item.a} Related Mellorca service: ${item.service[1]}.` : item.a;
}
