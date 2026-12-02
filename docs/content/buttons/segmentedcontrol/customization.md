---
title: Customization
description: 'Customize the item rendering of the KendoReact SegmentedControl with a custom item template in React projects.'
components: ['segmentedcontrol']
slug: customization_segmentedcontrol
position: 7
---

# SegmentedControl Customization

The SegmentedControl provides options for customizing the rendering of its items.

## Item Templates

The SegmentedControl lets you fully customize the visual appearance of each item through the [`itemTemplate`](slug:api_buttons_segmentedcontrolprops#itemTemplate) prop. Custom content replaces the default SVG icon and text.

The `itemTemplate` function receives the item's data ([`SegmentedItemProps`](slug:api_buttons_segmenteditemprops)) and returns a React node to render inside the item button.

The following demo shows how to use a custom template to render each item with an icon, a label, and a badge element.

<demo metaUrl="buttons/segmentedcontrol/custom-template/" height="200"></demo>

## Suggested Links

-   [Appearance](slug:appearance_segmentedcontrol)
-   [Layout Mode](slug:layout_mode_segmentedcontrol)
-   [Keyboard Navigation](slug:keyboard_navigation_segmentedcontrol)
-   [API Reference of the SegmentedControl](slug:api_buttons_segmentedcontrolprops)
-   [API Reference of the SegmentedItemProps](slug:api_buttons_segmenteditemprops)
