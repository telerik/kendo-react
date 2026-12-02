---
title: Getting Started
description: 'Get started with the KendoReact Animation package and learn how to use the free React animation.'
components: ['animation']
slug: get_started_animation
position: 1
---

# Getting Started with the KendoReact Animation

This guide provides essential information about using the KendoReact Animation package&mdash;you will learn how to install the Animation package and add a free React Animation component to your project.

<div data-component="StartKendoReactFreeSection"></div>

After completing this guide, you will have a free React [Animation](slug://overview_animation).

{% meta height:250 %}
{% embed_file get-started/func/app.tsx preview %}
{% embed_file get-started/func/main.tsx %}
{% embed_file get-started/func/styles.css %}
{% endmeta %}

## Before You Begin

To follow this guide, you need to have a React project set up. If you don't have one, you can create a new React application using the following command:

```sh
npm create vite@latest my-app -- --template react-ts
```

This guide requires that you have **basic knowledge of React and TypeScript**, and that you have already created [**a blank React project**](slug://getting_started).

> tip You can accelerate your Animation journey with the [KendoReact Agentic UI Generator](slug:agentic_ui_generator_getting_started) and the [Component Assistant prompts](slug:agentic_ui_generator_prompt_library#component-assistant).

## Install the Component

The KendoReact Animation package is distributed via [npm](https://www.npmjs.com/package/@progress/kendo-react-animation) and can be installed using the npm package manager.

To install the Animation package along with its [dependencies](#kendoreact-animation-dependencies) and Kendo theme, run the following command in the root folder of your React project:

```sh
npm i @progress/kendo-react-animation @progress/kendo-theme-meridian
```

Import the CSS file from the package in `src/App.tsx`. Add this import before your existing `App.css` import:

```jsx
import '@progress/kendo-theme-meridian/dist/all.css';
```

With this import in place, you already have professionally designed styling applied to your app out-of-box. You can also try any of the other available [Kendo UI Themes](https://www.telerik.com/design-system/docs/themes/get-started/introduction/#available-themes).

> tip Are you looking for guidance around how to create visually appealing and consistent user interfaces with Telerik UI components? Check out the [Progress Design System](https://www.telerik.com/design-system/docs/).

## Use the Component

Place the `import` statements in the App component file (for example: `src/App.tsx`) for your project. Note that the steps for installing and importing all Animation components are identical.

```tsx
import { Reveal } from '@progress/kendo-react-animation';
import '@progress/kendo-theme-meridian/dist/all.css';
```

1. After installing the Animation package and importing the components, add the `<Reveal>` tag to the App component file of your React project (for example, `src/App.tsx`). Note that you need to wrap the animation **around** the animated component or element.

    ```tsx
    <Reveal>
        <div className="content" key={index}>
            {index}
        </div>
    </Reveal>
    ```

1. Build and run the application by typing the following command in the root folder of your project:

    ```sh
    npm run dev
    ```

1. Navigate to <http://localhost:5173> to see the KendoReact Reveal component on the page.

## KendoReact Animation Dependencies

The Animation package requires you to install the following [peer dependencies](https://nodejs.org/en/blog/npm/peer-dependencies/) in your application:

| Package Name                 | Description                                                                                                 |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------- |
| react 18.0.0\*               | Contains the functionality necessary to define React components.                                            |
| react-dom                    | Contains the React renderer for the web.                                                                    |
| react-transition-group       | Contains components for managing component states over time, specifically designed with animation in mind.  |
| @progress/kendo-licensing    | Contains the internal infrastructure related to licensing.                                                  |
| @progress/kendo-svg-icons    | Contains the KendoReact SVG icons.                                                                          |
| @progress/kendo-react-common | Contains common utilities that enhance the performance and functionalities of the KendoReact UI components. |

## Next Steps

-   [Animation Types](slug:animationtypes_animation)
-   [Direction of the Animations](slug:direction_animation)
-   [Duration of the Animations](slug:duration_animation)
-   [Life-Cycle Hooks](slug:lifecyclehooks_animation)
-   [Stacked Animations](slug:stacked_animation)
-   [Disabled Animations](slug:disabledstate_animation)
-   [Customizing the Animations](slug:customizing_animation)
-   [Appearance of the Animations](slug:appearance_animation)
-   [API Reference of the Animation](slug:api_animation)

## Learning Resources

-   [Virtual Classroom (Introductory Course Available to Trial and Commercial License Holders)](https://learn.telerik.com/learn/course/external/view/elearning/14/kendoreact)
-   [Explore the Finance Portfolio Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/finance-application/)
-   [Explore the Coffee Warehouse Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/react-coffee-warehouse-dashboard/)
-   [Explore the GitHub Issues Grid Sample Application](https://www.telerik.com/kendo-react-ui/components/sample-applications/issues-grid/)
