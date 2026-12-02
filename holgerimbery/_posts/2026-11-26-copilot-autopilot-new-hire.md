---
layout: post
canonical_url: https://holgerimbery.blog/copilot-autopilot-new-hire
title: Autopilot Has Its Own Identity and a Manager. Treat It Like a New Hire
description: "Microsoft announced the new Copilot at Ignite 2026, including Autopilot, an agent that works on its own over days and weeks. The technology building blocks are there. The real work is management: role, limits, budget, approvals, and review. A practical guide for IT and business leads."
date: 2026-11-26
author: admin
slug: copilot-autopilot-new-hire
image: https://raw.githubusercontent.com/holgerimbery/holgerimbery.blog/main/holgerimbery/images/2026/11/liv-bruce-tKTxGPswME8-unsplash.jpg
image_caption: Photo by <a href="https://unsplash.com/@livbruce6?utm_source=unsplash&amp;utm_medium=referral&amp;utm_content=creditCopyText">Liv Bruce</a> on <a href="https://unsplash.com/photos/aerial-photography-of-ocean-tKTxGPswME8?utm_source=unsplash&amp;utm_medium=referral&amp;utm_content=creditCopyText">Unsplash</a>
tags:
  - agentid
  - autopilot
  - copilot
  - copilotcredits
  - cowork
  - entra
  - frontier
  - governance
  - ignite2026
  - microsoft365
featured: false
toc: true
---

{: .q-left }
> Autopilot is the first Microsoft 365 agent that keeps working when you are not looking at it. Microsoft gave it an identity, a manager, scoped access, and its own audit trail. That covers the technology. It doesn't answer who decides what it may do, what it may spend, what it must confirm, or who reads its work afterward. This article argues that you should onboard Autopilot like a new hire, and shows what that looks like in practice.

## Introduction

For two years, most of my customer conversations about Copilot followed one pattern. Someone asks, Copilot answers, a person decides what to do with it. The human was in the loop because the human pressed Enter.

That changed on November 17, 2026. At Ignite, Microsoft announced the new Copilot, and one part of it breaks the old pattern: Autopilot. It is an agent that runs in your tenant, watches channels, follows up on email, and runs recurring work without waiting for a prompt. It does not answer you. It works for you, sometimes for days or weeks at a time.

I like how Microsoft built it. The controls sit on the identity stack IT already runs. But I keep hearing the same reaction in early discussions: "Great, so we switch it on for the pilot group." I push back on that. Autopilot is not a feature you toggle. It behaves much more like a junior colleague who started on Monday, and you should plan for it that way.

## What Microsoft announced

The [Microsoft Copilot Blog post by Jared Spataro](https://www.microsoft.com/en-us/copilot/blog/2026/11/17/copilot-at-microsoft-ignite-expanding-whats-possible-with-intelligence-built-for-work/) lists five main pieces. Home, "where Chat and Cowork come together", and Office in Copilot are now generally available. Copilot Code becomes generally available "in the coming weeks". Copilot Managed Runtime, which hosts and manages the apps people build, is generally available now. And Autopilot "is beginning to roll out to Frontier customers today".

Home has one composer powered by Auto. Auto picks the model and the effort level for a task, and for bigger jobs it may suggest moving the work from Chat to Cowork. Inside Home sits Today, a view across mail, calendar, Teams threads, meetings, and tasks that prepares drafts and follow-ups for you. Today is in private preview in the Copilot app and Outlook.

Workspaces, described as "the evolution of Copilot Notebooks", are a shared space where people and agents work toward a common goal. It is available in Frontier. Copilot Code lets people describe an app, a dashboard, or a desktop widget and have Copilot build it. Those apps run on Copilot Managed Runtime, "with every app visible and managed in the Microsoft 365 admin center".

Then Autopilot. Microsoft calls it "a trusted autonomous agent that is personal to you, always on". It "lives in your tenant and has its own identity, memory, and tools". It shows up in Teams, Outlook, chats, channels, and documents, and you can @mention it. The example in the post covers the full supplier review process, from scheduling and the workback plan to meetings, follow-ups, and reaching out to stakeholders for updates.

The controls are stated in three sentences that every IT architect should read twice. "Each Autopilot has its own Microsoft Entra Agent ID and a named manager. IT can scope its access and block it at any time. Its sign-ins and actions are logged under its own name." It works within existing permissions, users decide what work it takes on, and it "can check with you before key actions".

On the commercial side, the post describes a per-user subscription plus a usage-based consumption model for the hardest tasks, and says Microsoft will move more capability into the subscription over time. The post also says nearly 80% of the Fortune 500 use Cowork. That is a vendor statement, and I treat it as one.

## What the admin documentation adds

The blog post is the announcement. The admin documentation on Microsoft Learn is where the operating details sit, and it answers several questions the post left open.

Autopilot is a Frontier preview and is off by default. An admin has to do three things: enroll users in Frontier, set up a spending policy that covers Autopilot, and activate the Autopilot (Frontier) agent in the Microsoft 365 admin center. Each enabled user can create one Autopilot. The user needs a Microsoft 365 Copilot license, and availability is initially limited to eligible customers in the United States.

The [Microsoft 365 Resources for Agents](https://learn.microsoft.com/en-us/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-resources-for-agents) service description explains what the agent actually gets: its own agent account, an email address, a mailbox and calendar, and a OneDrive workspace for files. It also uses an interesting word. It calls the person responsible for the agent its "hiring manager". Microsoft itself frames the owner as the person who hired it, which fits the comparison in this article well.

| Topic | What the documentation says |
|---|---|
| Availability | Frontier preview, off by default, initially eligible US customers |
| Owner | Needs a Microsoft 365 Copilot license and consumption billing enabled |
| Instances | One Autopilot per enabled user |
| Identity | Dedicated Microsoft Entra identity; some work runs on the owner's behalf with the owner's access |
| Billing | 100 Copilot Credits per agent per month for account and resources, plus all activity billed on usage |
| Budget stop | Without spending policy coverage or credits, Autopilot stops and shows the user no explanation |
| Approvals | A second AI model reviews actions; no admin or user settings for it in this release |
| Memory | Stored in the owner's OneDrive; cannot be turned off; admins cannot delete it for the user |

## Why it matters

The easiest way to see the change is to look at the four ways of working that the new Copilot now covers. Microsoft frames them as asking, handing off, building, and following through. I find it more useful to look at them by risk, because the risk profile differs for each.

| Work mode | Experience | Who starts each step | Typical risk | Main control |
|---|---|---|---|---|
| Ask | Chat | The user, every time | Wrong answer that a person reads | User judgment |
| Hand off | Cowork | The user starts a task | Wrong output from a multistep task | Review of the result |
| Build | Code | The user describes an app | An app that others rely on | Admin center, app lifecycle |
| Delegate | Autopilot | The agent, on its own | Wrong action taken in your name over time | Role, scope, budget, approvals, audit |

The first three modes all have a natural review point. You read the chat answer. You open the Cowork result. You look at the app before you share it. With Autopilot, the review point is no longer built into the interaction. If it follows up with a supplier at 7 a.m. on a Tuesday, nobody looked at that email first unless it was held back for approval.

That is the real shift. The quality of the model matters less than the quality of the instructions and limits you give it. In my projects with Copilot Studio agents, the agents that caused trouble were almost never the ones with weak models. They were the ones where nobody had written down what the agent was for and where it should stop.

I also want to challenge part of Microsoft's framing here. Autopilot is called "personal to you". That is true for who it works for, not for who it affects. Once it posts in a channel or emails a stakeholder, colleagues and suppliers will treat it as speaking for you. A personal agent with a public voice needs more governance than a personal productivity tool, not less.

## Architecture implications

The good news first. Autopilot is not a side system. It sits on Entra, inside the tenant, with its own Microsoft Entra Agent ID. For architects, this means the agent can be treated as a first-class identity: scoped, blocked, and tracked in sign-in logs like any other identity.

The documentation adds an important detail. Autopilot has a dedicated Entra identity, but some operations use that identity and others use access on the owner's behalf. Microsoft states that Autopilot "doesn't expand a user's access to Microsoft 365 data". So the agent reaches roughly what its owner can reach. That makes "within existing permissions" the key phrase. Microsoft presents this as a safety feature, and in a clean tenant it is. Most tenants I see are not. Old Teams with broad membership, sites shared with "everyone except external users", forgotten mailbox delegations. A human rarely notices them. An always-on agent that watches channels and reads context will find them. Sensitivity labels do not help here either: the documentation says labeled email and files are not excluded. Microsoft names permissions and encryption as the controls that reliably keep content away from Autopilot. I read "existing permissions" as a reason to finish the permission cleanup many organizations postponed during the first Copilot rollout.

Conditional Access needs a second look too. Policies that target "All users" do not include agent users. If you rely on a policy for Autopilot, it has to cover agent identities explicitly.

Memory is the next point. Autopilot keeps conversation memory, personal memory about its owner, and workspace memory for its work. That memory is stored in the owner's OneDrive. It cannot be turned off in this release, and the Microsoft 365 Copilot personalization settings do not apply to it. Users can review, correct, delete, and export memories. Admins can export a copy for an approved compliance or privacy request, but they cannot delete the data for the user. Deleting a conversation does not delete what is already in memory. Memory across weeks keeps the thread of a supplier review. It also lets information travel between tasks in ways a user may not expect, so the owner has to know how to check it.

The model matters for European tenants. Autopilot runs on an OpenAI model with OpenAI operating as a Microsoft subprocessor. If an organization turns off OpenAI in the AI providers setting, Autopilot uses a model hosted in Azure OpenAI instead. Microsoft asks admins to confirm that this processing meets their data residency and EU Data Boundary requirements before enabling Autopilot broadly. With availability limited to the US for now, this is not urgent for my German customers, but it belongs on the list.

Cost is the last architecture point, and the documentation is much clearer here than the blog. Autopilot is billed in Copilot Credits. The service description has two parts. The agent account, the email address, and persistent access to its Exchange and OneDrive workspaces carry a recurring charge of 100 Copilot Credits per agent per month. On top of that, all agent activity is billed on usage: sending and receiving email, storing deliverables, the protections on its workspaces, and any model, context, tools, or runtime use.

The fixed part is small. The usage part is where the money goes. The Copilot Credits Guide lists what drives it: how complex the work is, how often Autopilot runs, how much information it reads, and which actions it takes. Recurring work uses credits each time Autopilot checks in or acts. An agent that runs recurring work without a prompt is, by design, an agent that spends without a prompt. Before scaling, I want real pilot consumption figures, not an estimate.

Then there is what happens when the money runs out. Every user who creates an Autopilot must be covered by a spending policy that includes Autopilot. If the user is not covered, or the policy runs out of credits, Autopilot stops running its automations and monitoring work and stops responding to new requests. The user gets no explanation. Microsoft's own advice is to tell users to contact IT if Autopilot stops responding. For an agent that follows up on your behalf, silence is a real risk. The supplier review simply stops, and nobody notices until a supplier asks why the reminder never came. If several Autopilots share a policy with a monthly cap, one busy agent can use up the budget for all of them.

Finally, Workspaces and Code add more actors. Workspaces put people and agents in one shared space, and Code creates apps that live on Copilot Managed Runtime. Together, they mean your tenant will soon hold agents, apps, and shared spaces created by business users. Admin center visibility for apps is a good start. Decide early who owns that inventory.

## Governance implications

Here is where the new-hire comparison becomes practical. When someone joins a team, five things usually happen. They get a role description and access to what they need and no more. They learn which decisions they can make alone. They get a budget they may spend, like a company card with a limit. And their manager checks their work for the first few weeks. Autopilot needs the same five things.

**The role.** Write one short paragraph for each Autopilot: what work it does, for whom, and in which channels. "Runs the quarterly supplier review for the procurement team" is a role. "Helps Anna with her work" is not.

**The scope.** Use the access scoping IT has. Start narrow and widen it when there is a reason, not the other way round.

**The approval points.** Microsoft says Autopilot "can check with you before key actions". The documentation explains how. A second AI model reviews actions before they run. Reading, searching, and drafting run without interruption. For sending, sharing, deleting, or changing content, the review model compares the action with what the owner asked for and decides whether it runs or waits for approval. Payments and sensitive browser steps always need the owner's approval. Only the owner's own messages count as requests, so instructions hidden in an email or a web page do not authorize anything. That is a sensible design. But there are no admin or user settings for this review in the current release, and the activation wizard includes a notice that Autopilot can act without per-step confirmation. So nobody can switch on "always ask before external email" as a setting. The definition of a key action has to live in the owner's instructions and in the role card. My default list is any message to an external person, any message to a group larger than the immediate team, any change to a shared document others rely on, and anything that commits money, time, or a decision.

**The budget.** A new hire gets a spending limit, and so should Autopilot. Use a spending policy with a per-user limit, so one agent cannot use up what a whole group shares, and add alerts so the owner and IT see the limit coming. Then decide who gets the call when the agent goes quiet. Because Autopilot gives the user no explanation when credits run out, the owner has to know that silence can mean an empty budget, and whom to ask.

**The review.** New hires get feedback. So should Autopilot. A weekly look at what it did, what it sent, where it asked for approval, and what it cost is enough in most cases. Users can see recently approved actions under Recent approvals in the Autopilot panel, which is a good starting point.

Now the named manager. This is the part I find most promising and least defined. Microsoft says each Autopilot has a named manager, and the service description calls that person the hiring manager. Licensing-wise, that person needs a Microsoft 365 Copilot license and consumption billing. Beyond that, Microsoft does not say what the manager must do. In my view, the named manager is accountable for the agent's role description, approves changes to its scope and budget, reviews its activity on a fixed rhythm, is the contact when someone complains about it, and decides when it is retired. If your organization cannot name a person willing to do that, you are not ready for that Autopilot.

The second assumption I want to challenge is the audit story. "Logged under its own name" is a real improvement, but the documentation shows it is only partly true. AI and tool calls, and anything Autopilot does with its own identity, such as sending a Teams message, appear under the Autopilot in the unified audit log. File and mail reads on the owner's behalf appear under the owner's account, with no agent ID. A conversation ID links the records. eDiscovery, retention, and legal hold are not available for Autopilot conversations, and Microsoft suggests not enabling Autopilot for users who are subject to holds or strict retention requirements. Even where the log is complete, it answers "who did this". It does not answer "why did it do this", "who asked it to", or "was this within its role". For that, you still need the role description and the manager review. Audit tells you what happened. Management tells you whether it should have happened.

Offboarding belongs here too. When the owner of an Autopilot changes jobs, what happens to the agent, its memory, and its open tasks? IT can block an Autopilot, which is good. But the documentation is honest about the limits. Blocking can take about an hour to reach Autopilot, and work on the owner's behalf can continue longer. Removing a user from the activation scope does not remove an Autopilot they already have. To stop one, an admin removes the user from the spending policy and then blocks or deletes the instance. Cleanup for departing users, bulk deletion, and verified deletion need Microsoft support. Blocking is an emergency control. You also need a normal way to hand over or retire an agent, the same way you hand over a mailbox.

## Practical recommendations

Autopilot is rolling out to Frontier first, which gives you a natural pilot phase. Microsoft's own admin guidance points the same way: start with bounded workflows and a limited audience.

1. **Pick two to three real processes, not volunteers.** Choose recurring, well-understood work such as a supplier review, a weekly status collection, or follow-ups after a project meeting. Avoid starting with a group of enthusiasts who will each invent their own use.
2. **Write a role card for every Autopilot.** One paragraph with purpose, channels, allowed actions, actions that need approval, actions that are not allowed, and the monthly budget. Store it where the named manager and IT can both find it.
3. **Name a manager who accepts the job.** The named manager should be someone close to the work, not the IT admin by default. Agree on what that role involves before the agent starts.
4. **Clean up permissions in the pilot scope first.** Review the Teams, sites, and mailboxes the pilot users can reach. Fix the obvious oversharing before an agent starts reading it, and check that Conditional Access policies cover agent identities.
5. **Put the approval rules into the instructions.** There is no setting that forces approval for every external message. Write the key actions into the owner's instructions and the role card, and check Recent approvals in the weekly review.
6. **Give each Autopilot a spend limit.** Use a spending policy with a per-user limit and alerts. Watch the 100 Copilot Credits base charge plus the usage in Cost management, and collect real consumption figures during the pilot.
7. **Tell owners who to call when it goes quiet.** Autopilot stops without explanation when its budget runs out. Owners need one named contact who can check spending policy coverage and credits.
8. **Connect the audit trail to someone who reads it.** Make sure the agent's sign-ins and actions reach your security monitoring, remember that reads on the owner's behalf sit under the owner's account, and agree on a weekly review by the named manager against the role card.
9. **Tell the people it will contact.** Colleagues and suppliers should know when a message comes from an agent.
10. **Plan the exit before the start.** Decide what happens when the owner leaves, the process ends, or the pilot stops: who removes the spending policy coverage and blocks the agent, what happens to its memory and open tasks, and who confirms it is done.

## Conclusion

Microsoft has done the part that was hardest for customers to do themselves. Autopilot has its own identity, a named manager, scoped access, a block switch, its own audit records, and a spending policy that limits what it can cost. That is a solid base, and it is better than what many organizations built for their own agents. The documentation is also open about the gaps: partial audit coverage for work on the owner's behalf, no eDiscovery for its conversations, memory you cannot switch off, and a block that takes time.

What Microsoft cannot do for you is decide what this agent is for. The open questions are about management: what work it may take on, what it may spend, what it must confirm, who reviews what it did, and how it leaves. Those are the same questions you answer for every new colleague. Treat the Frontier rollout as a probation period, and judge each Autopilot by whether its manager can explain what it did last week, why, and what it cost.

The next step is simple. Before your tenant gets Autopilot, choose one recurring process, write its role card with a monthly budget, and ask the person who owns that process whether they are willing to be its named manager. Their answer will tell you more about your readiness than any technical checklist.

## Sources

* Microsoft Copilot Blog, [Copilot at Microsoft Ignite: Expanding what's possible with intelligence built for work](https://www.microsoft.com/en-us/copilot/blog/2026/11/17/copilot-at-microsoft-ignite-expanding-whats-possible-with-intelligence-built-for-work/), Jared Spataro, November 17, 2026: availability of Home, Office in Copilot, Code, Copilot Managed Runtime, Workspaces, Today, and Autopilot; Autopilot identity, manager, scoping, and logging; commercial model; Cowork adoption statement
* Microsoft Learn, [Configure Autopilot (Frontier) for your organization](https://learn.microsoft.com/en-us/copilot/autopilot/admin-configure), November 17, 2026: activation steps, prerequisites, spending policy coverage and the silent stop, identity and permissions, automated review of actions, model and data residency, memory, audit and compliance coverage, blocking and data export
* Microsoft Learn, [Microsoft 365 Resources for Agents](https://learn.microsoft.com/en-us/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-resources-for-agents), November 25, 2026: agent account, mailbox, calendar, and OneDrive workspace; recurring charge of 100 Copilot Credits per agent per month; activity billed on usage; hiring manager and owner licensing requirements
* Microsoft, [Copilot Credits Guide](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/bade/documents/products-and-services/en-us/ai/CopilotCreditsGuide.pdf), December 2026: what drives Autopilot credit usage; Autopilot prerequisites and required security controls
* Microsoft Learn, [Managing AI experiences enabled by usage-based billing](https://learn.microsoft.com/en-us/copilot/implement/usage-based-billing-manage-copilot-credits): spending policies, limits, and alerts in Cost management
* Official Microsoft Blog, [Ignite 2026: Building the Frontier ecosystem](https://blogs.microsoft.com/blog/2026/11/17/ignite-2026-building-the-frontier-ecosystem/), November 17, 2026: wider Ignite 2026 context on the Frontier program
* Microsoft Source, [Microsoft Ignite 2026: Empowering human ambition, intelligence and trust](https://news.microsoft.com/source/2026/11/17/microsoft-ignite-2026-empowering-human-ambition-intelligence-and-trust/), November 17, 2026: Ignite 2026 announcement overview
