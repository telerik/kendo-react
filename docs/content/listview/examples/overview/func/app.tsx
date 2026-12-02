import * as React from 'react';
import { ListView, ListViewItemProps } from '@progress/kendo-react-listview';
import { Avatar } from '@progress/kendo-react-layout';
import { Pager, PageChangeEvent } from '@progress/kendo-react-data-tools';
import { Button } from '@progress/kendo-react-buttons';
import { TextBox } from '@progress/kendo-react-inputs';
import { DropDownList } from '@progress/kendo-react-dropdowns';
import { SvgIcon } from '@progress/kendo-react-common';
import { pencilIcon, trashIcon, envelopeIcon, checkIcon, cancelIcon } from '@progress/kendo-svg-icons';

import { teamMembers as initialMembers, TeamMember } from './contacts';
import './styles.css';

const statuses = ['available', 'busy', 'away', 'offline'];

const getAvatarUrl = (id: number) => {
    const avatarId = ((id - 1) % 7) + 1;
    return `${import.meta.env.VITE_REACT_DEMOS_BASE_URL || ''}assets/listview/contacts/${avatarId}.png`;
};

interface MemberItemProps extends ListViewItemProps {
    dataItem: TeamMember;
    isEditing: boolean;
    onEdit: (item: TeamMember) => void;
    onRemove: (item: TeamMember) => void;
    onSave: (item: TeamMember) => void;
    onCancel: () => void;
}

const MemberItem = (props: MemberItemProps) => {
    const { dataItem, isEditing, onEdit, onRemove, onSave, onCancel } = props;
    const [draft, setDraft] = React.useState<TeamMember>(dataItem);

    React.useEffect(() => {
        setDraft(dataItem);
    }, [dataItem]);

    const handleChange = (field: keyof TeamMember, value: any) => {
        setDraft((prev) => ({ ...prev, [field]: value }));
    };

    if (isEditing) {
        return (
            <div className="member-card edit-mode">
                <Avatar type="img" className="member-avatar">
                    <img src={getAvatarUrl(dataItem.id)} alt={dataItem.name} />
                </Avatar>
                <div className="edit-fields">
                    <div className="edit-row">
                        <TextBox
                            value={draft.name}
                            placeholder="Name"
                            style={{ width: 180 }}
                            onChange={(e) => handleChange('name', e.value)}
                        />
                        <DropDownList
                            data={statuses}
                            value={draft.status}
                            style={{ width: 130 }}
                            onChange={(e) => handleChange('status', e.value)}
                        />
                    </div>
                    <div className="edit-row">
                        <TextBox
                            value={draft.role}
                            placeholder="Role"
                            style={{ width: 180 }}
                            onChange={(e) => handleChange('role', e.value)}
                        />
                        <TextBox
                            value={draft.department}
                            placeholder="Department"
                            style={{ width: 150 }}
                            onChange={(e) => handleChange('department', e.value)}
                        />
                    </div>
                    <div className="edit-row">
                        <TextBox
                            value={draft.email}
                            placeholder="Email"
                            style={{ width: 220 }}
                            onChange={(e) => handleChange('email', e.value)}
                        />
                        <TextBox
                            value={draft.phone}
                            placeholder="Phone"
                            style={{ width: 160 }}
                            onChange={(e) => handleChange('phone', e.value)}
                        />
                    </div>
                </div>
                <div className="member-actions">
                    <Button
                        fillMode="flat"
                        themeColor="primary"
                        svgIcon={checkIcon}
                        aria-label="Save"
                        onClick={() => onSave(draft)}
                    />
                    <Button fillMode="flat" svgIcon={cancelIcon} aria-label="Cancel" onClick={onCancel} />
                </div>
            </div>
        );
    }

    return (
        <div className="member-card">
            <Avatar type="img" className="member-avatar">
                <img src={getAvatarUrl(dataItem.id)} alt={dataItem.name} />
            </Avatar>
            <div className="member-info">
                <div className="member-name-row">
                    <span className="member-name">{dataItem.name}</span>
                    <span className={`status-badge status-${dataItem.status}`}>{dataItem.status}</span>
                </div>
                <span className="member-role">
                    {dataItem.role} · {dataItem.department}
                </span>
                <div className="member-contact">
                    <span className="contact-item">
                        <SvgIcon icon={envelopeIcon} size="small" />
                        {dataItem.email}
                    </span>
                    <span className="contact-item">{dataItem.phone}</span>
                </div>
            </div>
            <div className="member-actions">
                <Button
                    fillMode="flat"
                    svgIcon={pencilIcon}
                    aria-label={`Edit ${dataItem.name}`}
                    onClick={() => onEdit(dataItem)}
                />
                <Button
                    fillMode="flat"
                    svgIcon={trashIcon}
                    themeColor="error"
                    aria-label={`Remove ${dataItem.name}`}
                    onClick={() => onRemove(dataItem)}
                />
            </div>
        </div>
    );
};

const App = () => {
    const [members, setMembers] = React.useState<TeamMember[]>(initialMembers);
    const [editedId, setEditedId] = React.useState<number | null>(null);
    const [page, setPage] = React.useState({ skip: 0, take: 5 });

    const { skip, take } = page;

    const handlePageChange = (e: PageChangeEvent) => {
        setEditedId(null);
        setPage({ skip: e.skip, take: e.take });
    };

    const handleEdit = (item: TeamMember) => setEditedId(item.id);
    const handleCancel = () => setEditedId(null);

    const handleSave = (item: TeamMember) => {
        setMembers((prev) => prev.map((m) => (m.id === item.id ? item : m)));
        setEditedId(null);
    };

    const handleRemove = (item: TeamMember) => {
        setMembers((prev) => prev.filter((m) => m.id !== item.id));
        setEditedId(null);
    };

    const MyHeader = React.useCallback(
        () => (
            <div className="list-header">
                <span className="list-title">Team Directory</span>
                <span className="list-count">{members.length} members</span>
            </div>
        ),
        [members.length]
    );

    const MyFooter = React.useCallback(
        () => (
            <div className="list-footer">
                Showing {Math.min(take, members.length - skip)} of {members.length} team members
            </div>
        ),
        [take, members.length, skip]
    );

    const ItemRender = React.useCallback(
        (props: ListViewItemProps) => (
            <MemberItem
                {...props}
                dataItem={props.dataItem as TeamMember}
                isEditing={(props.dataItem as TeamMember).id === editedId}
                onEdit={handleEdit}
                onRemove={handleRemove}
                onSave={handleSave}
                onCancel={handleCancel}
            />
        ),
        [editedId]
    );

    return (
        <div className="demo-container">
            <ListView
                data={members.slice(skip, skip + take)}
                item={ItemRender}
                header={MyHeader}
                footer={MyFooter}
                style={{ width: '100%' }}
                aria-label="Team member directory"
            />
            <Pager
                className="k-listview-pager"
                skip={skip}
                take={take}
                total={members.length}
                onPageChange={handlePageChange}
            />
        </div>
    );
};

export default App;
