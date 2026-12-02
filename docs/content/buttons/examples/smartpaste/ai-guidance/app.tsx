import * as React from 'react';
import { Form, Field, FormElement, FormRenderProps, FieldWrapper, FieldRenderProps } from '@progress/kendo-react-form';
import { Label } from '@progress/kendo-react-labels';
import { NumericTextBox } from '@progress/kendo-react-inputs';
import { DropDownList } from '@progress/kendo-react-dropdowns';
import { DatePicker } from '@progress/kendo-react-dateinputs';
import { SmartPasteButton, Button, SmartPasteFormField } from '@progress/kendo-react-buttons';
import { Card, CardHeader, CardTitle, CardBody, CardActions } from '@progress/kendo-react-layout';
import { copyIcon, arrowRotateCcwIcon } from '@progress/kendo-svg-icons';
import './styles.css';

const statuses = ['Not Started', 'In Progress', 'Completed', 'On Hold'];

const sampleData = `Priority: High
Current State: Done
Deliver by: Next Friday`;

const formFields: SmartPasteFormField[] = [
    {
        field: 'priority',
        type: 'kendo-input',
        description: 'Task priority on scale 1-5. Map terms: Low=1-2, Medium=3, High=4-5, Critical=5.'
    },
    {
        field: 'status',
        type: 'kendo-input',
        description: 'Current project status. Map unambiguous terms like "Done" to "Completed".',
        allowedValues: statuses
    },
    {
        field: 'deliveryDate',
        type: 'kendo-input',
        description: 'Preferred delivery date. Must be a future date calculated from "Next Friday" relative to today.'
    }
];

const FormNumericTextBox = (fieldRenderProps: FieldRenderProps) => {
    const { validationMessage, touched, label, id, valid, disabled, hint, ...others } = fieldRenderProps;

    return (
        <FieldWrapper>
            <Label editorId={id} editorValid={valid} editorDisabled={disabled} className="k-form-label">
                {label}
            </Label>
            <div className="k-form-field-wrap">
                <NumericTextBox id={id} valid={valid} disabled={disabled} {...others} />
            </div>
        </FieldWrapper>
    );
};

const FormDropDownList = (fieldRenderProps: FieldRenderProps) => {
    const { validationMessage, touched, label, id, valid, disabled, hint, ...others } = fieldRenderProps;

    return (
        <FieldWrapper>
            <Label editorId={id} editorValid={valid} editorDisabled={disabled} className="k-form-label">
                {label}
            </Label>
            <div className="k-form-field-wrap">
                <DropDownList id={id} valid={valid} disabled={disabled} {...others} />
            </div>
        </FieldWrapper>
    );
};

const FormDatePicker = (fieldRenderProps: FieldRenderProps) => {
    const { validationMessage, touched, label, id, valid, disabled, hint, ...others } = fieldRenderProps;

    return (
        <FieldWrapper>
            <Label editorId={id} editorValid={valid} editorDisabled={disabled} className="k-form-label">
                {label}
            </Label>
            <div className="k-form-field-wrap">
                <DatePicker id={id} valid={valid} disabled={disabled} {...others} />
            </div>
        </FieldWrapper>
    );
};

const App = () => {
    const [isLoading, setIsLoading] = React.useState(false);

    const copyToClipboard = () => {
        navigator.clipboard.writeText(sampleData);
    };

    const handleSmartPaste = async (e: any) => {
        setIsLoading(true);
        try {
            const response = await fetch('https://demos.telerik.com/service/v2/ai/smartpaste/smartpaste', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(e.requestData)
            });
            const data = await response.json();
            e.setResponse(data);
        } catch (error) {
            console.error('Smart paste failed:', error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="demo-wrapper">
            <div className="demo-hint">
                Copy the sample data to your clipboard, then click <strong>Smart Paste</strong> to automatically fill
                the form. The description of each field guides the AI.
            </div>
            <div className="guidance-demo">
                <div className="side-column">
                    <Card className="sample-data-card">
                        <CardHeader>
                            <CardTitle>SAMPLE DATA</CardTitle>
                        </CardHeader>
                        <CardBody>
                            <div className="sample-data-content">{sampleData}</div>
                            <p className="sample-data-note">Note: "Done" maps to "Completed".</p>
                        </CardBody>
                        <CardActions layout="end">
                            <Button svgIcon={copyIcon} onClick={copyToClipboard} themeColor="primary">
                                Copy to Clipboard
                            </Button>
                        </CardActions>
                    </Card>
                    <Card className="sample-data-card">
                        <CardHeader>
                            <CardTitle>AI GUIDANCE RULES</CardTitle>
                        </CardHeader>
                        <CardBody>
                            <ul className="guidance-list">
                                <li>
                                    <strong>Priority:</strong> Maps text to a scale ("High" is 4-5)
                                </li>
                                <li>
                                    <strong>Status:</strong> Fixed choices ("Done" is "Completed")
                                </li>
                                <li>
                                    <strong>Delivery:</strong> Future date from context
                                </li>
                            </ul>
                        </CardBody>
                    </Card>
                </div>

                <div className="form-container">
                    <Form
                        render={(formRenderProps: FormRenderProps) => (
                            <FormElement>
                                <legend className="k-form-legend">Project Task</legend>

                                <Field
                                    name="priority"
                                    id="priority"
                                    component={FormNumericTextBox}
                                    label="Priority (1-5)"
                                    min={1}
                                    max={5}
                                    format="n0"
                                />

                                <Field
                                    name="status"
                                    id="status"
                                    component={FormDropDownList}
                                    label="Status"
                                    data={statuses}
                                />

                                <Field
                                    name="deliveryDate"
                                    id="deliveryDate"
                                    component={FormDatePicker}
                                    label="Delivery Date"
                                />

                                <div className="k-form-buttons">
                                    <Button
                                        svgIcon={arrowRotateCcwIcon}
                                        fillMode="flat"
                                        onClick={() => formRenderProps.onFormReset()}
                                        type="button"
                                        title="Clear form"
                                    />
                                    <SmartPasteButton
                                        disabled={isLoading}
                                        onClick={handleSmartPaste}
                                        formFields={formFields}
                                        themeColor="primary"
                                    >
                                        {isLoading ? 'Processing...' : 'Smart Paste'}
                                    </SmartPasteButton>
                                </div>
                            </FormElement>
                        )}
                    />
                </div>
            </div>
        </div>
    );
};

export default App;
