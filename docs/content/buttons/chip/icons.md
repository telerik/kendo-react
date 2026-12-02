---
title: Icon Options
description: 'Display SVG icons,or font icons inside the KendoReact Chip in React projects.'
components: ['chip']
slug: icons_chip
position: 3
---

# Chip Icon Options

You can enhance the textual content of the Chip by displaying SVG icons or font icons.

The Chip provides the following options to set an image or icon inside the component:

-   [`svgIcon`](slug:api_buttons_chipprops#toc-svgIcon)&mdash;Displays an SVG icon inside the Chip. For available icons, refer to the [list of SVG icons](slug:overview_svgicon#toc-svg-icons-list).
-   [`icon`](slug:api_buttons_chipprops#toc-icon)&mdash;Displays a font icon from the Kendo UI theme. For available icons, refer to the [list of font icons](https://www.telerik.com/design-system/docs/foundation/iconography/icon-list/).
- [`removeSvgIcon`](slug:api_buttons_chipprops#toc-removeSvgIcon) and [`removeIcon`](slug:api_buttons_chipprops#toc-removeIcon)&mdash;Replace the default remove icon of a removable Chip with an SVG or font icon. See [Customizing the Remove Icon](slug:customization_chip#customizing-the-remove-icon) for more details.
- [`selectedSvgIcon`](slug:api_buttons_chipprops#toc-selectedSvgIcon) and [`selectedIcon`](slug:api_buttons_chipprops#toc-selectedIcon)&mdash;Replace the default icon that appears when the Chip is selected with an SVG or font icon. See [Customizing the Select Icon](slug:customization_chip#customizing-the-select-icon) for more details.

## SVG Icons

To display an SVG icon, set the [`svgIcon`](slug:api_buttons_chipprops#toc-svgicon) property of the Chip to the necessary [`SVGIcon`](slug:api_common_svgicon).

```tsx
import { filterIcon } from '@progress/kendo-svg-icons';

<Chip svgIcon={filterIcon} />
```

The following example demonstrates how to set an SVG icon inside the Chip.

<demo metaUrl="buttons/chip/svg-icon-chip/" height="180"></demo>

## Font Icons

1. [Load the font icons in your project](https://www.telerik.com/design-system/docs/foundation/iconography/font-icons/#usage) so that the icon renders as expected.
2. Set the [`icon`](slug:api_buttons_chipprops#toc-icon) property to the name of a font icon.
    ```tsx
    <Chip icon="calendar">Events</Chip>
    ```

The following example demonstrates how to set a font icon inside the Chip.

<demo metaUrl="buttons/chip/icon-chip/" height="180"></demo>

## Suggested Links

-   [API Reference of the Chip](slug:api_buttons_buttonprops)
-   [Toggleable Chip](slug:toggleable_button)
-   [Disabled Chip](slug:disabled_button)
-   [Integration with Styled Components](https://www.telerik.com/kendo-react-ui/components/knowledge-base/styled-components)
