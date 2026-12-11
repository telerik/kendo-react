---
title: Toolbar Tools
description: 'Learn how to use the Toolbar Tools in the KendoReact Grid to enhance user interactions and streamline workflows with customizable actions.'
components: ['grid']
slug: toolbar_tools_grid
position: 225
tier: premium
---

# Toolbar Tools

The KendoReact Grid provides toolbar tools to enhance user interactions and streamline workflows. These tools allow you to perform actions like sorting, filtering, and managing columns directly from the toolbar.

<CtaPanelOverview></CtaPanelOverview>

## Overview

To configure toolbar tools, wrap them with the [`GridToolbar`](slug:api_grid_gridtoolbarprops) component and place it inside the Grid. You can use both custom and built-in tools in the GridToolbar. The following is a list of the KendoReact Grid Toolbar Tools that are available built-in:

-   [`GridToolbarSort`](slug:api_grid_gridtoolbarsortprops) - component for applying sorting to the Grid.
-   [`GridToolbarFilter`](slug:api_grid_gridtoolbarfilterprops) - component for applying filters to the Grid.
-   [`GridToolbarGroup`](slug:api_grid_gridtoolbargroupprops) - component for applying grouping to the Grid.
-   [`GridToolbarColumnsChooser`](slug:api_grid_gridtoolbarcolumnschooserprops) - component for controlling the visibility of the columns inside the Grid.
-   [`GridToolbarCheckboxFilter`](slug:api_grid_gridtoolbarcheckboxfilterprops) - component for filtering the Grid records using Checkboxes.
-   [`GridSearchBox`](slug:api_grid_gridsearchbox) - component for searching the Grid data.

> The Grid Toolbar Tools supports [adaptive rendering](slug:grid_adaptive_rendering), use the screen resolution configurator or resize the browser to explore how the Toolbar Tools adapts to different resolutions.

## Sort

The [`GridToolbarSort`](slug:api_grid_gridtoolbarsortprops) components provides option for both single and multiple sorting. In order the tool to be rendered, you should set [`sortable`](slug:api_grid_gridprops#toc-sortable) to `true`.

By default, the sorting mode is set to single. The following example demonstrates how you can enable multilpe sorting.

{% meta height:710 %}
{% embed_file toolbar-tools/sort/app.tsx preview %}
{% embed_file toolbar-tools/sort/main.tsx %}
{% endmeta %}

## Filter

The [`GridToolbarFilter`](slug:api_grid_gridtoolbarfilterprops) component allows you to apply filtering to the Grid. It provides a user-friendly interface for defining filter criteria, enabling users to refine the displayed data based on their needs.

The following example demonstrates the `GridToolbarFilter` component combined with `GridToolbarColumnsChooser`, where users can open a filter panel from the toolbar to define filter conditions per column.

{% meta height:710 %}
{% embed_file toolbar-tools/filter/app.tsx preview %}
{% embed_file toolbar-tools/filter/main.tsx %}
{% endmeta %}

## Group

The [`GridToolbarGroup`](slug:api_grid_gridtoolbargroupprops) components allows you to apply grouping to the Grid. In order the tool to be rendered, you should set [`groupable`](slug:api_grid_gridprops#toc-groupable) to `true`.

The following example demonstrates the `GridToolbarGroup` component, where users can select a column from the toolbar dropdown to group the Grid data.

{% meta height:710 %}
{% embed_file toolbar-tools/group/app.tsx preview %}
{% embed_file toolbar-tools/group/main.tsx %}
{% endmeta %}

## Columns Chooser

The [`GridToolbarColumnsChooser`](slug:api_grid_gridtoolbarcolumnschooserprops) component provides an easy way to control the visibility of the columns through the toolbar.

The following example demonstrates the `GridToolbarColumnsChooser` component, where users can show or hide individual columns via a dropdown list in the toolbar.

{% meta height:710 %}
{% embed_file toolbar-tools/column-chooser/app.tsx preview %}
{% embed_file toolbar-tools/column-chooser/main.tsx %}
{% endmeta %}

## Checkbox Filter

The [`GridToolbarCheckboxFilter`](slug:api_grid_gridtoolbarcheckboxfilterprops) component provides a checkbox list to filter the column data directly from the toolbar.

The following example demonstrates the `GridToolbarCheckboxFilter` component, where users can open a checkbox list for a column in the toolbar to filter rows by selecting one or more values.

{% meta height:710 %}
{% embed_file toolbar-tools/checkbox-filter/app.tsx preview %}
{% embed_file toolbar-tools/checkbox-filter/main.tsx %}
{% endmeta %}

## Search Box

The `GridSearchBox` component renders a search input in the toolbar and searches the Grid data as the user types. The search box creates a filter descriptor with the `or` logic and the `contains` operator for each searched field.

The following example stores the search text and controls the Grid search through their respective change events.

<demo metaUrl="grid/toolbar-tools/search/" height="650"></demo>

Configure the search behavior through the following Grid properties:

<TabStrip>
<TabStripTab title="searchFields">

Set [`searchFields`](slug:api_grid_gridprops#searchfields) to the fields that the search box will search. Each item can be a field name or an object with [`field`](slug:api_data-tools_searchfield#field), [`operator`](slug:api_data-tools_searchfield#operator), and [`ignoreCase`](slug:api_data-tools_searchfield#ignorecase) members. If you do not set `searchFields`, the Grid searches all columns that have a [`field`](slug:api_grid_gridcolumnprops#field).

```jsx
<Grid data={products} searchFields={['ProductName', 'QuantityPerUnit']} />
```

</TabStripTab>
<TabStripTab title="autoProcessData">

Set [`autoProcessData`](slug:api_grid_gridprops#autoprocessdata) to `true` or to an object with `search: true` to let the Grid apply the search to the data. Otherwise, process the data yourself.

```jsx
<Grid data={products} autoProcessData={{ search: true }} />
```

</TabStripTab>
<TabStripTab title="Search state">

To set the initial search, use the [`defaultSearch`](slug:api_grid_gridprops#defaultsearch) property. To control the search, use the [`search`](slug:api_grid_gridprops#search) property together with the `onSearchChange` event. The first filter descriptor of the search populates the search box.

```jsx
<Grid data={products} search={search} onSearchChange={handleSearchChange} />
```

</TabStripTab>
</TabStrip>

The Grid and the search box expose two different change events:

<TabStrip>
<TabStripTab title="GridSearchBox onChange">

The [`onChange`](slug:api_grid_gridsearchboxprops#onchange) event of the `GridSearchBox` fires when the input value changes. Read the typed text from the [`value`](slug:api_grid_gridsearchboxchangeevent#value) field of the [`GridSearchBoxChangeEvent`](slug:api_grid_gridsearchboxchangeevent), for example to store it in the application state.

```tsx
const handleSearchBoxChange = (event: GridSearchBoxChangeEvent) => {
    setSearchText(String(event.value ?? ''));
};
```

</TabStripTab>
<TabStripTab title="Grid onSearchChange">

The [`onSearchChange`](slug:api_grid_gridprops#onsearchchange) event of the Grid fires with the same input change. Its [`GridSearchChangeEvent`](slug:api_grid_gridsearchchangeevent) provides the resulting [`search`](slug:api_grid_gridsearchchangeevent#search) descriptor.

```tsx
const handleSearchChange = (event: GridSearchChangeEvent) => {
    setSearch(event.search);
};
```

</TabStripTab>
</TabStrip>

The `GridSearchBox` accepts the [TextBox properties](slug:api_inputs_textboxprops), such as `placeholder`, `style`, and `onKeyDown`. When you set a custom `placeholder`, add an `aria-label` that describes the search.

## Styling the Toolbar Tools Icon

The toolbar tools expose the `icon` and `svgIcon` properties, allowing you to customize the icons displayed in the toolbar tools.

The following example demonstrates how to use these properties to style the toolbar tools.

{% meta height:710 %}
{% embed_file toolbar-tools/styling/app.tsx preview %}
{% embed_file toolbar-tools/styling/main.tsx %}
{% embed_file toolbar-tools/styling/styles.css %}
{% endmeta %}

## Custom Toolbar Tools

You can integrate custom components in the toolbar and pass additional properties to them.

The following example demonstrates how to render custom editing tool inside the toolbar.

{% meta height:710 %}
{% embed_file toolbar-tools/custom-components/app.tsx preview %}
{% embed_file toolbar-tools/custom-components/main.tsx %}
{% endmeta %}

## Suggested Links

-   [Adaptive Rendering](slug:grid_adaptive_rendering)
-   [Grid Sorting Overview](slug:sorting_grid)
-   [API Reference of the Grid](slug:api_grid_gridprops)
-   [API Index of the Grid](slug:api_grid)
