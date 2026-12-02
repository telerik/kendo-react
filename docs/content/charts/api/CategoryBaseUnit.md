---
title: CategoryBaseUnit
description: "Learn how to build custom functionality when working with the React Charts by Kendo UI with the help of the CategoryBaseUnit."
api_reference: true
type: inner_api
slug: api_charts_categorybaseunit
---

# CategoryBaseUnit
Specifies the `baseUnit` type of the category axis.

The possible values are:
- `"milliseconds", "seconds", "minutes", "hours", "days", "weeks", "months", "years"`&mdash;Sets a fixed base time interval for the axis labels.
- `"auto"`&mdash;Automatically determines the base unit by the minimum difference between subsequent categories.
- `"fit"`&mdash;Adjusts the `categoryAxis.baseUnitStep` and base unit so that the number of categories does not exceed `categoryAxis.maxDateGroups`, and uses the `series.aggregate` function to aggregate data based on the selected base unit.


Basic usage of the `baseUnit` option in the Chart category axis configuration.
```jsx
import {
 Chart,
 ChartCategoryAxis,
 ChartCategoryAxisItem,
 ChartSeries,
 ChartSeriesItem
} from '@progress/kendo-react-charts';

const baseUnit = "months";
const data = [{ category: new Date(2000, 0, 1), value: 1 }, { category: new Date(2001, 0, 1), value: 1}];

const ChartContainer = () => (
 <Chart>
   <ChartCategoryAxis>
    <ChartCategoryAxisItem baseUnit={baseUnit} />
   </ChartCategoryAxis>
   <ChartSeries>
     <ChartSeriesItem categoryField="category" data={data} />
   </ChartSeries>
 </Chart>
);
```


`type` CategoryBaseUnit = "milliseconds" | "seconds" | "minutes" | "hours" | "days" | "weeks" | "months" | "years" | "auto" | "fit";
