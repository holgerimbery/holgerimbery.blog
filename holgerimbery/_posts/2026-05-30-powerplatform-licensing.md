---
layout: post
title: Understanding Microsoft Power Platform Licensing Rev.9
description: A practitioner's reference for Power Platform core, Copilot Studio, Dataverse, Dynamics 365 Contact Center, and Dynamics 365 Customer Service.
date: 2027-01-01
author: admin
slug: powerplatform-licensing
canonical_url: https://holgerimbery.blog/powerplatform-licensing
image: https://raw.githubusercontent.com/holgerimbery/holgerimbery.blog/main/holgerimbery/images/2026/05/andre-taissin-5OUMf1Mr5pU-unsplash.jpg
image_caption: Photo by <a href="https://unsplash.com/@andretaissin?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText">Andre Taissin</a> on <a href="https://unsplash.com/photos/pink-pig-coin-bank-on-brown-wooden-table-5OUMf1Mr5pU?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText">Unsplash</a>
"\r": null
tags:
  - agents
  - copilotstudio
  - dynamics365contactcenter
  - dynamics365customerservice
  - licensing
  - powerplatform
featured: true
toc: true
---



{: .q-left }
> This article is updated frequently and reflects the latest changes in Power Platform licensing, including Dataverse capacity, Copilot Studio credits, and Dynamics 365 Contact Center bundles. There is a changelog at the end of the article that tracks all updates.
  
{: .note }
**Scope.** This article covers Power Apps, Power Automate, Power Pages, Microsoft Copilot Studio, Microsoft Dataverse, Dynamics 365 Contact Center, and Dynamics 365 Customer Service. The following are deliberately out of scope and are NOT addressed: Power BI (separate Pro / PPU / Premium licensing model), Dynamics 365 Sales, Field Service, Business Central, Finance, Supply Chain Management, Project Operations, Commerce, Customer Insights – Data, Customer Insights – Journeys, Industry Clouds, and Microsoft Fabric. Government cloud SKUs (GCC, GCC High, DoD), Education (A-SKUs), and Nonprofit pricing are referenced only briefly in §6.

---

## 1. Power Platform (Core)

### 1.1 Power Apps

Power Apps in 2026 has three commercial purchase paths and one free developer path.

| SKU | List price (USD) | Entitlement |
|-----|------------------|-------------|
| **Power Apps Premium** (per user) | **$22 / user / month** (was $20 until December 31, 2026) | Unlimited custom canvas + model-driven apps and Power Pages portals (run-time). Includes Premium connectors, custom connectors, on-prem data gateway, and **250 MB Dataverse database + 2 GB Dataverse file accrued capacity per user**, as shown on the live Power Apps pricing page and in the December 2026 Power Platform Licensing Guide (Accrued column). The 20 GB figure sometimes quoted is the tenant-wide **default**, not per-user accrual — see §3.1–§3.2. Per the December 2026 guide, running apps built in Copilot Studio and Copilot Cowork in the Copilot Managed Runtime host is also included, subject to Power Apps Premium request limits. Usage above those limits is billed at 0.1 Copilot Credits per API call. AI runtime (agents, Work IQ APIs) and building or updating apps in Copilot Cowork are billed separately in Copilot Credits (see §2.0). |
| **Power Apps Premium** (volume tier) | **$14 / user / month** (was $12 until December 31, 2026) | Same entitlement as Power Apps Premium, available with a **2,000-seat minimum** (live pricing page). The December 2026 Power Platform Licensing Guide words this as **2,000+ new per user licenses**. (Earlier revisions tied this tier to 2,000+ Microsoft 365 licenses, which the guide does not say.) |
| **Power Apps per App** (subscription license) | **End of Sale — January 2026** | The per-App *subscription* license is no longer sold (Power Platform Licensing Guide change log, January 2026). Existing customers may renew per Microsoft's transition terms; new per-app scenarios use the pay-as-you-go meter below. |
| **Power Apps Pay-as-you-go** | **$10 per active user per app / month** | Consumption-billed through an Azure subscription. An "active user" is any user who launches the app within a calendar month. |
| **Power Apps Developer Plan** | Free | Build/test against a personal developer environment; no production rights. The Power Platform Licensing Guide change log records the Developer Plan for Power Apps, Power Automate and Dataverse as deprecated (December 2026). The Power Apps pricing page still shows it. |

Sources: [Power Apps pricing](https://www.microsoft.com/en-us/power-platform/products/power-apps/pricing), [Power Platform Licensing Guide December 2026 (PDF)](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/bade/documents/products-and-services/en-us/bizapps/PowerPlatformLicensingGuide.pdf).

{: .important }
**Power Apps Premium price (in effect since January 1, 2027).** Power Apps Premium costs **$22 per user per month** and the 2,000-seat plan **$14 per user per month**, up from $20 and $12. The new price applies to new purchases, renewals, and co-terminations with a term that begins on or after January 1, 2027, on monthly and annual billing alike. Existing subscriptions keep the old price until the end of their term. Only these two plans changed. Other Power Platform products and the Power Apps rights included with Microsoft 365 and Dynamics 365 keep their prices and entitlements. U.S. Government increases are capped at 10% a year and phased over two years, and nonprofit and education prices move in line ([Microsoft Licensing News, September 9, 2026](https://www.microsoft.com/en-us/licensing/news/power-apps-premium-price-update)). The December 2026 Power Platform Licensing Guide still prints $20 and $12; Microsoft said the guide, the price list and the pricing page would show the new figures from January 1, 2027.

**Per-App SKU status flag (resolved).** The **Power Platform Licensing Guide change log records that the Power Apps per App *subscription* license reached End of Sale in January 2026.** What remains on the price list is the **Power Apps per app pay-as-you-go meter at $10 per active user/app/month** (an "active user" is anyone who opens the app one or more times in a calendar month). Per-app economics are therefore still available — as consumption billing, not a fixed subscription. Model role-segmented app usage on the $10 meter, and choose Power Apps Premium ($22, or $14 with a 2,000-seat minimum) when most users run most apps. The December 2026 guide still lists Power Apps Premium as the only Power Apps subscription, with the per app meter as the pay-as-you-go option.

#### Standard vs Premium connectors — the core licensing fault line

Microsoft splits its 1,500+ certified connectors into two classes, enforced both at the connection-add step and at runtime ([connector reference](https://learn.microsoft.com/en-us/connectors/connector-reference/)):

- **Standard connectors** — included with any Microsoft 365 / Office 365 commercial plan. Examples: SharePoint, Outlook 365, OneDrive for Business, Teams, Excel Online Business, Planner, Dataverse for Teams.
- **Premium connectors** — require a paid Power Apps / Power Automate license, a per-app pass, or PAYG. Examples: **SQL Server, Azure SQL, Dataverse (full), HTTP, all custom connectors, all third-party SaaS connectors** (Salesforce, SAP, Oracle, ServiceNow, Workday, Zendesk).

The moment an app or a flow touches one Premium connector, every user of that app or flow needs a Premium license. There is no "occasional use" carve-out.

#### Seeded Microsoft 365 / Office 365 entitlements

Every commercial M365 plan (Business Basic/Standard/Premium, E3, E5, F3, A3, A5, G3, G5) grants:

- **Power Apps for Office 365** — build/run canvas apps using **Standard connectors only**; no access to full Dataverse.
- **Power Automate for Office 365** — cloud flows using Standard connectors only, with **6,000 API requests per user per 24 hours** ([API request limits and allocations](https://learn.microsoft.com/en-us/power-platform/admin/api-request-limits-allocations)).

These rights specifically exclude full Dataverse, all Premium and custom connectors, the on-prem data gateway, and AI Builder.

**Microsoft 365 F-series caveat.** F1 and F3 (Frontline) plans grant *reduced* seeded Power Platform rights compared with E3/E5: F1 has effectively no app-authoring entitlement, and F3 includes canvas + Standard connectors with tighter API limits. Architects planning frontline-worker deployments cannot assume the same entitlements that appear in E-series guidance.

#### Real-world example — Premium vs per App

A 500-employee manufacturer deploys three line-of-business Power Apps (HSE incident reporting, plant visitor management, asset-walk inspection), each connecting to Dataverse and Azure SQL.

- **Premium path:** 500 × $22 = **$11,000 / month**. Every user can run all three apps and any future apps. A subscription that started before January 1, 2027 stays at 500 × $20 = $10,000 until its renewal.
- **Per app pay-as-you-go path ($10 per active user per app per month):** three apps × $10 × 500 = **$15,000 / month** if every user opens every app each month. If usage is segmented (200 users on HSE, 300 on visitor management, 100 on asset-walk), the math becomes (200 + 300 + 100) × $10 = **$6,000 / month**. (Earlier revisions used the retired $5 per app subscription.)

**Rule of thumb:** Premium wins when most users run most apps. The per app meter wins when usage is role-segmented and the user count per app is well below the total workforce.

### 1.2 Power Automate

| SKU | List price (USD) | Entitlement |
|-----|------------------|-------------|
| **Power Automate Premium** (per user) | **$15 / user / month** | Unlimited cloud flows with Premium connectors, **one attended RPA bot** (desktop flow in attended mode), Process Mining desktop app with 50 MB of process mining data storage per user (pooled up to 100 GB per tenant). Seeded AI Builder credits are no longer granted on new or renewed licenses from November 1, 2026 (see §2.2.1). 40,000 API requests / user / 24 h. |
| **Power Automate Process** (per flow / per bot) | **$150 / bot or flow / month** | One unattended RPA bot OR one cloud flow that any user in the org may trigger. Service-account license for shared automations. |
| **Power Automate Hosted Process** | **$215 / bot / month** | Microsoft-hosted Windows VM for unattended desktop flows — no on-prem machine required. Includes one Process license. |
| **Power Automate Pay-as-you-go** | **$0.60 per premium cloud flow run or attended desktop flow run; $3.00 per unattended desktop flow run or hosted RPA run** | Azure-billed, in preview per Microsoft Learn. Flows that use only Standard connectors are not charged. Suitable for low-frequency, high-variance workloads. |
| **Process Mining add-on** | **$5,000 / tenant / month** | 100 GB of process mining data stored per tenant per month. Add-on to Power Automate Premium only. Accrues 2 GB Dataverse database and 1 TB Dataverse file capacity. |

Sources: [Power Automate pricing](https://www.microsoft.com/en-us/power-platform/products/power-automate/pricing), [Power Platform Licensing Guide December 2026](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/bade/documents/products-and-services/en-us/bizapps/PowerPlatformLicensingGuide.pdf), [Pay-as-you-go meters (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/admin/pay-as-you-go-meters). The flow-run meters are still in preview, and Microsoft notes the hosted RPA price can change at general availability.

#### Real-world example — Process vs Hosted Process

A finance team runs an unattended nightly bot that reconciles bank statements with ERP entries. The bot runs on a corporate VDI that is patched weekly, resulting in 1–2 missed runs per month. Moving to **Hosted Process at $215 / bot / month** eliminates the VDI dependency and adds Microsoft-managed patching, RDP brokering, and elastic capacity. ROI breaks even at one prevented missed reconciliation per month.

### 1.3 Power Pages

Power Pages (the renamed Power Apps Portals) is licensed by **monthly active users (MAU) per site**. A MAU is a unique identity that loads any Power Pages page within a calendar month. Authenticated MAUs sign in (Entra ID, Entra External ID / B2C, Microsoft account, LinkedIn, etc.); anonymous MAUs are unauthenticated public visitors. Search-engine crawlers are not counted ([Power Pages capacity licensing](https://learn.microsoft.com/en-us/power-pages/admin/about-capacity-licensing)).

| SKU | List price (USD) | Entitlement |
|-----|------------------|-------------|
| **Authenticated Users capacity pack** | **$200 / pack / month** (Tier 1, from 1 pack); **$75** (Tier 2, from 100 packs); **$50** (Tier 3, from 1,000 packs) | 100 authenticated MAUs / site / month per pack. Accrues 2 GB Dataverse database, 16 GB file, and 1 GB log capacity per pack. Unused capacity does not carry over to the next month. |
| **Anonymous Users capacity pack** | **$75 / pack / month** (Tier 1, from 1 pack); **$37.50** (Tier 2, from 20 packs); **$25** (Tier 3, from 200 packs) | 500 anonymous MAUs / site / month per pack. Accrues 500 MB Dataverse database, 4 GB file, and 250 MB log capacity per pack. Unused capacity does not carry over to the next month. |
| **Power Pages PAYG** | **$4 / authenticated MAU / site; $0.30 / anonymous MAU / site** | Azure-billed; no monthly minimum. Capacity packs cannot be used in a pay-as-you-go environment. |

Sources: [Power Pages pricing](https://www.microsoft.com/en-us/power-platform/products/power-pages/pricing), [Power Platform Licensing Guide December 2026 (PDF)](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/bade/documents/products-and-services/en-us/bizapps/PowerPlatformLicensingGuide.pdf) (volume tiers and capacity accrual), [Pay-as-you-go meters (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/admin/pay-as-you-go-meters).

#### Real-world example — Power Pages MAU math

A municipality launches a citizen-permit portal expected to draw **8,000 anonymous monthly active users** (unique visitors who load any page in the month) and **2,400 authenticated MAUs** (unique citizens who sign in to file a permit application).

- Capacity packs: 16 × Anonymous (16 × 500 = 8,000 anon MAU, $75 × 16 = $1,200) + 24 × Authenticated (24 × 100 = 2,400 auth MAU, $200 × 24 = $4,800) = **$6,000 / month**. Both pack counts sit below the Tier 2 thresholds, so Tier 1 prices apply.
- PAYG: 8,000 × $0.30 + 2,400 × $4 = **$12,000 / month**.

Capacity packs win at steady volumes; PAYG wins for unpredictable spikes. Note that an authenticated MAU is a *unique signed-in identity per month*, not a session or a page view — repeat visits by the same citizen do not increment the count.

### 1.4 Tenant environment and API entitlements

- **Default environment.** Each tenant receives one default environment provisioned with **3 GB Dataverse database, 3 GB file, and 1 GB log** capacity ([Dataverse capacity storage](https://learn.microsoft.com/en-us/power-platform/admin/capacity-storage)). Production and sandbox environments draw from the tenant Dataverse pool. No hard cap on environment count, but each consumes from the shared pool ([environments overview](https://learn.microsoft.com/en-us/power-platform/admin/environments-overview)).
- **Developer environment.** Every user with any seeded or paid license automatically receives a personal developer environment.
- **API request entitlements** (per user per 24h, with overage pooled at tenant level): Premium Power Apps / Premium Power Automate / D365 Enterprise users get **40,000 requests / user / 24 h**; per-App users get **6,000**; Microsoft 365–seeded users get **6,000 / user / 24 h** for Standard-connector usage. Excess returns HTTP 429 but does not auto-bill. The **Power Platform Requests add-on** adds another 50,000 requests per 24 hours. Microsoft's allocations page says it can't currently be assigned to individual users or flows, and it does not state a price ([API request limits and allocations](https://learn.microsoft.com/en-us/power-platform/admin/api-request-limits-allocations)). Apps built in Copilot Cowork count toward the 40,000 Power Apps Premium limit.

**When the Requests add-on actually matters.** High-volume Power Automate scenarios are typically triggered by child-flow fan-out patterns, integration flows polling HTTP endpoints on a short cadence, large-scale Dataverse data movement, and any flow making many connector calls per run. If your monitoring shows users approaching the daily cap or HTTP 429s in the flow run history, the add-on is the supported answer.

### 1.5 Managed Environments and Governance Licensing

**Managed Environments** is Microsoft's governance overlay for Power Platform environments — it surfaces DLP enforcement, sharing limits, weekly digests, Power Platform Pipelines, solution checker enforcement, and "Maker welcome content." Managed Environments has **no separate SKU price**, but it gates feature access by *user-license type*. The December 2026 Power Platform Licensing Guide lists the licenses and meters that include it: **Power Apps Premium**; **Power Automate Premium, Process, Hosted Process, per user and per flow**; **Power Pages** licenses; the **Copilot Studio tenant license**; **Dynamics 365 Premium, Enterprise, Team Members, Customer Insights and Contact Center** licenses; the **Power Apps per app, Power Pages and Copilot Studio pay-as-you-go meters**; and **Microsoft Copilot** for Copilot Studio features. Once an environment is managed, all active use needs one of these. Use rights that come with Dynamics 365 or Microsoft 365 licenses do not count, and the Power Apps per app and Power Pages meters cover only their own workloads, so flows still need standalone Power Automate licenses ([about Managed Environments](https://learn.microsoft.com/en-us/power-platform/admin/managed-environment-overview)).

The practical consequence: a tenant that adopted Managed Environments for governance reasons cannot mix-and-match M365-seeded users into the same environment. This is the most common reason a sizing exercise sized for "Premium for makers, M365 seeded for everyone else" needs to be re-priced upward.

### 1.6 Trial, Developer, and non-production licenses

- **30-day trials** are available for Power Apps Premium and Power Automate Premium. Trials convert to paid via the Microsoft 365 admin center or your CSP / EA channel.
- **Power Apps Developer Plan** (free) replaced the retired Power Apps Community Plan. It provides a personal developer environment for build/test, with **no production rights and no commercial use** ([Developer Plan](https://powerapps.microsoft.com/en-us/developerplan/)). The Power Platform Licensing Guide change log records the Developer Plan for Power Apps, Power Automate and Dataverse as deprecated in December 2026. The pricing page still advertises it, so I treat it as a plan on its way out and do not build new practices on it.
- **Dynamics 365 30-day trials** are available for each base SKU. Customer Service Premium and Contact Center trials are tenant-bound; voice channel usage during trial incurs ACS pass-through charges if a phone number is provisioned.

---

## 2. Microsoft Copilot Studio

Copilot Studio is licensed by **Copilot Credit consumption**, which replaced the legacy "message" terminology on September 1, 2025. Credits pool at the tenant level and are consumed FIFO across **all Copilot Studio agents, all environments, and bundled Dynamics 365 AI agents**. Microsoft documentation consistently references the Contact Center and Customer Service AI agents (Customer Intent, Customer Knowledge, Quality Evaluation) as drawing from the same credit pool. Dynamics 365 Sales agents draw on Copilot Credits too; per the December 2026 Dynamics 365 Licensing Guide, Sales Premium includes 1,000 Copilot Credits per user per month for Dynamics 365 agents and tools.

### 2.0 Build harnesses and apps (December 2026 guide)

The December 2026 Copilot Studio Licensing Guide still describes **three "harnesses"**. A harness is the software scaffolding an agent uses to plan, reason, keep context, and call tools. The line-up changed since the last revision. The GitHub Copilot harness is now called the **Microsoft Copilot harness** (November 2026), and the **Customer conversation harness** (added in October 2026) takes the third slot. Copilot Chat agents, which extend Microsoft Copilot with company knowledge, are now described separately rather than as a harness. The harness a maker picks decides **when** Copilot Credits are consumed:

| Harness | What it's for | Credit consumption |
|---------|---------------|--------------------|
| **Microsoft Copilot harness** (formerly GitHub Copilot harness) | Agents and workflows that automate end-to-end business processes; **the only harness that builds apps in Copilot Studio** | Consumes Copilot Credits at **both creation and runtime** (app authoring billed by complexity and amount of generation and iteration) |
| **Customer conversation harness** | Customer-facing agents that answer questions, complete tasks, and give support across voice and chat | Consumes Copilot Credits at **runtime** |
| **Standard harness** | Rule-based conversational agents with predefined topics and flows | Consumes Copilot Credits based on the features used (rates in §2.2); LLM-powered maker features also consume credits |

Manual, non-LLM configuration does **not** consume credits; natural-language authoring, evaluation, and preview do. For Microsoft 365 Copilot USL holders, employee-facing (B2E) runtime of **Standard** harness agents in Microsoft channels falls under fair-usage limits instead of credits. The **Microsoft Copilot** and **Customer conversation** harnesses require Copilot Credits at runtime in every case. (Source: Copilot Studio Licensing Guide, December 2026.)

{: .note }
**Apps in Copilot Studio are generally available (November 2026).** Makers build **apps** (not only agents) in Copilot Studio with the **Microsoft Copilot harness** and publish them to the **Copilot Managed Runtime host**, a Microsoft-managed, Entra-authenticated runtime for deploying, running, monitoring, and managing apps. Both reached general availability in November 2026. App authoring is billed in **Copilot Credits** by app complexity and the amount of generation and iteration. Hosting, runtime, and management are billed in Copilot Credits and measured through API calls. **Running these apps is included for users with a Power Apps Premium USL**, subject to Power Apps Premium request limits. The December 2026 Power Platform Licensing Guide prices usage above those limits at **0.1 Copilot Credits per API call**. AI-powered runtime (agents, Work IQ APIs) consumes Copilot Credits separately. Two more November 2026 additions sit in the Power Platform guide: apps on the Copilot Managed Runtime can use **Microsoft Fabric** as their data backend, billed in Copilot Credits, and **agentic authoring** (building or updating Power Apps in Copilot Cowork) is **not included in Power Apps licenses** and is billed in Copilot Credits.

{: .note }
**Business Application tools, including MCP, are generally available (November 2026).** Business Application tools across Dynamics 365, Power Platform, and Dataverse give Microsoft Copilot and agents shared context on business data. They can be exposed through Work IQ APIs or MCP servers. Their usage consumes Copilot Credits, and users still need the right Dynamics 365 or Power Platform license for the underlying data (Power Platform Licensing Guide December 2026; Copilot Studio Licensing Guide December 2026).

### 2.1 Commercial models

The December 2026 guide defines **five purchasing options** for Copilot Credits, plus the included Microsoft 365 Copilot path. Since **January 1, 2027** the capacity pack costs **$250** per month (it was $200), the Copilot Credit Pre-Purchase Plan tier discounts no longer apply, and new Microsoft Agent Pre-Purchase Plans are sold only through an Enterprise Agreement. *(Terminology note: the guide reflects Microsoft's August 2026 rebrand of "Microsoft 365 Copilot" to "**Microsoft Copilot**" — the $30/user/month license and its use rights are unchanged; this article keeps the familiar "Microsoft 365 Copilot" name alongside the new one.)*

| Purchasing construct | List price (USD) | How it works |
|----------------------|------------------|--------------|
| **1. Pay-as-you-go Copilot Credit** (Azure-billed meter) | **$0.01 / Copilot Credit** | Post-pay for the exact credits agents and flows consume in a billing month; no upfront commitment. Decrements the Microsoft Azure Consumption Commitment (MACC); not Azure-prepayment eligible. |
| **2. AI Flex Plan** (new in the December 2026 guide) | Single monetary commitment | One-year or three-year term, paid upfront or monthly, through the Microsoft Customer Agreement for Enterprise (MCA-E). Covers Copilot Credit usage plus Microsoft Foundry, GitHub AI, and Security Copilot usage. |
| **3. Copilot Credit Pre-Purchase Plan (P3)** | No tier discount since January 1, 2027 (the tiers below applied until December 31, 2026) | One-year pay-upfront pool of Copilot Credits that auto-decrements; overage rolls to PAYG or an added pool. Unused credits expire at the end of the annual term. |
| **4. Microsoft Agent Pre-Purchase Plan (P3)** | Tiered discount (see tiers below) | One-year pay-upfront pool priced in **Agent Commit Units (ACUs)** that covers eligible usage across **Copilot Studio *and* Microsoft Foundry**. **1 ACU = $1 = 100 Copilot Credits.** Per environment via billing plan; unused ACUs do not roll over. Since January 1, 2027 new purchases are available only through eligible Enterprise Agreements (EA). MCA-E, CSP and direct online purchases are no longer available. Plans bought on or after January 1, 2027 can be renewed, plans bought before that date cannot, and existing balances stay usable until the plan expires (Microsoft Learn). |
| **5. Copilot Studio capacity pack** (subscription license) | **$250 / pack / month, billed annually = 25,000 Copilot Credits** ($0.01 / credit; $200 until December 31, 2026) | Per-tenant subscription; buy packs for expected monthly volume. Unused credits do not roll over month to month. Each builder also needs a **Copilot Studio User License ($0)**. |
| **M365 Copilot included usage** (not a purchase) | No charge for licensed M365 Copilot users | B2E runtime of Standard harness agents in Microsoft channels is included in the $30/user/month M365 Copilot USL when the agent runs under the licensed user's identity; no tenant credits drawn. This does not apply to Microsoft Copilot harness agents or to Computer-Using Agent usage. |

**Copilot Credit Pre-Purchase Plan (P3) tiers** (one-year, pay-upfront; the December 2026 guide states these discounts no longer apply from January 1, 2027, so the table shows what applied until then):

| Tier | Copilot Credits | Discount |
|------|-----------------|----------|
| 1 | 300,000 | 5% |
| 2 | 1,500,000 | 6% |
| 3 | 3,000,000 | 7% |
| 4 | 15,000,000 | 8% |
| 5 | 30,000,000 | 10% |
| 6 | 75,000,000 | 12% |
| 7 | 150,000,000 | 14% |
| 8 | 225,000,000 | 17% |
| 9 | 300,000,000 | 20% |

**Microsoft Agent Pre-Purchase Plan (P3) tiers** (one-year, pay-upfront; priced in ACUs, 1 ACU = $1 = 100 Copilot Credits; EA only for new purchases since January 1, 2027):

| Tier | Agent Commit Units (ACUs) | Discount |
|------|---------------------------|----------|
| 1 | 20,000 | 5% |
| 2 | 100,000 | 10% |
| 3 | 500,000 | 15% |

Sources: Microsoft Copilot Studio Licensing Guide, December 2026; [Copilot Studio pricing](https://www.microsoft.com/en-us/copilot/pricing/copilot-studio); [Microsoft Agent Prepurchase Plan (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/agent-pre-purchase); [Copilot Credits pre-purchase](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-pre-purchase-pricing); [M365 Copilot included entitlement](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-licensing-microsoft-copilot-included).

### 2.2 Copilot Credit billing rates

Per Microsoft's [Billing rates and management](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management) page (last updated November 24, 2026), which the Copilot Studio Licensing Guide points to for Standard harness agents:

| Feature | Copilot Credits |
|---------|-----------------|
| **Classic answer** (manually authored response, no LLM) | **1** |
| **Generative answer** (RAG over knowledge sources) | **2** |
| **Agent action** (triggers, deep reasoning, topic transitions; Computer-Using Agents are billed at this rate too) | **5** |
| **Tenant graph grounding for messages** | **10** |
| **Agent flow actions** (per 100 actions) | **13** |
| **Text and generative AI tools, basic** | **0.1** per 1,000 tokens |
| **Text and generative AI tools, standard** | **1.5** per 1,000 tokens |
| **Text and generative AI tools, premium** (includes reasoning models) | **10** per 1,000 tokens |
| **Content processing tools** | **8** per page |

Voice is billed per minute by tier, and the core agent activity during the call (classic answers, generative answers, agent actions) is included in the voice rate:

| Voice tier | Copilot Credits per minute |
|------------|----------------------------|
| **Classic Voice** (classic orchestration) | **10** |
| **GenAI Voice** | **35** |
| **Premium GenAI Voice** | **75** |

Two changes from earlier revisions of this table: voice is no longer a single 13-credit rate (13 is the agent flow rate per 100 actions), and there is no separate 25-credit "autonomous action" line. An event-triggered agent is billed through the same features, mainly agent actions at 5 credits. When a reasoning model orchestrates the agent, Microsoft adds the premium tools rate (10 credits per 1,000 billed tokens) on top of the feature rate. Agents on the Microsoft Copilot harness are billed through usage-based billing, not this table.

**Capacity pooling.** All credits pool at the tenant level. Overage on the Pre-Purchase Plan rolls onto PAYG automatically unless the admin disables overflow. Prepaid capacity is enforced at 125% of the purchased amount unless the environment bills overage to a pay-as-you-go plan.

### 2.2.1 AI Builder — current state and sunset

AI Builder capacity add-ons reached **End of Sale in November 2025** per the Power Platform Licensing Guide change log. The second milestone has now arrived: **starting November 1, 2026, no new or renewed Power Platform or Dynamics 365 licenses receive seeded AI Builder credits** (Microsoft Learn, AI Builder licensing overview). Existing add-on customers keep their add-on credits and can still renew them. Seeded credits on agreements that started before November 1, 2025 are honored through the end of that agreement term. AI Builder serves form processing / document automation, prediction models, sentiment analysis, and category classification scenarios, distinct from Copilot Studio agent invocations. The features keep working: in Power Apps and Power Automate they use any remaining AI Builder credits first and then Copilot Credits; in Copilot Studio they consume Copilot Credits.

**From November 1, 2026:** plan new AI Builder workloads on Copilot Credits. Tenants that still hold add-on or term-protected seeded AI Builder credits draw those first, so size Copilot Credit capacity for the fallback once they run out. AI Builder capacity add-ons reached end of life on November 1, 2026 ([Copilot Studio Licensing Guide December 2026 (PDF)](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/bade/documents/products-and-services/en-us/ai/MicrosoftCopilotStudioLicensingGuide.pdf); [End of AI Builder credits (Microsoft Learn)](https://learn.microsoft.com/en-us/ai-builder/endofaibcredits)).

### 2.3 What's included with Microsoft 365 Copilot vs what requires Copilot Studio

There are **three distinct user-license states** that affect how a Copilot Studio agent is billed:

| Capability | M365 Copilot ($30 / user / month) | M365 Copilot Chat (free tier) | Copilot Studio (credits) |
|-----------|-----------------------------------|-------------------------------|--------------------------|
| Out-of-box Copilot Chat in Word/Excel/PowerPoint/Outlook/Teams | Included | Limited (web grounding only; no tenant data) | n/a |
| Microsoft Graph grounding for the *user's own* M365 content | Included | Not included | n/a |
| Invoking a custom agent published in M365 Copilot / Teams (B2E) | **Zero-rated** (no tenant credits drawn) | **Metered to tenant Copilot Credits** | n/a |
| Building a custom agent in Copilot Studio | Not included | Not included | Required |
| Publishing a custom agent to a custom channel (web embed, Direct Line, WhatsApp, Slack, etc.) | Not included | Not included | Required — credits consumed |
| Anonymous public web chat (B2C) | Not included | Not included | Required — credits consumed regardless of user M365 Copilot status |

{: .important }
**The free-tier surprise.** A tenant that rolls out Microsoft 365 Copilot Chat broadly without buying the $30 M365 Copilot license will see agent invocations from those users **draw against tenant Copilot Credits** rather than being zero-rated. The economics flip at the M365 Copilot license boundary, not at the Copilot Chat boundary. Plan B2E credit budgets accordingly.

{: .note }
**Not everything is included.** A Copilot Studio agent's use of **Work IQ APIs is not included** in the Microsoft Copilot license and consumes Copilot Credits even in otherwise-included B2E scenarios (a July 2026 change, still in the December 2026 guide). The billing-rates page adds that the "No charge" inclusion does not apply to agents on the Microsoft Copilot harness, and that Computer-Using Agent usage is not included either.

### 2.4 Role-specific Copilots — Sales and Service

Microsoft 365 Copilot for Sales and Microsoft 365 Copilot for Service used to be sold as separate per-user add-ons. They overlaid Microsoft 365 Copilot with CRM context in Outlook and Teams, for Dynamics 365 Sales or Salesforce on the sales side, and for Dynamics 365 Customer Service or ServiceNow on the service side.

The Dynamics 365 Licensing Guide change log records both as **removed as separate offers and "now included in Microsoft 365 Copilot"** (October 2025). I no longer plan a separate seat for them. A user with a Microsoft 365 Copilot license gets these role experiences, and they do not draw on the tenant Copilot Credit pool. The Dynamics 365 agents (§4.3, §5.1) are a different thing and do consume Copilot Credits.

### 2.5 Real-world example — Pre-Purchase vs PAYG break-even

A retail customer expects 50,000 generative answers and 5,000 agent actions per month.

- Credits required: 50,000 × 2 + 5,000 × 5 = **125,000 credits / month**.
- PAYG cost: 125,000 × $0.01 = **$1,250 / month**.
- Capacity packs: 5 × $250 = **$1,250 / month** for 125,000 credits (5 × 25,000), the same as PAYG ($0.01 / credit). Until December 31, 2026 the same five packs cost $1,000 ($0.008 / credit).

**Rule of thumb:** At $250 the capacity pack costs the same per credit as PAYG. The pack buys a predictable monthly bill, but unused credits expire each month, so PAYG is the better fit whenever volume moves from month to month. The tiered discounts on the **Copilot Credit Pre-Purchase Plan (P3)** no longer apply. For new multi-year AI commitments under MCA-E, Microsoft points to the **AI Flex Plan**. The **Microsoft Agent Pre-Purchase Plan (P3)** is now the EA route when one up-front commitment must also cover Microsoft Foundry usage.

---

## 3. Microsoft Dataverse

Dataverse is the relational data backbone behind model-driven Power Apps and Dynamics 365. It is licensed as a **shared, tenant-level capacity pool** measured in three buckets — **Database** (relational rows), **File** (attachments / images / blobs), and **Log** (audit trail). Every Power Apps / Power Automate / Dynamics 365 license contributes per-user accrued capacity to the same shared pool, on top of a one-time tenant default.

### 3.1 Default tenant entitlement

The first eligible subscription provisioned in a tenant grants a **one-time tenant-level default**. The **December 2026 Power Platform Licensing Guide** puts the Power Apps Premium **File default at 20 GB and the Log default at 2 GB**. For the **Database default** the guide is still internally inconsistent: its worked example uses **10 GB** while its capacity table lists **20 GB** (these tenant defaults were raised in November 2025). This is not per subscription. Purchasing a second Power Apps Premium or Dynamics 365 SKU does NOT double the default. The per-environment default (3 GB DB / 3 GB File / 1 GB Log for the default environment) is separate ([Dataverse capacity storage](https://learn.microsoft.com/en-us/power-platform/admin/capacity-storage)). The **December 2026 Copilot Studio Licensing Guide** states a **Dataverse-for-Copilot-Studio default of 15 GB Database / 20 GB File / 2 GB Log** per tenant (the Database default rose from 5 GB to 15 GB in December 2025). That is the entitlement a tenant's first Copilot Studio, Power Apps, Power Automate, Power Pages or select Dynamics 365 subscription unlocks. Do not confuse it with the general Power Platform tenant default above. Power Pages capacity packs carry their own tenant default in the December 2026 Power Platform guide (15 GB Database / 2 GB Log), and Dynamics 365 CRM apps carry theirs in the Dynamics 365 guide (30 GB Database / 40 GB File / 2 GB Log, see §3.5).

### 3.2 Per-license accrued capacity

Dataverse capacity has two distinct dimensions that are easy to confuse: a **one-time tenant Default** (raised in November 2025) and **per-user Accrued** capacity (added for each license). The December 2026 Power Platform Licensing Guide lists them in separate columns, and its per-user numbers agree with the live pricing pages. The table below shows the **per-user accrued** values; the tenant default is covered in §3.1.

| License | DB accrued | File accrued | Source |
|---------|------------|--------------|--------|
| Power Apps Premium | 250 MB / user | 2 GB / user | Live pricing page and December 2026 PPLG (Accrued column). The 20 GB sometimes cited is the tenant-wide **Default**, not per-user accrual (see §3.1). |
| Power Apps per App pass (end of sale) | 50 MB / user / pass | 400 MB / user / pass | April 2026 PPLG. Pay-as-you-go environments instead get 1 GB Database and 1 GB File per environment. |
| Power Automate Premium | 250 MB / user | 2 GB / user | Live pricing page and December 2026 PPLG. |
| Power Automate Process / Hosted Process | 50 MB / flow or bot | 200 MB / flow or bot | Live pricing page and December 2026 PPLG. |
| Power Automate Process Mining add-on | 2 GB / license | 1 TB / license | Live pricing page and December 2026 PPLG. |
| Power Pages Authenticated Users capacity pack | 2 GB / pack | 16 GB / pack | Live pricing page and December 2026 PPLG (plus 1 GB Log / pack). |
| Power Pages Anonymous Users capacity pack | 500 MB / pack | 4 GB / pack | Live pricing page and December 2026 PPLG (plus 250 MB Log / pack). |
| Dynamics 365 Customer Service Enterprise, Contact Center Digital | 250 MB / user | 2 GB / user | December 2026 Dynamics 365 Licensing Guide, on top of the 30 GB / 40 GB / 2 GB CRM tenant default. |
| Dynamics 365 Contact Center, Contact Center Voice, Customer Service Premium | 250 MB / user | 35 GB / user | December 2026 Dynamics 365 Licensing Guide (the larger File accrual covers call recordings). |
| Dynamics 365 Customer Service Professional | none listed | none listed | December 2026 Dynamics 365 Licensing Guide shows only the 30 GB / 40 GB / 2 GB tenant default. |
| Dynamics 365 Business Central Essentials / Premium | 3 GB / 5 GB per user | n/a | December 2026 Dynamics 365 Licensing Guide. These are **Business Central Database** figures on top of an 80 GB tenant default, not Dataverse. |

Sources: [Power Apps pricing](https://www.microsoft.com/en-us/power-platform/products/power-apps/pricing); [Power Automate pricing](https://www.microsoft.com/en-us/power-platform/products/power-automate/pricing); [Power Platform Licensing Guide December 2026 (PDF)](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/bade/documents/products-and-services/en-us/bizapps/PowerPlatformLicensingGuide.pdf); [Dynamics 365 Licensing Guide December 2026 (PDF)](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/bade/documents/products-and-services/en-us/bizapps/Dynamics365LicensingGuide.pdf); [Dynamics 365 Licensing Deck March 2026 (PDF)](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/bade/documents/products-and-services/en-us/bizapps/Dynamics-365-Licensing-Deck-March-2026-PUB.pdf).

{: .important }
**Default vs per-user accrual.** The December 2026 Power Platform Licensing Guide shows Power Apps Premium accruing **250 MB DB + 2 GB File per user**, the same as the pricing page. The larger numbers that circulated (e.g., 20 GB) are the **one-time tenant Database default**, not a per-user accrual, and must not be multiplied per user. The December 2026 Dynamics 365 Licensing Guide follows the same pattern: a one-time 30 GB Database / 40 GB File CRM tenant default plus a small per-seat accrual (§3.5).

### 3.3 Capacity add-ons

**Subscription capacity add-ons** (billed annually; per the December 2026 Power Platform and Copilot Studio Licensing Guides):

| Add-on | Minimum quantity | List price (USD) |
|--------|------------------|------------------|
| Dataverse Database capacity | 1 GB | **$40 / GB / month** |
| Dataverse Database capacity **Tier 2** | 1,000 GB | **$30 / GB / month** |
| Dataverse File capacity | 1 GB | **$2 / GB / month** |
| Dataverse Log capacity | 1 GB | **$10 / GB / month** |

**Pay-as-you-go Dataverse capacity meters** (per environment, billed on consumption above a 1 GB Database + 1 GB File per-environment entitlement — no Log entitlement):

| Meter | List price (USD) |
|-------|------------------|
| Dataverse Database capacity | **$48 / GB / month** |
| Dataverse File capacity | **$2.40 / GB / month** |
| Dataverse Log capacity | **$12 / GB / month** |

Subscription capacity is purchased per tenant and allocated across environments by an admin in the Power Platform admin center; the pay-as-you-go meters bill per environment as an alternative to subscription add-ons for overages. Dataverse capacity add-ons do not apply to Dataverse-for-Teams environments.

### 3.4 Dataverse for Teams vs full Dataverse

**Dataverse for Teams** is a constrained Dataverse instance bundled with **any Microsoft 365 plan that includes Teams** (Business Basic and above, E1+, F3, A1+, G1+). It exists to make canvas Power Apps inside Teams feasible without buying Premium ([about Teams environment](https://learn.microsoft.com/en-us/power-platform/admin/about-teams-environment)).

Limits:
- **2 GB capacity per Teams environment** (auto-provisioned per Team that adds a Power App).
- Maximum **5 GB per environment after upgrade**.
- **No Premium connectors, no custom connectors, no external API integrations** outside Teams. No advanced security roles. No model-driven apps.

An admin can **upgrade a Dataverse-for-Teams environment to a full Dataverse production environment**, at which point Premium licensing rules apply and the per-user accrued capacity is added to the tenant pool. This is a one-way upgrade.

{: .warning }
**Dataverse for Teams is deprecated.** The Power Platform Licensing Guide change log records Dataverse for Teams as deprecated in December 2026. I no longer start new Teams-based apps on it. Existing Dataverse for Teams solutions are the candidates for an upgrade to a full Dataverse environment, with the Premium licensing that comes with it.

### 3.5 Real-world example — Dataverse capacity math

A 200-user Dynamics 365 Customer Service Enterprise tenant in 2026. Customer Service Enterprise is a Dynamics 365 **CRM** app, so per the **December 2026 Dynamics 365 Licensing Guide** it draws on the shared CRM **tenant Default of 30 GB Database / 40 GB File / 2 GB Log** (granted once) plus a **per-user accrued** increment of **250 MB Database / 2 GB File per Enterprise seat** (the same accrual pattern as Power Apps Premium). The 30 GB / 40 GB is the **tenant default, not a per-user number**, the same correction applied to Power Apps in §3.2:

- Database = 30 GB (tenant default) + 200 × 0.25 GB (accrued per seat) = **80 GB Database**
- File = 40 GB (tenant default) + 200 × 2 GB (accrued per seat) = **440 GB File**

An earlier draft of this example multiplied the **30 GB tenant default as if it were a per-user accrual**, producing a fictitious **~6,010 GB**. Database is still the pool most likely to drive overage for data-heavy CRM deployments (every record row consumes database capacity), but it accrues in **small per-seat increments on top of the one-time tenant default**, not tens of gigabytes per user. File is different for voice: Contact Center, Contact Center Voice and Customer Service Premium seats accrue **35 GB of File capacity per user** for call recordings, so the same 200 seats on Customer Service Premium would carry 40 GB + 200 × 35 GB = **7,040 GB** of File capacity. Overage is still possible where File or Log capacity is consumed disproportionately (audit-heavy compliance scenarios, high-attachment-volume case management).

---

## 4. Copilot Studio with Dynamics 365 Contact Center

In 2024, Microsoft repositioned the omnichannel pieces of Customer Service as a **CRM-agnostic Contact Center as a Service** offering. The strategic intent: sell a "Copilot-first" CCaaS to organizations whose system of record is Salesforce, ServiceNow, Zendesk, or anything else — not just Dynamics 365.

### 4.1 Dynamics 365 Contact Center SKUs

| SKU | List price (USD) | Entitlement |
|-----|------------------|-------------|
| **Dynamics 365 Contact Center** (full) | **$110 / user / month** | Digital + voice channels, unified routing, Copilot in service representative desktop, integrations with Salesforce / Dynamics 365 / ServiceNow / Zendesk. **AI agents** (Customer Intent, Customer Knowledge, Quality Evaluation) **require Copilot Credits sold separately**. |
| **Dynamics 365 Contact Center Digital** | **$95 / user / month** | Digital messaging and chat channels only; no voice. |
| **Dynamics 365 Contact Center Voice** | **$95 / user / month** | Native voice channel only; no digital messaging. |
| **Promotional discount** *(expired June 30, 2026)* | **40% off, Oct 1, 2025 → Jun 30, 2026, window has closed** | EA / CSP only; was not stackable. The Contact Center pricing page shows no promotion. |

Source: [Contact Center pricing](https://www.microsoft.com/en-us/dynamics-365/products/contact-center/pricing).

The Contact Center pricing page also notes discount pricing when Contact Center is purchased with Customer Service Enterprise licenses; the discounted price is not published.

**Capacity entitlements** (per the December 2026 Dynamics 365 Licensing Guide):

- **Unified routing:** 50 record routes per user per month on all three Contact Center SKUs. Chats, calls, and text messages do not count as record routes. A Unified Routing add-on adds 10,000 record routes per tenant per month.
- **Voice (Contact Center Voice and full Contact Center):** 2,000 Intelligent Voicebot (IVR) minutes per user per month for a conversational IVR bot built in Copilot Studio, and 6,000 Call Intelligence minutes per user per month (transcription, sentiment analysis, AI suggestions, call insights). Add-ons of 500 minutes per tenant per month exist for each. Generative AI features in the voice bot need Copilot Credits.
- **Digital messaging:** the guide sets no per-user conversation allowance. It points to Copilot Credits for messaging capacity, and the pricing page says to buy digital messaging capacity through Copilot Studio.
- **Dataverse:** 30 GB Database / 40 GB File / 2 GB Log tenant default, plus 250 MB Database per user and 2 GB (Digital) or 35 GB (Voice and full Contact Center) File per user.

Telephony usage is billed separately through Azure Communication Services (ACS).

### 4.2 Voice channel — Azure Communication Services pass-through

Voice is built on **Azure Communication Services**. Phone-number rental and per-minute usage charges are **NOT included** in the Contact Center subscription — they are billed separately through an Azure subscription.

| Voice meter | Rate (USD) |
|-------------|------------|
| PSTN inbound (US toll-free) | **$0.022 / min** |
| PSTN inbound (US local number) | **$0.0085 / min** |
| PSTN outbound (US) | **from $0.013 / min** |
| VOIP | **$0.004 / user minute** |
| SBC → ACS direct routing | **$0.004 / min** |
| Single-channel mixed-audio recording | **$0.002 / min** |

Phone-number leases are $1 / month (US local number) and $2 / month (US toll-free). SMS and WhatsApp messaging are metered per message under ACS pass-through. International outbound PSTN rates vary widely by destination and are listed per country on the ACS pricing page. VoIP minutes to a Copilot Studio bot are not covered by the included voice-bot minutes. Sources: [Azure Communication Services pricing](https://azure.microsoft.com/en-us/pricing/details/communication-services/), [voice channel pricing scenarios](https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/voice-channel-pricing-scenarios).

### 4.3 Where Copilot Studio meets Contact Center

When a customer interacts with an **AI agent** inside Contact Center — for example, a Customer Intent Agent that captures reason-for-contact before routing, or a Customer Knowledge Agent that drafts answers from the knowledge base — each turn consumes **Copilot Credits at the rates in §2.2** (voice agents bill per minute by voice tier: 10, 35, or 75 credits). The organization must hold Copilot Credit capacity: capacity packs, a pre-purchase plan, the AI Flex Plan, or PAYG. AI agents are NOT included in the base $110 Contact Center subscription — the official pricing page explicitly labels them "Requires Copilot Credits (sold separately)." **Exception (added July 2026):** the Customer Service pricing page shows **Customer Service Premium** with *included* base Copilot Credit capacity for these agents (footnote: "Base Copilot Credit capacity included in Dynamics 365 Customer Service Premium"). The December 2026 Dynamics 365 Licensing Guide puts this at **1,000 Copilot Credits per user per month**, for Dynamics 365 agents and tools or for custom agents that connect to Dynamics 365 MCP servers. A Premium seat therefore carries a credit allotment that a standalone Contact Center seat does not. Heavier usage still consumes additional credits.

This is the single most-misunderstood line in the entire Dynamics 365 portfolio. Buying Contact Center alone gives you the orchestration runtime — channel ingress, routing, the agent desktop, and reporting. It does NOT give you the AI agents the marketing material is built around. Those run on Copilot Studio credits.

### 4.4 Unified routing

Unified routing — skill-based, attribute-based, and longest-idle distribution across voice, chat, email, and social channels — is included with **Contact Center, Contact Center Digital, Contact Center Voice, Customer Service Enterprise, and Customer Service Premium**. It is **NOT included with Customer Service Professional**, which is the largest hidden functional gap between Professional and Enterprise.

### 4.5 Real-world example — Contact Center + ACS

A 60-seat outbound sales team uses Contact Center Voice ($95 × 60 = $5,700 / month at list price; the 40% promotion that cut this to $3,420 ended June 30, 2026) and makes 25 outbound calls per agent per day, average 4 minutes:

- Monthly outbound minutes: 60 × 25 × 4 × 21 = **126,000 min**
- ACS PSTN outbound charge: 126,000 × $0.013 = **$1,638**
- 60 toll-free DIDs at $2/each = **$120**
- **All-in: $5,700 + $1,638 + $120 = $7,458 / month**

Add a Customer Intent AI agent that captures reason-for-contact on every call (2 credits per turn, average 3 turns per call): 60 × 25 × 21 × 3 × 2 = **189,000 credits / month** = **$1,890 / month** at $0.01 per credit on pay-as-you-go. Capacity packs now cost the same per credit, but they come in whole packs of 25,000 credits: 8 packs at $250 = $2,000, with the unused remainder expiring each month. The AI agent line item is real money, so I budget for it separately.

---

## 5. Dynamics 365 Customer Service

### 5.1 Base SKUs

| SKU | List price (USD) | Entitlement |
|-----|------------------|-------------|
| **Customer Service Professional** | **$50 / user / month** | Case management, knowledge management, customer service hub UI, mobile app, M365 integration. **Limited customization:** up to 15 custom tables per application (Dynamics 365 Licensing Guide, Appendix E). **No unified routing**, no multisession workspace, no embedded intelligence. |
| **Customer Service Enterprise** | **$105 / user / month** | Everything in Professional + unified routing, multisession workspace, embedded intelligence, **Copilot in service representative desktop** (case summary, email draft, conversation summary, Q&A over knowledge), full Power Apps customization (write access to all standard/custom tables, unlimited BPFs, dashboards, forms). |
| **Customer Service Premium** | **$195 / user / month** | Customer Service Enterprise + Dynamics 365 Contact Center bundled. Saves $20 / user / month vs buying them separately ($105 + $110 = $215). Per the pricing page, Premium also includes **base Copilot Credit capacity** (1,000 Copilot Credits per user per month in the December 2026 Dynamics 365 Licensing Guide) for the bundled AI agents (Customer Intent, Customer Knowledge Management, Case Management, Quality Evaluation), which on Professional/Enterprise "require Copilot Credits (sold separately)." |
| **Premium step-up** (introduced March 2026) | No public price | Listed in the March 2026 Dynamics 365 Licensing Deck as a step-up from Customer Service Enterprise to Customer Service Premium. |

Sources: [Customer Service pricing](https://www.microsoft.com/en-us/dynamics-365/products/customer-service/pricing), [Dynamics 365 Licensing Guide December 2026 (PDF)](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/bade/documents/products-and-services/en-us/bizapps/Dynamics365LicensingGuide.pdf), [Dynamics 365 Licensing Deck March 2026 (PDF)](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/bade/documents/products-and-services/en-us/bizapps/Dynamics-365-Licensing-Deck-March-2026-PUB.pdf).

**Recent pricing changes.** Customer Service Enterprise moved from $95 to **$105 / user / month** in mid-2025; partner blogs dated 2024 still cite $95. The **40% promotional discount** that ran October 1, 2025 → June 30, 2026 applied to **Customer Service Premium**, **Dynamics 365 Contact Center**, **Contact Center Digital**, and **Contact Center Voice** SKUs only — **Customer Service Enterprise was NOT included** in the promotion. **This promotional window closed on June 30, 2026**, and Microsoft's pricing pages show no successor seat promotion ([Contact Center pricing](https://www.microsoft.com/en-us/dynamics-365/products/contact-center/pricing)). The promotion is EA / CSP only and is not stackable with other discounts.

### 5.2 Capacity entitlements per Customer Service license

- **Dataverse:** 30 GB Database / 40 GB File / 2 GB Log tenant default for CRM apps, plus per-user accrual of 250 MB Database and 2 GB File for Enterprise or 35 GB File for Premium. Professional shows no per-user accrual (December 2026 Dynamics 365 Licensing Guide).
- **Unified routing** (Enterprise and Premium): 50 records per user per month.
- **Copilot Credits:** Premium includes 1,000 Copilot Credits per user per month for Customer Service agents; Professional and Enterprise need credits bought separately.
- **API requests:** 40,000 / user / 24 h.
- **Copilot for Customer Service:** Included in Enterprise and Premium since 2024 — case summary, email draft, conversation summary, real-time agent assist, Q&A over linked knowledge sources.

### 5.3 Add-ins available to Customer Service Enterprise

The December 2026 Dynamics 365 Licensing Guide lists **Contact Center Digital, Voice, and Digital + Voice add-ons** for Customer Service Enterprise users who do not want the full Premium bundle. **They cannot be purchased on top of Customer Service Professional.** Microsoft does not publish their prices on the Customer Service pricing page or in the guide. The prices below come from a June 2024 answer by a Microsoft employee in the Dynamics community forum and from TrustRadius, and they are the basis for the comparisons in §5.4 and §5.5.

| Add-in (guide name) | Price reported in community sources (USD) | Entitlement |
|---------------------|-------------------------------------------|-------------|
| **Contact Center Digital add-on** (formerly Digital Messaging Add-in) | **$75 / user / month** | Live and persistent chat, SMS, WhatsApp, Facebook Messenger, Apple Messages for Business, LINE, WeChat, custom messaging channels. |
| **Contact Center Voice add-on** (formerly Voice Channel Add-in) | **$75 / user / month** | Native ACS-powered voice on Customer Service: inbound/outbound PSTN, IVR, call recording, transcription, sentiment analysis. ACS per-minute pass-through still applies. |
| **Contact Center Digital + Voice add-on** | **$90 / user / month** | Both of the above. |

Sources: [Dynamics 365 Licensing Guide December 2026 (PDF)](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/bade/documents/products-and-services/en-us/bizapps/Dynamics365LicensingGuide.pdf), [Microsoft Dynamics community thread, MS employee response (June 2024)](https://community.dynamics.com/forums/thread/details/?threadid=5752f6aa-042f-ef11-840a-000d3a18baa0), [TrustRadius Customer Service pricing 2026](https://www.trustradius.com/products/microsoft-dynamics-365-customer-service/pricing).

### 5.4 Customer Service Enterprise vs Contact Center vs Premium — the decision matrix

| Need | SKU | Monthly cost (200 seats; list prices, add-ons at the community-reported prices in §5.3) |
|------|-----|------------------------------------------------------------------------------------------|
| Case + knowledge management only | Customer Service Professional | $10,000 |
| Case + omnichannel digital messaging | CS Enterprise + Contact Center Digital add-on | (105+75) × 200 = **$36,000** |
| Case + voice | CS Enterprise + Contact Center Voice add-on | (105+75) × 200 = **$36,000** |
| Case + digital + voice (full omnichannel) | Customer Service Premium | 195 × 200 = **$39,000** |
| CRM-agnostic CCaaS (no D365 CRM in scope) | Dynamics 365 Contact Center | 110 × 200 = **$22,000** |
| Existing non-MS CRM + native voice + AI agents | Contact Center + Copilot Credits | 110 × 200 + credit pack = **~$22,000 + credits** |

### 5.5 Real-world example — when Premium beats Enterprise + add-ins

A 500-seat global support center needs digital messaging on day one and plans to add voice within 12 months. List-price comparison:

- Enterprise + Contact Center Digital add-on immediately: ($105 + $75) × 500 = **$90,000 / month** (Enterprise is NOT eligible for the 40% promo)
- Adding voice 12 months later (Digital + Voice add-on): ($105 + $90) × 500 = **$97,500 / month**
- Customer Service Premium from day one: $195 × 500 = **$97,500 / month**

Premium at list price matches Enterprise + combined add-in. The **decisive factor** is the promotional window. Under the **40% promo while it was active (Oct 1, 2025 → Jun 30, 2026, now expired)**:

- Customer Service Premium with promo: $195 × 0.60 × 500 = **$58,500 / month** for 500 seats
- Enterprise + Contact Center Digital add-on (no promo eligibility on either component): **$90,000 / month**

Premium under the promo was **$31,500 / month cheaper** for 500 seats than the Enterprise + add-in path while bundling the full Contact Center feature set (AI agents framework, ACS integration, unified routing, 1,000 Copilot Credits per user per month, advanced reporting). The Premium step-up listed in the March 2026 licensing deck gives Enterprise customers a path to move up later. At today's list prices, when voice is on the roadmap inside 18 months, Premium from day one costs the same as the add-on path and brings the included Copilot Credits. The 40% promo that made this especially compelling closed June 30, 2026.

---

## 6. Cross-cutting Guidance — How to Decide What to License

### 6.1 Decision principles

1. **Start with the data.** If the workload needs full Dataverse and Premium connectors, you are in Premium territory. If everything lives in SharePoint, Excel, and Teams, M365-seeded rights may be sufficient.
2. **Count the apps per user.** Power Apps Premium wins when most users run most apps; per-App wins when usage is role-segmented and you can count app users by the hundred, not the thousand.
3. **Separate the AI line item from the seat line item.** Copilot Studio credits are a separate budget. Contact Center seats do not include AI agent consumption. Customer Service Enterprise seats do not include the omnichannel add-ins.
4. **Promotions come and go, and eligibility is narrow.** The 40% discount applied to **Customer Service Premium**, **Dynamics 365 Contact Center**, **Contact Center Digital**, and **Contact Center Voice** through June 30, 2026 — **that window has now closed** (as of July 25, 2026 it is no longer shown on the pricing pages). **Customer Service Enterprise was never eligible.** If a sizing exercise is sitting on Enterprise + add-ins, model the Premium alternative explicitly before deciding.
5. **Watch the moving parts.** Copilot Credit billing rates, Copilot Studio purchasing options (the $250 capacity pack, the end of the pre-purchase tier discounts and the EA-only Agent Pre-Purchase Plan, all from January 1, 2027), the Power Apps Premium price of $22 from the same date, and Dataverse entitlements have all moved within the last 12 months. The Changelog at the end tracks them.

### 6.2 Cloud variants and regulated tenants

- **Government clouds (GCC, GCC High, DoD).** Power Platform and Dynamics 365 SKUs in US government clouds have a separate price list, separate feature-parity timeline (Copilot Studio voice and some AI agents have historically reached GCC clouds later than commercial), and constraints on which ACS regions and Azure OpenAI endpoints are available. This article's pricing is commercial-cloud-only.
- **EU Data Boundary.** Microsoft completed full inclusion of Copilot and AI services in the EU Data Boundary in early 2025; processing for tenants in scope remains in EU/EFTA data centers. Multi-geo Dataverse is available as a separate capability with its own capacity implications.
- **Sovereign and regulated EU clouds.** Specific sovereign offerings (such as the Microsoft Cloud for Sovereignty, and locally-operated partner offerings where applicable) have distinct SKU availability and price lists.

### 6.3 Education and Nonprofit

- **Education (A-SKUs).** A1, A3, and A5 plans grant seeded Power Platform rights similar in shape to E-series equivalents but with reduced commercial use scope. Dynamics 365 has dedicated Education SKUs.
- **Nonprofit.** Eligible nonprofits qualify for steep discounts on Power Apps Premium and Dynamics 365 base SKUs via the Microsoft Tech for Social Impact program. Pricing varies by entity and country — engage Microsoft Philanthropies for current quotes.

### 6.4 Common mistakes to avoid

1. **Buying Contact Center without Copilot Credits.** The AI agents in marketing material are not included in the seat price — see §4.3.
2. **Assuming Managed Environments is free.** It has no SKU price, but it gates per-user license type — see §1.5.
3. **Treating "Premium" as a single product.** Power Apps Premium ≠ Customer Service Premium ≠ Contact Center Premium (does not exist; Contact Center has three flavors instead). Always specify.
4. **Mixing M365-seeded users into a Power Apps Premium app silently.** As soon as one Premium or custom connector is added to the app, every user needs a paid license — there is no occasional-use carve-out.
5. **Forgetting that F-series ≠ E-series for Power Platform rights** — see §1.1 caveat.
6. **Assuming the 40% promo applies to Customer Service Enterprise.** It does not — see §5.1 and §6.1 step 4.

### 6.5 Negotiation levers — EA vs CSP vs MCA-E

- **Enterprise Agreement (EA).** Best for very large tenants with predictable three-year demand; gates access to certain volume discounts and gated the 40% Contact Center promotion. Since January 1, 2027 new Microsoft Agent Pre-Purchase Plans are sold only through eligible EAs. Price-protected through the EA term.
- **Cloud Solution Provider (CSP).** Most flexible for mid-market — monthly cadence, partner-managed billing, easier mid-term seat changes. CSP partners can no longer sell new Microsoft Agent Pre-Purchase Plans since January 1, 2027.
- **Microsoft Customer Agreement for Enterprise (MCA-E).** Microsoft's direct-purchase model, replacing some EA scenarios. Modern, online-managed, but coverage varies by region and SKU. Since January 1, 2027, MCA-E customers can no longer buy the Microsoft Agent Pre-Purchase Plan; the AI Flex Plan is the MCA-E route for AI commitments.

---

## 7. Conclusion

Microsoft's business-application licensing in 2026 reflects a maturing, three-pillar commercial design: **per-user subscriptions** for the seat-based products, **capacity-based consumption metering** for Dataverse and Copilot Studio Copilot Credits, and **MAU-based capacity packs** for citizen-facing Power Pages portals.

The structurally interesting shift of the last twelve months is the consolidation of Power Platform AI consumption under a single **Copilot Credit** meter (new and renewed licenses stopped receiving seeded AI Builder credits on November 1, 2026) — a strategic move toward a unified Azure-billed currency for all AI workloads. Future licensing decisions will increasingly be about *how much AI you can commit to up front* versus *flexibility to spike* (pay-as-you-go), rather than which SKU contains which feature. The January 1, 2027 changes shifted that balance: the Copilot Studio capacity pack costs $250 (the same per-credit price as pay-as-you-go), the pre-purchase tier discounts are gone, the Microsoft Agent Pre-Purchase Plan is EA only for new purchases, and the AI Flex Plan is the multi-product commitment under MCA-E. In parallel, the Power Platform Licensing Guide clarified what had looked like a pricing-page-vs-guide discrepancy: it is the **one-time tenant Dataverse default** that rose (November 2025), not per-user accrual. Power Apps Premium still accrues 250 MB DB / 2 GB File per user, and the Dynamics 365 guide follows the same pattern for CRM seats.

For the practitioner, three defaults: **Power Apps Premium for new build-outs unless app usage is clearly segmented by role; Customer Service Premium over Enterprise + add-ins for any deployment that includes both voice and digital messaging (the 40% Contact Center promo that made this especially attractive ran to June 30, 2026 and has since closed — Enterprise was never eligible); Copilot Studio pay-as-you-go as the starting point now that the $250 capacity pack costs the same per credit, with the AI Flex Plan (MCA-E) or an EA pre-purchase plan once AI spend is large and predictable.**

This article is revised on a rolling basis. The **Changelog** at the end records every license-relevant change Microsoft publishes — price adjustments, SKU additions or retirements, capacity changes, billing rate revisions — with effective date, source, and a one-line impact note.

---

## Glossary

| Term | Expansion |
|------|-----------|
| **ACS** | Azure Communication Services — Azure platform service that provides PSTN voice, SMS, chat, and email under per-meter billing. Underpins the Contact Center and Customer Service voice channels. |
| **BPF** | Business Process Flow — a guided multi-stage workflow in Dynamics 365 / Dataverse model-driven apps. |
| **B2C** | Business to Consumer — public-facing scenarios (e.g., anonymous web chat, citizen portals). |
| **B2E** | Business to Employee — internal scenarios where the user is a licensed employee of the tenant. |
| **CCaaS** | Contact Center as a Service — cloud-delivered contact center, often CRM-agnostic. |
| **CoE Starter Kit** | Center of Excellence Starter Kit — Microsoft's free governance accelerator for Power Platform tenants. |
| **CSP** | Cloud Solution Provider — Microsoft's indirect partner channel for purchasing cloud services. |
| **Dataverse** | Microsoft's relational data platform behind model-driven Power Apps and Dynamics 365. |
| **DID** | Direct Inward Dialing — a directly-dialable telephone number, usually a local geographic number. |
| **DLP** | Data Loss Prevention — Power Platform policy controls that restrict which connectors can share data. |
| **EA** | Enterprise Agreement — Microsoft's traditional 3-year volume licensing agreement. |
| **EU Data Boundary** | Microsoft commitment to process EU/EFTA customer data within EU/EFTA data centers. |
| **FIFO** | First In, First Out — credit-consumption order across a pooled allocation. |
| **GCC / GCC High / DoD** | US government cloud variants — GCC (Moderate), GCC High (IL4), DoD (IL5/IL6). |
| **IVR** | Interactive Voice Response — automated voice menu / bot at the start of a call. |
| **MAU** | Monthly Active User — a unique identity counted once per calendar month, regardless of session count. |
| **MCA-E** | Microsoft Customer Agreement for Enterprise — Microsoft's modern direct-purchase contract model. |
| **PAYG** | Pay-As-You-Go — Azure-billed consumption with no upfront commitment. |
| **PPLG** | Power Platform Licensing Guide — Microsoft's authoritative entitlement reference PDF, updated regularly. |
| **PSTN** | Public Switched Telephone Network — traditional dialed phone network. |
| **RAG** | Retrieval-Augmented Generation — pattern where an LLM is grounded on retrieved documents. |
| **RPA** | Robotic Process Automation — UI-automation of desktop and web applications (Power Automate desktop flows). |
| **SBC** | Session Border Controller — a network device that bridges enterprise voice (SIP) to a carrier. |
| **VOIP** | Voice over IP — voice traffic over the public internet rather than PSTN. |

---

## Sources (primary)

1. [Microsoft Power Platform Licensing Guide, December 2026 (PDF)](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/bade/documents/products-and-services/en-us/bizapps/PowerPlatformLicensingGuide.pdf)
2. [Microsoft Dynamics 365 Licensing Guide, December 2026 (PDF)](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/bade/documents/products-and-services/en-us/bizapps/Dynamics365LicensingGuide.pdf)
3. [Microsoft Dynamics 365 Licensing Deck — March 2026 (PDF)](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/bade/documents/products-and-services/en-us/bizapps/Dynamics-365-Licensing-Deck-March-2026-PUB.pdf)
4. [Microsoft Copilot Studio Licensing Guide, December 2026 (PDF)](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/bade/documents/products-and-services/en-us/ai/MicrosoftCopilotStudioLicensingGuide.pdf)
5. [Power Apps pricing](https://www.microsoft.com/en-us/power-platform/products/power-apps/pricing)
6. [Power Automate pricing](https://www.microsoft.com/en-us/power-platform/products/power-automate/pricing)
7. [Power Pages pricing](https://www.microsoft.com/en-us/power-platform/products/power-pages/pricing)
8. [Microsoft Copilot Studio pricing](https://www.microsoft.com/en-us/copilot/pricing/copilot-studio)
9. [Dynamics 365 Customer Service pricing](https://www.microsoft.com/en-us/dynamics-365/products/customer-service/pricing)
10. [Dynamics 365 Contact Center pricing](https://www.microsoft.com/en-us/dynamics-365/products/contact-center/pricing)
11. [Copilot Studio billing rates and management (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management)
12. [Power Platform admin licensing FAQ (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/admin/powerapps-flow-licensing-faq)
13. [Dataverse storage capacity (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/admin/capacity-storage)
14. [Power Pages capacity licensing (Microsoft Learn)](https://learn.microsoft.com/en-us/power-pages/admin/about-capacity-licensing)
15. [Voice channel pricing scenarios (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/voice-channel-pricing-scenarios)
16. [Dataverse for Teams environment (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/admin/about-teams-environment)
17. [Power Platform environments overview (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/admin/environments-overview)
18. [Power Platform API request limits and allocations (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/admin/api-request-limits-allocations)
19. [Microsoft 365 Copilot included Copilot Studio usage (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-licensing-microsoft-copilot-included)
20. [Copilot Credits Pre-Purchase Plan / PAYG (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-pre-purchase-pricing)
21. [Connector reference (Microsoft Learn)](https://learn.microsoft.com/en-us/connectors/connector-reference/)
22. [Microsoft Dynamics community — Customer Service add-in pricing (employee response, June 2024)](https://community.dynamics.com/forums/thread/details/?threadid=5752f6aa-042f-ef11-840a-000d3a18baa0)
23. [TrustRadius — Dynamics 365 Customer Service pricing (2026)](https://www.trustradius.com/products/microsoft-dynamics-365-customer-service/pricing)
24. [Microsoft Agent Prepurchase Plan — Agent Commit Units (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/agent-pre-purchase)
25. [Copilot Studio pay-as-you-go pricing (Azure)](https://azure.microsoft.com/en-us/pricing/details/copilot-studio/)
26. [New pricing for Power Apps Premium — effective January 1, 2027 (Microsoft Licensing News, September 9, 2026)](https://www.microsoft.com/en-us/licensing/news/power-apps-premium-price-update)
27. [Power Platform pay-as-you-go meters (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/admin/pay-as-you-go-meters)
28. [End of AI Builder credits (Microsoft Learn)](https://learn.microsoft.com/en-us/ai-builder/endofaibcredits)
29. [AI Builder licensing overview (Microsoft Learn)](https://learn.microsoft.com/en-us/ai-builder/administer-licensing)
30. [Azure Communication Services pricing](https://azure.microsoft.com/en-us/pricing/details/communication-services/)

---

## Changelog

**Changelog: 2027-01-01 (Revision 9, Power Platform and Dynamics 365 December 2026 guides, Copilot Studio December 2026 guide).** Changes:

- **Guide references moved to the newest editions:** Power Platform December 2026 and Dynamics 365 December 2026 (both were November 2026). Copilot Studio stays on the December 2026 edition (§1 to §5, Sources).
- **Power Apps Premium (§1.1, §6.1, §7).** The new prices are now in effect: $22 per user per month and $14 for the 2,000-seat plan, for new purchases, renewals and co-terminations from January 1, 2027. The announcement box now states the current price, and the Premium vs per app example uses $22 ($11,000 a month for 500 users).
- **Copilot Studio purchasing (§2.1, §2.5, §4.5, §6.5, §7).** The capacity pack is $250 a month ($0.01 per credit) and the Copilot Credit Pre-Purchase Plan tier discounts no longer apply. Corrected the Microsoft Agent Pre-Purchase Plan channel: new purchases are EA only (not EA and CSP), plans bought before January 1, 2027 cannot be renewed, and existing balances stay usable to the end of their term. The §2.5 example now shows packs and PAYG at $1,250 a month, and the §4.5 AI agent line shows $1,890 on PAYG or $2,000 for 8 whole packs. The practitioner defaults in the Conclusion now start from pay-as-you-go.
- **Copilot for Sales and Copilot for Service (§2.4).** Rewritten: the Dynamics 365 guide records both as included in Microsoft 365 Copilot rather than sold as separate per-user seats.
- **Managed Environments (§1.5).** The list of licenses that include Managed Environments now follows the December 2026 Power Platform guide, including the Copilot Studio tenant license, Dynamics 365 Team Members and Contact Center, the pay-as-you-go meters, and Microsoft Copilot for Copilot Studio features.
- **Smaller changes.** The Developer Plan and Dataverse for Teams deprecations are now dated December 2026, as in the guide's change log (§1.1, §1.6, §3.4). The Customer Service Premium credit note adds that the 1,000 monthly credits also cover custom agents that connect to Dynamics 365 MCP servers (§4.3). §4.3 now lists all Copilot Credit purchasing options. The Changelog keeps Revisions 9, 8 and 7.

**Changelog: 2026-12-01 (Revision 8, Power Platform and Dynamics 365 November 2026 guides, Copilot Studio December 2026 guide).** Changes:

- **Guide references moved to the newest editions:** Power Platform November 2026, Copilot Studio December 2026, Dynamics 365 November 2026. Links now point to the Microsoft-hosted PDFs of those editions (§1 to §5, Sources).
- **Copilot Studio purchasing (§2.1, §2.5, §4.5, §6, Conclusion).** The capacity pack rises from $200 to **$250 per month on January 1, 2027** (25,000 credits, so $0.01 per credit, the same as pay-as-you-go). The Copilot Credit Pre-Purchase Plan tier discounts end on that date. From the same date the Microsoft Agent Pre-Purchase Plan is EA and CSP only, without online purchase or built-in tier discounts, and MCA-E customers can no longer buy or renew it. Added the new **AI Flex Plan** (MCA-E, one or three years, covers Copilot Credits, Microsoft Foundry, GitHub AI and Security Copilot). The §2.5 example now shows $1,250 a month for packs from 2027, and the §4.5 AI agent cost becomes $1,890 either way.
- **Harnesses (§2.0, §2.1, §2.3).** The GitHub Copilot harness is now the Microsoft Copilot harness. The three harnesses are now Microsoft Copilot, Customer conversation (added October 2026, runtime billed in credits) and Standard; Copilot Chat agents are described separately. The Microsoft 365 Copilot "no charge" inclusion covers Standard harness agents only, not Microsoft Copilot harness agents or Computer-Using Agent usage.
- **Apps and Business Application tools (§1.1, §1.4, §2.0).** Apps in Copilot Studio and the Copilot Managed Runtime are generally available (November 2026). Usage above Power Apps Premium request limits costs 0.1 Copilot Credits per API call. Added Microsoft Fabric as an app data backend (billed in credits), agentic authoring in Copilot Cowork (not included in Power Apps licenses), and Business Application tools including MCP (generally available, billed in credits).
- **Billing rates (§2.2).** Rebuilt from Microsoft's current billing-rates page: added agent flow actions (13 per 100), text and generative AI tools (0.1, 1.5 and 10 per 1,000 tokens) and content processing (8 per page). Voice is now three per-minute tiers (10, 35, 75) instead of 13, and the 25-credit "autonomous action" line is removed.
- **Deprecations (§1.1, §1.6, §3.4).** The November 2026 Power Platform guide removes the Developer Plan and Dataverse for Teams and records both as deprecated.
- **Dynamics 365 capacity (§3.1, §3.2, §3.5, §4.1, §5.2).** Per-seat figures now come from the November 2026 Dynamics 365 guide: Customer Service Enterprise and Contact Center Digital accrue 250 MB Database and 2 GB File; Contact Center, Contact Center Voice and Customer Service Premium accrue 35 GB File. Voice entitlements are now 2,000 IVR minutes and 6,000 Call Intelligence minutes per user per month (was 3,000 IVR minutes per tenant). The 1,000 messaging conversations figure is removed because the guide does not contain it. Customer Service Premium includes 1,000 Copilot Credits per user per month. Business Central figures are now shown as Business Central Database, and unsourced Dynamics 365 rows are removed.
- **Customer Service add-ins (§5.1, §5.3 to §5.5).** Renamed to the guide's Contact Center Digital, Voice, and Digital + Voice add-ons, with prices labelled as community-reported. The Chat Add-in row is removed. The Professional customization limit now reads 15 custom tables per application. The step-up row now cites the March 2026 deck.
- **Telephony (§4.2).** Mixed-audio recording is $0.002 per minute (was $0.004). Added the US local inbound rate ($0.0085 per minute) and the note that VoIP minutes to a Copilot Studio bot are not covered by included voice-bot minutes.
- **Smaller changes.** The Power Platform Requests add-on no longer shows a price, because Microsoft does not publish one, and it notes the add-on cannot be assigned to users or flows. The Copilot for Sales and Service price estimate is removed. Older caveat boxes are removed throughout, and the Changelog now keeps the latest three revisions.

**Changelog: 2026-11-01 (Revision 7, October 2026 licensing guides).** Changes:

- **Guide references moved to the October 2026 editions** (Power Platform was August 2026, Copilot Studio was September 2026, Dynamics 365 was August 2026) in §1.1, §1.2, §1.3, §2.0, §2.1, §2.2, §2.2.1, §3.1 to §3.3, and Sources. The Dynamics 365 guide link now points to Microsoft's current-edition URL. The Dynamics 365 October edition lists Dynamics 365 Sustainability as its only new offer, which is outside this article's scope.
- **Power Pages pay-as-you-go corrected (§1.3).** Authenticated users cost $4 per active user per site per month, not $2 (Microsoft Learn, pay-as-you-go meters). Anonymous users stay at $0.30. The worked example's pay-as-you-go total moves from $7,200 to $12,000 per month; the capacity-pack total stays at $6,000.
- **Power Pages capacity packs (§1.3, §3.1, §3.2).** Added the volume tiers from the October 2026 Power Platform guide (Authenticated $200, $75 from 100 packs, $50 from 1,000 packs; Anonymous $75, $37.50 from 20 packs, $25 from 200 packs), the Dataverse capacity each pack accrues, and the Power Pages tenant default (15 GB Database, 2 GB Log). Removed the "overage per MAU" wording, which no Microsoft source supports. Unused capacity does not carry over, and packs cannot be used in pay-as-you-go environments.
- **Power Automate (§1.2, §3.2).** Pay-as-you-go now shows both meters: $0.60 per premium cloud or attended desktop flow run and $3.00 per unattended desktop flow or hosted RPA run (preview). The Process Mining add-on now reads 100 GB of process mining data per tenant per month, add-on to Premium only, with 2 GB database and 1 TB file accrual, replacing the unsupported "more than 5 process maps" wording. Premium now lists 50 MB of process mining data per user.
- **AI Builder (§1.2, §2.2.1, Conclusion).** Rewritten for the November 1, 2026 milestone: new and renewed Power Platform and Dynamics 365 licenses no longer receive seeded AI Builder credits. Added how add-on credits and term-protected seeded credits are treated and how features fall back to Copilot Credits.
- **Power Apps (§1.1, §2.0).** The $12 volume tier now reads "2,000-seat minimum" (pricing page) or "2,000+ new per-user licenses" (October 2026 guide), replacing "2,000+ Microsoft 365 licenses". Added that Power Apps Premium includes use of apps built in Copilot Studio and of Copilot Cowork (Frontier), subject to request limits, while hosting and AI runtime consume Copilot Credits. The January 1, 2027 price box now notes that the increase covers monthly billing too and that nonprofit and education prices move in line. The Premium vs per app example now uses the $10 per app meter instead of the retired $5 subscription ($15,000 per month if everyone uses every app, $6,000 when segmented) and shows the $11,000 Premium cost from 2027.
- **Copilot Studio pricing link (§2.1, Sources).** Microsoft moved the pricing page to microsoft.com/en-us/copilot/pricing/copilot-studio.
- **Contact Center (§4.1, §4.5).** Added the pricing-page note on discount pricing with Customer Service Enterprise. The §4.5 example now uses list price because the 40% promotion ended June 30, 2026 (all-in $7,458 per month instead of $5,178), and the AI agent cost is labelled at the capacity-pack rate ($1,512) with the pay-as-you-go figure ($1,890).
- **Smaller fixes.** §5.5 now gives the Premium promo saving as $31,500 per month for 500 seats (was "roughly $30,000 / user / month"). The Conclusion now says the Changelog is at the end.
