---
title: Popup Options
description: 'Customize the KendoReact DateTimePicker popup by hiding the Cancel button so users confirm a selection only with the Set button.'
components: ['datetimepicker']
slug: popup_options_datetimepicker
position: 16
---

# DateTimePicker Popup Options

The DateTimePicker renders a popup with a Date and a Time tab, and you can customize what the popup contains.

By default, the DateTimePicker renders a **Cancel** button in the popup. To hide the button, set the [`cancelButton`](slug:api_dateinputs_datetimepickerprops#cancelbutton) property to `false`.

```jsx
<DateTimePicker cancelButton={false} />
```

The following example demonstrates a DateTimePicker without a **Cancel** button.

<demo metaUrl="dateinputs/datetimepicker/popup/cancel-button/func/" height="560"></demo>

## Suggested Links

-   [API Reference of the DateTimePicker](slug:api_dateinputs_datetimepicker)
-   [React Date Inputs](slug:overview_dateinputs)
