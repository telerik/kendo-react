---
title: Adaptiveness
description: 'Enable adaptive rendering for the KendoReact DateTimePicker in React projects to provide a mobile-friendly popup and virtual keyboard support.'
components: ['datetimepicker']
slug: adaptive_rendering_datetimepicker
position: 17
---

# DateTimePicker Adaptiveness

The DateTimePicker provides an option for enabling adaptive rendering for the popup element. This functionality allows the component to adapt to the screen size by providing different rendering of the popup element based on the screen dimensions.

To enable the adaptive rendering, set the [`adaptive`](slug:api_dateinputs_datetimepickerprops#adaptive) property of the DateTimePicker to `true`.

To set the title of the action sheet rendered when the DateTimePicker is opened on a smaller screen, set the [`adaptiveTitle`](slug:api_dateinputs_datetimepickerprops#adaptivetitle) property of the component.

To set the subtitle of the action sheet, set the [`adaptiveSubtitle`](slug:api_dateinputs_datetimepickerprops#adaptivesubtitle) property of the component.

The Adaptive Mode changes the rendering of the popup element of the DateTimePicker as per the screen resolution of the device (the horizontal value in px) with the following default breakpoints:

-   Small screens&mdash;up to `500px`. Displays a full-screen action sheet.
-   Medium screens&mdash;between `500px` and `768px`. Displays a popup as an action sheet pinned to the bottom of the screen.
-   Large screens&mdash;larger than `768px`. Displays a popup as an animation container attached to the main element of the component.

> You can further customize the adaptive breakpoints via [AdaptiveMode React Context](slug:overview_adaptive_mode).

> Switch between the device options below to see how the DateTimePicker adapts to different resolutions.

<demo metaUrl="dateinputs/datetimepicker/adaptive-rendering/func/" height="620"></demo>

## On-Screen Keyboard

To enhance the mobile user experience of your React apps, you can configure the type of the on-screen keyboard for the KendoReact DateTimePicker. Use the [`inputAttributes`](slug:api_dateinputs_datetimepickerprops#inputattributes) property to set the `inputMode`. Based on the `inputMode` setting, the browser will display the most appropriate virtual keyboard.

The [`inputAttributes`](slug:api_dateinputs_datetimepickerprops#inputattributes) property lets you set custom HTML attributes to the inner focusable input.

> Check out the different types of virtual keyboards on a mobile device.

<demo metaUrl="dateinputs/datetimepicker/input-mode/" height="300"></demo>

## Suggested Links

-   [API Reference of the DateTimePicker](slug:api_dateinputs_datetimepicker)
-   [Creating Custom Styles](slug:themebuilder)
-   [The `inputmode` Global Attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/inputmode)
-   [React Date Inputs](slug:overview_dateinputs)
