---
title: Agenda
description: 'Get started with the KendoReact Scheduler component, display events in its Agenda view, and take advantage of the view compact rendering.'
components: ['scheduler']
slug: agenda_view_scheduler
---

# Agenda View

The **Agenda** view displays a weekly summary in a table format.

## Getting Started

For the full list of configuration options, refer to the API reference of the [`AgendaView`]({% slug api_scheduler_agendaviewprops %}) properties.

The following example demonstrates how to set common properties for the **Agenda** view of the Scheduler.

{% meta height:780 %}
{% embed_file views/agenda/configuration/func/app.tsx preview %}
{% embed_file views/agenda/configuration/func/main.tsx %}
{% endmeta %}

## Grouping by Resource

You can configure the **Agenda** view to display events that are grouped by a resource.

The following example demonstrates how to group events by multiple resources in the Agenda view.

{% meta height:780 %}
{% embed_file views/agenda/grouping/func/app.tsx preview %}
{% embed_file views/agenda/grouping/func/main.tsx %}
{% endmeta %}

## Customizing the Events

Unlike the other Scheduler views, the **Agenda** view renders the events as `Task` components instead of `Item` components. As a result, the `item`, `viewItem` and `editItem` properties of the Scheduler and of the `AgendaView` have no effect. To customize the events in the **Agenda** view, set the `task`, `viewTask` or `editTask` property on the `AgendaView` to scope the customization to this view only.

```jsx-no-run
const CustomTask = (props) => <SchedulerTask {...props} className="custom-task" />;

<Scheduler>
    <AgendaView task={CustomTask} />
</Scheduler>
```

For more information, refer to the [Tasks Overview]({% slug overview_tasks_scheduler %}).

## Suggested Links

-   [Tasks Overview]({% slug overview_tasks_scheduler %})
-   [API Reference of the AgendaView]({% slug api_scheduler_agendaview %})
-   [KendoReact Scheduler](https://www.telerik.com/kendo-react-ui/components/scheduler/)
