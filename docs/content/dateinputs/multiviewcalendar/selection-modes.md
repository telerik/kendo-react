---
title: Selection Modes
description: 'Set the single, multiple, or range selection mode of the KendoReact MultiViewCalendar in React projects.'
components: ['multiviewcalendar']
slug: selection_modes_multiviewcalendar
position: 11
---

# MultiViewCalendar Selection Modes

The MultiViewCalendar initially operates in `single` selection mode. To switch to multiple or range selection, set the [`mode`](slug:api_dateinputs_multiviewcalendarprops#mode) property to `multiple` or `range`.

-   [Single selection](#toc-single-selection)
-   [Multiple selection](#toc-multiple-selection)
-   [Range selection](#toc-range-selection)

## Single Selection

To enable single selection, set the `mode` property to `single`. Selecting a date sets it as the `value`, which replaces the previous selection.

<demo metaUrl="dateinputs/multiviewcalendar/selection-modes/single/func/" height="480"></demo>

## Multiple Selection

To enable multiple selection, set the `mode` property to `multiple`. Each selected date is added to the `value` array. Selecting a date that is already selected removes it from the selection.

When the [`weekNumber`](slug:api_dateinputs_multiviewcalendarprops#weeknumber) property is `true`, clicking a week number selects all dates in that week.

<demo metaUrl="dateinputs/multiviewcalendar/selection-modes/multiple/func/" height="480"></demo>

## Range Selection

To enable range selection, set the `mode` property to `range`. The first selected date sets the start of the range, the second sets the end, and the `value` is an object with `start` and `end` keys. When the end date is before the start date, the MultiViewCalendar [reverses the range](slug:reverse_multiviewcalendar) automatically.

When the `weekNumber` property is `true`, clicking a week number selects the range from the first to the last day of that week.

The [week selection demo](slug:weeknumcolumn_multiviewcalendar#week-selection) shows how the `multiple` and `range` modes work with the week number column.

<demo metaUrl="dateinputs/multiviewcalendar/selection-modes/range/func/" height="480"></demo>

## Suggested Links

-   [Focused and selected dates](slug:dates_multiviewcalendar)
-   [Week number column](slug:weeknumcolumn_multiviewcalendar)
-   [API Reference of the MultiViewCalendar](slug:api_dateinputs_multiviewcalendarprops)
-   [React Date Inputs](slug:overview_dateinputs)
