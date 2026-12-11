---
title: Typing
description: "Control how typing works in the KendoReact TimePicker by setting caret mode, automatic correction, and automatic switching of time segments."
components: ["timepicker"]
slug: typing_timepicker
position: 9
---

# TimePicker Typing

You can control the parameters, which affect the typing user experience in the TimePicker.

## Allow Caret Mode

Setting the [`allowCaretMode`](slug:api_dateinputs_timepickerprops#allowcaretmode) option to `true` will show a blinking caret inside the TimePicker, either when a time segment is partially complete, or when [`autoSwitchParts`](slug:api_dateinputs_timepickerprops#autoswitchparts) is `false`. By default the `allowCaretMode` is set to `false`.

<demo metaUrl="dateinputs/timepicker/typing/allow-caret-mode/func/" height="450"></demo>

## Auto Correct Parts

The TimePicker component automatically corrects the time segments when an invalid value is entered in the currently edited part. By default, this functionality is enabled. To disable it, set the [`autoCorrectParts`](slug:api_dateinputs_timepickerprops#autocorrectparts) option to `false`.

<demo metaUrl="dateinputs/timepicker/typing/auto-correct-parts/func/" height="450"></demo>

## Auto Switch Parts

The TimePicker component allows you to automatically move to the next segment once a valid value is entered in the currently edited part. By default, this functionality is enabled. You can disable it by setting the [`autoSwitchParts`](slug:api_dateinputs_timepickerprops#autoswitchparts) option to `false`.

<demo metaUrl="dateinputs/timepicker/typing/auto-switch-parts/func/" height="450"></demo>

## Auto Switch Keys

You can configure the keys that can be used to move to the next segment. The example below demonstrates how different keys can be added in the [`autoSwitchKeys`](slug:api_dateinputs_timepickerprops#autoswitchkeys) array.

> The left and right arrows always change the focused segment, regardless of this parameter value.

The following demo lets you move to the next segment using the Enter key.

<demo metaUrl="dateinputs/timepicker/typing/auto-switch-keys/func/" height="450"></demo>

## Enable Mouse Wheel

By default when a segment is selected its value can be increased or decreased using the mouse wheel. This behavior can be disabled by setting the [`enableMouseWheel`](slug:api_dateinputs_timepickerprops#enablemousewheel) option to `false`.

<demo metaUrl="dateinputs/timepicker/typing/enable-mouse-wheel/func/" height="450"></demo>

## Suggested Links

-   [API Reference of the TimePicker](slug:api_dateinputs_timepickerprops)
-   [React Date Inputs](slug:overview_dateinputs)
