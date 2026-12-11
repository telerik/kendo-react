---
title: Placeholders
description: 'Render a text hint or provide descriptions for the format sections of the KendoReact TimePicker in React projects.'
components: ['timepicker']
slug: placeholders_timepicker
position: 10
---

# TimePicker Placeholders

The TimePicker enables you to [render a text hint](#toc-text-hints) for its input field and to [provide descriptions for the format sections](#toc-format-sections-description).

## Text Hints

When the value of the TimePicker is `null`, or there is no partial selection, you can specify a text hint for the input field by setting the [`placeholder`](slug:api_dateinputs_timepickerprops#placeholder) option of the component.

<demo metaUrl="dateinputs/timepicker/placeholder/hint/func/" height="500"></demo>

## Floating Labels

You can specify a floating label for the input field by setting the [`label`](slug:api_dateinputs_timepickerprops#label) property of the TimePicker. Also, to disable the default time mask of the TimePicker when no value is present, set its [`placeholder`](slug:api_dateinputs_timepickerprops#placeholder) value to an empty string.

<demo metaUrl="dateinputs/timepicker/placeholder/floating-label/func/" height="500"></demo>

## Format Sections Description

The [`formatPlaceholder`](slug:api_dateinputs_timepickerprops#formatplaceholder) option enables you to set the way the format sections of the input field are rendered. For example, whether the minutes input is prompted as `minute` or `mm`.

The `formatPlaceholder` provides the following available options which you can set:

-   `'wide'`&mdash;Displays the full description of the format section. For example, turns `mm` into `minute`. Retrieved from [CLDR](https://github.com/telerik/kendo-intl/blob/develop/docs/cldr/index.md).
-   `'narrow'`&mdash;Displays the narrow description of the format section. Retrieved from [CLDR](https://github.com/telerik/kendo-intl/blob/develop/docs/cldr/index.md).
-   `'short'`&mdash;Displays the short description of the format section. Retrieved from [CLDR](https://github.com/telerik/kendo-intl/blob/develop/docs/cldr/index.md).
-   `'formatPattern'`&mdash;Directly displays the format section. For example, turns `mm` into `mm`.
-   [`CustomFormatPlaceholder`](slug:api_dateinputs_dateinputcustomformatplaceholder)&mdash;An object that defines the description of the format sections. For example, `{ hour: 'h.', minute: 'm.' }`.

<demo metaUrl="dateinputs/timepicker/placeholder/format/func/" height="500"></demo>

## Suggested Links

-   [React Time Picker](slug:overview_timepicker)
-   [API Reference of the TimePicker](slug:api_dateinputs_timepicker)
-   [React Date Inputs](slug:overview_dateinputs)
