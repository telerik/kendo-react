---
title: Getting Started
description: 'Get started with the KendoReact Popup package and learn how to use the Popup component in React projects.'
components: ['popup']
slug: get_started_popup
position: 1
---

# Getting Started with the KendoReact Popup

This guide provides essential information about using the KendoReact Popup package&mdash;you will learn how to install the Popup package, add a Popup component to your project, and style the component.

<CtaPanelOverview></CtaPanelOverview>

After completing this guide, you will be able to reproduce the following example.

<demo metaUrl="popup/overview/func/" height="220"></demo>

## Before You Begin

To follow the steps in this guide, you need to have a React project set up. If you don't have one, you can create a new React application using Vite by running the following command in your terminal:

```sh
npm create vite@latest my-app -- --template react-ts
```

This guide requires that you have **basic knowledge of React and TypeScript**, and that you have already created [**a blank React project**](https://www.telerik.com/kendo-react-ui/components/getting-started).

> tip You can accelerate your Popup journey with the [KendoReact Agentic UI Generator](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/getting-started) and the [Component Assistant prompts](https://www.telerik.com/kendo-react-ui/components/ai-tools/agentic-ui-generator/prompt-library#component-assistant).

## Install the Component

The KendoReact Popup package is distributed via [npm](https://www.npmjs.com/package/@progress/kendo-react-popup) and can be installed using the npm package manager.

To install the Popup package along with its [dependencies](#kendoreact-popup-dependencies) and Kendo theme, run the following command in the root folder of your React project:

```sh
npm i @progress/kendo-react-popup @progress/kendo-theme-meridian
```

Note that `kendo-react-buttons` is not a direct dependency for the Popup component. The workflow of this guide requires that you also install and use a Button component to trigger the Popup.

Install the Buttons package:

```sh
npm i @progress/kendo-react-buttons
```

Import the CSS file from the package in `src/App.tsx`. Add this import before your existing `App.css` import:

```jsx
import '@progress/kendo-theme-meridian/dist/all.css';
```

With this import in place, you already have professionally designed styling applied to your app out-of-box. You can also try any of the other available [Kendo UI Themes](https://www.telerik.com/design-system/docs/themes/get-started/introduction/#available-themes).

> tip Are you looking for guidance around how to create visually appealing and consistent user interfaces with Telerik UI components? Check out the [Progress Design System](https://www.telerik.com/design-system/docs/).

## Use the Component

After installing the Popup npm package, import the Popup and Button components. While the Button is not required for the Popup, it is needed for this tutorial.

In the App component file of your React project (for example, `src/App.tsx`), add the following code:

```tsx
import * as React from 'react';
import { Popup } from '@progress/kendo-react-popup';
import { Button, type ButtonHandle } from '@progress/kendo-react-buttons';
```

1. After installing the Popup package add a button to the App component of your React project (for example, `src/App.tsx`) that will be used as an `anchor` of the Popup. You will also use the button to open and close the Popup on click.

    ```tsx
    <Button type="button" onClick={onClick} ref={anchor}>
        {show ? 'Hide' : 'Show'}
    </Button>
    ```

1. Create a reference to the button element.

    ```tsx
    const anchor = React.useRef<ButtonHandle>(null);
    ```

1. Handle the button `onClick` event to toggle the Popup.

    ```tsx
    const onClick = () => {
        setShow(!show);
    };
    ```

1. Create a state variable to control when the Popup opens.

    ```tsx
    const [show, setShow] = React.useState(false);
    ```

1. Add the Popup markup to the `App` component's return statement.

    ```tsx
    return (
        <>
            <Button type="button" onClick={onClick} ref={anchor}>
                {show ? 'Hide' : 'Show'}
            </Button>
            <Popup
                // Anchor to the Button's DOM element, not the component instance.
                anchor={anchor.current && anchor.current.element}
                show={show}
                popupClass={'popup-content'}
            >
                Popup content.
            </Popup>
        </>
    );
    ```

1. Run the application from the root folder of your project:

    ```sh
    npm run dev
    ```

1. Navigate to <http://localhost:5173> to see the KendoReact Popup component on the page.

## KendoReact Popup Dependencies

The Popup package requires you to install the following [peer dependencies](https://nodejs.org/en/blog/npm/peer-dependencies/) in your application:

| Package Name                 | Description                                                                                                 |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------- |
| react 18.0.0\*               | Contains the functionality necessary to define React components.                                            |
| react-dom                    | Contains the React renderer for the web.                                                                    |
| @progress/kendo-licensing    | Contains the internal infrastructure related to licensing.                                                  |
| @progress/kendo-popup-common | Contains shared Popup logic.                                                                                |
| @progress/kendo-react-common | Contains common utilities that enhance the performance and functionalities of the KendoReact UI components. |

## Next Steps

- [Animations](slug:animations_popup)
- [Aligning and Positioning](slug:alignmentpositioning_popup)
- [Boundary Detection](slug:viewportboundarydetection_popup)

## Learning Resources

- [Getting Started with KendoReact](slug:getting_started)
- [React Popup Overview](slug:overview_popup)
- [API Reference of the KendoReact Popup](slug:api_popup)
- [KendoReact Free vs. Premium](slug:getting_started_free_vs_premium)
- [Video Courses](slug:virtualclass)
- [Before You Start: All Things React (Telerik Blog Post)](https://www.telerik.com/blogs/all-things-react)
- [Knowledge Base](https://www.telerik.com/kendo-react-ui/components/knowledge-base)
- [Explore the Finance Portfolio Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/finance-application/)
- [Explore the Coffee Warehouse Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/react-coffee-warehouse-dashboard/)
- [Explore the GitHub Issues Grid Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/issues-grid/)
