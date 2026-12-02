---
title: Appearance
description: 'Configure the size of the items in the KendoReact SegmentedControl to match your application design and layout needs.'
components: ['segmentedcontrol']
slug: appearance_segmentedcontrol
position: 6
---

# SegmentedControl Appearance

The SegmentedControl provides predefined appearance options such as different sizes and border radii. If you omit an appearance property, the active Kendo theme supplies its default value. To control how item widths are distributed, see [Layout Mode](slug:layout_mode_segmentedcontrol).

Apart from the default vision of the SegmentedControl, these alternative styling options enable you to configure each individual aspect of the appearance of a SegmentedControl.

-   [Size](#segmentedcontrol-size)
-   [Roundness](#segmentedcontrol-roundness)

The following example demonstrates all the available appearance options of the SegmentedControl in a single, configurable demo.

<demo metaUrl="buttons/segmentedcontrol/appearance/func/" height="250"></demo>

## Size

The KendoReact SegmentedControl enables you to configure the size of its items by using the [`size`](slug:api_buttons_segmentedcontrolprops#toc-size) property.

The [`size`](slug:api_buttons_segmentedcontrolprops#toc-size) option supports the following values:

-   `xs`
-   `small`
-   `medium`
-   `large`

The following example demonstrates how to define the size of the SegmentedControl.

<demo metaUrl="buttons/segmentedcontrol/sizes/" height="320"></demo>

## Roundness

The SegmentedControl provides the [`rounded`](slug:api_buttons_segmentedcontrolprops#rounded) property that enables you to control the border radius of the component. The theme applies the matching border radius to the selection indicator and the items, so they stay aligned with the outer edge of the component.

The [`rounded`](slug:api_buttons_segmentedcontrolprops#rounded) option supports the following values:

-   `none`
-   `small`
-   `medium`
-   `large`
-   `full`

<demo metaUrl="buttons/segmentedcontrol/rounded/" height="420"></demo>

## Suggested Links

-   [Icon Options](slug:icons_segmentedcontrol)
-   [Layout Mode](slug:layout_mode_segmentedcontrol)
-   [Customization](slug:customization_segmentedcontrol)
-   [Keyboard Navigation](slug:keyboard_navigation_segmentedcontrol)
-   [API Reference of the SegmentedControl](slug:api_buttons_segmentedcontrolprops)
-   [API Reference of the SegmentedItemProps](slug:api_buttons_segmenteditemprops)
