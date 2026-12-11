---
title: Forms Support
description: 'Use the native HTML5 forms implementation of the KendoReact DateInput component in React projects to submit and validate the selected date.'
components: ['dateinput']
slug: forms_dateinput
position: 12
---

# DateInput Forms Support

The DateInput supports a native KendoReact implementation of [HTML5 form validation](https://developer.mozilla.org/en-US/docs/Learn/HTML/Forms/Form_validation).

Forms support enables you to validate input values and prevent the submission of forms which are in an invalid state.

## Functionality and Features

-   [Setting minimum validation requirements](#toc-setting-validation-requirements)
-   [Setting custom validation messages](#toc-setting-custom-validation-messages)
-   [Overriding the validity state](#toc-enforcing-the-validity-state)
-   [Disabling the visual representation of the validity state](#toc-disabling-the-validation-styling)

### Setting Validation Requirements

The DateInput supports props for setting basic validation requirements&mdash;for example, the minimum and maximum date. The [`min`](slug:api_dateinputs_dateinputprops#min), [`max`](slug:api_dateinputs_dateinputprops#max), and [`required`](slug:api_dateinputs_dateinputprops#required) properties enable the user to pre-define minimum requirements which define the validity state of the component and allow a successful form submission.

<demo metaUrl="dateinputs/dateinput/forms/basic/func/" height="490"></demo>

### Setting Custom Validation Messages

You can implement custom error messages which will be displayed when the DateInput is in an invalid state and the user tries to submit the form. To render a custom validation message, set the [`validationMessage`](slug:api_dateinputs_dateinputprops#validationmessage) prop.

<demo metaUrl="dateinputs/dateinput/forms/custom-message/func/" height="490"></demo>

### Enforcing the Validity State

The DateInput enables you to set its validity state by utilizing its props. Setting the validity state allows for the implementation of complex validation scenarios that are based on multiple sources. To override the current validity state and apply the corresponding styles, use the [`valid`](slug:api_dateinputs_dateinputprops#valid) prop.

<demo metaUrl="dateinputs/dateinput/forms/override/func/" height="730"></demo>

### Disabling the Validation Styling

By default, to achieve a visual representation of its invalid state, the DateInput applies the `k-invalid` class name to the wrapping component. To disable the utilization of `k-invalid`, set the [`validityStyles`](slug:api_dateinputs_dateinputprops#validitystyles) property to `false`.

<demo metaUrl="dateinputs/dateinput/forms/disable-styles/func/" height="650"></demo>

## Suggested Links

-   [Learn about KendoReact Free.](slug:getting_started_free_vs_premium)
-   [API Reference of the DateInput Props](slug:api_dateinputs_dateinputprops)
-   [React Date Inputs](slug:overview_dateinputs)
