---
title: Appearance
description: 'Configure the size, roundness, fill mode, and theme color of the Chips in the KendoReact ChipList to match your application design.'
components: ['chiplist']
slug: appearance_chiplist
position: 5
---

# ChipList Appearance

The ChipList provides a [`size`](slug:api_buttons_chiplistprops#toc-size) option that applies to all of its Chips. To set the roundness, fill mode, and theme color, pass a custom Chip through the [`chip`](slug:api_buttons_chiplistprops#toc-chip) property.

Apart from the default vision of the ChipList, these alternative styling options enable you to configure each individual aspect of the appearance of a ChipList.

-   [Size](#size)
-   [Roundness](#chip-roundness)
-   [Fill Mode](#chip-fill-mode)
-   [Theme Color](#chip-theme-color)

The following example demonstrates all the available appearance options of the ChipList in a single, configurable demo.

<demo metaUrl="buttons/chiplist/appearance/func/" height="250"></demo>

## Size

The KendoReact ChipList enables you to configure the size of its Chips by using the [`size`](slug:api_buttons_chiplistprops#toc-size) property.

The [`size`](slug:api_buttons_chiplistprops#toc-size) option supports the following values:

-   `small`
-   `medium`
-   `large`

If you omit the property, the active Kendo theme controls the default appearance.

The following example demonstrates how to define the size of the ChipList.

<demo metaUrl="buttons/chiplist/appearance/size/" height="100"></demo>

## Chip Roundness

The ChipList lets you apply different roundness to its Chips through the [`rounded`](slug:api_buttons_chipprops#toc-rounded) property of the custom Chip.

The [`rounded`](slug:api_buttons_chipprops#toc-rounded) option supports the following values:

-   `small`
-   `medium`
-   `large`
-   `full`
-   `none`

The following example demonstrates how to define the border radius of the ChipList Chips.

<demo metaUrl="buttons/chiplist/appearance/border-radius/" height="100"></demo>

## Chip Fill Mode

The ChipList allows you to set different fill modes for its Chips by using the [`fillMode`](slug:api_buttons_chipprops#toc-fillMode) property of the Chip.

The [`fillMode`](slug:api_buttons_chipprops#toc-fillMode) option supports the following values:

-   `solid`
-   `outline`

The following example demonstrates how to define the fill mode of the ChipList Chips.

<demo metaUrl="buttons/chiplist/appearance/fill-mode/" height="100"></demo>

## Chip Theme Color

The ChipList allows you to set different theme colors for its Chips with the [`themeColor`](slug:api_buttons_chipprops#toc-themeColor) property of the custom Chip.

The [`themeColor`](slug:api_buttons_chipprops#toc-themeColor) option supports the following values:

-   `base`
-   `info`
-   `success`
-   `warning`
-   `error`

The following example demonstrates how to define the theme color of the ChipList Chips.

<demo metaUrl="buttons/chiplist/appearance/theme-color/" height="100"></demo>

## Suggested Links

-   [API Reference of the ChipList](slug:api_buttons_chiplistprops)
-   [Chip Appearance](slug:appearance_chip)
-   [Creating Custom Styles with ThemeBuilder](slug:themebuilder)
