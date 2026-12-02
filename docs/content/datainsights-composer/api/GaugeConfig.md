---
title: GaugeConfig
description: "Learn how to build custom functionality when working with the React DatAInsights Composer by Kendo UI with the help of the GaugeConfig."
api_reference: true
type: inner_api
slug: api_datainsights-composer_gaugeconfig
---

# GaugeConfig
Gauge-specific visualization configuration. Unlike Grid/Chart, a Gauge shows a
single aggregated value (e.g. total revenue against a target), not per-row data.


<table class="api-table api-table-properties">
<thead>
<tr>
<th class="th-name">Name</th>
<th class="th-type">Type</th>
<th class="th-default">Default</th>
<th class="th-desc">Description</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td class="table-cell-name">


#### aggregate


</td>
<td type class="table-cell-type">


<code>


[DatAInsightsAggregateFunction]({% slug api_datainsights-composer_datainsightsaggregatefunction %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


How `valueField` is aggregated across all rows into that single value.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### color?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Color of the value pointer. Ignored when `colors` is set.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### colors?


</td>
<td type class="table-cell-type">


<code>


[GaugeColorRangeConfig]({% slug api_datainsights-composer_gaugecolorrangeconfig %})[]


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Color ranges applied to the value pointer based on the current value.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### endAngle?


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Angle in degrees where the scale ends. Arc, Circular and Radial only; ignored for Linear.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### filter?


</td>
<td type class="table-cell-type">


<code>


[DatAInsightsFilterNode]({% slug api_datainsights-composer_datainsightsfilternode %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Scopes which rows feed the gauge's aggregate — e.g. a single entity ("SalesPerson is
Amy Alberts") rather than every row. Unlike Grid/Chart's `dataset.filter`, a Gauge has no
sort/take/aggregates (it reduces itself via `aggregate` instead), so this is a plain
filter, not a nested `dataset`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### gaugeType?


</td>
<td type class="table-cell-type">


<code>


[GaugeType]({% slug api_datainsights-composer_gaugetype %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Which gauge shape renders the value. Falls back to `'Arc'` when absent/unknown.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### label?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Optional label shown below the gauge (e.g. units or context).


</td>
</tr>
<tr>
<td class="table-cell-name">


#### majorUnit?


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Distance between major scale ticks. Must be a positive number.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### max


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The maximum value of the gauge scale. Ignored in favor of `targetField`'s aggregated
value when that's set and computes to something greater than `min`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### min


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The minimum value of the gauge scale.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### minorUnit?


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Distance between minor scale ticks. Must be a positive number.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### mirror?


</td>
<td type class="table-cell-type">


<code>


boolean


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Whether a Linear gauge mirrors its labels and ticks to the other side of the scale. Ignored for other shapes.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### orientation?


</td>
<td type class="table-cell-type">


<code>


[GaugeOrientation]({% slug api_datainsights-composer_gaugeorientation %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Direction of a Linear gauge. Defaults to `'Vertical'`; ignored for other shapes.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### pointerShape?


</td>
<td type class="table-cell-type">


<code>


[GaugePointerShape]({% slug api_datainsights-composer_gaugepointershape %})


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Shape of a Linear gauge's pointer. Ignored for other shapes.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### rangeSize?


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Thickness in pixels of the colored scale ranges.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### reverse?


</td>
<td type class="table-cell-type">


<code>


boolean


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Whether to reverse the gauge scale direction.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### startAngle?


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Angle in degrees where the scale starts. Arc, Circular and Radial only; ignored for Linear.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### targetField?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Optional field aggregated the same way as `valueField` (same `aggregate`, same `filter`)
to use as the gauge's dynamic max/target instead of the static `max` — e.g. compare
SalesYTD against SalesQuota so the scale always matches the real target rather than a
guessed round number.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### trackColor?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Color of the unfilled track behind the value. Accepts valid CSS color strings.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### valueField


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The data field aggregated into the single value the gauge displays.


</td>
</tr>
</tbody>
</table>



