---
title: Customization
description: 'Configure popup behavior and customize popup item templates in the KendoReact DropDownButton component.'
components: ['dropdownbutton']
slug: customization_dropdownbutton
position: 5
---

# DropDownButton Customization

The DropDownButton provides options for setting the behavior of its popup and popup items. The popup displays the items from the [`items`](slug:api_buttons_dropdownbuttonprops#toc-items) property. For details on binding strings or objects, see [Data Binding](slug:binding_dropdownbutton).

The component enables you to:

-   [Configure popup behavior](#popup-behavior)
-   [Customize popup item content](#item-templates)

## Popup Behavior

To open or close the popup programmatically, use the [`opened`](slug:api_buttons_dropdownbuttonprops#toc-opened) prop. To configure the popup settings, use the[`popupSettings`](slug:api_buttons_buttonspopupsettings) property. The prop supports the following options:

* [`animate`](slug:api_buttons_buttonspopupsettings#toc-animate)&mdash;Enables or disables the popup animation. Open and close animations are enabled by default.
* [`popupClass`](slug:api_buttons_buttonspopupsettings#toc-popupclass)&mdash;Applies CSS classes to the popup.
*  [`anchorAlign`](slug:api_buttons_buttonspopupsettings#toc-anchoralign)&mdash;Sets the pivot point of the popup anchor.
* [`popupAlign`](slug:api_buttons_buttonspopupsettings#toc-popupalign)&mdash;Sets the pivot point of the DropDownButton popup.

The following demo disables the popup animation and applies a custom CSS class.

<demo metaUrl="buttons/dropdownbutton/customization/popup/func/" height="250"></demo>

## Item Templates

The DropDownButton allows you to override how its popup items are rendered. To replace the content of all items with a component, set the [`item`](slug:api_buttons_dropdownbuttonprops#toc-item) property. For callback-based or component-based rendering, use [`itemRender`](slug:api_buttons_dropdownbuttonprops#toc-itemRender). To customize only one item, set its [`render`](slug:api_buttons_dropdownbuttonitemprops#toc-render) property.

The following demo uses `itemRender` to customize every popup item.

<demo metaUrl="buttons/dropdownbutton/customization/items/func/" height="200"></demo>

## Suggested Links

-   [DropDownButton Appearance](slug:appearance_dropdownbutton)
-   [Data Binding](slug:binding_dropdownbutton)
-   [API Reference of the DropDownButton](slug:api_buttons_dropdownbuttonprops)
