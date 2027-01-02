---
layout: post
canonical_url: https://holgerimbery.blog/copilot-pricing-licenses-and-credits
title: Understanding Microsoft Copilot Licensing - Rev4
description: A living article on what Copilot costs. What the Copilot license costs, how Copilot Credits work, which features use them, and which changes are coming.
date: 27-01-01
author: admin
slug: copilot-pricing-licenses-and-credits
image: https://raw.githubusercontent.com/holgerimbery/holgerimbery.blog/main/holgerimbery/images/2026/10/immo-wegmann-lLRm3S-7Kfw-unsplash.jpg
image_caption: Photo by <a href="https://unsplash.com/@tinkerman?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText">Immo Wegmann</a> on <a href="https://unsplash.com/photos/silver-and-gold-round-coins-lLRm3S-7Kfw?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText">Unsplash</a>
tags:
  - agent365
  - copilotcowork
  - copilotstudio
  - licensing
  - microsoft365copilot
featured: true
toc: true
---

{: .note }
This is a living article. I update it at the start of every month when Microsoft's pricing pages, licensing guides, or Learn documentation change. The changelog at the end lists every change.

## Copilot has two price tags

You pay for Copilot in two ways. The per-user license (Microsoft calls it the USL, user subscription license) covers everyday AI. Usage-based billing (UBB) covers the heavy work. In the words of the [Official Microsoft Blog](https://blogs.microsoft.com/blog/2026/09/25/introducing-the-new-copilot-with-home-code-and-autopilot/): "Cowork, Code, and Autopilot … and frontier models like Astra and Fable all run on UBB."

The license stands for "the best possible quality at a fixed cost": Copilot in Chat and in Word, Excel, PowerPoint, Outlook, and Teams, plus model selection. Auto, the default mode that picks a model for each request, "is at the heart of the USL."

The Learn page [Understanding the user subscription license (USL) and usage-based billing (UBB)](https://learn.microsoft.com/en-us/microsoft-365/copilot/user-subscription-license-usage-based-billing) calls the two kinds of work "everyday AI" and "advanced AI". Everyday AI is summarizing meetings, drafting documents, and analysis. Advanced AI is "complex, long-running agentic work you hand off": Cowork, Code, Autopilot, the newest frontier models, and some new agentic features in SharePoint.

The page also answers three practical questions.

* **Do credits replace the license?** No. "UBB experiences consume Copilot Credits and require a USL for access."
* **Can users run up a bill on their own?** Not at first. "Admins must set up a billing policy before a user can use AI experiences that require usage-based billing."
* **Who should pay?** Microsoft suggests UBB "may be better funded by business units". So IT buys the licenses, and the teams that want agentic work pay for the credits.

Most organizations put a Microsoft 365 base plan underneath, and then you get three layers.

| Layer | What it covers | How you pay | Who usually pays |
|---|---|---|---|
| Microsoft 365 base plan | Office apps, email, Teams | Fixed, per user | IT |
| Copilot license (USL) | Chat, Copilot in the Office apps, Auto, model choice | Fixed, per user | IT |
| Usage-based billing (UBB) | Cowork, Code, Autopilot, frontier models, Work IQ APIs, many agents | Copilot Credits, per use | Business units, if you follow Microsoft |

The pricing pages list Copilot and Copilot Business on their own as well. The German page for business plans marks Copilot Business as "Eigenständig" (standalone), with "Microsoft 365 Apps sind nicht enthalten": the Office apps are not part of it. More on that below.

{: .note }
Microsoft calls the license "Microsoft Copilot". Most pricing pages use the longer name "Microsoft 365 Copilot", so I use that wherever I quote them.

## How we got here

The split grew over about a year. These are the main steps.

| Date | What changed |
|---|---|
| September 1, 2025 | "Messages" in Copilot Studio renamed to Copilot Credits, same price |
| October 27, 2025 | Copilot Credit Pre-Purchase Plan introduced |
| December 2, 2025 | Copilot Business for small companies, at $21 |
| March 9, 2026 | Microsoft 365 E7 introduced (available May 1 at $99); Cowork in research preview |
| June 16, 2026 | Cowork generally available, billed in credits |
| July 1, 2026 | Base Microsoft 365 plans more expensive; Copilot price unchanged |
| September 25, 2026 | License and usage-based billing split; Code and Autopilot on credits |
| November 17, 2026 | Home and Office in Copilot generally available, Copilot Managed Runtime generally available, Agent 365 Business Analytics in Frontier |
| January 1, 2027 | Capacity packs cost $250; pre-purchase plans only through an Enterprise Agreement |

That year, the $30 license price didn't move. Almost every new feature that needs a lot of computing went onto credits instead.

## What the Copilot license costs

These are Microsoft's list prices as of January 1, 2027. Dollar prices are from the US pages. Euro prices are from the German pages, which list all prices excluding VAT. Other countries and other buying channels (EA or CSP) may give you different numbers.

| Plan | USD per user/month | EUR per user/month | Notes |
|---|---|---|---|
| Microsoft 365 Copilot | $30.00 | €26.00 | Paid yearly |
| Microsoft 365 Copilot Business | $21.00 | €18.20 | Up to 300 users |
| Business Standard with Copilot | $23.50 | €20.36 | Bundle, paid yearly |
| Business Premium with Copilot | $32.00 | €27.73 | Bundle, paid yearly |
| Microsoft 365 E7 (Copilot included) | $99.00 | €91.92 | Paid yearly |

The [US enterprise page](https://www.microsoft.com/en-us/copilot/solutions/enterprise) shows "$30.00 user/month, paid yearly", with "Usage-based billing for select advanced AI features." The [German enterprise page](https://www.microsoft.com/de-de/copilot/solutions/enterprise) shows €26.00 per user per month, billed annually.

If you add Copilot to an existing plan, [License options for Microsoft Copilot](https://learn.microsoft.com/en-us/microsoft-365/copilot/copilot-license-options) lists the plans that qualify. For the enterprise license that's E7 (which already includes Copilot), E5, E3, F1, F3, the Business plans, Apps for Enterprise and for Business, Office 365 E5, E3, E1, and F3, the Teams plans, and standalone Exchange, SharePoint, OneDrive, Planner and Project, Visio, and Clipchamp plans.

What the license adds over free Chat is set out in the [enterprise pricing matrix](https://www.microsoft.com/en-us/copilot/pricing/enterprise): priority model access, Work IQ, and semantic indexing. Voice shows the difference well: "10 mins/day for Copilot Chat users; 60 mins/day for Microsoft 365 Copilot users."

### Copilot Business

Copilot Business is the license for companies with up to 300 users, at $21 per user per month ([launch post](https://www.microsoft.com/en-us/copilot/blog/2025/12/02/microsoft-365-copilot-business-the-future-of-work-for-small-businesses/)).

The [business pricing page](https://www.microsoft.com/en-us/copilot/pricing/business) describes Copilot Business as "AI chat, pre-built agents, and advanced AI experiences", with "Microsoft 365 apps not included". The [German page](https://www.microsoft.com/de-de/copilot/pricing/business) lists it at €18.20. Through CSP partners, a discount of "Up to 15%" on Copilot Business runs until June 30, 2027 ([Partner Center, December 2026](https://learn.microsoft.com/en-us/partner-center/announcements/2026-december)). If you buy it at a first-year discount, plan with the full price from the second year.

Copilot Business doesn't include any credits either. The pricing page marks Cowork, Autopilot, and the "Work IQ API (for third-party agents)" as "Usage-based" for Business customers. Its FAQ names the features billed this way: "Copilot Cowork, Code, Autopilot, and the Work IQ APIs".

### Microsoft 365 E7

E7 is the suite with Copilot built in. The [Official Microsoft Blog](https://blogs.microsoft.com/blog/2026/03/09/introducing-the-first-frontier-suite-built-on-intelligence-trust/) describes it this way: "Microsoft 365 E7 unifies Microsoft 365 E5, Microsoft 365 Copilot and Agent 365". It costs $99 per user, and Agent 365 is also sold on its own at $15 per user. E7 is "available with and without Teams." Without Teams, the US page lists E7 at $90.45, and the German page lists the EEA version without Teams at €84.51.

The [E7 product page](https://www.microsoft.com/en-us/microsoft-365/enterprise/e7) shows $99.00 per user per month, with E5 next to it at $60.00. The [German E7 page](https://www.microsoft.com/de-de/microsoft-365/enterprise/e7) shows €91.92, with E5 at €58.13. The [German enterprise plans page](https://www.microsoft.com/de-de/microsoft-365/enterprise/microsoft365-plans-and-pricing) lists Agent 365 on its own at €13.00 per user per month. The July price change left E7 alone: "Microsoft 365 E7 pricing is not changing as part of this update."

E7 gives you the license, not a credit budget. Cowork, Code, and every other credit-based feature cost E7 users the same as they do for everyone else.

### Base plan prices

The base plans have cost more since July 1, 2026. The full tables are in [Microsoft 365 Pricing and Packaging Updates](https://www.microsoft.com/en-us/licensing/news/2026-M365-Packaging-Pricing-Updates), and the background is in [Advancing Microsoft 365: New capabilities and pricing update](https://www.microsoft.com/en-us/copilot/blog/2025/12/04/advancing-microsoft-365-new-capabilities-and-pricing-update/). The plans most Copilot customers sit on changed like this (list prices with Teams, per user per month, paid yearly). Microsoft published the before and after prices in dollars only. For Germany I can only show today's price.

| Plan | US before | US from July 1, 2026 | Germany today |
|---|---|---|---|
| Microsoft 365 E3 | $36.00 | $39.00 | €37.78 |
| Microsoft 365 E5 | $57.00 | $60.00 | €58.13 |
| Business Basic | $6.00 | $7.00 | €6.07 |
| Business Standard | $12.50 | $14.00 | €12.13 |
| Business Premium | $22.00 | $22.00 | €19.06 |

The same page lists Office 365, frontline, and Apps plans. Copilot wasn't part of it. The [public FAQ](https://www.microsoft.com/en-us/licensing/news/2026-M365-Packaging-Pricing-Updates-FAQ) says the change "does not apply to standalone Microsoft Teams or Copilot SKUs." Existing customers keep their price until renewal. Part of the reasoning is new Copilot Chat features in the base plans, which the Copilot Blog post describes as "inbox and calendar awareness and access to Word, Excel, and PowerPoint agents".

## What people get without a license

Every eligible Microsoft 365 user has Copilot Chat. [Manage Microsoft Copilot Chat](https://learn.microsoft.com/en-us/copilot/manage) (updated September 24, 2026) says it is "available at no extra cost for eligible users".

It isn't the same as having a license, and users can see which one they have. The [Copilot Chat overview](https://learn.microsoft.com/en-us/copilot/overview) and the support article [What Copilot license do I have](https://support.microsoft.com/en-us/microsoft-365-copilot/what-copilot-license-do-i-have) describe three labels:

| Label shown to the user | What they get |
|---|---|
| Copilot Chat (Basic) | Chat, but no Copilot in Word, Excel, PowerPoint, and OneNote |
| Microsoft 365 Copilot (Basic) | Standard access to Copilot in those apps |
| Premium / Pro | A licensed Copilot user |

Learn adds that the in-app experience "might vary depending on your organization's licensing and tenant configuration".

Unlicensed users can still run up costs through agents. The E7 page footnote says: "An Azure subscription is required to use agents and is priced on a metered basis." The rate on [Meters for Microsoft Copilot pay-as-you-go services](https://learn.microsoft.com/en-us/microsoft-365/copilot/pay-as-you-go/meters) is "$0.01 per message". That page still uses the old word, but it's the same price as one Copilot Credit.

Copilot Chat without a license has fair use limits on more features since November 2026 ([Partner Center, November 2026](https://learn.microsoft.com/en-us/partner-center/announcements/2026-november)). Admins can't see or change these limits, and Microsoft doesn't publish them. Licensed users aren't affected.

## How Copilot Credits work

Copilot Credits started in Copilot Studio, where they replaced "messages" at the same price ([Standard harness licensing](https://learn.microsoft.com/en-us/microsoft-copilot-studio/billing-licensing)). Today they are the currency for much more than Copilot Studio. The [Copilot Credits Guide](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/bade/documents/products-and-services/en-us/ai/Copilot-Credits-Guide.pdf) (October 2026) says: "Copilot Credits serve as the common currency in this usage based model." One pool per tenant pays for Cowork, Copilot Studio agents, Dynamics 365 agents, Power Platform features, and the Work IQ APIs.

You can buy them in four ways.

| Option | Price | Commitment | Where you can buy it |
|---|---|---|---|
| Pay-as-you-go | $0.01 per credit | None; billed monthly via Azure | All channels |
| Capacity pack | $250 per 25,000 credits a month | Billed annually | All channels |
| Pre-Purchase Plan (P3) | Paid up front | One year | Enterprise Agreement only |
| Microsoft AI Flex Plan | A commitment across several Microsoft AI services | Set amount for a term | MCA-E, through Microsoft sales |

Both licensing guides give the pay-as-you-go rate as "Pricing: $0.01/Copilot Credit". The [Copilot Studio Licensing Guide, October 2026](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/bade/documents/products-and-services/en-us/ai/Microsoft-Copilot-Studio-Licensing-Guide.pdf) prices the pack at "$200 per credit pack/month (billed annually)". Since January 1, 2027, the list price is $250 per tenant per month for 25,000 credits ([Partner Center, December 2026](https://learn.microsoft.com/en-us/partner-center/announcements/2026-december)). That makes a fully used pack cost the same per credit as pay-as-you-go. Education and nonprofit discounts on packs are gone for new purchases and renewals. Unused pack credits don't roll over.

The Pre-Purchase Plan is "a one-year, pay-up-front purchase option for Copilot Credits" ([Microsoft Copilot Blog](https://www.microsoft.com/en-us/copilot/blog/copilot-studio/scale-your-agent-rollout-with-confidence-introducing-copilot-credit-pre-purchase-plan/)). It counts toward an Azure consumption commitment. Since January 1, 2027, new plans are only sold through "eligible Enterprise Agreements (EA)" ([Copilot Credit P3](https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/copilot-credit-p3)). MCA-E, direct online, and CSP customers can't buy or renew them, and "Plans purchased before that date aren't eligible for renewal." Microsoft is also removing the built-in tiered discounts for future purchases and renewals. The tiers below are the ones in the October 2026 guides, so they describe plans bought before that date:

| Credits bought up front | Discount |
|---|---|
| 300,000 | 5% |
| 1,500,000 | 6% |
| 3,000,000 | 7% |
| 15,000,000 | 8% |
| 30,000,000 | 10% |
| 75,000,000 | 12% |
| 150,000,000 | 14% |
| 225,000,000 | 17% |
| 300,000,000 | 20% |

{: .caution }
You can't undo a pre-purchase. The [Cost Management page for Copilot Credit P3](https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/copilot-credit-p3) says: "All purchases are final." Unused credits expire at the end of the year, so size the plan on what you actually use, not on the discount.

The Microsoft AI Flex Plan is "A flexible commitment across Copilot Studio and other eligible Microsoft AI services" ([Copilot Studio pricing](https://www.microsoft.com/en-us/copilot/pricing/copilot-studio)). It is available to MCA-E customers through Microsoft sales. Learn's [Flex Plan overview](https://learn.microsoft.com/en-us/azure/cost-management-billing/benefits/flex-plan/flex-plan-overview) describes it as "committing to a monetary amount", and "Any unused balance is forfeited when the term expires."

The Agent Pre-Purchase Plan covers Copilot Studio and Microsoft Foundry together. The October licensing guide says: "Each ACU is worth $1 of Copilot Credit or Microsoft Foundry usage." The same EA-only rule applies to it since January 1, 2027 ([Agent P3](https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/agent-pre-purchase)).

## What uses credits

The Official Microsoft Blog names Cowork, Code, Autopilot, and frontier models. Other Microsoft pages add a few more.

| Feature | Status | Source |
|---|---|---|
| Copilot Cowork | Generally available since June 16, 2026 | Cowork launch post |
| Code | Frontier program; general availability expected "in the coming weeks" | Microsoft Copilot Blog, Credits Guide |
| Autopilot | Rolling out to Frontier customers | Microsoft Copilot Blog |
| Frontier models Astra and Fable | On usage-based billing | Official Microsoft Blog, USL/UBB Learn page |
| Copilot in SharePoint, advanced and at-scale tasks: whole sites, large content sets, scheduled AI automations, real-time Advanced Autofill, image generation and editing, site analytics | Everyday tasks stay in the license; these use credits. Generally available | Credits Guide, SharePoint blog, USL/UBB Learn page |
| Teams Phone Agent | Billed in credits per call | Credits Guide |
| Copilot Managed Runtime (hosting and running apps) | Generally available; 0.1 credit per API call | Credits Guide, Microsoft Copilot Blog |
| Apps built in Cowork | Frontier program; use credits | Credits Guide |
| Work IQ APIs | Nothing included in the license | Credits Guide |
| Computer use in agents | Not included in the license | Billing rates Learn page |
| Apps built in Copilot Studio | Paid public preview | Copilot Studio Licensing Guide |
| Dynamics 365 agents and MCP tools | Credits scale with the task; MCP tool calls in Business Central, ERP, and Commerce cost 0.1 credit each | Microsoft Licensing news, Partner Center |

Learn's [list of services managed by usage-based billing](https://learn.microsoft.com/en-us/copilot/plan/usage-based-billing-overview-copilot-credits) (updated December 10, 2026) is longer. It names Cowork, advanced work in SharePoint and in OneDrive, the Work IQ API, Copilot Managed Runtime, Teams Phone Agent, Code, Copilot Agents with Work IQ, Autopilot, "Models with usage-based billing in Copilot Chat and Office", Opal, Clipchamp video creation, two Teams features (consecutive interpretation and Intelligent Call Delegation), Microsoft Copilot Studio, Contact Center Intelligence, Windows 365 Agent, the Sales Development agent, and Service Agent in Microsoft 365 (preview).

A few details from the October 2026 Credits Guide:

* **Copilot in SharePoint.** Everyday work is included in the license, for example asking questions, creating files and pages, simple workflows, and regular Autofill. Work across whole sites or large content sets, scheduled AI automations, real-time Advanced Autofill, image generation and editing, and site analytics use credits. Users can type /cost to see what a task used.
* **Teams Phone Agent.** The guide's examples are about 5 to 15 credits for a light call, 15 to 40 for a medium one, and more than 40 for a complex one. If the call is handed over to a custom voice agent in Copilot Studio, that part is billed separately at Copilot Studio rates.
* **Dynamics 365 agents.** Credit use for Dynamics 365 agents "will scale with the task" ([Microsoft Licensing news](https://www.microsoft.com/en-us/licensing/news/d365agents-copilot-credits)). Simple tasks can use fewer credits, and complex ones more. The switch rolls out from January 4 to February 28, 2027, starting with Business Central and ERP agents. MCP tool calls in Business Central, Dynamics 365 ERP, and Commerce cost 0.1 credit each, including calls that were covered by Dynamics 365 Premium before.
* **Copilot Managed Runtime.** This hosts and runs apps built in Cowork, Copilot Studio, Code, or third-party tools. The rate is "0.1 Copilot Credits per API call". Agent and Work IQ API calls are billed on top. Power Apps Premium users are included up to their request limits.

### Copilot Cowork

Cowork was the first major Copilot feature that the license alone doesn't cover. It has been generally available since June 16, 2026. The [launch post](https://www.microsoft.com/en-us/copilot/blog/2026/06/16/copilot-cowork-is-now-generally-available/) says it is "billed on a usage basis, denominated in Copilot Credits", and the June 2026 edition of the Credits Guide adds: "No Cowork entitlements are included with the Microsoft 365 Copilot subscription." So each Cowork user needs a license and credits.

A task's cost depends on the model, how much context it pulls in, how many tools it calls, and how long it runs. Microsoft gives rough examples:

| Task | Credits (Microsoft's examples) | At $0.01 per credit |
|---|---|---|
| Light | 70 to 200 | $0.70 to $2.00 |
| Medium | 400 to 600 | $4.00 to $6.00 |
| Heavy | about 1,500 | about $15.00 |

Your own tasks won't match these exactly, but they give you a rough idea. Cowork ships switched off ("Cowork is off by default"), and admins can set spending limits for the whole tenant, for groups, and for individual users.

{: .note }
The pricing page line "Available via Frontier program, pricing final upon GA" refers to App Builder and Workflows agents, not to Cowork. Cowork's billing is already final.

### Code and Autopilot

Code lets anyone build small apps, dashboards, and automations. It runs in the Frontier program, and Microsoft expects general availability "in the coming weeks" ([Microsoft Copilot Blog](https://www.microsoft.com/en-us/copilot/blog/2026/11/17/copilot-at-microsoft-ignite-expanding-whats-possible-with-intelligence-built-for-work/)). The apps people build run on Copilot Managed Runtime, which is generally available.

Autopilot is "a persistent, proactive and personal agent that keeps working even when you're not". It is rolling out to Frontier customers.

Both use credits from day one. Both are built to run longer than a typical Cowork task, so I expect they'll end up as the bigger items on the bill. That's my view, not something Microsoft has said.

## Copilot Studio agents: included or billed?

This is the question I get asked most. A licensed Copilot user talks to a Copilot Studio agent. Who pays for it?

Often nobody, as long as usage stays within limits. The [billing rates page](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management) lists employee-facing use as "No charge" when the user has a Copilot license, and the agent runs under that user's identity, with the note "Usage is limited to fair usage limits." [Standard harness licensing](https://learn.microsoft.com/en-us/microsoft-copilot-studio/billing-licensing) says that for licensed users in Copilot Chat, Teams, and SharePoint, "classic answers, generative answers, or Microsoft Graph tenant grounding have zero-rated usage". Zero-rated means they cost no credits.

But there are exceptions. An agent uses credits when:

* **A flow starts on its own.** Free runs apply "only to runs triggered via the 'When an agent calls the flow' trigger". A flow started by a schedule or an event is billed.
* **It gives generative answers outside Agent Builder.** They're billed "unless the agent is created in Agent Builder in Microsoft 365" and don't use tenant graph grounding.
* **It uses computer use.** "Computer-Using Agents (CUA) usage is not included in the Microsoft 365 Copilot USL."
* **It calls APIs.** The [business pricing page](https://www.microsoft.com/en-us/copilot/pricing/business): "Does not include cost of API calls, including Work IQ API calls."
* **It uses Work IQ.** The October 2026 Credits Guide: "Work IQ APIs are not included as entitlements in the Microsoft Copilot license." The Tools API costs 0.1 credit per call. The Chat and Context APIs vary with the query; the June edition gave examples from 20 to 150 credits per query. Work IQ used inside Copilot itself (chat, the Office apps, Researcher, Analyst, Facilitator) carries no extra charge. The older Retrieval API and Chat API stay free for licensed users, and the guide says, "This licensing model will continue for now." I wouldn't count on that lasting.
* **It's built on the GitHub Copilot harness.** The licensing guide lists three harnesses (Copilot Chat, Standard, GitHub Copilot). The GitHub one "Requires Copilot Credits for LLM-powered maker experiences", even while you're still building. The [harnesses page](https://learn.microsoft.com/en-us/microsoft-copilot-studio/harnesses-overview) on Learn also lists a Customer Conversation harness for voice and chat agents that serve customers, and those agents "use Copilot Credits".
* **The user has no license.** All of the free rules above apply to licensed users only.

{: .tip }
Before anyone promises a business unit that "agents are included with Copilot", go through each agent's triggers, tools, channels, and users. Scheduled flows, computer use, Work IQ calls, the GitHub harness, and unlicensed users all cost credits.

### What a Copilot Studio agent costs per action

When an agent does use credits, [Billing rates and management](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management) (updated August 3, 2026) sets the rates. These are for the Standard harness.

| Action | Copilot Credits |
|---|---|
| Classic answer | 1 |
| Generative answer | 2 |
| Agent action | 5 |
| Tenant graph grounding | 10 |
| Agent flow actions | 13 per 100 actions |
| AI tools, basic / standard / premium | 1 / 15 / 100 per 10 responses |
| Content processing | 8 per page |
| Voice, classic / GenAI / premium GenAI | 10 / 35 / 75 per minute |

The same page has four more rules that change the result:

* Reasoning models cost extra: "Total cost = feature rate for the operation + text and generative AI tools (premium)", and the premium rate is 10 credits per 1,000 tokens.
* Computer use is charged at the agent action rate.
* Your own models are billed separately: the rates "exclude bring-your-own-model configurations, including Azure Foundry models".
* Prepaid capacity has a hard limit: "Enforcement is triggered when a tenant reaches 125% of their prepaid capacity." Custom agents then stop, and agent flows are blocked once capacity runs out.

### Copilot Studio licenses

If you buy capacity packs, each pack is the tenant license: $250 for 25,000 credits a month. On top of that, "A Copilot Studio User License ($0) is required for each user that builds" agents, and Learn says you first need "a Copilot Studio tenant prepaid Copilot Credit pack subscription". If you pay as you go or pre-purchase instead, makers don't need a user license. They need the "Copilot Studio Author role", a free security group in the Power Platform admin center.

A few more points from the October guide:

* there are three harnesses, and the standalone Copilot Studio license adds the GitHub harness, external channels, and users without a Copilot license;
* the default Dataverse database capacity is 15 GB;
* Managed Environments are included in the "Copilot Studio for Microsoft Copilot license", "only for features related to Copilot Studio";
* apps built in Copilot Studio are in paid public preview and "billed through Copilot Credits".

## Changes ahead

Some of these changes have a date. Others don't.

**Usage limits on the license.** The Learn page describes users who "Reach usage limits in the USL (coming soon)". They'll see a notice as they approach the limit. After the limit, "they have the option to continue with UBB by consuming Copilot Credits or, if applicable, reroute to Auto to continue their work." The same page says some models are "included with fair use, such as GPT 5.6 and Sonnet, and others included with limits, such as Opus."

{: .warning }
There's no date for the usage limits yet. When they arrive, part of what people do today at the flat license price will start costing credits. If you budget for 2027 now, leave room for that.

**Cost controls.** Agent 365 cost management in the Microsoft 365 admin center covers Cowork, Code, Copilot Managed Runtime, Teams Phone Agent, and the other services on the list above. Admins can also [manage Copilot Studio costs there](https://learn.microsoft.com/en-us/microsoft-365/copilot/usage-based-billing-manage-copilot-studio-costs) for chosen environments or agents. This is opt-in and in public preview, and policies for people are "coming soon". Users can see their own credit balance in Copilot. [Agent FinOps in the Microsoft Ecosystem](https://holgerimbery.blog/agent-finops-microsoft-ecosystem) covers the controls.

**New services join your billing policy automatically.** [Usage-Based Billing and Cost Management for Copilot Credits](https://learn.microsoft.com/en-us/microsoft-365/copilot/usage-based-billing-overview-copilot-credits) says: "The Auto-apply new services setting is enabled by default". When Microsoft moves another feature onto credits, it can start using your budget without anyone deciding it should.

**Partner purchases.** Usage-based billing will be on by default for new Copilot Business subscriptions bought through a CSP partner "during Microsoft's FY27 Q3 (January-March 2027)" ([Partner Center, November 2026](https://learn.microsoft.com/en-us/partner-center/announcements/2026-november)). This applies in all markets, Germany included. The default limit is "4,000 Copilot Credits per user per month", which admins can change. That's up to $40 per user per month at the pay-as-you-go rate. A new purchase also switches on usage-based billing for the existing Copilot Business licenses in the same tenant. Pay-as-you-go is the default billing setup.

**Copilot without a base plan.** New Copilot and Copilot Business offers "can be purchased without a qualifying Microsoft 365 base subscription", at the same price as the add-on offers ([Partner Center, October 2026](https://learn.microsoft.com/en-us/partner-center/announcements/2026-october)). The US and German pricing pages show both licenses without the add-on name and without the base plan note. Copilot features that work inside Microsoft 365 still need a Microsoft 365 license to switch on.

In CSP, two Business Central bundles with Copilot Business are available for up to 300 seats, also "without a qualifying Microsoft 365 base subscription". Business Central Essentials with Copilot Business costs $95 per user per month, and Business Central Premium with Copilot Business costs $125.

**Partner offers.** Two CSP offers run until March 31, 2027. With the "Microsoft 365 E7 AI Activation Offer", eligible customers who buy 300 or more E7 licenses on a new CSP subscription get "$7,500 in Copilot credits for six months at no extra cost". The Copilot in 30 trial offer runs until the same date.

**Dynamics 365 agents.** From January 4 to February 28, 2027, Dynamics 365 agents move to credits that scale with the task (see "What uses credits" above).

**More in the license over time.** Office in the Copilot app is part of the license: you can create a deck or a spreadsheet "without spinning a meter" ([Microsoft Copilot Blog](https://www.microsoft.com/en-us/copilot/blog/2026/11/17/copilot-at-microsoft-ignite-expanding-whats-possible-with-intelligence-built-for-work/)). Microsoft also says "we'll continue to move more and more capability into the subscription license." On the cost side, Agent 365 Business Analytics links AI spend to the work done and is rolling out in Frontier. [Agent FinOps in the Microsoft Ecosystem](https://holgerimbery.blog/agent-finops-microsoft-ecosystem) covers it.

## Before the next budget round

Prices alone won't give you a budget, but they do settle a few decisions you can make now.

1. **Plan two budgets.** One for base plans and Copilot licenses, fixed per user. One for credits, which depend on usage. If you bought Copilot Business at a discount, use the full price from year two.
2. **Decide who owns the credit budget.** Microsoft suggests business units. Agree on it before anyone switches on Cowork, Code, or Autopilot.
3. **Start with pay-as-you-go.** A full capacity pack now costs the same per credit, and pre-purchase plans are EA-only. Pay as you go for a few months, then decide on a commitment (EA pre-purchase or AI Flex Plan) based on real numbers. That's my view, not Microsoft's, although Microsoft also names pay-as-you-go as the lead option for CSP.
4. **Buying through a partner?** Talk to them now about how pay-as-you-go will be set up for new Copilot Business licenses, and agree whether the default limit of 4,000 credits per user per month suits you. A new purchase switches it on for the Copilot Business licenses you already have too.

The price list only tells you what you could pay. What you actually pay depends on how you run things: where each cost appears, which admin center shows it, how you set billing policies and spending limits, and how you charge costs back to the teams that cause them. I cover that in [Agent FinOps in the Microsoft Ecosystem](https://holgerimbery.blog/agent-finops-microsoft-ecosystem).

## Sources

- Official Microsoft Blog, [Introducing the new Copilot with Home, Code and Autopilot](https://blogs.microsoft.com/blog/2026/09/25/introducing-the-new-copilot-with-home-code-and-autopilot/), September 25, 2026: the license and usage-based billing split, frontier models on UBB
- Microsoft Learn, [Understanding the user subscription license (USL) and usage-based billing (UBB)](https://learn.microsoft.com/en-us/microsoft-365/copilot/user-subscription-license-usage-based-billing), last updated October 5, 2026: everyday and advanced AI, UBB requires a USL, billing policy requirement, funding by business units, usage limits "coming soon", model inclusion
- Microsoft Learn, [Usage-Based Billing and Cost Management for Copilot Credits](https://learn.microsoft.com/en-us/copilot/plan/usage-based-billing-overview-copilot-credits), last updated December 10, 2026: auto-apply setting, list of services managed by usage-based billing, Copilot Studio opt-in
- Microsoft, [Microsoft Copilot Plans and Pricing: AI for Business](https://www.microsoft.com/en-us/copilot/pricing/business), read January 1, 2027: Copilot Business price, standalone with apps not included, bundles, Cowork, Autopilot, and Work IQ API "Usage-based", API calls excluded
- Microsoft Germany, [Microsoft Copilot plans and pricing for business, German page](https://www.microsoft.com/de-de/copilot/pricing/business), read January 1, 2027: euro prices for Copilot Business and bundles, Copilot Business marked as standalone, prices excluding VAT
- Microsoft, [Microsoft Copilot Plans and Pricing: Enterprise](https://www.microsoft.com/en-us/copilot/pricing/enterprise), read October 1, 2026: feature matrix, voice limits
- Microsoft, [AI for Enterprise Productivity - Microsoft Copilot](https://www.microsoft.com/en-us/copilot/solutions/enterprise), read January 1, 2027: $30.00 price, usage-based billing note
- Microsoft Germany, [Microsoft Copilot for enterprise, German page](https://www.microsoft.com/de-de/copilot/solutions/enterprise), read January 1, 2027: €26.00 yearly price
- Microsoft Germany, [Copilot Studio pricing, German page](https://www.microsoft.com/de-de/copilot/pricing/copilot-studio), read January 1, 2027: Copilot Studio plans in Germany
- Microsoft, [Copilot Studio pricing](https://www.microsoft.com/en-us/copilot/pricing/copilot-studio), read January 1, 2027: Microsoft AI Flex Plan description
- Microsoft Learn, [License options for Microsoft Copilot](https://learn.microsoft.com/en-us/microsoft-365/copilot/copilot-license-options), last updated October 19, 2026: plans that qualify for the add-on
- Microsoft Learn, [Manage Microsoft Copilot Chat](https://learn.microsoft.com/en-us/copilot/manage), last updated September 24, 2026: Microsoft Copilot name, Copilot Chat at no extra cost
- Microsoft Learn, [Overview of Microsoft Copilot Chat](https://learn.microsoft.com/en-us/copilot/overview), last updated September 10, 2026: the three Copilot labels
- Microsoft Support, [What Copilot license do I have](https://support.microsoft.com/en-us/microsoft-365-copilot/what-copilot-license-do-i-have), April 2026: the three Copilot labels
- Microsoft Learn, [Meters for Microsoft Copilot pay-as-you-go services](https://learn.microsoft.com/en-us/microsoft-365/copilot/pay-as-you-go/meters), last updated August 18, 2026: $0.01 rate for agents in Copilot Chat
- Microsoft Learn, [Standard harness licensing: Copilot Studio](https://learn.microsoft.com/en-us/microsoft-copilot-studio/billing-licensing), last updated August 3, 2026: credits replacing messages, zero-rated usage, user license prerequisite
- Microsoft Learn, [Billing rates and management: Copilot Studio](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management), last updated November 24, 2026: rates per action, reasoning surcharge, computer use, 125% limit, free use for licensed users
- Microsoft, [Microsoft Copilot Studio Licensing Guide: October 2026](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/bade/documents/products-and-services/en-us/ai/Microsoft-Copilot-Studio-Licensing-Guide.pdf), October 2026: pack price before January 1, 2027, pre-purchase tiers, Agent Pre-Purchase Plan, $0 user license, Author role, harnesses, change log
- Microsoft, [Copilot Credits Guide: October 2026](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/bade/documents/products-and-services/en-us/ai/Copilot-Credits-Guide.pdf), October 2026 (the address always serves the current edition): credits as common currency, pay-as-you-go rate, pre-purchase tiers, Work IQ not included in the license, Tools API rate, no extra charge for Work IQ inside Copilot, Code, Copilot in SharePoint, Teams Phone Agent, Copilot Managed Runtime, apps built in Cowork
- Microsoft, [Copilot Credits Guide: June 2026](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/bade/documents/products-and-services/en-us/ai/Microsoft-Copilot-Credits-Guide-June-16-2026-PUB.pdf), June 2026, cited only for facts the October 2026 edition no longer contains: no Cowork entitlement in the license, Cowork and Work IQ example credit ranges
- Microsoft Learn, [Copilot Credit P3: Microsoft Cost Management](https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/copilot-credit-p3), last updated December 16, 2026: purchases are final, expiry at end of term, EA-only purchases from January 1, 2027, no renewal for older plans
- Microsoft Copilot Blog, [Scale your agent rollout with confidence: Introducing Copilot Credit Pre-Purchase Plan](https://www.microsoft.com/en-us/copilot/blog/copilot-studio/scale-your-agent-rollout-with-confidence-introducing-copilot-credit-pre-purchase-plan/), October 27, 2025: what the Pre-Purchase Plan is
- Microsoft Copilot Blog, [Microsoft 365 Copilot Business: The future of work for small businesses](https://www.microsoft.com/en-us/copilot/blog/2025/12/02/microsoft-365-copilot-business-the-future-of-work-for-small-businesses/), December 2, 2025: $21 price
- Microsoft Copilot Blog, [Advancing Microsoft 365: New capabilities and pricing update](https://www.microsoft.com/en-us/copilot/blog/2025/12/04/advancing-microsoft-365-new-capabilities-and-pricing-update/), December 4, 2025, updated March 18, 2026: background to the July 1, 2026 prices, Copilot Chat features
- Microsoft Germany, [Microsoft 365 Enterprise plans and pricing, German page](https://www.microsoft.com/de-de/microsoft-365/enterprise/microsoft365-plans-and-pricing), read January 1, 2027: E3 €37.78, E5 €58.13, Agent 365 €13.00
- Microsoft Germany, German pages for [Business Basic (plan comparison)](https://www.microsoft.com/de-de/microsoft-365/business/microsoft-365-plans-and-pricing), [Business Standard](https://www.microsoft.com/de-de/microsoft-365/business/microsoft-365-business-standard), and [Business Premium](https://www.microsoft.com/de-de/microsoft-365/business/microsoft-365-business-premium), read January 1, 2027: €6.07, €12.13, and €19.06
- Microsoft Licensing, [Microsoft 365 Pricing and Packaging Updates](https://www.microsoft.com/en-us/licensing/news/2026-M365-Packaging-Pricing-Updates), February 16, 2026: old and new base plan prices, effective date
- Microsoft Licensing, [Microsoft 365 Packaging and Pricing Updates Public FAQ](https://www.microsoft.com/en-us/licensing/news/2026-M365-Packaging-Pricing-Updates-FAQ), March 24, 2026: Copilot excluded, E7 unchanged, prices kept until renewal
- Official Microsoft Blog, [Introducing the First Frontier Suite built on Intelligence + Trust](https://blogs.microsoft.com/blog/2026/03/09/introducing-the-first-frontier-suite-built-on-intelligence-trust/), March 9, 2026: E7 contents and price, Agent 365 at $15
- Microsoft, [Microsoft 365 E7 for Enterprise](https://www.microsoft.com/en-us/microsoft-365/enterprise/e7) and [German page](https://www.microsoft.com/de-de/microsoft-365/enterprise/e7), read January 1, 2027: $99.00 and €91.92 prices, E5 at $60.00 and €58.13, E7 without Teams at $90.45 and €84.51, metered agents footnote
- Microsoft Copilot Blog, [Copilot Cowork is now generally available](https://www.microsoft.com/en-us/copilot/blog/2026/06/16/copilot-cowork-is-now-generally-available/), June 16, 2026: general availability, credit billing, example task costs, off by default
- Microsoft Learn, [What's new in Copilot Cowork](https://learn.microsoft.com/en-us/microsoft-365/copilot/cowork/whats-new), last updated September 25, 2026: Cowork features
- Microsoft Learn, [December 2026 announcements: Partner Center](https://learn.microsoft.com/en-us/partner-center/announcements/2026-december), read January 1, 2027: capacity pack at $250 from January 1, 2027, pre-purchase plans EA-only without tiered discounts, AI Flex Plan through MCA-E, Copilot Business CSP discount until June 30, 2027, Dynamics 365 agent billing from January 4 to February 28, 2027
- Microsoft Learn, [Microsoft Agent pre-purchase plan](https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/agent-pre-purchase), last updated December 15, 2026: EA-only purchases from January 1, 2027
- Microsoft Learn, [Flex Plan overview](https://learn.microsoft.com/en-us/azure/cost-management-billing/benefits/flex-plan/flex-plan-overview), last updated December 8, 2026: commitment to a monetary amount, unused balance forfeited
- Microsoft Licensing, [Dynamics 365 agents and Copilot Credits](https://www.microsoft.com/en-us/licensing/news/d365agents-copilot-credits), December 3, 2026: credits that scale with the task, 0.1 credit per MCP tool call
- Microsoft Learn, [November 2026 announcements: Partner Center](https://learn.microsoft.com/en-us/partner-center/announcements/2026-november), read December 1, 2026: pay-as-you-go default for new CSP Copilot Business subscriptions from January to March 2027 in all markets including Germany, 4,000 credit default limit, Copilot Chat fair use limits for unlicensed users, Business Central bundles, E7 AI Activation Offer, Copilot in 30 trial until March 31, 2027
- Microsoft Copilot Blog, [Copilot at Microsoft Ignite: Expanding what's possible with intelligence built for work](https://www.microsoft.com/en-us/copilot/blog/2026/11/17/copilot-at-microsoft-ignite-expanding-whats-possible-with-intelligence-built-for-work/), November 17, 2026: status of Code, Autopilot, and Copilot Managed Runtime, Office in Copilot included in the license, Agent 365 Business Analytics
- Microsoft Learn, [October 2026 announcements: Partner Center](https://learn.microsoft.com/en-us/partner-center/announcements/2026-october), read November 1, 2026: Copilot offers without a base plan at the same price
- Microsoft Learn, [Harnesses in Copilot Studio](https://learn.microsoft.com/en-us/microsoft-copilot-studio/harnesses-overview), last updated November 13, 2026: Customer Conversation harness
- Microsoft Learn, [Manage Copilot Studio costs in the Microsoft 365 admin center](https://learn.microsoft.com/en-us/copilot/implement/usage-based-billing-manage-copilot-studio-costs), last updated November 3, 2026: opt-in move of Copilot Studio cost management
- Microsoft SharePoint Blog, [What's new in Copilot in SharePoint: October 2026](https://techcommunity.microsoft.com/blog/spblog/what%E2%80%99s-new-in-copilot-in-sharepoint-october-2026/4535423), October 1, 2026: general availability from September 30, 2026, image generation and editing, advanced autofill, and site analytics use Copilot Credits

## Changelog

| Date | Change |
|---|---|
| January 1, 2027 | Rev4. Capacity packs cost $250 per month from January 1, 2027, and pre-purchase plans are sold only through Enterprise Agreements, without the built-in tiered discounts. Added the Microsoft AI Flex Plan as a buying option. Copilot and Copilot Business appear on the pricing pages as standalone licenses. Removed the expired Copilot Business web discount and partner offers and the monthly billing prices that no longer show on the pricing pages, and added the CSP discount of up to 15% until June 30, 2027. Added Dynamics 365 agents with credits that scale with the task and MCP tool calls at 0.1 credit, and two new services on the usage-based billing list. |
| December 1, 2026 | Rev3. Rewrote past announcements as current facts and removed outdated dates and offers. Added the services that joined usage-based billing in November. Partner (CSP) pay-as-you-go default for new Copilot Business licenses moved from December 1, 2026, to January to March 2027, now in all markets including Germany. Added the Ignite news: Copilot Managed Runtime generally available, Code general availability in the coming weeks, Autopilot rolling out to Frontier, Office in Copilot included in the license, and Agent 365 Cost Management and Business Analytics. Added the Copilot Chat fair use limits for unlicensed users, the Business Central bundles that need no base plan, the E7 AI Activation Offer, the Copilot in 30 trial extension, and the Microsoft AI Flex Plan. |
| November 3, 2026 | Rev2. Made the opening heading and the base plan heading general and dropped the part numbers. Added Code, Teams Phone Agent, Copilot Managed Runtime, apps built in Cowork, and the split between included and billed Copilot in SharePoint tasks, all from the October 2026 Copilot Credits Guide. Added the €27.30 monthly euro price, E7 without Teams, and the pack price now shown in both Copilot Studio FAQs. Cowork, Autopilot, and the Work IQ API are now labeled "Usage-based" on the pricing page. Added the December 1, 2026 change that lets new customers buy Copilot without a base plan, two partner offers, the Customer Conversation harness, and the opt-in Copilot Studio cost management in the Microsoft 365 admin center. Moved the main Credits Guide source to the October 2026 edition. |
