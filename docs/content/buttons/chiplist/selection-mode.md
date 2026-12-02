---
title: Selection Mode
description: 'Set how users select Chips in the KendoReact ChipList by using the none, single, or multiple selection mode.'
components: ['chiplist']
slug: selectionmode_chiplist
position: 4
---

# ChipList Selection Mode

The ChipList provides options for different selection modes. You can use the [`selection`](slug:api_buttons_chiplistprops#toc-selection) prop, which accepts `none` (default), `single`, or `multiple`. In `none` mode, user interaction does not change the selection. The `single` mode allows one selected value, while `multiple` allows several.

-   [Default Selection](#default-selection)
-   [None Selection](#toc-none-selection)
-   [Single Selection](#toc-single-selection)
-   [Multiple Selection](#toc-multiple-selection)

## Default Selection

The ChipList component supports initial selection of specified chip items. This can be achieved by using the [`defaultValue`](slug:api_buttons_chiplistprops#toc-defaultvalue) property and specifying the values from each data item's [`valueField`](slug:api_buttons_chiplistprops#toc-valuefield) for the initial selection. Use one value for `single` selection and an array for `multiple` selection.

The following demo initializes a multiple selection with `defaultValue`.

<demo metaUrl="buttons/chiplist/selection/default/func/" height="130"></demo>

## None Selection

To prevent the user from selecting Chips in the ChipList, leave the default `selection` value as `none` or set it explicitly.

<demo metaUrl="buttons/chiplist/selection/none/func/" height="130"></demo>

## Single Selection

To enable the single selection mode of the ChipList set the `selection` property to `single` and allow users to select one Chip at a time.

<demo metaUrl="buttons/chiplist/selection/single/func/" height="130"></demo>

## Multiple Selection

To enable the multiple selection mode of the ChipList set the `selection` property to `multiple` and allow users to select more than one Chip.

<demo metaUrl="buttons/chiplist/selection/multiple/func/" height="130"></demo>

## Suggested Links

-   [API Reference of the ChipList](slug:api_buttons_chiplistprops)
-   [Controlled Mode](slug:controlledmode_chiplist)
