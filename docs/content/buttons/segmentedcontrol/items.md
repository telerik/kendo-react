---
title: Data Binding
description: 'Bind the KendoReact SegmentedControl to a collection of items and set the value, text, icon, title, and disabled state of each item.'
components: ['segmentedcontrol']
slug: items_segmentedcontrol
position: 2
---

# SegmentedControl Data Binding

The SegmentedControl renders its buttons from a collection of [`SegmentedItemProps`](slug:api_buttons_segmenteditemprops) objects that you pass to the [`items`](slug:api_buttons_segmentedcontrolprops#items) prop.

## Item Fields

Each item in the array can define the following fields:

-   [`value`](slug:api_buttons_segmenteditemprops#value)&mdash;The unique identifier of the item. The SegmentedControl compares it with its `value` or `defaultValue` to determine the selected item. For more details, refer to the [Controlled Mode](slug:controlled_segmentedcontrol) article.
-   [`text`](slug:api_buttons_segmenteditemprops#text)&mdash;The text content of the button.
-   [`svgIcon`](slug:api_buttons_segmenteditemprops#svgIcon)&mdash;An SVG icon to render inside the button. For more details, refer to the [Icon Options](slug:icons_segmentedcontrol) article.
-   [`iconClassName`](slug:api_buttons_segmenteditemprops#iconClassName)&mdash;A CSS class applied to the icon of the selected item.
-   `disabled`&mdash;Determines whether the button is disabled. For more details, refer to the [Disabled Items](slug:disabled_segmentedcontrol) article.
-   [`title`](slug:api_buttons_segmenteditemprops#title)&mdash;Sets the `title` attribute of the button.

The following example demonstrates how to bind a collection of items to the SegmentedControl.

<demo metaUrl="buttons/segmentedcontrol/items/" height="150"></demo>

## Suggested Links

-   [Controlled Mode](slug:controlled_segmentedcontrol)
-   [Icon Options](slug:icons_segmentedcontrol)
-   [API Reference of the SegmentedControl](slug:api_buttons_segmentedcontrolprops)
-   [API Reference of the SegmentedItemProps](slug:api_buttons_segmenteditemprops)
