---
title: Controlled Mode
description: 'Control the value of the KendoReact DatePicker by using the value and onChange properties in a controlled state.'
components: ['datepicker']
slug: controlled_datepicker
position: 2
---

# DatePicker Controlled Mode

By default, the DatePicker is in an uncontrolled state.

The DatePicker provides options for:

-   [Controlling its date value](#toc-controlling-the-date-value)
-   [Controlling its popup state](#toc-controlling-the-popup-state)

## Controlling the Date Value

To manage the date value of the DatePicker:

1. Use its [`value`](slug:api_dateinputs_datepickerprops#value) property.
1. Handle the [`onChange`](slug:api_dateinputs_datepickerprops#onchange) event.
1. Pass the new value through the props.

The following example demonstrates how to control the DatePicker value and display it an outer field.

<demo metaUrl="dateinputs/datepicker/controlled/date/func/" height="600"></demo>

## Controlling the Popup State

To manage the popup state of the DatePicker, use its [`show`](slug:api_dateinputs_datepickerprops#show) property.

The following example demonstrates how to toggle the calendar of the DatePicker by controlling the state of its popup through an external input.

<demo metaUrl="dateinputs/datepicker/controlled/popup/func/" height="600"></demo>

## Suggested Links

-   [API Reference of the DatePicker](slug:api_dateinputs_datepickerprops)
-   [React Date Inputs](slug:overview_dateinputs)
