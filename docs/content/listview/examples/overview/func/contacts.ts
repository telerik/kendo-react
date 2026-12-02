export interface TeamMember {
    id: number;
    name: string;
    role: string;
    department: string;
    email: string;
    phone: string;
    status: 'available' | 'busy' | 'away' | 'offline';
}

export const teamMembers: TeamMember[] = [
    {
        id: 1,
        name: 'Jenson Delaney',
        role: 'Senior Developer',
        department: 'Engineering',
        email: 'jenson.delaney@acme.io',
        phone: '+1 (555) 201-3040',
        status: 'available'
    },
    {
        id: 2,
        name: 'Amaya Coffey',
        role: 'Product Designer',
        department: 'Design',
        email: 'amaya.coffey@acme.io',
        phone: '+1 (555) 302-4150',
        status: 'busy'
    },
    {
        id: 3,
        name: 'Habib Joyce',
        role: 'Engineering Manager',
        department: 'Engineering',
        email: 'habib.joyce@acme.io',
        phone: '+1 (555) 403-5260',
        status: 'available'
    },
    {
        id: 4,
        name: 'Lilly-Ann Roche',
        role: 'QA Engineer',
        department: 'Quality',
        email: 'lilly-ann.roche@acme.io',
        phone: '+1 (555) 504-6370',
        status: 'away'
    },
    {
        id: 5,
        name: 'Giulia Haworth',
        role: 'UX Researcher',
        department: 'Design',
        email: 'giulia.haworth@acme.io',
        phone: '+1 (555) 605-7480',
        status: 'available'
    },
    {
        id: 6,
        name: 'Dawson Humphrey',
        role: 'DevOps Engineer',
        department: 'Infrastructure',
        email: 'dawson.humphrey@acme.io',
        phone: '+1 (555) 706-8590',
        status: 'offline'
    },
    {
        id: 7,
        name: 'Reilly McCullough',
        role: 'Frontend Developer',
        department: 'Engineering',
        email: 'reilly.mccullough@acme.io',
        phone: '+1 (555) 807-9601',
        status: 'busy'
    },
    {
        id: 8,
        name: 'Sofia Andersen',
        role: 'Backend Developer',
        department: 'Engineering',
        email: 'sofia.andersen@acme.io',
        phone: '+1 (555) 108-0712',
        status: 'available'
    },
    {
        id: 9,
        name: 'Marcus Chen',
        role: 'Data Analyst',
        department: 'Analytics',
        email: 'marcus.chen@acme.io',
        phone: '+1 (555) 209-1823',
        status: 'away'
    },
    {
        id: 10,
        name: 'Elena Petrov',
        role: 'Scrum Master',
        department: 'Engineering',
        email: 'elena.petrov@acme.io',
        phone: '+1 (555) 310-2934',
        status: 'available'
    },
    {
        id: 11,
        name: 'Kai Nakamura',
        role: 'Security Engineer',
        department: 'Infrastructure',
        email: 'kai.nakamura@acme.io',
        phone: '+1 (555) 411-3045',
        status: 'busy'
    },
    {
        id: 12,
        name: 'Priya Sharma',
        role: 'Technical Writer',
        department: 'Engineering',
        email: 'priya.sharma@acme.io',
        phone: '+1 (555) 512-4156',
        status: 'available'
    }
];
