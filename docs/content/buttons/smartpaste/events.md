---
title: Events
description: 'Handle the click event of the KendoReact SmartPasteButton to send clipboard data to your AI service and populate the form.'
components: ['smartpastebutton']
slug: events_smartpaste
position: 50
---

# SmartPasteButton Events

The KendoReact SmartPasteButton emits an event which enables you to integrate with your AI service upon user interaction.

## Available Events

The [`onClick`](slug:api_buttons_smartpastebuttonprops#toc-onClick) event is the primary event for the SmartPasteButton. It fires when the user activates the button and provides access to clipboard content and form field metadata through the [`requestData`](slug:api_buttons_smartpasteclickevent#toc-requestData) property. Use this event to send data to your AI service and populate the form with the AI-generated results using the [`setResponse`](slug:api_buttons_smartpasteclickevent#toc-setResponse) function.

The following demo lets you copy sample contact data, invoke `onClick`, inspect the request and response, and populate the form with `setResponse`.

<demo metaUrl="buttons/smartpaste/events/" height="850"></demo>

Use the SmartPasteButton event to:

-   Send clipboard content and form field metadata to your AI service.
-   Show loading indicators during AI processing.
-   Log request and response data for debugging.
-   Handle errors and display user-friendly messages.
-   Populate the form with the AI-generated results.

## Suggested Links

-   [SmartPasteButton Configuration](slug:configuration_smartpaste)
-   [SmartPasteButton Validation](slug:error_handling_smartpaste)
-   [SmartPasteButton API Reference](slug:api_buttons_smartpastebuttonprops)
-   [Getting Started with the KendoReact Buttons](slug:getstarted_buttons)
