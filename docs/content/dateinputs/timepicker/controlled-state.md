---
title: Controlled Mode
description: 'Control the value of the KendoReact TimePicker through its value property and react to changes through the onChange event.'
components: ['timepicker']
slug: controlled_timepicker
position: 2
---

# TimePicker Controlled Mode

By default, the TimePicker is in an uncontrolled state.

The TimePicker provides options for:

-   [Controlling its date value](#toc-controlling-the-date-value)
-   [Controlling its popup state](#toc-controlling-the-popup-state)

## Controlling the Date Value

To manage the date value of the TimePicker:

1. Use its [`value`](slug:api_dateinputs_timepickerprops#value) property.
1. Handle the [`onChange`](slug:api_dateinputs_timepickerprops#onchange) event.
1. Pass the new value through the props.

The following example demonstrates how to control the TimePicker value.

<demo metaUrl="dateinputs/timepicker/control-value/func/" height="580"></demo>

## Controlling the Popup State

To manage the popup state and set the shown state of the TimePicker, use its [`show`](slug:api_dateinputs_timepickerprops#show) property.

The following example demonstrates how to control the state of the TimePicker time-selector upon display.

<demo metaUrl="dateinputs/timepicker/control-popup/func/" height="500"></demo>

## Suggested Links

-   [React Time Picker](slug:overview_timepicker)
-   [API Reference of the TimePicker](slug:api_dateinputs_timepicker)
-   [React Date Inputs](slug:overview_dateinputs)
