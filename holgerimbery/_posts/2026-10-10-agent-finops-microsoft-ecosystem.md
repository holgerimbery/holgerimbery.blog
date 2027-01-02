---
layout: post
canonical_url: https://holgerimbery.blog/agent-finops-microsoft-ecosystem
title: Agent FinOps in the Microsoft Ecosystem - Rev4
description: A living article on Copilot and agent costs. Where Copilot, Cowork, Copilot Studio, and Foundry agents show their costs, which controls actually stop spending, how to charge costs back, and which controls are still in preview.
date: 27-01-01
author: admin
slug: agent-finops-microsoft-ecosystem
image: https://raw.githubusercontent.com/holgerimbery/holgerimbery.blog/main/holgerimbery/images/2026/10/immo-wegmann-lLRm3S-7Kfw-unsplash.jpg
image_caption: Photo by <a href="https://unsplash.com/@tinkerman?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText">Immo Wegmann</a> on <a href="https://unsplash.com/photos/silver-and-gold-round-coins-lLRm3S-7Kfw?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText">Unsplash</a>
tags:
  - agent365
  - copilotcowork
  - copilotstudio
  - microsoft365copilot
  - microsoftfoundry
  - powerplatform
featured: true
toc: true
---

{: .note }
This is a living article. I update it at the start of every month when Microsoft's documentation, pricing pages, or announcements change. The changelog at the end lists every change.

## What FinOps means when you run agents

FinOps comes down to three habits: make spending visible, give it an owner, then reduce it.

That works well for cloud costs, because they have a clear unit: an hour of a virtual machine, a gigabyte, a request. Agents don't. One user question can start a plan, several model calls, a search through company data, a few tool calls, some retries, and sometimes other agents. It all happens in seconds, usually before any dashboard updates.

So you keep the three habits and count something else. A useful number is the cost of one agent session. A better one, if you can get it, is the cost of one result: one ticket solved, one document checked, one invoice cleared. Finance can work with that.

Three things make agents harder than normal cloud costs.

* **Costs can start before you go live.** On one Copilot Studio harness, building, previewing, and testing an agent already use credits.
* **Without a person in the loop, nothing slows an agent down.** Costs then follow how often the agent is triggered, not how many people use it.
* **The numbers are spread out.** Copilot and Cowork report in the Microsoft 365 admin center, Copilot Studio in the Power Platform admin center, and Foundry in Azure. Nothing shows all of them together.

## Four meters, three consoles

| Where agents run | What you pay for | Where you see the cost | Can you set a hard stop? |
|---|---|---|---|
| Microsoft 365 Copilot | A license per user; agents are billed per use for people without one | Microsoft 365 admin center | Yes, a monthly limit per user |
| Copilot Cowork | Copilot Credits per task, always | Microsoft 365 admin center | Yes, a monthly limit per user |
| Copilot Studio | Copilot Credits per agent action | Power Platform admin center | Yes, a monthly limit per agent |
| Foundry agents | Model tokens, tools, storage, compute | Azure Cost Management | Only in preview: Foundry cost controls can block requests |

Credit use in the first three comes out of one pool per tenant. Foundry is billed through Azure and is completely separate.

## Copilot and Cowork: the Microsoft 365 admin center

### Where it is and what it covers

The cost screen for Copilot Credits is in the Microsoft 365 admin center under **Copilot > Cost management**. Microsoft's [usage-based billing overview](https://learn.microsoft.com/en-us/copilot/plan/usage-based-billing-overview-copilot-credits) (updated December 10, 2026) calls it "a centralized place to govern and monitor AI experiences". You can see usage by spending policy, user, group, agent, service, and funding source.

The overview names these covered services: Cowork, advanced work in SharePoint and in OneDrive, the Work IQ API, Copilot Managed Runtime, Teams Phone Agent, Code, Copilot Agents with Work IQ, Autopilot (Frontier), "Models with usage-based billing in Copilot Chat and Office", Opal, Clipchamp video creation, consecutive interpretation and Intelligent Call Delegation in Teams, Microsoft Copilot Studio, Contact Center Intelligence, Windows 365 Agent, the Sales Development agent, and Service Agent in Microsoft 365 (preview). Copilot Studio is a special case. You can [move it here](https://learn.microsoft.com/en-us/copilot/implement/usage-based-billing-manage-copilot-studio-costs) for chosen environments or agents, but you don't have to: "Copilot Studio environment and agent policies are opt-in". Until you do, the Power Platform admin center stays in charge. More on that under Agent 365 cost management below.

Before any of this can run, someone has to switch it on. The Configuration tab is where you turn on usage-based billing, pick how you pay (pay-as-you-go, pre-purchase, or capacity packs), and link an Azure subscription. New pre-purchase plans are sold only through Enterprise Agreements, and a capacity pack costs $250 a month. [Understanding Microsoft Copilot Licensing](https://holgerimbery.blog/copilot-pricing-licenses-and-credits) has the details. The [USL and UBB page](https://learn.microsoft.com/en-us/microsoft-365/copilot/user-subscription-license-usage-based-billing) is clear: "Admins must set up a billing policy before a user can use" these experiences.

### How spending policies work

Spending policies are the main control. The rules are simple once you've read them, but a few of them surprise people.

* Policies can apply to the tenant, to groups, or to users. Individual users can only be added through security groups.
* The default policy sets the tenant limit. Every other policy has its own limit and "doesn't inherit the tenant-level limit."
* If a user is in several policies, only one applies: the one with the highest per-user limit, then the largest policy limit, then the newest. "The chosen policy applies in full and settings from other policies aren't combined."
* When a user reaches the limit, "they lose access to agents and services for the rest of the month". Moving them to another group doesn't help: "Moving a user between groups or spending policies doesn't reset the user's consumption."
* Policies cap spending. They "don't reserve or allocate Copilot Credits".
* A policy can cover people (users and groups) or resources (agents and environments). Resource-based policies are how Copilot Studio comes in. When both could apply, "a policy for the agent or its environment takes precedence over a policy for the person using the agent."
* Microsoft sets a floor for user limits: "Set at least 2,000 credits per user per month". A policy below that minimum can't be saved.
* For Cowork, a policy can also limit which AI models people can use. Microsoft calls these "model templates" (some pages still say "model profiles"): a saved set of at least two models that you attach to a policy. "Model templates currently apply only to Copilot Cowork."
* Credits are used in a fixed order: capacity packs first, then the pre-purchase plan, then pay-as-you-go.
* You can change a policy's billing method later. The [setup page](https://learn.microsoft.com/en-us/copilot/implement/usage-based-billing-copilot-credits-setup) says: "Changing the billing method doesn't require you to delete and recreate the policy." Scope, limits, alerts, and services stay as they are.

For Cowork, a spending policy does more than cap money. The [Cowork admin page](https://learn.microsoft.com/en-us/copilot/cowork/cowork-admin-governance) says: "A spending policy is an access control, not only a budget." The limit itself doesn't decide access: "A low credit limit doesn't block access." If someone isn't in a policy, they can't use Cowork.

{: .warning }
The setting "Auto-apply new services" is on by default. Every new service Microsoft adds to usage-based billing is then covered by your existing policies without anyone deciding it should be. Microsoft's own advice on the [setup page](https://learn.microsoft.com/en-us/microsoft-365/copilot/usage-based-billing-copilot-credits-setup): "Turn off the setting if you want to review and add future services manually."

### Who can do what

The [setup page](https://learn.microsoft.com/en-us/copilot/implement/usage-based-billing-copilot-credits-setup) splits the work across roles, which helps if finance and IT share the job. The AI and License admins can edit policies, but they can't create them.

| Role | What they can do |
|---|---|
| Global admin, Billing admin | Turn on usage-based billing, add and change billing methods |
| AI admin, License admin | Edit spending policies, limits, alerts, and billing methods, but not create new policies |
| AI Reader, Global Reader | Read-only access, good for finance |

For Copilot Studio, the [Copilot Studio cost page](https://learn.microsoft.com/en-us/copilot/implement/usage-based-billing-manage-copilot-studio-costs) suggests giving Power Platform admins the AI Administrator role and environment admins the AI Reader role. Makers need no new role. An existing Power Platform role doesn't turn into a Microsoft 365 role by itself.

There is also an API. The [Copilot Cost Management API](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/overview) in Microsoft Graph can read the credit balance and create, change, and delete spending policies. It's still in beta, and Microsoft says: "Use of these APIs in production applications is not supported." It works in credits only and leaves out prices and invoices.

### What users see

A user can type `/cost` in Chat, Cowork, or Code to see what a task used and how many credits they have left this month. The [usage and /cost page](https://learn.microsoft.com/en-us/copilot/implement/usage-based-billing-copilot-credits-cost) (updated November 17, 2026) shows history, but only for the current month: users "See your overall credit usage, remaining balance, and session history for the current billing period." Anything longer is still missing. The page says they "don't provide month-over-month trends, usage history across billing periods, or long-range forecasts."

Users can also ask for more credits. Admins can send those requests to their own IT portal or a ServiceNow workflow instead of handling them in the admin center.

### The adoption report is not a cost report

The [Microsoft Copilot Agents usage report](https://learn.microsoft.com/en-us/microsoft-365/admin/activity-reports/microsoft-365-copilot-agents-new) (preview, updated August 18, 2026) shows active users (licensed and unlicensed), active agents, responses, and who built each agent. Data shows up "within an hour". It has no cost or credit figures, covers only the last 7 or 30 days, hides user names by default, and leaves out two things: "SharePoint agents used in Teams aren't currently included", and "Cowork usage is not included". Use it to see which agents people really use. Don't use it to charge anyone.

{: .note }
The admin center figures are not your bill. The [monitoring page](https://learn.microsoft.com/en-us/copilot/implement/usage-based-billing-copilot-credits-monitor-spending) says the Overview tab refreshes every 4 hours and the Consumption tab every 2 hours, and exports are "a point-in-time snapshot". Use the monthly invoice for the real numbers.

### How to keep costs down

**Decide license or pay-per-use for each group, with real numbers.** For licensed users, employee-facing agent use in Copilot Chat, Teams, and SharePoint is largely free (see [Understanding Microsoft Copilot Licensing](https://holgerimbery.blog/copilot-pricing-licenses-and-credits) for the exceptions). For heavy agent users a license can be cheaper than credits. For light users it's the other way round. This is a buying decision, and it makes the biggest difference to your bill.

**Turn on per-user limits from day one.** Cowork work has no natural end. Someone who finds it useful will use it more next week.

**Use approvals instead of raising everyone's limit.** Each request for more credits shows you what people really need.

**Set one policy per Entra group.** Then you can compare groups and see which team uses far more than the others.

**Get the billing method right the first time**, and decide on Auto-apply before Microsoft adds the next service.

## Copilot Studio: the Power Platform admin center

The credit rates for each agent action are in [Understanding Microsoft Copilot Licensing](https://holgerimbery.blog/copilot-pricing-licenses-and-credits). Here I only repeat what you need to control them.

### When the meter starts

The [harnesses overview](https://learn.microsoft.com/en-us/microsoft-copilot-studio/harnesses-overview) (updated November 13, 2026) says: "The harness you use affects the billing, features, and capabilities of what you build."

| Harness | What it's for | When charging starts |
|---|---|---|
| Standard | Agents with topics and agent flows | When the agent is used, at the standard rates |
| Copilot Chat | Copilot Chat extended with your own knowledge | Billed per use, or included in the Copilot license |
| GitHub Copilot | Multi-step agents that reason and work with documents | With your first build action, before anyone publishes |
| Customer Conversation | Voice and chat agents that serve customers, with handover to a person | Billed in credits, per use |

The GitHub Copilot harness "charges credits from the moment you start building", according to the [billing overview for that harness](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/billing-credit-overview) (updated September 28, 2026). Previewing, testing, and creating evaluations all use credits. Credits cover model tokens, tools (including knowledge and MCP servers), and the harness itself. Places people assume are free aren't either: "Developer environments and trial environments move to usage-based billing September 1, 2026."

Four more rules from the [billing rates page](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management) (updated August 3, 2026) matter for control:

* **Reasoning models cost more.** You pay the feature rate plus the premium AI tools rate of 10 credits per 1,000 tokens.
* **Agent flows are only free one way.** For licensed users, "the 'No charge' inclusion applies only to runs triggered via the 'When an agent calls the flow' trigger". A flow started by a schedule or an event is billed.
* **Computer use isn't included.** "Computer-Using Agents (CUA) usage is not included in the Microsoft Copilot USL."
* **Power Automate cloud flows are separate.** They "use Power Automate licensing, not Copilot Credits" and aren't affected by Copilot Studio limits.

### Where you see the cost

In the Power Platform admin center, go to **Licensing > Products > Copilot Studio**. The [capacity page](https://learn.microsoft.com/en-us/power-platform/admin/manage-copilot-studio-copilot-credits-capacity) (updated November 18, 2026) describes:

* credits from the tenant pool that you assign to environments;
* reports you can download by environment, agent, or user, including "the count of billed versus nonbillable credits" (the non-billed part is what your licensed users get free);
* daily data for the current month and the last two full months, and monthly data for the past 12 months.

If you pay as you go, a billing plan links environments to an Azure subscription and creates a Power Platform account resource there. It's hidden in the Azure portal by default; choose "View hidden types" to find it.

One limit matters for chargeback. Microsoft's [page on GitHub Copilot harness costs](https://learn.microsoft.com/en-us/power-platform/admin/manage-usage-github-copilot-harness) (updated October 28, 2026) says credits are charged to the environment where the agent runs, "not to the individual makers or users who run agents." You see costs per environment and per agent, not per person.

Dynamics 365 agents use the same screens. Their credit use scales with the task. This rolls out from January 4 to February 28, 2027, and MCP tool calls in Business Central, ERP, and Commerce cost 0.1 credit each ([Partner Center, December 2026](https://learn.microsoft.com/en-us/partner-center/announcements/2026-december)). By default you manage them in the Power Platform admin center. If a spending policy covers them, the Microsoft 365 admin center sets the limits.

### What stops spending

**Per-agent limits.** Each agent can have a monthly credit limit, with the status "Within limit", "Nearing limit", or "Over limit". With the hard stop on, "The agent is automatically turned off once it hits the defined limit." This is the setting to rely on when money matters. Azure budgets won't do it: they "send notifications but don't stop Copilot Studio consumption."

**The 125% rule on prepaid capacity.** "Enforcement is triggered when a tenant reaches 125% of their prepaid capacity." Custom agents are then switched off, and users see "This agent is currently unavailable. It has reached its usage limit." Agent flows behave differently: once prepaid capacity is fully used, new flow runs are blocked while the agent keeps answering. So an agent can look fine while part of its work has stopped. An email goes to the tenant admin.

**If you move an environment to the Microsoft 365 admin center.** Then "The environment's Power Platform admin center capacity allocation and linked billing plan no longer apply." The spending policy takes over, and it can set a per-agent limit too. Microsoft's example is a 10,000-credit policy with a 1,000-credit limit per agent. If you remove the environment from the policy, the old Power Platform settings apply again on their own.

**Pay-as-you-go has no cutoff.** Extra use is billed to Azure: "With pay-as-you-go, enforcement doesn't apply". No outage, but no ceiling either. Choose which risk you'd rather have.

### How to keep costs down

**Look at how often agents ground in company data.** Grounding costs 10 credits, a classic answer 1. An agent that searches SharePoint or Exchange on every turn costs about ten times as much as a simple one. This is often the biggest number in a Copilot Studio estimate, and often the easiest to cut.

**Choose the right harness.** The GitHub Copilot harness is right for real multi-step work, and it charges you to build as well as to run. Use the Standard harness where that isn't needed.

**Set a monthly limit with a hard stop on every production agent.**

**Keep environments contained.** Give each environment its own credits and clear the option "Draw from the available capacity in my tenant". This doesn't stop use through a pay-as-you-go plan linked to the same environment. With environment groups, you can enforce it for a whole group through a rule called "Cost controls - Draw from tenant credit pool"; the environment setting then becomes read-only and can't be overridden by scripts.

**Move flows to the agent trigger where you can.** Not every scheduled flow has to be scheduled.

## One credit pool, two admin centers, one Azure bill

This is easy to miss because each side describes it in different words.

Credits are pooled for the whole tenant. Credits you assign to environments in the Power Platform admin center come out of the same pool that Cowork and the Work IQ API use. The Microsoft 365 admin page says this "reduces the prepaid capacity available for Cowork and Work IQ API services". What the Microsoft 365 admin center shows as available is what you bought minus what's already been given to environments.

So two teams take from one pool, usually without talking to each other. If your Power Platform admin hands out a lot of capacity, your Microsoft 365 admin sees available credits drop for no obvious reason. Put both people in the same monthly review.

Azure adds a third view. According to the [page comparing the two views](https://learn.microsoft.com/en-us/copilot/implement/usage-based-billing-compare-dashboard-views) (updated November 3, 2026):

* Cowork, Work IQ, and Copilot Studio all show up on the Azure bill "under the Microsoft Copilot Studio service rather than separate services".
* "Azure Cost Management doesn't show consumption against Prepaid Capacity packs."
* To tell services apart on the bill today, put them in separate Azure subscriptions or resource groups. Microsoft says to "use service tags as they become available", with no date.
* Admin center totals and Azure totals won't match. Microsoft: "Use the monthly billing record for reconciliation, not the usage dashboards."

## Foundry agents: Azure

### What you pay for

Foundry works the opposite way to Copilot Studio. A credit hides a whole workflow behind one number. Foundry charges every resource separately, which is harder to forecast but much easier to assign to a team.

The [Foundry Agent Service pricing page](https://azure.microsoft.com/en-us/pricing/details/foundry-agent-service/) says there is "no additional charge for creating or running Foundry-native agents using prompts and workflows". You pay for what the agent uses.

| What the agent uses | How it's charged |
|---|---|
| Models | Tokens, input and output priced separately |
| File Search (knowledge) | $0.11 per GB of vector storage per day, first GB free |
| Code Interpreter | $0.033 per session |
| Web Search and Custom Search | $14 per 1,000 requests |
| Hosted agents (Agent Framework, LangGraph) | The container compute they run on, per hour |
| Fabric, SharePoint, Bing grounding, Foundry IQ, Logic Apps connectors | Charged separately, on top of tokens |

The [cost planning page](https://learn.microsoft.com/en-us/azure/foundry/concepts/manage-costs) (updated November 17, 2026) adds four things that catch teams in the second month:

* Fine-tuning is charged three times, for training, hosting, and inference. A fine-tuned deployment costs money while it exists, even if nobody uses it.
* Failed calls aren't automatically free: "HTTP status codes alone don't determine whether usage is billed."
* A hard stop exists, but only in preview. The page lists "Cost controls (preview)" that "can send alerts or block requests" when spending or tokens reach a budget. You find them under Manage > Cost > Cost Control, or under Monitor > Cost Control in a project. The [cost controls page](https://learn.microsoft.com/en-us/azure/foundry/concepts/cost-controls) (updated December 22, 2026) adds a gap: "Provisioned throughput (PTU) deployments aren't counted."
* Costs per agent start in November 2026. "Agent usage before November 2026 isn't assigned to an agent", so older usage counts as direct model cost.

### Where you see the cost

**Azure Cost Management is the official record.** Azure OpenAI sits inside the wider Cognitive Services group, so filter by service tier. Meters are named `model-name-GUID`. Partner and community models show up at resource group level, and some under "Global resources", so look at the whole resource group, not only the Foundry resource.

**The Foundry portal shows estimates.** There's an estimated cost per project and in the agent list. Use it for quick estimates, and use Cost Management and the invoice for real numbers. The estimates leave out prompt agents, non-Foundry agents, and provisioned throughput.

**Anomaly alerts are slower than agents.** Azure compares each day with a forecast based on the last 60 days, and "Anomaly detection runs 36 hours after the end of the day (UTC)". Alert rules work only per subscription, you get five per subscription, and each alert email is sent once. For normal workloads that's fine. For an agent stuck in a loop, the money is gone before the alert arrives.

### How to keep costs down

**Match the deployment type to the work.** Standard pay-per-token for development and uneven traffic. Provisioned throughput for steady production that needs predictable speed, but you can't pause it: "Billing stops only when the deployment is deleted." Provisioned quota is shared across supported models in a region and deployment type. If you buy a reservation, create the deployments first and buy after. A reservation doesn't guarantee capacity.

**Move bulk work to Batch.** Jobs that can wait up to 24 hours run at "50% less cost than global standard". It's the most overlooked discount for bulk summarizing and classifying.

**Use prompt caching, and watch both sides.** Cached input is cheaper on Standard deployments and up to 100% cheaper on provisioned ones. On GPT-5.6 models and newer, writing to the cache can cost extra. The prompt needs at least 1,024 tokens with an identical start, and caches aren't shared between Azure subscriptions.

**Treat the model router mode as a cost setting.** Balanced picks cheaper models that stay within about 1 to 2% of the best quality. Cost mode allows about 5 to 6%. Quality mode ignores cost. The usable context window is limited by the smallest model behind the router.

## Agent 365 cost management

Microsoft calls the cost side of the Microsoft 365 admin center "Agent 365 cost management". Agent 365 costs $15 per user (€13.00 on Microsoft's German page) or is included in E7. The [Agent 365 service description](https://learn.microsoft.com/en-us/office365/servicedescriptions/microsoft-agent-365/microsoft-agent-365) (updated November 20, 2026) lists the cost features: spending policies for tenants, groups, users, agents, and environments, chargeback to Azure subscriptions and resource groups, handing policy management to other people, and spend projections. Analytics and alerts for agents from other vendors are a premium feature there.

### Copilot Studio in the Microsoft 365 admin center

Copilot Studio costs can move here as an opt-in. Microsoft's Copilot Studio blog post [How to manage costs for Copilot Studio agents](https://techcommunity.microsoft.com/blog/copilot-studio-blog/how-to-manage-costs-for-copilot-studio-agents/4576413) gives the status: "Resource and environment policies are in public preview now, and identity-based policies are coming soon." A policy limit "applies to prepaid and pay-as-you-go alike", and Microsoft recommends Agent 365 cost management "going forward". Role and limit recommendations are planned for early 2027.

[Manage Copilot Studio costs in the Microsoft 365 admin center](https://learn.microsoft.com/en-us/microsoft-365/copilot/usage-based-billing-manage-copilot-studio-costs) explains how it works. You create a resource-based spending policy for specific agents, specific environments, or all environments. A policy for environments also covers "apps and workflows deployed in those environments". Changes can take up to 12 minutes to apply. In the Power Platform admin center, the capacity and agent screens show a note when an environment or agent is managed from the Microsoft 365 side.

My advice: start with one test environment, as Microsoft also suggests. "All environments" moves every environment at once, including new ones, and switches off their Power Platform allocations and billing plans.

### Business Analytics and partner views

[Agent 365 Business Analytics](https://learn.microsoft.com/en-us/microsoft-agent-365/business-analytics/introduction) adds a value view on top of the cost data. It is in the Frontier program and covers Microsoft Copilot, GitHub Copilot, and agents. The [Microsoft Copilot Blog](https://www.microsoft.com/en-us/copilot/blog/2026/11/17/copilot-at-microsoft-ignite-expanding-whats-possible-with-intelligence-built-for-work/) says it "connects spend, guardrails, adoption, and ROI" and measures "work completed, not simply tokens". The [AI FinOps blog](https://techcommunity.microsoft.com/blog/ai-finops-blog/introducing-microsoft-agent-365-business-analytics-turn-ai-investment-into-busin/4574149) explains the idea behind it. Learn says: "The tenant must have at least 50 Copilot licenses assigned." An Agent 365 license isn't needed for the app, but it is needed for data on agents from other vendors ([Partner Center, December 2026](https://learn.microsoft.com/en-us/partner-center/announcements/2026-december)).

Partners get their own view. [Multitenant AI cost management](https://learn.microsoft.com/en-us/microsoft-365/tenant/manage-costs-across-multiple-tenants?view=o365-worldwide) in the Microsoft 365 admin center is in public preview ([Partner Center, December 2026](https://learn.microsoft.com/en-us/partner-center/announcements/2026-december)). Partners can track credit use across customer tenants. A partner can apply spending-policy templates across customer tenants. Each template creates a separate policy in each tenant, and Microsoft says this view isn't the invoice.

### What works today

| Control | Status |
|---|---|
| Code, Copilot Managed Runtime, Teams Phone Agent, and advanced SharePoint and OneDrive work | Covered by spending policies |
| Copilot Studio agents and environments | Opt-in, in public preview; policies for people "coming soon" |
| Managing spending policies through an API | Beta API in Microsoft Graph; not supported for production use |
| Sending credit requests to your own approval workflow | Available |
| Choosing model families per user group, which also limits what Auto picks | Partly: "model templates" in spending policies, for Cowork only |
| Users see usage, remaining credits, and history in Copilot | Yes, in Chat, Cowork, and Code, with history for the current month only |
| Insights on which Cowork tasks pay off | Available in the [Insights consumption dashboard](https://learn.microsoft.com/en-us/viva/insights/org-team-insights/ai-cost-dashboard), for Cowork and the Work IQ API only |

Policies for autonomous agents and unlicensed users follow the agent or environment, "rather than the identity of the person using it". And an agent that hits its limit doesn't fall back to the user's own policy.

{: .important }
Before you move any Copilot Studio environment, decide who owns its spending policy and assign the roles above. A policy for "All environments" also catches every environment created later. Keep Auto-apply in mind too: it adds new Microsoft services, such as Teams Phone Agent, to your broad policies without anyone deciding it should.

## How to charge costs back

Each platform gives you a different handle.

**Copilot and Cowork: the spending policy.** One policy per Entra group is your department unit, with per-user limits inside it. These are the only places with real per-user cost data.

**Copilot Studio: the environment and the billing plan.** The Power Platform account resource created by a pay-as-you-go billing plan can be tagged like any Azure resource. That's how Copilot Studio costs get into your normal Azure cost model. Deleting the billing policy doesn't delete that resource. Since there's no per-user view, the way you lay out environments is your chargeback model.

**Foundry: the project tag.** The best handle of the four, and still in preview. "Every Foundry project is automatically tagged with a project tag on its underlying usage." You don't tag anything yourself; filter Cost Analysis by `project`. The preview covers models sold by Azure, including Azure OpenAI, but not models bought through Azure Marketplace.

And Azure itself: because Cowork, Work IQ, and Copilot Studio all appear as "Microsoft Copilot Studio" on the bill, use separate subscriptions or resource groups if you need them apart. For pre-purchase plans and Flex Plans, use the amortized cost view to spread the cost over the term.

Here's a pattern that works. This part is my advice, not Microsoft's: one environment and one billing plan per business unit in Copilot Studio, with the account resource tagged to that unit; one spending policy per Entra group for Copilot and Cowork, with per-user limits; one Foundry project per use case, in a resource group that belongs to the business unit. Then one place where you bring it all together.

## Bringing it all into one view

Can anything connect the four? Partly, and you have to build it.

### Microsoft's FinOps guidance

Microsoft's FinOps guidance on Learn follows three phases (Inform, Optimize, Operate) and is "largely based on the FinOps Framework with a few enhancements". It's good guidance, but it doesn't cover agents or Copilot Credits. The [unit economics page](https://learn.microsoft.com/en-us/cloud-computing/finops/framework/quantify/unit-economics) comes closest to "what does one agent session cost", and it points you to your own telemetry. Nobody hands you a cost-per-conversation number.

### The FinOps toolkit and FinOps hubs

The [FinOps toolkit](https://learn.microsoft.com/en-us/cloud-computing/finops/toolkit/finops-toolkit-overview) is open source and released monthly. It includes FinOps hubs, Power BI reports, workbooks (including cost optimization and governance), the Azure Optimization Engine, PowerShell and Bicep modules, and open data. If you only need better Azure reporting for Foundry, the workbooks and Power BI reports may be enough.

[FinOps hubs](https://learn.microsoft.com/en-us/cloud-computing/finops/toolkit/hubs/finops-hubs-overview) are Microsoft's "virtual command centers for leaders throughout the organization to report on, monitor, and optimize cost". Deploying one gives you a Data Lake Storage account, Data Factory for loading, Key Vault, and optionally Azure Data Explorer or Microsoft Fabric for analysis. The benefits that matter for agents: reporting across separate tenants, discount savings for EA and MCA accounts (where Foundry reservations show up), fast year-over-year queries, the FOCUS cost format, and room to add your own business data.

Microsoft publishes the cost: from $120 a month plus about $10 a month per $1 million of spend monitored. Most of that is the analysis engine: about $120 for a single-node Data Explorer cluster, or $300 for F2 Fabric capacity. Without either, it's about $5 per $1 million monitored. For a large agent estate that's small. For a small one, start with the workbooks and reports.

### What a hub doesn't see on its own

A hub loads Cost Management exports, so it sees what Azure bills. That covers all of Foundry, and Copilot Studio if you pay as you go. It doesn't cover capacity packs, which Azure doesn't show, or the per-user and per-policy detail from the Microsoft 365 admin center. So the realistic target is three feeds, not one screen:

| Feed | What it covers | How it gets into the hub |
|---|---|---|
| Cost Management exports (FOCUS) | Foundry, plus Copilot Studio and Cowork billed through Azure | Built in |
| Power Platform consumption reports | Copilot Studio per environment and agent, including capacity packs | Your own export and Data Factory pipeline |
| Microsoft 365 Cost management views | Copilot and Cowork per policy, group, and user | Your own export and pipeline |

Microsoft expects you to extend a hub this way. One rule: don't change the built-in pipelines or the data in the `msexports` container, and give your own pipelines a clear prefix.

Sort out permissions early, because they cross teams. Exports need Cost Management Contributor (or the matching EA or MCA billing roles). Deploying the template needs Owner, or Contributor plus Role-Based Access Control Administrator.

Microsoft also shows how to [put an agent on top of a hub](https://learn.microsoft.com/en-us/cloud-computing/finops/toolkit/hubs/configure-ai), through a Kusto Query MCP server published to Teams or Microsoft 365 Copilot. It's handy for quick questions like which agent grew most this month. It has the same gaps as the hub, and it's an agent itself, so give it a spending limit too.

{: .note }
Cost Management exports usually run every 24 hours. Anything built on top inherits that delay. No hub gives you a live agent bill.

### Why bother

For "what did this agent cost last month", the admin center screens are enough. To run a portfolio, one data store helps in a few ways:

* **One total that finance accepts**, instead of three reports pasted into a spreadsheet.
* **Chargeback that survives a reorganization**, because costs follow environments, policies, projects, and tags, not someone's spreadsheet.
* **Reporting across tenants**, if you have an acquisition or a regional tenant.
* **Evidence for commitments** like provisioned throughput, reservations, and pre-purchase plans.
* **A place for business numbers**, so you can get from spend to cost per result.

## Where to start

This order is mine, not Microsoft's. It starts with what pays off fastest and leaves the building work for later.

1. **Turn on the controls you already have.** Per-agent monthly limits with a hard stop in the Power Platform admin center. Per-user limits and alerts in the Microsoft 365 admin center, with Auto-apply off until you've decided. Budgets and anomaly alerts on the Azure subscriptions that carry Foundry, knowing they only warn.
2. **Give every agent and environment an owner.** A cost nobody owns is a cost nobody reduces.
3. **Set up the structure before volume arrives.** One environment and billing plan per business unit, one spending policy per Entra group, one Foundry project per use case, and the Power Platform account resource tagged to a cost center.
4. **Agree how the pool is shared.** Decide how much capacity goes to Power Platform environments and how much stays for Cowork, and review it monthly with both admins.
5. **Turn on Azure reporting.** Create a FOCUS export, then use the toolkit's Power BI reports and workbooks. For many companies, that's enough.
6. **Build a hub when several teams need the same data**, then add the Power Platform and Microsoft 365 feeds.
7. **Add business numbers, then an agent on top.**

Steps one to four cost time, not money. Steps five to seven are engineering with a real bill. Teams often jump to step six because it's the fun part, and find out months later that they have great reporting for agents that still have no limits and no owners.

## Sources

- Microsoft Copilot Blog, [Copilot at Microsoft Ignite: Expanding what's possible with intelligence built for work](https://www.microsoft.com/en-us/copilot/blog/2026/11/17/copilot-at-microsoft-ignite-expanding-whats-possible-with-intelligence-built-for-work/), November 17, 2026: Agent 365 Business Analytics, Agent 365 Cost Management
- Microsoft AI FinOps Blog, [Introducing Microsoft Agent 365 Business Analytics](https://techcommunity.microsoft.com/blog/ai-finops-blog/introducing-microsoft-agent-365-business-analytics-turn-ai-investment-into-busin/4574149), November 17, 2026: the idea behind Business Analytics
- Microsoft Learn, [Agent 365 Business Analytics introduction](https://learn.microsoft.com/en-us/microsoft-agent-365/business-analytics/introduction), last updated December 14, 2026: Frontier program, 50-license minimum, services covered
- Microsoft Copilot Studio Blog, [How to manage costs for Copilot Studio agents](https://techcommunity.microsoft.com/blog/copilot-studio-blog/how-to-manage-costs-for-copilot-studio-agents/4576413), November 24, 2026, updated November 25, 2026: public preview status, policies for people coming soon, limits for prepaid and pay-as-you-go, roles, plans for early 2027
- Microsoft Learn, [December 2026 announcements: Partner Center](https://learn.microsoft.com/en-us/partner-center/announcements/2026-december), read January 1, 2027: pre-purchase plans EA-only, capacity pack at $250, Dynamics 365 agent billing, multitenant cost management in public preview, Business Analytics license rules
- Microsoft Learn, [November 2026 announcements: Partner Center](https://learn.microsoft.com/en-us/partner-center/announcements/2026-november), read December 1, 2026: multitenant AI cost management in public preview
- Microsoft Learn, [Manage costs across multiple tenants](https://learn.microsoft.com/en-us/microsoft-365/tenant/manage-costs-across-multiple-tenants?view=o365-worldwide), last updated December 15, 2026: spending-policy templates, one policy per tenant, not the invoice view
- Microsoft Learn, [Usage-Based Billing and Cost Management for Copilot Credits](https://learn.microsoft.com/en-us/copilot/plan/usage-based-billing-overview-copilot-credits), last updated December 10, 2026: where cost management is, which services it covers, the services on the list, Auto-apply on by default
- Microsoft Learn, [Managing AI experiences enabled by usage-based billing](https://learn.microsoft.com/en-us/copilot/implement/usage-based-billing-manage-copilot-credits), last updated November 10, 2026: spending policy rules, 2,000-credit minimum per user, which policy wins, model templates, the shared pool
- Microsoft Learn, [Set up usage-based billing for Copilot Credits](https://learn.microsoft.com/en-us/copilot/implement/usage-based-billing-copilot-credits-setup), last updated November 10, 2026: roles, billing method can be changed, order of credit use, Auto-apply advice, tenant limit not inherited
- Microsoft Learn, [Monitor Copilot Credit spending](https://learn.microsoft.com/en-us/copilot/implement/usage-based-billing-copilot-credits-monitor-spending), last updated November 17, 2026: refresh times, credit requests, custom request policies
- Microsoft Learn, [View Copilot Credit consumption in the Microsoft 365 admin center and on your Azure bill](https://learn.microsoft.com/en-us/copilot/implement/usage-based-billing-compare-dashboard-views), last updated November 3, 2026: one Azure service name, capacity packs missing from Azure, reconciliation, service tags
- Microsoft Learn, [Understanding the user subscription license (USL) and usage-based billing (UBB)](https://learn.microsoft.com/en-us/microsoft-365/copilot/user-subscription-license-usage-based-billing), last updated October 5, 2026: billing policy required, more user views coming
- Microsoft Learn, [Usage and /cost](https://learn.microsoft.com/en-us/copilot/implement/usage-based-billing-copilot-credits-cost), last updated November 17, 2026: /cost in Chat, Cowork, and Code, session history for the current billing period only
- Microsoft Learn, [Manage Copilot Cowork for your organization](https://learn.microsoft.com/en-us/copilot/cowork/cowork-admin-governance), last updated December 16, 2026: spending policy as access control, low limit doesn't block access
- Microsoft Learn, [Microsoft Copilot Agents usage report (Preview)](https://learn.microsoft.com/en-us/microsoft-365/admin/activity-reports/microsoft-365-copilot-agents-new), last updated August 18, 2026: what the adoption report shows and leaves out
- Microsoft, [Microsoft Copilot Plans and Pricing: Enterprise](https://www.microsoft.com/en-us/copilot/pricing/enterprise), read September 29, 2026: employee-facing and API footnotes, Azure subscription for agents
- Microsoft Learn, [Harnesses in Copilot Studio](https://learn.microsoft.com/en-us/microsoft-copilot-studio/harnesses-overview), last updated November 13, 2026: the harnesses and how they're billed, Customer Conversation harness
- Microsoft Learn, [Manage Copilot Studio costs in the Microsoft 365 admin center](https://learn.microsoft.com/en-us/copilot/implement/usage-based-billing-manage-copilot-studio-costs), last updated November 3, 2026: opt-in move, resource-based policies, per-agent limits, roles, policy order, fallback to Power Platform settings
- Microsoft Learn, [Microsoft 365 Copilot Cost Management API overview](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/overview), last updated December 3, 2026: beta API for spending policies and credit balances
- Microsoft Learn, [Overview of usage-based billing for the GitHub Copilot harness](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/billing-credit-overview), last updated September 28, 2026: charging from the first build action, what credits cover
- Microsoft Learn, [Manage costs for agents powered by the GitHub Copilot harness](https://learn.microsoft.com/en-us/power-platform/admin/manage-usage-github-copilot-harness), last updated October 28, 2026: no per-user attribution, budgets don't stop use, developer and trial environments, the environment group rule
- Microsoft Learn, [Billing rates and management: Copilot Studio](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management), last updated November 24, 2026: reasoning surcharge, flow trigger rule, computer use, Power Automate flows, the 125% rule
- Microsoft Learn, [Manage Copilot Credits and capacity for Copilot Studio](https://learn.microsoft.com/en-us/power-platform/admin/manage-copilot-studio-copilot-credits-capacity), last updated November 18, 2026: reports, data retention, per-agent limits and hard stop, environment allocation
- Microsoft Learn, [Set up a pay-as-you-go plan](https://learn.microsoft.com/en-us/power-platform/admin/pay-as-you-go-set-up), last updated December 16, 2025: billing plans, the hidden Power Platform account resource, tagging it for cost allocation
- Microsoft Learn, [Microsoft Agent 365: Service Description](https://learn.microsoft.com/en-us/office365/servicedescriptions/microsoft-agent-365/microsoft-agent-365), last updated November 20, 2026: cost features, chargeback, delegated policy management, spend projections, premium analytics for other vendors' agents
- Microsoft Learn, [Agent management in Microsoft 365 admin center](https://learn.microsoft.com/en-us/microsoft-365/admin/manage/agent-365-overview), last updated October 22, 2026: the Agents area of the admin center
- Microsoft Security Blog, [Microsoft Agent 365, now generally available](https://www.microsoft.com/en-us/security/blog/2026/05/01/microsoft-agent-365-now-generally-available-expands-capabilities-and-integrations/), May 1, 2026: general availability and price
- Microsoft Licensing, [Copilot Credits Guide: October 2026](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/bade/documents/products-and-services/en-us/ai/Copilot-Credits-Guide.pdf): credits pooled per tenant, central management statement, Code and Copilot Managed Runtime billed in credits
- Microsoft Learn, [How to use the Consumption Dashboard in Insights](https://learn.microsoft.com/en-us/viva/insights/org-team-insights/ai-cost-dashboard), last updated September 8, 2026: Cowork and Work IQ consumption in Insights
- Microsoft Azure, [Foundry Agent Service pricing](https://azure.microsoft.com/en-us/pricing/details/foundry-agent-service/), read January 1, 2027: no charge for Foundry-native agents, tool prices, hosted agents
- Microsoft Learn, [Plan and manage costs for Microsoft Foundry](https://learn.microsoft.com/en-us/azure/foundry/concepts/manage-costs), last updated November 17, 2026: fine-tuning, failed calls, cost controls in preview, agent cost from November 2026, meter names, portal estimates, project tag chargeback
- Microsoft Learn, [Foundry cost controls](https://learn.microsoft.com/en-us/azure/foundry/concepts/cost-controls), last updated December 22, 2026: public preview, provisioned throughput not counted
- Microsoft Learn, [Provisioned throughput billing and cost management](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/provisioned-throughput-billing), last updated May 26, 2026: no pause, shared quota, reservation order
- Microsoft Learn, [Getting started with Azure OpenAI batch deployments](https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/batch), last updated June 5, 2026: 50% less than global standard
- Microsoft Learn, [Prompt caching with Azure OpenAI](https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/prompt-caching), last updated November 6, 2026: read discounts, write charges, 1,024-token rule
- Microsoft Learn, [Model router for Microsoft Foundry](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-router), last updated November 20, 2026: routing modes and the context window limit
- Microsoft Learn, [Identify anomalies and unexpected changes in cost](https://learn.microsoft.com/en-us/azure/cost-management-billing/understand/analyze-unexpected-charges), last updated June 26, 2025: 36-hour delay, subscription scope, five rules, one-time email
- Microsoft Learn, [FinOps Framework overview](https://learn.microsoft.com/en-us/cloud-computing/finops/framework/finops-framework), last updated May 8, 2025: the three phases
- Microsoft Learn, [Unit economics](https://learn.microsoft.com/en-us/cloud-computing/finops/framework/quantify/unit-economics), last updated April 2, 2025: measuring cost per unit yourself
- Microsoft Learn, [FinOps toolkit overview](https://learn.microsoft.com/en-us/cloud-computing/finops/toolkit/finops-toolkit-overview), last updated February 11, 2026: toolkit parts and monthly releases
- Microsoft Learn, [FinOps hubs overview](https://learn.microsoft.com/en-us/cloud-computing/finops/toolkit/hubs/finops-hubs-overview), read January 1, 2027: components, benefits, cost estimate, permissions, `msexports` rule
- Microsoft Learn, [Configure AI agents for FinOps hubs](https://learn.microsoft.com/en-us/cloud-computing/finops/toolkit/hubs/configure-ai), last updated May 18, 2026: agent on top of a hub, 24-hour exports
- Related article: [Understanding Microsoft Copilot Licensing](https://holgerimbery.blog/copilot-pricing-licenses-and-credits)

## Changelog

| Date | Change |
|---|---|
| January 1, 2027 | Rev4. Added the Sales Development agent and Service Agent in Microsoft 365 to the services on usage-based billing. Pre-purchase plans are sold only through Enterprise Agreements, and capacity packs cost $250 a month. Added Dynamics 365 agents with credits that scale with the task and MCP tool calls at 0.1 credit. Added the Foundry cost controls page and its gap for provisioned throughput, the Cowork rule that a low limit doesn't block access, and the Business Analytics license rules. Updated the Learn links that moved. |
| December 1, 2026 | Rev3. Rewrote past announcements as current facts and turned the section on recent changes into a section on Agent 365 cost management. Copilot Studio cost management in the Microsoft 365 admin center is in public preview, with policies for people coming soon and one limit for prepaid and pay-as-you-go. Added the services that joined usage-based billing in November, "model templates", session history in /cost for the current month, Agent 365 cost features in the service description, Agent 365 Business Analytics, multitenant cost management for partners, and Foundry cost controls in preview with cost per agent from November 2026. |
| November 3, 2026 | Rev2. Removed the intro quote and the part numbers, and made the section on recent changes general. Copilot Studio cost management can now move to the Microsoft 365 admin center as an opt-in: added resource-based policies, per-agent limits, roles, and what happens to Power Platform allocations. Code, Copilot Managed Runtime, Teams Phone Agent, and advanced SharePoint and OneDrive work are now on the list of managed services. Added the 2,000-credit minimum per user, the beta Cost Management API, and the Customer Conversation harness. Updated the October status table. Removed two lists of notes. |
