---
title: Disabled Dates
description: 'Disable the selection of specific dates, such as weekends, in the KendoReact MultiViewCalendar in React projects.'
components: ['multiviewcalendar']
slug: disabled_dates_multiviewcalendar
position: 4
---

# MultiViewCalendar Disabled Dates

The MultiViewCalendar lets you prevent users from selecting specific dates, such as weekends or dates that are unavailable for booking.

To disable dates, apply the following steps:

1. Render the disabled styles by setting the [`isDisabled`](slug:api_dateinputs_calendarcellprops#isdisabled) property of the [`CalendarCell`](slug:api_dateinputs_calendarcell) through the [`cell`](slug:api_dateinputs_multiviewcalendarprops#cell) property of the MultiViewCalendar.
1. Prevent the selection by handling the [`onChange`](slug:api_dateinputs_multiviewcalendarprops#onchange) event and updating the [`value`](slug:api_dateinputs_multiviewcalendarprops#value) only when the selected date is allowed.

The following example demonstrates how to disable the weekend days of the MultiViewCalendar.

<demo metaUrl="dateinputs/multiviewcalendar/disabled-dates/func/" height="420"></demo>

## Suggested Links

-   [Controlled Mode of the MultiViewCalendar](slug:controlled_multiviewcalendar)
-   [Customization of the MultiViewCalendar](slug:custom_rendering_multiviewcalendar)
-   [API Reference of the MultiViewCalendar](slug:api_dateinputs_multiviewcalendarprops)
-   [API Reference of the CalendarCell](slug:api_dateinputs_calendarcellprops)
-   [React Date Inputs](slug:overview_dateinputs)
