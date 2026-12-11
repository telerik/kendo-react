---
title: Appearance
description: 'Add styling options to the KendoReact Chart in React projects.'
components: ['chart']
slug: appearance_chart_charts
position: 11
---

# Appearance

The colors of the Chart are derived from the active [KendoReact theme](https://github.com/telerik/kendo-themes). For customization of the themes, refer to the [customizing themes]({% slug themesandstyles %}) article.

## Setting the Dimensions

By default, the Chart is 400px high and as wide as its container. To set the dimensions of the Chart, use inline styles and CSS.

{% meta height:265 %}
{% embed_file styling/dimensions/func/app.tsx preview %}
{% embed_file styling/dimensions/func/main.tsx %}
{% endmeta %}

## Using Series Color from Themes v4

The 5.0 release of the Kendo Themes features an updated color palette for the chart series.

To revert to the series colors from version 4.x, you can:

-   Use the `default-dataviz-v4`, `bootstrap-dataviz-v4` or `material-dataviz-v4` swatches.

```ts
import '@progress/kendo-theme-default/dist/default-dataviz-v4.css';

// or
import '@progress/kendo-theme-bootstrap/dist/bootstrap-dataviz-v4.css';

// or
import '@progress/kendo-theme-material/dist/material-dataviz-v4.css';
```

-   Use [SCSS variables]({% slug customizingthemes %}) to revert the series colors to their previous defaults:

    -   `kendo-theme-default`:

    ```scss
    // Default v4
    $series-a: #ff6358;
    $series-b: #ffd246;
    $series-c: #78d237;
    $series-d: #28b4c8;
    $series-e: #2d73f5;
    $series-f: #aa46be;

    @import 'all.scss';
    ```

    -   `kendo-theme-bootstrap`:

    ```scss
    // Bootstrap v4
    $series-a: #0275d8;
    $series-b: #5bc0de;
    $series-c: #5cb85c;
    $series-d: #f0ad4e;
    $series-e: #e67d4a;
    $series-f: #d9534f;

    @import 'all.scss';
    ```

    -   `kendo-theme-material`:

    ```scss
    // Material v4
    $series-a: #3f51b5;
    $series-b: #2196f3;
    $series-c: #43a047;
    $series-d: #ffc107;
    $series-e: #ff5722;
    $series-f: #e91e63;

    @import 'all.scss';
    ```

*   Use the [`seriesColors`]({% slug api_charts_chart %}) prop on individual Chart instances:

{% meta height:470 %}
{% embed_file styling/v4-series-colors/func/app.tsx preview %}
{% embed_file styling/v4-series-colors/func/main.tsx %}
{% endmeta %}

## Using Pattern Fills

In addition to solid colors, the Chart series can also be filled with repeating patterns by using the series item [`pattern`](slug:api_charts_chartseriesitemprops#toc-pattern) property.

> The pattern inherits the series [`color`](slug:api_charts_chartseriesitemprops#toc-color) as main color and accepts an optional `background` color.

The following customizable pattern fills are available:

-   [Crosshatch Pattern]({% slug api_charts_crosshatchpattern %})&mdash;Uses crisscrossing lines to form a grid-like pattern.
-   [Diagonal Stripes Pattern]({% slug api_charts_diagonalstripespattern %})&mdash;Applies diagonal lines across the series.
-   [Dots Pattern]({% slug api_charts_dotspattern %})&mdash;Fills the series with evenly spaced dots.
-   [Grid Pattern]({% slug api_charts_gridpattern %})&mdash;Renders a regular grid pattern.
-   [Vertical Stripes Pattern]({% slug api_charts_verticalstripespattern %})&mdash;Displays vertical stripes.

The following example demonstrates the usage of the pattern fills for series.

{% meta height:470 %}
{% embed_file styling/patterns/app.tsx preview %}
{% embed_file styling/patterns/main.tsx %}
{% embed_file styling/patterns/data.ts %}
{% endmeta %}

## Limiting the Displayed Range

To limit the range which is displayed by the Chart:

1. Set the [`min`]({% slug api_charts_chartcategoryaxisitemprops %}#toc-min) and [`max`]({% slug api_charts_chartcategoryaxisitemprops %}#toc-max) options of the category axis.
1. Enable [panning]({% slug api_charts_chartprops %}#toc-pannable) and [zooming]({% slug api_charts_chartprops %}#toc-zoomable), so that the user is able to see the rest of the data.

{% meta height:470 %}
{% embed_file styling/range/func/app.tsx preview %}
{% embed_file styling/range/func/main.tsx %}
{% endmeta %}

## Customizing the Grid Line Colors

The Chart takes the default colors of the major and minor grid lines from the active Kendo theme. In the Kendo Meridian theme, the following Sass variables define these colors:

- `$kendo-chart-major-lines`&mdash;The color of the major grid lines.
- `$kendo-chart-minor-lines`&mdash;The color of the minor grid lines.

The theme outputs the values as the `--kendo-chart-major-lines` and `--kendo-chart-minor-lines` CSS custom properties on the `.k-chart` element, and the Chart reads them from its own element when it renders. Use one of the following approaches to change the grid line colors for all Charts:

- Set the Sass variables when you [compile the theme](slug:customizingthemes).

    ```scss
    @use '@progress/kendo-theme-meridian/scss/all.scss' as * with (
        $kendo-chart-major-lines: #d6d6d6,
        $kendo-chart-minor-lines: #ececec
    );
    ```

- Override the CSS custom properties on the `.k-chart` element when you use the precompiled CSS of the theme.

    ```css
    .k-chart {
        --kendo-chart-major-lines: #d6d6d6;
        --kendo-chart-minor-lines: #ececec;
    }
    ```

To change the grid lines of a single Chart or axis, set the [`color`](slug:api_charts_gridlines#color) option of the [`majorGridLines`](slug:api_charts_chartvalueaxisitemprops#majorgridlines) and [`minorGridLines`](slug:api_charts_chartvalueaxisitemprops#minorgridlines) settings of the axis. To apply the same settings to all axes of a Chart, use the [`ChartAxisDefaults`](slug:api_charts_chartaxisdefaultsprops) component. The [`GridLines`](slug:api_charts_gridlines) settings also control the [dash type](slug:api_charts_gridlines#dashtype), [width](slug:api_charts_gridlines#width), [step](slug:api_charts_gridlines#step), and [visibility](slug:api_charts_gridlines#visible) of the lines.

The following snippet sets the grid line colors of all axes in a Chart.

```jsx
<Chart>
    <ChartAxisDefaults majorGridLines={{ color: '#d6d6d6' }} minorGridLines={{ color: '#ececec', visible: true }} />
    {/* Category axis, value axis, and series */}
</Chart>
```

> The names and values of the theme variables can differ between themes and theme versions. To find the variables for your theme, see the [theme variables](https://www.telerik.com/design-system/docs/themes/kendo-themes/meridian/theme-variables/) reference.

## Suggested Links

-   [API Reference of the Chart]({% slug api_charts %})
-   [Creating Custom Styles]({% slug themebuilder %})
