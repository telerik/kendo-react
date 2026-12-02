---
title: Disabled State
description: 'Learn how to disable the KendoReact DropDownButton and how to disable individual items in its popup.'
components: ['dropdownbutton']
slug: disabled_dropdownbutton
position: 7
---

# DropDownButton Disabled State

The DropDownButton is enabled by default. Set its [`disabled`](slug:api_buttons_dropdownbuttonprops#toc-disabled) prop to `true` to prevent users from interacting with it.

The following example demonstrates how to toggle the disabled state of the DropDownButton.

<demo metaUrl="buttons/dropdownbutton/disabled/func/" height="190"></demo>

## Disabled Items

All items in the DropDownButton popup are enabled by default. To disable a specific item, set `disabled` to `true` on that item in the [`items`](slug:api_buttons_dropdownbuttonprops#toc-items) collection. A disabled item remains visible in the popup, but users cannot select it.

The following example demonstrates how to disable and enable an item in the popup.

<demo metaUrl="buttons/dropdownbutton/disabled-items/func/" height="240"></demo>

## Suggested Links

-   [API Reference of the DropDownButton](slug:api_buttons_dropdownbuttonprops)
