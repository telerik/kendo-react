---
title: Controlled Mode
description: 'Control the KendoReact DateInput in React projects by setting its default value, managing its state, or changing the selected value programmatically.'
components: ['dateinput']
slug: controlled_dateinput
position: 2
---

# DateInput Controlled Mode

By default, the DateInput is in an uncontrolled state.

To manage the date value of the DateInput:

1. Use its [`value`](slug:api_dateinputs_dateinputprops#value) property.
1. Handle the [`onChange`](slug:api_dateinputs_dateinputprops#onchange) event.
1. Pass the new value from the event through the props.

The following example demonstrates how to display the selected date in an outer field and how to programmatically reset the value through an external button.

<demo metaUrl="dateinputs/dateinput/controlled-mode/func/" height="320"></demo>

## Suggested Links

-   [API Reference of the DateInput](slug:api_dateinputs_dateinputprops)
-   [React Date Inputs](slug:overview_dateinputs)
