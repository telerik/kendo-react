---
title: Implementing External Legend in KendoReact Chart
description: Learn how to move the ChartLegend outside the Chart and link ChartSeries to it in KendoReact.
type: how-to
page_title: Create an External Legend in KendoReact Chart
slug: chart-external-legend
tags: kendoreact, chartlegend, chartseriesitem, external-legend
res_type: kb
ticketid: 1651405
components: ['chart']
---

## Environment

<table>
	<tbody>
		<tr>
			<td>Product Version</td>
			<td>9.0.0</td>
		</tr>
		<tr>
			<td>Product</td>
			<td>Progress® KendoReact Chart</td>
		</tr>
	</tbody>
</table>

## Description

I want to move the `ChartLegend` outside the `Chart` and link the `ChartSeries` to it.

This KB article also answers the following questions:

- How do I create an external legend in KendoReact Chart?
- Can I link ChartSeries to an external ChartLegend in KendoReact?
- How to set up an external legend for KendoReact Chart?
- How do I display the line series and the area series of a KendoReact Chart in separate legend rows?

## Solution

To implement an external legend for the KendoReact Chart, follow these steps:

1. Create a KendoReact Chart.
2. Render a toggle button for each series. Set its `selected` state from the series `visible` value and call a handler when the button is clicked:

    ```jsx
    {
        series.map((item) => (
            <Button key={item.name} togglable={true} selected={item.visible} onClick={() => toggleSeries(item.name)}>
                {item.name}
            </Button>
        ));
    }
    ```

3. In the click handler, create a new series configuration with the updated `visible` value instead of changing the existing objects:

    ```jsx
    const toggleSeries = (name) => {
        setSeries((current) =>
            current.map((item) => (item.name === name ? { ...item, visible: !item.visible } : item))
        );
    };
    ```

The following example demonstrates the implementation of an external legend for the KendoReact Chart.

<demo metaUrl="knowledge-base/charts/external-legend/" height="450"></demo>

### Grouping the Legend Items in Rows

Because the external legend is regular markup, you control the order and layout of its items.

The following example displays the line series in the first row and the area series in the second row.

<demo metaUrl="knowledge-base/charts/external-legend-grouped/" height="440"></demo>

To group the legend items by series type:

1. Add the [`type`](slug:api_charts_chartseriesitemprops#type) to each existing series configuration to identify its legend row.

    ```jsx
    const initialSeries = [
        { name: 'Revenue', type: 'line', color: '#1f77b4', data: [42, 48, 45], visible: true },
        { name: 'Online', type: 'area', color: '#2ca02c', data: [18, 21, 20], visible: true }
    ];
    ```

1. Filter the series by type inside each labeled row. Use a togglable [Button](slug:toggleable_button) whose [`selected`](slug:api_buttons_buttonprops#selected) state reflects the series visibility.

    ```jsx
    const legendRows = [
        { type: 'line', label: 'Line series' },
        { type: 'area', label: 'Area series' }
    ];

    const legend = legendRows.map((row) => (
        <div key={row.type} role="group" aria-labelledby={`legend-row-${row.type}`}>
            <span id={`legend-row-${row.type}`}>{row.label}</span>
            {series
                .filter((item) => item.type === row.type)
                .map((item) => (
                    <Button
                        key={item.name}
                        togglable={true}
                        selected={item.visible}
                        onClick={() => toggleSeries(item.name)}
                    >
                        {item.name}
                    </Button>
                ))}
        </div>
    ));
    ```

1. In the click handler, create a new series configuration with the updated [`visible`](slug:api_charts_chartseriesitemprops#visible) value instead of changing the existing objects.

    ```jsx
    const toggleSeries = (name) => {
        setSeries((current) =>
            current.map((item) => (item.name === name ? { ...item, visible: !item.visible } : item))
        );
    };
    ```

1. Hide the built-in legend by setting the [`visible`](slug:api_charts_chartlegendprops#visible) property of the `ChartLegend` to `false`.

    ```jsx
    <ChartLegend visible={false} />
    ```

## See Also

-   [KendoReact Chart Documentation](https://www.telerik.com/kendo-react-ui/components/charts/)
-   [KendoReact ChartSeriesItem API](https://www.telerik.com/kendo-react-ui/components/charts/api/ChartSeriesItem/)
-   [KendoReact ChartLegend API](https://www.telerik.com/kendo-react-ui/components/charts/api/ChartLegend/)
-   [KendoReact Chart Legend](slug:legend_chart_charts)
-   [Toggleable KendoReact Button](slug:toggleable_button)
