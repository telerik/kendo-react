---
title: View Options
description: 'Configure the initial view, other month days, and week day format of the KendoReact Calendar in React projects.'
components: ["calendar"]
slug: activeview_calendar
position: 10
---

# Calendar View Options

The Calendar provides options to configure the currently displayed view.

## Active View

By default, the Calendar renders the `month` view.

The [`ActiveView`](slug:api_dateinputs_activeview) type defines the following possible view options:

-   `month`&mdash;Shows the days of the month.
-   `year`&mdash;Shows the months of the year.
-   `decade`&mdash;Shows the years of the decade.
-   `century`&mdash;Shows the decades of the century.

To define the first view that the Calendar initially renders, use the [`defaultActiveView`](slug:api_dateinputs_calendarprops#defaultactiveview) property.

<demo metaUrl="dateinputs/calendar/active-view/" height="510"></demo>

## Displaying Other Month Days

By default, the Calendar hides the days that fall outside the current month. To display them, set the [`showOtherMonthDays`](slug:api_dateinputs_calendarprops#showothermonthdays) property to `true`.

```jsx
<Calendar showOtherMonthDays={true} />
```

## Week Day Format

By default, the Calendar displays the week days in a short format. To change the format, set the [`weekDaysFormat`](slug:api_dateinputs_calendarprops#weekdaysformat) property. The available options are:

-   `short` (default)&mdash;Displays the week days in a short format (for example, "Mo").
-   `narrow`&mdash;Displays the week days in a narrow format (for example, "M").
-   `abbreviated`&mdash;Displays the week days in an abbreviated format (for example, "Mon").
-   `wide`&mdash;Displays the week days in a wide format (for example, "Monday").

```jsx
<Calendar weekDaysFormat="narrow" />
```

## Suggested Links

-   [API Reference of the Calendar](slug:api_dateinputs_calendar)
-   [React Date Inputs](slug:overview_dateinputs)
