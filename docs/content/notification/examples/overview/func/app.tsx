import * as React from 'react';

import { Notification, NotificationGroup } from '@progress/kendo-react-notification';
import { Slide } from '@progress/kendo-react-animation';
import { SvgIcon } from '@progress/kendo-react-common';
import { checkCircleIcon, exclamationCircleIcon, infoCircleIcon, warningTriangleIcon } from '@progress/kendo-svg-icons';

import './styles.css';

type NotificationStyle = 'success' | 'error' | 'info' | 'warning' | 'none';

interface ActivityItem {
    label: string;
    description: string;
    notificationType: NotificationStyle;
    notificationMessage: string;
    icon: SVGIcon;
    themeColor: 'success' | 'error' | 'info' | 'warning';
}

interface ActiveNotification {
    id: number;
    type: NotificationStyle;
    message: string;
}

const activities: ActivityItem[] = [
    {
        label: 'Order #1042 shipped',
        description: 'Express delivery — arrives May 14',
        notificationType: 'success',
        notificationMessage: 'Order #1042 has been shipped via express delivery.',
        icon: checkCircleIcon,
        themeColor: 'success'
    },
    {
        label: 'Payment declined',
        description: 'Visa ending in 4821 — insufficient funds',
        notificationType: 'error',
        notificationMessage: 'Payment for order #1087 was declined. Please update your card.',
        icon: exclamationCircleIcon,
        themeColor: 'error'
    },
    {
        label: 'Scheduled maintenance',
        description: 'Database migration tonight at 2:00 AM',
        notificationType: 'info',
        notificationMessage: 'System maintenance is scheduled tonight from 2:00 AM to 4:00 AM.',
        icon: infoCircleIcon,
        themeColor: 'info'
    },
    {
        label: 'Storage almost full',
        description: 'Warehouse B — 94% capacity reached',
        notificationType: 'warning',
        notificationMessage: 'Warehouse B has reached 94% capacity. Consider redistribution.',
        icon: warningTriangleIcon,
        themeColor: 'warning'
    }
];

const App = () => {
    const [notifications, setNotifications] = React.useState<ActiveNotification[]>([]);
    const idRef = React.useRef(0);
    const initializedRef = React.useRef(false);

    const removeNotification = React.useCallback((id: number) => {
        setNotifications((prev) => prev.filter((n) => n.id !== id));
    }, []);

    const triggerNotification = React.useCallback((item: ActivityItem) => {
        const id = ++idRef.current;

        setNotifications((prev) => [...prev, { id, type: item.notificationType, message: item.notificationMessage }]);
    }, []);

    React.useEffect(() => {
        if (initializedRef.current) {
            return;
        }

        initializedRef.current = true;
        triggerNotification(activities[0]);
    }, [triggerNotification]);

    return (
        <div className="demo-container">
            <div className="activity-panel">
                <div className="activity-header">
                    <span className="activity-title">Recent Activity</span>
                    <span className="activity-subtitle">Click an event to trigger its notification.</span>
                </div>

                <div className="activity-list">
                    {activities.map((item) => (
                        <button
                            key={item.label}
                            type="button"
                            className="activity-item"
                            onClick={() => triggerNotification(item)}
                        >
                            <SvgIcon icon={item.icon} themeColor={item.themeColor} size="medium" />
                            <div className="activity-text">
                                <span className="activity-label">{item.label}</span>
                                <span className="activity-description">{item.description}</span>
                            </div>
                        </button>
                    ))}
                </div>
            </div>

            <NotificationGroup style={{ top: 0, left: 0, alignItems: 'flex-end' }}>
                <Slide direction="down">
                    {notifications.map((n) => (
                        <Notification
                            key={n.id}
                            type={{ style: n.type, icon: true }}
                            closable={true}
                            onClose={() => removeNotification(n.id)}
                        >
                            <span>{n.message}</span>
                        </Notification>
                    ))}
                </Slide>
            </NotificationGroup>
        </div>
    );
};

export default App;
