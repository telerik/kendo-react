import * as React from 'react';
import { Popover } from '@progress/kendo-react-tooltip';
import { Button } from '@progress/kendo-react-buttons';
import { Calendar, CalendarCell, CalendarCellProps } from '@progress/kendo-react-dateinputs';
import { classNames, SvgIcon } from '@progress/kendo-react-common';
import { inboxIcon } from '@progress/kendo-svg-icons';
import { eventData, conferenceDays, DayEvents } from './data';
import './styles.css';

const calendarValue = new Date(2021, 11, 21);

const toKey = (date: Date): string => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
};

const PopoverContext = React.createContext<{
    onClick: (info: { target: HTMLElement; date: Date }) => void;
}>({ onClick: () => null });

const CustomCell = (props: CalendarCellProps) => {
    const { onClick: cellOnClick, value, isSelected } = props;
    const spanRef = React.useRef<HTMLSpanElement>(null);
    const { onClick } = React.useContext(PopoverContext);
    const isConference = conferenceDays.includes(toKey(value));

    const handleClick = React.useCallback(
        (clickedValue: Date, event?: React.MouseEvent<any>) => {
            if (cellOnClick) {
                cellOnClick(clickedValue, event);
            }

            const target = (event?.currentTarget as HTMLElement) ?? spanRef.current?.closest('td');
            onClick({ target, date: clickedValue });
        },
        [cellOnClick, onClick]
    );

    React.useEffect(() => {
        if (isSelected) {
            const target = spanRef.current?.closest('td');

            if (target) {
                onClick({ target, date: value });
            }
        }
    }, []);

    return (
        <CalendarCell {...props} onClick={handleClick}>
            <span ref={spanRef} className={classNames('k-link', { conference: isConference })}>
                {props.children}
            </span>
        </CalendarCell>
    );
};

const App = () => {
    const [value, setValue] = React.useState(calendarValue);
    const [anchor, setAnchor] = React.useState<HTMLElement | null>(null);
    const [dayData, setDayData] = React.useState<DayEvents | null | undefined>(undefined);

    const handleDateClick = React.useCallback(({ target, date }: { target: HTMLElement; date: Date }) => {
        setValue(date);
        setDayData(eventData[toKey(date)] ?? null);
        setAnchor(target);
    }, []);

    React.useEffect(() => {
        if (!anchor) {
            return undefined;
        }

        const handleOutsideClick = (event: MouseEvent) => {
            const target = event.target as Node;
            const popoverElement = document.querySelector('.k-popover');

            if (anchor.contains(target) || popoverElement?.contains(target)) {
                return;
            }

            setAnchor(null);
            setDayData(undefined);
        };

        document.addEventListener('mousedown', handleOutsideClick);

        return () => {
            document.removeEventListener('mousedown', handleOutsideClick);
        };
    }, [anchor]);

    return (
        <>
            <PopoverContext.Provider value={{ onClick: handleDateClick }}>
                <Calendar cell={CustomCell} value={value} />
            </PopoverContext.Provider>
            <Popover
                show={anchor !== null && dayData !== undefined}
                anchor={anchor}
                position="right"
                title={
                    dayData ? (
                        <div className="centered-wrapper">
                            <span className="title">{dayData.title}</span>
                        </div>
                    ) : (
                        <div className="centered-wrapper">Schedule</div>
                    )
                }
                callout={true}
                style={{ width: '300px', maxWidth: '100%' }}
            >
                {dayData ? (
                    <>
                        {dayData.events.map((event) => (
                            <div
                                key={event.name}
                                className="event-wrapper"
                                style={{ backgroundColor: event.colorCoding, color: event.color }}
                            >
                                <span>{event.name}</span>
                                <span>{event.start}</span>
                            </div>
                        ))}
                        {dayData.url && (
                            <div className="centered-wrapper margin-top--20">
                                <Button fillMode="flat" themeColor="primary">
                                    See more...
                                </Button>
                            </div>
                        )}
                    </>
                ) : (
                    <div className="no-events-body">
                        <div className="empty-icon-wrapper">
                            <SvgIcon icon={inboxIcon} size="xlarge" />
                        </div>
                        <div className="empty-text">
                            <span className="empty-title">No events</span>
                            <span className="empty-subtitle">This day is free</span>
                        </div>
                    </div>
                )}
            </Popover>
        </>
    );
};

export default App;
