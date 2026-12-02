import * as React from 'react';
import { guid } from '@progress/kendo-react-common';
import {
    Scheduler,
    DayView,
    WeekView,
    DataItem,
    SchedulerDataChangeEvent,
    SchedulerQuickCreateForm,
    SchedulerQuickCreateFormProps,
    useSchedulerFieldsContext
} from '@progress/kendo-react-scheduler';
import { FormValidatorType } from '@progress/kendo-react-form';

const QuickCreateForm = (props: SchedulerQuickCreateFormProps) => {
    const fields = useSchedulerFieldsContext();
    const validator: FormValidatorType = (_values, getValue) => {
        const title: unknown = getValue(fields.title);
        return {
            [fields.title]: typeof title === 'string' && title.trim() ? '' : 'Enter an event title.'
        };
    };

    return <SchedulerQuickCreateForm {...props} validator={validator} />;
};

const initialData: DataItem[] = [
    {
        id: 1,
        title: 'Team planning',
        start: new Date('2026-11-02T09:00:00.000Z'),
        end: new Date('2026-11-02T10:00:00.000Z'),
        description: 'Plan the next sprint.'
    },
    {
        id: 2,
        title: 'Customer interview',
        start: new Date('2026-11-02T13:00:00.000Z'),
        end: new Date('2026-11-02T14:00:00.000Z'),
        description: 'Review the new booking workflow with the pilot team.'
    }
];

const App = () => {
    const [data, setData] = React.useState(initialData);

    const handleDataChange = ({ created, updated, deleted }: SchedulerDataChangeEvent) => {
        setData((currentData) =>
            currentData
                .filter((item) => !deleted.some((current) => current.id === item.id))
                .map((item) => updated.find((current) => current.id === item.id) || item)
                .concat(created.map((item) => ({ ...item, id: guid() })))
        );
    };

    return (
        <Scheduler
            data={data}
            onDataChange={handleDataChange}
            defaultDate={new Date('2026-11-02T00:00:00.000Z')}
            editable={true}
            quickCreate={true}
            quickCreateForm={QuickCreateForm}
            height={560}
        >
            <DayView workDayStart="08:00" workDayEnd="18:00" defaultShowWorkHours={true} />
            <WeekView workDayStart="08:00" workDayEnd="18:00" defaultShowWorkHours={true} />
        </Scheduler>
    );
};

export default App;
