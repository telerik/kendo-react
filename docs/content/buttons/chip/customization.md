---
title: Customization
description: 'Customize the avatar, select icon, and remove icon of the KendoReact Chip to match your application in React projects.'
components: ['chip']
slug: customization_chip
position: 7
---

# Chip Customization

The Chip provides options for customizing its avatar and its select and remove icons.

The component enables you to:

-   [Display avatars](#displaying-avatars)
-   [Customize the select icon](#customizing-the-select-icon)
-   [Customize the remove icon](#customizing-the-remove-icon)

## Displaying Avatars

To provide visual recognition and improve the end user interactions with your app, you can show an avatar in your Chip components. To achieve this, use the [`avatar`](slug:api_buttons_chipprops#toc-avatar) property, which accepts a [`ChipAvatarProps`](slug:api_buttons_chipavatarprops) object.

To show an image avatar, specify the image source and its alternative text through [`image`](slug:api_buttons_chipavatarprops#toc-image) and [`imageAlt`](slug:api_buttons_chipavatarprops#toc-imageAlt). You can further adjust the avatar with [`rounded`](slug:api_buttons_chipavatarprops#toc-rounded) and [`style`](slug:api_buttons_chipavatarprops#toc-style).

The following demo displays image avatars in Chips.

<demo metaUrl="buttons/chip/avatar-chip/" height="180"></demo>

## Customizing the Select Icon

To customize the icon that appears when the Chip is selected, set the [`selectedSvgIcon`](slug:api_buttons_chipprops#toc-selectedSvgIcon) prop to an [`SVGIcon`](slug:api_common_svgicon) definition, or set [`selectedIcon`](slug:api_buttons_chipprops#toc-selectedIcon) to the name of a font icon.

The following example demonstrates custom select icons that appear when you click on a Chip.

<demo metaUrl="buttons/chip/customization/select-icon/func/" height="130"></demo>

## Customizing the Remove Icon

A removable Chip displays a remove icon that you can replace with your own. The icon appears only when you set [`removable`](slug:api_buttons_chipprops#toc-removable) to `true`. Set [`removeSvgIcon`](slug:api_buttons_chipprops#toc-removeSvgIcon) to an [`SVGIcon`](slug:api_common_svgicon) definition, or set [`removeIcon`](slug:api_buttons_chipprops#toc-removeIcon) to the name of a font icon.

The following example demonstrates removable Chips with custom remove icons.

<demo metaUrl="buttons/chip/customization/remove-icon/func/" height="130"></demo>

## Suggested Links

-   [Chip Content Setup](slug:content_chip)
-   [Remove Chip](slug:remove_chip)
-   [Chip Appearance](slug:appearance_chip)
-   [ChipList Customization](slug:customization_chiplist)
-   [API Reference of the Chip](slug:api_buttons_chipprops)
-   [API Reference of the ChipList](slug:api_buttons_chiplistprops)
