---
title: Recurring Events
description: 'Get started with the KendoReact Scheduler component and learn how to visualize recurring events.'
components: ['scheduler']
slug: recurring_events_scheduler
position: 110
tag: updated
release_tag: Q4 2026
---

# Recurring Events

The KendoReact Scheduler provides support for recurring events on a daily, weekly, monthly, and annual basis, and allows for exceptions from these recurrence rules.

## Getting Started

To configure recurring behavior for a Scheduler event, use any of the following approaches:

-   [Using recurrence rules](#toc-using-recurrence-rules)
-   [Setting recurrence exceptions](#toc-setting-recurrence-exceptions)
-   [Configuring the recurrence ID](#toc-configuring-the-recurrence-id)

The following example demonstrates an editable daily series with a rescheduled occurrence. The Wednesday check-in is moved to a different time while the other occurrences keep the original schedule.

<demo metaUrl="scheduler/recurring/overview/overview/func/" height="750"></demo>

## Creating and Editing Recurrence

You can create, update, or remove an event's recurrence in a separate dialog while [editing](slug:editing_scheduler). Changes take effect when you save the event editor.

When you edit a single occurrence, the Scheduler saves it as an exception that stays linked to its series. For example, moving the Wednesday check-in does not change the schedule for the other check-ins or turn Wednesday's event into a standalone event.

The **Edit** and **Delete** menus in the [details popover](slug:editing_scheduler#toc-previewing-events) let you choose the scope, even for an occurrence you've already edited:

-   **Edit this event** or **Delete this event** applies only to the selected occurrence.
-   **Edit the series** or **Delete the series** applies to the entire series.

The single-occurrence editor does not show recurrence controls. To change the recurrence rule, choose **Edit the series**.

### Changing a Series with Custom Events

You can keep individually edited occurrences, reset their changes, or cancel a series update or recurrence removal.

Deleting a series lets you keep custom events as standalone events or delete them. You can edit or delete the kept events independently. Custom events kept when removing recurrence also become standalone events.

To change the summary, [customize the recurrence summary](slug:overview_customization_form_editor_scheduler#toc-customizing-the-recurrence-summary).

## Using Recurrence Rules

The [`recurrenceRule`]({% slug api_scheduler_schedulermodelfields %}#toc-recurrencerule) field defines when an event occurs.

`recurrenceRule` is a string representation of the [iCalendar recurrence rule](https://tools.ietf.org/html/rfc5545#section-3.3.10) type. Each rule is separated by a semicolon (`;`) character.

The following table lists all recurrence rules that are supported by the Scheduler:

| Recurrence Rule | Description                                                                                                                                                                                                                     | Value                                                | Example                                         |
| :-------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | :--------------------------------------------------- | :---------------------------------------------- |
| `FREQ`          | (Mandatory) Specifies the frequency of the occurrence.                                                                                                                                                                          | `HOURLY`, `DAILY`, `WEEKLY`, `MONTHLY`, `YEARLY`     | `FREQ=DAILY`                                    |
| `INTERVAL`      | Specifies the intervals at which the recurrence rule repeats.                                                                                                                                                                   | A positive integer. Defaults to `1`.                 | `FREQ=DAILY;INTERVAL=4`                         |
| `UNTIL`         | Bounds the recurrence rule in an inclusive manner. If neither the `UNTIL`, nor the `COUNT` rule is present, the recurrence rule will be considered that it repeats forever.                                                     | A valid `Date` string.                               | `FREQ=DAILY;UNTIL=2019-09-04T00:00:00.000Z`     |
| `COUNT`         | Defines the number of occurrences at which to range-bound the recurrence.                                                                                                                                                       | A positive integer number greater than `0`.          | `FREQ=DAILY;COUNT=2`                            |
| `BYHOUR`        | Defines a comma-separated list of hours of the day.                                                                                                                                                                             | An integer between `0` and `23`.                     | `FREQ=HOURLY;BYHOUR=2,4,6,8`                    |
| `BYDAY`         | Defines a comma-separated list of days of the week.                                                                                                                                                                             | `SU`, `MO`, `TU`, `WE`, `TH`, `FR`, `SA`             | `FREQ=DAILY;BYDAY=SA,SU`                        |
| `BYMONTHDAY`    | (Do not use it when the `FREQ` rule is set to `WEEKLY`.) Defines a comma-separated list of days of the month. Negative values represent backward counting.                                                                      | An integer between `1` and `31`, or `-31` to `-1`.   | `FREQ=DAILY;BYMONTHDAY=10,20,30`                |
| `BYYEARDAY`     | (Do not use it when the `FREQ` rule is set to `DAILY`, `WEEKLY`, or `MONTHLY`.) Defines a comma-separated list of days of the year. Negative values represent backward counting.                                                | An integer between `1` and `366`, or `-366` to `-1`. | `FREQ=YEARLY;BYYEARDAY=252`                     |
| `BYWEEKNO`      | (Use it only when the `FREQ` rule is set to `YEARLY`.) Defines a comma-separated list of [ordinals](https://en.wikipedia.org/wiki/Ordinal_number) which specify weeks of the year. Negative values represent backward counting. | An integer between `1` and `53`, or `-53` to `-1`.   | `FREQ=YEARLY;BYWEEKNO=36`                       |
| `BYMONTH`       | Defines a comma-separated list of months of the year.                                                                                                                                                                           | An integer between `1` and `12`.                     | `FREQ=YEARLY;BYMONTH=9`                         |
| `WKST`          | Specifies the day on which the workweek starts.                                                                                                                                                                                 | `SU`, `MO`, `TU`, `WE`, `TH`, `FR`, `SA`             | `FREQ=WEEKLY;BYDAY=TU,TH;INTERVAL=2;WKST=TH`    |
| `BYSETPOS`      | Defines a comma-separated list of values that corresponds to the `n`<sup>th</sup> occurrence within the set of recurrence instances.                                                                                            | A positive (`+n`) or negative (`-n`) integer.        | `FREQ=MONTHLY;BYDAY=MO,TU,WE,TH,FR;BYSETPOS=-2` |

## Setting Recurrence Exceptions

The [`recurrenceExceptions`]({% slug api_scheduler_schedulermodelfields %}#toc-recurrenceexceptions) field specifies exceptions from the recurrence rule.

`recurrenceExceptions` represents an array of JavaScript `Date` objects which define when an recurring event must not occur. For example, if the `FREQ=DAILY` recurrence rule is set, the event must not occur on 24 September, set the `recurrenceExceptions` field to an array with a single `Date` object.

```jsx-no-run
    const data = [
        {
            id: 0,
            title: 'Repeat every day, except for 24th of September',
            start: new Date("2019-09-04T08:00:00.000Z"),
            end: new Date("2019-09-04T08:30:00.000Z"),
            recurrenceRule: "FREQ=DAILY",
            // The event does not occur on this date.
            recurrenceExceptions: [new Date('2019-09-24T08:00:00.000Z')]
        }
    ]
```

## Configuring the Recurrence ID

The [`recurrenceId`]({% slug api_scheduler_schedulermodelfields %}#toc-recurrenceid) field indicates that a `DataItem` is an occurrence of an already expanded recurring event. Use it when the recurring events are expanded outside the Scheduler—for example, on the server or by a third-party library—so that the Scheduler skips its built-in expansion and renders the occurrences as-is.

> This is an escape hatch for specific scenarios. When possible, prefer binding a single event with a `recurrenceRule` and letting the Scheduler expand it.

To enable the Scheduler to detect expanded recurring events:

-   Set the `recurrenceId` field on each occurrence to the `id` of the original recurring event.
-   Set the `recurrenceRule` field on each occurrence to the same value as the original recurring event. Omit the field for recurrence exceptions.
-   Include the original, non-expanded event in the data set.

The following example simulates a server-side expansion of events by providing all of the occurrences together with the original recurring event.

<demo metaUrl="scheduler/recurring/overview/id/func/" height="780"></demo>

## Suggested Links

-   [Data Binding]({% slug data_binding_scheduler %})
-   [Editing]({% slug editing_scheduler %})
-   [Timezones]({% slug timezones_scheduler %})
-   [API Reference of the KendoReact Scheduler]({% slug api_scheduler_schedulerprops %})
-   [KendoReact Scheduler](https://www.telerik.com/kendo-react-ui/components/scheduler/)
