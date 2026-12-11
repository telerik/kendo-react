---
title: Integration with JSON
description: 'Bind the KendoReact MultiViewCalendar to dates serialized as JSON strings by parsing them into JavaScript Date objects.'
components: ['multiviewcalendar']
slug: jsonintegration_multiviewcalendar
position: 16
---

# MultiViewCalendar Integration with JSON

Generally, the data which is received from the server is serialized in a [JSON](http://www.json.org/) format.

The date object in JSON is an [ISO8601](https://en.wikipedia.org/wiki/ISO_8601)-formatted date string. For more details, refer to the [`JSON.stringify`](https://developer.mozilla.org/en/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify) method. On the other hand, the MultiViewCalendar works only with JavaScript [`Date`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) instances.

To bind the MultiViewCalendar to dates which are serialized as strings, handle the parsing process:

1. Convert the JSON date strings into valid JavaScript `Date` objects by using the `IntlService` or any other suitable `Date` parser.
2. Define the [`value`](slug:api_dateinputs_multiviewcalendarprops#value) property of the component.
3. Wire the [`onChange`](slug:api_dateinputs_multiviewcalendarprops#onchange) event of the MultiViewCalendar to get the selected `Date` value.

> note JavaScript's `Date` constructor treats date-only strings (for example, `"2025-06-30"`) as UTC midnight, not as local time. When you convert such a string to local time, users in timezones behind UTC may see the wrong date. To avoid this issue, parse date-only strings using the date component constructor: `new Date(year, month - 1, day)`. For more information, refer to the [MDN documentation on creating Date objects](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date#several_ways_to_create_a_date_object).

The following example demonstrates how to set the value of the MultiViewCalendar in the default single selection mode. In the `multiple` and `range` modes, the `value` is an array of dates or a selection range object, so convert each date in it.

<demo metaUrl="dateinputs/multiviewcalendar/json/func/" height="620"></demo>

## Suggested Links

-   [API Reference of the MultiViewCalendar](slug:api_dateinputs_multiviewcalendarprops)
-   [React Date Inputs](slug:overview_dateinputs)
