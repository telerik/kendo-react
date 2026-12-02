import * as React from 'react';
import { Field, Form, FormElement, type FormRenderProps } from '@progress/kendo-react-form';
import { DateRangePicker, type SelectionRange } from '@progress/kendo-react-dateinputs';

const initialDate = new Date();
const initialValues = {
    dateRange: {
        start: new Date(initialDate),
        end: new Date(initialDate)
    }
};

const formatDate = (value: Date | null) => (value ? value.toLocaleString() : 'Not selected');

const App = () => (
    <Form
        initialValues={initialValues}
        render={(formRenderProps: FormRenderProps) => {
            const range = formRenderProps.valueGetter('dateRange') as SelectionRange;

            return (
                <FormElement>
                    <Field
                        name="dateRange"
                        component={DateRangePicker}
                        format="MM/dd/yyyy HH:mm"
                        style={{ width: 360 }}
                        startDateInputSettings={{ label: 'Start Date', id: 'date-range-start' }}
                        endDateInputSettings={{ label: 'End Date', id: 'date-range-end' }}
                    />
                    <div aria-live="polite" className="k-form-field">
                        <strong>Form field value</strong>
                        <div>Start: {formatDate(range.start)}</div>
                        <div>End: {formatDate(range.end)}</div>
                    </div>
                </FormElement>
            );
        }}
    />
);

export default App;
