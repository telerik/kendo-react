---
title: Getting Started
description: 'Learn how to use the KendoReact PivotGrid in your next React project by following a detailed step-by-step tutorial.'
components: ['pivotgrid']
slug: getstarted_pivotgrid
position: 1
---

# Getting Started with the KendoReact PivotGrid

This guide provides essential information about using the KendoReact PivotGrid. You will learn how to install the package, add a PivotGrid component to your project, style the component, and activate your license.

<div data-component="StartKendoReactFreeSection"></div>

After completing this guide, you will be able to reproduce the following example.

<demo metaUrl="pivotgrid/get-started/func/" height="880"></demo>

## Before You Begin

To follow the steps in this guide, you need to have a React project set up. If you don't have one, you can create a new React application using Vite by running the following command in your terminal:

```sh
npm create vite@latest my-app -- --template react-ts
```

This guide requires that you have **basic knowledge of React and TypeScript**, and that you have already created [**a blank React project**](https://www.telerik.com/kendo-react-ui/components/getting-started).

> tip You can accelerate your PivotGrid journey with the [KendoReact Agentic UI Generator](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/getting-started) and the [Component Assistant prompts](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/prompt-library#component-assistant).

## Install the Component

The KendoReact PivotGrid package is distributed via [npm](https://www.npmjs.com/package/@progress/kendo-react-pivotgrid) and can be installed using the npm package manager.

To install the PivotGrid package along with its [dependencies](#kendoreact-pivotgrid-dependencies) and Kendo theme, run the following command in the root folder of your React project:

```sh
npm i @progress/kendo-react-pivotgrid @progress/kendo-theme-meridian
```

Import the CSS file from the package in `src/App.tsx`. Add this import before your existing `App.css` import:

```jsx
import '@progress/kendo-theme-meridian/dist/all.css';
```

> tip Are you looking for guidance around how to create visually appealing and consistent user interfaces with Telerik UI components? Check out the [Progress Design System](https://www.telerik.com/design-system/docs/).

## Use the Component

After installing the package, import the PivotGrid component in the React App.

In the `src/App.tsx` file of your React project, import `PivotGrid`, `PivotGridContainer`, `PivotGridColumn`, `PivotOLAPService`, and the related types from the PivotGrid package. The `PivotGridAxis` type describes a single column, row, or measure axis.

```tsx
import * as React from 'react';
import {
    PivotGrid,
    PivotGridContainer,
    PivotGridColumn,
    PivotOLAPService,
    type PivotGridAxis,
    type PivotGridColumnProps,
    type PivotGridColumnHandle
} from '@progress/kendo-react-pivotgrid';
```

1. Define the `defaultColumnAxes`, `defaultRowAxes` and the `defaultMeasureAxes`.

    ```tsx
    const defaultColumnAxes: PivotGridAxis[] = [
        { name: ['[Date].[Calendar]'], expand: true },
        { name: ['[Product].[Category]'] }
    ];
    const defaultRowAxes: PivotGridAxis[] = [{ name: ['[Geography].[City]'] }];
    const defaultMeasureAxes: PivotGridAxis[] = [{ name: ['[Measures].[Reseller Freight Cost]'] }];
    ```

1. Define the `catalog`, `cube`, and `url`.

    ```jsx
    const catalog = 'Adventure Works DW 2008R2';
    const cube = 'Adventure Works';
    const url = 'https://demos.telerik.com/service/v2/olap/msmdpump.dll';
    ```

1. Define the custom column used by this example in `src/App.tsx`.

    ```tsx
    const WideColumn = React.forwardRef<PivotGridColumnHandle, PivotGridColumnProps>((props, ref) => (
        <PivotGridColumn {...props} ref={ref} style={{ width: 200 }} />
    ));
    ```

1. Add the component's markup to the `src/App.tsx` file in your project and set the desired properties.

    ```tsx
    const App = () => (
        <PivotOLAPService
            catalog={catalog}
            cube={cube}
            url={url}
            defaultRowAxes={defaultRowAxes}
            defaultColumnAxes={defaultColumnAxes}
            defaultMeasureAxes={defaultMeasureAxes}
        >
            {({ pivotProps }) => (
                <PivotGridContainer>
                    <PivotGrid {...pivotProps} style={{ height: 700 }} column={WideColumn} />
                </PivotGridContainer>
            )}
        </PivotOLAPService>
    );

    export default App;
    ```

1. Build and run the application by typing the following command in the root folder of your project:

    ```sh
    npm run dev
    ```

1. Navigate to <http://localhost:5173> to see the KendoReact PivotGrid component on the page.

## KendoReact PivotGrid Dependencies

The PivotGrid package requires you to install the following [peer dependencies](https://nodejs.org/en/blog/npm/peer-dependencies/) in your application:

| Package Name                     | Description                                                                                                                                                                 |
| -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| react 18.0.0\*                   | Contains the functionality necessary to define React components.                                                                                                            |
| react-dom                        | Contains the React renderer for the web.                                                                                                                                    |
| @progress/kendo-data-query       | Contains the KendoReact data query helpers.                                                                                                                                 |
| @progress/kendo-react-intl       | Contains the KendoReact Internationalization package that applies the desired cultures by providing services and pipes for the parsing and formatting of dates and numbers. |
| @progress/kendo-react-buttons    | Contains the KendoReact Buttons components.                                                                                                                                 |
| @progress/kendo-react-treeview   | Contains the KendoReact Treeview components.                                                                                                                                |
| @progress/kendo-react-form       | Contains the KendoReact Form components.                                                                                                                                    |
| @progress/kendo-react-indicators | Contains the KendoReact Indicator components.                                                                                                                               |
| @progress/kendo-react-labels     | Contains the KendoReact Labels components.                                                                                                                                  |
| @progress/kendo-svg-icons        | Contains the KendoReact SVG icons.                                                                                                                                          |
| @progress/kendo-licensing | Contains the internal infrastructure related to licensing. |
| @progress/kendo-pivotgrid-common | Contains shared PivotGrid utilities. |
| @progress/kendo-react-common | Contains common utilities for the KendoReact UI components. |
| @progress/kendo-react-data-tools | Contains components for managing application data. |

## Activating Your License Key

**Important**: The KendoReact PivotGrid is a premium component that requires a license key file to be installed in your project:

-   **Trial usage**: [Start a free trial](https://www.telerik.com/try/kendo-react-ui) and download a trial license key file
-   **Commercial usage**: [Purchase a license](https://www.telerik.com/kendo-react-ui/pricing) and download a commercial license key file

Without a valid license key file, the component will display licensing warnings and watermarks.

Follow the instructions on the KendoReact [My License page](slug:my_license) to download and install your license key file. You can skip this step if your application already contains a KendoReact license file.

## Next Steps

-   [Configurator]({% slug configurator_pivotgrid %})
-   [Filtering]({% slug filtering_pivotgrid %})
-   [Sorting]({% slug sorting_pivotgrid %})
-   [FAQ]({% slug faq_pivotgrid %})

## Learning Resources

-   [Getting Started with KendoReact](slug:getting_started)
-   [React PivotGrid Overview](slug:overview_pivotgrid)
-   [API Reference of the KendoReact PivotGrid](slug:api_pivotgrid)
-   [KendoReact Free vs. Premium](slug:getting_started_free_vs_premium)
-   [Video Courses](slug:virtualclass)
-   [Before You Start: All Things React (Telerik Blog Post)](https://www.telerik.com/blogs/all-things-react)
-   [Knowledge Base](https://www.telerik.com/kendo-react-ui/components/knowledge-base)
-   [Explore the Finance Portfolio Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/finance-application/)
-   [Explore the Coffee Warehouse Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/react-coffee-warehouse-dashboard/)
-   [Explore the GitHub Issues Grid Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/issues-grid/)
