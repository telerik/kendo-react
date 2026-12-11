---
title: Configuration
description: 'Configure the KendoReact SmartPasteButton component to work with AI services and customize its behavior.'
components: ['smartpastebutton']
slug: configuration_smartpaste
position: 20
---

# SmartPasteButton Configuration

The KendoReact SmartPasteButton automatically detects form fields and uses AI to extract values from clipboard content. When users click the button, the component reads the clipboard, and then populates form fields with the received data.

The component is compatible with both KendoReact Form and native HTML forms, and supports field population for KendoReact Inputs, Date Inputs and Dropdowns as well as standard HTML input elements.

> The demos use a Telerik-hosted AI service. For production applications, implement an AI service that meets your domain, data, and business requirements.

The following example demonstrates the SmartPasteButton with AI service configuration and automatic form field detection.

<demo metaUrl="buttons/smartpaste/configuration/" height="760"></demo>

## AI Service Configuration

Attach an [`onClick`](slug:api_buttons_smartpastebuttonprops#onClick) handler to send clipboard content and form field configuration to your AI service. The event's [`requestData`](slug:api_buttons_smartpasteclickevent#requestdata) property contains the clipboard text in `content` and an array of detected fields in `formFields`. Use the `setResponse` callback to populate the form with the AI-generated values. Only primitive values (`string`, `number`, or `boolean`) for fields listed in `requestData.formFields` are populated; additional fields and object or array values in the response are ignored.

```tsx
const handleSmartPaste = async (event: SmartPasteClickEvent): Promise<void> => {
    // Send clipboard content to your AI service
    const response = await fetch('/api/smartpaste', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(event.requestData)
    });
    const data = await response.json();

    // Populate the form with AI-generated values
    event.setResponse(data);
};
```

The component does not send the HTTP request itself. Use the [`disabled`](slug:api_buttons_smartpastebuttonprops#disabled) prop to prevent interaction during processing and show visual feedback to users by managing a loading state.

```tsx
const [isLoading, setIsLoading] = React.useState(false);

const handleSmartPaste = async (e: SmartPasteClickEvent) => {
    setIsLoading(true);
    try {
        // ... API call
    } finally {
        setIsLoading(false);
    }
};

<SmartPasteButton disabled={isLoading} onClick={handleSmartPaste}>
    {isLoading ? 'Processing...' : 'Smart Paste'}
</SmartPasteButton>;
```

## Backend Implementation

Implement the endpoint in your backend and connect it to an AI service. It receives `content` and `formFields`. Return a [`SmartPasteResponse`](slug:api_buttons_smartpasteresponse) with `fieldValues` keyed by each form field identifier. You can implement the endpoint in any backend technology that supports HTTP requests and AI service integration.

For example, return a JSON response with this shape:

```json
{
    "fieldValues": {
        "fullName": "Sarah Johnson",
        "email": "sarah@example.com"
    }
}
```

For .NET applications, the [`Telerik.AI.SmartComponents.Extensions`](https://www.nuget.org/packages/Telerik.AI.SmartComponents.Extensions) library provides helper types and methods to streamline request processing.

-   `SmartPasteRequest`&mdash;Represents the incoming request with clipboard content and form field metadata.
-   `GetChatMessages()`&mdash;Converts the request into chat messages for the AI service.
-   `ExtractSmartPasteResponse()`&mdash;Extracts the structured response from the AI chat completion.
-   `SmartPasteResponse`&mdash;Contains the extracted field values to be sent back to the client.

The following example demonstrates a .NET Core controller implementation using [`Microsoft.Extensions.AI`](https://learn.microsoft.com/en-us/dotnet/ai/microsoft-extensions-ai) and the Telerik Smart Components extensions, which powers the SmartPasteButton demos throughout Smart Paste documentation.

```csharp
using Microsoft.Extensions.AI;
using Microsoft.AspNetCore.Mvc;
using Telerik.AI.SmartComponents.Extensions;

namespace TestService.Controllers
{
    [ApiController]
    [Route("[controller]/[action]")]
    public class SmartPasteController(IChatClient chatClient) : Controller
    {
        private readonly IChatClient _chatClient = chatClient;

        [HttpPost]
        [Route("/smartpaste/smartpaste")]
        public async Task<IActionResult> SmartPaste([FromBody] SmartPasteRequest request)
        {
            if (_chatClient == null)
            {
                return StatusCode(500, "Chat service is not available.");
            }

            List<ChatMessage> conversationMessages = request.GetChatMessages();
            ChatResponse completion = await _chatClient.GetResponseAsync(conversationMessages, new ChatOptions());
            SmartPasteResponse response = completion.ExtractSmartPasteResponse();

            return Json(response);
        }
    }
}
```

## Automatic Form Detection

The SmartPasteButton automatically detects form fields within its form context. No explicit field mapping is required—the component uses form control names, unique identifiers and types to generate appropriate field metadata for the AI service.
```tsx
<Form
    render={(formRenderProps: FormRenderProps) => (
        <FormElement>
            <Field id="fullName" name="fullName" component={FormInput} label="Full Name" />
            <Field id="email" name="email" component={FormInput} label="Email" />
            <Field id="phone" name="phone" component={FormInput} label="Phone" />
            <SmartPasteButton disabled={isLoading} onClick={handleSmartPaste}>
                {isLoading ? 'Processing...' : 'Smart Paste'}
            </SmartPasteButton>
        </FormElement>
    )}
/>
```

## Explicit Form Field Configuration

While the SmartPasteButton automatically detects form fields, you can explicitly define which fields to populate and how they should be processed using the [`formFields`](slug:api_buttons_smartpastebuttonprops#formFields) prop. Each [`SmartPasteFormField`](slug:api_buttons_smartpasteformfield) object supports the following properties:

Use explicit configuration when you need to:

-   Specify exact data types for fields, particularly `number` types.
-   Include only specific form fields while excluding others.
-   Provide detailed descriptions to help the AI understand field purposes.
-   Define allowed values for fields with predefined options.

Each [`SmartPasteFormField`](slug:api_buttons_smartpasteformfield) object supports the following properties:

-   [`field`](slug:api_buttons_smartpasteformfield#field) - The unique identifier matching the form input's name or id attribute
-   [`description`](slug:api_buttons_smartpasteformfield#description) - A text description that helps the AI understand what data belongs in this field
-   [`type`](slug:api_buttons_smartpasteformfield#type) - The field type: `string`, `number`, `boolean`, `fixed-choices`, or `kendo-input`
-   [`allowedValues`](slug:api_buttons_smartpasteformfield#allowedvalues) - An optional array of valid choices for fields with predefined options

> When using explicit field configuration with Kendo form components, each form control must have an [`id`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/id) attribute that matches the `field` name in the `formFields` array. The SmartPasteButton uses these IDs to target and populate the correct form controls.

### Field Type Specification

The [`SmartPasteFormField`](slug:api_buttons_smartpastebuttonprops#formfields) interface requires you to specify a `type` for each field. Use `kendo-input` for Kendo UI components, and the other types for HTML elements or third-party components.

-   `string`&mdash;For HTML text inputs and similar components. Expects plain text values.
-   `number`&mdash;For native HTML number inputs. Expects numeric values without formatting.
-   `boolean`&mdash;For HTML checkboxes, toggle buttons, and switches. Expects `true` or `false` values.
-   `fixed-choices`&mdash;For fields with predefined options, like HTML select elements, radio buttons, and dropdown components. Expects a value from the `allowedValues` array.
-   `kendo-input`&mdash;For KendoReact components such as DatePicker, NumericTextBox, and DropDownList. Expects a value supported by the component.

The following example demonstrates basic field type specification with string, number, and date fields.

<demo metaUrl="buttons/smartpaste/field-type-specification/" height="770"></demo>

### Field Descriptions

Custom field descriptions provide additional context to help the AI match clipboard content to the correct form fields. Use the `description` property in the `formFields` array or the `data-smartpaste-description` attribute directly on form elements.

```jsx
<Field
    name="email"
    id="email"
    component={FormInput}
    label="Email"
    data-smartpaste-description="Personal email address"
/>
```

The following example demonstrates providing detailed field descriptions to guide AI data extraction and formatting.

<demo metaUrl="buttons/smartpaste/field-descriptions/" height="780"></demo>

### Allowed Values

For fields with predefined options, provide an `allowedValues` array. The AI can map clipboard content to a value from the supplied options.

The following example demonstrates `allowedValues` for fields with predefined options.

<demo metaUrl="buttons/smartpaste/fixed-choice-fields/" height="380"></demo>

### Selective Field Processing

Specify only the fields you want SmartPasteButton to populate. Fields omitted from the `formFields` array are not included in the Smart Paste request or populated from the response.

The following example demonstrates selective field processing where only specific fields are included in the Smart Paste operation.

<demo metaUrl="buttons/smartpaste/selective-fields/" height="960"></demo>

## Trigger Smart Paste Programmatically

You can trigger the SmartPasteButton action programmatically by using a ref to the SmartPasteButton and call its [`click()`](slug:api_buttons_smartpastebuttonhandle#click) method to start Smart Paste from custom UI.

The following example triggers Smart Paste from a custom button.

<demo metaUrl="buttons/smartpaste/programmatic-trigger/" height="640"></demo>

## Suggested Links

-   [SmartPasteButton Events](slug:events_smartpaste)
-   [SmartPasteButton Validation](slug:error_handling_smartpaste)
-   [SmartPasteButton API Reference](slug:api_buttons_smartpastebuttonprops)
-   [Getting Started with the KendoReact Buttons](slug:getstarted_buttons)
