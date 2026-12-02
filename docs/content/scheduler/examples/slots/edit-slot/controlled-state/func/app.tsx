import * as React from 'react';
import {
    Scheduler,
    TimelineView,
    WeekView,
    DataItem,
    SchedulerViewSlot,
    SchedulerEditSlot,
    SchedulerViewSlotProps,
    SchedulerEditSlotProps
} from '@progress/kendo-react-scheduler';
import { sampleData, displayDate } from './sc-events-utc';

interface EditItemChangeEvent {
    value: DataItem | null;
}

const CustomEditSlot = (props: SchedulerEditSlotProps) => {
    const [quickCreateFormItem, setQuickCreateFormItem] = React.useState<DataItem | null>(null);
    const [formItem, setFormItem] = React.useState<DataItem | null>(null);
    const allowed = Boolean(props.isWorkDay && props.isWorkHour);

    const handleQuickCreateFormItemChange = React.useCallback(
        (event: EditItemChangeEvent) => {
            if (allowed || event.value === null) {
                setQuickCreateFormItem(event.value);
            }
        },
        [allowed]
    );

    const handleFormItemChange = React.useCallback(
        (event: EditItemChangeEvent) => {
            if (allowed || event.value === null) {
                setFormItem(event.value);
            }
        },
        [allowed]
    );

    return (
        <SchedulerEditSlot
            {...props}
            quickCreateFormItem={quickCreateFormItem}
            onQuickCreateFormItemChange={handleQuickCreateFormItemChange}
            formItem={formItem}
            onFormItemChange={handleFormItemChange}
        />
    );
};

const CustomViewSlot = (props: SchedulerViewSlotProps) => {
    return (
        <SchedulerViewSlot
            {...props}
            style={{
                ...props.style,
                cursor: !props.isWorkDay || !props.isWorkHour ? 'no-drop' : undefined
            }}
        />
    );
};

const App = () => {
    return (
        <Scheduler
            data={sampleData}
            defaultDate={displayDate}
            defaultView="week"
            editable={true}
            viewSlot={CustomViewSlot}
            editSlot={CustomEditSlot}
        >
            <WeekView />
            <TimelineView />
        </Scheduler>
    );
};

export default App;
