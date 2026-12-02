---
title: Controlled Mode
description: 'Control the selected Chips and the rendered data of the KendoReact ChipList by using the value, defaultValue, and onChange props.'
components: ['chiplist']
slug: controlledmode_chiplist
position: 3
---

# ChipList Controlled Mode

The ChipList can manage its selection and data internally, or your application can control either state. Use `defaultValue` and `defaultData` to provide initial state when the component manages it.

## Controlling the Value

To set the initial selection while the ChipList manages it, set the [`defaultValue`](slug:api_buttons_chiplistprops#toc-defaultValue) prop to the desired chip value.

To control the selection, pass the selected chip value or values through [`value`](slug:api_buttons_chiplistprops#toc-value) and update it in the [`onChange`](slug:api_buttons_chiplistprops#toc-onChange) handler. Set [`selection`](slug:api_buttons_chiplistprops#toc-selection) to `single` or `multiple` to enable selection. The event's `value` contains the new selection, which you must store and pass back to the ChipList so the rendered selection stays in sync.

<demo metaUrl="buttons/chiplist/controlled/controlled-value/" height="200"></demo>

## Controlling the Data State

To let the ChipList manage its items, set the initial data with [`defaultData`](slug:api_buttons_chiplistprops#toc-defaultdata). To control the data state:

-   Store the current items in a state variable and pass them to [`data`](slug:api_buttons_chiplistprops#toc-data).
-   Handle [`onDataChange`](slug:api_buttons_chiplistprops#toc-ondatachange) and update that state with `event.value`. This keeps the rendered items in sync with your state, so a removed Chip does not reappear on the next render.

<demo metaUrl="buttons/chiplist/controlled/controlled-data/" height="130"></demo>

## Suggested Links

-   [ChipList Selection Mode](slug:selectionmode_chiplist)
-   [API Reference of the ChipList](slug:api_buttons_chiplistprops)
