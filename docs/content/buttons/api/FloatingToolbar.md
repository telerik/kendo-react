---
title: FloatingToolbar
description: "Learn how to build custom functionality when working with the React Buttons by Kendo UI with the help of the FloatingToolbar."
api_reference: true
type: inner_api
slug: api_buttons_floatingtoolbar
---

# FloatingToolbar
Represents the [KendoReact FloatingToolbar component](https://www.telerik.com/kendo-react-ui/components/buttons/floatingtoolbar).

A [Functional Component](https://react.dev/reference/react/Component).

```jsx
const App = () => {
    const [show, setShow] = React.useState(true);

    return (
        show && (
            <FloatingToolbar draggable={true}>
                <ToolbarItem>
                    <Button togglable={true} icon="bold" />
                </ToolbarItem>
            </FloatingToolbar>
        )
    );
};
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


[FloatingToolbarProps]({% slug api_buttons_floatingtoolbarprops %}) [intersected](https://www.typescriptlang.org/docs/handbook/advanced-types.html#intersection-types) with RefAttributes&lt;[FloatingToolbarHandle]({% slug api_buttons_floatingtoolbarhandle %})&gt;


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The props of the FloatingToolbar component.


</td>
</tr>
</tbody>
</table>



