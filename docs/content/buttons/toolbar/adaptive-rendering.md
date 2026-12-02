---
title: Adaptive Rendering
description: 'Enable adaptive rendering for the KendoReact Toolbar in React projects.'
components: ['toolbar']
slug: adaptive_rendering_toolbar
position: 4
---

# Adaptive Rendering

The Toolbar provides options for enabling adaptive rendering for its tools. This functionality allows the component to adapt to the available width when the tools do not fit, through its [`overflow`](slug:api_buttons_toolbarprops#toc-overflow) property. The supported values are `none`, `scroll`, and `section`. The default, `none`, leaves all tools in the Toolbar without overflow handling.

To enable adaptive overflow, select one of these modes:

-   [Scroll Mode](#scroll-mode)
-   [Section Mode](#section-mode)

## Scroll Mode

The Toolbar keeps its tools available through horizontal scrolling when they do not fit in the available width.

To enable scroll mode, set the [`overflow`](slug:api_buttons_toolbarprops#toc-overflow) property to `scroll`.

In scroll mode, you can configure these options:

-   [`scrollButtons`](slug:api_buttons_toolbarprops#toc-scrollButtons)&mdash;Determines when the Toolbar displays scroll buttons. The default value is `auto`.
-   [`scrollButtonsPosition`](slug:api_buttons_toolbarprops#toc-scrollButtonsPosition)&mdash;Allows customizing the position of the scroll buttons. The default value is `split`.
-   [`buttonScrollSpeed`](slug:api_buttons_toolbarprops#toc-buttonScrollSpeed)&mdash;Sets how many pixels the Toolbar scrolls when users click a scroll button. The default value is `100` pixels.
-   [`prevButton`](slug:api_buttons_toolbarprops#toc-prevButton)&mdash;Allows specifying a custom component for the previous scroll button. To remove it, use a component that returns `null`.
-   [`nextButton`](slug:api_buttons_toolbarprops#toc-nextButton)&mdash;Allows specifying a custom component for the next scroll button. To remove it, use a component that returns `null`.

The following example demonstrates how to make the Toolbar tools scrollable.

<demo metaUrl="buttons/toolbar/overflow-scroll/" height="350"></demo>

## Section Mode

The Toolbar moves tools that do not fit its available width into an overflow section. To enable section mode, set the [`overflow`](slug:api_buttons_toolbarprops#toc-overflow) property to `section`.

The following example demonstrates how to render overflowing Toolbar tools in a popup using their initial components and layout.

<demo metaUrl="buttons/toolbar/overflow-section/" height="400"></demo>

## Suggested Links

-   [API Reference of the Toolbar](slug:api_buttons_toolbarprops)
-   [Creating Custom Styles](slug:themebuilder)
