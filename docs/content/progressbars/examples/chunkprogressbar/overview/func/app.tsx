import * as React from 'react';

import { ChunkProgressBar } from '@progress/kendo-react-progressbars';

import './styles.css';

interface CourseModule {
    name: string;
    lessons: number;
    completedLessons: number;
}

const initialModules: CourseModule[] = [
    { name: 'HTML & CSS Fundamentals', lessons: 8, completedLessons: 8 },
    { name: 'JavaScript Essentials', lessons: 10, completedLessons: 10 },
    { name: 'TypeScript Deep Dive', lessons: 6, completedLessons: 4 },
    { name: 'React Components', lessons: 8, completedLessons: 3 },
    { name: 'State Management', lessons: 5, completedLessons: 0 }
];

const getProgressStyle = (mod: CourseModule): React.CSSProperties => {
    const ratio = mod.completedLessons / mod.lessons;
    if (ratio >= 1) {
        return { background: 'var(--kendo-color-success)' };
    }
    if (ratio >= 0.5) {
        return { background: 'var(--kendo-color-primary)' };
    }
    return { background: 'var(--kendo-color-warning)' };
};

const calcOverall = (modules: CourseModule[]): number => {
    const total = modules.reduce((sum, m) => sum + m.lessons, 0);
    const done = modules.reduce((sum, m) => sum + m.completedLessons, 0);
    return Math.round((done / total) * 100);
};

const App = () => {
    const [modules, setModules] = React.useState<CourseModule[]>(initialModules);

    const overallProgress = calcOverall(modules);

    React.useEffect(() => {
        const intervalId = setInterval(() => {
            setModules((prev) => {
                const firstIncomplete = prev.find((m) => m.completedLessons < m.lessons);
                if (!firstIncomplete) {
                    return prev;
                }
                return prev.map((m) =>
                    m.name === firstIncomplete.name ? { ...m, completedLessons: m.completedLessons + 1 } : m
                );
            });
        }, 3000);

        return () => clearInterval(intervalId);
    }, []);

    return (
        <div className="demo-container">
            <div className="course-header">
                <h3 className="course-title">Frontend Development Path</h3>
                <span className="course-progress">{overallProgress}% complete</span>
            </div>

            <div className="modules-list">
                {modules.map((mod) => (
                    <div key={mod.name} className="module-item">
                        <div className="module-info">
                            <span className="module-name">{mod.name}</span>
                            <span className="module-status">
                                {mod.completedLessons} / {mod.lessons} lessons
                            </span>
                        </div>
                        <ChunkProgressBar
                            value={mod.completedLessons}
                            max={mod.lessons}
                            chunkCount={mod.lessons}
                            progressStyle={getProgressStyle(mod)}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default App;
