---
title: BaseUnit
description: "Learn how to build custom functionality when working with the React Charts by Kendo UI with the help of the BaseUnit."
api_reference: true
type: inner_api
slug: api_charts_baseunit
---

# BaseUnit
Specifies the `baseUnit` type of an X or Y axis.

The possible values are:
- `"milliseconds"`&mdash;Sets the base unit to milliseconds.
- `"seconds"`&mdash;Sets the base unit to seconds.
- `"minutes"`&mdash;Sets the base unit to minutes.
- `"hours"`&mdash;Sets the base unit to hours.
- `"days"`&mdash;Sets the base unit to days.
- `"weeks"`&mdash;Sets the base unit to weeks.
- `"months"`&mdash;Sets the base unit to months.
- `"years"`&mdash;Sets the base unit to years.

Basic usage of the `baseUnit` option in the Chart value axis configuration.
```jsx
import {
 Chart,
 ChartXAxis,
 ChartXAxisItem,
 ChartSeries,
 ChartSeriesItem
} from '@progress/kendo-react-charts';

const baseUnit = "months";
const data = [[new Date(2000, 0, 1), 1], [new Date(2001, 0, 1), 1]];

const ChartContainer = () => (
 <Chart>
   <ChartXAxis>
    <ChartXAxisItem baseUnit={baseUnit} />
   </ChartXAxis>
   <ChartSeries>
     <ChartSeriesItem type="scatter" data={data} />
   </ChartSeries>
 </Chart>
);
```


`type` BaseUnit = "milliseconds" | "seconds" | "minutes" | "hours" | "days" | "weeks" | "months" | "years";
