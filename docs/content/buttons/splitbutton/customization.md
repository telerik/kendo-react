---
title: Customization
description: 'Configure popup behavior and customize popup item templates in the KendoReact SplitButton component.'
components: ['splitbutton']
slug: customization_splitbutton
position: 6
---

# SplitButton Customization

The SplitButton provides options for customizing the behavior of its popup and the rendering of its popup items. The popup displays the items from the [`items`](slug:api_buttons_splitbuttonprops#toc-items) property. For details on binding strings or objects, see [Data Binding](slug:binding_splitbutton).

The component enables you to:

-   [Configure popup behavior](#popup-behavior)
-   [Customize popup item content](#item-templates)

## Popup Behavior

To open or close the popup programmatically, set [`opened`](slug:api_buttons_splitbuttonprops#toc-opened). The [`animate`](slug:api_buttons_buttonspopupsettings#toc-animate) setting controls the popup animation. Use [`popupClass`](slug:api_buttons_buttonspopupsettings#toc-popupclass) to apply CSS classes to the popup. Set [`anchorAlign`](slug:api_buttons_buttonspopupsettings#toc-anchoralign) and [`popupAlign`](slug:api_buttons_buttonspopupsettings#toc-popupalign) to adjust popup positioning.

The following demo disables the popup animation and applies a custom CSS class.

<demo metaUrl="buttons/splitbutton/customization/popup/func/" height="200"></demo>

## Item Templates

The SplitButton lets you override how its popup items are rendered. By default, each popup item displays its icon, image, and text. To replace the content of all items with a component, set the [`item`](slug:api_buttons_splitbuttonprops#toc-item) property. For callback-based or component-based rendering, use [`itemRender`](slug:api_buttons_splitbuttonprops#toc-itemRender). To customize only one item, set its [`render`](slug:api_buttons_buttonitem#toc-render) field in an [`items`](slug:api_buttons_splitbuttonprops#toc-items) object or on a [`SplitButtonItem`](slug:api_buttons_splitbuttonitemprops#toc-render) child.

The following demo uses `itemRender` to customize every popup item.

<demo metaUrl="buttons/splitbutton/customization/items/func/" height="200"></demo>

## Suggested Links

-   [SplitButton Appearance](slug:appearance_splitbutton)
-   [Data Binding](slug:binding_splitbutton)
-   [API Reference of the SplitButton](slug:api_buttons_splitbuttonprops)
