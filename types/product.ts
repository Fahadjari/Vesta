export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    oldPrice?: number;
    image: string;
    images: string[];
    category: string;
    rating: number;
    reviews: number;
    isNew?: boolean;
    isFeatured?: boolean;
}

export interface Category {
    id: string;
    name: string;
    icon: string;
    image: string;
}
