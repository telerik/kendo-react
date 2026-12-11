---
title: Modify the Date Format in the Grid
description: An example on how to format ISO string dates in the KendoReact Grid.
type: how-to
page_title: Change the Date Format - KendoReact Grid
slug: grid-date-format
tags: grid, kendoreact, dates, format
ticketid: 1402874
res_type: kb
category: knowledge-base
components: ["grid"]
---

## Environment

<table>
	<tbody>
		<tr>
			<td>Product Version</td>
			<td>2.9.1</td>
		</tr>
		<tr>
			<td>Product</td>
			<td>Progress® KendoReact Grid</td>
		</tr>
	</tbody>
</table>

## Description

How can I change an ISO date string which I have in my KendoReact Grid? Setting a `format` property does not affect the current date format.

## Solution

The KendoReact Grid formats only valid JavaScript `date` objects. To achieve the desired scenario, parse the ISO strings to JavaScript dates as soon as they are received from the server and work with the parsed data. This approach will also ensure that even if the filtering is done on the client, it will work.

## Sorting by Date While Filtering by Formatted Text

When a column displays only part of a date, for example the month and year in the `MM/yyyy` format, you may want users to filter the column by the displayed text while the column still sorts in chronological order. A text field alone does not sort chronologically across years, because `03/2023` comes after `02/2025` when compared as a string.

The following example displays and filters the order month as text and sorts it by the order date.

{% meta height:400 %}
{% embed_file grid/date-sort-text-filter/app.tsx preview %}
{% embed_file grid/date-sort-text-filter/main.tsx %}
{% endmeta %}

To filter by the displayed text and sort by the date:

1. Keep the original `Date` value in the data item and add a field with the formatted text, for example `OrderMonth`.

    ```tsx
    const formatMonthYear = (date: Date): string =>
        `${String(date.getMonth() + 1).padStart(2, '0')}/${date.getFullYear()}`;

    const sourceOrders = [{ OrderID: 1, ShipName: 'Chai', OrderDate: new Date(2024, 11, 5) }];
    const orders = sourceOrders.map((order) => ({
        ...order,
        OrderMonth: formatMonthYear(order.OrderDate)
    }));
    ```

1. Bind the column to the text field and set its [`filter`](slug:api_grid_gridcolumnprops#filter) property to `text` to compare the displayed values.

    ```jsx
    <GridColumn field="OrderMonth" title="Order Month" filter="text" />
    ```

1. Handle the [`onDataStateChange`](slug:api_grid_gridprops#ondatastatechange) event and add a custom [`compare`](slug:api_kendo-data-query_sortdescriptor#compare) function to the [`SortDescriptor`](slug:api_kendo-data-query_sortdescriptor) of the text field. The function compares the underlying `Date` values.

    ```tsx
    const withDateCompare = (sort: SortDescriptor[] = []): SortDescriptor[] =>
        sort.map((descriptor) =>
            descriptor.field === 'OrderMonth'
                ? { ...descriptor, compare: (a: Order, b: Order) => compareByOrderDate(a, b, descriptor.dir) }
                : descriptor
        );

    const handleDataStateChange = (event: GridDataStateChangeEvent) => {
        setDataState({ ...event.dataState, sort: withDateCompare(event.dataState.sort) });
    };
    ```

1. Apply the sort direction inside the `compare` function. When a `SortDescriptor` has a `compare` function, the [`process`](slug:api_kendo-data-query_process) method uses that function instead of the [`dir`](slug:api_kendo-data-query_sortdescriptor#dir) value.

    ```tsx
    const compareByOrderDate = (a: Order, b: Order, dir: SortDescriptor['dir']): number => {
        const direction = dir === 'desc' ? -1 : 1;
        return direction * (a.OrderDate.getTime() - b.OrderDate.getTime());
    };
    ```

For more information about custom sort logic, see [Customizing the Sort Compare Function](slug:sorting_grid#customizing-the-sort-compare-function).
