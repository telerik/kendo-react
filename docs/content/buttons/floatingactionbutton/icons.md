---
title: Icon Options
description: 'Display SVG icons, Kendo UI theme font icons, and custom font icons in the KendoReact FloatingActionButton.'
components: ['floatingactionbutton']
slug: icons_floatingactionbutton
position: 4
---

# FloatingActionButton Icon Options

You can enhance the content of the FloatingActionButton by displaying SVG icons or font icons. You can also combine an icon with a [text label](slug:contenttypes_floatingactionbutton) by setting the[`text`](slug:api_buttons_floatingactionbuttonprops#toc-text) prop.

The FloatingActionButton supports the following icon options:

-   [`svgIcon`](slug:api_buttons_floatingactionbuttonprops#toc-svgicon)&mdash;Displays an SVG icon. For available icons, refer to the [list of SVG icons](slug:overview_svgicon#toc-svg-icons-list).
-   [`icon`](slug:api_buttons_floatingactionbuttonprops#toc-icon)&mdash;Displays a font icon from the Kendo UI theme. For available icons, refer to the [list of font icons](https://www.telerik.com/design-system/docs/foundation/iconography/icon-list/).
-   [`iconClass`](slug:api_buttons_floatingactionbuttonprops#toc-iconclass)&mdash;Displays an icon from a CSS class, such as a [Font Awesome](https://fontawesome.com/) icon.

## SVG Icons

To display an SVG icon, set the [`svgIcon`](slug:api_buttons_floatingactionbuttonprops#toc-svgicon) property to to the necessary [`SVGIcon`](slug:api_common_svgicon).

```tsx
import { bellIcon } from '@progress/kendo-svg-icons';

<FloatingActionButton svgIcon={bellIcon} text="Notifications" />;
```

The following example demonstrates an icon-only button, an icon with a text label, and a text-only button.

<demo metaUrl="buttons/floatingactionbutton/content-types/func/" height="130"></demo>

## Font Icons

To display a Font icon inside the FloatingActionButton:

1. [Load the font icons in your project](https://www.telerik.com/design-system/docs/foundation/iconography/font-icons/#usage) so that the icon renders as expected.
2. Depending on the font icons library, you can set the:
    * [`icon`](slug:api_buttons_floatingactionbuttonprops#toc-icon) property to a font icon in the Kendo UI theme.
        ```tsx
        <FloatingActionButton icon="bell" text="Notifications" />;
        ```
    * [`iconClass`](slug:api_buttons_floatingactionbuttonprops#toc-iconclass) property to a third-party font icon library (such as [FontAwesome](https://fontawesome.com/)).
        ```tsx
        <FloatingActionButton iconClass="fa fa-bell" text="Notifications" />;
        ```

The following example demonstrates a Kendo UI theme font icon and a Font Awesome icon.

<demo metaUrl="buttons/floatingactionbutton/icons/func/" height="150"></demo>

## Suggested Links

-   [API Reference of the FloatingActionButton](slug:api_buttons_floatingactionbuttonprops)
-   [Content Types](slug:contenttypes_floatingactionbutton)
-   [Customization](slug:customization_floatingactionbutton)
-   [Icon Component](slug:overview_icon)
