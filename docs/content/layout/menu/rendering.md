---
title: Item Customization
page_title: Overriding Items Rendering - Menu - KendoReact
description: 'Customize KendoReact Menu items, links, trailing actions, group headers, and submenu content with React renderers.'
components: ['menu']
slug: rendering_menu
position: 5
tag: updated
release_tag: Q4 2026
---

# Menu Item Customization

The Menu enables you to override the default rendering of its items.

To customize the item rendering, use any of the following approaches:

-   [Override the rendering of the innermost item part](#toc-items)
-   [Override the rendering of the item link](#toc-links)
-   [Add trailing item actions](#item-actions)
-   [Customize group headers](#group-headers)
-   [Set specific content for the item children](#toc-content)

## Items

By default, the innermost Menu item part displays the item text. If an item has a [`description`](slug:itemproperties_menu#toc-setting-descriptions), the Menu also displays secondary text below its label.

To override the rendering of that innermost item part, either:

-   Override the innermost part for a specific item by using the [`render`]({% slug api_layout_basemenuitem %}#toc-render) property.

{% meta height:150 %}
{% embed_file menu/item-render/func/app.tsx preview %}
{% embed_file menu/item-render/func/main.tsx %}
{% endmeta %}

-   Override the innermost part for all items by using the [`itemRender`]({% slug api_layout_menuprops %}#toc-itemrender) property of the Menu.

{% meta height:150 %}
{% embed_file menu/menu-item-render/func/app.tsx preview %}
{% embed_file menu/menu-item-render/func/main.tsx %}
{% endmeta %}

## Links

By default, the Menu item link includes its configured icon, text, description, trailing actions, and submenu arrow.

To override the rendering of the item link, either:

-   Override the item link for a specific item by using the [`linkRender`]({% slug api_layout_basemenuitem %}#toc-linkrender) property.

{% meta height:150 %}
{% embed_file menu/link-render/func/app.tsx preview %}
{% embed_file menu/link-render/func/main.tsx %}
{% endmeta %}

-   Override the item link for all items by using the [`linkRender`]({% slug api_layout_menuprops %}#toc-linkrender) property of the Menu.

{% meta height:150 %}
{% embed_file menu/menu-link-render/func/app.tsx preview %}
{% embed_file menu/menu-link-render/func/main.tsx %}
{% endmeta %}

## Item Actions

To add non-interactive trailing content after the item text, use [ `actionsRender`](slug:api_layout_basemenuitem#actionsrender). It is suitable for keyboard shortcut hints, badges, or status indicators, but not for focusable controls. The renderer receives [`MenuItemActionsRenderProps`](slug:api_layout_menuitemactionsrenderprops) with two properties, `item` and `itemId`.

You can set [`actionsRender`](slug:api_layout_basemenuitem#actionsrender) at two levels:

-   **Menu**—Use the same renderer for all items.
-   **Individual item**—Set `actionsRender` on a `MenuItem` component or a `MenuItemModel` object to override the Menu's renderer. Set it to `null` to hide actions for that item.

The following example displays live order counts as badges on the **Orders** and **Fulfillment** items. Only these two items set `actionsRender`.

<demo metaUrl="layout/menu/actions-render/" height="300"></demo>

## Group Headers

To replace the default icon and text of a [group header](slug:itemproperties_menu#toc-defining-group-headers), set the item's [ `groupHeaderRender`](slug:api_layout_basemenuitem#groupheaderrender) property. Use it on a `MenuItem` component or a `MenuItemModel` object with `groupHeader` property set to `true`.

The renderer receives [`MenuItemGroupHeaderRenderProps`](slug:api_layout_menuitemgroupheaderrenderprops), which exposes the original `item` and its hierarchical, zero-based `itemId`.

The following example adds folder icons to the **Warehouse reports** and **Delivery Reports** group headers in an operations menu.

<demo metaUrl="layout/menu/group-header-render/" height="560"></demo>

## Content

A content renderer replaces the child items of a Menu item. Instead of a submenu list, the item opens a popup with your own content, so it suits richer panels such as a catalog overview. Set it by using the [`contentRender`]({% slug api_layout_basemenuitem %}#toc-contentrender) property.

The following example sets `contentRender` on the **Products** item. The renderer receives the original item through the `item` property and displays its child items as a catalog panel. The **Solutions** item has no `contentRender`, so it opens a regular submenu.

{% meta height:300 %}
{% embed_file menu/content-render/func/app.tsx preview %}
{% embed_file menu/content-render/func/main.tsx %}
{% embed_file menu/content-render/func/styles.css %}
{% endmeta %}

If a component that is rendered inside the content utilizes a popup that is rendered outside the content, the Menu closes the item as soon as the user hovers over the popup. Even if the popup is rendered inside the content, it may still overflow, which will cause the mouse to leave the Menu when the popup is closed.

To avoid the accidental closing of content items:

1. Set the `ids` of the content items to the [`customCloseItemIds`]({% slug api_layout_menuprops %}#toc-customcloseitemids) property of the Menu.
1. Provide a **Close** button.

{% meta height:300 %}
{% embed_file menu/content-render-with-popup/func/app.tsx preview %}
{% embed_file menu/content-render-with-popup/func/main.tsx %}
{% embed_file menu/content-render-with-popup/func/content.tsx %}
{% endmeta %}

## Suggested Links

-   [Learn about KendoReact Free.](slug:getting_started_free_vs_premium)

-   [Items]({% slug itemproperties_menu %})
-   [API Reference of the Menu]({% slug api_layout_menuprops %})
-   [API Reference of the MenuItem]({% slug api_layout_menuitemprops %})
-   [API Reference of the MenuItemModel]({% slug api_layout_menuitemmodel %})
