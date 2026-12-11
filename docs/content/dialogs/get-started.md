---
title: Getting Started
description: 'Get started with the React Dialogs package by KendoReact and learn how to use the components in a React project.'
slug: get_started_dialogs
position: 1
components: ['dialog', 'window']
---

# Getting Started with the KendoReact Dialogs

This guide provides essential information about using the KendoReact Dialogs package&mdash;you will learn how to install the package and add a free Dialog to your project. The steps demonstrated in this guide are applicable to all KendoReact Dialogs.

<div data-component="StartKendoReactFreeSection"></div>

After completing this guide, you will have a free React [Dialog](slug://overview_dialog) up and running.

<demo metaUrl="dialogs/dialog/overview/func/" height="450"></demo>

## Before You Begin

To follow the steps in this guide, you need to have a React project set up. If you don't have one, you can create a new React application using Vite by running the following command in your terminal:

```sh
npm create vite@latest my-app -- --template react-ts
```

This guide requires that you have **basic knowledge of React and TypeScript**, and that you have already created [**a blank React project**](https://www.telerik.com/kendo-react-ui/components/getting-started).

> tip You can accelerate your Dialogs journey with the [KendoReact Agentic UI Generator](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/getting-started) and the [Component Assistant prompts](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/prompt-library#component-assistant).

## Install the Component

The KendoReact Dialogs package is distributed via [npm](https://www.npmjs.com/package/@progress/kendo-react-dialogs) and can be installed using the npm package manager.

To install the Dialogs package along with its [dependencies](#kendoreact-dialogs-dependencies) and Kendo theme, run the following command in the root folder of your React project:

```sh
npm i @progress/kendo-react-dialogs @progress/kendo-theme-meridian
```

Import the CSS file from the package in `src/App.tsx`. Add this import before your existing `App.css` import:

```jsx
import '@progress/kendo-theme-meridian/dist/all.css';
```

With this import in place, you already have professionally designed styling applied to your app out-of-box. You can also try any of the other available [Kendo UI Themes](https://www.telerik.com/design-system/docs/themes/get-started/introduction/#available-themes).

> tip Are you looking for guidance around how to create visually appealing and consistent user interfaces with Telerik UI components? Check out the [Progress Design System](https://www.telerik.com/design-system/docs/).

## Use the Component

Place the `import` statements in the App component file (for example: `src/App.tsx`) for your project. Note that the steps for installing and importing all Dialogs components are identical.

```tsx
import * as React from 'react';
import { Dialog, DialogActionsBar } from '@progress/kendo-react-dialogs';
import { Button } from '@progress/kendo-react-buttons';
```

1.  After installing the Dialogs package and importing the components, add the Dialog's tags to the App component file of your React project (for example, `src/App.tsx`).

    ```tsx
    {visible && (
        <Dialog title={'Please confirm'} onClose={toggleDialog}>
            <p style={{ margin: '25px', textAlign: 'center' }}>Are you sure you want to continue?</p>
            <DialogActionsBar>
                <Button onClick={toggleDialog}>No</Button>
                <Button onClick={toggleDialog}>Yes</Button>
            </DialogActionsBar>
        </Dialog>
    )}
    ```

1.  Create a state variable to control when the Dialog is open or closed.

    ```tsx
    const [visible, setVisible] = React.useState<boolean>(true);
    ```

1.  Add a button that will open the Dialog.

    ```tsx
    <Button type="button" onClick={toggleDialog} id="open-dialog">
        Open Dialog
    </Button>
    ```

1.  Create a function that will toggle the Dialog visibility.

    ```tsx
    const toggleDialog = () => {
        setVisible(!visible);
    };
    ```

1.  Build and run the application by typing the following command in the root folder of your project:

    ```sh
    npm run dev
    ```

1.  Navigate to <http://localhost:5173> to see the KendoReact Dialog component on the page.

## KendoReact Dialogs Dependencies

The Dialogs package requires you to install the following [peer dependencies](https://nodejs.org/en/blog/npm/peer-dependencies/) in your application:

| Package Name                  | Description                                                                                                 |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------- |
| react 18.0.0\*                | Contains the functionality necessary to define React components.                                            |
| react-dom                     | Contains the React renderer for the web.                                                                    |
| @progress/kendo-licensing     | Contains the internal infrastructure related to licensing.                                                  |
| @progress/kendo-react-buttons | Contains the KendoReact Buttons components.                                                                 |
| @progress/kendo-react-common  | Contains common utilities that enhance the performance and functionalities of the KendoReact UI components. |
| @progress/kendo-react-intl    | Contains the KendoReact Internationalization package.                                                      |
| @progress/kendo-svg-icons     | Contains the KendoReact SVG icons.                                                                          |

## Next Steps

Now try to add another component from the Dialogs package yourself. The procedures for [installing](#install-the-component), [importing](#use-the-component), and [using](#use-the-component) the Dialogs components are identical for all components in the package.

The Dialogs package provides the following components:

-   [Dialog](slug://overview_dialog)
-   [Window](slug://overview_window)

## Learning Resources

-   [Getting Started with KendoReact](slug:getting_started)
-   [KendoReact Dialogs Overview](slug:overview_dialogs)
-   [API Reference of the KendoReact Dialogs](slug:api_dialogs)
-   [KendoReact Free vs. Premium](slug:getting_started_free_vs_premium)
-   [Video Courses](slug:virtualclass)
-   [Before You Start: All Things React (Telerik Blog Post)](https://www.telerik.com/blogs/all-things-react)
-   [Knowledge Base](https://www.telerik.com/kendo-react-ui/components/knowledge-base)
-   [Explore the Finance Portfolio Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/finance-application/)
-   [Explore the Coffee Warehouse Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/react-coffee-warehouse-dashboard/)
-   [Explore the GitHub Issues Grid Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/issues-grid/)
