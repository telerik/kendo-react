---
title: Data Binding
description: 'Bind the KendoReact DropDownButton to arrays of strings or objects, or declare child items, and set the popup item text and icons.'
components: ['dropdownbutton']
slug: binding_dropdownbutton
position: 2
---

# DropDownButton Data Binding

The DropDownButton enables you to bind its popup to an array of strings or an array of objects through the [`items`](slug:api_buttons_dropdownbuttonprops#toc-items) prop. Alternatively, you can declare the popup items as [`DropDownButtonItem`](slug:api_buttons_dropdownbuttonitemprops) child components.

## Arrays of Primitive Data

The following example demonstrates how to bind the DropDownButton to an array of strings.

<demo metaUrl="buttons/dropdownbutton/data-binding/strings/func/" height="240"></demo>

## Arrays of Complex Data

When the DropDownButton is bound to complex data (objects), the component displays the [`text`](slug:api_buttons_buttonitem#toc-text) field of each item when it is defined. Otherwise, set [`textField`](slug:api_buttons_dropdownbuttonprops#toc-textfield) to the name of the field that contains the display text. If an object has both `text` and the configured field, `text` takes precedence.

Data items can also set `disabled`, `icon`, `svgIcon`, `iconClass`, `imageUrl`, and `render`. For the complete list of item fields, see [`ButtonItem`](slug:api_buttons_buttonitem).

> To customize the popup item content, see [Item Templates](slug:customization_dropdownbutton#item-templates).

The following example demonstrates how to bind the DropDownButton to object data.

<demo metaUrl="buttons/dropdownbutton/data-binding/objects/func/" height="240"></demo>

## Child Components

Use [`DropDownButtonItem`](slug:api_buttons_dropdownbuttonitemprops) child components when you want to declare popup items as children instead of supplying an array through `items`.

The following example demonstrates how to use the `DropDownButtonItem` child components to populate the popup items.

<demo metaUrl="buttons/dropdownbutton/data-binding/child/func/" height="240"></demo>

## Suggested Links

-   [DropDownButton API Reference](slug:api_buttons_dropdownbuttonprops)
-   [DropDownButtonItem API Reference](slug:api_buttons_dropdownbuttonitemprops)
-   [ButtonItem Model API Reference](slug:api_buttons_buttonitem)
