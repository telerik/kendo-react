---
title: Filtering
description: 'Display the records of a KendoReact MultiSelect that meet specified criteria in React projects.'
components: ["multiselect"]
slug: filtering_multiselect
subject: Filtering feature of MultiSelect
position: 10000
tier: premium
---

# Filtering

To enable the filtering functionality of the MultiSelect, set the [`filterable`]({% slug api_dropdowns_multiselectprops %}#toc-filterable) property to `true`.

<CtaPanelOverview></CtaPanelOverview>

## Basic Configuration

On every user modification of the input value, the MultiSelect triggers an [`onFilterChange`]({% slug api_dropdowns_multiselectprops %}#toc-onfilterchange) event. The event argument contains the typed string value that you can use to filter the source.

{% meta height:300 %}
{% embed_file multiselect/filtering-basic/func/app.tsx preview %}
{% embed_file multiselect/filtering-basic/func/main.tsx %}
{% endmeta %}

To filter the data after a delay, use a similar implementation. You can toggle the [`loading`]({% slug api_dropdowns_multiselectprops %}#toc-loading) property and provide the user with a visual indication of the filtering process.

{% meta height:300 %}
{% embed_file multiselect/filtering-with-delay/func/app.tsx preview %}
{% embed_file multiselect/filtering-with-delay/func/main.tsx %}
{% endmeta %}

### Customizing the Loading Indicator

The Boolean `loading` property displays the built-in loading icon of the MultiSelect. To customize the indicator type, size, or color, render a [Loader](slug:overview_loader) in the [`suffix`](slug:api_dropdowns_multiselectprops#suffix) of the MultiSelect while the data is loading.

The following example demonstrates a MultiSelect that displays a converging-spinner Loader while it filters the data after a delay.

{% meta height:300 %}
{% embed_file multiselect/custom-loading/func/app.tsx preview %}
{% embed_file multiselect/custom-loading/func/main.tsx %}
{% embed_file multiselect/custom-loading/func/shared-dd-countries.ts %}
{% embed_file multiselect/custom-loading/func/styles.css %}
{% endmeta %}

To add a custom loading indicator:

1. Keep `loading` set to `false` to display only the custom indicator.

    ```jsx
    <MultiSelect loading={false} />
    ```

1. Create a component that wraps a `Loader` in an [`InputSuffix`](slug:api_inputs_inputsuffix). Set the [`type`](slug:api_indicators_loaderprops#type), [`size`](slug:api_indicators_loaderprops#size), and [`themeColor`](slug:api_indicators_loaderprops#themecolor) properties of the Loader. For more information, see [Loader appearance](slug:appearance_loader).

    ```jsx
    const LoadingSuffix = () => (
        <InputSuffix>
            <Loader type="converging-spinner" size="small" themeColor="primary" ariaLabel="Loading countries" />
        </InputSuffix>
    );
    ```

1. Set the [`ariaLabel`](slug:api_indicators_loaderprops#arialabel) property of the Loader to describe the loading process. The Loader renders with the `status` role.

    ```jsx
    <Loader ariaLabel="Loading countries" />
    ```

1. Pass the component to the `suffix` property only while the data is loading, and pass `undefined` after the data loads.

    ```jsx
    <MultiSelect loading={false} suffix={loading ? LoadingSuffix : undefined} />
    ```

1. Use the [`className`](slug:api_dropdowns_multiselectprops#classname) property to apply a CSS rule that hides the clear icon while the custom indicator is visible.

    ```jsx
    <MultiSelect className={loading ? 'custom-loading' : undefined} />
    ```

    The following CSS hides the clear icon and adds space beside the Loader:

    ```css
    .custom-loading .k-clear-value {
        display: none;
    }

    .custom-loading .k-input-suffix {
        padding-inline-end: var(--kendo-spacing-2);
    }
    ```

For more information about the suffix and prefix of the MultiSelect, refer to the article on [MultiSelect adornments](slug:adornments_multiselect).

## Minimum Filter Length

The following example demonstrates how to update the data and open the drop-down list of the MultiSelect only after typing a minimum number of characters.

{% meta height:300 %}
{% embed_file multiselect/filtering-minfilter/func/app.tsx preview %}
{% embed_file multiselect/filtering-minfilter/func/main.tsx %}
{% endmeta %}

## Grouping with Filtering

The following example demonstrates how to configure the MultiSelect in a Grouping + Filtering scenario.

{% meta height:350 %}
{% embed_file multiselect/grouping-filtering/data.ts %}
{% embed_file multiselect/grouping-filtering/app.tsx preview %}
{% embed_file multiselect/grouping-filtering/main.tsx %}
{% endmeta %}

## Filtering with Remote Data and Virtualization

The following example demonstrates how to configure the MultiSelect to use remote data along with data caching, virtual scrolling, and filtering.

{% meta height:300 %}
{% embed_file multiselect/virtualization-filtering-remote-data/func/app.tsx preview %}
{% embed_file multiselect/virtualization-filtering-remote-data/func/main.tsx %}
{% endmeta %}

## Preventing Text Input

To keep the MultiSelect enabled and allow users to select items without typing text in its input, set the `readOnly` attribute of the input through the [`inputAttributes`](slug:api_dropdowns_multiselectprops#inputattributes) property and leave filtering disabled. Users can still open the popup, select and deselect items with the mouse or keyboard, and remove tags.

The `filterable` and `disabled` properties control different behavior:

- Leaving `filterable` as `false` only stops the MultiSelect from raising `onFilterChange`. Users can still type in the input.
- Setting [`disabled`](slug:api_dropdowns_multiselectprops#disabled) to `true` prevents any interaction, including selection.

The following example demonstrates a MultiSelect whose input does not accept typed text.

{% meta height:300 %}
{% embed_file multiselect/prevent-typing/func/app.tsx preview %}
{% embed_file multiselect/prevent-typing/func/main.tsx %}
{% endmeta %}

> The `inputAttributes` property applies to the input of the MultiSelect. In [adaptive mode](slug:adaptive_rendering_multiselect), the filter input in the action sheet is a separate element and is not affected by these attributes.

## Suggested Links

-   [API Reference of the MultiSelect]({% slug api_dropdowns_multiselectprops %})
