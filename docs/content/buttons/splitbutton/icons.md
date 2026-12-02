---
title: Icon Options
description: 'Display SVG icons, font icons, icon classes, images, and a custom arrow button icon in the KendoReact SplitButton.'
components: ['splitbutton']
slug: icons_splitbutton
position: 4
---

# SplitButton Icon Options

You can enhance the textual content of the SplitButton by displaying SVG icons, font icons, or images.

The SplitButton supports the following icon options:

-   [`svgIcon`](slug:api_buttons_splitbuttonprops#toc-svgicon)&mdash;Displays an SVG icon. For available icons, refer to the [list of SVG icons](slug:overview_svgicon#toc-svg-icons-list).
-   [`icon`](slug:api_buttons_splitbuttonprops#toc-icon)&mdash;Displays a font icon from the Kendo UI theme. For available icons, refer to the [list of font icons](https://www.telerik.com/design-system/docs/foundation/iconography/icon-list/).
-   [`iconClass`](slug:api_buttons_splitbuttonprops#toc-iconclass)&mdash;Displays an icon from a CSS class, such as a [Font Awesome](https://fontawesome.com/) icon.
-   [`imageUrl`](slug:api_buttons_splitbuttonprops#toc-imageurl)&mdash;Displays an image from a URL.
-   [`arrowButtonSvgIcon`](slug:api_buttons_splitbuttonprops#toc-arrowbuttonsvgicon) and [`arrowButtonIcon`](slug:api_buttons_splitbuttonprops#toc-arrowbuttonicon)&mdash;Replaces the default chevron-down icon of the arrow button with an SVG or font icon.
-   [`endSvgIcon`](slug:api_buttons_splitbuttonprops#endsvgicon) and [`endIcon`](slug:api_buttons_splitbuttonprops#endicon)&mdash;Displays an SVG or font icon after the label.
-   [`prefix`](slug:api_buttons_splitbuttonprops#prefix) and [`suffix`](slug:api_buttons_splitbuttonprops#suffix)&mdash;Displays custom React content before or after the label.

The following example demonstrates a SplitButton with a font icon, an SVG icon, a Font Awesome icon, and an image.

<demo metaUrl="buttons/splitbutton/icons/func/" height="340"></demo>

## SVG Icons

To display an SVG icon, set the [`svgIcon`](slug:api_buttons_splitbuttonprops#toc-svgicon) property property of the SplitButton to the necessary [`SVGIcon`](slug:api_common_svgicon).

```tsx
import { gearIcon } from '@progress/kendo-svg-icons';

<SplitButton svgIcon={gearIcon} items={items} text="Settings" />;
```

## Font Icons

To display a Font icon inside the SplitButton:

1. [Load the font icons in your project](https://www.telerik.com/design-system/docs/foundation/iconography/font-icons/#usage) so that the icon renders as expected.
2. Depending on the font icons library, you can set the:
    * [`icon`](slug:api_buttons_splitbuttonprops#toc-icon) property to a font icon in the Kendo UI theme.
        ```tsx
        <SplitButton icon="gear" items={items} text="Settings" />
        ```
    * [`iconClass`](slug:api_buttons_splitbuttonprops#toc-iconclass) property to a third-party font icon library (such as [FontAwesome](https://fontawesome.com/)).
        ```tsx
        <SplitButton iconClass="fa fa-cog" items={items} text="Settings" />
        ```

## Image URL

To display an image from a URL, set the [`imageUrl`](slug:api_buttons_splitbuttonprops#toc-imageurl) property of the SplitButton.

```tsx
<SplitButton imageUrl="https://example.com/icons/settings.png" items={items} text="Settings" />;
```

## Arrow Button Icon

By default, the arrow button of the SplitButton displays a chevron-down icon. To replace it with a different SVG icon, set the [`arrowButtonSvgIcon`](slug:api_buttons_splitbuttonprops#toc-arrowbuttonsvgicon) property. To replace it with a font icon, set the [`arrowButtonIcon`](slug:api_buttons_splitbuttonprops#toc-arrowbuttonicon) property.

The following example demonstrates how to replace the default chevron-down arrow icon with a custom SVG icon by setting the `arrowButtonSvgIcon` property.

<demo metaUrl="buttons/splitbutton/custom-arrow-icon/func/" height="400"></demo>

## End Icon

Set [`endIcon`](slug:api_buttons_splitbuttonprops#endicon) to a font icon name or [`endSvgIcon`](slug:api_buttons_splitbuttonprops#endsvgicon) to an SVG icon definition to render an icon after the primary action text. These properties do not change the separate arrow button. To render font icons, [set the icon type to `font`](slug:font_svg_migration#toc-continue-using-font-icons).

You can combine trailing icons with [`icon`](slug:api_buttons_splitbuttonprops#icon) or [`svgIcon`](slug:api_buttons_splitbuttonprops#svgicon).

The following example demonstrates how to set an SVG icon and a font icon after the text of the primary action, and how to combine an end icon with a leading icon.

<demo metaUrl="buttons/splitbutton/end-icon/" height="300"></demo>

## Prefix and Suffix Content

Use [`prefix`](slug:api_buttons_splitbuttonprops#prefix) and [`suffix`](slug:api_buttons_splitbuttonprops#suffix) to pass React content before and after the normal SplitButton content. The prefix appears before the leading icon, and the suffix appears after any trailing icon. Custom elements must use phrasing content and must not contain interactive content.

```tsx
import { SvgIcon } from '@progress/kendo-react-common';
import { saveIcon } from '@progress/kendo-svg-icons';

<SplitButton prefix={<SvgIcon icon={saveIcon} />} items={items} text="Save" />;
```

The following example demonstrates how to set the `prefix` and `suffix` props of the SplitButton.

<demo metaUrl="buttons/splitbutton/content/" height="220"></demo>

## Suggested Links

-   [API Reference of the SplitButton](slug:api_buttons_splitbuttonprops)
-   [Content Setup](slug:content_splitbutton)
-   [Icon Component](slug:overview_icon)
