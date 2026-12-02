---
title: Customization
description: 'Customize how the KendoReact ChipList renders its Chips, including item-specific styling, icons, and avatars.'
components: ['chiplist']
slug: customization_chiplist
position: 6
---

# ChipList Customization

The ChipList provides options for customizing the Chip rendered for each of its items.

The component enables you to:

-   [Render custom Chips](#rendering-chips)
-   [Display icons](#displaying-icons)
-   [Display avatars](#displaying-avatars)

## Rendering Chips

By passing your own React component to the [`chip`](slug:api_buttons_chiplistprops#toc-chip) prop, you can add item-specific styling or content. The component receives the [`ChipProps`](slug:api_buttons_chipprops) of the item, including [`dataItem`](slug:api_buttons_chipprops#toc-dataItem), [`text`](slug:api_buttons_chipprops#toc-text), and [`value`](slug:api_buttons_chipprops#toc-value). Render the `Chip` component with the received props to retain its built-in behavior.

The following demo colors each Chip based on its item data.

<demo metaUrl="buttons/chiplist/binding/customization/func/" height="320"></demo>

## Displaying Icons

The default ChipList renderer displays the `svgIcon` field of an item. To map another data field to an icon, or to display a font icon, pass a custom Chip through `chip`. The custom renderer receives `ChipProps`, including `dataItem`.

### Using SVG Icons

Use the Chip's [`svgIcon`](slug:api_buttons_chipprops#toc-svgicon) prop for an SVG icon definition. For available icons, see the [list of SVG icons](https://www.telerik.com/design-system/docs/foundation/iconography/icon-list/). The following demo maps each item's `icon` field to `svgIcon`.

<demo metaUrl="buttons/chiplist/appearance/svg-icons/" height="120"></demo>

### Using Font Icons

Use the Chip's [`icon`](slug:api_buttons_chipprops#toc-icon) prop for a font icon name. For available icons, see the [list of font icons](https://www.telerik.com/design-system/docs/foundation/iconography/icon-list/). The following demo maps each item's `icon` field to `icon`.

<demo metaUrl="buttons/chiplist/appearance/icon/" height="120"></demo>

## Displaying Avatars

To display an avatar for each item, pass a custom Chip through `chip` and set its [`avatar`](slug:api_buttons_chipprops#toc-avatar) prop to an object with `image` and `imageAlt`. Use `rounded` to configure the shape of the avatar.

The following demo displays an image avatar in each Chip.

<demo metaUrl="buttons/chiplist/appearance/avatar/" height="120"></demo>

## Suggested Links

-   [ChipList Appearance](slug:appearance_chiplist)
-   [Chip Customization](slug:customization_chip)
-   [Chip Icon Options](slug:icons_chip)
-   [API Reference of the ChipList](slug:api_buttons_chiplistprops)
-   [API Reference of the Chip](slug:api_buttons_chipprops)
