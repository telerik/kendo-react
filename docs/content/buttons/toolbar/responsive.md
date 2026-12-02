---
title: Responsive Toolbar
description: 'Learn how to configure overflow modes for the KendoReact Toolbar when space is limited.'
components: ['toolbar']
slug: responsive_toolbar
position: 4
tier: free
---

# Responsive Toolbar

The KendoReact Toolbar provides two overflow modes for keeping tools accessible when they do not fit in the available width. Choose an overflow mode with the [`overflow`]({% slug api_buttons_toolbarprops %}#toc-overflow) property.

-   [Scroll Mode](#toc-scroll-mode)
-   [Section Mode](#toc-section-mode)

## Scroll Mode

Set `overflow` to `scroll` to keep toolbar tools on a single row and let users scroll horizontally when they do not fit. You can configure the following options:

-   `scrollButtons`&mdash;Determines the visibility of the scroll buttons. The default value is `auto`.
-   `scrollButtonsPosition`&mdash;Specifies the position of the scroll buttons. The default value is `split`.
-   `buttonScrollSpeed`&mdash;Sets the scroll speed in pixels when users click a scroll button. The default value is `100`.
-   `prevButton` and `nextButton`&mdash;Specify custom scroll buttons.

The following example demonstrates how scroll mode keeps Toolbar tools accessible when they exceed the available width.

<demo metaUrl="buttons/toolbar/overflow-scroll/" height="350"></demo>

## Section Mode

Set `overflow` to `section` to move tools that do not fit into an overflow popup while preserving their initial layout.

The following example demonstrates how section mode renders overflowing Toolbar tools in a popup.

<demo metaUrl="buttons/toolbar/overflow-section/" height="400"></demo>

## Suggested Links

-   [API Reference of the Toolbar]({% slug api_buttons_toolbarprops %})
-   [Creating Custom Styles]({% slug themebuilder %})