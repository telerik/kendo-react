---
title: Getting Started
description: 'Get started with the KendoReact Sortable package and learn how to use the Sortable component in React projects.'
components: ['sortable']
slug: get_started_sortable
position: 1
---

# Getting Started with the KendoReact Sortable

This guide provides essential information about using the KendoReact Sortable package&mdash;you will learn how to install the Sortable package, add a Sortable component to your project, style the component, and activate your license.

<div data-component="StartKendoReactFreeSection"></div>

After completing this guide, you will be able to reproduce the following example.

<demo metaUrl="sortable/get-started/func/" height="300"></demo>

## Before You Begin

To follow the steps in this guide, you need to have a React project set up. If you don't have one, you can create a new React application using Vite by running the following command in your terminal:

```sh
npm create vite@latest my-app -- --template react-ts
```

This guide requires that you have **basic knowledge of React and TypeScript**, and that you have already created [**a blank React project**](https://www.telerik.com/kendo-react-ui/components/getting-started).

> tip You can accelerate your Sortable journey with the [KendoReact Agentic UI Generator](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/getting-started) and the [Component Assistant prompts](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/prompt-library#component-assistant).

## Install the Component

The KendoReact Sortable package is distributed via [npm](https://www.npmjs.com/package/@progress/kendo-react-sortable) and can be installed using the npm package manager.

To install the Sortable package along with its [dependencies](#kendoreact-sortable-dependencies) and Kendo theme, run the following command in the root folder of your React project:

```sh
npm i @progress/kendo-react-sortable @progress/kendo-theme-meridian
```

Import the CSS file from the package in `src/App.tsx`. Add this import before your existing `App.css` import:

```jsx
import '@progress/kendo-theme-meridian/dist/all.css';
```

> tip Are you looking for guidance around how to create visually appealing and consistent user interfaces with Telerik UI components? Check out the [Progress Design System](https://www.telerik.com/design-system/docs/).

## Use the Component

After installing the package, import the Sortable component in the React App.

In the `src/App.tsx` file of your React project, import the `Sortable` component from the Sortable package.

```tsx
import * as React from 'react';
import { Sortable, type SortableItemUIProps, type SortableOnDragOverEvent } from '@progress/kendo-react-sortable';
```

1. Create a state variable for the sortable items inside the `App` component in `src/App.tsx`.

    ```jsx
    const [data, setData] = React.useState([
        {
            id: 1,
            text: 'item1'
        },
        {
            id: 2,
            text: 'item2'
        },
        {
            id: 3,
            text: 'item3'
        }
    ]);
    ```

1. Create a component that you will use for each of the items in the Sortable.

    ```tsx
    const SortableItemUI = (props: SortableItemUIProps) => {
        const { attributes, dataItem, forwardRef, isActive, style } = props;

        return (
            <div ref={forwardRef} {...attributes} style={{ ...getBaseItemStyle(isActive), ...style }}>
                {dataItem.text}
            </div>
        );
    };
    ```

1. Add styles for the item based on its `isActive` status.

    ```tsx
    const getBaseItemStyle = (isActive: boolean): React.CSSProperties => ({
        height: 70,
        lineHeight: '68px',
        fontSize: '16px',
        textAlign: 'center',
        outline: 'none',
        border: '1px solid',
        cursor: 'move',
        display: 'block',
        width: 200,
        background: isActive ? '#27aceb' : '#bfe7f9',
        color: isActive ? '#fff' : '#1494d0',
        borderColor: isActive ? '#27aceb' : '#fff'
    });
    ```

1. Handle the [onDragOver]({% slug api_sortable_sortableondragoverevent %}) event of the Sortable inside `App`. Use that event to get the new order of the item after sorting.

    ```tsx
    const onDragOver = (event: SortableOnDragOverEvent) => {
        setData(event.newState);
    };
    ```

1. Return the Sortable markup from `App`, binding the data, custom item component, and drag handler:

    ```tsx
    return (
        <Sortable
            idField="id"
            data={data}
            itemUI={SortableItemUI}
            onDragOver={onDragOver}
        />
    );
    ```

1. Build and run the application by typing the following command in the root folder of your project:

    ```sh
    npm run dev
    ```

1. Navigate to <http://localhost:5173> to see the KendoReact Sortable component on the page.

## KendoReact Sortable Dependencies

The Sortable package requires you to install the following [peer dependencies](https://nodejs.org/en/blog/npm/peer-dependencies/) in your application:

| Package Name              | Description                                                      |
| ------------------------- | ---------------------------------------------------------------- |
| react 18.0.0\*            | Contains the functionality necessary to define React components. |
| react-dom                 | Contains the React renderer for the web.                         |
| @progress/kendo-licensing | Contains the internal infrastructure related to licensing.       |
| @progress/kendo-react-common | Contains common utilities for the KendoReact UI components. |
| @progress/kendo-react-intl | Contains internationalization utilities for the KendoReact UI components. |

## Activating Your License Key

**Important**: The KendoReact Sortable is a premium component that requires a license key file to be installed in your project:

-   **Trial usage**: [Start a free trial](https://www.telerik.com/try/kendo-react-ui) and download a trial license key file
-   **Commercial usage**: [Purchase a license](https://www.telerik.com/kendo-react-ui/pricing) and download a commercial license key file

Without a valid license key file, the component will display licensing warnings and watermarks.

Follow the instructions on the KendoReact [My License page](slug:my_license) to download and install your license key file. You can skip this step if your application already contains a KendoReact license file.

## Next Steps

-   [Items]({% slug items_sortable %})
-   [Nesting item elements]({% slug nesting_sortable %})
-   [Globalization]({% slug globalization_sortable %})
-   [Keyboard navigation]({% slug keyboard_navigation_sortable %})

## Learning Resources

-   [Getting Started with KendoReact](slug:getting_started)
-   [React Sortable Overview](slug:overview_sortable)
-   [API Reference of the KendoReact Sortable](slug:api_sortable)
-   [KendoReact Free vs. Premium](slug:getting_started_free_vs_premium)
-   [Video Courses](slug:virtualclass)
-   [Before You Start: All Things React (Telerik Blog Post)](https://www.telerik.com/blogs/all-things-react)
-   [Knowledge Base](https://www.telerik.com/kendo-react-ui/components/knowledge-base)
-   [Explore the Finance Portfolio Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/finance-application/)
-   [Explore the Coffee Warehouse Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/react-coffee-warehouse-dashboard/)
-   [Explore the GitHub Issues Grid Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/issues-grid/)
