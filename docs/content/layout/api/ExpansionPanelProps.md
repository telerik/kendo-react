---
title: ExpansionPanelProps
description: "Learn how to build custom functionality when working with the React Layout by Kendo UI with the help of the ExpansionPanelProps."
api_reference: true
type: inner_api
slug: api_layout_expansionpanelprops
---

# ExpansionPanelProps
The props of the ExpansionPanel component.


<table class="api-table api-table-properties">
<thead>
<tr>
<th class="th-name">Name</th>
<th class="th-type">Type</th>
<th class="th-default">Default</th>
<th class="th-desc">Description</th>
</tr>
</thead>
<tbody class="api-table-body">
<tr>
<td class="table-cell-name">


#### animation?


</td>
<td type class="table-cell-type">


<code>


number | boolean


</code>


</td>
<td class="table-cell-default">


<code>


true


</code>


</td>
<td class="table-cell-comment">


Enables the expand and collapse animation of the ExpansionPanel.
Set a number to specify the animation duration in milliseconds.




```jsx
<ExpansionPanel animation={200} />
```



</td>
</tr>
<tr>
<td class="table-cell-name">


#### ariaControls?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Sets `aria-controls`. The value should represent the `id` of the controlled content element.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### children?


</td>
<td type class="table-cell-type">


<code>


React.ReactNode


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The React elements that will be rendered inside the ExpansionPanel.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### className?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Sets additional CSS classes to the ExpansionPanel.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### collapseIcon?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Sets a custom icon via css class(es), for the collapsed state of the ExpansionPanel.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### collapseSVGIcon?


</td>
<td type class="table-cell-type">


<code>


SVGIcon


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Sets a custom SVG icon for the collapsed state of the ExpansionPanel.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### dir?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Sets the `dir` property of the ExpansionPanel.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### disabled?


</td>
<td type class="table-cell-type">


<code>


boolean


</code>


</td>
<td class="table-cell-default">


<code>


false


</code>


</td>
<td class="table-cell-comment">


Sets the `disabled` state of the ExpansionPanel.





</td>
</tr>
<tr>
<td class="table-cell-name">


#### expanded?


</td>
<td type class="table-cell-type">


<code>


boolean


</code>


</td>
<td class="table-cell-default">


<code>


false


</code>


</td>
<td class="table-cell-comment">


Sets the `expanded` state of the ExpansionPanel.





</td>
</tr>
<tr>
<td class="table-cell-name">


#### expandIcon?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Sets a custom icon via css class(es), for the expanded state of the ExpansionPanel.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### expandSVGIcon?


</td>
<td type class="table-cell-type">


<code>


SVGIcon


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Sets a custom SVG icon for the expanded state of the ExpansionPanel.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### id?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Sets the `id` property of the root ExpansionPanel element.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### onAction?


</td>
<td type class="table-cell-type">


<code>


(event: [ExpansionPanelActionEvent]({% slug api_layout_expansionpanelactionevent %})) => void


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The event handler that will be fired when the expanded state of the ExpansionPanel is about to change.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### style?


</td>
<td type class="table-cell-type">


<code>


React.CSSProperties


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Sets additional CSS styles to the ExpansionPanel.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### subtitle?


</td>
<td type class="table-cell-type">


<code>


React.ReactNode


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the secondary text in the header of the ExpansionPanel, which is rendered next to the collapse/expand icon.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### tabIndex?


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Sets the `tabIndex` property of the ExpansionPanel.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### title?


</td>
<td type class="table-cell-type">


<code>


React.ReactNode


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the primary text in the header of the ExpansionPanel.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### webMcp?


</td>
<td type class="table-cell-type">


<code>


boolean | WebMcpProps


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Enables Web MCP tools for this panel. Requires a WebMcpProvider ancestor.

```tsx
<ExpansionPanel webMcp={{ dataName: 'details' }} />
```



</td>
</tr>
</tbody>
</table>



