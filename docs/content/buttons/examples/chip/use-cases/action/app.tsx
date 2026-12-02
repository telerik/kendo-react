import * as React from 'react';
import { Chip } from '@progress/kendo-react-buttons';
import { Card, CardBody, CardHeader, CardImage, CardSubtitle, CardTitle } from '@progress/kendo-react-layout';
import { Notification, NotificationGroup } from '@progress/kendo-react-notification';
import { brightnessContrastIcon, clockIcon, homeIcon, lockIcon } from '@progress/kendo-svg-icons';
import './styles.css';

const coffeeFirst = (import.meta.env.VITE_REACT_DEMOS_BASE_URL || '') + 'assets/layout/card/coffee_first.jpg';
const sunnyImage = (import.meta.env.VITE_REACT_DEMOS_BASE_URL || '') + 'assets/layout/tabstrip/sunny.png';

const chipActions = [
    { label: 'Night mode', svgIcon: brightnessContrastIcon },
    { label: 'Set alarm', svgIcon: clockIcon },
    { label: 'Lock doors', svgIcon: lockIcon },
    { label: 'Turn on security', svgIcon: homeIcon }
];

const App = () => {
    const [clickedChip, setClickedChip] = React.useState<string | null>(null);

    React.useEffect(() => {
        if (!clickedChip) {
            return;
        }
        const timeout = setTimeout(() => setClickedChip(null), 1500);
        return () => clearTimeout(timeout);
    }, [clickedChip]);

    return (
        <>
            <Card orientation="horizontal" style={{ width: 390 }}>
                <CardImage src={coffeeFirst} alt="Coffee First" className="chip-card-media" />
                <div>
                    <CardHeader>
                        <CardTitle>Welcome Home</CardTitle>
                        <CardSubtitle>
                            <span>Friday, 7:30PM, Mostly Sunny </span>
                            <img src={sunnyImage} alt="Sunny weather icon" width="20" height="20" />
                            <span>23ºC</span>
                        </CardSubtitle>
                    </CardHeader>
                    <CardBody>
                        <div className="chip-actions">
                            {chipActions.map((chip) => (
                                <Chip
                                    key={chip.label}
                                    text={chip.label}
                                    svgIcon={chip.svgIcon}
                                    onClick={() => setClickedChip(chip.label)}
                                />
                            ))}
                        </div>
                    </CardBody>
                </div>
            </Card>
            <NotificationGroup style={{ left: '50%', bottom: 0, transform: 'translateX(-50%)' }}>
                {clickedChip && (
                    <Notification type={{ style: 'warning', icon: true }}>Chip is clicked: {clickedChip}</Notification>
                )}
            </NotificationGroup>
        </>
    );
};

export default App;
