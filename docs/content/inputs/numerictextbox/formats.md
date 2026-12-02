---
title: Formats
description: 'Control the format of the KendoReact NumericTextBox in React projects.'
components: ['numerictextbox']
slug: formats_numerictextbox
position: 4
---

# Formats

You can control the format of the NumericTextBox by using the [`format`](slug:api_inputs_numerictextboxprops#format) property.

It accepts string or [`NumberFormatOptions`](slug:api_intl_numberformatoptions) parameters. When `format` is set and the input element is not focused, the value is formatted accordingly. By default, the format is set to `'n2'`.

The standard string formats are the following specifiers. Add a number after a specifier to set the precision, for example `'n2'`:

- `n`&mdash;Formats the number as a decimal number based on the locale. This format corresponds to the `decimal` value of the `style` option in `NumberFormatOptions`.
- `c`&mdash;Formats the number as a currency based on the locale.
- `p`&mdash;Formats the number as a percentage based on the locale. The value is multiplied by 100.
- `e`&mdash;Formats the number in exponential notation.

The following snippet shows how to set the decimal format by using a string and by using `NumberFormatOptions`.

```tsx
<NumericTextBox format="n2" />
<NumericTextBox format={{ style: 'decimal', minimumFractionDigits: 4 }} />
```

> Format cannot contain decimal separators or numbers. Power signs are supported.

For more information on the date and number formats KendoReact supports, refer to the [kendo-intl](https://github.com/telerik/kendo-intl/blob/master/docs/num-formatting/index.md) GitHub repository.

{% meta height:400 %}
{% embed_file numerictextbox/formats/func/app.tsx preview %}
{% embed_file numerictextbox/formats/func/main.tsx %}
{% endmeta %}

## Suggested Links

-   [Learn about KendoReact Free.](slug:getting_started_free_vs_premium)

-   [API Reference of the NumericTextBox Props]({% slug api_inputs_numerictextboxprops %})
