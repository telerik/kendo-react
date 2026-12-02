import * as React from 'react';
import { Button } from '@progress/kendo-react-buttons';
import { saveAs, encodeBase64 } from '@progress/kendo-file-saver';
import './styles.css';

interface PlayerProfile {
    name: string;
    level: string;
    rank: number;
    score: number;
    achievements: string[];
}

const profile: PlayerProfile = {
    name: 'Alice Nakamura',
    level: 'Gold',
    rank: 12,
    score: 4820,
    achievements: ['Speedrunner', 'Perfectionist', 'Explorer']
};

const profileJson = JSON.stringify(profile, null, 2);

const initials = profile.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .toUpperCase();

const App = () => {
    const handleSave = () => {
        const dataURI = 'data:application/json;base64,' + encodeBase64(profileJson);
        saveAs(dataURI, 'profile.json');
    };

    return (
        <div className="demo-container">
            <div className="profile-card">
                <div className="avatar">{initials}</div>
                <div className="profile-details">
                    <div className="profile-name-row">
                        <span className="profile-name">{profile.name}</span>
                        <span className="level-badge">{profile.level}</span>
                    </div>
                    <div className="profile-stats">
                        <span>Rank #{profile.rank}</span>
                        <span>{profile.score} pts</span>
                    </div>
                    <div className="achievements">
                        {profile.achievements.map((achievement) => (
                            <span className="achievement-tag" key={achievement}>
                                {achievement}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
            <Button themeColor="primary" onClick={handleSave}>
                Save as JSON
            </Button>
        </div>
    );
};

export default App;
