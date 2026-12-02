---
title: Data Binding
description: 'Bind the KendoReact SplitButton to arrays of strings or objects, or declare child items, and set the popup item text and icons.'
components: ['splitbutton']
slug: binding_splitbutton
position: 2
---

# SplitButton Data Binding

The SplitButton enables you to bind its popup to an array of strings or an array of objects through the [`items`](slug:api_buttons_splitbuttonprops#toc-items) prop. Alternatively, you can populate the popup with [`SplitButtonItem`](slug:api_buttons_splitbuttonitemprops) child components.

## Arrays of Primitive Data

The following example demonstrates how to bind the SplitButton to an array of strings.

<demo metaUrl="buttons/splitbutton/data-binding/strings/func/" height="170"></demo>

## Arrays of Complex Data

For object data, the SplitButton displays the `text` field of each item by default.  To use another field, set [`textField`](slug:api_buttons_splitbuttonprops#toc-textfield) to the name of the field. The configured `textField` takes precedence over `text`.

Data items can also set `disabled`, `icon`, `svgIcon`, `iconClass`, `imageUrl`, and `render`. For the complete list of item fields, see [`ButtonItem`](slug:api_buttons_buttonitem).

> To customize the popup item content, see [Item Templates](slug:customization_splitbutton#item-templates).

The following example demonstrates how to bind the SplitButton to an array of objects with custom `textField`.

<demo metaUrl="buttons/splitbutton/data-binding/objects/func/" height="210"></demo>

## Child Components

The following example demonstrates how to use `SplitButtonItem` child components to populate the popup items instead of an `items` array.

<demo metaUrl="buttons/splitbutton/data-binding/child/func/" height="210"></demo>

## Suggested Links

-   [API Reference of the SplitButton](slug:api_buttons_splitbuttonprops)
-   [API Reference of the SplitButtonItem](slug:api_buttons_splitbuttonitemprops)
-   [API Reference of the ButtonItem Model](slug:api_buttons_buttonitem)
