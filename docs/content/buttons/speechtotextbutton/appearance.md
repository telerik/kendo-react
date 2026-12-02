---
title: Appearance
description: 'Learn how to customize the appearance of the KendoReact SpeechToTextButton component.'
components: ['speechtotextbutton']
slug: appearance_speechtotextbutton
position: 5
---

# SpeechToTextButton Appearance

The KendoReact SpeechToTextButton provides predefined appearance options such as different sizes, border radii, fill modes, and theme colors. If you omit an appearance property, the active Kendo theme supplies its default value.

Apart from the default vision of the SpeechToTextButton, these alternative styling options enable you to configure each individual aspect of the appearance of a SpeechToTextButton.

-   [Size](#size)
-   [Roundness](#roundness)
-   [Fill Mode](#fill-mode)
-   [Theme Color](#theme-color)
-   [Custom Styling](#custom-styling)
-   [Active State Styling](#active-state-styling)

The following example demonstrates all the available appearance options of the SpeechToTextButton in a single, configurable demo.

<demo metaUrl="buttons/speechtotextbutton/button-appearance/" height="500"></demo>

## Size

The KendoReact SpeechToTextButton enables you to configure its size by using the [`size`](slug:api_buttons_speechtotextbuttonprops#size) property.

The [`size`](slug:api_buttons_speechtotextbuttonprops#size) option supports the following values:

-   `xs`
-   `small`
-   `medium`
-   `large`

The following example demonstrates how to define the size of the SpeechToTextButton.

<demo metaUrl="buttons/speechtotextbutton/size/" height="200"></demo>

## Roundness

The SpeechToTextButton lets you apply different roundness to the component through its [`rounded`](slug:api_buttons_speechtotextbuttonprops#rounded) property.

The [`rounded`](slug:api_buttons_speechtotextbuttonprops#rounded) option supports the following values:

-   `small`
-   `medium`
-   `large`
-   `full`
-   `none`

The following example demonstrates how to define the border radius of the SpeechToTextButton.

<demo metaUrl="buttons/speechtotextbutton/rounded/" height="200"></demo>

## Fill Mode

The SpeechToTextButton allows you to set different fill modes by using its [`fillMode`](slug:api_buttons_speechtotextbuttonprops#fillMode) property.

The [`fillMode`](slug:api_buttons_speechtotextbuttonprops#fillMode) option supports the following values:

-   `solid`
-   `flat`
-   `outline`
-   `clear`
-   `link`

The following example demonstrates how to define the fill mode of the SpeechToTextButton.

<demo metaUrl="buttons/speechtotextbutton/fill-mode/" height="200"></demo>

## Theme Color

The SpeechToTextButton allows you to set different theme colors with its [`themeColor`](slug:api_buttons_speechtotextbuttonprops#themeColor) property.

The [`themeColor`](slug:api_buttons_speechtotextbuttonprops#themeColor) option supports the following values:

-   `base`
-   `primary`
-   `secondary`
-   `tertiary`
-   `info`
-   `success`
-   `warning`
-   `error`
-   `inverse`

The following example demonstrates how to define the theme color of the SpeechToTextButton.

<demo metaUrl="buttons/speechtotextbutton/theme-color/" height="200"></demo>

## Custom Styling

The SpeechToTextButton lets you apply custom styles through its [`style`](slug:api_buttons_speechtotextbuttonprops#toc-style) and [`className`](slug:api_buttons_speechtotextbuttonprops#toc-className) properties.

The following example demonstrates how to apply an inline style and a custom CSS class to the SpeechToTextButton.

<demo metaUrl="buttons/speechtotextbutton/custom-styling/" height="160"></demo>

## Active State Styling

While speech recognition is active, the SpeechToTextButton adds the `k-listening` class and displays a stop icon. Target the class to style the active state.

The following example animates the SpeechToTextButton while speech recognition is active.

<demo metaUrl="buttons/speechtotextbutton/active-state/" height="350"></demo>

## Suggested Links

-   [API Reference of the SpeechToTextButton](slug:api_buttons_speechtotextbuttonprops)
-   [SpeechToTextButton Icon Options](slug:icons_speechtotextbutton)
-   [SpeechToTextButton Disabled State](slug:states_speechtotextbutton)
-   [Kendo UI Themes](slug:themesandstyles)
-   [Creating Custom Styles with ThemeBuilder](slug:themebuilder)
