---
title: Icon Options
description: 'Customize the icon of the KendoReact SmartPasteButton by using SVG icons, font icons, icon classes, or image URLs.'
components: ['smartpastebutton']
slug: icons_smartpaste
position: 40
---

# SmartPasteButton Icon Options

You can enhance the visual content of the SmartPasteButton by displaying SVG icons, font icons, or images. By default, the SmartPasteButton displays a clipboard with sparkle icon, but you can replace it to match your application design.

The SmartPasteButton supports the following icon options:

-   [`svgIcon`](slug:api_buttons_smartpastebuttonprops#svgIcon)&mdash;Displays an SVG icon. For available icons, refer to the [list of SVG icons](slug:overview_svgicon#toc-svg-icons-list).
-   [`icon`](slug:api_buttons_smartpastebuttonprops#icon)&mdash;Displays a font icon from the Kendo UI theme. For available icons, refer to the [list of font icons](https://www.telerik.com/design-system/docs/foundation/iconography/icon-list/).
-   [`iconClass`](slug:api_buttons_smartpastebuttonprops#iconClass)&mdash;Displays an icon from a CSS class, such as a [Font Awesome](https://fontawesome.com/) icon.
-   [`imageUrl`](slug:api_buttons_smartpastebuttonprops#imageUrl)&mdash;Displays an image from a URL.

## SVG Icons

To display an SVG icon, set the [`svgIcon`](slug:api_buttons_smartpastebuttonprops#svgIcon) property of the SmartPasteButton to the necessary [`SVGIcon`](slug:api_common_svgicon).

```tsx
import { sparklesIcon } from '@progress/kendo-svg-icons';

<SmartPasteButton svgIcon={sparklesIcon}>Smart Paste</SmartPasteButton>;
```

The following example demonstrates the default icon and a custom SVG icon.

<demo metaUrl="buttons/smartpaste/icons/" height="110"></demo>

## Font Icons

To display a Font icon inside the SmartPasteButton:

1. [Load the font icons in your project](https://www.telerik.com/design-system/docs/foundation/iconography/font-icons/#usage) so that the icon renders as expected.
2. Depending on the font icons library, you can set the:
    * [`icon`](slug:api_buttons_smartpastebuttonprops#icon) property to a font icon in the Kendo UI theme.
        ```tsx
        <SmartPasteButton icon="paste">Smart Paste</SmartPasteButton>;
        ```
    * [`iconClass`](slug:api_buttons_smartpastebuttonprops#iconClass) property to a third-party font icon library (such as [FontAwesome](https://fontawesome.com/)).
        ```tsx
        <SmartPasteButton iconClass="fa fa-magic">Smart Paste</SmartPasteButton>;
        ```

## Image URL

To display an image from a URL, set the [`imageUrl`](slug:api_buttons_smartpastebuttonprops#imageUrl) property of the SmartPasteButton.

```tsx
<SmartPasteButton imageUrl="https://example.com/icons/settings.png">Smart Paste</SmartPasteButton>;
```

The following example demonstrates the font icon, icon class, and image URL options.

<demo metaUrl="buttons/smartpaste/icon-types/" height="150"></demo>

## End Icon

To display an icon after the SmartPasteButton text, use the following props:

-   [`endSvgIcon`](slug:api_buttons_smartpastebuttonprops#endsvgicon)—Sets an SVG icon after the SmartPasteButton text.
-   [`endIcon`](slug:api_buttons_smartpastebuttonprops#endicon)—Sets a font icon from the Kendo UI theme after the SmartPasteButton text. To render font icons, [set the icon type to `font`](slug:font_svg_migration#toc-continue-using-font-icons).

The end icon does not replace the default paste icon. You can combine it with a custom leading icon configured through [`svgIcon`](slug:api_buttons_smartpastebuttonprops#svgicon) or [`icon`](slug:api_buttons_smartpastebuttonprops#icon). The `prefix` and `suffix` props let you add custom React content before and after the button content.

The following example demonstrates how to set SVG and font icons after the text of the SmartPasteButton, and how to combine an end icon with a custom leading icon.

<demo metaUrl="buttons/smartpaste/end-icon/" height="160"></demo>

## Suggested Links

-   [SmartPasteButton Appearance](slug:appearance_smartpaste)
-   [SmartPasteButton Configuration](slug:configuration_smartpaste)
-   [API Reference of the SmartPasteButton](slug:api_buttons_smartpastebuttonprops)
-   [Icon Component](slug:overview_icon)
