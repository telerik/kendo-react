---
title: View Options
description: 'Configure the initial view, view depth, other month days, and week day format of the KendoReact MultiViewCalendar in React projects.'
components: ['multiviewcalendar']
slug: viewselection_multiviewcalendar
position: 5
---

# MultiViewCalendar View Options

The MultiViewCalendar provides options to configure the currently displayed view.

## Active View

To define the first view that the MultiViewCalendar initially renders, use the [`defaultActiveView`](slug:api_dateinputs_multiviewcalendarprops#defaultactiveview) property. The [`ActiveView`](slug:api_dateinputs_activeview) type defines the following possible view options:

-   `month`&mdash;Shows the days of the month.
-   `year`&mdash;Shows the months of the year.
-   `decade`&mdash;Shows the years of the decade.
-   `century`&mdash;Shows the decades of the century.

<demo metaUrl="dateinputs/multiviewcalendar/views/active/func/" height="380"></demo>

## View Selection Depth

The MultiViewCalendar enables you to control the view depth to which the user can navigate. To determine its navigation view depth, use the [`bottomView`](slug:api_dateinputs_multiviewcalendarprops#bottomview) property. To limit the topmost view that user can reach, use the [`topView`](slug:api_dateinputs_multiviewcalendarprops#topview) property.

<demo metaUrl="dateinputs/multiviewcalendar/views/depth/func/" height="380"></demo>

## Displaying Other Month Days

By default, the MultiViewCalendar hides the days that fall outside the displayed month. To display them, set the [`showOtherMonthDays`](slug:api_dateinputs_multiviewcalendarprops#showothermonthdays) property to `true`.

```jsx
<MultiViewCalendar showOtherMonthDays={true} />
```

## Week Day Format

By default, the MultiViewCalendar displays the week days in a short format. To change the format, set the [`weekDaysFormat`](slug:api_dateinputs_multiviewcalendarprops#weekdaysformat) property. The available options are:

-   `short` (default)&mdash;Displays the week days in a short format (for example, "Mo").
-   `narrow`&mdash;Displays the week days in a narrow format (for example, "M").
-   `abbreviated`&mdash;Displays the week days in an abbreviated format (for example, "Mon").
-   `wide`&mdash;Displays the week days in a wide format (for example, "Monday").

```jsx
<MultiViewCalendar weekDaysFormat="narrow" />
```

## Suggested Links

-   [API Reference of the MultiViewCalendar](slug:api_dateinputs_multiviewcalendarprops)
-   [React Date Inputs](slug:overview_dateinputs)
