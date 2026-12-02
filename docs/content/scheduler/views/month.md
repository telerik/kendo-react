---
title: Month
description: 'Display events in the KendoReact Scheduler Month view.'
components: ['scheduler']
slug: month_view_scheduler
tag: updated
release_tag: Q4 2026
---

# Month View

The **Month** view displays a high-level schedule overview organized by weeks.

## Getting Started

The following example demonstrates how to set common properties of the **Month** view of the Scheduler. For the full list of configuration options, refer to the API reference of the [`MonthView`]({% slug api_scheduler_monthviewprops %}) properties.

<demo metaUrl="scheduler/views/month/configuration/func/" height="750"></demo>

## Viewing Hidden Events

Set [`itemsPerSlot`](slug:api_scheduler_monthviewprops#itemsPerSlot) to limit visible events per day. The **more** button opens a popover with the remaining events.

With editing enabled, double-click an event in the popover to open its editor. Select the date header to open the **Day** view, if available.

The following configuration shows two events per day and includes the **Day** view.

```tsx
import { Scheduler, MonthView, DayView } from '@progress/kendo-react-scheduler';

<Scheduler data={data} defaultView="month">
    <MonthView itemsPerSlot={2} />
    <DayView />
</Scheduler>;
```

## Grouping by Resource

You can configure the **Month** view to display events that are grouped by a resource.

The following example demonstrates creating events through quick create or the full editor, as well as editing and deleting them with local data.

<demo metaUrl="scheduler/views/month/grouping/func/" height="900"></demo>

## Setting the First Weekday

The first day of the week is determined by the current locale. For an example on how to change the locale, refer to the article about [globalization]({% slug globalization_scheduler %}).

> Future releases will include an option for overriding the first day of the week through the properties of the component.

## Suggested Links

-   [API Reference of the MonthView]({% slug api_scheduler_monthview %})
-   [KendoReact Scheduler](https://www.telerik.com/kendo-react-ui/components/scheduler/)
