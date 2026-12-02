---
title: Disabled Items
description: 'Learn how to disable individual items in the KendoReact SegmentedControl and how disabled items behave with controlled selection.'
components: ['segmentedcontrol']
slug: disabled_segmentedcontrol
position: 8
---

# SegmentedControl Disabled Items

The SegmentedControl allows you to disable individual items so that users cannot select them. To do this, set `disabled` to `true` on the corresponding item in the [`items`](slug:api_buttons_segmentedcontrolprops#toc-items) collection. To disable all items, set `disabled` to `true` on each one.

In [controlled mode](slug:controlled_segmentedcontrol), the SegmentedControl still displays a disabled item as selected if [`value`](slug:api_buttons_segmentedcontrolprops#toc-value) matches its value. The `disabled` property prevents user selection, not a value set by the application.

The following example controls the selected item and disables the middle item.

<demo metaUrl="buttons/segmentedcontrol/disabled/" height="200"></demo>

## Suggested Links

-   [Appearance](slug:appearance_segmentedcontrol)
-   [Controlled Mode](slug:controlled_segmentedcontrol)
-   [API Reference of the SegmentedControl](slug:api_buttons_segmentedcontrolprops)
-   [API Reference of the SegmentedItemProps](slug:api_buttons_segmenteditemprops)
