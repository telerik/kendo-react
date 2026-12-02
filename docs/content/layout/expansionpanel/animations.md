---
title: Animations
description: 'Get started with the React ExpansionPanel by KendoReact and learn more about how to add expand and collapse animations.'
components: ['expansionpanel']
slug: animations_expansionpanel
position: 2
tags: updated
---

# Animations

The ExpansionPanel provides built-in animations for expanding and collapsing its content.

Animations are enabled by default with a duration of 300 milliseconds. To set a custom duration for both transitions, pass the duration in milliseconds to the [`animation`](slug:api_layout_expansionpanelprops#animation) property. To disable the animations, set the property to `false`.

The following example sets the animation duration to 150 milliseconds.

{% meta height:850 %}
{% embed_file expansionpanel/animations/func/app.tsx preview %}
{% embed_file expansionpanel/animations/func/main.tsx %}
{% embed_file expansionpanel/animations/func/styles.css %}
{% embed_file expansionpanel/animations/func/data.ts %}
{% endmeta %}

## Suggested Links

-   [Learn about KendoReact Free.](slug:getting_started_free_vs_premium)
-   [KendoReact Animation Components]({% slug overview_animation %})
-   [API Reference of the ExpansionPanel]({% slug api_layout_expansionpanel %})
-   [API Reference of the ExpansionPanelProps]({% slug api_layout_expansionpanelprops %})
