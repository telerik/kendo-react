import * as React from 'react';
import {
    Field,
    FieldArray,
    FieldArrayRenderProps,
    FieldRenderProps,
    Form,
    FormElement,
    FormRenderProps
} from '@progress/kendo-react-form';
import { Checkbox, CheckboxChangeEvent } from '@progress/kendo-react-inputs';
import { Error } from '@progress/kendo-react-labels';
import { Button } from '@progress/kendo-react-buttons';

interface Notification {
    id: string;
    label: string;
    enabled: boolean;
}

interface FormValues {
    notifications: Notification[];
}

const initialValues: FormValues = {
    notifications: [
        { id: 'orders', label: 'Order updates', enabled: true },
        { id: 'shipping', label: 'Shipping notifications', enabled: false },
        { id: 'newsletter', label: 'Monthly newsletter', enabled: false }
    ]
};

const atLeastOneValidator = (value: Notification[]) =>
    value && value.some((item) => item.enabled) ? '' : 'Select at least one notification.';

const FormCheckbox = (fieldRenderProps: FieldRenderProps) => {
    const { value, onChange, onFocus, onBlur, id, label } = fieldRenderProps;

    const handleChange = (event: CheckboxChangeEvent) => {
        onChange({ value: event.value });
    };

    return (
        <div onFocus={onFocus} onBlur={onBlur}>
            <Checkbox id={id} label={label} checked={Boolean(value)} onChange={handleChange} />
        </div>
    );
};

const CheckboxGroup = (fieldArrayRenderProps: FieldArrayRenderProps) => {
    const { name, value, validationMessage } = fieldArrayRenderProps;
    const items: Notification[] = value || [];
    const errorId = `${name}-error`;

    return (
        <fieldset className="k-form-fieldset" aria-describedby={validationMessage ? errorId : undefined}>
            <legend className="k-form-legend">Email Notifications</legend>
            {items.map((item, index) => (
                <Field
                    key={item.id}
                    id={`${name}-${item.id}`}
                    name={`${name}[${index}].enabled`}
                    label={item.label}
                    component={FormCheckbox}
                />
            ))}
            {validationMessage && <Error id={errorId}>{validationMessage}</Error>}
        </fieldset>
    );
};

const App = () => {
    const [submitted, setSubmitted] = React.useState<FormValues | null>(null);

    const handleSubmit = (dataItem: { [name: string]: unknown }) => {
        const values = dataItem as unknown as FormValues;
        setSubmitted({
            ...values,
            notifications: values.notifications.map((notification) => ({ ...notification }))
        });
    };

    return (
        <div className="k-d-grid k-grid-cols-sm-1 k-grid-cols-md-2 k-gap-4">
            <div className="k-col-span-1 k-min-w-0">
                <Form
                    initialValues={initialValues}
                    onSubmit={handleSubmit}
                    render={(formRenderProps: FormRenderProps) => (
                        <FormElement style={{ maxWidth: 400 }}>
                            <FieldArray
                                name="notifications"
                                component={CheckboxGroup}
                                validator={atLeastOneValidator}
                            />
                            <div className="k-form-buttons">
                                <Button type="submit" themeColor="primary" disabled={!formRenderProps.allowSubmit}>
                                    Submit
                                </Button>
                            </div>
                        </FormElement>
                    )}
                />
            </div>
            {submitted && (
                <div className="k-col-span-1 k-min-w-0">
                    <pre>{JSON.stringify(submitted, null, 2)}</pre>
                </div>
            )}
        </div>
    );
};

export default App;
