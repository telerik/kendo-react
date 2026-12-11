---
title: Array Integration
description: 'Get started with the KendoReact Form FieldArray component that can be used for array manipulations.'
components: ["form"]
slug: field_array_form
position: 11
---

# FieldArray Component

Field array level editing is useful when a single field consists of multiple records. [The KendoReact Grid component]({% slug overview_grid %}) can be used to display, edit and validate the FieldArray values.

{% meta height:500 %}
{% embed_file fieldarray/func/app.tsx preview %}
{% embed_file fieldarray/func/main.tsx %}
{% embed_file fieldarray/func/editors.tsx %}
{% endmeta %}

## Rendering Checkboxes from an Array

The [`FieldArray`](slug:api_form_fieldarray) component passes the array value and the methods for changing the array to its [`component`](slug:api_form_fieldarrayprops#component) through [`FieldArrayRenderProps`](slug:api_form_fieldarrayrenderprops). Use the [`value`](slug:api_form_fieldarrayrenderprops#value) and [`name`](slug:api_form_fieldarrayrenderprops#name) props to render a separate [`Field`](slug:api_form_field) for each array item. To bind a `Field` to a property of an item, set the [`name`](slug:api_form_fieldprops#name) of the `Field` to the path of that property, for example `notifications[0].enabled`.

The following example binds a group of notification checkboxes to a Form array and requires at least one selected option. Submit the Form to see the resulting array.

<demo metaUrl="form/fieldarray-checkboxes/" height="460"></demo>

To render a group of checkboxes from an array:

1. Store each option in the array with its label and a Boolean value, for example `{ id: 'orders', label: 'Order updates', enabled: true }`.

    ```jsx
    const initialValues = {
        notifications: [
            { id: 'orders', label: 'Order updates', enabled: true },
            { id: 'shipping', label: 'Shipping notifications', enabled: false }
        ]
    };
    ```

1. In the component passed to `FieldArray`, read the `name` and `value` from `FieldArrayRenderProps` and map the array items to `Field` components with names in the `${name}[${index}].enabled` format.

    ```jsx
    const { name, value } = fieldArrayRenderProps;
    const items = value || [];

    items.map((item, index) => (
        <Field key={item.id} id={`${name}-${item.id}`} name={`${name}[${index}].enabled`} label={item.label} component={FormCheckbox} />
    ))
    ```

1. Render each `Field` through a custom component that passes the Boolean value to the [`checked`](slug:api_inputs_checkboxprops#checked) property of the [Checkbox](slug:overview_checkbox) and calls [`onChange`](slug:api_form_fieldrenderprops#onchange) with the new value.

    ```tsx
    const FormCheckbox = ({ value, onChange, onFocus, onBlur, id, label }: FieldRenderProps) => (
        <div onFocus={onFocus} onBlur={onBlur}>
            <Checkbox id={id} label={label} checked={Boolean(value)} onChange={(event) => onChange({ value: event.value })} />
        </div>
    );
    ```

1. Group the checkboxes in a `fieldset` with a `legend` to provide a group name for assistive technologies.

    ```jsx
    <fieldset className="k-form-fieldset">
        <legend className="k-form-legend">Email Notifications</legend>
        {items.map((item, index) => (
            <Field key={item.id} id={`${name}-${item.id}`} name={`${name}[${index}].enabled`} label={item.label} component={FormCheckbox} />
        ))}
    </fieldset>
    ```

1. To validate the group as a whole, set the [`validator`](slug:api_form_fieldarrayprops#validator) property of the `FieldArray`. The validator receives the whole array.

    ```tsx
    const atLeastOneValidator = (value: Notification[]) =>
        value && value.some((item) => item.enabled) ? '' : 'Select at least one notification.';

    <FieldArray name="notifications" component={CheckboxGroup} validator={atLeastOneValidator} />
    ```

To add, remove, or reorder the array items, call the [`onPush`](slug:api_form_fieldarrayrenderprops#onpush), [`onUnshift`](slug:api_form_fieldarrayrenderprops#onunshift), [`onInsert`](slug:api_form_fieldarrayrenderprops#oninsert), [`onRemove`](slug:api_form_fieldarrayrenderprops#onremove), [`onPop`](slug:api_form_fieldarrayrenderprops#onpop), [`onReplace`](slug:api_form_fieldarrayrenderprops#onreplace), and [`onMove`](slug:api_form_fieldarrayrenderprops#onmove) methods of `FieldArrayRenderProps`.

## Suggested Links

-   [React Form](slug://overview_form)
-   [API Reference of the Form]({% slug api_form %})
-   [Labels package]({% slug overview_labels %})
