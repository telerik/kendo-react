---
title: Formats
description: 'Control the date format of the KendoReact DateInput by using predefined and custom date format specifiers.'
components: ['dateinput']
slug: formats_dateinput
position: 8
---

# DateInput Formats

You can control the format of the DateInput by using the [`format`](slug:api_dateinputs_dateinputprops#format) property.

## Single Format

The DateInput displays the value in a single format at all times. To set the format, provide a `string` or a [`DateFormatOptions`](slug:api_intl_dateformatoptions) object to the `format` property. By default, `format` is set to `'d'`.

For more information on the supported date formats, refer to the [Formatting Options](#toc-formatting-options) section.

<demo metaUrl="dateinputs/dateinput/formats/func/" height="260"></demo>

## Two-Digit Year Format

When the [`format`](slug:api_dateinputs_dateinputprops#format) includes a two-digit year, the value will automatically be normalized to the current or previous century.

Whether the value will be assumed to be from the current or previous century is controlled by the [`twoDigitYearMax`](slug:api_dateinputs_dateinputprops#twoDigitYearMax) property. If the typed value is less than or equal to the [`twoDigitYearMax`](slug:api_dateinputs_dateinputprops#twoDigitYearMax) value, the date will be assumed to be from the current century. If it's more than it, the date will be assumed to be from the previous century.

By default, the [`twoDigitYearMax`](slug:api_dateinputs_dateinputprops#twoDigitYearMax) is set to 68.

<demo metaUrl="dateinputs/dateinput/two-digit-year/func/" height="180"></demo>

## Formatting Options

The `format` property of the DateInput supports:

-   [Predefined date formats](#toc-predefined-date-formats)
-   [Custom date formats](#toc-custom-date-formats)
-   Skeleton and field formats through a [`DateFormatOptions`](slug:api_intl_dateformatoptions) object, for example `{ skeleton: 'yMMMdEHm' }` or `{ year: 'numeric', month: 'short' }`.

### Predefined Date Formats

The predefined date formats are specifiers that convert a valid [JavaScript `Date` object](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) into a human-readable date or time based on the locale.

The following table lists the supported date format specifiers for the `en` locale.

| Specifier | Description                                                   | Result                                   |
| --------- | ------------------------------------------------------------- | ---------------------------------------- |
| `d`       | Short date pattern: `M/d/y`.                                  | `11/6/2025`                              |
| `D`       | Long date pattern: `EEEE, MMMM d, y`.                         | `Thursday, November 6, 2025`             |
| `F`       | Full date and time pattern: `EEEE, MMMM d, y h:mm:ss a`.      | `Thursday, November 6, 2025 12:00:00 AM` |
| `g`       | General date and time pattern (short time): `M/d/y h:mm a`.   | `11/6/2025 12:00 AM`                     |
| `G`       | General date and time pattern (long time): `M/d/y h:mm:ss a`. | `11/6/2025 12:00:00 AM`                  |
| `m`       | Abbreviated month and day pattern: `MMM d`.                   | `Nov 6`                                  |
| `M`       | Wide month and day pattern: `MMMM d`.                         | `November 6`                             |
| `y`       | Abbreviated month and year pattern: `MMM y`.                  | `Nov 2025`                               |
| `Y`       | Wide month and year pattern: `MMMM y`.                        | `November 2025`                          |
| `t`       | Short time pattern: `h:mm a`.                                 | `2:30 PM`                                |
| `T`       | Long time pattern: `h:mm:ss a`.                               | `2:30:45 PM`                             |

### Custom Date Formats

When the predefined date formats do not fit your requirements, create a custom date format string by using one or more custom date specifiers.

The following table lists the supported specifiers for custom date formats.

| Specifier | Description                                | Result                                                                                                                                                                                                                      |
| --------- | ------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `y`       | Renders the year.                          | `yy`&mdash;Two-digit year (`96`).<br />`yyy`, `yyyy`&mdash;Full year (`2025`).                                                                                                                                              |
| `M`       | Renders the month.                         | `M`&mdash;Numerical month (`1`).<br />`MM`&mdash;Zero-padded numerical month (`01`).<br />`MMM`&mdash;Abbreviated month (`Jan`).<br />`MMMM`&mdash;Wide month name (`January`).<br />`MMMMM`&mdash;Narrow month name (`J`). |
| `d`       | Renders the day of the month.              | `d`&mdash;Day of the month (`8`).<br />`dd`&mdash;Zero-padded day of the month (`08`).                                                                                                                                      |
| `E`       | Renders the day of the week.               | `E`, `EE`, `EEE`&mdash;Abbreviated day name (`Wed`).<br />`EEEE`&mdash;Wide day name (`Wednesday`).<br />`EEEEE`&mdash;Narrow day name (`W`).<br />`EEEEEE`&mdash;Short day name (`We`).                                    |
| `a`       | Renders the day period.                    | `a`, `aa`, `aaa`&mdash;Short day period name (`AM`).<br />`aaaa`&mdash;Wide day period name (`AM`).<br />`aaaaa`&mdash;Narrow day period name (`a`).                                                                        |
| `h`       | Renders the hour by using a 12-hour clock. | `h a`&mdash;Hour (`1 PM`).<br />`hh a`&mdash;Zero-padded hour (`01 PM`).                                                                                                                                                    |
| `H`       | Renders the hour by using a 24-hour clock. | `H:mm`&mdash;Hour (`1:00`).<br />`HH:mm`&mdash;Two-digit hour (`13:00`).                                                                                                                                                    |
| `m`       | Renders the minutes.                       | `H:m`&mdash;Minutes (`1:1`).<br />`H:mm`&mdash;Two-digit minutes (`1:01`).                                                                                                                                                  |
| `s`       | Renders the seconds.                       | `HH:mm:s`&mdash;Seconds (`01:01:1`).<br />`HH:mm:ss`&mdash;Two-digit seconds (`01:01:01`).                                                                                                                                  |

## Suggested Links

-   [Learn about KendoReact Free.](slug:getting_started_free_vs_premium)
-   [Supported Date and Number Formats](https://github.com/telerik/kendo-intl/tree/master/docs)
-   [API Reference of the DateInput](slug:api_dateinputs_dateinputprops)
-   [React Date Inputs](slug:overview_dateinputs)
