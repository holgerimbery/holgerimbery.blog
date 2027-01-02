---
layout: post
canonical_url: https://holgerimbery.blog/copilot-studio-agent-costs-two-admin-centers
title: "Two Admin Centers, One Agent Budget - Managing Copilot Studio Costs"
description: "Copilot Studio is moving to agents that bill for every task, and cost control is moving to spending policies in the Microsoft 365 admin center. The tools are good enough now. What most organizations lack is a cost operating model. A practical guide for architects, admins, and FinOps teams."
date: 27-01-05
author: admin
slug: copilot-studio-agent-costs-two-admin-centers
image: https://raw.githubusercontent.com/holgerimbery/holgerimbery.blog/main/holgerimbery/images/2027/01/sasun-bughdaryan-5AmcgCr8N1Y-unsplash.jpg
image_caption: Photo by <a href="https://unsplash.com/@sasun1990?utm_source=unsplash&amp;utm_medium=referral&amp;utm_content=creditCopyText">Sasun Bughdaryan</a> on <a href="https://unsplash.com/photos/a-piggy-bank-wearing-glasses-next-to-a-calculator-5AmcgCr8N1Y?utm_source=unsplash&amp;utm_medium=referral&amp;utm_content=creditCopyText">Unsplash</a>
tags:
  - agent365
  - copilotstudio
  - finops
  - governance
  - licensing
  - m365admin
  - powerplatform
featured: true
toc: true
---

{: .q-left }
> In [Agent FinOps in the Microsoft Ecosystem](https://holgerimbery.blog/agent-finops-microsoft-ecosystem) I described where Copilot Studio costs show up and which controls actually stop spending. In my article on the December Copilot Studio release, spending policies in the Microsoft 365 admin center were one of the three items I cared about most. That article stays the reference for the controls themselves. This one is about the people side: how makers, admins, and FinOps run Copilot Studio spend now that two admin centers can control it.

## Introduction

Many Copilot Studio cost conversations I have with customers start the same way. Finance sees a number on the Azure bill and asks which agent caused it. IT needs two days to answer.

Microsoft's Copilot Studio blog post from November 24, 2026, [How to manage costs for Copilot Studio agents](https://techcommunity.microsoft.com/blog/copilot-studio-blog/how-to-manage-costs-for-copilot-studio-agents/4576413), states the direction openly. The Microsoft Copilot harness, it says, "adds to a broader shift toward usage-based billing in Copilot Studio". More and more, every task an agent completes has a price.

The control point is moving at the same time, from the Power Platform admin center toward spending policies in the Microsoft 365 admin center. Both are live in the same tenant, and both can be in charge.

My position is simple. The tools are now good enough. What most organizations lack is a cost operating model: makers who measure credits per task before release, admins who own limits per environment and per agent, and one clear rule for which admin center is in charge. Without that, better tools only give you better reports about costs nobody owns.

## What Microsoft announced

The blog post describes two layers. The Power Platform admin center gives "an environment-based foundation" for managing Copilot Studio credits. Agent 365 cost management in the Microsoft 365 admin center adds spending policies for agents and environments, "with identity-scoped policies coming soon".

How both admin centers work, how the opt-in move happens, and which roles Microsoft suggests is covered in [Agent FinOps in the Microsoft Ecosystem](https://holgerimbery.blog/agent-finops-microsoft-ecosystem), so I won't repeat it here. Two details from the Learn page [Manage Copilot Studio costs in the Microsoft 365 admin center](https://learn.microsoft.com/en-us/copilot/implement/usage-based-billing-manage-copilot-studio-costs) matter for the rest of this article. Apps and workflows can't be selected one by one, so you cover them through a policy for their environment. And resource-based policies "don't apply to AI Builder features or the credits they consume".

The blog post also talks to makers. Its line is "Cost management works best when makers and admins share it." Preview shows estimated credits when you test a task, so you can compare before and after a design change. Evaluate shows an estimated credit total per evaluation run, with grading counted separately. Monitor shows final usage in analytics after a reporting delay. The example is easy to remember: "A support agent that resolves a case in three steps costs less than one that takes ten."

The forecast method multiplies monthly task volume by average credits per completed task, including failed attempts and retries. The illustration uses 1,000 simple lookups at 5 credits, 300 multistep requests at 20 credits, and 50 exception cases at 40 credits, for 13,000 credits per month in total.

## Why it matters

The first reason is the license assumption. The Learn page [Manage costs for agents powered by the Microsoft Copilot harness](https://learn.microsoft.com/en-us/power-platform/admin/manage-usage-microsoft-copilot-harness) says building, testing, evaluating, and running these agents can consume Copilot Credits, and "This usage isn't included with a user's Microsoft 365 Copilot license." In my projects, this sentence surprises business sponsors most. They bought Microsoft 365 Copilot, so they assume agents built on top of it are covered. For harness agents that is wrong. A pilot team can spend real credits before anyone outside it knows the agent exists.

The second reason is that usage billing changes who causes cost. With a per-user license, procurement makes the cost decision once a year. With per-task billing, every design decision a maker takes is also a cost decision. How many steps the agent plans, how often it searches, what it does when a tool call fails.

The third reason is the two admin centers. During the opt-in period both are valid. Which one controls an environment depends only on whether someone created a Microsoft 365 policy for it. That works when one team decides it on purpose. It fails when the Power Platform team and the Microsoft 365 team each believe the other owns the budget.

I would push back on one part of Microsoft's framing. The post presents the Microsoft 365 admin center as the way forward, and I agree with the direction. But newer does not mean ready for every environment today. Identity-scoped policies are still coming. AI Builder is excluded. Apps and workflows can't be targeted on their own. For some environments the Power Platform admin center remains the better home for now, and that is a valid architecture decision.

## Architecture implications

**The environment is your cost model.** Both admin centers work per environment or per agent, never per maker, so the environment layout decides what you can charge back. If five teams share one environment, no admin center will tell you which team spent what. The chargeback pattern is in [Agent FinOps in the Microsoft Ecosystem](https://holgerimbery.blog/agent-finops-microsoft-ecosystem). The short version: one environment per business unit or product, each with a named owner.

**AI Builder decides where an environment can live.** Learn explains that AI Builder powers prompts used as tools, in topics, and as nodes in agent flows, and it tells you not to move agents, workflows, or environments that use AI Builder into these policies. Most enterprise environments I review have at least one agent with a prompt somewhere, so a mixed environment can't move cleanly. I now treat "does this agent use AI Builder prompts" as an environment placement question at design time, not as a detail for the migration week.

**The long tail drives the forecast.** Look at Microsoft's own example again. The 50 exception cases are about 3.7% of the 1,350 tasks, but at 2,000 credits they are about 15% of the monthly total. The 1,000 simple lookups are about 74% of the tasks and only about 38% of the credits. That matches what I see in real agents. The cost sits in the messy paths: the third tool call, the retry after a timeout, the clarifying question that restarts a plan. An exception path that hands over to a person early is often the cheapest design change available.

**Some costs arrive per interaction, not per task.** The Customer Conversation harness is a good reminder. According to [Manage costs for agents powered by the Customer Conversation harness](https://learn.microsoft.com/en-us/power-platform/admin/manage-usage-customer-conversation-harness), each voice biometric enrollment or authentication interaction consumes 6 credits. A voice agent that authenticates every caller pays that before any work starts, and a forecast built only on tasks misses it.

**Moving between admin centers has no gap, but it can remove a cap.** The switch and the fallback are clean. The risk is in the new policy itself. You can choose No limit or a monthly limit, plus an optional per-agent limit. An environment with tight per-agent limits in the Power Platform admin center can end up with no ceiling if the new policy is created in a hurry. The linked billing plan also stops applying. Microsoft doesn't describe on that page how existing Azure tags and chargeback on the old billing plan relate to the new policy's billing method. I test that in a non-production environment before I touch production.

## Governance implications

The blog says makers and admins should share cost management. I agree, but sharing without clear roles is how a cost ends up owned by nobody. In my projects the split looks like this.

The maker owns the design and the credits per completed task, measured in Preview and Evaluate before release. The environment admin owns the limits for that environment and its agents, and watches consumption. Whoever runs spending policies needs the matching Microsoft 365 role, because Power Platform roles don't carry over (the role mapping is in the FinOps article). FinOps owns the forecast and the monthly reconciliation against the invoice.

The second governance point is that cost control is not access control. The harness page says it "doesn't have its own maker-access setting", and that choosing a group in the Copilot Studio authors setting doesn't automatically remove access from users outside that group. Credit allocations and agent limits "don't control who is an approved author". I have seen admins set a small allocation and assume it stops people from building. It stops consumption, sometimes for legitimate users, while the wrong people keep authoring access.

The third point is the rule for which admin center is in charge. This is the rule I use with customers, and it is my rule, not Microsoft's. Every environment that consumes Copilot Credits is managed in exactly one admin center, and that choice is recorded in the environment inventory with a named owner. Environments that use AI Builder prompts stay in the Power Platform admin center until Microsoft changes that exclusion. New environments without AI Builder, especially those hosting harness agents, go to the Microsoft 365 admin center with a Specific environments policy. Nobody creates an All environments policy while a single environment still uses AI Builder.

This is the decision aid I use when an environment owner asks which control to apply.

| Control | Where | Stops spending? | Use it when |
|---|---|---|---|
| Credit allocation, tenant draw off | Power Platform admin center | Yes for prepaid, not for a linked pay-as-you-go plan | You want a fixed prepaid budget per environment |
| Agent limit with Stop usage | Power Platform admin center | Yes, for that agent | One agent needs a hard ceiling |
| Pay-as-you-go billing plan | Power Platform admin center | No, Azure budgets only notify | You need Azure chargeback and accept no ceiling |
| Spending policy, Specific environments | Microsoft 365 admin center | Yes, if you set a limit | The environment has no AI Builder and you want one policy view |
| Per-agent limit inside a policy | Microsoft 365 admin center | Yes, for each agent in scope | Several agents share an environment budget |
| Spending policy, All environments | Microsoft 365 admin center | Yes, if you set a limit | Only when no environment uses AI Builder |

{: .caution }
Estimates and dashboards are not your bill. The blog is clear that "The estimate is for comparing designs, not a bill", and Monitor shows final usage only after a reporting delay. Reconcile against the monthly invoice.

Agent 365 Business Analytics adds agent cost views in December 2026, according to Microsoft's FinOps for AI blog from November 17. I haven't used them in a customer tenant yet, so they are not the basis of my monthly review.

## Practical recommendations

These are the steps I have taken in customer projects, and the ones I will keep using as identity-scoped policies arrive.

1. **Write down the admin center for every environment.** One column in the environment inventory: Power Platform admin center or Microsoft 365 admin center, plus the owner.
2. **Make credits per completed task a release criterion.** Makers test the main tasks in Preview, run an evaluation, and record the estimated credits per task. A design change that cuts steps gets measured before and after.
3. **Forecast by task type, not by average.** Split expected volume into simple, multistep, and exception tasks, include failed attempts and retries, and add fixed costs such as voice biometrics.
4. **Inventory AI Builder use before any move.** Find every agent and flow with prompts. Those environments stay in the Power Platform admin center, or you split the prompt-heavy agents into their own environment first.
5. **Move one environment at a time.** Use Specific environments. Set the monthly limit and per-agent limits in the new policy before you link the environment, never No limit. Wait the 12 minutes, then check the indicator in the Power Platform admin center that shows the environment is now managed by the Microsoft 365 policy.
6. **Assign the Microsoft 365 roles explicitly.** AI Administrator for whoever manages policies, AI Reader for environment admins and finance.
7. **Separate who can build from how much they can spend.** Review the Copilot Studio authors setting and existing access, then set limits. Pair every tight limit with a documented way to request more capacity.
8. **Reconcile monthly against the invoice.** One meeting with the Power Platform admin, the Microsoft 365 admin, and FinOps.

## Conclusion

Between the Power Platform admin center and Agent 365 cost management, Copilot Studio now has controls that stop spending per environment and per agent, and makers have estimates they can use during design. The gaps are known: AI Builder sits outside the new policies, identity-scoped policies are not there yet, and dashboards lag the bill.

The harder work is organizational. Someone has to decide which admin center owns each environment, makers have to own credits per completed task, and admins have to own limits instead of only watching reports. No admin center ships that for you.

The next step I take with each customer is small. We pick one non-production environment without AI Builder prompts, measure credits per completed task for its two busiest agents, and move it to a Specific environments policy with limits set. That result shapes the rule for every other environment.

## Sources

- Microsoft Copilot Studio Blog, [How to manage costs for Copilot Studio agents](https://techcommunity.microsoft.com/blog/copilot-studio-blog/how-to-manage-costs-for-copilot-studio-agents/4576413), November 24, 2026: shift toward usage-based billing, the two admin center layers, identity-scoped policies coming soon, Preview, Evaluate and Monitor estimates, the forecast method and its example, Power Platform admin center controls
- Microsoft Learn, [Manage Copilot Studio costs in the Microsoft 365 admin center](https://learn.microsoft.com/en-us/copilot/implement/usage-based-billing-manage-copilot-studio-costs), last updated November 3, 2026: Specific environments advice, 12 minutes to apply, policy limits and per-agent limits, apps and workflows, AI Builder exclusion, removal of allocations and billing plans
- Microsoft Learn, [Manage costs for agents powered by the Microsoft Copilot harness](https://learn.microsoft.com/en-us/power-platform/admin/manage-usage-microsoft-copilot-harness), last updated November 12, 2026: usage not included in the Microsoft 365 Copilot license, no separate maker-access setting, authors group behavior, allocations and limits versus author control, Azure budgets only notify
- Microsoft Learn, [Manage costs for agents powered by the Customer Conversation harness](https://learn.microsoft.com/en-us/power-platform/admin/manage-usage-customer-conversation-harness), last updated October 21, 2026: 6 credits per voice biometric enrollment or authentication interaction
- Microsoft FinOps for AI Blog, Introducing Microsoft Agent 365 Business Analytics, November 17, 2026: agent cost views planned for December 2026
- Related articles on this blog: [Agent FinOps in the Microsoft Ecosystem](https://holgerimbery.blog/agent-finops-microsoft-ecosystem) (how both admin centers work, the opt-in move, roles, chargeback), [Understanding Microsoft Copilot Licensing](https://holgerimbery.blog/copilot-pricing-licenses-and-credits), and Copilot Studio in December: MCP Apps, a Real CLI and Budget Controls in One Release
