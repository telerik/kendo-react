---
title: Create a Custom Chart Legend
description: 'Create a custom legend that controls the visibility of KendoReact Chart series.'
type: how-to
page_title: Create a Custom Chart Legend - KendoReact Charts
slug: chart-custom-legend
tags: chart, legend, series, custom rendering
res_type: kb
category: knowledge-base
components: ["chart"]
---

## Environment

| Product | Progress® KendoReact Charts |
| --- | --- |
| Product Version | 16.1.0 |

## Description

You need a Chart legend with application-specific content and interactions.

This KB also answers the following questions:

* How do I render a custom legend outside a KendoReact Chart?
* How can users show and hide Chart series from a custom list?
* How do I synchronize custom legend state with series visibility?

## Solution

You can create a custom legend by rendering a list of items outside the Chart component and managing their state in React. Each item can control the visibility and highlight of the corresponding Chart series.

The following example uses color swatches and a custom legend to show, hide, and highlight energy-source segments.

<demo metaUrl="knowledge-base/charts/chart-custom-legend/" height="700"></demo>

To create a custom Chart legend:

1. Create a custom legend outside the Chart component. Use a color swatch for each series, make each item focusable, and handle `Enter` and `Space` to support keyboard interaction.

   ```tsx
   const handleLegendKeyDown = (event: React.KeyboardEvent<HTMLLIElement>, channelName: string) => {
     if (event.key === 'Enter' || event.key === ' ') {
       event.preventDefault();
       toggleChannel(channelName);
     }
   };

   <ul aria-label="Energy source legend">
     {channels.map((channel) => (
       <li
         key={channel.name}
         role="button"
         tabIndex={0}
         aria-pressed={channel.visible}
         onClick={() => toggleChannel(channel.name)}
         onKeyDown={(event) => handleLegendKeyDown(event, channel.name)}
         onMouseEnter={() => toggleHighlight(true, channel.name)}
         onMouseLeave={() => toggleHighlight(false, channel.name)}
       >
         <span aria-hidden="true" style={{ backgroundColor: channel.color, height: '28px', width: '28px' }} />
         {channel.name}
       </li>
     ))}
   </ul>
   ```

1. Handle each item's `click` event to update its visibility in React state. Pass only visible items to the `ChartSeriesItem` to hide and show the matching donut segment.

   ```tsx
   const toggleChannel = (channelName: string) => {
     setChannels((currentChannels) =>
       currentChannels.map((channel) =>
         channel.name === channelName ? { ...channel, visible: !channel.visible } : channel
       )
     );
   };
   ```

1. Handle `mouseenter` and `mouseleave` to call the Chart instance's [`toggleHighlight`](slug:chartinstance_charts) method for the matching category.

   ```tsx
   const toggleHighlight = (isHighlighted: boolean, channelName: string) => {
     chartRef.current?.chartInstance?.toggleHighlight(
       isHighlighted,
       (point: { category?: string }) => point.category === channelName
     );
   };
   ```

## See Also

- [KendoReact Chart Legends](slug:legend_chart_charts)
