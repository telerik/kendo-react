---
title: Getting Started
description: 'Get an overview of the features the KendoReact TaskBoard delivers and use the component in React projects.'
components: ['taskboard']
slug: getstarted_taskboard
position: 1
---

# Getting Started with the KendoReact TaskBoard

This guide provides essential information about using the KendoReact TaskBoard package. You will learn how to install the TaskBoard package, add a TaskBoard component to your project, style the component, and activate your license.

<div data-component="StartKendoReactFreeSection"></div>

After completing this guide, you will be able to reproduce the following example.

<demo metaUrl="taskboard/get-started/func/" height="880"></demo>

## Before You Begin

To follow the steps in this guide, you need to have a React project set up. If you don't have one, you can create a new React application using Vite by running the following command in your terminal:

```sh
npm create vite@latest my-app -- --template react-ts
```

This guide requires that you have **basic knowledge of React and TypeScript**, and that you have already created [**a blank React project**](https://www.telerik.com/kendo-react-ui/components/getting-started).

> tip You can accelerate your TaskBoard journey with the [KendoReact Agentic UI Generator](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/getting-started) and the [Component Assistant prompts](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/prompt-library#component-assistant).

## Install the Component

The KendoReact TaskBoard package is distributed via [npm](https://www.npmjs.com/package/@progress/kendo-react-taskboard) and can be installed using the npm package manager.

To install the TaskBoard package along with its [dependencies](#kendoreact-taskboard-dependencies) and Kendo theme, run the following command in the root folder of your React project:

```sh
npm i @progress/kendo-react-taskboard @progress/kendo-theme-meridian
```

Import the CSS file from the package in `src/App.tsx`. Add this import before your existing `App.css` import:

```jsx
import '@progress/kendo-theme-meridian/dist/all.css';
```

> tip Are you looking for guidance around how to create visually appealing and consistent user interfaces with Telerik UI components? Check out the [Progress Design System](https://www.telerik.com/design-system/docs/).

## Use the Component

After installing the package, import the TaskBoard component in the React App.

Copy `cards.ts`, `card.tsx`, and `column.tsx` from the demo above into your project's `src` folder. These files supply the data and custom rendering used by the example. In `src/App.tsx`, import the TaskBoard and these supporting files:

```tsx
import * as React from 'react';
import {
    TaskBoard,
    type TaskBoardChangeEvent,
    type TaskBoardColumnModel,
    type TaskBoardTaskModel
} from '@progress/kendo-react-taskboard';
import { Column } from './column';
import { Card } from './card';
import { cards } from './cards';
```

1. Define the taskboard columns and tasks:

    ```jsx-no-run
       const tasks = cards.map((c) => ({
          id: c.id,
          title: c.title,
          description: c.description,
          status: c.status,
          priority: c.priority,
       }));

       const columns = [{
          id: 1,
          title: 'To-Do',
          status: 'todo',
       }, {
          id: 2,
          title: 'In Progress',
          status: 'inProgress',
       }, {
          id: 3,
          title: 'Done',
          status: 'done',
       }];

       const priorities = [{
          priority: 'Low Priority',
          color: 'green',
       }, {
          priority: 'High Priority',
          color: 'blue',
       }, {
          priority: 'Urgent',
          color: 'orange',
       }];
    ```

1. In `src/App.tsx`, create the `App` component with state for the tasks and columns, and handle changes:

    ```tsx
    const App = () => {
        const [taskData, setTaskData] = React.useState<TaskBoardTaskModel[]>(tasks);
        const [columnsData, setColumnsData] = React.useState<TaskBoardColumnModel[]>(columns);

        const onChangeHandler = (event: TaskBoardChangeEvent) => {
            if (event.type === 'column') {
                setColumnsData(event.data as TaskBoardColumnModel[]);
            } else {
                if (event.item && event.item.id === undefined) {
                    event.item.id = event.data.length + 1;
                }
                setTaskData(event.data as TaskBoardTaskModel[]);
            }
        };

        return (
            <TaskBoard
                columnData={columnsData}
                taskData={taskData}
                priorities={priorities}
                onChange={onChangeHandler}
                column={Column}
                card={Card}
                style={{ height: '700px' }}
                tabIndex={0}
            />
        );
    };

    export default App;
    ```

1. Build and run the application by typing the following command in the root folder of your project:

    ```sh
    npm run dev
    ```

1. Navigate to <http://localhost:5173> to see the KendoReact TaskBoard component on the page.

## KendoReact TaskBoard Dependencies

The TaskBoard package requires you to install the following [peer dependencies](https://nodejs.org/en/blog/npm/peer-dependencies/) in your application:

| Package Name                     | Description                                                                                                                                                                 |
| -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| react 18.0.0\*                   | Contains the functionality necessary to define React components.                                                                                                            |
| react-dom                        | Contains the React renderer for the web.                                                                                                                                    |
| @progress/kendo-licensing        | Contains the internal infrastructure related to licensing.                                                                                                                  |
| @progress/kendo-data-query       | Applies sorting, filtering, grouping, and aggregate data operations.                                                                                                        |
| @progress/kendo-react-buttons    | Contains the KendoReact Buttons components                                                                                                                                  |
| @progress/kendo-react-dialogs    | Contains the KendoReact Dialogs components.                                                                                                                                 |
| @progress/kendo-react-dropdowns  | Contains the KendoReact Dropdowns components.                                                                                                                               |
| @progress/kendo-react-form       | Contains the KendoReact Form components.                                                                                                                                    |
| @progress/kendo-react-indicators | Contains the KendoReact Indicator components.                                                                                                                               |
| @progress/kendo-react-inputs     | Contains the KendoReact Inputs, which the input of data, based on a specific and predefined format.                                                                         |
| @progress/kendo-react-intl       | Contains the KendoReact Internationalization package that applies the desired cultures by providing services and pipes for the parsing and formatting of dates and numbers. |
| @progress/kendo-react-labels     | Contains the KendoReact Labels components.                                                                                                                                  |
| @progress/kendo-react-layout     | Contains the KendoReact Layout components.                                                                                                                                  |
| @progress/kendo-react-popup      | Contains positioning logic for the Popover component                                                                                                                        |
| @progress/kendo-svg-icons        | Contains the KendoReact SVG icons.                                                                                                                                          |
| @progress/kendo-react-common | Contains common utilities for the KendoReact UI components. |

## Activating Your License Key

**Important**: The KendoReact TaskBoard is a premium component that requires a license key file to be installed in your project:

-   **Trial usage**: [Start a free trial](https://www.telerik.com/try/kendo-react-ui) and download a trial license key file
-   **Commercial usage**: [Purchase a license](https://www.telerik.com/kendo-react-ui/pricing) and download a commercial license key file

Without a valid license key file, the component will display licensing warnings and watermarks.

Follow the instructions on the KendoReact [My License page](slug:my_license) to download and install your license key file. You can skip this step if your application already contains a KendoReact license file.

## Next Steps

-   [Globalization]({% slug globalization_taskboard %})
-   [Editing]({% slug editing_taskboard %})
-   [Filtering]({% slug filtering_taskboard %})
-   [Custom Rendering]({% slug custom_taskboard %})

## Learning Resources

-   [Getting Started with KendoReact](slug:getting_started)
-   [React TaskBoard Overview](slug:overview_taskboard)
-   [API Reference of the KendoReact TaskBoard](slug:api_taskboard)
-   [KendoReact Free vs. Premium](slug:getting_started_free_vs_premium)
-   [Video Courses](slug:virtualclass)
-   [Before You Start: All Things React (Telerik Blog Post)](https://www.telerik.com/blogs/all-things-react)
-   [Knowledge Base](https://www.telerik.com/kendo-react-ui/components/knowledge-base)
-   [Explore the Finance Portfolio Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/finance-application/)
-   [Explore the Coffee Warehouse Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/react-coffee-warehouse-dashboard/)
-   [Explore the GitHub Issues Grid Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/issues-grid/)
