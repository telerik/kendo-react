import * as React from 'react';

import { Button } from '@progress/kendo-react-buttons';

import './styles.css';

const sportsUrl = 'https://demos.telerik.com/kendo-ui/content/shared/icons/sports/';
const sports = [
    { name: 'Snowboarding', image: 'snowboarding.png' },
    { name: 'Golf', image: 'golf.png' },
    { name: 'Swimming', image: 'swimming.png' }
];

const App = () => {
    return (
        <div className="example">
            {sports.map((sport) => (
                <div key={sport.name}>
                    <Button imageUrl={sportsUrl + sport.image} imageAlt={sport.name}>
                        {sport.name}
                    </Button>
                    <Button imageUrl={sportsUrl + sport.image} imageAlt={sport.name} title={sport.name} />
                </div>
            ))}
        </div>
    );
};

export default App;
