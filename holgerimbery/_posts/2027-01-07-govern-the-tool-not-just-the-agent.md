---
layout: post
canonical_url: https://holgerimbery.blog/govern-the-tool-not-just-the-agent
title: "Govern the Tool, Not Just the Agent"
description: "Agents are only as risky as the tools they can call. A look at Foundry Toolbox, MCP traffic through your own API gateway, and Agent 365 tool controls, and why architects should build a tool catalog before they build an agent list."
date: 27-01-07
author: admin
slug: govern-the-tool-not-just-the-agent
image: https://raw.githubusercontent.com/holgerimbery/holgerimbery.blog/main/holgerimbery/images/2027/01/anton-savinov-2Qlj2Gaft7w-unsplash.jpg
image_caption: Photo by <a href="https://unsplash.com/@tonchik?utm_source=unsplash&amp;utm_medium=referral&amp;utm_content=creditCopyText">Anton Savinov</a> on <a href="https://unsplash.com/photos/a-bunch-of-tools-hanging-up-on-a-wall-2Qlj2Gaft7w?utm_source=unsplash&amp;utm_medium=referral&amp;utm_content=creditCopyText">Unsplash</a>
tags:
  - agent365
  - agentgovernance
  - aigateway
  - apimanagement
  - azurefoundry
  - copilotstudio
  - mcp
  - microsoftfoundry
  - toolbox
featured: true
toc: true
---

{: .q-left }
> In my article on [Agent 365 and third-party agents](https://holgerimbery.blog/agent-365-third-party-agents-entra-agent-id) I wrote that seeing an agent is not the same as controlling it. This one looks at where control actually happens: the tools. Microsoft now offers tool-level controls in three places: Foundry Toolbox, MCP traffic through your own API gateway, and Agent 365. Here is where each fits, where I disagree with the framing, and why the tool catalog comes before the agent list.

## Introduction

An agent inventory is a good start, but it rarely answers what the security team cares about: what those agents can do. An agent by itself does little harm. The risk starts when it calls a tool. A tool call is where data leaves the tenant and where records change. Two agents with different instructions but the same tools have roughly the same blast radius.

In November 2026, Microsoft published several changes that move governance closer to the tool. Together, they let an architect treat the tool as the unit of control. That is the design I argue for here.

## What Microsoft announced

**Foundry Toolbox and Tool Search.** The Foundry Blog post from November 21, 2026 describes it in one sentence: "A Toolbox in Microsoft Foundry is a centrally managed, versioned collection of tools exposed through a Model Context Protocol (MCP)-compatible endpoint." One Toolbox can combine an OpenAPI service, a remote MCP server and built-in Foundry tools. The documented integrations include Microsoft Agent Framework, LangGraph and GitHub Copilot in VS Code. You test at the version-specific endpoint, and when you promote a version to default, agents on the stable endpoint pick it up without redeployment. With Tool Search enabled, the initial tool list the agent sees contains only `tool_search`, `call_tool` and any pinned tools. The agent discovers the rest on demand. In Microsoft's demo, the Toolbox-backed agent used fewer input tokens than the agent with inline tools.

The November 18 post adds a Toolbox monitor dashboard (adoption, success rates, errors, consumption) and a "Tool policy (preview)" that uses "Azure Policy and project configurations to enforce approved-tool configurations across Foundry agents and toolboxes". Toolboxes are also available in GitHub Copilot with Entra sign-in in VS Code.

**MCP traffic through your own gateway.** Azure update 581498 from November 24 (I read it through a public mirror, not the original page) says that, in public preview, Foundry Agent Service can route MCP tool traffic through existing AI Gateway or Azure API Management endpoints. The gateway can apply access controls and policies, publish approved tools behind one endpoint, and expose logs and traces for MCP tool calls. Two lines in that update matter a lot. "Foundry does not automatically register the MCP server or replace direct endpoints." And the preview is not covered by a production SLA.

**Agent 365 tool controls.** At Ignite on November 17, the Copilot Blog announced new controls in Agent 365 for agent tools, "including model context protocol (MCP) servers, plugins, and skills". An Ignite session showed blocking unsanctioned tools while still allowing approved users to use them.

On the Microsoft 365 side, the October 2026 entry in the Microsoft 365 Copilot extensibility what's new page describes a Package Management API that can list plugins, MCP servers and skills and filter requests for them. And the SPFx roadmap post from November 24 states that plugins are managed in the Microsoft 365 admin center under Agents and Tools, deployed to the whole organization or to specific users and groups.

## Why it matters

If I can only govern at the agent level, I approve each agent as a whole package. That works for five agents, not for fifty.

Governing the tool instead changes the math. A CRM update tool gets reviewed once, by the people who own the CRM. Every agent that uses it inherits that review. That is how we already govern APIs.

I want to push back on one part of Microsoft's framing here. Both Foundry posts lead with reuse and efficiency. Those are real benefits. But a shared tool is also a shared point of exposure. If a Toolbox combines an OpenAPI service, a remote MCP server and built-in tools, then every agent connected to that Toolbox can reach all three, subject to whatever authentication you configured downstream. Microsoft says this plainly in the same post: "Before sharing a Toolbox across agents, configure downstream authentication." For me that is the most important sentence in the post. Reuse without an owner and an approval rule just spreads risk faster.

The second assumption I want to challenge is that Tool Search is mainly a cost feature. Yes, a smaller initial tool list means fewer input tokens, and the demo showed that. But with inline tools, a reviewer sees in the agent definition what it might call. With Tool Search, the visible list is `tool_search`, `call_tool` and a few pinned tools, and what gets called depends on what the search returns. The real tool surface of that agent is now the whole Toolbox, not the short list in its definition. (The cost side is in my living [Agent FinOps article](https://holgerimbery.blog/agent-finops-microsoft-ecosystem).)

## Architecture implications

In my view, the three control points are not alternatives. They sit at different layers, and most enterprise customers I work with will end up using more than one.

Foundry Toolbox is the packaging and lifecycle layer. It decides which tools, in which version, an agent can see, and it handles promotion and monitoring. It fits best where agents are built in Foundry or in the documented frameworks.

Your own API gateway is the traffic and policy layer. It records what went over the wire and whether it was allowed. This is where I expect large customers to get value fastest, because they already run Azure API Management with policies for authentication, throttling and logging. MCP tool calls from Foundry agents can now go through the same controls. That reuse of existing API management investment is, for me, the quiet highlight of November.

There is a catch, and it is in Microsoft's own wording. Foundry does not automatically register the MCP server or replace direct endpoints. So the gateway only governs traffic that you actually send through it. If the MCP server is still reachable directly, an agent or a maker can bypass the gateway. The gateway control is only as strong as the network and identity setup on the MCP server itself. I plan to lock the backend so it accepts calls only from the gateway. Without that, the gateway becomes a recommended path rather than an enforced one.

Agent 365 is the tenant control layer for the Microsoft 365 side. It decides which MCP servers, plugins and skills are allowed, and for whom. Blocking an unsanctioned tool while allowing approved users is the targeted control I have been missing.

The honest gap is that these layers do not share one catalog today. A tool can live in a Foundry Toolbox, be published behind an API Management endpoint, and be registered as an MCP server that Agent 365 governs. Microsoft has not said that these views are linked. So the catalog has to live somewhere you own.

The table below is how I currently decide where a tool goes.

| Criterion | Inline tool | Foundry Toolbox | Gateway-routed MCP |
|---|---|---|---|
| Used by | One agent | Several Foundry agents | Agents across teams and platforms |
| Owner | Agent team | Tool owner | API platform team plus tool owner |
| Versioning | With the agent | Version-specific and default endpoints | Through gateway and backend |
| Review effort | Per agent | Once per Toolbox version | Once per published tool |
| Visibility of calls | Agent tracing | Toolbox monitor dashboard | Gateway logs and traces per call |
| Maturity | Established | Tool policy in preview | Public preview, no production SLA |
| Good fit | Prototypes, one-off tools | Shared tool sets in Foundry | Regulated data, existing APIM estate |

## Governance implications

If the tool is the unit of control, then the tool catalog is the core governance artifact. The agent list becomes a derived view: which agents consume which approved tools.

The starter MCP inventory in [Multi-Agent Orchestration with Copilot Studio, Part 2](https://holgerimbery.blog/copilot-studio-orchestration-part2) was my first step toward this list. In my projects, a useful catalog entry has a small number of fields. It needs a named business owner and a named technical owner. It needs a data classification for what the tool reads and what it writes. It needs a clear statement of whether the tool only reads or also changes data, because that drives the approval path. It needs a version, who approved it, and where it is published.

Approval rules follow from that. A read-only tool over public or internal data can go through a light review. A tool that writes to a system of record, or that reads confidential data, needs the system owner's sign-off, and I want that sign-off tied to a specific version. The Toolbox model supports this, but it also means promotion to default is a change to every agent on the stable endpoint at once. Microsoft presents "no redeployment" as a convenience. I want promotion to default treated like a production release, with the same approval.

Tool Search needs its own rule. For review purposes, I treat an agent with Tool Search enabled as having access to everything in its Toolbox. If a tool should never be called by a given agent, it does not belong in that agent's Toolbox, pinned or not.

On the preview question, I am careful. Tool policy in Foundry is in preview. Gateway routing is in public preview and not covered by a production SLA. That does not rule it out, but a production agent should not depend on it without a fallback plan. I will pilot the gateway pattern on non-critical tools first.

Microsoft has not said how Agent 365 tool controls relate to Foundry tool policy, so I treat them as two separate enforcement points that need the same catalog behind them.

## Practical recommendations

1. **Start the tool catalog before the next agent.** I put every tool an agent can call into one list with a business owner, a technical owner, a data classification and a read or write flag.
2. **Tie approval to versions, not names.** A tool approved in one version is not automatically approved in the next. I use the version-specific Toolbox endpoint for testing and treat promotion to default as a release that needs the tool owner's approval.
3. **Configure downstream authentication before sharing.** Before any Toolbox is shared across agents, I check how each tool authenticates to its backend and whose identity it uses. Teams skip this step most often. I made the same point for [MCP apps in Copilot Studio](https://holgerimbery.blog/copilot-studio-mcp-apps-msagent-cli-spending-policies), where tool access also stays under the existing connection and authentication controls.
4. **Split toolboxes by risk.** Read-only tools over internal data go in one Toolbox. Tools that write to systems of record go in another, with fewer consumers. With Tool Search, this split is what limits discovery.
5. **Route high-risk MCP traffic through API Management, and close the back door.** Where a customer already runs Azure API Management, I will pilot gateway routing and make the MCP server reachable only from the gateway.
6. **Keep a fallback while gateway routing is in preview.** I document how a production agent fails safely if the gateway path breaks.
7. **Use Agent 365 to block by default on the Microsoft 365 side.** I plan to block unsanctioned MCP servers, plugins and skills, then allow approved ones for specific users and groups. For Copilot Studio, the connector and MCP policies from [Power Platform Governance, Part 2](https://holgerimbery.blog/powerplatform-governance-part-2) still apply.
8. **Review monitoring by tool, not by agent.** The Toolbox monitor dashboard and gateway traces show success rates, errors and consumption per tool. The tool owner is the person who can fix a failing tool.

## Conclusion

Microsoft shipped three tool-level controls in November, at different layers and maturity. Foundry Toolbox gives tools a lifecycle. Your own API gateway gives tool traffic a policy and an audit trail. Agent 365 gives Microsoft 365 admins an allow or block decision for MCP servers, plugins and skills.

What Microsoft has not given us is a single catalog that ties these together, and I do not think we should wait for one. The catalog is an architecture decision, not a product feature.

My next step with the customers I am working with is a short workshop with the API platform team and the owners of the two or three systems that agents write to most. We will list the tools those agents call today, assign owners, and decide which of them go into a Toolbox, which go behind the gateway, and which get blocked. If you only do one thing after reading this, do that inventory for your own write-capable tools.

## Sources

* Microsoft Foundry Blog (Tech Community), [From inline tools to a shared Toolbox in Microsoft Foundry](https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/from-inline-tools-to-a-shared-toolbox-in-microsoft-foundry/4575475), November 21, 2026: Toolbox definition, tool types, integrations, Tool Search behavior, downstream authentication guidance, versioned endpoints, token comparison in the demo
* Microsoft Foundry Blog, [Build once, reuse across your agent fleet: tools and toolboxes in Foundry](https://devblogs.microsoft.com/foundry/build-once-reuse-across-your-agent-fleet-tools-and-toolboxes-in-foundry/), November 18, 2026: Toolbox monitor dashboard, Tool policy (preview), toolboxes in GitHub Copilot with Entra sign-in
* Microsoft Learn, [Toolbox overview](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/toolbox-overview): Toolbox concepts
* Microsoft Agent 365 Blog (Tech Community), [What's new in Microsoft Agent 365 at Ignite 2026](https://techcommunity.microsoft.com/blog/agent-365-blog/whats-new-in-microsoft-agent-365-ignite-2026/4571753), November 2026: Agent 365 announcements at Ignite
* Microsoft Copilot Blog, [Copilot at Microsoft Ignite: expanding what's possible with intelligence built for work](https://www.microsoft.com/en-us/copilot/blog/2026/11/17/copilot-at-microsoft-ignite-expanding-whats-possible-with-intelligence-built-for-work/), November 17, 2026: Agent 365 controls for MCP servers, plugins and skills
* Microsoft Learn, [What's new in Microsoft 365 Copilot extensibility](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/whats-new), October 2026 entry: Package Management API for plugins, MCP servers and skills
* Microsoft Azure Updates, Azure update 581498, November 24, 2026 (read through a public mirror, no public Microsoft link retrieved): MCP tool traffic through AI Gateway or Azure API Management in public preview, no automatic registration, no production SLA
* Microsoft SharePoint Framework roadmap post, November 24, 2026 (no link retrieved): plugins managed in the Microsoft 365 admin center under Agents and Tools
* Related articles on this blog: [Agent 365 Now Sees Agents from Salesforce, Google and AWS](https://holgerimbery.blog/agent-365-third-party-agents-entra-agent-id) (December 22, 2026), [Copilot Studio in December: MCP Apps, a Real CLI and Budget Controls in One Release](https://holgerimbery.blog/copilot-studio-mcp-apps-msagent-cli-spending-policies) (December 15, 2026), [Agent FinOps in the Microsoft Ecosystem](https://holgerimbery.blog/agent-finops-microsoft-ecosystem) (living article), [Multi-Agent Orchestration with Copilot Studio, Part 2: In Practice](https://holgerimbery.blog/copilot-studio-orchestration-part2) (July 11, 2026), [Power Platform Governance: A Practitioner's Reference (Part 2)](https://holgerimbery.blog/powerplatform-governance-part-2) (May 23, 2026)
