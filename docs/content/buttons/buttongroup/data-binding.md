---
title: Data Binding
description: 'Bind the KendoReact ButtonGroup to a collection of objects and track the selected buttons.'
slug: buttongroup_databinding
position: 2
components: ['buttongroup']
---

# ButtonGroup Data Binding

The ButtonGroup renders the Button components that you declare as its content. To bind it to a collection of objects, map the collection to a Button for each object. Each object can supply values such as the button text, [`svgIcon`](slug:api_buttons_buttonprops#toc-svgicon), and [`selected`](slug:api_buttons_buttonprops#toc-selected) state.

Set the Button [`togglable`](slug:api_buttons_buttonprops#toc-togglable) property to `true` so that users can select each Button. When you bind the `selected` property, the Button no longer tracks its own state. Update the collection in the `onClick` handler so that it always reflects the current selection.

The following example binds the ButtonGroup to an array of formatting options and displays the selected items.

<demo metaUrl="buttons/buttongroup/data-binding/" height="200"></demo>

## Suggested Links

-   [API Reference of the ButtonGroup](slug:api_buttons_buttongroupprops)
-   [API Reference of the Button](slug:api_buttons_buttonprops)
-   [Toggleable Button](slug:toggleable_button)
