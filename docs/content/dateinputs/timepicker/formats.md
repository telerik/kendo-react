---
title: Formats
description: 'Control how the KendoReact TimePicker displays its time value by using predefined or custom time format specifiers.'
components: ['timepicker']
slug: formats_timepicker
position: 8
---

# TimePicker Formats

You can control the format of the TimePicker by using [`format`](slug:api_dateinputs_timepickerprops#format).

## Single Format

The TimePicker displays the value in a single format when the input is not focused. To set the format, provide a `string` or a [`DateFormatOptions`](slug:api_intl_dateformatoptions) object to the `format` property. By default, `format` is set to `'t'`.

For more information on the supported date formats, refer to the [Formatting Options](#toc-formatting-options) section.

<demo metaUrl="dateinputs/timepicker/formats/func/" height="580"></demo>

## Formatting Options

The `format` property of the TimePicker supports:

-   [Predefined date formats](#toc-predefined-date-formats)
-   [Custom date formats](#toc-custom-date-formats)
-   Skeleton and field formats through a [`DateFormatOptions`](slug:api_intl_dateformatoptions) object, for example `{ skeleton: 'hm' }` or `{ hour: 'numeric', minute: '2-digit' }`.

### Predefined Date Formats

The predefined date formats are specifiers that convert a valid [JavaScript `Date` object](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) into a human-readable date or time based on the locale.

The following table lists the supported time format specifiers for the `en` locale. The results are for the time 9:05:03 AM.

| Specifier | Description                     | Result       |
| --------- | ------------------------------- | ------------ |
| `t`       | Short time pattern: `h:mm a`.   | `9:05 AM`    |
| `T`       | Long time pattern: `h:mm:ss a`. | `9:05:03 AM` |

### Custom Date Formats

When the predefined date formats do not fit your requirements, create a custom date format string by using one or more custom date specifiers.

The following table lists the supported specifiers for custom time formats. The results are for the time 9:05:03.123 AM.

| Specifier | Description                                | Result                                                                                                                                                        |
| --------- | ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `a`       | Renders the day period.                    | `a`, `aa`, `aaa`&mdash;Short day period name (`AM`).<br />`aaaa`&mdash;Wide day period name (`AM`).<br />`aaaaa`&mdash;Narrow day period name (`a`).          |
| `h`       | Renders the hour by using a 12-hour clock. | `h a`&mdash;Hour (`9 AM`).<br />`hh a`&mdash;Zero-padded hour (`09 AM`).                                                                                      |
| `H`       | Renders the hour by using a 24-hour clock. | `H:mm`&mdash;Hour (`9:05`).<br />`HH:mm`&mdash;Two-digit hour (`09:05`).                                                                                      |
| `m`       | Renders the minutes.                       | `H:m`&mdash;Minutes (`9:5`).<br />`H:mm`&mdash;Two-digit minutes (`9:05`).                                                                                    |
| `s`       | Renders the seconds.                       | `HH:mm:s`&mdash;Seconds (`09:05:3`).<br />`HH:mm:ss`&mdash;Two-digit seconds (`09:05:03`).                                                                    |
| `S`       | Renders the fractional seconds.            | `s.S`&mdash;Fractional seconds (`3.1`).<br />`s.SS`&mdash;Two-digit fractional seconds (`3.12`).<br />`s.SSS`&mdash;Three-digit fractional seconds (`3.123`). |

## Suggested Links

-   [React Time Picker](slug:overview_timepicker)
-   [API Reference of the TimePicker](slug:api_dateinputs_timepicker)
-   [Supported Date and Number Formats](https://github.com/telerik/kendo-intl/tree/master/docs)
-   [React Date Inputs](slug:overview_dateinputs)
