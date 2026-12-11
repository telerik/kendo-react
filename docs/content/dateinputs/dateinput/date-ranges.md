---
title: Date Ranges
description: 'Set the min and max properties of the KendoReact DateInput in React projects to restrict the range of dates that users can enter in the component.'
components: ['dateinput']
slug: dateranges_dateinput
position: 6
---

# DateInput Date Ranges

The DateInput enables you to set a predefined min-max date range, allowing the user to input a date value only within that range.

> To enable the user to select a date range, use the [KendoReact DateRangePicker component](slug:overview_daterangepicker).

You can control the range of dates in the DateInput by setting the [`min`](slug:api_dateinputs_dateinputprops#min) and [`max`](slug:api_dateinputs_dateinputprops#max) properties to limit the `Date` selection, or [`minTime`](slug:api_dateinputs_dateinputprops#mintime) and [`maxTime`](slug:api_dateinputs_dateinputprops#maxtime) to limit only the `Time` part of the value. When at least one of these properties is set and the selected value is out of range, the component displays a visual indication. The `min` date value has to be lower than the `max` date value. The same rule applies to the time values of the `minTime` and `maxTime` properties.

## Limiting the Date Range

The following example demonstrates how to limit the value of the DateInput to a certain date range.

<demo metaUrl="dateinputs/dateinput/range/date/func/" height="270"></demo>

## Limiting the Time Range

The following example demonstrates how to limit the value of the DateInput to a certain time range.

<demo metaUrl="dateinputs/dateinput/range/time/func/" height="270"></demo>

## Suggested Links

-   [Learn about KendoReact Free.](slug:getting_started_free_vs_premium)
-   [API Reference of the DateInput](slug:api_dateinputs_dateinputprops)
-   [React Date Inputs](slug:overview_dateinputs)
