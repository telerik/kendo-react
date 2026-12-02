---
title: Icon Options
description: 'Display SVG icons, font icons, or icons combined with text inside KendoReact SegmentedControl items, and style the selected icon.'
components: ['segmentedcontrol']
slug: icons_segmentedcontrol
position: 4
---

# SegmentedControl Icon Options

You can enhance the content of the SegmentedControl items by displaying SVG icons, font icons, or a combination of icons and text.

The SegmentedControl items support the following icon options:

-   [`svgIcon`](slug:api_buttons_segmenteditemprops#svgIcon)&mdash;Displays an SVG icon. For available icons, refer to the [list of SVG icons](slug:overview_svgicon#toc-svg-icons-list).
-   [`iconClassName`](slug:api_buttons_segmenteditemprops#iconClassName)&mdash;Applies a custom CSS class to the icon element when the item is selected.
-   [`itemTemplate`](slug:api_buttons_segmentedcontrolprops#itemTemplate)&mdash;Renders custom item content, such as a font icon when using the [Icon component](slug:overview_icon).

The following example demonstrates icon and text items, as well as icon-only items with accessible labels and optional tooltips.

<demo metaUrl="buttons/segmentedcontrol/icons/" height="380"></demo>

## SVG Icons

To display an SVG icon inside a SegmentedControl item, set the [`svgIcon`](slug:api_buttons_segmenteditemprops#svgIcon) property of the item to the necessary [`SVGIcon`](slug:api_common_svgicon).

```tsx
import { boldIcon } from '@progress/kendo-svg-icons';

const items = [{ value: 'bold', text: 'Bold', svgIcon: boldIcon }];

<SegmentedControl items={items} />;
```

## Font Icons

To display a Font icon inside a SegmentedControl item:

1. [Load the font icons in your project](https://www.telerik.com/design-system/docs/foundation/iconography/font-icons/#usage) so that the icon renders as expected.
2. Use the [`itemTemplate`](slug:api_buttons_segmentedcontrolprops#itemTemplate) prop to render the [Icon component](slug:overview_icon) inside the item.

```tsx
const itemTemplate = (item: SegmentedItemProps) => (
    <>
        <Icon name={item.value} />
        <span>{item.text}</span>
    </>
);

<SegmentedControl items={items} itemTemplate={itemTemplate} />;
```

> For more details on how to set up an `itemTemplate`, refer to [Item Templates](slug:customization_segmentedcontrol#item-templates).

## Custom Icon Class

The [`iconClassName`](slug:api_buttons_segmenteditemprops#iconClassName) property applies a custom CSS class to the icon element when the item is selected. Use this property to style the active icon differently from the unselected icons.

The following example demonstrates a custom CSS class applied to the active icon.

<demo metaUrl="buttons/segmentedcontrol/icon-class/" height="200"></demo>

## End Icon

To display an icon after a SegmentedControl item's text, use the following props:

-   [`endSvgIcon`](slug:api_buttons_segmenteditemprops#endsvgicon)—Sets an SVG icon after the item text.
-   [`endIcon`](slug:api_buttons_segmenteditemprops#endicon)—Sets a font icon from the Kendo UI theme after the item text. To render font icons, [set the icon type to `font`](slug:font_svg_migration#toc-continue-using-font-icons).

You can combine an end icon with the existing [`svgIcon`](slug:api_buttons_segmenteditemprops#svgicon) prop. The end icon uses the same theme class and selected-state [`iconClassName`](slug:api_buttons_segmenteditemprops#iconclassname) as the leading icon. A custom [`itemTemplate`](slug:api_buttons_segmentedcontrolprops#itemtemplate) replaces all default item content, including end icons.

The following example demonstrates how to display SVG and font end icons on SegmentedControl items, including an item that combines a leading and an end icon.

<demo metaUrl="buttons/segmentedcontrol/end-icon/" height="160"></demo>

## Suggested Links

-   [SegmentedControl Appearance](slug:appearance_segmentedcontrol)
-   [API Reference of the SegmentedControl](slug:api_buttons_segmentedcontrolprops)
-   [API Reference of the SegmentedItemProps](slug:api_buttons_segmenteditemprops)
