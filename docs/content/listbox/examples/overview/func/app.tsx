import * as React from 'react';
import {
    ListBox,
    ListBoxToolbar,
    processListBoxData,
    processListBoxDragAndDrop,
    ListBoxToolbarClickEvent,
    ListBoxDragEvent,
    ListBoxItemClickEvent
} from '@progress/kendo-react-listbox';
import { SvgIcon } from '@progress/kendo-react-common';
import { paletteIcon, codeIcon, dashboardIcon, gearIcon, dataIcon } from '@progress/kendo-svg-icons';
import './styles.css';

interface Skill {
    id: number;
    name: string;
    category: string;
    level?: string;
    iconName?: string;
    selected?: boolean;
}

const iconMap: Record<string, object> = {
    palette: paletteIcon,
    code: codeIcon,
    dashboard: dashboardIcon,
    gear: gearIcon,
    database: dataIcon
};

const initialAvailable: Skill[] = [
    { id: 1, name: 'Angular', category: 'Frontend', level: 'Advanced', iconName: 'code', selected: false },
    { id: 2, name: 'React', category: 'Frontend', level: 'Intermediate', iconName: 'code', selected: false },
    { id: 3, name: 'Vue.js', category: 'Frontend', level: 'Beginner', iconName: 'code', selected: false },
    { id: 4, name: 'Node.js', category: 'Backend', level: 'Intermediate', iconName: 'gear', selected: false },
    { id: 5, name: 'Python', category: 'Backend', level: 'Advanced', iconName: 'gear', selected: false },
    { id: 6, name: 'Java', category: 'Backend', level: 'Intermediate', iconName: 'gear', selected: false },
    { id: 7, name: 'C#', category: 'Backend', level: 'Beginner', iconName: 'gear', selected: false },
    { id: 8, name: 'SQL', category: 'Database', level: 'Advanced', iconName: 'database', selected: false },
    { id: 9, name: 'MongoDB', category: 'Database', level: 'Intermediate', iconName: 'database', selected: false },
    { id: 10, name: 'PostgreSQL', category: 'Database', level: 'Intermediate', iconName: 'database', selected: false },
    { id: 11, name: 'Docker', category: 'DevOps', level: 'Intermediate', iconName: 'gear', selected: false },
    { id: 12, name: 'Kubernetes', category: 'DevOps', level: 'Beginner', iconName: 'gear', selected: false },
    { id: 13, name: 'AWS', category: 'Cloud', level: 'Intermediate', iconName: 'dashboard', selected: false },
    { id: 14, name: 'Azure', category: 'Cloud', level: 'Beginner', iconName: 'dashboard', selected: false },
    { id: 15, name: 'Git', category: 'Tools', level: 'Advanced', iconName: 'code', selected: false },
    { id: 16, name: 'Jenkins', category: 'DevOps', level: 'Beginner', iconName: 'gear', selected: false }
];

const initialChosen: Skill[] = [
    { id: 17, name: 'JavaScript', category: 'Frontend', level: 'Advanced', iconName: 'code', selected: false },
    { id: 18, name: 'TypeScript', category: 'Frontend', level: 'Advanced', iconName: 'code', selected: false },
    { id: 19, name: 'HTML/CSS', category: 'Frontend', level: 'Advanced', iconName: 'palette', selected: false }
];

const SELECTED_FIELD = 'selected';

const SkillItem = (props: any) => {
    const { dataItem, selected, ...others } = props;
    const icon = iconMap[dataItem.iconName || 'code'] || codeIcon;
    return (
        <li {...others}>
            <div className="skill-item">
                <SvgIcon icon={icon} className="skill-icon" />
                <span className="skill-name">{dataItem.name}</span>
                <span className="category-badge">{dataItem.category}</span>
            </div>
        </li>
    );
};

const App = () => {
    const [state, setState] = React.useState({
        available: initialAvailable,
        chosen: initialChosen,
        draggedItem: {} as Skill
    });

    const handleItemClick = (
        event: ListBoxItemClickEvent,
        data: 'available' | 'chosen',
        connectedData: 'available' | 'chosen'
    ) => {
        setState({
            ...state,
            [data]: state[data].map((item) => {
                if (item.id === event.dataItem.id) {
                    item[SELECTED_FIELD] = !item[SELECTED_FIELD];
                } else if (!event.nativeEvent.ctrlKey) {
                    item[SELECTED_FIELD] = false;
                }
                return item;
            }),
            [connectedData]: state[connectedData].map((item) => {
                item[SELECTED_FIELD] = false;
                return item;
            })
        });
    };

    const handleToolbarClick = (e: ListBoxToolbarClickEvent) => {
        const toolName = e.toolName || '';
        const result = processListBoxData(state.available, state.chosen, toolName, SELECTED_FIELD);
        setState({
            ...state,
            available: result.listBoxOneData,
            chosen: result.listBoxTwoData
        });
    };

    const handleDragStart = (e: ListBoxDragEvent) => {
        setState({ ...state, draggedItem: e.dataItem });
    };

    const handleDrop = (e: ListBoxDragEvent) => {
        const result = processListBoxDragAndDrop(state.available, state.chosen, state.draggedItem, e.dataItem, 'id');
        setState({
            ...state,
            available: result.listBoxOneData,
            chosen: result.listBoxTwoData
        });
    };

    return (
        <div className="skills-container">
            <div className="listbox-wrapper">
                <h4>Available Skills</h4>
                <ListBox
                    style={{ height: 330, width: 280 }}
                    data={state.available}
                    textField="name"
                    selectedField={SELECTED_FIELD}
                    item={SkillItem}
                    onItemClick={(e) => handleItemClick(e, 'available', 'chosen')}
                    onDragStart={handleDragStart}
                    onDrop={handleDrop}
                    toolbar={() => (
                        <ListBoxToolbar
                            tools={[
                                'moveUp',
                                'moveDown',
                                'transferTo',
                                'transferFrom',
                                'transferAllTo',
                                'transferAllFrom',
                                'remove'
                            ]}
                            data={state.available}
                            dataConnected={state.chosen}
                            onToolClick={handleToolbarClick}
                        />
                    )}
                />
            </div>
            <div className="listbox-wrapper">
                <h4>Chosen Skills</h4>
                <ListBox
                    style={{ height: 330, width: 280 }}
                    data={state.chosen}
                    textField="name"
                    selectedField={SELECTED_FIELD}
                    item={SkillItem}
                    onItemClick={(e) => handleItemClick(e, 'chosen', 'available')}
                    onDragStart={handleDragStart}
                    onDrop={handleDrop}
                />
            </div>
        </div>
    );
};

export default App;
