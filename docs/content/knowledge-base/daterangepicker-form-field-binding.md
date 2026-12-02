---
title: Binding a DateRangePicker to a KendoReact Form Field
description: 'How can I bind a KendoReact DateRangePicker to a Form field so the selected date range is stored and updated in the Form state?'
type: how-to
page_title: Binding a DateRangePicker to a Form Field - KendoReact DateRangePicker
slug: daterangepicker-form-field-binding
tags: kendoreact, daterangepicker, dateinputs, form, field, binding
ticketid: 0
res_type: kb
category: knowledge-base
components: ["daterangepicker"]
---

## Environment

<table>
    <tbody>
        <tr>
            <td>Product Version</td>
            <td>16.1.0</td>
        </tr>
        <tr>
            <td>Product</td>
            <td>Progress® KendoReact DateRangePicker</td>
        </tr>
    </tbody>
</table>

## Description

I want to bind a KendoReact DateRangePicker to a single Form field so the selected range is stored as one value in the Form state. When I try to map the start and end inputs separately, the Form does not reflect the full range correctly and I cannot access the selected dates as a single `SelectionRange` value.

This knowledge base article also answers the following questions:

-   How do I bind a DateRangePicker to a KendoReact Form field?
-   Why are the selected dates not reflected correctly in the Form state?
-   How can I access the selected range from the Form value or submitted values?
-   Should I bind the start and end inputs as separate Form fields?

## Solution

1. Set the Form field's initial value to a `SelectionRange` object with `start` and `end` values. For a nested field, provide the matching nested structure in `initialValues`.
2. Add one `Field` for the range and set its `name` to the field path and its `component` to `DateRangePicker`. The field represents the complete `SelectionRange`, not an individual date.
3. Use `startDateInputSettings` and `endDateInputSettings` for input-specific attributes such as `label` and `id`. Their `name` properties apply to the internal input elements; they do not register separate KendoReact Form fields.
4. To inspect the live value, call `valueGetter` with the same field path from the Form render props. On submission, access the range at that path in the submitted values.

The following example initializes a range field and displays its current value as you change either date:

<demo metaUrl="knowledge-base/dateinputs/daterangepicker-form-field-binding/" height="460"></demo>

## See Also

-   [DateRangePicker Documentation](https://www.telerik.com/kendo-react-ui/components/dateinputs/daterangepicker/)
-   [KendoReact Form Field API](https://www.telerik.com/kendo-react-ui/components/form/api/field)
