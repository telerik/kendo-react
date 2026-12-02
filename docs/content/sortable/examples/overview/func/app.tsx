import * as React from 'react';
import {
    Sortable,
    SortableItemUIProps,
    SortableOnDragStartEvent,
    SortableOnDragOverEvent,
    SortableOnNavigateEvent
} from '@progress/kendo-react-sortable';
import { Task, Column, initialColumns } from './data';
import './styles.css';

interface DraggedTask {
    task: Task;
    fromColumn: string;
}

const TaskCard = (props: SortableItemUIProps) => {
    const { isActive, style, attributes, dataItem, forwardRef } = props;
    const task = dataItem as Task;

    return (
        <div
            ref={forwardRef}
            {...attributes}
            style={style}
            className={`task-card pri-${task.priority}${isActive ? ' active' : ''}`}
        >
            <div className="card-body">
                <div className="card-top">
                    <span className={`task-tag tag-${task.tag}`}>{task.tag}</span>
                    <img
                        className="avatar"
                        src={task.avatarUrl}
                        alt={task.assignee}
                        title={task.assignee}
                        width={26}
                        height={26}
                    />
                </div>
                <span className="task-title">{task.title}</span>
            </div>
        </div>
    );
};

const App = () => {
    const [columns, setColumns] = React.useState<Column[]>(initialColumns);
    const [draggedTask, setDraggedTask] = React.useState<DraggedTask | null>(null);
    const [dragOverColumn, setDragOverColumn] = React.useState<string | null>(null);

    const columnElements = React.useRef<Record<string, HTMLDivElement | null>>({});
    const dragOverColumnRef = React.useRef<string | null>(null);

    const updateColumn = (colName: string, newTasks: Task[]) => {
        setColumns((prev) => prev.map((c) => (c.name === colName ? { ...c, tasks: newTasks } : c)));
    };

    const moveTaskToColumn = (task: Task, fromColumn: string, toColumn: string) => {
        setColumns((prev) =>
            prev.map((column) => {
                if (column.name === fromColumn) {
                    return { ...column, tasks: column.tasks.filter((t) => t.id !== task.id) };
                }
                if (column.name === toColumn) {
                    return { ...column, tasks: [...column.tasks, task] };
                }
                return column;
            })
        );
    };

    const handleDragStart = (colName: string) => (event: SortableOnDragStartEvent) => {
        const column = columns.find((c) => c.name === colName);
        const task = column?.tasks[event.prevIndex];

        if (task) {
            setDraggedTask({ task, fromColumn: colName });
        }
    };

    const handleDragOver = (colName: string) => (event: SortableOnDragOverEvent) => {
        updateColumn(colName, event.newState as Task[]);
    };

    const handleNavigate = (colName: string) => (event: SortableOnNavigateEvent) => {
        updateColumn(colName, event.newState as Task[]);
    };

    React.useEffect(() => {
        if (!draggedTask) {
            return;
        }

        const findColumnAt = (clientX: number, clientY: number) => {
            const match = Object.entries(columnElements.current).find(([, element]) => {
                if (!element) {
                    return false;
                }

                const rect = element.getBoundingClientRect();
                return clientX >= rect.left && clientX <= rect.right && clientY >= rect.top && clientY <= rect.bottom;
            });

            return match ? match[0] : null;
        };

        const handlePointerMove = (event: MouseEvent) => {
            const colName = findColumnAt(event.clientX, event.clientY);
            dragOverColumnRef.current = colName;
            setDragOverColumn(colName);
        };

        const handlePointerUp = () => {
            const targetColumn = dragOverColumnRef.current;

            if (targetColumn && targetColumn !== draggedTask.fromColumn) {
                moveTaskToColumn(draggedTask.task, draggedTask.fromColumn, targetColumn);
            }

            dragOverColumnRef.current = null;
            setDraggedTask(null);
            setDragOverColumn(null);
        };

        document.addEventListener('mousemove', handlePointerMove);
        document.addEventListener('mouseup', handlePointerUp);

        return () => {
            document.removeEventListener('mousemove', handlePointerMove);
            document.removeEventListener('mouseup', handlePointerUp);
        };
    }, [draggedTask]);

    return (
        <div className="kanban-board">
            {columns.map((column) => (
                <div
                    key={column.name}
                    ref={(element) => (columnElements.current[column.name] = element)}
                    className={`kanban-column${dragOverColumn === column.name ? ' drag-over' : ''}`}
                >
                    <div className="column-header">
                        <span className="column-title">{column.name}</span>
                        <span className="column-count">{column.tasks.length}</span>
                    </div>
                    <Sortable
                        idField="id"
                        data={column.tasks}
                        itemUI={TaskCard}
                        animation={true}
                        navigation={true}
                        onDragStart={handleDragStart(column.name)}
                        onDragOver={handleDragOver(column.name)}
                        onNavigate={handleNavigate(column.name)}
                    />
                </div>
            ))}
        </div>
    );
};

export default App;
