---
title: MarkerType
description: "Learn how to build custom functionality when working with the React Charts by Kendo UI with the help of the MarkerType."
api_reference: true
type: inner_api
slug: api_charts_markertype
---

# MarkerType
Specifies the marker type.

> Note that `"rect"` is an alias for `"square"`.

The possible values are:
- `"square"`&mdash;Creates a square marker.
- `"circle"`&mdash;Creates a circle marker.
- `"triangle"`&mdash;Creates a triangle marker.
- `"cross"`&mdash;Creates a cross marker.
- `"rect"`&mdash;Creates a rectangle marker.
- `"roundedRect"`&mdash;Creates a rounded rectangle marker.

Basic usage of the `type` option in the Chart series markers configuration.
```jsx
import {
 Chart,
 ChartSeries,
 ChartSeriesItem
} from '@progress/kendo-react-charts';

const data = [1, 2, 3];
const markerType = "cross";

const ChartContainer = () => (
 <Chart>
   <ChartSeries>
     <ChartSeriesItem type="line" data={data} markers={{ type: markerType }} />
   </ChartSeries>
 </Chart>
);
```


`type` MarkerType = "square" | "circle" | "triangle" | "cross" | "rect" | "roundedRect";
