---
title: FloatingToolbarProps
description: "Learn how to build custom functionality when working with the React Buttons by Kendo UI with the help of the FloatingToolbarProps."
api_reference: true
type: inner_api
slug: api_buttons_floatingtoolbarprops
---

# FloatingToolbarProps
Represents the props of the [KendoReact FloatingToolbar component](https://www.telerik.com/kendo-react-ui/components/buttons/floatingtoolbar).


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


#### anchor?


</td>
<td type class="table-cell-type">


<code>


"null" | HTMLElement


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the element the FloatingToolbar is anchored to.

When set, the component renders in anchored mode and is positioned relative to the
element. When not set, the component renders in free-position mode and uses the
`containerAlign` property.

```jsx
<FloatingToolbar anchor={anchorRef.current} />
```



</td>
</tr>
<tr>
<td class="table-cell-name">


#### appendTo?


</td>
<td type class="table-cell-type">


<code>


"null" | HTMLElement


</code>


</td>
<td class="table-cell-default">


<code>


document.body


</code>


</td>
<td class="table-cell-comment">


Defines the container to which the FloatingToolbar is appended. Defaults to [`body`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/body).
If set to `null`, the FloatingToolbar is rendered without a React Portal.




```jsx
<FloatingToolbar appendTo={document.getElementById('container')} />
```



</td>
</tr>
<tr>
<td class="table-cell-name">


#### ariaLabel?


</td>
<td type class="table-cell-type">


<code>


string


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Represents the `aria-label` HTML attribute of the FloatingToolbar.

```jsx
<FloatingToolbar ariaLabel="Formatting tools" />
```






</td>
</tr>
<tr>
<td class="table-cell-name">


#### buttonScrollSpeed?


</td>
<td type class="table-cell-type">


<code>


number


</code>


</td>
<td class="table-cell-default">


<code>


100


</code>


</td>
<td class="table-cell-comment">


Sets the Toolbar scroll speed in pixels when scrolling via clicking the previous or next button.
Applicable when the overflow property is set to `scroll`.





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


The tools rendered inside the FloatingToolbar.

Accepts the same content as the Toolbar component — `ToolbarItem`, `ToolbarSeparator`,
`ToolbarSpacer`, and any custom tools.

```jsx
<FloatingToolbar>
    <ToolbarItem>
        <Button icon="bold" togglable={true} />
    </ToolbarItem>
</FloatingToolbar>
```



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


Sets additional classes to the FloatingToolbar.

```jsx
<FloatingToolbar className="custom-floating-toolbar" />
```



</td>
</tr>
<tr>
<td class="table-cell-name">


#### containerAlign?


</td>
<td type class="table-cell-type">


<code>


Align


</code>


</td>
<td class="table-cell-default">


<code>


{ horizontal: 'center', vertical: 'top' }


</code>


</td>
<td class="table-cell-comment">


Specifies the horizontal and vertical alignment of the FloatingToolbar within its
containing element when no `anchor` is set.




```jsx
<FloatingToolbar containerAlign={{ horizontal: 'center', vertical: 'bottom' }} />
```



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


Represents the `dir` HTML attribute.

```jsx
<FloatingToolbar dir="rtl" />
```



</td>
</tr>
<tr>
<td class="table-cell-name">


#### draggable?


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


If set to `true`, renders a drag handle and enables repositioning the FloatingToolbar
by pointer and by the keyboard Move mode, which is entered with the `M` key.

The position is bounded by the viewport.




```jsx
<FloatingToolbar draggable={true} />
```



</td>
</tr>
<tr>
<td class="table-cell-name">


#### fillMode?


</td>
<td type class="table-cell-type">


<code>


"flat" | "solid" | "outline"


</code>


</td>
<td class="table-cell-default">


<code>


undefined (theme-controlled)


</code>


</td>
<td class="table-cell-comment">


Configures the `fillMode` of the FloatingToolbar.

The available options are:
- `solid` - Applies a `background` color and `solid borders`.
- `flat` - Sets a `transparent background` and `solid bottom border`.
- `outline` - Sets a `transparent background` and `solid borders`.




```jsx
<FloatingToolbar fillMode="outline" />
```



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


Specifies the `id` attribute of the FloatingToolbar.

```jsx
<FloatingToolbar id="formatting-bar" />
```



</td>
</tr>
<tr>
<td class="table-cell-name">


#### keyboardNavigation?


</td>
<td type class="table-cell-type">


<code>


boolean


</code>


</td>
<td class="table-cell-default">


<code>


true


</code>


</td>
<td class="table-cell-comment">


If set to `false`, turns off the built-in keyboard navigation of the hosted Toolbar.




```jsx
<FloatingToolbar keyboardNavigation={false} />
```






</td>
</tr>
<tr>
<td class="table-cell-name">


#### margin?


</td>
<td type class="table-cell-type">


<code>


Margin


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Specifies the horizontal and vertical margin between the FloatingToolbar and its anchor.

In anchored mode, it specifies the gap from the anchor. In free-position mode,
it specifies the inset from the containing element.

```jsx
<FloatingToolbar margin={{ horizontal: 0, vertical: 8 }} />
```



</td>
</tr>
<tr>
<td class="table-cell-name">


#### nextButton?


</td>
<td type class="table-cell-type">


<code>


React.ComponentType&lt;undefined&gt;


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Defines the custom component that will be rendered as a next button.
To remove the button, set a function which returns null `() => null`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### onDragEnd?


</td>
<td type class="table-cell-type">


<code>


(event: [FloatingToolbarDragEndEvent]({% slug api_buttons_floatingtoolbardragendevent %})) => void


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Fires when a pointer drag ends or the keyboard Move mode ends, whether committed or canceled.

```jsx
<FloatingToolbar draggable={true} onDragEnd={(event) => console.log(event.top, event.left)} />
```



</td>
</tr>
<tr>
<td class="table-cell-name">


#### onDragStart?


</td>
<td type class="table-cell-type">


<code>


(event: [FloatingToolbarDragStartEvent]({% slug api_buttons_floatingtoolbardragstartevent %})) => void


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Fires when a pointer drag or the keyboard Move mode begins.

Call `event.preventDefault()` to cancel the operation.

```jsx
<FloatingToolbar draggable={true} onDragStart={(event) => console.log(event.top, event.left)} />
```



</td>
</tr>
<tr>
<td class="table-cell-name">


#### onMove?


</td>
<td type class="table-cell-type">


<code>


(event: [FloatingToolbarMoveEvent]({% slug api_buttons_floatingtoolbarmoveevent %})) => void


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Fires whenever the position of the FloatingToolbar changes as a result of a pointer
drag, the keyboard Move mode, or the `setPosition` method.

```jsx
<FloatingToolbar draggable={true} onMove={(event) => setPosition({ top: event.top, left: event.left })} />
```



</td>
</tr>
<tr>
<td class="table-cell-name">


#### onResize?


</td>
<td type class="table-cell-type">


<code>


(event: [ToolbarResizeEvent]({% slug api_buttons_toolbarresizeevent %})) => void


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


The `resize` event of the hosted Toolbar.

```jsx
<FloatingToolbar onResize={(event) => console.log(event.offsetWidth)} />
```



</td>
</tr>
<tr>
<td class="table-cell-name">


#### overflow?


</td>
<td type class="table-cell-type">


<code>


"scroll" | "none"


</code>


</td>
<td class="table-cell-default">


<code>


`none`


</code>


</td>
<td class="table-cell-comment">


Configures the overflow behavior of the FloatingToolbar.

The `section` overflow mode is not supported by FloatingToolbar.




```jsx
<FloatingToolbar overflow="scroll" />
```



</td>
</tr>
<tr>
<td class="table-cell-name">


#### position?


</td>
<td type class="table-cell-type">


<code>


[FloatingToolbarPosition]({% slug api_buttons_floatingtoolbarposition %})


</code>


</td>
<td class="table-cell-default">


<code>


"top"


</code>


</td>
<td class="table-cell-comment">


Specifies the preferred side of the anchor on which the FloatingToolbar is rendered.

The available options are:
- `top` - Renders the component above the anchor.
- `bottom` - Renders the component below the anchor.
- `left` - Renders the component to the left of the anchor.
- `right` - Renders the component to the right of the anchor.

The preferred side is subject to collision handling and can be flipped when there is
not enough space. Applicable only when `anchor` is set.




```jsx
<FloatingToolbar anchor={anchorRef.current} position="bottom" />
```



</td>
</tr>
<tr>
<td class="table-cell-name">


#### prevButton?


</td>
<td type class="table-cell-type">


<code>


React.ComponentType&lt;undefined&gt;


</code>


</td>
<td class="table-cell-default">




</td>
<td class="table-cell-comment">


Defines the custom component that will be rendered as a previous button.
To remove the button, set a function which returns null `() => null`.


</td>
</tr>
<tr>
<td class="table-cell-name">


#### scrollButtons?


</td>
<td type class="table-cell-type">


<code>


"auto" | "hidden" | "visible"


</code>


</td>
<td class="table-cell-default">


<code>


`auto`


</code>


</td>
<td class="table-cell-comment">


Determines the Toolbar scroll buttons visibility.
Applicable when the overflow property is set to `scroll`.





</td>
</tr>
<tr>
<td class="table-cell-name">


#### scrollButtonsPosition?


</td>
<td type class="table-cell-type">


<code>


"split" | "end" | "start"


</code>


</td>
<td class="table-cell-default">


<code>


`split`


</code>


</td>
<td class="table-cell-comment">


Determines the Toolbar scroll buttons position.
Applicable when the overflow property is set to `scroll`.





</td>
</tr>
<tr>
<td class="table-cell-name">


#### size?


</td>
<td type class="table-cell-type">


<code>


"small" | "medium" | "large"


</code>


</td>
<td class="table-cell-default">


<code>


undefined (theme-controlled)


</code>


</td>
<td class="table-cell-comment">


Configures the `size` of the FloatingToolbar.

The available options are:
- `small` - Sets the padding of the component to 4px 4px.
- `medium` - Sets the padding of the component to 8px 8px.
- `large` - Sets the padding of the component to 10px 10px.




```jsx
<FloatingToolbar size="large" />
```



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


The styles that are applied to the FloatingToolbar.

```jsx
<FloatingToolbar style={{ zIndex: 10100 }} />
```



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


<code>


0


</code>


</td>
<td class="table-cell-comment">


Specifies the `tabIndex` of the FloatingToolbar.




```jsx
<FloatingToolbar tabIndex={0} />
```






</td>
</tr>
<tr>
<td class="table-cell-name">


#### width?


</td>
<td type class="table-cell-type">


<code>


string | number


</code>


</td>
<td class="table-cell-default">


<code>


undefined (theme-controlled)


</code>


</td>
<td class="table-cell-comment">


Sets the width of the FloatingToolbar element.

Numeric values are applied in pixels. String values are applied as is, for example, `"400px"` or `"50%"`.




```jsx
<FloatingToolbar width={400} />
```



</td>
</tr>
</tbody>
</table>



