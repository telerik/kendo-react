---
title: Disabled State
description: 'Learn how to disable the KendoReact SplitButton, including its main action, and how to disable popup items.'
components: ['splitbutton']
slug: disabled_splitbutton
position: 8
---

# SplitButton Disabled State

The SplitButton is enabled by default. Set its [`disabled`](slug:api_buttons_splitbuttonprops#toc-disabled) prop to `true` to disable the main action and the dropdown button.

The following example demonstrates how to toggle the disabled state of the SplitButton.

<demo metaUrl="buttons/splitbutton/disabled/func/" height="180"></demo>

## Disabled Items

All items in the SplitButton popup are enabled by default. To disable a specific item, set `disabled` to `true` on that item in the [`items`](slug:api_buttons_splitbuttonprops#toc-items) collection. A disabled item remains visible in the popup, but users cannot select it.

The following example demonstrates a SplitButton with a disabled item in its popup.

<demo metaUrl="buttons/splitbutton/disabled-items/func/" height="220"></demo>

## Suggested Links

-   [API Reference of the SplitButton](slug:api_buttons_splitbuttonprops)
