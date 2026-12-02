---
title: Getting Started
description: 'Get started with the KendoReact Notification package and learn how to use the Notification component in React projects.'
components: ['notification']
slug: get_started_notification
position: 1
---

# Getting Started with the KendoReact Notification

This guide provides essential information about using the KendoReact Notification package&mdash;you will learn how to install the package, add Notifications to your project, and style the components.

<div data-component="StartKendoReactFreeSection"></div>

After completing this guide, you will have a free React [Notification](slug://overview_notification) up and running.

<demo metaUrl="notification/get-started/func/" height="220"></demo>

## Before You Begin

To follow the steps in this guide, you need to have a React project set up. If you don't have one, you can create a new React application using Vite by running the following command in your terminal:

```sh
npm create vite@latest my-app -- --template react-ts
```

This guide requires that you have **basic knowledge of React and TypeScript**, and that you have already created [**a blank React project**](https://www.telerik.com/kendo-react-ui/components/getting-started).

> tip You can accelerate your Notification journey with the [KendoReact Agentic UI Generator](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/getting-started) and the [Component Assistant prompts](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/prompt-library#component-assistant).

## Install the Component

The KendoReact Notification package is distributed via [npm](https://www.npmjs.com/package/@progress/kendo-react-notification) and can be installed using the npm package manager.

To install the Notification package along with its [dependencies](#kendoreact-notification-dependencies) and Kendo theme, run the following command in the root folder of your React project:

```sh
npm i @progress/kendo-react-notification @progress/kendo-theme-meridian
```

Install the Animation and Buttons packages used by this example:

```sh
npm i @progress/kendo-react-animation @progress/kendo-react-buttons
```

Import the CSS file from the package in `src/App.tsx`. Add this import before your existing `App.css` import:

```jsx
import '@progress/kendo-theme-meridian/dist/all.css';
```

With this import in place, you already have professionally designed styling applied to your app out-of-box. You can also try any of the other available [Kendo UI Themes](https://www.telerik.com/design-system/docs/themes/get-started/introduction/#available-themes).

> tip Are you looking for guidance around how to create visually appealing and consistent user interfaces with Telerik UI components? Check out the [Progress Design System](https://www.telerik.com/design-system/docs/).

## Use the Component

After installing the Notification npm package, import the Notification and NotificationGroup components in the React App.

Place the `import` statements in the App component file (for example: `src/App.tsx`) for your project.

```tsx
import * as React from 'react';
import { Fade } from '@progress/kendo-react-animation';
import { Button } from '@progress/kendo-react-buttons';
import { Notification, NotificationGroup } from '@progress/kendo-react-notification';
```

1. Inside your App component, set a state variable that will determine if the Notification will be visible.

    ```tsx
    const [success, setSuccess] = React.useState(false);
    ```

1. Set a function that will show the Notification on a button click.

    ```tsx
    const onToggle = () => setSuccess(true);
    ```

1. Add the component's markup to the `src/App.tsx` file in your project. You will render the Notification component based on the `success` value. You wrap the entire Notification component inside the `Fade` component to animate it.

    ```tsx
    return (
        <>
            <Button type="button" onClick={onToggle}>Save data</Button>
            <NotificationGroup
                style={{
                    right: 0,
                    bottom: 0,
                    alignItems: 'flex-start',
                    flexWrap: 'wrap-reverse'
                }}
            >
                <Fade>
                    {success && (
                        <Notification type={{ style: 'success', icon: true }} closable={true} onClose={() => setSuccess(false)}>
                            <span>Your data has been saved.</span>
                        </Notification>
                    )}
                </Fade>
            </NotificationGroup>
        </>
    );
    ```

1. Run the application from the root folder of your project:

    ```sh
    npm run dev
    ```

1. Navigate to <http://localhost:5173> to see the KendoReact Notification component on the page.

## KendoReact Notification Dependencies

The Notification package requires you to install the following [peer dependencies](https://nodejs.org/en/blog/npm/peer-dependencies/) in your application:

| Package Name                 | Description                                                                                                 |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------- |
| react 18.0.0\*               | Contains the functionality necessary to define React components.                                            |
| react-dom                    | Contains the React renderer for the web.                                                                    |
| @progress/kendo-licensing    | Contains the internal infrastructure related to licensing.                                                  |
| @progress/kendo-svg-icons    | Contains the KendoReact SVG                                                                                 |
| @progress/kendo-react-common | Contains common utilities that enhance the performance and functionalities of the KendoReact UI components. |

## Next Steps

- [Animations](slug:animations_notification)
- [Notification Types](slug:types_notification)
- [Aligning and Positioning](slug:positioning_notification)

## Learning Resources

- [Getting Started with KendoReact](slug:getting_started)
- [React Notification Overview](slug:overview_notification)
- [API Reference of the KendoReact Notification](slug:api_notification)
- [KendoReact Free vs. Premium](slug:getting_started_free_vs_premium)
- [Video Courses](slug:virtualclass)
- [Before You Start: All Things React (Telerik Blog Post)](https://www.telerik.com/blogs/all-things-react)
- [Knowledge Base](https://www.telerik.com/kendo-react-ui/components/knowledge-base)
- [Explore the Finance Portfolio Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/finance-application/)
- [Explore the Coffee Warehouse Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/react-coffee-warehouse-dashboard/)
- [Explore the GitHub Issues Grid Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/issues-grid/)
