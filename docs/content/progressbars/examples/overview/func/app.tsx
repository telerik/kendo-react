import * as React from 'react';

import { ProgressBar, ChunkProgressBar } from '@progress/kendo-react-progressbars';
import { ResourceMetric, DeploymentTask, metrics as initialMetrics, deployments as initialDeployments } from './data';

import './styles.css';

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

const getMetricStyle = (value: number): React.CSSProperties => {
    if (value >= 70) { return { background: 'var(--kendo-color-error)' }; }
    if (value >= 40) { return { background: 'var(--kendo-color-warning)' }; }
    return { background: 'var(--kendo-color-success)' };
};

const getDeployStyle = (progress: number): React.CSSProperties => {
    if (progress >= 75) { return { background: 'var(--kendo-color-success)' }; }
    if (progress >= 50) { return { background: 'var(--kendo-color-info)' }; }
    return { background: 'var(--kendo-color-primary)' };
};

const App = () => {
    const [metrics, setMetrics] = React.useState<ResourceMetric[]>(initialMetrics);
    const [deployments, setDeployments] = React.useState<DeploymentTask[]>(initialDeployments);
    const [healthyNodes, setHealthyNodes] = React.useState(6);
    const totalNodes = 8;

    React.useEffect(() => {
        const intervalId = setInterval(() => {
            setMetrics((prev) =>
                prev.map((m) => ({
                    ...m,
                    value: clamp(m.value + Math.floor(Math.random() * 9) - 4, 15, 95) // NOSONAR
                }))
            );
            setDeployments((prev) =>
                prev.map((d) => ({
                    ...d,
                    progress: Math.min(100, d.progress + Math.floor(Math.random() * 5) + 1) // NOSONAR
                }))
            );
            setHealthyNodes((prev) => {
                const r = Math.random(); // NOSONAR
                let delta = 0;
                if (r > 0.7) { delta = -1; }
                else if (r > 0.5) { delta = 1; }
                return clamp(prev + delta, 4, 8);
            });
        }, 2000);

        return () => clearInterval(intervalId);
    }, []);

    return (
        <div className="dashboard">
            <div className="dashboard-header">
                <h2 className="dashboard-title">Cloud Server Monitor</h2>
                <span className="dashboard-badge">Live</span>
            </div>

            <div className="dashboard-body">
                <div className="metrics-row">
                    {metrics.map((metric) => (
                        <div key={metric.name} className="metric-cell">
                            <div className="metric-center">
                                <span className="metric-value">{metric.value}{metric.unit}</span>
                                <span className="metric-name">{metric.name}</span>
                            </div>
                            <ProgressBar
                                value={metric.value}
                                animation={true}
                                progressStyle={getMetricStyle(metric.value)}
                                labelVisible={false}
                            />
                            <span className="metric-detail">{metric.detail}</span>
                        </div>
                    ))}
                </div>

                <div className="section">
                    <div className="section-header">
                        <span className="section-title">Cluster Nodes</span>
                        <span className="section-subtitle">{healthyNodes} / {totalNodes} healthy</span>
                    </div>
                    <ChunkProgressBar
                        value={healthyNodes}
                        max={totalNodes}
                        chunkCount={totalNodes}
                    />
                </div>

                <div className="section">
                    <span className="section-title">Active Deployments</span>
                    <div className="deploy-list">
                        {deployments.map((task) => (
                            <div key={task.name} className="deploy-item">
                                <div className="deploy-meta">
                                    <span className="deploy-name">{task.name}</span>
                                    <span className="deploy-size">{task.size}</span>
                                </div>
                                <ProgressBar
                                    value={task.progress}
                                    animation={true}
                                    progressStyle={getDeployStyle(task.progress)}
                                    labelPlacement="end"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default App;
