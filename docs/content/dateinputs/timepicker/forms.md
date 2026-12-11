---
title: Forms Support
description: 'Use the native HTML5 forms implementation of the KendoReact TimePicker to validate its value and control its validity state.'
components: ['timepicker']
slug: forms_timepicker
position: 11
---

# TimePicker Forms Support

The TimePicker supports a native KendoReact implementation of [HTML5 form validation](https://developer.mozilla.org/en-US/docs/Learn/HTML/Forms/Form_validation).

Forms support enables you to validate input values and prevent the submission of forms which are in an invalid state.

## Functionality and Features

-   [Setting minimum validation requirements](#toc-setting-validation-requirements)
-   [Setting custom validation messages](#toc-setting-custom-validation-messages)
-   [Overriding the validity state](#toc-enforcing-the-validity-state)
-   [Disabling the visual representation of the validity state](#toc-disabling-the-validation-styling)

### Setting Validation Requirements

The TimePicker supports props for setting basic validation requirements&mdash;for example, the minimum and maximum time. The [`min`](slug:api_dateinputs_timepickerprops#min), [`max`](slug:api_dateinputs_timepickerprops#max), and [`required`](slug:api_dateinputs_timepickerprops#required) properties enable the user to pre-define minimum requirements which define the validity state of the component and allow a successful form submission.

<demo metaUrl="dateinputs/timepicker/forms/basic/func/" height="550"></demo>

### Setting Custom Validation Messages

You can implement custom error messages which will be displayed when the TimePicker is in an invalid state and the user tries to submit the form. To render a custom validation message, set the [`validationMessage`](slug:api_dateinputs_timepickerprops#validationmessage) prop.

<demo metaUrl="dateinputs/timepicker/forms/custom-message/func/" height="550"></demo>

### Enforcing the Validity State

The TimePicker enables you to set its validity state by utilizing its props. Setting the validity state allows for the implementation of complex validation scenarios that are based on multiple sources. To override the current validity state and apply the corresponding styles, use the [`valid`](slug:api_dateinputs_timepickerprops#valid) prop.

<demo metaUrl="dateinputs/timepicker/forms/override/func/" height="650"></demo>

### Disabling the Validation Styling

By default, to achieve a visual representation of its invalid state, the TimePicker applies the `k-invalid` class name to the wrapping component. To disable the utilization of `k-invalid`, set the [`validityStyles`](slug:api_dateinputs_timepickerprops#validitystyles) property to `false`.

<demo metaUrl="dateinputs/timepicker/forms/disable-styles/func/" height="630"></demo>

## Suggested Links

-   [React Time Picker](slug:overview_timepicker)
-   [API Reference of the TimePicker Props](slug:api_dateinputs_timepickerprops)
-   [React Date Inputs](slug:overview_dateinputs)
