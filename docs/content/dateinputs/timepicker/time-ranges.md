---
title: Time Ranges
description: 'Define the start and end time of the KendoReact TimePicker by using the min and max properties to limit the selectable time.'
components: ['timepicker']
slug: timeranges_timepicker
position: 5
---

# TimePicker Time Ranges

The TimePicker can display a time range between predefined min and max values, allowing the user to pick a time only from that range.

To define the start time of the range, use the [`min`](slug:api_dateinputs_timepickerprops#min) property. To define the end time of the range, use the [`max`](slug:api_dateinputs_timepickerprops#max) property. The `min` time value has to be lower than the `max` time value.

> The TimePicker ignores the `min` and `max` date portions of the `Date` object and uses the date portion of the passed value. If no value is provided, the TimePicker uses the current `Date`.

The following example demonstrates how to limit the value of the TimePicker to a certain time range.

<demo metaUrl="dateinputs/timepicker/limit-time-range/func/" height="500"></demo>

## Suggested Links

-   [React Time Picker](slug:overview_timepicker)
-   [API Reference of the TimePicker](slug:api_dateinputs_timepicker)
-   [React Date Inputs](slug:overview_dateinputs)
