---
title: Date Ranges
description: 'Limit the KendoReact Calendar to a range of dates by setting the min and max properties in React projects.'
components: ['calendar']
slug: dateranges_calendar
position: 7
---

# Calendar Date Ranges

The Calendar can display a date range between predefined min and max values, allowing the user to select a date only from that range by disabling the dates outside of the range.

> To enable the user to select a date range, use the [KendoReact DateRangePicker component](slug:overview_daterangepicker).

To define the start date of the range, use the [`min`](slug:api_dateinputs_calendarprops#min) property. To define the end date of the range, use the [`max`](slug:api_dateinputs_calendarprops#max) property. The `min` date value has to be lower than the `max` date value.

The following example demonstrates how to limit the value of the Calendar to a selected date range.

<demo metaUrl="dateinputs/calendar/ranges/func/" height="550"></demo>

## Suggested Links

-   [Disabled Dates](slug:disabled_dates_calendar)
-   [API Reference of the Calendar](slug:api_dateinputs_calendarprops)
-   [React Date Inputs](slug:overview_dateinputs)
