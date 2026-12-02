---
title: AxisLabelsPosition
description: "Learn how to build custom functionality when working with the React Charts by Kendo UI with the help of the AxisLabelsPosition."
api_reference: true
type: inner_api
slug: api_charts_axislabelsposition
---

# AxisLabelsPosition
Specifies the position of the axis labels.

The possible values are:
- `"start"`&mdash;Positions the labels at the start of the axis, typically located at the left or bottom end of the Chart, unless the crossing axis is reversed.
- `"end"`&mdash;Positions the labels at the end of the axis, usually at the top or right end of the Chart, unless the crossing axis is reversed.
- `"onAxis"`&mdash;Positions the labels on the axis.
- `""`&mdash;Positions the labels based on the axis type.

Basic usage of the `position` option in the Chart category axis labels configuration.
```jsx
import { Chart, ChartValueAxis, ChartValueAxisItem } from '@progress/kendo-react-charts';

const ChartContainer = () => (
 <Chart>
   <ChartValueAxis>
     <ChartValueAxisItem labels={{ position: "end" }}/>
   </ChartValueAxis>
 </Chart>
);
```


`type` AxisLabelsPosition = "start" | "end" | "onAxis" | "";
