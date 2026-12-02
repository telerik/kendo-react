import * as React from 'react';
import { createDataTree } from '@progress/kendo-react-data-tools';
import {
    OrgChart,
    OrgChartExpandChangeEvent,
    OrgChartItemRenderProps,
    processOrgChartItems
} from '@progress/kendo-react-orgchart';
import { flatdata } from './flat-data';
import './styles.css';

const idField = 'id';
const childrenField = 'employees';
const titleField = 'name';
const subtitleField = 'title';
const avatarField = 'avatar';
const expandField = 'expanded';

const MemberCard = (props: OrgChartItemRenderProps) => {
    const item = props.item || {};

    return (
        <div className="member-card">
            <span className="member-card__avatar">
                <img src={item.avatar} alt={item.name} />
            </span>
            <div className="member-card__info">
                <span className="member-card__name">{item.name}</span>
                <span className="member-card__role">{item.title}</span>
                <span className="member-card__location">{item.location}</span>
                <span className={`member-card__dept member-card__dept--${item.deptKey}`}>{item.department}</span>
            </div>
        </div>
    );
};

const App = () => {
    const [expand, setExpand] = React.useState({ ids: [1, 2, 3], idField: 'id' });

    const onExpandChange = (event: OrgChartExpandChangeEvent) => {
        const ids = [...expand.ids];
        const index = ids.indexOf(event.item.id);
        if (index === -1) {
            ids.push(event.item.id);
        } else {
            ids.splice(index, 1);
        }
        setExpand({ ids, idField: 'id' });
    };

    const expandedData = React.useMemo(() => {
        const treeData = createDataTree(
            flatdata,
            (i) => i.id,
            (i) => i.parentId,
            childrenField
        );
        return processOrgChartItems(treeData, {
            expand,
            childrenField
        });
    }, [expand]);

    return (
        <div className="orgchart-demo">
            <div className="orgchart-demo__header">
                <span className="orgchart-demo__title">TechNova Inc.</span>
                <span className="orgchart-demo__subtitle">Click the expand buttons to explore the hierarchy.</span>
            </div>
            <div className="orgchart-demo__canvas">
                <OrgChart
                    data={expandedData}
                    navigatable={true}
                    idField={idField}
                    childrenField={childrenField}
                    titleField={titleField}
                    subtitleField={subtitleField}
                    avatarField={avatarField}
                    expandField={expandField}
                    itemRender={MemberCard}
                    cardWidth={250}
                    cardHeight={130}
                    onExpandChange={onExpandChange}
                />
            </div>
        </div>
    );
};

export default App;
