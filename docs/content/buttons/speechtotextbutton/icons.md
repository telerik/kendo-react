---
title: Icon Options
description: 'Replace the default microphone icon of the KendoReact SpeechToTextButton with an SVG icon, font icon, or custom icon class, and change the icon size.'
components: ['speechtotextbutton']
slug: icons_speechtotextbutton
position: 6
---

# SpeechToTextButton Icon Options

The SpeechToTextButton displays a microphone icon by default and a stop icon while speech recognition is active. You can replace the default icon with an SVG icon, a font icon, or an icon from a CSS class, and change the icon size.

The SpeechToTextButton supports the following icon options:

-   [`svgIcon`](slug:api_buttons_speechtotextbuttonprops#svgIcon)&mdash;Displays an SVG icon. For available icons, refer to the [list of SVG icons](slug:overview_svgicon#toc-svg-icons-list).
-   [`icon`](slug:api_buttons_speechtotextbuttonprops#icon)&mdash;Displays a font icon from the Kendo UI theme. For available icons, refer to the [list of font icons](https://www.telerik.com/design-system/docs/foundation/iconography/icon-list/).
-   [`iconClass`](slug:api_buttons_speechtotextbuttonprops#iconClass)&mdash;Displays an icon from a CSS class, such as a [Font Awesome](https://fontawesome.com/) icon.
-   [`iconSize`](slug:api_buttons_speechtotextbuttonprops#iconSize)&mdash;Sets the size of the SVG icon.

## SVG Icons

To replace the default microphone icon, set the [`svgIcon`](slug:api_buttons_speechtotextbuttonprops#svgIcon) property property of the SpeechToTextButton to the necessary [`SVGIcon`](slug:api_common_svgicon).

The following example demonstrates how to replace the default microphone icon with different SVG icons.

<demo metaUrl="buttons/speechtotextbutton/custom-icon/" height="150"></demo>

> When the SpeechToTextButton is active, it still switches to the stop icon regardless of the custom icon you provide for the inactive state.

## Font Icons

To display a Font icon inside the SpeechToTextButton:

1. [Load the font icons in your project](https://www.telerik.com/design-system/docs/foundation/iconography/font-icons/#usage) so that the icon renders as expected.
2. Depending on the font icons library, you can set the:
    * [`icon`](slug:api_buttons_speechtotextbuttonprops#icon) property to a font icon in the Kendo UI theme.
        ```tsx
        <SpeechToTextButton icon="microphone" />
        ```
    * [`iconClass`](slug:api_buttons_speechtotextbuttonprops#iconclass) property to a third-party font icon library (such as [FontAwesome](https://fontawesome.com/)).
        ```tsx
        <SpeechToTextButton iconClass="fa fa-microphone" />
        ```

## Icon Size

The [`iconSize`](slug:api_buttons_speechtotextbuttonprops#iconSize) property controls the SVG icon size. The theme controls the default size.

The available icon size options are:

-   `small`
-   `medium`
-   `large`

The following example demonstrates how to change the icon size of the SpeechToTextButton.

<demo metaUrl="buttons/speechtotextbutton/icon-size/" height="150"></demo>

## Suggested Links

-   [SpeechToTextButton Appearance](slug:appearance_speechtotextbutton)
-   [API Reference of the SpeechToTextButton](slug:api_buttons_speechtotextbuttonprops)
-   [Icon Component](slug:overview_icon)
