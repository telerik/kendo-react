---
title: Disabled Mode
description: "Learn how to disable the KendoReact Breadcrumb and its items."
components: ["breadcrumb"]
slug: disabled_breadcrumb
position: 4
---

# Disabled Mode

## Disabled Item

To disable Breadcrumb items: inside the [data]({% slug api_layout_breadcrumbprops %}#toc-data) object property of the desired items, set `disabled` to `true`.

{% meta height:200 %}
{% embed_file breadcrumb/disabled/item/func/app.tsx preview %}
{% embed_file breadcrumb/disabled/item/func/main.tsx %}
{% endmeta %}


## Disabled Breadcrumb Component

The Breadcrumb component can be disabled by setting the [disabled]({% slug api_layout_breadcrumbprops %}#toc-disabled) property to `true`.


{% meta height:200 %}
{% embed_file breadcrumb/disabled/cmp/func/app.tsx preview %}
{% embed_file breadcrumb/disabled/cmp/func/main.tsx %}
{% endmeta %}



## Suggested Links

* [API Reference of the Breadcrumb]({% slug api_layout_breadcrumbprops %})
