---
title: DashType
description: "Learn how to build custom functionality when working with the React Charts by Kendo UI with the help of the DashType."
api_reference: true
type: inner_api
slug: api_charts_dashtype
---

# DashType
Specifies the dash line type.

The possible values are:
- `"dash"`&mdash;Creates a line that consists of dashes.
- `"dashDot"`&mdash;Creates a line that consists of a repeating dash-dot pattern.
- `"dot"`&mdash;Creates a line that consists of dots.
- `"longDash"`&mdash;Creates a line that consists of a repeating long-dash pattern.
- `"longDashDot"`&mdash;Creates a line that consists of a repeating long-dash-dot pattern.
- `"longDashDotDot"`&mdash;Creates a line that consists of a repeating long-dash-dot-dot pattern.
- `"solid"`&mdash;Creates a solid line.

Basic usage of the `dashType` option in the Chart value axis configuration.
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
     <ChartSeriesItem type="line" data={data} dashType="dot" />
   </ChartSeries>
 </Chart>
);
```


`type` DashType = "dash" | "dashDot" | "dot" | "longDash" | "longDashDot" | "longDashDotDot" | "solid";
