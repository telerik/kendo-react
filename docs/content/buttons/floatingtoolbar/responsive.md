---
title: Responsive FloatingToolbar
description: 'Learn how to keep tools accessible in the KendoReact FloatingToolbar when the available width is limited.'
components: ['floatingtoolbar']
slug: responsive_floatingtoolbar
position: 50
tier: premium
---

# Responsive FloatingToolbar

The FloatingToolbar provides built-in horizontal scrolling to keep tools on one row when space is limited.

## Scroll Mode

To keep tools on one row and scroll horizontally when they do not fit, set the [`overflow`]({% slug api_buttons_floatingtoolbarprops %}#toc-overflow) property to `scroll`. The default value is `none`, which does not apply an overflow strategy.

While `overflow` is set to `scroll`, you can configure the following options:

-   [`scrollButtons`]({% slug api_buttons_floatingtoolbarprops %}#toc-scrollbuttons)&mdash;Determines the visibility of the scroll buttons. The available values are `hidden`, `visible`, and `auto` (default).
-   [`scrollButtonsPosition`]({% slug api_buttons_floatingtoolbarprops %}#toc-scrollbuttonsposition)&mdash;Specifies the position of the scroll buttons: `start`, `end`, or `split` (default).
-   [`buttonScrollSpeed`]({% slug api_buttons_floatingtoolbarprops %}#toc-buttonscrollspeed)&mdash;Sets the scroll speed in pixels when clicking a scroll button. The default value is `100`.
-   [`prevButton`]({% slug api_buttons_floatingtoolbarprops %}#toc-prevbutton) and [`nextButton`]({% slug api_buttons_floatingtoolbarprops %}#toc-nextbutton)&mdash;Specifies custom scroll buttons.

The FloatingToolbar recalculates overflowing tools when the available width changes, such as when the browser window is resized.

The following example demonstrates a text-formatting toolbar that scrolls horizontally when its tools do not fit. Use the slider to change the width of the FloatingToolbar.

<demo metaUrl="buttons/floatingtoolbar/overflow-scroll/" height="180"></demo>

## Suggested Links

-   [API Reference of the FloatingToolbar]({% slug api_buttons_floatingtoolbar %})
-   [API Reference of the FloatingToolbarProps]({% slug api_buttons_floatingtoolbarprops %})
-   [Responsive Toolbar]({% slug responsive_toolbar %})
