---
title: Focused and Selected Dates
description: 'Set the focused date and the single, multiple, or range selected dates of the KendoReact Calendar in React projects.'
components: ['calendar']
slug: dates_calendar
position: 5
---

# Calendar Focused and Selected Dates

The Calendar enables you to handle the configuration of its [focused](#toc-focused-dates) and [selected](#toc-selected-dates) dates, and control the [partial date selection](slug:viewdepth_calendar).

## Focused Dates

The Calendar always displays a focused date and, by default, the focused date is today's date. To change the focused date, use the [`focusedDate`](slug:api_dateinputs_calendarprops#focuseddate) property by setting it to a specific `Date` value. The `Date` value has to be a valid JavaScript `Date` object.

<demo metaUrl="dateinputs/calendar/dates/focus/func/" height="410"></demo>

## Selected Dates

By default, the selected date is not set and the Calendar displays only the focused date. To define the selected date, use the [`value`](slug:api_dateinputs_calendarprops#value) property.

The Calendar supports only single date selection. To select multiple dates or a date range, use the [MultiViewCalendar](slug:overview_multiviewcalendar). For more information, refer to the [MultiViewCalendar Date Selection](slug:dates_multiviewcalendar#selected-dates) article.

<demo metaUrl="dateinputs/calendar/dates/select/func/" height="410"></demo>

## Suggested Links

-   [Disabled Dates](slug:disabled_dates_calendar)
-   [API Reference of the Calendar](slug:api_dateinputs_calendarprops)
-   [React Date Inputs](slug:overview_dateinputs)
