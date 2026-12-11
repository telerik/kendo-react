---
title: Placeholders
description: 'Render a text hint or provide descriptions for the format sections of the KendoReact DateTimePicker in React projects.'
components: ['datetimepicker']
slug: placeholders_datetimepicker
position: 11
---

# DateTimePicker Placeholders

The DateTimePicker enables you to [render a text hint](#toc-text-hints) for its input field, [specify a floating label](#toc-floating-labels), and [provide descriptions for the format sections](#toc-format-sections-description).

## Text Hints

When the value of the DateTimePicker is `null`, or there is no partial selection, you can specify a text hint for the input field by setting the [`placeholder`](slug:api_dateinputs_datetimepickerprops#placeholder) option of the component.

<demo metaUrl="dateinputs/datetimepicker/placeholder/hint/func/" height="580"></demo>

## Floating Labels

You can specify a floating label for the input field by setting the [`label`](slug:api_dateinputs_datetimepickerprops#label) property of the DateTimePicker. Also, to disable the default date mask of the DateTimePicker when no value is present, set its [`placeholder`](slug:api_dateinputs_datetimepickerprops#placeholder) value to an empty string.

<demo metaUrl="dateinputs/datetimepicker/placeholder/floating-label/func/" height="580"></demo>

## Format Sections Description

The [`formatPlaceholder`](slug:api_dateinputs_datetimepickerprops#formatplaceholder) option enables you to set the way the format sections of the input field are rendered. For example, whether the month input is prompted as `month` or `MM`.

The `formatPlaceholder` provides the following available options which you can set:

-   `'wide'`&mdash;Displays the full description of the format section. For example, turns `MM` into `month`. Retrieved from [CLDR](https://github.com/telerik/kendo-intl/blob/develop/docs/cldr/index.md).
-   `'narrow'`&mdash;Displays the narrow description of the format section. For example, turns `MM` into `mo.`. Retrieved from [CLDR](https://github.com/telerik/kendo-intl/blob/develop/docs/cldr/index.md).
-   `'short'`&mdash;Displays the short description of the format section. For example, turns `MM` into `mo.`. Retrieved from [CLDR](https://github.com/telerik/kendo-intl/blob/develop/docs/cldr/index.md).
-   `'formatPattern'`&mdash;Directly displays the format section. For example, turns `MM` into `MM`.
-   [`CustomFormatPlaceholder`](slug:api_dateinputs_dateinputcustomformatplaceholder)&mdash;An object that defines the description of the format sections. For example, `{ day: 'd.', month: 'M.', year: 'y', hour: 'h.' }`.

<demo metaUrl="dateinputs/datetimepicker/placeholder/format/func/" height="750"></demo>

## Suggested Links

-   [API Reference of the DateTimePicker](slug:api_dateinputs_datetimepicker)
-   [React Date Inputs](slug:overview_dateinputs)
