---
title: Icon Options
description: 'Use SVG icons, Kendo theme font icons, third-party font icons, or images with the KendoReact DropDownButton component.'
components: ['dropdownbutton']
slug: icons_dropdownbutton
position: 3
tag: updated
release_tag: Q4 2026
---

# DropDownButton Icon Options

You can enhance the textual content of the DropDownButton by displaying SVG icons, font icons, or images.

The DropDownButton supports the following icon options:

-   [`svgIcon`](slug:api_buttons_dropdownbuttonprops#toc-svgicon)&mdash;Displays an SVG icon. For available icons, refer to the [list of SVG icons](slug:overview_svgicon#toc-svg-icons-list).
-   [`icon`](slug:api_buttons_dropdownbuttonprops#toc-icon)&mdash;Displays a font icon from the Kendo UI theme. For available icons, refer to the [list of font icons](https://www.telerik.com/design-system/docs/foundation/iconography/icon-list/).
-   [`iconClass`](slug:api_buttons_dropdownbuttonprops#toc-iconclass)&mdash;Displays an icon from a CSS class, such as a [Font Awesome](https://fontawesome.com/) icon.
-   [`imageUrl`](slug:api_buttons_dropdownbuttonprops#toc-imageurl)&mdash;Displays an image from a URL.
-   [`endSvgIcon`](slug:api_buttons_dropdownbuttonprops#endsvgicon) and [`endIcon`](slug:api_buttons_dropdownbuttonprops#endicon)&mdash;Displays an SVG or font icon after the button text.
-   [`prefix`](slug:api_buttons_dropdownbuttonprops#prefix) and [`suffix`](slug:api_buttons_dropdownbuttonprops#suffix)&mdash;Displays custom React content before or after the button content.

The following example demonstrates a DropDownButton with an SVG icon, a Font Awesome icon, and an image.

<demo metaUrl="buttons/dropdownbutton/icons/" height="400"></demo>

## SVG Icons

To display an SVG icon, set the [`svgIcon`](slug:api_buttons_dropdownbuttonprops#toc-svgicon) property to the necessary [`SVGIcon`](slug:api_common_svgicon), as the demo above shows.

```tsx
import { gearIcon } from '@progress/kendo-svg-icons';

<DropDownButton svgIcon={gearIcon} items={items} text="Settings" />;
```

## Font Icons

To display a Font icon inside the DropDownButton:

1. [Load the font icons in your project](https://www.telerik.com/design-system/docs/foundation/iconography/font-icons/#usage) so that the icon renders as expected.
2. Depending on the font icons library, you can set the:
    - [`icon`](slug:api_buttons_dropdownbuttonprops#toc-icon) property to a font icon in the Kendo UI theme.
        ```tsx
        <DropDownButton icon="gear" items={items} text="Settings" />
        ```
    - [`iconClass`](slug:api_buttons_dropdownbuttonprops#toc-iconclass) property to a third-party font icon library (such as [FontAwesome](https://fontawesome.com/)).
        ```tsx
        <DropDownButton iconClass="fa fa-cog" items={items} text="Settings" />
        ```

## Image URL

To display an image from a URL, set the [`imageUrl`](slug:api_buttons_dropdownbuttonprops#toc-imageurl) property of the DropDownButton, as the demo above shows.

```tsx
<DropDownButton imageUrl="https://example.com/icons/settings.png" items={items} text="Settings" />
```

## End Icon

To display an icon after the DropDownButton text, use the following props:

-   [`endSvgIcon`](slug:api_buttons_dropdownbuttonprops#endsvgicon)—Sets an SVG icon after the DropDownButton text.
-   [`endIcon`](slug:api_buttons_dropdownbuttonprops#endicon)—Sets a font icon from the Kendo UI theme after the DropDownButton text. To render font icons, [set the icon type to `font`](slug:font_svg_migration#toc-continue-using-font-icons).

You can combine a trailing icon with the existing [`svgIcon`](slug:api_buttons_dropdownbuttonprops#svgicon) or [`icon`](slug:api_buttons_dropdownbuttonprops#icon) prop.

The following example demonstrates how to set an SVG icon and a font icon after the text of the DropDownButton, and how to combine an end icon with a leading icon.

<demo metaUrl="buttons/dropdownbutton/end-icon/" height="300"></demo>

## Prefix and Suffix Content

Use [`prefix`](slug:api_buttons_dropdownbuttonprops#prefix) and [`suffix`](slug:api_buttons_dropdownbuttonprops#suffix) to pass React content before and after the normal DropDownButton content. The prefix appears before the leading icon, and the suffix appears after any trailing icon. Custom elements must use phrasing content and must not contain interactive content.

```tsx
import { SvgIcon } from '@progress/kendo-react-common';
import { gearIcon } from '@progress/kendo-svg-icons';

<DropDownButton prefix={<SvgIcon icon={gearIcon} />} items={items} text="Settings" />;
```

## Suggested Links

-   [API Reference of the DropDownButton](slug:api_buttons_dropdownbuttonprops)
-   [Data Binding](slug:binding_dropdownbutton)
