---
title: Getting Started
description: 'Learn how to use the React OrgChart component by following a short tutorial - install the OrgChart package, import the component, add it to your app, and apply beautiful styles.'
components: ['orgchart']
slug: getstarted_orgchart
position: 1
---

# Getting Started with the KendoReact OrgChart

This guide provides essential information about using the KendoReact OrgChart package. You will learn how to install the OrgChart package, add an OrgChart component to your project, style the component, and activate your license.

<div data-component="StartKendoReactFreeSection"></div>

After completing this guide, you will be able to reproduce the following example.

<demo metaUrl="orgchart/getting-started/" height="680"></demo>

## Before You Begin

To follow the steps in this guide, you need to have a React project set up. If you don't have one, you can create a new React application using Vite by running the following command in your terminal:

```sh
npm create vite@latest my-app -- --template react-ts
```

This guide requires that you have **basic knowledge of React and TypeScript**, and that you have already created [**a blank React project**](https://www.telerik.com/kendo-react-ui/components/getting-started).

> tip You can accelerate your OrgChart journey with the [KendoReact Agentic UI Generator](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/getting-started) and the [Component Assistant prompts](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/prompt-library#component-assistant).

## Install the Component

The KendoReact OrgChart package is distributed via [npm](https://www.npmjs.com/package/@progress/kendo-react-orgchart) and can be installed using the npm package manager.

To install the OrgChart package along with its [dependencies](#kendoreact-orgchart-dependencies) and Kendo theme, run the following command in the root folder of your React project:

```sh
npm i @progress/kendo-react-orgchart @progress/kendo-theme-meridian
```

Import the CSS file from the package in `src/App.tsx`. Add this import before your existing `App.css` import:

```jsx
import '@progress/kendo-theme-meridian/dist/all.css';
```

> tip Are you looking for guidance around how to create visually appealing and consistent user interfaces with Telerik UI components? Check out the [Progress Design System](https://www.telerik.com/design-system/docs/).

## Use the Component

After installing the package, import the OrgChart component in the React App.

In the `src/App.tsx` file of your React project, import the `OrgChart` component from the OrgChart package.

```jsx-no-run
import { OrgChart } from '@progress/kendo-react-orgchart';
```

1. After installing the OrgChart package and importing the components, add the OrgChart tag to the App component file of your React project (for example, `src/App.tsx`).

2. Define the data in `src/App.tsx`, bind it to the [`data`]({% slug api_orgchart_orgchartprops %}#toc-data) property, and set the title field using the [`titleField`]({% slug api_orgchart_orgchartprops %}#toc-titlefield) prop. Set `expanded: true` on the root item to display its employees initially.

    ```tsx
    const data = [
        {
            id: 1,
            title: 'CEO',
            name: 'Gevin Bell',
            expanded: true,
            employees: [
                { id: 2, title: 'COO', name: 'Clevey Thrustfield' },
                { id: 3, title: 'CFO', name: 'Carol Baker' }
            ]
        }
    ];

    const App = () => (
        <OrgChart data={data} titleField="title" subtitleField="name" childrenField="employees" />
    );

    export default App;
    ```

3. Build and run the application by typing the following command in the root folder of your project:

    ```sh
    npm run dev
    ```

4. Navigate to <http://localhost:5173> to see the KendoReact OrgChart component on the page.

## KendoReact OrgChart Dependencies

The OrgChart package requires you to install the following [peer dependencies](https://nodejs.org/en/blog/npm/peer-dependencies/) in your application:

| Package Name | Description |
| --- | --- |
| react | Contains the functionality necessary to define React components. |
| react-dom | Contains the React renderer for the web. |
| @progress/kendo-data-query | Applies sorting, filtering, grouping, and aggregate data operations. |
| @progress/kendo-licensing | Contains the internal infrastructure related to licensing. |
| @progress/kendo-react-buttons | Contains the KendoReact Buttons components. |
| @progress/kendo-react-common | Contains common utilities for the KendoReact UI components. |
| @progress/kendo-react-layout | Contains the KendoReact Layout components. |
| @progress/kendo-svg-icons | Contains the KendoReact SVG icons. |

## Activating Your License Key

**Important**: The KendoReact OrgChart is a premium component that requires a license key file to be installed in your project:

-   **Trial usage**: [Start a free trial](https://www.telerik.com/try/kendo-react-ui) and download a trial license key file
-   **Commercial usage**: [Purchase a license](https://www.telerik.com/kendo-react-ui/pricing) and download a commercial license key file

Without a valid license key file, the component will display licensing warnings and watermarks.

Follow the instructions on the KendoReact [My License page](slug:my_license) to download and install your license key file. You can skip this step if your application already contains a KendoReact license file.

## Next Steps

-   [Data Binding]({% slug data_binding_orgchart %})
-   [Expanding and Collapsing]({% slug expand_collapse_orgchart %})
-   [Grouping]({% slug grouping_orgchart %})

## Learning Resources

-   [Getting Started with KendoReact](slug:getting_started)
-   [React OrgChart Overview](slug:overview_orgchart)
-   [API Reference of the KendoReact OrgChart](slug:api_orgchart)
-   [KendoReact Free vs. Premium](slug:getting_started_free_vs_premium)
-   [Video Courses](slug:virtualclass)
-   [Before You Start: All Things React (Telerik Blog Post)](https://www.telerik.com/blogs/all-things-react)
-   [Knowledge Base](https://www.telerik.com/kendo-react-ui/components/knowledge-base)
-   [Explore the Finance Portfolio Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/finance-application/)
-   [Explore the Coffee Warehouse Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/react-coffee-warehouse-dashboard/)
-   [Explore the GitHub Issues Grid Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/issues-grid/)
