---
title: Customization
description: 'Learn how to customize the KendoReact FloatingActionButton popup and its action items in React applications.'
components: ['floatingactionbutton']
slug: customization_floatingactionbutton
position: 7
---

# FloatingActionButton Customization

The FloatingActionButton provides options for customizing the behavior of its popup and the rendering of its popup items.

The component enables you to:

-   [Configure popup behavior](#popup-behavior)
-   [Customize popup item content](#item-templates)

## Popup Behavior

The FloatingActionButton allows you to configure its popup through the [`popupSettings`](slug:api_buttons_floatingactionbuttonprops#toc-popupSettings) property. You can control the popup animation with [`animate`](slug:api_buttons_floatingactionbuttonpopupsettings#toc-animate), or add a CSS class for styling the popup with [`popupClass`](slug:api_buttons_floatingactionbuttonpopupsettings#toc-popupClass).

The following demo shows how to configure popup animation and add a CSS class to the popup.

<demo metaUrl="buttons/floatingactionbutton/items/popup-settings/func/" height="270"></demo>

## Item Templates

You can style each popup item by setting its [`className`](slug:api_buttons_floatingactionbuttonitemprops#toc-className) or, since React supports inline styles, its [`style`](slug:api_buttons_floatingactionbuttonitemprops#toc-style) property. Both apply to the generated list item, including when you provide a custom renderer.

To replace the default content of all popup items, set the [`item`](slug:api_buttons_floatingactionbuttonprops#toc-item) property to a React component. The component receives the item data as `item` and its position as `itemIndex`, and KendoReact renders it inside the generated list item.

The following demo renders custom contact details inside each popup item.

<demo metaUrl="buttons/floatingactionbutton/items/custom-rendering/func/" height="270"></demo>

## Suggested Links

-   [API Reference of the FloatingActionButton](slug:api_buttons_floatingactionbutton)
-   [API Reference of the FloatingActionButtonProps](slug:api_buttons_floatingactionbuttonprops)
-   [API Reference of the FloatingActionButtonItem](slug:api_buttons_floatingactionbuttonitem)
-   [API Reference of the FloatingActionButtonItemProps](slug:api_buttons_floatingactionbuttonitemprops)
