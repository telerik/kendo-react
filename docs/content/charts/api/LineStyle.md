---
title: LineStyle
description: "Learn how to build custom functionality when working with the React Charts by Kendo UI with the help of the LineStyle."
api_reference: true
type: inner_api
slug: api_charts_linestyle
---

# LineStyle
Specifies the line style of the series.

The possible values are:
- `"normal"`&mdash;Connects the values with a straight line.
- `"step"`&mdash;Connects the values with a right-angled line. Available when [`series.type`]({% slug api_charts_series %}#type) is set to `"line"`.
- `"smooth"`&mdash;Connects the values with a smooth line. Not supported for stacked area series with missing values.

Basic usage of the `lineStyle` option in the Chart series configuration.
```jsx
import {
 Chart,
 ChartSeries,
 ChartSeriesItem
} from '@progress/kendo-react-charts';

const data = [1, 2, 3];

const ChartContainer = () => (
 <Chart>
   <ChartSeries>
     <ChartSeriesItem type="line" data={data} style="smooth" />
   </ChartSeries>
 </Chart>
);
```


`type` LineStyle = "normal" | "step" | "smooth";
