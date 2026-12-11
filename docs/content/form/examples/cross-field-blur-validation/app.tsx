import * as React from 'react';
import { Form, Field, FormElement, FieldRenderProps, FormRenderProps, FormFieldSet } from '@progress/kendo-react-form';
import { Input } from '@progress/kendo-react-inputs';
import { Error } from '@progress/kendo-react-labels';
import { Button } from '@progress/kendo-react-buttons';

type FormErrors = { [fieldName: string]: string };

interface BlurValidatedInputProps extends FieldRenderProps {
    onValidate: () => void;
}

const BlurValidatedInput = (fieldRenderProps: BlurValidatedInputProps) => {
    const { validationMessage, visited, onBlur, onValidate, ...others } = fieldRenderProps;
    const showError = visited && validationMessage;
    const errorId = `${others.name}-error`;

    const handleBlur = () => {
        // Keep the built-in blur handling to update the touched and visited states.
        onBlur();
        onValidate();
    };

    return (
        <div className="mb-3">
            <Input {...others} onBlur={handleBlur} ariaDescribedBy={showError ? errorId : undefined} />
            {showError && <Error id={errorId}>{validationMessage}</Error>}
        </div>
    );
};

const App = () => {
    const [errors, setErrors] = React.useState<FormErrors>({});

    const validateEmails = (valueGetter: (name: string) => string) => {
        const email = valueGetter('email');
        const confirmEmail = valueGetter('confirmEmail');

        const nextErrors: FormErrors =
            email && confirmEmail && email !== confirmEmail
                ? { confirmEmail: 'The email addresses do not match.' }
                : {};
        setErrors(nextErrors);
        return nextErrors;
    };

    const handleSubmit = (values: { [name: string]: string }) => {
        const nextErrors = validateEmails((name) => values[name]);
        if (Object.keys(nextErrors).length === 0) {
            alert(JSON.stringify(values, null, 2));
        }
    };

    return (
        <Form
            initialValues={{ email: '', confirmEmail: '' }}
            errors={errors}
            onSubmit={handleSubmit}
            render={(formRenderProps: FormRenderProps) => (
                <FormElement style={{ maxWidth: 400 }}>
                    <FormFieldSet legend="Contact details">
                        <Field
                            name="email"
                            label="Email"
                            type="email"
                            component={BlurValidatedInput}
                            onValidate={() => validateEmails(formRenderProps.valueGetter)}
                        />
                        <Field
                            name="confirmEmail"
                            label="Confirm email"
                            type="email"
                            component={BlurValidatedInput}
                            onValidate={() => validateEmails(formRenderProps.valueGetter)}
                        />
                    </FormFieldSet>
                    <div className="k-form-buttons">
                        <Button themeColor="primary" disabled={!formRenderProps.allowSubmit}>
                            Submit
                        </Button>
                    </div>
                </FormElement>
            )}
        />
    );
};

export default App;
