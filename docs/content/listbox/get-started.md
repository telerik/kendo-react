---
title: Getting Started
description: 'Get started with the KendoReact ListBox package and learn how to use the ListBox component in React projects.'
components: ['listbox']
slug: get_started_listbox
position: 10
---

# Getting Started with the KendoReact ListBox

This guide provides essential information about using the KendoReact ListBox package&mdash;you will learn how to install the ListBox package and add a free React ListBox component to your project.

<div data-component="StartKendoReactFreeSection"></div>

After completing this guide, you will have a free React [ListBox](slug://overview_listbox) up and running.

<demo metaUrl="listbox/get-started/func/" height="610"></demo>

## Before You Begin

To follow the steps in this guide, you need to have a React project set up. If you don't have one, you can create a new React application using Vite by running the following command in your terminal:

```sh
npm create vite@latest my-app -- --template react-ts
```

This guide requires that you have **basic knowledge of React and TypeScript**, and that you have already created [**a blank React project**](https://www.telerik.com/kendo-react-ui/components/getting-started).

> tip You can accelerate your ListBox journey with the [KendoReact Agentic UI Generator](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/getting-started) and the [Component Assistant prompts](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/prompt-library#component-assistant).

## Install the Component

The KendoReact ListBox package is distributed via [npm](https://www.npmjs.com/package/@progress/kendo-react-listbox) and can be installed using the npm package manager.

To install the ListBox package along with its [dependencies](#kendoreact-listbox-dependencies) and Kendo theme, run the following command in the root folder of your React project:

```sh
npm i @progress/kendo-react-listbox @progress/kendo-theme-meridian
```

Import the CSS file from the package in `src/App.tsx`. Add this import before your existing `App.css` import:

```jsx
import '@progress/kendo-theme-meridian/dist/all.css';
```

With this import in place, you already have professionally designed styling applied to your app out-of-box. You can also try any of the other available [Kendo UI Themes](https://www.telerik.com/design-system/docs/themes/get-started/introduction/#available-themes).

> tip Are you looking for guidance around how to create visually appealing and consistent user interfaces with Telerik UI components? Check out the [Progress Design System](https://www.telerik.com/design-system/docs/).

## Use the Component

Place the `import` statements in the App component file (for example: `src/App.tsx`) for your project.

```tsx
import * as React from 'react';
import {
    ListBox,
    ListBoxToolbar,
    processListBoxData,
    type ListBoxToolbarClickEvent,
    type ListBoxItemClickEvent
} from '@progress/kendo-react-listbox';
```

1. Create `src/data.ts` with the data for the ListBox, then import it in `src/App.tsx`.

    ```tsx
    export const data = [
        { name: 'Steven White', selected: true },
        { name: 'Nancy King', selected: false },
        { name: 'Nancy Davolio', selected: false },
        { name: 'Robert Davolio', selected: false },
        { name: 'Michael Leverling', selected: false },
        { name: 'Andrew Callahan', selected: false },
        { name: 'Michael Suyama', selected: false }
    ];
    ```

    In `src/App.tsx`, add the data import:

    ```tsx
    import { data } from './data';
    ```

1. Inside your App component, create a state variable to hold the data for the two ListBox components. Add the event handlers from the following steps inside the same component, before its return statement.

    ```tsx
    type Employee = (typeof data)[number];
    const [state, setState] = React.useState<{ employees: Employee[]; developers: Employee[] }>({
        employees: data,
        developers: []
    });
    ```

1. Set the [selectedField]({% slug api_listbox_listboxprops %}#toc-selectedfield) value. That value will determine which items are selected.

    ```tsx
    const SELECTED_FIELD = 'selected';
    ```

1. Handle the [onItemClick]({% slug api_listbox_listboxprops %}#toc-onitemclick) event of the ListBox to select or deselect items.

    ```tsx
    const handleItemClick = (
        event: ListBoxItemClickEvent,
        data: 'employees' | 'developers',
        connectedData: 'employees' | 'developers'
    ) => {
        setState({
            ...state,
            [data]: state[data].map((item) => {
                if (item.name === event.dataItem.name) {
                    item[SELECTED_FIELD] = !item[SELECTED_FIELD];
                } else if (!event.nativeEvent.ctrlKey) {
                    // Without Ctrl, clicking an item clears the other selections.
                    item[SELECTED_FIELD] = false;
                }
                return item;
            }),
            // Clear the selection in the other list so tools act on one list.
            [connectedData]: state[connectedData].map((item) => {
                item[SELECTED_FIELD] = false;
                return item;
            })
        });
    };
    ```

1. Handle the [onToolClick]({% slug api_listbox_listboxtoolbarprops %}#toc-ontoolclick) event of the ListBoxToolbar to update the lists.

    ```tsx
    const handleToolBarClick = (e: ListBoxToolbarClickEvent) => {
        const result = processListBoxData(state.employees, state.developers, e.toolName || '', SELECTED_FIELD);
        setState({
            ...state,
            employees: result.listBoxOneData,
            developers: result.listBoxTwoData
        });
    };
    ```

1. Add the markup of the two components to the `src/App.tsx` file in your project.

    ```tsx
    return (
        <div className="container">
            <div className="row justify-content-center">
                <div className="col k-pr-2">
                    <h6>Employees</h6>
                    <ListBox
                        style={{ height: 400, width: '100%' }}
                        data={state.employees}
                        textField="name"
                        selectedField={SELECTED_FIELD}
                        onItemClick={(e: ListBoxItemClickEvent) => handleItemClick(e, 'employees', 'developers')}
                        toolbar={() => {
                            return (
                                <ListBoxToolbar
                                    tools={[
                                        'moveUp',
                                        'moveDown',
                                        'transferTo',
                                        'transferFrom',
                                        'transferAllTo',
                                        'transferAllFrom',
                                        'remove'
                                    ]}
                                    data={state.employees}
                                    dataConnected={state.developers}
                                    onToolClick={handleToolBarClick}
                                />
                            );
                        }}
                    />
                </div>
                <div className="col k-pl-0">
                    <h6>Developers</h6>
                    <ListBox
                        style={{ height: 400, width: '100%' }}
                        data={state.developers}
                        textField="name"
                        selectedField={SELECTED_FIELD}
                        onItemClick={(e: ListBoxItemClickEvent) => handleItemClick(e, 'developers', 'employees')}
                    />
                </div>
            </div>
        </div>
    );
    ```

1. Build and run the application by typing the following command in the root folder of your project:

    ```sh
    npm run dev
    ```

1. Navigate to <http://localhost:5173> to see the KendoReact ListBox component on the page.

## KendoReact ListBox Dependencies

The ListBox package requires you to install the following [peer dependencies](https://nodejs.org/en/blog/npm/peer-dependencies/) in your application:

| Package Name                  | Description                                                                                                                                                                 |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| react 18.0.0\*                | Contains the functionality necessary to define React components.                                                                                                            |
| react-dom                     | Contains the React renderer for the web.                                                                                                                                    |
| @progress/kendo-licensing     | Contains the internal infrastructure related to licensing.                                                                                                                  |
| @progress/kendo-react-intl    | Contains the KendoReact Internationalization package that applies the desired cultures by providing services and pipes for the parsing and formatting of dates and numbers. |
| @progress/kendo-svg-icons     | Contains the KendoReact SVG icons.                                                                                                                                          |
| @progress/kendo-react-buttons | Contains the KendoReact Buttons components.                                                                                                                                 |
| @progress/kendo-react-common  | Contains common utilities that enhance the performance and functionalities of the KendoReact UI components.                                                                 |

## Next Steps

-   [Selection](slug:selection_listbox)
-   [Drag and Drop](slug:draganddrop_listbox)
-   [Item Customization](slug:customization_listbox)
-   [Multiple Lists](slug:multiplelists_listbox)

## Learning Resources

-   [Getting Started with KendoReact](slug:getting_started)
-   [React ListBox Overview](slug:overview_listbox)
-   [API Reference of the KendoReact ListBox](slug:api_listbox)
-   [KendoReact Free vs. Premium](slug:getting_started_free_vs_premium)
-   [Video Courses](slug:virtualclass)
-   [Before You Start: All Things React (Telerik Blog Post)](https://www.telerik.com/blogs/all-things-react)
-   [Knowledge Base](https://www.telerik.com/kendo-react-ui/components/knowledge-base)
-   [Explore the Finance Portfolio Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/finance-application/)
-   [Explore the Coffee Warehouse Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/react-coffee-warehouse-dashboard/)
-   [Explore the GitHub Issues Grid Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/issues-grid/)
