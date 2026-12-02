---
title: SeriesLabelsAlignment
description: "Learn how to build custom functionality when working with the React Charts by Kendo UI with the help of the SeriesLabelsAlignment."
api_reference: true
type: inner_api
slug: api_charts_serieslabelsalignment
---

# SeriesLabelsAlignment
Specifies the alignment of the label when [`series.type`]({% slug api_charts_series %}#type) is set to `"donut"`, `"funnel"`, `"pyramid"` or `"pie"`.

The supported values for `"donut"` and `"pie"` are:

- `"circle"`&mdash;Positions the labels in circle around the Chart.
- `"column"`&mdash;Positions the labels in columns to the left and right of the Chart.

The supported values for `"funnel"` and `"pyramid"` are:

- `"center"`&mdash;Positions the labels in the center over the segment.
- `"right"`&mdash;Positions the labels on the right side of the Chart and, if there is enough space, do not overlap the segments.
- `"left"`&mdash;Positions the labels on the left side of the Chart and, if there is enough space, do not overlap the segments.

`type` SeriesLabelsAlignment = "circle" | "column" | "center" | "right" | "left";
