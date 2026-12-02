---
title: Data Binding
description: 'Bind the KendoReact ChipList to a collection of data items and map the text and value fields of each item to a Chip.'
components: ['chiplist']
slug: databinding_chiplist
position: 2
---

# ChipList Data Binding

The ChipList renders a Chip for each item in the collection you provide. Pass the items through [`data`](slug:api_buttons_chiplistprops#toc-data), or set the initial collection through [`defaultData`](slug:api_buttons_chiplistprops#toc-defaultdata) when the ChipList manages its data internally.

## Item Fields

By default, the ChipList reads the `text` and `value` fields of each item. To use different field names, set [`textField`](slug:api_buttons_chiplistprops#toc-textfield) and [`valueField`](slug:api_buttons_chiplistprops#toc-valuefield) accordingly.

The item value identifies Chips for selection and removal, so it is recommended to use distinct values. This is separate from the ChipList [`value`](slug:api_buttons_chiplistprops#toc-value) and [`defaultValue`](slug:api_buttons_chiplistprops#toc-defaultvalue), which hold the selection when [`selection`](slug:api_buttons_chiplistprops#toc-selection) is `single` or `multiple`.

The following demo uses the default `text` and `value` fields and applies custom rendering to the Chips.

<demo metaUrl="buttons/chiplist/binding/data-binding/func/" height="130"></demo>

## Suggested Links

-   [Controlled Mode](slug:controlledmode_chiplist)
-   [API Reference of the ChipList](slug:api_buttons_chiplistprops)
