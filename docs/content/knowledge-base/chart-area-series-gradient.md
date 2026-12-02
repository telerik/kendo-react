---
title: Apply a Gradient to an Area Chart in KendoReact
description: Learn how to render a blue-to-white gradient fill in a KendoReact Chart area series by referencing an SVG linear gradient.
type: how-to
page_title: Apply a Gradient to an Area Chart - KendoReact Chart
slug: chart-area-series-gradient
tags: chart, area chart, gradient, svg, series color
res_type: kb
category: knowledge-base
components: ["chart"]
---

## Environment

<table>
    <tbody>
        <tr>
            <td>Product Version</td>
            <td>16.1.0</td>
        </tr>
        <tr>
            <td>Product</td>
            <td>Progress® KendoReact Chart</td>
        </tr>
    </tbody>
</table>

## Description

I want to apply a vertical gradient to a KendoReact Chart area series, with blue near the line and white near the chart baseline.

This KB also answers the following questions:

* How do I apply a gradient to an area chart in KendoReact?
* How can I render a gradient fill for only one area series?
* How do I use an SVG linear gradient as a KendoReact Chart area series color?

## Solution

Set the `color` of an `area` series to an SVG paint-server reference in the form `url(#gradient-id)`. Define the matching `linearGradient` in a hidden SVG `<defs>` element.

Use a unique gradient ID for each chart instance. The following snippet defines a vertical blue-to-white gradient:

```tsx
const gradientId = React.useId().replace(/:/g, '');

<svg aria-hidden="true" width="0" height="0" style={{ position: 'absolute' }}>
    <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#3171f4" stopOpacity="0.5" />
            <stop offset="55%" stopColor="#3171f4" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#3171f4" stopOpacity="0" />
        </linearGradient>
    </defs>
</svg>
```

Apply the gradient and set the area boundary line color:

```tsx
<ChartSeriesItem
    type="area"
    data={data}
    color={`url(#${gradientId})`}
    line={{ color: '#3171f4', width: 2 }}
    markers={{ visible: false }}
/>
```

Do not use `overlay={{ gradient: 'glass' }}` for this scenario. The `glass` overlay does not support area series or custom gradient stops.

The following example renders an Area Chart with a vertical blue-to-white gradient:

{% meta height:500 %}
{% embed_file charts/chart-area-series-gradient/app.tsx preview %}
{% embed_file charts/chart-area-series-gradient/main.tsx %}
{% endmeta %}

## See Also

* [Area Charts](slug:area_seriestypes_charts)
* [ChartSeriesItem API](slug:api_charts_chartseriesitemprops)
