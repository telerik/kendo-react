---
title: NotePosition
description: "Learn how to build custom functionality when working with the React Charts by Kendo UI with the help of the NotePosition."
api_reference: true
type: inner_api
slug: api_charts_noteposition
---

# NotePosition
Specifies the position of a note.

The possible values are:
- `"top"`&mdash;Positions the note at the top of the axis.
- `"bottom"`&mdash;Positions the note at the bottom of the axis.
- `"left"`&mdash;Positions the note at the left of the axis.
- `"right"`&mdash;Positions the note at the right of the axis.

Basic usage of the `position` option in the Chart value axis notes configuration.
```jsx
import {
 Chart,
 ChartValueAxis,
 ChartValueAxisItem
} from '@progress/kendo-react-charts';

const data = [{value: 1}];
const position = "right";

const ChartContainer = () => (
 <Chart>
   <ChartValueAxis>
     <ChartValueAxisItem notes={{ data, position }} />
   </ChartValueAxis>
 </Chart>
);
```


`type` NotePosition = "top" | "bottom" | "left" | "right";
