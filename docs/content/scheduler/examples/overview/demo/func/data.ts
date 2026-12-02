export interface Employee {
    text: string;
    value: number;
    color: string;
}

export interface OverviewEvent {
    id: number;
    title: string;
    description: string;
    start: Date;
    end: Date;
    employeeId: number;
    readonly?: boolean;
}

export const displayDate = new Date(2025, 8, 16);

export const employees: Employee[] = [
    {
        text: 'Sofia Mitchell',
        value: 1,
        color: '#5B4BC4'
    },
    {
        text: 'Amelia Rodriguez',
        value: 4,
        color: '#8735B2'
    },
    {
        text: 'Noah Anderson',
        value: 6,
        color: '#00765D'
    }
];

export const events: OverviewEvent[] = [
    {
        id: 1,
        title: 'Sprint Planning',
        description: 'Plan upcoming sprint tasks and assignments',
        start: new Date(2025, 8, 16, 9, 0),
        end: new Date(2025, 8, 16, 13, 30),
        employeeId: 1
    },
    {
        id: 2,
        title: 'Code Review',
        description: 'Review pull requests and discuss improvements',
        start: new Date(2025, 8, 16, 14, 0),
        end: new Date(2025, 8, 16, 15, 0),
        employeeId: 1
    },
    {
        id: 3,
        title: 'Daily Standup',
        description: 'Team synchronization meeting',
        start: new Date(2025, 8, 17, 9, 0),
        end: new Date(2025, 8, 17, 9, 30),
        employeeId: 1
    },
    {
        id: 4,
        title: 'Architecture Review',
        description: 'Review system architecture for new features',
        start: new Date(2025, 8, 17, 14, 30),
        end: new Date(2025, 8, 17, 16, 0),
        employeeId: 1
    },
    {
        id: 5,
        title: 'Tech Talk',
        description: 'Present new technology trends to the team',
        start: new Date(2025, 8, 18, 10, 0),
        end: new Date(2025, 8, 18, 11, 30),
        employeeId: 1
    },
    {
        id: 6,
        title: 'Bug Triage',
        description: 'Review and prioritize bug reports',
        start: new Date(2025, 8, 18, 15, 0),
        end: new Date(2025, 8, 18, 16, 0),
        employeeId: 1
    },
    {
        id: 7,
        title: 'One-on-One',
        description: 'Weekly check-in with team lead',
        start: new Date(2025, 8, 19, 11, 0),
        end: new Date(2025, 8, 19, 11, 30),
        employeeId: 1
    },
    {
        id: 8,
        title: 'Demo Preparation',
        description: 'Prepare demo for stakeholder presentation',
        start: new Date(2025, 8, 20, 13, 0),
        end: new Date(2025, 8, 20, 15, 0),
        employeeId: 1
    },
    {
        id: 9,
        title: 'Campaign Strategy Meeting (readonly)',
        description: 'Plan Q4 marketing campaigns',
        start: new Date(2025, 8, 16, 10, 0),
        end: new Date(2025, 8, 16, 11, 30),
        employeeId: 4,
        readonly: true
    },
    {
        id: 10,
        title: 'Content Review',
        description: 'Review marketing materials for upcoming launch',
        start: new Date(2025, 8, 16, 15, 0),
        end: new Date(2025, 8, 16, 16, 30),
        employeeId: 4
    },
    {
        id: 11,
        title: 'Brand Guidelines Review',
        description: 'Update brand guidelines for new campaign',
        start: new Date(2025, 8, 17, 9, 30),
        end: new Date(2025, 8, 17, 11, 0),
        employeeId: 4
    },
    {
        id: 12,
        title: 'Social Media Planning',
        description: 'Plan social media content calendar',
        start: new Date(2025, 8, 17, 13, 0),
        end: new Date(2025, 8, 17, 14, 30),
        employeeId: 4
    },
    {
        id: 13,
        title: 'Market Research Review',
        description: 'Analyze latest market research findings',
        start: new Date(2025, 8, 18, 9, 0),
        end: new Date(2025, 8, 18, 10, 30),
        employeeId: 4
    },
    {
        id: 14,
        title: 'Creative Brainstorming',
        description: 'Brainstorm creative concepts for new campaign',
        start: new Date(2025, 8, 18, 14, 0),
        end: new Date(2025, 8, 18, 16, 0),
        employeeId: 4
    },
    {
        id: 15,
        title: 'Partner Meeting',
        description: 'Meet with external marketing partners',
        start: new Date(2025, 8, 19, 10, 0),
        end: new Date(2025, 8, 19, 12, 0),
        employeeId: 4
    },
    {
        id: 16,
        title: 'Campaign Launch Prep',
        description: 'Final preparations for campaign launch',
        start: new Date(2025, 8, 20, 9, 30),
        end: new Date(2025, 8, 20, 11, 30),
        employeeId: 4
    },
    {
        id: 17,
        title: 'Client Presentation',
        description: 'Present solution to major prospective client',
        start: new Date(2025, 8, 16, 9, 30),
        end: new Date(2025, 8, 16, 11, 0),
        employeeId: 6
    },
    {
        id: 18,
        title: 'Sales Strategy',
        description: 'Discuss quarterly sales targets and strategies',
        start: new Date(2025, 8, 16, 13, 30),
        end: new Date(2025, 8, 16, 15, 0),
        employeeId: 6
    },
    {
        id: 19,
        title: 'Lead Follow-up',
        description: 'Follow up with potential clients from trade show',
        start: new Date(2025, 8, 17, 10, 0),
        end: new Date(2025, 8, 17, 11, 30),
        employeeId: 6
    },
    {
        id: 20,
        title: 'Pipeline Review',
        description: 'Review sales pipeline and forecast',
        start: new Date(2025, 8, 17, 15, 30),
        end: new Date(2025, 8, 17, 16, 30),
        employeeId: 6
    },
    {
        id: 21,
        title: 'Customer Demo',
        description: 'Product demonstration for interested prospect',
        start: new Date(2025, 8, 18, 11, 0),
        end: new Date(2025, 8, 18, 12, 30),
        employeeId: 6
    },
    {
        id: 22,
        title: 'Proposal Writing',
        description: 'Prepare detailed proposal for enterprise client',
        start: new Date(2025, 8, 18, 13, 30),
        end: new Date(2025, 8, 18, 15, 30),
        employeeId: 6
    },
    {
        id: 23,
        title: 'Team Sales Meeting',
        description: 'Weekly sales team coordination meeting',
        start: new Date(2025, 8, 19, 9, 0),
        end: new Date(2025, 8, 19, 10, 0),
        employeeId: 6
    },
    {
        id: 24,
        title: 'Client Negotiation',
        description: 'Contract negotiation with key client',
        start: new Date(2025, 8, 19, 14, 0),
        end: new Date(2025, 8, 19, 16, 0),
        employeeId: 6
    },
    {
        id: 25,
        title: 'CRM Training',
        description: 'Training session on new CRM features',
        start: new Date(2025, 8, 20, 10, 0),
        end: new Date(2025, 8, 20, 12, 0),
        employeeId: 6
    }
];
