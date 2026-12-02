import * as React from 'react';

import { ExpansionPanel, ExpansionPanelContent, ExpansionPanelActionEvent } from '@progress/kendo-react-layout';
import { data } from './data';
import './styles.css';

const App = () => {
    const [expanded, setExpanded] = React.useState('Brazil');

    return (
        <div className="wrapper">
            {data.map((item) => (
                <ExpansionPanel
                    title={item.country}
                    subtitle={item.continent}
                    expanded={expanded === item.id}
                    animation={true}
                    tabIndex={0}
                    key={item.id}
                    onAction={(event: ExpansionPanelActionEvent) => {
                        setExpanded(event.expanded ? '' : item.id);
                    }}
                >
                    <ExpansionPanelContent>
                        <div className="content">
                            <div className="image-container">
                                <img src={item.imageUrl} alt={`KendoReact Layout ${item.country}`} />
                            </div>
                            <span className="content-text">{item.text}</span>
                        </div>
                    </ExpansionPanelContent>
                </ExpansionPanel>
            ))}
        </div>
    );
};

export default App;
