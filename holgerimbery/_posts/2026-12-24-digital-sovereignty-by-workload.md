---
layout: post
canonical_url: https://holgerimbery.blog/digital-sovereignty-by-workload
title: "Digital Sovereignty Is a Workload Decision, Not a Product Label"
description: "The workload, not the product, should set the level of digital sovereignty. I score three stacks against the EU framework and sort workloads into three tiers."
date: 26-12-24
author: admin
slug: digital-sovereignty-by-workload
image: https://raw.githubusercontent.com/holgerimbery/holgerimbery.blog/main/holgerimbery/images/2026/12/guillaume-perigois-0NRkVddA2fw-unsplash.jpg
image_caption: Photo by <a href="https://unsplash.com/@guillaumeperigois?utm_source=unsplash&amp;utm_medium=referral&amp;utm_content=creditCopyText">Guillaume Périgois</a> on <a href="https://unsplash.com/photos/row-of-european-union-flags-0NRkVddA2fw?utm_source=unsplash&amp;utm_medium=referral&amp;utm_content=creditCopyText">Unsplash</a>
tags:
  - azurelocal
  - digitalsovereignty
  - foundrylocal
  - governance
  - localai
  - microsoft365copilot
featured: true
toc: true
---

{: .q-left }
> Most sovereignty discussions start with a product and ask whether it is sovereign. I started there too, with Azure Local, Microsoft 365 Local, and Foundry Local. The more I looked, the clearer it became that the workload is the better starting point. In this article I score three stacks against the European Commission's Cloud Sovereignty Framework, sort workloads into three tiers, and work through the office worker in detail, with pros, cons, and costs.

## What digital sovereignty means

Digital sovereignty is the ability to decide for yourself how your data, your systems, and your digital work are run, and to keep running them when someone else would rather you did not. It is about control and the freedom to choose, not only about where a server stands.

Data residency is a part of it, but only a small part. A server in Frankfurt still belongs to a company that answers to the law of its home country. Software you run in your own building still needs updates, licenses, and support from its maker. A model you host yourself still came from someone's training run.

That is why I find it useful to split sovereignty into layers and look at each one separately:

* **Data.** Where data is stored and processed, and who holds the keys.
* **Legal.** Which governments can order the provider to hand something over or switch something off.
* **Operations.** Who runs the platform day to day, and who can log in to it.
* **Technology.** Whether you can read, change, and replace the software without permission.
* **Supply chain.** Where hardware, firmware, updates, and models come from.
* **Continuity.** Whether you can keep working if the provider stops serving you.

Every product is stronger on some of these layers than on others. Every commercial platform, Microsoft's included, leaves you dependent on its maker for software, updates, and licenses. The scores below show that dependency as it is.

## The European Commission's Cloud Sovereignty Framework

The clearest yardstick I have found is the European Commission's [Cloud Sovereignty Framework](https://commission.europa.eu/document/download/09579818-64a6-4dd5-9577-446ab6219113_en?filename=Cloud-Sovereignty-Framework.pdf), version 1.2.1 from October 2025. The Commission wrote it for its own cloud procurement, but it works well as a general checklist.

It defines eight sovereignty objectives:

| Objective | What it measures | Weight |
|---|---|---|
| SOV-1 Strategic | EU anchoring of ownership and governance | 15% |
| SOV-2 Legal and jurisdictional | Exposure to foreign legal authority | 10% |
| SOV-3 Data and AI | Control over data and AI services | 10% |
| SOV-4 Operational | Ability to run the service without foreign control | 15% |
| SOV-5 Supply chain | Origin and resilience of components | 20% |
| SOV-6 Technology | Openness and freedom from lock-in | 15% |
| SOV-7 Security and compliance | EU control of security operations | 10% |
| SOV-8 Environmental | Long-term resilience on energy and materials | 5% |

Each objective is rated on a Sovereignty Effective Assurance Level, called SEAL, from SEAL-0 (no sovereignty) to SEAL-4 (full digital sovereignty). The framework states that tenders that fall below the required minimum level on any objective "will be rejected". On top of that, a weighted Sovereignty Score sorts the remaining offers.

Two details in this framework shaped my thinking.

**Supply chain carries the highest weight.** At 20%, it counts more than legal exposure and data control together. This is the layer where any offer from a global provider, US hyperscalers included, scores lower by design, no matter where the data sits.

**The minimum level is set per procedure.** The framework says the results can be used "to determine the nature of systems that can be deployed at a specific provider, different risk profiles requiring different assurance levels." In plain words: different workloads need different levels. That sentence is the starting point for the workload model in the next section.

## Why the workload should decide the level of sovereignty

Before I look at any product, I want to name two common mistakes.

The first is treating sovereignty as all or nothing. An organization declares "we need sovereignty" and then either moves nothing, because a full exit is too expensive, or tries to move everything and stalls.

The second is expecting one product to answer every sovereignty question. As the scorecard later in this article shows, each option covers some layers well and leaves others to other options.

The way out is to turn the question around. Do not ask whether a product is sovereign. Ask how much sovereignty a given workload needs, and then pick the option that meets that level with the least effort. The Commission's framework points the same way, as the previous section showed.

I call this a sovereignty workload model. The workload is the lever. It decides how much sovereignty you need, and that decides where it runs.

The rest of this article builds the model in that order. First I look at the options: what Microsoft offers, how far the Sovereign Private Cloud goes, what a fully sovereign stack looks like, and how much US influence sits inside it. Then I score the three stacks, sort workloads into tiers, and work through one workload in detail.

## What Microsoft offers under the Sovereign Cloud label

Microsoft groups its sovereignty offers under the name Microsoft Sovereign Cloud. In June 2025 Microsoft described the offer as spanning "Sovereign Public Cloud, Sovereign Private Cloud and National Partner Clouds." These are three very different things.

### Sovereign Public Cloud

This is the normal Microsoft public cloud with extra controls switched on. Microsoft Learn says it brings sovereignty capabilities to Azure, Microsoft 365, and Dynamics 365 "without requiring customers to move to a separate cloud." The main controls are:

* **EU Data Boundary**, which keeps customer content within EU and EFTA datacenters.
* **Customer Lockbox**, where you approve or reject access requests to your data.
* **Data Guardian**, where available, in which EU-resident personnel of a trusted partner monitor remote access by Microsoft engineers, recorded in a tamper-evident ledger.
* **External Key Management**, where you generate and hold encryption keys outside Microsoft's infrastructure.
* **Confidential Computing**, which protects data while it is being processed.
* **Sovereign Landing Zone** and **Sovereign Control Panel** for policy and posture in Azure.

Microsoft Learn is also clear that "available controls and capabilities vary by product, service, region, data type, and configuration." It also notes that an Azure landing zone does not govern Microsoft 365, Dynamics 365, or Power Platform. Those services have their own controls.

### Sovereign Private Cloud

This is the stack that started my research. It unifies Azure Local, Microsoft 365 Local, and Foundry Local on hardware the customer owns.

* **Azure Local disconnected operations** became available on February 24, 2026. Microsoft Learn describes it as moving "the control plane into your environment, where your organization operates it." Updates and servicing happen through "offline or staged workflows."
* **Microsoft 365 Local disconnected** became available the same day. It covers Exchange Server, SharePoint Server, and Skype for Business Server running on Azure Local. There is no Teams and no Microsoft 365 Copilot in it.
* **Foundry Local** became generally available on Azure Local at Ignite 2026, with a model catalog and agentic retrieval. The agent service and guardrails are still in preview.
* **GitHub Enterprise Local** also became generally available at Ignite 2026, as a prebuilt appliance on Azure Local.

Microsoft has also added confidential VMs on AMD SEV-SNP, SQL Server on Azure Local, and a preview that moves existing connected deployments to disconnected ones without redeploying.

### National Partner Clouds

In France and Germany, Microsoft technology is run by locally owned companies. Bleu, a joint venture of Orange and Capgemini, targets SecNumCloud in France. Delos Cloud, an SAP subsidiary, targets the German government's cloud platform requirements. Microsoft is the technology supplier, not the operator.

## How far the Sovereign Private Cloud goes

My short answer: it is a large step forward on data, legal exposure, and operations, including control over the keys. It reaches a high level on those layers. On technology and supply chain it stays with Microsoft as the software supplier.

Here is how I read it layer by layer.

**Data.** Strong. When you run disconnected, Microsoft Learn says "data, operations, and control remain within your organization's boundaries."

**Legal.** Much stronger than the public cloud. The US CLOUD Act reaches data that a US provider possesses, holds, or controls. If Microsoft has no access path to a disconnected cluster you run yourself, there is very little for a US order to reach. This question comes up in many public-sector discussions. In June 2025 Microsoft France was asked in the French Senate whether it could guarantee that public-sector data would never be passed to US authorities without French consent, and it answered openly that it could not give that guarantee for the public cloud. The disconnected model is Microsoft's answer for workloads that need that guarantee.

The legal layer has a second mechanism besides the CLOUD Act: sanctions. In spring 2025 the chief prosecutor of the International Criminal Court lost access to his Microsoft email after the US sanctioned him. Microsoft says that at no point did it cease or suspend its services to the court, and in February 2026 it asked the UK Parliament to correct testimony one of its directors had given on the case. The court later decided to move to openDesk. Whoever switched the account off, the mechanism is clear: a US company must follow US sanctions. A disconnected cluster removes that switch for your data and your running systems. It does not remove it for licenses, support, and updates, because those still come from a US company.

**Operations.** Strong. The eligibility rules require "an active support plan (Standard or higher) with Microsoft" and an eligible Microsoft agreement. You run the platform, and Microsoft provides support and updates. Support is still an access path. Microsoft Learn describes on-demand and fallback log collection for troubleshooting, so diagnostic data leaves the site only when you collect it and hand it over. Treat every log package and every support session like any other privileged access: approved, logged, and limited to what the case needs.

**Technology.** Vendor managed. Azure Local, Exchange Server, and SharePoint Server are commercial products. Microsoft owns the code, and you cannot audit or change it.

**Supply chain.** Vendor dependent. Updates, licenses, and models come from Microsoft. A disconnected cluster keeps running if the link is cut, and updates arrive through staged workflows. The eligible agreement and the support plan are conditions to procure disconnected operations. What happens to a running cluster and its updates when either of them ends, or when a sanction stops them, belongs in the contract and in the exit plan.

**Functionality.** Microsoft 365 Local is the server generation of productivity. It is not Teams, it is not Copilot, and it is not the Microsoft 365 experience most users know today.

To make the scope clear, this is what is in the Sovereign Private Cloud and what is not:

| In the Sovereign Private Cloud | Not in the Sovereign Private Cloud |
|---|---|
| Azure Local with a local control plane, connected or disconnected | Teams |
| Exchange Server, SharePoint Server, and Skype for Business Server as Microsoft 365 Local | Microsoft 365 Copilot inside Word, Excel, and PowerPoint |
| Foundry Local with a model catalog and agentic retrieval | The agent service and guardrails as GA (both still in preview) |
| GitHub Enterprise Local, SQL Server, and confidential VMs | A supply chain independent of Microsoft |

{: .important }
Disconnected is a strong answer to "who can reach my data". The question "can I keep running this for ten years on my own" is a different one. A sovereignty plan needs an answer to both.

## What a full sovereignty stack looks like

To have a fair comparison, I built a reference stack that tries to reach SEAL-3 or SEAL-4 on every objective. It is open source, run by EU operators, on hardware you control.

| Layer | Example components |
|---|---|
| Infrastructure | OpenStack, Sovereign Cloud Stack, Proxmox VE, Kubernetes |
| Operating system | Linux (Debian, openSUSE) |
| Storage and databases | Ceph, PostgreSQL |
| Identity | Univention Nubus, Keycloak |
| Workplace | openDesk (Nextcloud, OX App Suite, Collabora, Element, Jitsi, XWiki, OpenProject, CryptPad) |
| AI | Open-weight models (for example Mistral) on vLLM or Ollama |
| Code | Forgejo, GitLab |
| Security | Own SOC, own HSM for keys |

The most mature part of this stack is the workplace. openDesk is built by ZenDiS, a company fully owned by the German federal government. ZenDiS reported in October 2026 that about 100,000 workplaces have already moved to openDesk. Through govdigital, openDesk can be booked as a service, first run by STACKIT, with the production offer planned for January 2027. In July 2026 German social insurers also tested openDesk as an emergency workplace across IONOS, STACKIT, and T-Systems and reported a positive result.

There are clear gaps in this stack. Chips and server hardware are not European. Mobile operating systems are US-controlled. Business intelligence and low-code are thin. And running all of it needs people and skills that many organizations do not have today.

## How much US influence sits in the open-source stack

Open source is often treated as sovereign by default. I wanted to test that. I looked at 28 components from the reference stack and checked who owns them, who pays the main developers, which foundation hosts them, and which platforms they depend on. The ratings, reasons, and sources for all 28 are in the second sheet of the [Digital Sovereignty Scorecard workbook](https://github.com/holgerimbery/assets/blob/main/20261224/Digital%20Sovereignty%20Scorecard.xlsx).

I used one rule for the ratings. **High** means a US company owns the project, or US companies do most of the core development. **Medium** means mixed contributors with a US foundation as the legal home, or significant US capital. **Low** means a European owner, or community governance with no US company or US foundation steering the project. PostgreSQL is the closest call: many of its contributors work for US companies, but no US company or foundation steers it.

The result: **8 components have high US influence, 3 have medium influence, and 17 have low influence.**

| Rating | Components | Main reason |
|---|---|---|
| High | Kubernetes, Ceph, Keycloak, Jitsi, MinIO, vLLM, Ollama, GitLab | US company owns it, or most core developers work for US firms |
| Medium | Linux kernel, OpenStack, Mistral models | Mixed contributors, US foundation, or significant US capital |
| Low | Debian, openSUSE, Proxmox VE, Sovereign Cloud Stack, Univention, Nextcloud, Collabora, LibreOffice, OX App Suite, Element, XWiki, OpenProject, CryptPad, draw.io, openDesk (integration and deployment code), PostgreSQL, Forgejo | European owner or community governance |

Some examples make this concrete.

* **Kubernetes.** Over the last year, Google contributed 24%, Red Hat 13%, and Microsoft 10%, according to Linux Foundation Insights. The project lives in the CNCF, which is part of the US-based Linux Foundation.
* **Keycloak.** Red Hat started it, it is a CNCF project, and three of the ten listed maintainers work at IBM. It also sits inside Univention Nubus, the identity layer of openDesk.
* **Jitsi.** The video conferencing part of openDesk is owned and developed by 8x8, a US company, since 2018.
* **MinIO.** A US venture-funded company. The community edition was wound down, which shows how quickly a single-vendor project can change course.
* **vLLM and Ollama.** The two most common ways to serve open-weight models. vLLM moved to the PyTorch Foundation under the Linux Foundation and now has a San Francisco company behind it. Ollama is a Palo Alto startup.
* **OpenStack.** Its foundation joined the Linux Foundation in 2025, so a European favorite now sits under US governance.

On the positive side, nine of the ten main openDesk modules come from EU or UK companies. The two exceptions are Jitsi and Keycloak.

### What this US influence means in practice

US influence in open source is a different kind of risk than US influence in a cloud service. The code is public, and under US export rules (15 CFR 734.7) software that is published without restriction is not subject to the Export Administration Regulations. Encryption code is the exception and needs a one-time notification. In practice, nobody can take back source code you already hold.

The real exposure is the platforms around the code. GitHub, Docker Hub, PyPI, and Hugging Face are US services. In 2019 GitHub restricted private repositories and paid accounts for users in sanctioned regions. Public repositories stayed open, but only "for personal communications only, and not for commercial purposes". That is the scenario to plan for: not losing the code, but losing the comfortable way of getting updates and images.

The second exposure is direction. If most maintainers of a project work for US companies, those companies decide where the project goes. A fork is always possible, but a fork needs people who can maintain it.

There are European homes for open source. Linux Foundation Europe was set up in Brussels in 2022, and the Eclipse Foundation moved its legal seat to Brussels in 2021. The trend is mixed, though, because OpenStack and vLLM both moved under the US Linux Foundation recently.

{: .note }
Open source gives you the right to fork, audit, and run software without permission. It does not automatically give you a European supply chain. Mirror your registries and images, pin versions, and know which components you could maintain yourself.

## How I scored the three stacks

I scored three stacks against the eight SEAL objectives and computed the weighted Sovereignty Score with the framework's formula. These are my own assessments from public documentation, not an official rating. The scores, the reason for each one, and the formula are in the [Digital Sovereignty Scorecard workbook](https://github.com/holgerimbery/assets/blob/main/20261224/Digital%20Sovereignty%20Scorecard.xlsx) on GitHub.

| Objective | Microsoft 365 public cloud | Sovereign Private Cloud (disconnected) | Open-source stack (openDesk) |
|---|---|---|---|
| SOV-1 Strategic | 1 | 1 | 3 |
| SOV-2 Legal | 1 | 3 | 4 |
| SOV-3 Data and AI | 2 | 3 | 3 |
| SOV-4 Operational | 1 | 3 | 3 |
| SOV-5 Supply chain | 1 | 1 | 2 |
| SOV-6 Technology | 1 | 1 | 3 |
| SOV-7 Security | 2 | 2 | 3 |
| SOV-8 Environmental | 3 | 2 | 2 |
| **Sovereignty Score** | **32.5%** | **46.3%** | **71.3%** |

These are the reasons behind the scores, in short:

| Objective | Why the scores differ |
|---|---|
| SOV-1 Strategic | Both Microsoft stacks have a US owner that controls the roadmap. openDesk is steered by ZenDiS, owned by the German federal government, with mostly European suppliers. |
| SOV-2 Legal | In the public cloud Microsoft holds the data, so the CLOUD Act reaches it. Disconnected, Microsoft has no possession, custody, or control of the data, but license and support contracts still sit with a US company. openDesk on an EU operator falls under EU law only. |
| SOV-3 Data and AI | The EU Data Boundary keeps data in the EU, but under Microsoft's control. Disconnected and openDesk keep data and inference on site. GPUs stay non-European for both. |
| SOV-4 Operational | Disconnected, you run the control plane, but updates and support come only from Microsoft. openDesk is run by approved EU partners or your own staff, and skills are the bottleneck. |
| SOV-5 Supply chain | All three run on US-designed chips built in Asia. Microsoft software is built and updated by a US company. openDesk is mostly EU-led, but some build tools and dependencies are hosted in the US. |
| SOV-6 Technology | The Microsoft stacks are proprietary, with no right to audit or change the source. openDesk is open source on open standards. |
| SOV-7 Security | Microsoft has strong certifications, but security patches can only come from Microsoft, even if you run your own security operations center. With openDesk, an EU security team can patch on its own because it has the source. |
| SOV-8 Environmental | Hyperscale datacenters usually have better energy efficiency and reporting. On-premises and smaller EU clouds depend on the operator. |

Three points stand out for me.

**Disconnected adds about 14 points.** The gain comes from legal, data, and operational control. Strategic anchoring, supply chain, and technology stay at SEAL-1, because the product and its owner do not change when you pull the cable.

**The open-source stack scores highest, but it is not perfect.** It still scores only SEAL-2 on supply chain, because of hardware and the US share in its own components that the previous section describes.

**None of the three meets SEAL-3 on every objective.** If a tender sets SEAL-3 as the minimum across the board, all three would be rejected. That surprised me at first. It also shows how high the bar for "full" sovereignty really is.

The framework measures sovereignty only, not security, features, or value for money.

You can change any score in the workbook and see the effect on the total right away.

The scores answer the product question. They do not say which option a given workload needs. That is where the workload model comes back in.

## The questions I ask for every workload

To place a workload in a tier, I use five questions. Each one maps to one or more SEAL objectives.

1. **What happens if a foreign authority gets this data?** Embarrassing, harmful, or a threat to security or lives. This covers SOV-2 and SOV-3.
2. **What happens if the service stops for a week because the provider is told to stop?** Annoying, costly, or the organization cannot do its legal duty. This covers SOV-4 and SOV-7.
3. **Does a law or a regulator require a specific level?** Classified information, health data, critical infrastructure rules, or a tender with a minimum SEAL.
4. **How long must this workload live?** If it must run for ten years or more, the supply chain and technology layers (SOV-5 and SOV-6) matter much more.
5. **Can we run it ourselves?** Skills, people, and budget. A sovereign stack you cannot operate is less safe than a well-controlled cloud service.

The answers put each workload into one of three tiers.

## Tier 1: workloads that can stay in the public cloud

This tier is for workloads where a foreign access request would be unwelcome but not dangerous, and where a short outage is a business problem, not a failure of a public duty.

**Typical workloads.** General email and collaboration, intranet, marketing, sales and CRM, HR self-service without special categories of data, software development without sensitive code, analytics on non-sensitive data, and everyday AI assistance.

**Microsoft example.** Microsoft 365, Dynamics 365, Power Platform, and Azure with the Sovereign Public Cloud controls switched on: EU Data Boundary, Customer Lockbox, Data Guardian where available, External Key Management or customer-managed keys for the data that matters most, and the Sovereign Landing Zone for Azure. Microsoft 365 Copilot and Copilot Studio live in this tier.

**Target level.** SEAL-1 to SEAL-2 on most objectives. That matches what I scored for Microsoft 365 in the public cloud.

**What it costs you.** Least effort, newest features, and the full AI offer. Microsoft is a US company, so US law applies to it. The EU Data Boundary, Customer Lockbox, and your own keys reduce this exposure, and the remaining risk is a known one that you accept on purpose.

**When the cloud is the right choice.** When foreign access would be unwelcome but not dangerous, when the workload depends on Teams, Copilot, and agents, and when you want security and new features without running a platform yourself. For most organizations, this covers the majority of users and workloads.

**When it is not enough.** When a law, a regulator, or a contract says that no foreign provider may be able to reach the data, or when the workload must keep running without any connection to the cloud.

{: .tip }
For most work, the public cloud with the sovereignty controls switched on is enough. The point of the model is to make that choice on purpose and in writing.

## Tier 2: workloads for bridge solutions

This tier is for workloads that must not be reachable by a foreign authority, or that must keep running when the connection to the cloud is cut, but where using Microsoft technology on your own hardware is acceptable.

I call these bridge solutions because they bridge two needs. They give you control over data and operations today, and they keep the tools and skills your teams already know. Microsoft stays the software supplier, which is exactly why the tools stay familiar.

**Typical workloads.** Sensitive case files, health and social data, critical infrastructure operations and OT, defense and police work below the highest classification, research data under strict contracts, and AI on data that must not leave the building.

**Microsoft example.** Sovereign Private Cloud: Azure Local in connected or disconnected mode, Microsoft 365 Local for mail and documents, Foundry Local for models and retrieval close to the data, GitHub Enterprise Local for code, SQL Server on Azure Local, and confidential VMs. Where connectivity is acceptable but operation by a local company is required, the National Partner Clouds in France and Germany belong here too.

**Target level.** SEAL-3 on legal, data, and operational objectives. Accept SEAL-1 on strategic, supply chain, and technology objectives, and write that down as a known risk.

**What it costs you.** Your own hardware, a dedicated management cluster, staff who can run it, and an eligible agreement with a support plan. Microsoft Learn also says disconnected operations need "a valid business need" before you can procure them. Functionality is narrower: no Teams and no Microsoft 365 Copilot in Microsoft 365 Local.

**When Azure Local and Microsoft 365 Local are the right choice.** When data must stay in your own building, when a site must keep working without a cloud connection, when AI must work with documents that may not leave the site, and when your teams should keep the Microsoft tools and skills they already have.

**When they are not enough.** When a regulator or tender sets SEAL-3 or higher on supply chain and technology as well, or when the workload must keep running even if no Microsoft updates or licenses arrive for years. They are also not the right place for work that depends on Teams and Copilot, because those stay in the cloud.

{: .note }
Plan the exit path for every Tier 2 workload as part of the design. Usually that means open formats for the data and a known migration path to a Tier 3 stack.

## Tier 3: workloads that need full sovereignty

This tier is for workloads where a foreign decision, whether a data request, a sanction, or a license stop, would stop the organization from doing what it exists to do.

**Typical workloads.** Classified government information, crisis and emergency communication, the identity and access system that everything else depends on during a crisis, core functions of the state such as elections, tax, and social benefit payments, and any workload where a regulator or tender sets SEAL-3 or higher on every objective.

**Example stack.** The open-source reference stack from above: openDesk run by an EU operator or in your own datacenter, Sovereign Cloud Stack or Proxmox for infrastructure, Univention Nubus for identity, open-weight models served in your own environment, and Forgejo for code. This tier sits outside what any single non-EU vendor can offer, Microsoft included, because it requires EU control over the software supply chain. Commercial vendors still play a part: the openDesk Enterprise Edition comes from European companies.

**Target level.** SEAL-3 or higher on every objective, as far as the market allows. My scorecard shows that even this stack does not reach SEAL-3 on supply chain today.

**What it costs you.** The most effort. You need people who can run and patch these components, a support contract with EU vendors, mirrors for every registry, and acceptance that some features will be missing.

**When full sovereignty is the right choice.** Only when a foreign decision would stop the organization from doing what it exists to do, or when a law or tender requires it.

**When it is more than you need.** For everyday collaboration, general documents, and productivity AI. Here Tier 3 costs the most and gives users the least.

The emergency workplace is the best place to start this tier. The German social insurers' openDesk test shows the idea: a second, independent workplace that can take over communication in a crisis, while daily work continues on Microsoft 365. The International Criminal Court went further and decided to move to openDesk completely after the sanctions case described above.

## The workload model for a whole organization

The tiers only help when you apply them to all workloads, not to one at a time. I use two views for this: a table that compares the tiers, and a map that places each workload in a tier.

### The three tiers side by side

This table puts the three tiers side by side, with Microsoft as the example for Tiers 1 and 2.

| | Tier 1: public cloud | Tier 2: bridge | Tier 3: full sovereignty |
|---|---|---|---|
| Main question | Is the data unwelcome to share? | Must the data stay out of reach? | Must the service survive a foreign decision? |
| Example offer | Microsoft Sovereign Public Cloud | Azure Local, Microsoft 365 Local, Foundry Local, partner clouds | openDesk, Sovereign Cloud Stack, open-weight AI |
| Data and legal | SEAL-1 to 2 | SEAL-3 | SEAL-3 to 4 |
| Supply chain and technology | SEAL-1 | SEAL-1 | SEAL-2 to 3 |
| AI features | Full Copilot and agents | Local models and retrieval | Open-weight models |
| Effort | Low | Medium to high | High |
| Typical share of workloads | Most | Some | Few |

### A workload map for a typical organization

Here is how I sort the workloads of a mid-sized public body or regulated company. The exact answers will differ, but the pattern is common.

| Workload | Tier | Microsoft example or alternative |
|---|---|---|
| Daily email, chat, and meetings | 1 | Microsoft 365 with EU Data Boundary and Customer Lockbox |
| Intranet and general documents | 1 | SharePoint Online |
| Productivity AI | 1 | Microsoft 365 Copilot, Copilot Studio |
| CRM and citizen service | 1 or 2 | Dynamics 365 with customer-managed keys, or a partner cloud |
| Case files with special categories of data | 2 | SharePoint Server through Microsoft 365 Local |
| AI on sensitive case files | 2 | Foundry Local on Azure Local |
| OT and site operations | 2 | Azure Local, disconnected where needed |
| Source code of critical systems | 2 | GitHub Enterprise Local |
| Emergency workplace | 3 | openDesk on an EU operator |
| Crisis identity and access | 3 | Univention Nubus or a separate identity system |
| Classified information | 3 | Fully sovereign stack, per national rules |

Two things follow from this map.

**Identity is the hidden dependency.** If every tier signs in through Microsoft Entra ID, then Tier 2 and Tier 3 are only as sovereign as the cloud identity service. Disconnected Azure Local handles identity locally, and Tier 3 needs its own identity system. Plan this layer first.

**Data must be able to move between tiers.** A workload can move up a tier when the risk changes. That only works if the data sits in open or well-documented formats. Exchange and SharePoint content can be exported with standard tools. Teams chat history and Copilot interactions need a planned export, so decide early which of them you need to keep.

## Example: the office worker workload

The map shows the whole organization. One workload in detail shows what the model means in practice. I picked the one almost every organization has: the office worker. Here I walk through it from the sovereignty level it needs to the three ways to deliver it, with pros, cons, and costs for an enterprise.

### What the office worker needs

A typical office worker uses six things every day:

* **Documents.** Word, Excel, and PowerPoint.
* **Email and calendar.** Mail, meeting invites, shared calendars.
* **Collaboration.** Shared files, team sites, and chat.
* **Video calls.** Internal and external meetings.
* **An AI assistant.** It drafts documents and presentations and answers questions from the worker's own data: mail, files, chats, and meetings.
* **Sign-in.** One identity that ties it all together.

### The sovereignty level this workload needs

I ran the five questions from above for an average office worker in a large company. Not the board, not legal, and not research. Just the normal case.

| Question | Answer for the average office worker |
|---|---|
| Foreign authority gets the data? | Unwelcome and commercially harmful, rarely dangerous |
| Service stops for a week? | Severe. Almost all work stops |
| Law or regulator sets a level? | GDPR always, NIS2 or DORA in some sectors, rarely a fixed SEAL minimum |
| How long must it live? | As long as the company exists |
| Can we run it ourselves? | Most enterprises run none of it themselves today |

Two things stand out for me.

**Continuity matters more than secrecy.** For most office workers the bigger risk is not that someone reads their mail. It is that the whole workplace stops because a service is switched off or a license is not renewed.

**The AI assistant raises the level of the whole workload.** An assistant that works with work data reads mail, files, chats, and meeting transcripts. Whatever level you set for the assistant applies to all of that data at once. A document that sits quietly in one folder becomes part of every answer.

On confidentiality, the average office worker fits Tier 1: foreign access would be unwelcome, but rarely dangerous. On continuity, the workload needs more than Tier 1 gives, because a week without the workplace stops almost all work. So my target for the average office worker is SEAL-2 on data. I accept SEAL-1 on legal and operations as a known risk, as long as a tested fallback in Tier 3 covers continuity. For sensitive groups such as legal, HR, research, and the board, the target is SEAL-3 on data, legal, and operations.

### Option 1: Microsoft 365 with the sovereignty controls switched on

**How it delivers the workload.** Word, Excel, and PowerPoint as Microsoft 365 Apps. Exchange Online for mail and calendar. SharePoint, OneDrive, and Teams for collaboration, chat, and video. Microsoft 365 Copilot as the AI assistant inside the apps and grounded in work data. Entra ID for sign-in.

**Sovereignty controls.** EU Data Boundary, Customer Lockbox, Data Guardian where the service supports it, and customer-managed keys for the most sensitive data.

**License cost.** Microsoft's German price list shows Microsoft 365 E5 at €58.13 and Microsoft 365 Copilot at €26.00 per user and month, with annual billing and without VAT. Together that is €84.13. With Microsoft 365 E3 at €37.78 instead, it is €63.78. Microsoft 365 E7 bundles E5, Copilot, Agent 365, and the Entra Suite for €91.92.

**Infrastructure cost.** None of your own. Microsoft runs it.

**Pros.**

* The full feature set, including Teams and Copilot inside Word, Excel, and PowerPoint.
* The lowest effort and the fastest access to new features.
* No hardware, no patching, no capacity planning.

**Cons.**

* Microsoft is a US company, so US law applies. The sovereignty controls reduce this exposure, and the rest is a known and accepted risk.
* The service depends on the connection to Microsoft. This includes the desktop apps: Microsoft Learn says users must reach the Office Licensing Service over the internet "at least once every 30 days".
* Supply chain and technology stay at SEAL-1.

**Sovereignty score.** 32.5% in my scorecard.

### Option 2: Sovereign Private Cloud as the bridge

**How it delivers the workload.** Exchange Server Subscription Edition for mail and calendar, SharePoint Server Subscription Edition for files and team sites, and Skype for Business Server Subscription Edition for chat and video. All three run on Azure Local as Microsoft 365 Local. Foundry Local on Azure Local provides the AI part: a model catalog, local retrieval over enterprise data, and a built-in chat with citations. Word, Excel, and PowerPoint stay on the desktop.

There are three gaps that office workers will notice at once.

* **No Teams and no Microsoft 365 Copilot.** Chat and video fall back to Skype for Business Server.
* **The AI assistant is not inside Word.** Foundry Local gives you models and retrieval. Building the assistant experience around it is your own project.
* **The desktop apps need a license that activates without the internet.** The 30-day check-in of Microsoft 365 Apps does not work in a disconnected site, so this has to be agreed with your licensing partner.

**License cost.** Exchange Server SE and SharePoint Server SE are available only as subscription licenses or with active Software Assurance. Whether your Microsoft 365 E3 or E5 licenses also cover the server licenses and access licenses depends on how you bought them. That turns on a clause in the Product Terms, so ask your licensing partner before you plan anything.

**Infrastructure cost.** Microsoft publishes Azure Local prices in US dollars per physical core and month:

| Item | Published price |
|---|---|
| Azure Local, hyperconverged, cloud managed (L1) | $10 per core and month |
| Azure Local, external storage or multi-rack (L2) | $20.1 per core and month |
| Azure Local, disconnected with local control plane (L3) | On request from your account team |
| Windows Server subscription for guest VMs | $23.3 per core and month |

On top come your own certified hardware, a dedicated management cluster, GPU servers for Foundry Local, a support plan of Standard or higher, a deployment partner, and the staff to run all of it.

**Pros.**

* Data, control plane, and operations stay inside your own building.
* It keeps working when the cloud connection is cut.
* Outlook, Office, and SharePoint stay familiar to users and to the IT team.
* AI can work with sensitive documents that must never leave the site.

**Cons.**

* Fewer features than Microsoft 365 in the cloud.
* For users who also keep Microsoft 365, it means a second workplace: a second mailbox, a second file store, usually a second sign-in, and Skype for Business instead of Teams for the sensitive work.
* High fixed costs for hardware, GPUs, and people, and the disconnected price is not public.
* Updates, licenses, and models still come from Microsoft, so supply chain and technology stay at SEAL-1.

**Sovereignty score.** 46.3% in my scorecard.

### Option 3: openDesk with open-weight AI

**How it delivers the workload.** Collabora Online for documents, spreadsheets, and presentations in the browser. OX App Suite for mail and calendar. Nextcloud for files. Element for chat. Jitsi for video. XWiki and OpenProject for knowledge and projects. Univention Nubus for sign-in. The openDesk component list has no AI assistant, so the AI part is an open-weight model, for example from Mistral, served with vLLM on your own GPUs or by a European provider. Connecting it to mail and files is again your own project.

**License cost.** The Community Edition is free and open source. The Enterprise Edition adds the vendors' enterprise modules and support with service levels. Public bodies get it from ZenDiS, and since September 2026 companies can get it through approved partners such as STACKIT. There is no public price list.

**Infrastructure and operations cost.** openDesk runs on Kubernetes. Two published examples for managed operation of one instance: ayedo charges €899.95 per month to run the Community Edition in your own Kubernetes cluster with several replicas, with a 12-month minimum term, and RiKuWe starts at €1,500 per month. Both cover operation, not the Enterprise subscription, the cluster capacity for thousands of users, or GPUs for AI.

**Pros.**

* The highest sovereignty score of the three, with open formats and a free choice of European operator.
* No per-user license fee in the Community Edition.
* It can be moved between providers. The German social insurers moved instances between two cloud platforms in their 2026 test.

**Cons.**

* The biggest change for users. Moving from Word, Excel, and PowerPoint needs training, and complex documents and macros need testing.
* No integrated AI assistant today.
* Jitsi and Keycloak, inside Nubus, bring US influence into the stack.
* Migration and operation need skills many enterprises do not have in house.

**Sovereignty score.** 71.3% in my scorecard.

### The three options side by side

| | Microsoft 365 | Sovereign Private Cloud | openDesk |
|---|---|---|---|
| Documents | Word, Excel, PowerPoint | Word, Excel, PowerPoint (offline license) | Collabora Online |
| Mail and calendar | Exchange Online | Exchange Server SE | OX App Suite |
| Collaboration | SharePoint, OneDrive, Teams | SharePoint Server SE | Nextcloud, Element |
| Video | Teams | Skype for Business Server SE | Jitsi |
| AI assistant | Copilot in the apps | Foundry Local, own integration | Open-weight model, own integration |
| Sovereignty score | 32.5% | 46.3% | 71.3% |
| License per user and month (list price) | €84.13 (E5 and Copilot) | Depends on agreement | €0 (Community) or on request |
| Hardware and operations (not in license price) | Included in subscription | High, main cost driver | Medium to high, main cost driver |
| Change for users | None | Medium to high | High |

### My answer for this workload

For the office worker I do not pick one option. I combine all three, each for the part of the workload it fits.

* **Tier 1 for daily work.** All office workers stay on Microsoft 365 with the sovereignty controls switched on: EU Data Boundary, customer-managed keys, and Customer Lockbox. This reaches SEAL-2 on data and keeps Teams and Copilot, which most users depend on. Legal and operations stay at SEAL-1, which I accept as a known risk.
* **Tier 2 on top for sensitive groups.** Legal, HR, research, and the board keep their Tier 1 workplace for everyday collaboration with the rest of the company. In addition, their sensitive mail, files, and AI work move to Microsoft 365 Local and Foundry Local on Azure Local, which reaches SEAL-3 on data, legal, and operations. This is the hardest part for users. They work in two places, with two mailboxes and Skype for Business instead of Teams for the sensitive part. It only works with a clear rule for which content goes where, because Microsoft 365 Copilot in Tier 1 can still use everything the group stores in Tier 1.
* **Tier 3 as the tested fallback for everyone.** An openDesk instance stands ready as the emergency workplace. It covers the continuity risk that the five questions showed as the biggest one, closes the gap that SEAL-1 on legal and operations leaves in Tier 1, and gives the organization a working exit path if a license or service stops.

The cost example below follows this split.

### Costs for an enterprise with 5,000 office workers

To make the money side concrete, I took an enterprise with 5,000 office workers and priced each part of my answer above. All Microsoft prices are list prices from Microsoft's own pages. Real contracts are usually lower.

{: .important }
All figures in this section are license list prices only. For the two options outside the public cloud, the Sovereign Private Cloud and openDesk, they do not include hardware, GPUs, data center space, energy, deployment partners, or the staff who run and patch the platform. These costs are the main cost driver for both options and usually far larger than the license line. In the public cloud, Microsoft carries them and they are part of the subscription price.

**Tier 1 for all 5,000 users.** Microsoft 365 E5 and Copilot at €84.13 per user and month comes to €5,047,800 per year. This is the base cost, because every user, including the sensitive groups, keeps this workplace.

**Tier 2 on top for 500 users in legal, HR, research, and the board.** This is an additional cost, not a replacement for Tier 1. The server licenses for Exchange Server SE and SharePoint Server SE depend on how you bought your Microsoft 365 licenses, so there is no single list price for them. To show the scale of the platform fee, I assumed 256 physical cores, for example eight nodes with 32 cores each. The published L1 fee and the Windows Server subscription would add $8,524.80 per month, or $102,297.60 per year. That is the price of a cloud-managed, connected cluster. The disconnected mode I use for this group has its own L3 fee, which Microsoft quotes on request, so this number shows the scale, not the Tier 2 price. Hardware, GPUs, partner, and staff come on top.

**Tier 3 as the emergency workplace for everyone.** An openDesk instance that stands ready for all 5,000 users if Tier 1 fails. There is no public price for this scope. The published managed-operation fees, from €899.95 per month, cover running one instance. They do not cover cluster capacity sized for 5,000 users in a crisis or the Enterprise subscription for vendor support, and those are the larger part of the cost.

{: .note }
The license line is the only part of Tier 2 and Tier 3 with a public price, so the numbers above make both options look cheaper than they are. Ask for quotes on the same scope, including hardware and operations, for each option before you compare.

The pattern I take from this example: Tier 1 is expensive per user but has no hidden infrastructure. Tier 2 comes on top of Tier 1 for the sensitive groups and carries large fixed costs, so it only pays off for a group of users who truly need it. Tier 3 is cheapest on licenses and most expensive on change, which is why the emergency workplace is the natural place to start.

## What I take from this

These are the outcomes I take from this work.

* **Azure Local, Microsoft 365 Local, and Foundry Local are a strong bridge.** Run disconnected, they keep data, operations, and keys inside your own building and leave little for a foreign order to reach. Software, updates, and licenses still come from a US company, which leaves them exposed to US sanctions. Microsoft sells disconnected operations only to customers with "a valid business need", so it is not a default option.
* **Open source is the only route to full sovereignty, but it is not European by default.** Eight of the 28 components I checked have high US influence. Its dependencies need the same scrutiny as a cloud contract.
* **The workload sets the level, not the product.** Ask how much sovereignty a workload needs, then pick the option that meets that level with the least effort.
* **Tier 3 is not needed for all workloads.** Full sovereignty is the most expensive and most demanding option. It belongs only where a foreign decision would stop the organization from doing what it exists to do, such as crisis communication, crisis identity, classified information, and core state functions. Most workloads stay in Tier 1 with the sovereignty controls switched on, and some move to Tier 2. Moving everything to Tier 3 would cost the most and deliver the least for daily work.
* **For the office worker, the answer combines all three.** Microsoft 365 for everyone, Microsoft 365 Local and Foundry Local on top for the sensitive groups, and openDesk as the tested emergency workplace.
* **Outside the public cloud, hardware and operations drive the cost.** License prices make Tier 2 and Tier 3 look cheaper than they are.
* **Identity and the emergency workplace come first.** Every tier depends on identity, and the emergency workplace is the smallest step into Tier 3 that still protects the whole organization.

## What I did and what I will do next

For this article I read Microsoft's announcements and Learn pages on Sovereign Public Cloud and Sovereign Private Cloud, the Commission's framework, the French Senate record, press reports on the International Criminal Court email case, and ZenDiS's own reports on openDesk. I scored three stacks against the eight SEAL objectives in a workbook and checked 28 open-source components for US ownership, funding, contributors, and platform dependency.

Next, I will build the workload map for a real environment with the five questions above, starting with identity and the emergency workplace. I will also test Foundry Local on Azure Local with an open-weight model against a set of sensitive documents, because AI is where the gap between Tier 1 and Tier 2 is largest today. I will share both results here.

The first step I take with any organization is the same: list your ten most important workloads, answer the five questions for each, and agree on a tier before anyone talks about products.

{: .note }
I am a Microsoft MVP. Microsoft did not review or sponsor this article, and all scores are my own assessment.

## Sources

- European Commission, [Cloud Sovereignty Framework](https://commission.europa.eu/document/download/09579818-64a6-4dd5-9577-446ab6219113_en?filename=Cloud-Sovereignty-Framework.pdf), version 1.2.1, October 2025: the eight SOV objectives, SEAL-0 to SEAL-4, the weights, the minimum-level rejection rule, and different assurance levels for different risk profiles
- Microsoft, [Microsoft Sovereign Cloud adds governance, productivity and support for large AI models securely running even when completely disconnected](https://blogs.microsoft.com/blog/2026/02/24/microsoft-sovereign-cloud-adds-governance-productivity-and-support-for-large-ai-models-securely-running-even-when-completely-disconnected/), February 24, 2026: availability of Azure Local disconnected operations and Microsoft 365 Local disconnected, and the Exchange, SharePoint, and Skype for Business scope
- Microsoft Source EMEA, [New enhancements to Microsoft's Sovereign Cloud offerings, even when completely disconnected](https://news.microsoft.com/source/emea/2026/02/new-enhancements-to-microsofts-sovereign-cloud-offerings-even-when-completely-disconnected/), February 24, 2026: worldwide availability and large models on Foundry Local for qualified customers
- Microsoft, [Announcing comprehensive sovereign solutions empowering European organizations](https://blogs.microsoft.com/blog/2025/06/16/announcing-comprehensive-sovereign-solutions-empowering-european-organizations/), June 16, 2025: the three parts of Microsoft Sovereign Cloud, Data Guardian, External Key Management, Bleu, and Delos Cloud
- Microsoft Learn, [What is Sovereign Public Cloud?](https://learn.microsoft.com/en-us/azure/azure-sovereign-clouds/public/overview-sovereign-public-cloud): EU Data Boundary, Customer Lockbox, Data Guardian, Production Touch Ledger, key options, Sovereign Control Panel, and the note that controls vary by product and region
- Microsoft, [Sovereign Public Cloud solutions](https://www.microsoft.com/en-us/sovereignty/sovereign-public-cloud): list of operational and data controls
- Microsoft Learn, [Disconnected operations for Azure Local overview](https://learn.microsoft.com/en-us/azure/azure-local/manage/disconnected-operations-overview?view=azloc-2611): supported services, eligibility (agreement, support plan, business need, own hardware, management cluster), and on-demand and fallback log collection for troubleshooting
- Microsoft Learn, [Disconnected operations for Azure Local (Sovereign Cloud)](https://learn.microsoft.com/en-us/azure/azure-sovereign-clouds/private/azure-local/disconnected-operations-overview): local control plane, offline or staged updates, local identity
- Microsoft Tech Community, [What's new with Sovereign Private Cloud at Microsoft Ignite 2026](https://techcommunity.microsoft.com/blog/azurearcblog/whats-new-with-sovereign-private-cloud-at-microsoft-ignite-2026/4573886), November 17, 2026: Foundry Local GA on Azure Local, previews, confidential VMs, SQL Server, GitHub Enterprise Local, connected to disconnected preview
- Microsoft Tech Community, [Sovereign Private Cloud: Bringing more choice and control to AI and cloud infrastructure](https://techcommunity.microsoft.com/blog/azurearcblog/sovereign-private-cloud-bringing-more-choice-and-control-to-ai-and-cloud-infrast/4565953), October 20, 2026: Foundry Local agentic retrieval and multitenancy plans
- French Senate, [Commande publique: audition de Microsoft](https://videos.senat.fr/video.5460497_6847c70b82594.commande-publique--audition-de-microsoft), June 10, 2025: hearing of Anton Carniaux and Pierre Lagarde under oath
- ZenDiS, [openDesk über govdigital flächendeckend als SaaS beziehbar](https://www.zendis.de/newsroom/presse/pressemeldung-zendis-govdigital-opendesk-saas), October 12, 2026: about 100,000 migrated workplaces, STACKIT as first operator, production offer from January 2027
- Deutsche Rentenversicherung Bund, [openDesk als Notfallarbeitsplatz](https://www.deutsche-rentenversicherung.de/Bund/DE/Presse/Pressemitteilungen/pressemitteilungen_aktuell/2026/2026-07-21-ckki-zendis-opendesk), July 21, 2026: emergency workplace test with IONOS, STACKIT, and T-Systems
- openDesk, [Operations introduction](https://docs.opendesk.eu/operations/introduction/): openDesk component list
- Linux Foundation Insights, [Kubernetes contributors](https://insights.linuxfoundation.org/project/k8s/contributors): contributor shares by company
- Linux Foundation, [Open Infrastructure Foundation board announces intent to join the Linux Foundation](https://www.linuxfoundation.org/press/open-infrastructure-foundation-board-announces-intent-to-join-the-linux-foundation): OpenStack governance move
- PyTorch Foundation, [PyTorch Foundation welcomes vLLM](https://pytorch.org/blog/pytorch-foundation-welcomes-vllm/): vLLM foundation home
- US eCFR, [15 CFR 734.7 Published](https://www.ecfr.gov/current/title-15/section-734.7): published software outside the EAR
- US Bureau of Industry and Security, [Encryption items not subject to the EAR](https://www.bis.gov/encryption/encryption-items-not-subject-to-ear): notification rule for public encryption source code
- Linux Foundation, [Linux Foundation Europe launches](https://www.linuxfoundation.org/press/press-release/linux-foundation-europe-launches), September 14, 2022: Brussels-based European foundation
- Eclipse Foundation, [Eclipse Foundation officially transitions to EU-based organization](https://newsroom.eclipse.org/news/announcements/open-source-software-leader-eclipse-foundation-officially-transitions-eu-based), January 2021: legal seat in Brussels
- Microsoft, [Microsoft 365 Enterprise: Pläne und Preise vergleichen](https://www.microsoft.com/de-de/microsoft-365/enterprise/microsoft-365-plans-and-pricing): German list prices for Microsoft 365 E3 (€37.78), E5 (€58.13), E7 (€91.92), and Microsoft 365 Copilot (€26.00) per user and month, annual billing, without VAT
- Microsoft, [Azure Local pricing](https://azure.microsoft.com/en-us/pricing/details/azure-local/): per-core prices for L1, L2, and L3, the Windows Server subscription for guests, and the 60-day trial
- Microsoft Learn, [Overview of licensing and activation in Microsoft 365 Apps](https://learn.microsoft.com/en-us/microsoft-365-apps/licensing-activation/overview-licensing-activation-microsoft-365-apps): the requirement to reach the Office Licensing Service at least once every 30 days
- ayedo, [openDesk](https://ayedo.de/en/apps/opendesk/): published price for managed operation of one openDesk instance
- RiKuWe, [OpenDesk als Managed Service](https://rikuwe.com/services/groupware/opendesk/): published starting price for managed openDesk operation
- **Not first-party:** LicenseQ, [Microsoft 365 Local licensing: the clause that decides what it costs](https://licenseq.com/microsoft-365-local-licensing/), October 7, 2026: Exchange Server SE and SharePoint Server SE licensing, the Extended Use Rights clause, and what Microsoft 365 Local does not include
- **Not first-party:** EU Vetted, [openDesk for businesses and individuals](https://euvetted.com/insights/opendesk), December 2, 2026: openDesk partner program since September 23, 2026, no public price list, and Enterprise Edition modules
- Holger Imbery, [Digital Sovereignty Scorecard](https://github.com/holgerimbery/assets/blob/main/20261224/Digital%20Sovereignty%20Scorecard.xlsx), December 2026: SEAL scores with the reason for each, weights and formula, and the US influence ratings with sources for 28 components
- **Not first-party:** The Register, [Microsoft throws spox under the bus in ICC email flap](https://www.theregister.com/off-prem/2026/02/18/microsoft-throws-spox-under-the-bus-in-icc-email-flap/4890338?td=rt-3a), February 18, 2026: the ICC prosecutor's email case, Microsoft's statement that it did not cease or suspend services to the court, the correction request to the UK Parliament, and the court's decision to adopt openDesk
- **Not first-party:** TechCrunch, [GitHub bans users in sanctioned countries](https://techcrunch.com/2019/07/29/github-ban-sanctioned-countries/), July 29, 2019: the 2019 GitHub restrictions and the "personal communications only" wording
- **Not first-party:** Decision Achats, [Audition de Microsoft: des réponses en demi-teinte sur la souveraineté numérique](https://www.decision-achats.fr/Thematique/familles-achats-1300/it-digital-2287/Breves/audition-microsoft-reponses-demi-teinte-souverainete-numerique-482226.htm), June 10, 2025: report on the Senate hearing and the quoted answer
- **Not first-party:** various project pages and press reports on Jitsi (8x8), MinIO, Ollama, Keycloak maintainers, and Mistral investors: ownership and funding details used for the US influence ratings; the MinIO timeline after December 2025 rests on secondary sources only
