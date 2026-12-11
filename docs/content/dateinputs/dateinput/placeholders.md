---
title: Placeholders
description: 'Control how the KendoReact DateInput renders its text hint and the descriptions of the format sections in the input field in React projects.'
components: ['dateinput']
slug: placeholders_dateinput
position: 10
---

# DateInput Placeholders

The DateInput enables you to [render a text hint](#toc-text-hints), [specify a floating label](#toc-floating-labels), and [provide descriptions for the format sections](#toc-format-sections-description) of its input field.

## Text Hints

When the value of the DateInput is `null`, or there is no partial selection, you can specify a text hint for the input field by setting the [`placeholder`](slug:api_dateinputs_dateinputprops#placeholder) option of the component.

<demo metaUrl="dateinputs/dateinput/placeholder/hint/func/" height="210"></demo>

## Floating Labels

You can specify a floating label for the input field by setting the [`label`](slug:api_dateinputs_dateinputprops#label) property of the DateInput. Also, to disable the default date mask of the DateInput when no value is present, set its [`placeholder`](slug:api_dateinputs_dateinputprops#placeholder) value to an empty string.

<demo metaUrl="dateinputs/dateinput/placeholder/floating-label/func/" height="150"></demo>

## Format Sections Description

The [`formatPlaceholder`](slug:api_dateinputs_dateinputprops#formatplaceholder) option enables you to set the way the format sections of the input field are rendered&mdash;for example, whether the month input is prompted as `month` or `MM`.

The `formatPlaceholder` provides the following available options which you can set:

-   `'wide'`&mdash;Displays the full description of the format section. For example, turns `MM` into `month`. Retrieved from [CLDR](https://github.com/telerik/kendo-intl/blob/develop/docs/cldr/index.md).
-   `'narrow'`&mdash;Displays the narrow description of the format section. For example, turns `MM` into `mo.`. Retrieved from [CLDR](https://github.com/telerik/kendo-intl/blob/develop/docs/cldr/index.md).
-   `'short'`&mdash;Displays the short description of the format section. For example, turns `MM` into `mo.`. Retrieved from [CLDR](https://github.com/telerik/kendo-intl/blob/develop/docs/cldr/index.md).
-   `'formatPattern'`&mdash;Directly displays the format section. For example, turns `MM` into `MM`.
-   [`CustomFormatPlaceholder`](slug:api_dateinputs_dateinputcustomformatplaceholder)&mdash;An object that defines the description of the format sections. For example, `{ day: 'd.', month: 'M.', year: 'y', hour: 'h.' }`.

<demo metaUrl="dateinputs/dateinput/placeholder/format/func/" height="500"></demo>

## Suggested Links

-   [Learn about KendoReact Free.](slug:getting_started_free_vs_premium)
-   [API Reference of the DateInput](slug:api_dateinputs_dateinputprops)
-   [React Date Inputs](slug:overview_dateinputs)
