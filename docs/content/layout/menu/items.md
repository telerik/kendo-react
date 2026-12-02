---
title: Items
page_title: Items - Menu - KendoReact
description: 'Configure text, descriptions, URLs, icons, group headers, and styles for KendoReact Menu items in React projects.'
components: ['menu']
slug: itemproperties_menu
position: 4
tag: updated
release_tag: Q4 2026
---

# Items

The Menu items provide configuration options for their text, descriptions, URLs, icons, styles, and behavior.

To render the Menu items, either:

-   Use nested [`MenuItem`]({% slug api_layout_menuitem %}) components, or
-   Set the [`items`]({% slug api_layout_menuprops %}#toc-items) Menu property.

To customize item content beyond these built-in options, see [Menu Item Customization]({% slug rendering_menu %}).

## Setting Text

You can set the text of the Menu items by using the [`text`]({% slug api_layout_basemenuitem %}#toc-text) property.

{% meta height:120 %}
{% embed_file menu/items/properties/text/func/app.tsx preview %}
{% embed_file menu/items/properties/text/func/main.tsx %}
{% endmeta %}

## Setting Descriptions

To display secondary text below an item label, set the [ `description`](slug:api_layout_basemenuitem#description) property. You can configure descriptions on nested `MenuItem` components or on objects passed to the Menu's [`items`](slug:api_layout_menuprops#items) property.

The Menu does not automatically display descriptions when an item renderer ([`render`](slug:api_layout_basemenuitem#render) or [`itemRender`](slug:api_layout_menuprops#itemrender)) or a [`linkRender`](slug:api_layout_basemenuitem#linkrender) replaces the default content. Include `item.description` in your custom renderer if needed.

The following example adds descriptions to the order workspace's **Details** and **Activity** menus. Open **Order** to explore them.

<demo metaUrl="layout/menu/items/properties/description/" height="360"></demo>

## Rendering URLs

You can set the URL of the items by using the [`url`]({% slug api_layout_basemenuitem %}#toc-url) property. The URL will be rendered as a `href` attribute on the item link.

{% meta height:120 %}
{% embed_file menu/items/properties/url/func/app.tsx preview %}
{% embed_file menu/items/properties/url/func/main.tsx %}
{% endmeta %}

## Disabling Items

You can specify that a Menu item is disabled by using the [`disabled`]({% slug api_layout_basemenuitem %}#toc-disabled) property.

{% meta height:120 %}
{% embed_file menu/items/properties/disabled/func/app.tsx preview %}
{% embed_file menu/items/properties/disabled/func/main.tsx %}
{% endmeta %}

## Showing Separator Items

You can specify a separator item by using the [`separator`]({% slug api_layout_basemenuitem %}#toc-separator) property.
{% meta height:120 %}
{% embed_file menu/items/separator/app.tsx preview %}
{% embed_file menu/items/separator/main.tsx %}
{% endmeta %}

## Defining Group Headers

To display a non-interactive label above related items, set the [ `groupHeader`](slug:api_layout_basemenuitem#groupheader) property to `true`. Place the header and its related items as siblings inside a submenu.

```tsx
<Menu>
  <MenuItem text="Reports">
    <MenuItem text="Sales" groupHeader={true} />
    <MenuItem text="Daily revenue" />
    <MenuItem text="Monthly revenue" />
  </MenuItem>
</Menu>
```

By default, a group header displays its text and optional icon. To customize its content, use a [group header renderer](slug:rendering_menu#group-headers).

The following example organizes a commerce dashboard's sales, inventory, and fulfillment reports under group headers. Open a department menu to see how headers label related reports.

<demo metaUrl="layout/menu/items/properties/group-header/" height="560"></demo>

## Displaying Icons

You can specify the name of a [font icon](slug:icons#Icons-List) that will be rendered for the item by using the [`icon`]({% slug api_layout_basemenuitem %}#toc-icon) property.

{% meta height:120 %}
{% embed_file menu/items/properties/icon/func/app.tsx preview %}
{% embed_file menu/items/properties/icon/func/main.tsx %}
{% endmeta %}

## Adding Styles and Classes

You can set styles and classes to the items by using the [`cssStyle`]({% slug api_layout_basemenuitem %}#toc-cssstyle) and [`cssClass`]({% slug api_layout_basemenuitem %}#toc-cssclass) properties.

{% meta height:260 %}
{% embed_file menu/items/properties/styles/func/app.tsx preview %}
{% embed_file menu/items/properties/styles/func/main.tsx %}
{% embed_file menu/items/properties/styles/func/styles.css %}
{% endmeta %}

## Suggested Links

-   [Learn about KendoReact Free.](slug:getting_started_free_vs_premium)

-   [Menu Item Customization]({% slug rendering_menu %})
-   [API Reference of the Menu]({% slug api_layout_menuprops %})
-   [API Reference of the MenuItem]({% slug api_layout_menuitemprops %})
-   [API Reference of the MenuItemModel]({% slug api_layout_menuitemmodel %})
