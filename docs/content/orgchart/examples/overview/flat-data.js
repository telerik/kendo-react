const baseUrl = import.meta.env.VITE_REACT_DEMOS_BASE_URL || '';
const avatar = (id) => `${baseUrl}assets/orgchart/team/${id}.png`;

export const flatdata = [
    {
        id: 1,
        name: 'Amelia Hartman',
        title: 'Chief Executive Officer',
        department: 'Executive',
        deptKey: 'executive',
        location: 'San Francisco, US',
        avatar: avatar(1)
    },
    {
        id: 2,
        name: 'Marcus Chen',
        title: 'VP of Engineering',
        department: 'Engineering',
        deptKey: 'engineering',
        location: 'Austin, US',
        parentId: 1,
        avatar: avatar(2)
    },
    {
        id: 3,
        name: 'Sofia Alvarez',
        title: 'VP of Product',
        department: 'Product',
        deptKey: 'product',
        location: 'Remote',
        parentId: 1,
        avatar: avatar(3)
    },
    {
        id: 4,
        name: 'David Okafor',
        title: 'VP of Marketing',
        department: 'Marketing',
        deptKey: 'marketing',
        location: 'London, UK',
        parentId: 1,
        avatar: avatar(4)
    },
    {
        id: 5,
        name: 'Priya Nair',
        title: 'Engineering Manager',
        department: 'Engineering',
        deptKey: 'engineering',
        location: 'Bangalore, IN',
        parentId: 2,
        avatar: avatar(5)
    },
    {
        id: 6,
        name: 'Liam Walsh',
        title: 'QA Lead',
        department: 'Quality',
        deptKey: 'quality',
        location: 'Dublin, IE',
        parentId: 2,
        avatar: avatar(6)
    },
    {
        id: 7,
        name: 'Elena Rossi',
        title: 'Senior Product Manager',
        department: 'Product',
        deptKey: 'product',
        location: 'Milan, IT',
        parentId: 3,
        avatar: avatar(7)
    }
];
