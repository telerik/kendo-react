---
title: AxisTitlePosition
description: "Learn how to build custom functionality when working with the React Charts by Kendo UI with the help of the AxisTitlePosition."
api_reference: true
type: inner_api
slug: api_charts_axistitleposition
---

# AxisTitlePosition
Specifies the position of an axis title.

The possible values are:
- `"top"`&mdash;Positions the title at the top of the axis.
- `"bottom"`&mdash;Positions the title at the bottom of the axis.
- `"left"`&mdash;Positions the title at the left of the axis.
- `"right"`&mdash;Positions the title at the right of the axis.
- `"center"`&mdash;Positions the title at the center of the axis.

Basic usage of the `position` option in the Chart value axis title configuration.
```jsx
import { Chart, ChartValueAxis, ChartValueAxisItem } from '@progress/kendo-react-charts';

const ChartContainer = () => (
 <Chart>
   <ChartValueAxis>
     <ChartValueAxisItem title={{ text: 'Title', position: "top" }}/>
   </ChartValueAxis>
 </Chart>
);
```


`type` AxisTitlePosition = "top" | "bottom" | "left" | "right" | "center";
