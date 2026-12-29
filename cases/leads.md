[← All projects](../README.md) · [中文](leads.zh-CN.md) · **[Open interactive case ↗](https://alexlxy1201.github.io/engineering-portfolio/leads.html)**

# X9 AI · Creator partnerships

**Creator discovery, matching and automated outreach**

X9 merges creator profiles collected by a browser extension and suggests how to collaborate. Once a reviewer chooses a creator, AI helps draft an invitation. Replies automatically update follow-up tasks.

[![Concept illustration of creator intake, matching, review and outreach.](../x9/assets/x9-system-hero.png)](https://alexlxy1201.github.io/engineering-portfolio/leads.html)

**[Compare matches ↗](https://alexlxy1201.github.io/engineering-portfolio/leads.html#match)** · [Replay workflow ↗](https://alexlxy1201.github.io/engineering-portfolio/leads.html#demo) · [Sanitized run record](../traces/leads.json)

## What changes a match?

Each comparison changes one group of inputs for the same synthetic creator. The matching service proposes a format. The operator decides whether to invite the creator.

| Input | Recommendation | Interpretation |
| --- | --- | --- |
| Full profile | Offer a gifted review | Creator A mentions a storefront and a discount code. The system suggests a product review. The operator decides whether to invite the creator. |
| Remove sales cues | Try an affiliate offer | With the same contact and video title, removing sales references from the bio and video description changes the suggestion from a gifted review to an affiliate trial. |
| Remove contact | Hold outreach | Restoring the sales cues and removing only the contact details keeps the profile available for review. Outreach is on hold. |

## From discovery to follow-up

**1. Collect and merge**　Three observations arrive in order A, B, A. The last updates A’s video information. All three observations remain available, with two distinct profiles.

**2. Match creators**　A has sales signals and a contact method. B has no contact details, so the system advises against outreach. In this scenario the reviewer selects A.

**3. Draft with AI**　Mock draft · “Hi Creator A, I enjoyed “My everyday finds”. Would you like to try a sample for a review?” A template also works when no model is configured.

**4. Handle a reply**　A simulated send opens a reminder. A simulated reply closes it and creates one task for the owner to review the response.

**5. Confirm partnership**　A simulated agreement closes the reply task. Only the sample shipment task remains open. The replay ends before fulfillment.

> The local services merged profiles, computed matches, assembled drafts and updated tasks. Inputs were synthetic, the model response was mocked and communication events were simulated. No external collection, email or shipping took place.

## My contribution

I led the system design and built the intake, deduplication and recommendation workflow. Reviewers can check source material and the reason for a match before assigning follow-up.

## System architecture

![Concept illustration of creator intake, matching, review and outreach.](../assets/leads.svg)

Each source observation is kept with the profile. Matching records a rationale for review. Once the owner prepares an invitation, conversation events update follow-up tasks.

[Product and design notes](../x9/README.md) · [Workflow design](../x9/docs/workflow-design.md) · [Appendix · Dashboard consistency](https://github.com/Alexlxy1201/engineering-portfolio/blob/6e5dd4ac5a4057e2bedced7a6397364529f2310e/cases/leads.md)
