export interface Item {
    title: string;
    url: string;
}

export const items: Item[] = [
    { title: 'Technology', url: (import.meta.env.VITE_REACT_DEMOS_BASE_URL || '') + 'assets/scrollview/tech.jpg' },
    { title: 'Logistics', url: (import.meta.env.VITE_REACT_DEMOS_BASE_URL || '') + 'assets/scrollview/logistics.jpg' },
    {
        title: 'Collaboration',
        url: (import.meta.env.VITE_REACT_DEMOS_BASE_URL || '') + 'assets/scrollview/collaboration.jpg'
    }
];
