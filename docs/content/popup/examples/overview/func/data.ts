const baseUrl = import.meta.env.VITE_REACT_DEMOS_BASE_URL || '';

export interface ProductColor {
    name: string;
    hex: string;
}

export interface Product {
    id: number;
    name: string;
    brand: string;
    price: number;
    originalPrice: number;
    rating: number;
    reviews: number;
    badge?: string;
    badgeType?: 'sale' | 'new' | 'hot';
    description: string;
    colors: ProductColor[];
    sizes: string[];
    image: string;
}

export const PRODUCTS: Product[] = [
    {
        id: 1,
        name: 'Linen Shirt',
        brand: 'Nordvik Studio',
        price: 79,
        originalPrice: 110,
        rating: 4.6,
        reviews: 128,
        badge: '−28%',
        badgeType: 'sale',
        description:
            'Long-sleeve button-up in 100% washed linen. Relaxed fit with a point collar and single chest pocket — pairs effortlessly over a white tee.',
        colors: [
            { name: 'Navy', hex: '#2d4263' },
            { name: 'Stone', hex: '#b8a99a' },
            { name: 'Ivory', hex: '#f5f0e8' },
            { name: 'Olive', hex: '#6b7c5c' }
        ],
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        image: `${baseUrl}assets/popup/shirt.jpg`
    },
    {
        id: 2,
        name: 'Low-Top Leather Sneaker',
        brand: 'Stridelab',
        price: 195,
        originalPrice: 195,
        rating: 4.8,
        reviews: 342,
        badge: 'New',
        badgeType: 'new',
        description:
            'Low-top sneaker with a suede toe cap, leather upper, and orange heel tab. Clean white cupsole completes the look.',
        colors: [
            { name: 'Tan / Orange', hex: '#c9b99a' },
            { name: 'All White', hex: '#f0f0f0' },
            { name: 'Black', hex: '#1a1a1a' }
        ],
        sizes: ['40', '41', '42', '43', '44', '45'],
        image: `${baseUrl}assets/popup/shoes.jpg`
    },
    {
        id: 3,
        name: 'Knitted Sweater',
        brand: 'Hawthorn & Co.',
        price: 98,
        originalPrice: 130,
        rating: 4.4,
        reviews: 89,
        badge: 'Hot',
        badgeType: 'hot',
        description:
            'Oversized crew-neck in a thick, chunky rib knit. Soft oatmeal-toned yarn, dropped shoulders, and rolled cuffs for an effortlessly cosy look.',
        colors: [
            { name: 'Oatmeal', hex: '#c8b89a' },
            { name: 'Chalk', hex: '#ede8df' },
            { name: 'Warm Grey', hex: '#8c8278' }
        ],
        sizes: ['S', 'M', 'L', 'XL'],
        image: `${baseUrl}assets/popup/sweater.jpg`
    },
    {
        id: 4,
        name: 'Leather Shoulder Bag',
        brand: 'The Daily Co.',
        price: 189,
        originalPrice: 189,
        rating: 4.9,
        reviews: 215,
        description:
            'Soft woven leather tote in rich cognac. Wide interlaced panels and a gold chain strap — spacious enough for everyday essentials.',
        colors: [
            { name: 'Cognac', hex: '#8b4513' },
            { name: 'Black', hex: '#1a1a1a' },
            { name: 'Cream', hex: '#f5f0e8' }
        ],
        sizes: ['One Size'],
        image: `${baseUrl}assets/popup/bag.jpg`
    }
];
