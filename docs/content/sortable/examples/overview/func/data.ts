const baseUrl = import.meta.env.VITE_REACT_DEMOS_BASE_URL || '';
const getAvatarUrl = (avatar: string) => `${baseUrl}assets/diagram/avatars-circular/${avatar}.png`;

export interface Task {
    id: number;
    title: string;
    priority: 'high' | 'medium' | 'low';
    assignee: string;
    avatar: string;
    tag: string;
    avatarUrl: string;
}

export interface Column {
    name: string;
    tasks: Task[];
}

export const initialColumns: Column[] = [
    {
        name: 'Backlog',
        tasks: [
            {
                id: 1,
                title: 'Research competitor pricing models',
                priority: 'low',
                assignee: 'Amelia',
                avatar: 'amelia',
                tag: 'Research',
                avatarUrl: getAvatarUrl('amelia')
            },
            {
                id: 2,
                title: 'Draft Q3 marketing brief',
                priority: 'medium',
                assignee: 'Elias',
                avatar: 'elias',
                tag: 'Marketing',
                avatarUrl: getAvatarUrl('elias')
            },
            {
                id: 3,
                title: 'Audit accessibility on checkout flow',
                priority: 'high',
                assignee: 'Jane',
                avatar: 'jane',
                tag: 'QA',
                avatarUrl: getAvatarUrl('jane')
            },
            {
                id: 4,
                title: 'Update brand style guide',
                priority: 'low',
                assignee: 'Lena',
                avatar: 'lena',
                tag: 'Design',
                avatarUrl: getAvatarUrl('lena')
            }
        ]
    },
    {
        name: 'In Progress',
        tasks: [
            {
                id: 5,
                title: 'Build user profile settings page',
                priority: 'high',
                assignee: 'Liam',
                avatar: 'liam',
                tag: 'Dev',
                avatarUrl: getAvatarUrl('liam')
            },
            {
                id: 6,
                title: 'Optimize image upload pipeline',
                priority: 'medium',
                assignee: 'Kapoor',
                avatar: 'kapoor',
                tag: 'Dev',
                avatarUrl: getAvatarUrl('kapoor')
            },
            {
                id: 7,
                title: 'Finalize Q2 revenue report',
                priority: 'high',
                assignee: 'Zara',
                avatar: 'zara',
                tag: 'Finance',
                avatarUrl: getAvatarUrl('zara')
            }
        ]
    },
    {
        name: 'Done',
        tasks: [
            {
                id: 8,
                title: 'Migrate database to PostgreSQL 16',
                priority: 'high',
                assignee: 'Noah',
                avatar: 'noah',
                tag: 'DevOps',
                avatarUrl: getAvatarUrl('noah')
            },
            {
                id: 9,
                title: 'Launch referral program landing page',
                priority: 'medium',
                assignee: 'Amelia',
                avatar: 'amelia',
                tag: 'Marketing',
                avatarUrl: getAvatarUrl('amelia')
            },
            {
                id: 10,
                title: 'Fix timezone bug in scheduler',
                priority: 'high',
                assignee: 'Leo',
                avatar: 'leo',
                tag: 'Dev',
                avatarUrl: getAvatarUrl('leo')
            },
            {
                id: 11,
                title: 'Conduct usability test round 3',
                priority: 'low',
                assignee: 'Isabella',
                avatar: 'isabella',
                tag: 'Research',
                avatarUrl: getAvatarUrl('isabella')
            }
        ]
    }
];
