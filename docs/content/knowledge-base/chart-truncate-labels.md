---
title: Truncate Chart Axis Labels
description: 'Truncate lengthy KendoReact Chart axis labels with a labels content callback.'
type: how-to
page_title: Truncate Chart Axis Labels - KendoReact Charts
slug: chart-truncate-labels
tags: chart, axis labels, truncate, ellipsis
res_type: kb
category: knowledge-base
components: ["chart"]
---

## Environment

| Product | Progress® KendoReact Charts |
| --- | --- |
| Product Version | 16.1.0 |

## Description

Long category-axis labels in a KendoReact Chart can overlap or become difficult to read. Use the `labels.content` callback to truncate the labels and add an ellipsis.

This KB also answers the following questions:

* How do I shorten long Chart category labels with an ellipsis?
* How can I avoid overlapping text on a Chart axis?
* How do I use the `labels.content` callback for axis label text?

## Solution

Set the [`labels.content`](slug:api_charts_chartcategoryaxislabelsprops#content) callback on [`ChartCategoryAxisItem`](slug:api_charts_chartcategoryaxisitemprops). The callback receives the source value and can return a shortened display value with an ellipsis.

```tsx
const truncateLabel = (value: string): string => (value.length > 12 ? `${value.slice(0, 12)}...` : value);

<ChartCategoryAxisItem
  categories={categories}
  labels={{ content: (event) => truncateLabel(String(event.value)) }}
/>
```

The following example truncates warehouse names that exceed 12 characters.

<demo metaUrl="knowledge-base/charts/chart-truncate-labels/" height="430"></demo>

## See Also

- [KendoReact Chart Axis Labels](slug:labels_chart_charts#customizing-the-content)
