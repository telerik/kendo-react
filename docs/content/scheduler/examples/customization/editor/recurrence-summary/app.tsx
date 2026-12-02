import * as React from 'react';
import { guid } from '@progress/kendo-react-common';
import {
    DataItem,
    DayView,
    RecurrenceSummaryTemplateProps,
    Scheduler,
    SchedulerDataChangeEvent,
    SchedulerForm,
    SchedulerFormEditor,
    SchedulerFormEditorProps,
    SchedulerFormProps
} from '@progress/kendo-react-scheduler';

const sampleData: DataItem[] = [
    {
        id: 1,
        title: 'Daily stand-up',
        start: new Date(2026, 10, 2, 9),
        end: new Date(2026, 10, 2, 9, 15),
        recurrenceRule: 'FREQ=DAILY;COUNT=5',
        isAllDay: false
    }
];

const CustomRecurrenceSummary = ({ text }: RecurrenceSummaryTemplateProps) => (
    <div
        style={{
            padding: '4px 8px',
            backgroundColor: 'var(--kendo-color-info-subtle, #e8f4fd)',
            borderRadius: 4
        }}
    >
        <strong>Recurrence:</strong> {text}
    </div>
);

const CustomFormEditor = (props: SchedulerFormEditorProps) => (
    <SchedulerFormEditor {...props} recurrenceSummaryTemplate={CustomRecurrenceSummary} />
);

const CustomForm = (props: SchedulerFormProps) => <SchedulerForm {...props} editor={CustomFormEditor} />;

const App = () => {
    const [data, setData] = React.useState<DataItem[]>(sampleData);

    const handleDataChange = ({ created, updated, deleted }: SchedulerDataChangeEvent) => {
        setData((current) =>
            current
                .filter((item) => !deleted.some((deletedItem) => deletedItem.id === item.id))
                .map((item) => updated.find((updatedItem) => updatedItem.id === item.id) || item)
                .concat(created.map((item) => ({ ...item, id: guid() })))
        );
    };

    return (
        <Scheduler
            data={data}
            defaultDate={new Date(2026, 10, 2)}
            editable={true}
            form={CustomForm}
            onDataChange={handleDataChange}
            height={560}
        >
            <DayView workDayStart="08:00" workDayEnd="18:00" defaultShowWorkHours={true} />
        </Scheduler>
    );
};

export default App;
