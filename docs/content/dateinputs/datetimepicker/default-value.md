---
title: Default State
description: 'Set the default value of the KendoReact DateTimePicker in React projects by using the defaultValue property to preselect a date and time.'
components: ["datetimepicker"]
slug: default_value_datetimepicker
position: 3
---

# DateTimePicker Default State

By default, the DateTimePicker value is `null` and the date-time selector popup is hidden.

The DateTimePicker provides options for:

-   [Setting its default value](#toc-setting-the-default-value)
-   [Setting the default state of its popup](#toc-setting-the-default-popup-state)

## Setting the Default Value

To set the initial value that is rendered by the DateTimePicker, set the [`defaultValue`](slug:api_dateinputs_datetimepickerprops#defaultvalue) property. This approach allows the component to display a value upon its initial render while remaining in an uncontrolled state.

<demo metaUrl="dateinputs/datetimepicker/default/value/func/" height="600"></demo>

## Setting the Default Popup State

To display a popup for the date-time selector when the DateTimePicker initially renders, set the [`defaultShow`](slug:api_dateinputs_datetimepickerprops#defaultshow) property to `true`. This approach allows the component to show an open popup for the date-time selector while remaining in an uncontrolled state.

<demo metaUrl="dateinputs/datetimepicker/default/popup/func/" height="600"></demo>

## Suggested Links

-   [API Reference of the DateTimePicker](slug:api_dateinputs_datetimepicker)
-   [React Date Inputs](slug:overview_dateinputs)
