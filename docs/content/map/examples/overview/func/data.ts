export interface Property {
    id: number;
    title: string;
    address: string;
    price: string;
    beds: number;
    baths: number;
    sqft: number;
    image: string;
    latlng: number[];
    seller: string;
    avatar: string;
}

export const properties: Property[] = [
    {
        id: 1,
        title: 'Modern Waterfront Villa',
        address: '1250 Marina Blvd, San Francisco, CA',
        price: '$2,450,000',
        beds: 4,
        baths: 3,
        sqft: 3200,
        image: 'residence-1.png',
        latlng: [37.795, -122.437],
        seller: 'Sarah M.',
        avatar: 'isabella.png'
    },
    {
        id: 2,
        title: 'Downtown Luxury Apartment',
        address: '580 Market St, San Francisco, CA',
        price: '$1,150,000',
        beds: 2,
        baths: 2,
        sqft: 1450,
        image: 'residence-2.png',
        latlng: [37.785, -122.41],
        seller: 'James R.',
        avatar: 'elias.png'
    },
    {
        id: 3,
        title: 'Pacific Heights Penthouse',
        address: '2200 Pacific Ave, San Francisco, CA',
        price: '$3,800,000',
        beds: 3,
        baths: 3,
        sqft: 2800,
        image: 'residence-3.png',
        latlng: [37.79, -122.438],
        seller: 'Linda C.',
        avatar: 'zara.png'
    },
    {
        id: 4,
        title: 'Sunset District Family Home',
        address: '1435 Irving St, San Francisco, CA',
        price: '$1,680,000',
        beds: 4,
        baths: 2,
        sqft: 2100,
        image: 'residence-4.png',
        latlng: [37.778, -122.455],
        seller: 'Martin M.',
        avatar: 'liam.png'
    }
];
