---
title: Controlled Mode
description: 'Control the KendoReact Calendar in React projects by setting default values, controlling its state, or changing its value.'
components: ['calendar']
slug: controlled_calendar
position: 4
---

# Calendar Controlled Mode

By default, the Calendar is in an uncontrolled state.

The Calendar provides options for:

-   [Setting default values for the uncontrolled state](#toc-setting-default-values)
-   [Controlling the state](#toc-controlling-the-state)
-   [Programmatically changing the selected value](#toc-programmatically-changing-the-value)

## Setting Default Values

The Calendar enables you to provide the initial values without the need to fully control its state by using the [`defaultValue`](slug:api_dateinputs_calendarprops#defaultvalue), [`focusedDate`](slug:api_dateinputs_calendarprops#focuseddate), and [`defaultActiveView`](slug:api_dateinputs_calendarprops#defaultactiveview) properties.

<demo metaUrl="dateinputs/calendar/controlled-mode/default-values/func/" height="410"></demo>

## Controlling the State

To manage the state of the Calendar, use its [`value`](slug:api_dateinputs_calendarprops#value) and [`onChange`](slug:api_dateinputs_calendarprops#onchange) properties.

The following demo shows how you can control the value of the Calendar and display it.

<demo metaUrl="dateinputs/calendar/controlled-mode/controlled-state/func/" height="480"></demo>

## Programmatically Changing the Value

Each time the user selects a date, the Calendar calls the [`onChange`](slug:api_dateinputs_calendarprops#onchange) handler to update its [`value`](slug:api_dateinputs_calendarprops#value). To programmatically change the selected value based on external user interaction, set the new value through the state of the Calendar component.

The following demo lets you select the next or the previous Friday through external buttons by managing the state of the Calendar.

<demo metaUrl="dateinputs/calendar/controlled-mode/programmatically-changed-values/func/" height="470"></demo>

## Suggested Links

-   [API Reference of the Calendar](slug:api_dateinputs_calendarprops)
-   [React Date Inputs](slug:overview_dateinputs)
