export interface ResourceMetric {
    name: string;
    value: number;
    unit: string;
    detail: string;
}

export interface DeploymentTask {
    name: string;
    size: string;
    progress: number;
}

export const metrics: ResourceMetric[] = [
    { name: 'CPU', value: 79, unit: '%', detail: '8 cores' },
    { name: 'Memory', value: 34, unit: '%', detail: '19.5 / 32 GB' },
    { name: 'Network', value: 59, unit: '%', detail: '8.8 / 10 Gbps' }
];

export const deployments: DeploymentTask[] = [
    { name: 'api-gateway v2.4.1', size: '124 MB', progress: 82 },
    { name: 'auth-service v1.8.0', size: '89 MB', progress: 54 },
    { name: 'frontend-app v3.1.0', size: '256 MB', progress: 27 }
];
