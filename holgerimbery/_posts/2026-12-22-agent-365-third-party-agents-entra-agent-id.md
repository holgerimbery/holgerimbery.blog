---
layout: post
canonical_url: https://holgerimbery.blog/agent-365-third-party-agents-entra-agent-id
title: "Agent 365 Now Sees Agents from Salesforce, Google and AWS. What That Changes for Governance"
description: "Microsoft has extended Entra Agent ID and Agent 365 to agents from 11 other platforms. This is a good start for a cross-platform agent register, but seeing an agent is not the same as controlling it. A practical look for architects, security teams and agent owners."
date: 26-12-22
author: admin
slug: agent-365-third-party-agents-entra-agent-id
image: /images/2026/12/waldemar-brandt-6vVEd4LOxl0-unsplash.jpg
image_caption: Photo by <a href="https://unsplash.com/@waldemarbrandt67w?utm_source=unsplash&amp;utm_medium=referral&amp;utm_content=creditCopyText">Waldemar Brandt</a> on <a href="https://unsplash.com/photos/black-metal-gate-near-green-trees-during-daytime-6vVEd4LOxl0?utm_source=unsplash&amp;utm_medium=referral&amp;utm_content=creditCopyText">Unsplash</a>
tags:
  - agent365
  - agentgovernance
  - aiagents
  - copilotstudio
  - dataverse
  - entra
  - entraagentid
  - foundry
  - microsoft
  - security
featured: true
toc: true
---

{: .q-left }
> Most enterprises will never run only one agent platform. Microsoft now lets Entra Agent ID and Agent 365 see agents from 11 other platforms, including Salesforce, Google, AWS, SAP and ServiceNow. That makes Entra the obvious place to register and identify every agent in the company. But seeing an agent is not the same as controlling it. In this article I look at what the change really gives you, where its limits are, and how I am using it with customers right now.

## Introduction

When I talk to enterprise customers about agents, the first workshop usually starts with the same question: how many agents do we actually have? Nobody knows. Not the CISO, not the platform team, and not the business units that built them.

The reason is simple. Agents do not live in one place. The sales team builds them in Salesforce. The service desk uses ServiceNow. Finance has something in SAP. The data team experiments in Databricks or Snowflake. A product team runs a pilot on Google Vertex AI or Amazon AgentCore. And of course there are Copilot Studio and Foundry agents on the Microsoft side. Each platform has its own console, its own list of agents and its own idea of who owns what.

For the last year, Microsoft's governance story for agents was strong inside the Microsoft world and thin outside of it. With the announcement from December 16, 2026, that changes. Agent 365 and Entra Agent ID now reach into 11 other platforms.

I think this is an important step, and I will explain why. But I also want to be careful. In customer conversations I already hear the sentence "so now Agent 365 governs all our agents". That is not what was announced, and if a security team believes it, they will report a level of control to their board that they do not have.

## What Microsoft announced

On December 16, 2026, the Agent 365 team published [How Microsoft Agent 365 brings third-party agents into view](https://techcommunity.microsoft.com/blog/agent-365-blog/how-microsoft-agent-365-brings-third-party-agents-into-view/4583016). The core of the post is that Microsoft expanded Microsoft Entra Agent ID support for connected agents across 11 platforms:

* Salesforce Agentforce
* Amazon AgentCore
* Google Vertex AI
* Databricks
* Snowflake
* Anthropic Claude Managed Agents
* OpenAI
* Oracle
* SAP
* ServiceNow
* UiPath

Support is rolling out now and is expected to complete in December 2026.

Two parts of the announcement are still in preview. Activity monitoring remains in preview, and coverage varies by platform. Dynamic agent risk is also in preview, with partner signals from Check Point, Cyera, Darktrace and Zenity.

Two related items belong in the same picture. On December 9, 2026, the Dynamics 365 team published [Delivering the next wave of agentic business processes in Dynamics 365](https://www.microsoft.com/en-us/dynamics-365/blog/business-leader/2026/12/09/delivering-the-next-wave-of-agentic-business-processes-in-dynamics-365/), which states that Agent 365 Business Analytics is in Frontier preview. And Microsoft 365 Roadmap item 581894, added on December 16, 2026, describes that Entra agent applications can be provisioned as Dataverse agent users with least-privileged security roles, and that agent actions are audited. That roadmap item is listed for GCC, GCC High and DoD.

Here is the status in one table, because status is what most people get wrong when they retell an announcement:

| Capability | Status |
|---|---|
| Entra Agent ID for connected agents on 11 platforms | Rolling out, expected to complete in December 2026 |
| Activity monitoring | Preview, coverage varies by platform |
| Dynamic agent risk with partner signals | Preview |
| Agent 365 Business Analytics | Frontier preview |
| Entra agent apps as Dataverse agent users (Roadmap 581894) | On the roadmap, listed for GCC, GCC High and DoD |

## Why it matters

### One identity plane for agents

Every enterprise I work with already has one place where human identities live, and in the Microsoft world that is Entra. Joiners, movers and leavers, access reviews, Conditional Access, sign-in logs. These processes took years to mature, and most organizations trust them.

Agents had no such home. Each platform kept its own list. If you wanted a full picture, someone had to export lists from five consoles into a spreadsheet, and that spreadsheet was out of date the next week. I have seen that spreadsheet at several customers. It usually looks the same: many of the owners have left the team, and nobody can say which agents are still in use.

Bringing agents from other platforms into Entra Agent ID means the identity team can treat agents as first-class objects in the directory they already run. That is the real value. It is not a new console. It is the chance to reuse the identity processes you already have.

### Multi-platform is the normal case

Some people still hope that one agent platform will win inside their company. I do not see that happening. Business applications come with their own agents, and those agents sit close to the data they work on. A Salesforce agent will work on Salesforce data. A ServiceNow agent will work on tickets. Moving all of that into one platform would cost more than it saves, and the business units would not accept it anyway.

So the honest planning assumption is: you will run several agent platforms for years. Governance has to work across them. Microsoft has accepted that, and the list of 11 platforms shows it. It includes direct competitors in AI models (Google, OpenAI and Anthropic) and in business applications (Salesforce, SAP, Oracle and ServiceNow).

### Why Microsoft does this

Microsoft also has its own interest here. If Entra becomes the place where every agent is registered, Entra becomes harder to replace, and Agent 365 becomes the control tower that CISOs look at every morning. That is a commercial decision, and it is fine. It lines up with what customers need. But it is worth keeping in mind when you read the marketing around it. The register is Microsoft's. The runtime of a Salesforce agent is still Salesforce's.

## Architecture implications

### Register versus control

When an agent runs in another vendor's cloud, three things live in three different places:

```text
Where the agent is registered and identified   ->  Entra Agent ID / Agent 365
Where the agent runs and makes decisions         ->  the vendor's platform
Where the agent's permissions on data are set    ->  mostly the vendor's platform,
                                                     plus Entra for Microsoft resources
```

Entra controls what Entra issues. If an agent from another platform needs to reach Microsoft resources, such as Microsoft Graph, SharePoint or Dataverse, through tokens from Entra, then Entra policies and Microsoft permissions decide what it can do there. That is real control.

But when a Salesforce agent updates an opportunity in Salesforce, the permission check happens in Salesforce. When a ServiceNow agent closes a ticket, ServiceNow decides whether it may. Agent 365 can know the agent exists, can tell you who owns it, and with activity monitoring can show you some of what it does. It cannot reach into another vendor's runtime and change how that runtime enforces its own permissions.

In my customer workshops I now draw a simple line on the whiteboard. On the left: things Microsoft can enforce, because the request passes through Entra or a Microsoft service. On the right: things Microsoft can only observe, and only as far as the platform shares the data. Every agent ends up with some of its actions on each side. The ratio differs a lot between platforms.

{: .important }
Registering an agent in Entra gives you visibility and a place to hang ownership and lifecycle. It does not move enforcement out of the platform where the agent runs. Plan your controls on both sides.

### Copilot Studio and Foundry agents

For agents built in Copilot Studio and Foundry, Microsoft owns both the runtime and the identity layer. The gap between "registered" and "controlled" is much smaller there, because more of the agent's work passes through Microsoft services.

That creates an odd situation that I see coming in many organizations. The agents that are easiest to govern are the Microsoft ones. The agents with the biggest business impact are often the ones in Salesforce, SAP or ServiceNow, because they sit on core business data. So the register will look complete, while the actual control is weakest where the risk is highest. Architects should make that visible instead of hiding it behind one green dashboard.

### Agents in Dataverse with their own identity

Roadmap item 581894 is small in wording but big in effect. Entra agent applications can be provisioned as Dataverse agent users with least-privileged security roles, and agent actions are audited.

This is the pattern I want to see on every platform. The agent gets its own user in the business system. That user has a security role cut to what the agent needs and nothing more. Every action is written to the audit log under the agent's name, not under the name of the maker who built it or a shared service account.

Today, many agents in business systems still run under a service account or under the identity of the person who created them. That makes audits painful, because you cannot tell what the human did and what the agent did. The Dataverse approach fixes that for Dynamics 365 and Power Platform. Note that the roadmap item is listed for GCC, GCC High and DoD, so customers in the commercial cloud should check its availability for their own tenant before they design around it.

For the other platforms, the question for each vendor is the same: does your agent act under its own identity, with its own permissions, and is every action logged as the agent? If the answer is no, the Entra registration is a label on a box you cannot open.

### Business analytics

Agent 365 Business Analytics is in Frontier preview, according to the Dynamics 365 blog. I mention it because it points in a direction that governance teams often forget. A register is not only for security. Finance and business owners also want to know which agents exist, who uses them and whether they are worth their cost. In my FinOps work around agents, the same missing register blocks cost reporting as blocks security reporting. One register can serve both, if you design its fields with both audiences in mind.

## Governance implications

### Agent identity lifecycle

An identity without a lifecycle is just an entry in a list. With customers, I break the agent lifecycle into five steps and assign each step to a role in the organization. The table below is the starting point I use. It is not a product feature. It is an operating model that you need to build around the product.

| Step | What happens | Who owns it |
|---|---|---|
| Registration | Agent gets an Entra identity, an owner and a sponsor | Platform team of the agent's platform |
| Ownership | A named person answers for what the agent does day to day | Business owner in the unit that uses the agent |
| Sponsorship | A manager accepts the business risk and the budget | Sponsor, usually head of the business unit |
| Permissions review | Regular check that the agent's access still fits its job | Owner, with the identity team running the process |
| Retirement | Agent is switched off, identity removed, data access revoked | Owner triggers it, platform team executes it |

Ownership and sponsorship are often merged in practice, and that is exactly the problem. The owner knows what the agent does. The sponsor accepts the risk. When one person holds both roles and leaves the company, the agent becomes an orphan with nobody to switch it off.

The retirement step is where most organizations fail today. Agents are easy to create and nobody gets credit for deleting them. In inventory reviews I regularly find agents that nobody uses any more but that still have valid access. I now ask for a retirement rule before an agent goes live, not after.

### What "coverage varies by platform" means for audits

This phrase from the announcement deserves more attention than it gets. If activity monitoring covers one platform in depth and another only partly, then any audit report built on Agent 365 data has uneven quality across platforms.

For an internal audit, that matters. An auditor who sees a full activity record for a Copilot Studio agent and a thin record for an agent on another platform will ask where the rest of the evidence is. The answer is usually: in that platform's own logs. So you still need the native audit logs of each platform, and you need a way to connect them to the Entra identity of the agent.

For risk reports to the CISO, I add one column to every agent register view: monitoring depth per platform. It is a plain statement of how much the organization can see for agents on that platform. It turns "we monitor all our agents" into an honest sentence, such as "we monitor all agents, with full activity data on these platforms and partial data on those".

{: .warning }
Activity monitoring is in preview and its coverage varies by platform. Do not report it to a board or a regulator as complete monitoring of all agents. Name the gaps per platform.

### Partner risk signals

Dynamic agent risk is in preview, with partner signals from Check Point, Cyera, Darktrace and Zenity. The idea is useful: risk for an agent is not static, and a signal from a security product can raise or lower it.

The announcement does not spell out in detail which data flows to which partner, and that is exactly the part security and privacy teams will ask about first. Before I switch on any partner signal at a customer, I sit down with the security team and the data protection officer and answer these questions together:

* **Data in.** What does the partner product receive about our agents? Identity data, activity data, content, or only metadata?
* **Data out.** What signal comes back, and how does it change the agent's risk level in Agent 365?
* **Existing contracts.** Do we already have a contract with this partner, and does it cover this new data flow? Many organizations already run one of these products, which makes the conversation easier, but not automatic.
* **Data location.** Where does the partner process the data, and does that fit our data residency rules?
* **Response.** If the risk level goes up, what happens? An alert to a person, or an automatic action on the agent? Who has agreed to that action?

The last point is the one that causes friction. A security team may want automatic blocking. A business owner whose agent runs a customer process will not accept that a third-party signal can switch it off without warning. Agree on that rule before the first alert, not during it.

### Shadow agents

A register only works if agents end up in it. The connection to 11 platforms helps with the agents that sit on those platforms. It does not help with agents a team built on a platform outside that list, or in custom code that never registers anywhere. I keep a small "unknown agents" process at customers: network and API traffic that looks like agent behavior, new app registrations, and simple questions in architecture boards. It is not elegant, but it finds things.

## Practical recommendations

### What I do with customers now

I start the register now. I do not wait for activity monitoring to reach general availability. The register is useful on day one, because ownership, sponsorship and lifecycle do not depend on monitoring. They depend on the organization doing its homework.

My usual order looks like this:

1. **Inventory per platform.** For each of the platforms the customer uses, we list the agents and check whether they are connected to Entra Agent ID as the support rolls out.
2. **Owner and sponsor for each agent.** No owner, no production use. This is a rule the business usually accepts once they see how many agents have nobody behind them.
3. **Monitoring depth per platform.** We write down what the customer can see per platform, based on what activity monitoring delivers in their tenant and what the platform's native logs add.
4. **Own identity for agents in business systems.** Wherever the platform allows it, the agent gets its own identity with its own least-privileged role. For Dataverse, roadmap item 581894 is the model I point to.
5. **Partner signals only with an agreed playbook.** We switch on dynamic agent risk only after security, privacy and the business have agreed what data flows and what an alert triggers.
6. **Retirement rule at go-live.** Every new agent gets an end-of-life condition, such as no use for a set number of days, or the end of the project that justified it.

### Decision criteria: start now or wait

Some customers ask whether they should wait until activity monitoring is generally available and coverage is more even. I use the following criteria in that discussion:

| Situation | Start now | Wait |
|---|---|---|
| Agents on three or more platforms in production | Yes, the register pays off at once | Waiting makes the inventory problem bigger |
| Regulated industry with audit pressure | Yes, but report monitoring gaps openly | Only if the auditor accepts the gap in writing |
| Only Copilot Studio and Foundry agents today | Optional, but cheap to start | Reasonable, the Microsoft side is already well covered |
| No clear owner for agent governance | Fix the owner question first | The tool will not solve an organizational gap |
| Security team wants full monitoring before anything else | Start the register, keep monitoring as a later phase | Waiting for full coverage can take a long time |

In practice, the answer is almost always to start the register and treat monitoring as a second phase. The only situation where I tell customers to pause is when nobody in the organization owns agent governance. Then the first task is a decision about roles, not a tool rollout.

### What I will do next

Over the coming weeks I will connect agents from several of the new platforms in a test tenant and look at what actually arrives in Agent 365: which fields, which activity data, and how fast. I am most interested in the differences between platforms, because that is what customers will need to explain to their auditors. I will also follow roadmap item 581894 closely, since an agent identity in Dataverse with its own security role and audit trail is the pattern I want to show customers as the target for every platform.

## Conclusion

Microsoft has done something sensible. By extending Entra Agent ID and Agent 365 to agents from Salesforce, Amazon, Google, Databricks, Snowflake, Anthropic, OpenAI, Oracle, SAP, ServiceNow and UiPath, it gives enterprises one natural place to register and identify their agents. For most organizations I work with, that place was missing.

But a register is the beginning of governance, not the end. Activity monitoring is in preview, coverage varies by platform, and enforcement for most actions still happens inside the platform where the agent runs. Dynamic agent risk is promising, but it needs clear agreements about data and responses before it goes live.

The right next step is to build the cross-platform agent register now, give every agent an owner and a sponsor, and be honest about how much you can see on each platform. Control will follow in stages, platform by platform. Organizations that already know which agents they have will be ready to use it when it arrives.

## Sources

* Microsoft Agent 365 blog, [How Microsoft Agent 365 brings third-party agents into view](https://techcommunity.microsoft.com/blog/agent-365-blog/how-microsoft-agent-365-brings-third-party-agents-into-view/4583016), December 16, 2026: Entra Agent ID support for connected agents across 11 platforms, rollout expected to complete in December 2026, activity monitoring in preview with coverage varying by platform, dynamic agent risk in preview with partner signals from Check Point, Cyera, Darktrace and Zenity
* Microsoft Dynamics 365 blog, [Delivering the next wave of agentic business processes in Dynamics 365](https://www.microsoft.com/en-us/dynamics-365/blog/business-leader/2026/12/09/delivering-the-next-wave-of-agentic-business-processes-in-dynamics-365/), December 9, 2026: Agent 365 Business Analytics in Frontier preview
* Microsoft 365 Roadmap, item 581894, added December 16, 2026, listed for GCC, GCC High and DoD: Entra agent applications provisioned as Dataverse agent users with least-privileged security roles, agent actions audited
