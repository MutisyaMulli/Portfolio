---
title: Review a documentation pull request
description: A walkthrough for reviewers with no developer background.
---

Use this guide if you have been asked to check an Orchard help article before it is
published. You don't need developer experience.

:::tip[The short version]
Open the pull request from your email, read the article in the **Files** tab, comment on
anything wrong, then approve.
:::

## Open the pull request

1. Open the email that says you have been added as a reviewer.
2. Select the link in the email.
3. Select the **Files** tab. You can ignore the other tabs.

Think of the article as a document with tracked changes. It is the same text that goes live
after the change is merged.

## Read the changes

In the **Files** tab, green lines were added and red lines were removed. Unmarked lines are
there to give you context.

You might see markup such as `<p>` or `<span>`. Read the words between the tags, or switch
the view to **Preview** to see a formatted page.

:::caution
The preview is not the final design. Fonts, colours and layout are applied when the site is
published, so don't report them as defects.
:::

As you read, check that:

- the feature works the way the article says
- button, menu and field names match the product
- you can confirm everything it describes
- there are no garbled characters or awkward sentences
- the screenshots match the current screens

## Leave a comment

1. Select the line you want to change.
2. Start your comment with a tag, so it reaches the right person faster.
3. Say what is wrong and what it should say.
4. Select **Comment**.

| Tag | Use it for | Example |
| --- | --- | --- |
| `[CONTENT]` | Wrong or missing information | "Say that discounts don't apply to gift cards." |
| `[PROCEDURE]` | A wrong or incomplete step | "Step 3 should say to save before leaving the page." |
| `[TERMINOLOGY]` | A wrong name | "The button is called **Recalculate**, not **Refresh**." |
| `[SCREENSHOT]` | A missing or outdated image | "This dialog has been redesigned." |
| `[STYLE]` | Tone or wording | "This is too technical for a store manager." |

## Approve the change

When your comments have been dealt with, select **Approve**. Approving is not the same as
publishing: check that the pull request shows **Completed** before you tell anyone the
article is live.

## Common questions

### The change was merged before I could comment

Comments on a completed pull request might not be seen. Ask the author for a new change and
describe the correction there.

### Do I need to fix formatting problems?

No. Concentrate on whether the content is correct. The writing team handles formatting.
