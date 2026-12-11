---
title: Focused and Selected Dates
description: 'Set the focused date and the single, multiple, or range selected dates of the KendoReact MultiViewCalendar in React projects.'
components: ['multiviewcalendar']
slug: dates_multiviewcalendar
position: 3
---

# MultiViewCalendar Focused and Selected Dates

The MultiViewCalendar enables you to handle the configuration of its [focused](#toc-focused-dates) and [selected](#toc-selected-dates) dates, and control the [partial date selection](slug:viewselection_multiviewcalendar#toc-view-selection-depth).

## Focused Dates

The MultiViewCalendar always displays a focused date and, by default, the focused date is today's date. To change the focused date, use the [`focusedDate`](slug:api_dateinputs_multiviewcalendarprops#focuseddate) property by setting it to a specific `Date` value. The `Date` value has to be a valid JavaScript `Date` object.

<demo metaUrl="dateinputs/multiviewcalendar/dates/focused/func/" height="480"></demo>

## Selected Dates

By default, the selected date is not set and the MultiViewCalendar displays only the focused date. To define the selected date, use the [`value`](slug:api_dateinputs_multiviewcalendarprops#value) property and pass a JavaScript `Date` object. To select multiple dates or a date range, see [Selection Modes](slug:selection_modes_multiviewcalendar).

<demo metaUrl="dateinputs/multiviewcalendar/dates/selected/func/" height="480"></demo>

## Suggested Links

-   [Selection Modes](slug:selection_modes_multiviewcalendar)
-   [Disabled Dates](slug:disabled_dates_multiviewcalendar)
-   [API Reference of the MultiViewCalendar](slug:api_dateinputs_multiviewcalendarprops)
-   [React Date Inputs](slug:overview_dateinputs)
