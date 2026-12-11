---
title: Default State
description: 'Set the default value of the KendoReact DatePicker in React projects by using the defaultValue property to preselect a date in uncontrolled mode.'
components: ["datepicker"]
slug: default_value_datepicker
position: 3
---

# DatePicker Default State

By default, the DatePicker value is `null` and the Calendar popup is hidden.

The DatePicker provides options for:

-   [Setting its default value](#toc-setting-the-default-value)
-   [Setting the default state of its popup](#toc-setting-the-default-popup-state)

<div data-component="StartKendoReactFreeSection"></div>

## Setting the Default Value

To set the initial value that is rendered by the DatePicker, set the [`defaultValue`](slug:api_dateinputs_datepickerprops#defaultvalue) property. This approach allows the component to display a value upon its initial render while remaining in an uncontrolled state.

<demo metaUrl="dateinputs/datepicker/default/value/func/" height="480"></demo>

## Setting the Default Popup State

To display the calendar popup when the DatePicker initially renders, set the [`defaultShow`](slug:api_dateinputs_datepickerprops#defaultshow) property to `true`. This approach allows the component to show an open calendar popup while remaining in an uncontrolled state.

<demo metaUrl="dateinputs/datepicker/default/popup/func/" height="480"></demo>

## Suggested Links

-   [API Reference of the DatePicker](slug:api_dateinputs_datepickerprops)
-   [React Date Inputs](slug:overview_dateinputs)
