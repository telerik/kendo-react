---
title: Manage DateInput Time Zones
description: 'Handle JavaScript Date values and UTC serialization in KendoReact DateInputs.'
type: how-to
page_title: Manage DateInput Time Zones - KendoReact DateInputs
slug: dateinputs-manage-timezones
tags: datepicker, dateinputs, time zone, utc, date
res_type: kb
category: knowledge-base
components: ["datepicker"]
---

## Environment

<table>
  <tbody>
    <tr><td>Product</td><td>Progress® KendoReact DateInputs</td></tr>
    <tr><td>Product Version</td><td>16.1.0</td></tr>
  </tbody>
</table>

## Description

When I select a date in one of the KendoReact DateInputs components, the date is displayed in UTC with the local machine's time zone offset. How can I manage the time zone offset?

This KB also answers the following questions:

* Why does a DatePicker value look different after I serialize it to ISO format?
* How do I send a selected date to an API in UTC?
* What time zone does a JavaScript `Date` use when a DateInput displays it?

## Solution

KendoReact DateInputs use JavaScript [`Date`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) instances. A `Date` represents one instant, while its displayed local time and [`toISOString()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toISOString) output use different time-zone representations. Serialize the selected value at the application boundary that communicates with your service.

The following example displays the selected browser-local value and its UTC ISO representation.

<demo metaUrl="knowledge-base/dateinputs/dateinputs-manage-timezones/" height="340"></demo>

## See Also

- [KendoReact DatePicker Overview](slug:overview_datepicker)
