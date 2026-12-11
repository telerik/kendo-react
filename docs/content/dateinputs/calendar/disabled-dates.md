---
title: Disabled Dates
description: 'Prevent the selection of specific dates in the KendoReact Calendar and style the disabled dates in React projects.'
components: ['calendar']
slug: disabled_dates_calendar
position: 6
---

# Calendar Disabled Dates

The Calendar enables you to disable dates by handling the [`value`](slug:api_dateinputs_calendarprops#value) and [`onChange`](slug:api_dateinputs_calendarprops#onchange) properties to prevent the selection of certain dates. You can set the disabled styles for the disabled dates by setting the [`isDisabled`](slug:api_dateinputs_calendarcellprops#isdisabled) property of the [`CalendarCell`](slug:api_dateinputs_calendarcell) through the [`cell`](slug:api_dateinputs_calendarprops#cell) property of the Calendar.

The following example demonstrates how to disable the weekend days of the Calendar.

<demo metaUrl="dateinputs/calendar/disabled-dates/func/" height="410"></demo>

## Suggested Links

-   [Controlled Mode of the Calendar](slug:controlled_calendar)
-   [Customization of the Calendar](slug:custom_rendering_calendar)
-   [API Reference of the Calendar](slug:api_dateinputs_calendarprops)
-   [API Reference of the CalendarCell](slug:api_dateinputs_calendarcellprops)
-   [React Date Inputs](slug:overview_dateinputs)
