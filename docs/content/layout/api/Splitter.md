---
title: Splitter
description: "Learn how to build custom functionality when working with the React Layout by Kendo UI with the help of the Splitter."
api_reference: true
type: inner_api
slug: api_layout_splitter
---

# Splitter
Represents the [KendoReact Splitter component](https://www.telerik.com/kendo-react-ui/components/layout/splitter).

A [Functional Component](https://react.dev/reference/react/Component).

```jsx
const App = () => {
   return (
       <div>
           <Splitter
               style={{height: 400}}
               orientation={'vertical'}
           >
               <div>Pane 1</div>
               <div>Pane 2</div>
               <div>Pane 3</div>
           </Splitter>
       </div>
   );
}
```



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


#### props


</td>
<td type class="table-cell-type">


<code>


[SplitterProps]({% slug api_layout_splitterprops %}) [intersected](https://www.typescriptlang.org/docs/handbook/advanced-types.html#intersection-types) with RefAttributes&lt;[SplitterHandle]({% slug api_layout_splitterhandle %})&gt;


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The props of the Splitter component.


</td>
</tr>
</tbody>
</table>



