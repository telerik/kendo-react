---
title: Validation
description: 'Handle form and clipboard validation and AI request errors when you use the KendoReact SmartPasteButton component with forms.'
components: ['smartpastebutton']
slug: error_handling_smartpaste
position: 30
---

# SmartPasteButton Validation

The SmartPasteButton component focuses solely on extracting data from clipboard content and populating form fields. It does not perform any validation—that responsibility belongs to the Form component.

Your [`onClick`](slug:api_buttons_smartpastebuttonprops#toc-onClick) handler is responsible for the AI request, so handle its failures there. Catch rejected `fetch` promises, and check `response.ok`, because HTTP errors still resolve.

## Form Validation

To evaluate the populated values, configure the Form's [`validator`](slug:api_form_formprops#toc-validator) prop. The SmartPasteButton does not run Form validation itself.

The following example demonstrates how to programmatically trigger form submission after SmartPasteButton populates the fields, which automatically runs the Form's validator and displays errors for any missing required fields.

<demo metaUrl="buttons/smartpaste/error-handling/" height="450"></demo>

## AI Guidance for Extracted Values

Provide constraints in your field configuration to guide the AI service toward values that meet your criteria. These instructions can reduce invalid results, but they do not validate or guarantee the response.

The following example demonstrates AI guidance with contextual descriptions and constrained lists. The demo shows the service mapping "High" to a numeric priority (4-5) and "Done" to the status "Completed".

<demo metaUrl="buttons/smartpaste/ai-guidance/" height="720"></demo>

### Contextual Descriptions

Use the [`description`](slug:api_buttons_smartpasteformfield#description) property of the [`formFields`](slug:api_buttons_smartpastebuttonprops#formFields) prop to provide context, such as numeric ranges or format requirements. The AI service can use this information to interpret clipboard content.

```tsx
const formFields: SmartPasteFormField[] = [
    {
        field: 'priority',
        type: 'kendo-input',
        description: 'Task priority on scale 1-5. Map terms: Low=1-2, Medium=3, High=4-5, Critical=5.'
    },
    {
        field: 'deliveryDate',
        type: 'kendo-input',
        description: 'Preferred delivery date. Must be a future date.'
    }
];
```

### Constrained Lists

For fields with a fixed set of options, provide the [`allowedValues`](slug:api_buttons_smartpasteformfield#allowedvalues) array. This gives the AI service the permitted values to consider, but it does not guarantee that the response contains one of them.

Validate returned values with your form rules or inspect them in the `onClick` handler before you pass them to `setResponse`.

```tsx
const formFields: SmartPasteFormField[] = [
    {
        field: 'status',
        type: 'kendo-input',
        description: 'Current project status. Map unambiguous terms like "Done" to "Completed".',
        allowedValues: ['Not Started', 'In Progress', 'Completed', 'On Hold']
    }
];
```

## Manual Validation

When the AI service processes clipboard content, it may not successfully extract values for all form fields. Manual validation allows you to inspect the AI response, identify missing or incomplete data, and display meaningful error messages to the user through the Form's [`errors`](slug:api_form_formprops#toc-errors) prop.

Additionally, you can modify or transform the data before passing it to [`setResponse`](slug:api_buttons_smartpasteclickevent#toc-setResponse). This enables you to normalize values, apply default fallbacks, or format data to match your form's expected structure. Keep request failures separate from field validation errors, and render the request error in an accessible alert.

The following example demonstrates validating the AI response and displaying custom error messages for fields that could not be extracted from the clipboard content.

<demo metaUrl="buttons/smartpaste/manual-validation/" height="760"></demo>

After receiving the AI response, validate and optionally transform the data before populating the form:

```tsx
const [formErrors, setFormErrors] = React.useState<{ [name: string]: string }>({});

const handleSmartPaste = async (e: SmartPasteClickEvent) => {
    const response = await fetch('/api/smartpaste', { ... });
    const data = await response.json();

    // Transform or normalize the data before populating the form
    const transformedData = {
        ...data,
        email: data.email?.toLowerCase(),
        phone: data.phone?.replace(/\D/g, '') // Remove non-digits
    };

    e.setResponse(transformedData);

    // Set error messages for fields the AI couldn't extract
    const errors: { [name: string]: string } = {};
    if (!data.fullName) errors.fullName = 'Could not extract name from clipboard';

    setFormErrors(errors);
};

<Form errors={formErrors} onSubmit={handleSubmit}>
    {/* Form fields */}
</Form>
```

## Content Pre-Validation

Content pre-validation checks the clipboard content before making an API request. This approach prevents unnecessary API calls when the clipboard is empty, contains insufficient data, or fails to meet specific criteria.

Pre-validation improves user experience by providing immediate feedback and reduces server load by filtering out invalid requests at the client level.

The following example validates that the clipboard contains sufficient content before calling the AI service. Use the "Clear Clipboard" button to test the empty clipboard scenario.

<demo metaUrl="buttons/smartpaste/content-validation/" height="800"></demo>

Access the clipboard content through `e.requestData.content` and validate before proceeding:

```tsx
const [clipboardError, setClipboardError] = React.useState(false);

const handleSmartPaste = async (e: SmartPasteClickEvent) => {
    const clipboardContent = e.requestData?.content;

    if (!clipboardContent || clipboardContent.trim() === '') {
        setClipboardError(true);
        setTimeout(() => setClipboardError(false), 3000); // Reset after 3 seconds
        return; // Exit early, no API call made
    }

    // Validation passed, proceed with API call
    const response = await fetch('/api/smartpaste', { ... });
};

<SmartPasteButton onClick={handleSmartPaste} themeColor={clipboardError ? 'error' : 'primary'}>
    {clipboardError ? 'Clipboard is empty' : 'Smart Paste'}
</SmartPasteButton>;
```

## Suggested Links

-   [SmartPasteButton Configuration](slug:configuration_smartpaste)
-   [SmartPasteButton Events](slug:events_smartpaste)
-   [SmartPasteButton API Reference](slug:api_buttons_smartpastebuttonprops)
-   [KendoReact Form Validation](slug:validation_form)
-   [Getting Started with the KendoReact Buttons](slug:getstarted_buttons)
