---
title: Getting Started
description: 'Get started with the KendoReact TreeList package and learn how to use the TreeList component in React projects.'
components: ['treelist']
slug: get_started_treelist
position: 10
---

# Getting Started with the KendoReact TreeList

This guide provides essential information about using the KendoReact TreeList package&mdash;you will learn how to install the TreeList package, add a TreeList component to your project, style the component, and activate your license.

<div data-component="StartKendoReactFreeSection"></div>

After completing this guide, you will be able to reproduce the following example.

<demo metaUrl="treelist/get-started/func/" height="240"></demo>

## Before You Begin

To follow the steps in this guide, you need to have a React project set up. If you don't have one, you can create a new React application using Vite by running the following command in your terminal:

```sh
npm create vite@latest my-app -- --template react-ts
```

This guide requires that you have **basic knowledge of React and TypeScript**, and that you have already created [**a blank React project**](https://www.telerik.com/kendo-react-ui/components/getting-started).

> tip You can accelerate your TreeList journey with the [KendoReact Agentic UI Generator](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/getting-started) and the [Component Assistant prompts](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/prompt-library#component-assistant).

## Install the Component

The KendoReact TreeList package is distributed via [npm](https://www.npmjs.com/package/@progress/kendo-react-treelist) and can be installed using the npm package manager.

To install the TreeList package along with its [dependencies](#kendoreact-treelist-dependencies) and Kendo theme, run the following command in the root folder of your React project:

```sh
npm i @progress/kendo-react-treelist @progress/kendo-theme-meridian
```

Import the CSS file from the package in `src/App.tsx`. Add this import before your existing `App.css` import:

```jsx
import '@progress/kendo-theme-meridian/dist/all.css';
```

> tip Are you looking for guidance around how to create visually appealing and consistent user interfaces with Telerik UI components? Check out the [Progress Design System](https://www.telerik.com/design-system/docs/).

## Use the Component

After installing the package, import the TreeList component in the React App.

In the `src/App.tsx` file of your React project, import the `TreeList` component from the TreeList package.

```tsx
import { TreeList, type TreeListColumnProps } from '@progress/kendo-react-treelist';
```

1. Create `src/simple-data.ts` with the data for the TreeList:

    ```ts
    const data = [
        {
            id: 1,
            name: 'Daryl Sweeney',
            title: 'Chief Executive Officer',
            expanded: true,
            employees: [
                { id: 2, name: 'Guy Wooten', title: 'Chief Technical Officer' }
            ]
        },
        { id: 32, name: 'Buffy Weber', title: 'VP, Engineering' }
    ];

    export default data;
    ```

    Import the data in `src/App.tsx`:

    ```jsx
    import data from './simple-data';
    ```

1. Create the columns for the TreeList.

    ```tsx
    const columns: TreeListColumnProps[] = [
        { field: 'name', title: 'Name', width: '250px', expandable: true },
        { field: 'title', title: 'Title' }
    ];
    ```

1. Specify the field's name, which will provide an array representation of the item subitems.

    ```ts
    const subItemsField: string = 'employees';
    ```

1. Specify the field's name, which will provide a Boolean representation of the expanded state of each item.

    ```jsx
    const expandField = 'expanded';
    ```

1. Add the component's markup to the `src/App.tsx` file in your project.

    ```jsx
    const App = () => (
        <TreeList
            style={{ maxHeight: '510px', overflow: 'auto' }}
            expandField={expandField}
            subItemsField={subItemsField}
            data={data}
            columns={columns}
        />
    );

    export default App;
    ```

1. Build and run the application by typing the following command in the root folder of your project:

    ```sh
    npm run dev
    ```

1. Navigate to <http://localhost:5173> to see the KendoReact TreeList component on the page.

## KendoReact TreeList Dependencies

The TreeList package requires you to install the following [peer dependencies](https://nodejs.org/en/blog/npm/peer-dependencies/) in your application:

| Package Name                     | Description                                                                                                                                                                 |
| -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| react 18.0.0\*                   | Contains the functionality necessary to define React components.                                                                                                            |
| react-dom                        | Contains the React renderer for the web.                                                                                                                                    |
| @progress/kendo-licensing        | Contains the internal infrastructure related to licensing.                                                                                                                  |
| @progress/kendo-react-intl       | Contains the KendoReact Internationalization package that applies the desired cultures by providing services and pipes for the parsing and formatting of dates and numbers. |
| @progress/kendo-data-query       | Applies sorting, filtering, grouping, and aggregate data operations.                                                                                                        |
| @progress/kendo-react-data-tools | Delivers components required to manage and control the data in the application.                                                                                             |
| @progress/kendo-react-dateinputs | Contains the KendoReact Date Inputs components that are used to select the date and time for an appointment.                                                                |
| @progress/kendo-react-dropdowns  | Contains the KendoReact Dropdowns, which allows users to choose from a predefined list of options.                                                                          |
| @progress/kendo-react-inputs     | Contains the KendoReact Inputs, which the input of data, based on a specific and predefined format.                                                                         |
| @progress/kendo-drawing          | Contains the Drawing library, which provides interactive vector graphics.                                                                                                   |
| @progress/kendo-date-math        | Contains the logic for working with date objects and timezones.                                                                                                             |
| @progress/kendo-svg-icons        | Contains the KendoReact SVG icons.                                                                                                                                          |
| @progress/kendo-react-common | Contains common utilities for the KendoReact UI components. |
| @progress/kendo-react-dialogs | Contains the KendoReact Dialogs components. |

## Activating Your License Key

**Important**: The KendoReact TreeList is a premium component that requires a license key file to be installed in your project:

-   **Trial usage**: [Start a free trial](https://www.telerik.com/try/kendo-react-ui) and download a trial license key file
-   **Commercial usage**: [Purchase a license](https://www.telerik.com/kendo-react-ui/pricing) and download a commercial license key file

Without a valid license key file, the component will display licensing warnings and watermarks.

Follow the instructions on the KendoReact [My License page](slug:my_license) to download and install your license key file. You can skip this step if your application already contains a KendoReact license file.

## Next Steps

-   Data operations
    -   [Editing]({% slug editing_treelist %})
    -   [Filtering]({% slug filtering_treelist %})
    -   [Paging]({% slug paging_treelist %})
    -   [Sorting]({% slug sorting_treelist %})
-   Export options
    -   [Excel export]({% slug overview_excelexport_treelist %})
    -   [PDF export]({% slug overview_pdfexport_treelist %})
-   Advanced implementations
    -   [Aggregates]({% slug aggregates_treelist %})
-   More settings
    -   [Column features]({% slug width_treelist %})
    -   [Cell features]({% slug cells_treelist %})
    -   [Virtual Scrolling]({% slug virtualscrolling_treelist %})
    -   [Rows Drag and Drop]({% slug dragdrop_treelist %})
    -   [Selection]({% slug selection_treelist %})
    -   [Flat data]({% slug flat_data_treelist %})
    -   [Globalization]({% slug globalization_treelist %})

## Learning Resources

-   [Getting Started with KendoReact](slug:getting_started)
-   [React TreeList Overview](slug:overview_treelist)
-   [API Reference of the KendoReact TreeList](slug:api_treelist)
-   [KendoReact Free vs. Premium](slug:getting_started_free_vs_premium)
-   [Video Courses](slug:virtualclass)
-   [Before You Start: All Things React (Telerik Blog Post)](https://www.telerik.com/blogs/all-things-react)
-   [Knowledge Base](https://www.telerik.com/kendo-react-ui/components/knowledge-base)
-   [Explore the Finance Portfolio Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/finance-application/)
-   [Explore the Coffee Warehouse Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/react-coffee-warehouse-dashboard/)
-   [Explore the GitHub Issues Grid Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/issues-grid/)
