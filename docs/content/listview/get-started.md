---
title: Getting Started
description: 'Get started with the KendoReact ListView package and learn how to use the ListView component in React projects.'
components: ['listview']
slug: get_started_listview
position: 1
---

# Getting Started with the KendoReact ListView

This guide provides essential information about using the KendoReact ListView package&mdash;you will learn how to install the ListView package, add a ListView component to your project, style the component, and activate your license.

<div data-component="StartKendoReactFreeSection"></div>

After completing this guide, you will be able to reproduce the following example.

<demo metaUrl="listview/get-started/func/" height="780"></demo>

## Before You Begin

To follow the steps in this guide, you need to have a React project set up. If you don't have one, you can create a new React application using Vite by running the following command in your terminal:

```sh
npm create vite@latest my-app -- --template react-ts
```

This guide requires that you have **basic knowledge of React and TypeScript**, and that you have already created [**a blank React project**](https://www.telerik.com/kendo-react-ui/components/getting-started).

> tip You can accelerate your ListView journey with the [KendoReact Agentic UI Generator](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/getting-started) and the [Component Assistant prompts](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/prompt-library#component-assistant).

## Install the Component

The KendoReact ListView package is distributed via [npm](https://www.npmjs.com/package/@progress/kendo-react-listview) and can be installed using the npm package manager.

To install the ListView package along with its [dependencies](#kendoreact-listview-dependencies) and Kendo theme, run the following command in the root folder of your React project:

```sh
npm i @progress/kendo-react-listview @progress/kendo-theme-meridian
```

Import the CSS file from the package in `src/App.tsx`. Add this import before your existing `App.css` import:

```jsx
import '@progress/kendo-theme-meridian/dist/all.css';
```

> tip Are you looking for guidance around how to create visually appealing and consistent user interfaces with Telerik UI components? Check out the [Progress Design System](https://www.telerik.com/design-system/docs/).

## Use the Component

After installing the package, import the ListView component and the `products` data in the React App.

In the `src/App.tsx` file of your React project, import the `ListView` component from the ListView package.

```jsx-no-run
import { ListView, type ListViewItemProps } from '@progress/kendo-react-listview';
```

1. Create `src/products.json` with the product data:

    ```json
    [
        { "ProductID": 1, "ProductName": "Chai" },
        { "ProductID": 2, "ProductName": "Chang" }
    ]
    ```

    Import the `products` data in the `src/App.tsx` file.

    ```tsx
    import products from './products.json';
    ```

1. Add the ListView component in the `App` component.

    ```jsx
    <div>
        <ListView data={products} item={MyItemRender} style={{ width: '100%' }} />
    </div>
    ```

1. Create the `MyItemRender` component responsible for rendering each ListView item.

    ```tsx
    const MyItemRender = (props: ListViewItemProps) => {
        let item = props.dataItem;
        return (
            <div className="k-listview-item" style={{ padding: 10, borderBottom: '1px solid lightgrey' }}>
                {item.ProductName}
            </div>
        );
    };
    ```

1. Build and run the application by typing the following command in the root folder of your project:

    ```sh
    npm run dev
    ```

1. Navigate to <http://localhost:5173> to see the KendoReact ListView component on the page.

## KendoReact ListView Dependencies

The ListView package requires you to install the following [peer dependencies](https://nodejs.org/en/blog/npm/peer-dependencies/) in your application:

| Package Name              | Description                                                      |
| ------------------------- | ---------------------------------------------------------------- |
| react 18.0.0\*            | Contains the functionality necessary to define React components. |
| react-dom                 | Contains the React renderer for the web.                         |
| @progress/kendo-licensing | Contains the internal infrastructure related to licensing.       |
| @progress/kendo-react-common | Contains common utilities for the KendoReact UI components. |

## Activating Your License Key

**Important**: The KendoReact ListView is a premium component that requires a license key file to be installed in your project:

-   **Trial usage**: [Start a free trial](https://www.telerik.com/try/kendo-react-ui) and download a trial license key file
-   **Commercial usage**: [Purchase a license](https://www.telerik.com/kendo-react-ui/pricing) and download a commercial license key file

Without a valid license key file, the component will display licensing warnings and watermarks.

Follow the instructions on the KendoReact [My License page](slug:my_license) to download and install your license key file. You can skip this step if your application already contains a KendoReact license file.

## Next Steps

-   [Paging]({% slug paging_listview %})
-   [Endless Scrolling]({% slug endless_scrolling_listview %})
-   [Editing]({% slug editing_listview %})
-   [Filtering]({% slug filtering_listview %})

## Learning Resources

-   [Getting Started with KendoReact](slug:getting_started)
-   [React ListView Overview](slug:overview_listview)
-   [API Reference of the KendoReact ListView](slug:api_listview)
-   [KendoReact Free vs. Premium](slug:getting_started_free_vs_premium)
-   [Video Courses](slug:virtualclass)
-   [Before You Start: All Things React (Telerik Blog Post)](https://www.telerik.com/blogs/all-things-react)
-   [Knowledge Base](https://www.telerik.com/kendo-react-ui/components/knowledge-base)
-   [Explore the Finance Portfolio Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/finance-application/)
-   [Explore the Coffee Warehouse Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/react-coffee-warehouse-dashboard/)
-   [Explore the GitHub Issues Grid Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/issues-grid/)
