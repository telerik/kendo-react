---
title: Getting Started
description: 'Get started with the KendoReact Gantt package and learn how to use the Gantt component in React projects.'
components: ['gantt']
slug: get_started_gantt
position: 1
---

# Getting Started with the KendoReact Gantt

This guide provides essential information about using the KendoReact Gantt package&mdash;you will learn how to install the Gantt package, add a Gantt component to your project, style the component, and activate your license.

<div data-component="StartKendoReactFreeSection"></div>

After completing this guide, you will be able to reproduce the following example.

<demo metaUrl="gantt/get-started/func/" height="680"></demo>

## Before You Begin

To follow the steps in this guide, you need to have a React project set up. If you don't have one, you can create a new React application using Vite by running the following command in your terminal:

```sh
npm create vite@latest my-app -- --template react-ts
```

This guide requires that you have **basic knowledge of React and TypeScript**, and that you have already created [**a blank React project**](https://www.telerik.com/kendo-react-ui/components/getting-started).

> tip You can accelerate your Gantt journey with the [KendoReact Agentic UI Generator](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/getting-started) and the [Component Assistant prompts](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/prompt-library#component-assistant).

## Install the Component

The KendoReact Gantt package is distributed via [npm](https://www.npmjs.com/package/@progress/kendo-react-gantt) and can be installed using the npm package manager.

To install the Gantt package along with its [dependencies](#kendoreact-gantt-dependencies) and Kendo theme, run the following command in the root folder of your React project:

```sh
npm i @progress/kendo-react-gantt @progress/kendo-theme-meridian
```

Import the CSS file from the package in `src/App.tsx`. Add this import before your existing `App.css` import:

```jsx
import '@progress/kendo-theme-meridian/dist/all.css';
```

To style the Gantt, use the [Meridian theme](https://www.telerik.com/design-system/docs/themes/kendo-themes/meridian/), which is one of the [themes](slug:themesandstyles) for KendoReact.

> tip Are you looking for guidance around how to create visually appealing and consistent user interfaces with Telerik UI components? Check out the [Progress Design System](https://www.telerik.com/design-system/docs/).

## Use the Component

After installing the package, import the Gantt component in the React App. To use the Gantt views, also import the GanttDayView, GanttWeekView, and GanttMonthView components. To add some sample data to the Gantt, import the `simpleTasks` array from the example above.

Copy `shared-gt-simpleData.ts` from the embedded example into `src/simpleData.ts`. In the App component file of your React project (`src/App.tsx`), add the imports.

```tsx
import * as React from 'react';
import {
    Gantt,
    GanttWeekView,
    GanttMonthView,
    GanttDayView,
    GanttTextFilter,
    type GanttTaskModelFields,
    type GanttDependencyModelFields
} from '@progress/kendo-react-gantt';
import { simpleDependencies, simpleTasks } from './simpleData';
```

Define the Gantt dimensions and initialize the data in the `App` component:

```tsx
const ganttStyle = { height: 500, width: '100%' };
const [taskData] = React.useState(simpleTasks);
const [dependencyData] = React.useState(simpleDependencies);
```

1. Map the task model fields based on the data inside the `simpleTasks` array.

    ```tsx
    const taskModelFields: GanttTaskModelFields = {
        id: 'id',
        start: 'start',
        end: 'end',
        title: 'title',
        percentComplete: 'completionRatio',
        isRollup: 'isRollup',
        isExpanded: 'isExpanded',
        isInEdit: 'isInEdit',
        children: 'subtasks'
    };
    ```

1. Add the columns that correspond to the `simpleTasks` array.

    ```tsx
    const columns = [
        {
            field: taskModelFields.id,
            title: 'id',
            width: 70
        },
        {
            field: taskModelFields.title,
            title: 'Title',
            width: 200,
            expandable: true,
            filter: GanttTextFilter
        },
        {
            field: taskModelFields.start,
            title: 'Start',
            width: 120,
            format: '{0:MM/dd/yyyy}'
        },
        {
            field: taskModelFields.end,
            title: 'End',
            width: 120,
            format: '{0:MM/dd/yyyy}'
        }
    ];
    ```

1. Map the dependency model fields based on the `simpleDependencies` array.

    ```tsx
    const dependencyModelFields: GanttDependencyModelFields = {
        id: 'id',
        fromId: 'fromId',
        toId: 'toId',
        type: 'type'
    };
    ```

1. After installing the Gantt package and importing the component, add the Gantt tags to the App component file of your React project (`src/App.tsx`). Then add the Gantt views.

    ```tsx
    return (
        <Gantt
            style={ganttStyle}
            taskData={taskData}
            taskModelFields={taskModelFields}
            dependencyData={dependencyData}
            dependencyModelFields={dependencyModelFields}
            columns={columns}
        >
            <GanttDayView />
            <GanttWeekView />
            <GanttMonthView />
        </Gantt>
    );
    ```

1. Build and run the application by typing the following command in the root folder of your project:

    ```sh
    npm run dev
    ```

1. Navigate to <http://localhost:5173> to see the KendoReact Gantt component on the page.

## KendoReact Gantt Dependencies

The Gantt package requires you to install the following [peer dependencies](https://nodejs.org/en/blog/npm/peer-dependencies/) in your application:

| Package Name                     | Description                                                                                                                                                                 |
| -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| react 18.0.0\*                   | Contains the functionality necessary to define React components.                                                                                                            |
| react-dom                        | Contains the React renderer for the web.                                                                                                                                    |
| @progress/kendo-licensing        | Contains the internal infrastructure related to licensing.                                                                                                                  |
| @progress/kendo-drawing          | Contains the Drawing library, which provides interactive vector graphics.                                                                                                   |
| @progress/kendo-data-query       | Applies sorting, filtering, grouping, and aggregate data operations.                                                                                                        |
| @progress/kendo-date-math        | Contains the logic for working with dates and timezones.                                                                                                                    |
| @progress/kendo-react-common     | Contains common utilities for the KendoReact UI components.                                                                                                                |
| @progress/kendo-react-grid       | Contains the KendoReact Grid component.                                                                                                                                     |
| @progress/kendo-react-data-tools | Delivers components required to manage and control the data in the application.                                                                                             |
| @progress/kendo-react-dateinputs | Contains the KendoReact Date Inputs components that are used to select the date and time for an appointment.                                                                |
| @progress/kendo-react-dialogs    | Contains the KendoReact Dialogs components.                                                                                                                                 |
| @progress/kendo-react-dropdowns  | Contains the KendoReact Dropdowns, which allows users to choose from a predefined list of options.                                                                          |
| @progress/kendo-react-inputs     | Contains the KendoReact Inputs, which the input of data, based on a specific and predefined format.                                                                         |
| @progress/kendo-react-form       | Contains the KendoReact Form component.                                                                                                                                     |
| @progress/kendo-react-labels     | Contains the KendoReact Labels components.                                                                                                                                  |
| @progress/kendo-react-intl       | Contains the KendoReact Internationalization package that applies the desired cultures by providing services and pipes for the parsing and formatting of dates and numbers. |
| @progress/kendo-react-buttons    | Contains the KendoReact Buttons library, which provides buttons.                                                                                                            |
| @progress/kendo-react-treelist   | Contains the KendoReact TreeList, which renders the left side of the component that contains the columns.                                                                   |
| @progress/kendo-svg-icons        | Contains the KendoReact SVG icons.                                                                                                                                          |

## Activating Your License Key

**Important**: The KendoReact Gantt is a premium component that requires a license key file to be installed in your project:

-   **Trial usage**: [Start a free trial](https://www.telerik.com/try/kendo-react-ui) and download a trial license key file
-   **Commercial usage**: [Purchase a license](https://www.telerik.com/kendo-react-ui/pricing) and download a commercial license key file

Without a valid license key file, the component will display licensing warnings and watermarks.

Follow the instructions on the KendoReact [My License page](slug:my_license) to download and install your license key file. You can skip this step if your application already contains a KendoReact license file.

## Next Steps

-   [Sorting]({% slug sorting_gantt %})
-   [Filtering]({% slug filtering_gantt %})
-   [Task types]({% slug task_types_gantt %})
-   [Dependency types]({% slug dependency_types_gantt %})
-   [Row resize]({% slug row_size_gantt %})
-   [Flat Data]({% slug flat_data_gantt %})
-   [Slots customization]({% slug slots_gantt %})
-   [Timezones]({% slug timezones_gantt %})
-   [Globalization]({% slug globalization_gantt %})

## Learning Resources

-   [Getting Started with KendoReact](slug:getting_started)
-   [React Gantt Overview](slug:overview_gantt)
-   [API Reference of the KendoReact Gantt](slug:api_gantt)
-   [KendoReact Free vs. Premium](slug:getting_started_free_vs_premium)
-   [Video Courses](slug:virtualclass)
-   [Before You Start: All Things React (Telerik Blog Post)](https://www.telerik.com/blogs/all-things-react)
-   [Knowledge Base](https://www.telerik.com/kendo-react-ui/components/knowledge-base)
-   [Explore the Finance Portfolio Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/finance-application/)
-   [Explore the Coffee Warehouse Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/react-coffee-warehouse-dashboard/)
-   [Explore the GitHub Issues Grid Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/issues-grid/)
