export interface Category {
    id: number;
    categoryId: string;
    name: string;
    placesCount: number;
    imageUrl: any;
    backgroundColor: string;
}

export const categories: Category[] = [
    {
        id: 1,
        categoryId: 'street-food',
        name: 'Street Food',
        placesCount: 120,
        imageUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c3RyZWV0JTIwZm9vZHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60',
        backgroundColor: '#f87c7431',
    },
    {
        id: 2,
        categoryId: 'burger',
        name: 'Burger',
        placesCount: 95,
        imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=999&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        backgroundColor: '#ff990067',
    },
    {
        id: 3,
        categoryId: 'pizza',
        name: 'Pizza',
        placesCount: 80,
        imageUrl: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?q=80&w=1176&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        backgroundColor: '#9b27b071',
    },
    {
        id: 4,
        categoryId: 'bbq',
        name: 'BBQ',
        placesCount: 60,
        imageUrl: 'https://images.unsplash.com/photo-1508615263227-c5d58c1e5821?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        backgroundColor: '#4caf4f86',
    },
    {
        id: 5,
        categoryId: 'Indian',
        name: 'Indian',
        placesCount: 70,
        imageUrl: 'https://images.unsplash.com/photo-1694849789325-914b71ab4075?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        backgroundColor: '#ff56224d',
    },
    {
        id: 6,
        categoryId: 'chicken',
        name: 'Chicken',
        placesCount: 50,
        imageUrl: 'https://images.unsplash.com/photo-1606728035253-49e8a23146de?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        backgroundColor: '#7955485d',

    }

]