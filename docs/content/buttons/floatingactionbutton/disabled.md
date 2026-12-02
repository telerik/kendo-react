---
title: Disabled State
description: 'Learn how to disable the KendoReact FloatingActionButton to prevent users from interacting with the main button and its dial items.'
components: ['floatingactionbutton']
slug: disabled_floatingactionbutton
position: 8
---

# FloatingActionButton Disabled State

The FloatingActionButton is enabled by default. Set its [`disabled`](slug:api_buttons_floatingactionbuttonprops#toc-disabled) prop to `true` to prevent users from interacting with the main button. The built-in item renderer also disables every dial item.

A custom [`item`](slug:api_buttons_floatingactionbuttonprops#toc-item) component receives the item and its index, but not the main button's `disabled` value. Its disabled presentation must therefore be managed separately.

The following example demonstrates how to toggle the disabled state of the FloatingActionButton.

<demo metaUrl="buttons/floatingactionbutton/disabled/func/" height="180"></demo>

## Disabled Items

By default, the FloatingActionButton items are enabled. To disable a specific item, set the [`disabled`](slug:api_buttons_floatingactionbuttonitemprops#toc-disabled) property to `true` on that item in the [`items`](slug:api_buttons_floatingactionbuttonprops#toc-items) collection. A disabled item remains visible in the dial, is exposed as disabled to assistive technologies, and does not invoke the [`onItemClick`](slug:api_buttons_floatingactionbuttonprops#toc-onitemclick) callback when users click it.

The following example disables one item while keeping the other items available.

<demo metaUrl="buttons/floatingactionbutton/items/disabled-item/func/" height="250"></demo>

## Suggested Links

-   [API Reference of the FloatingActionButton](slug:api_buttons_floatingactionbutton)
-   [API Reference of the FloatingActionButtonProps](slug:api_buttons_floatingactionbuttonprops)
