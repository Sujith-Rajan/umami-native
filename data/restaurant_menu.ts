export interface Dish {
  _id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  isPopular?: boolean;
}

export interface MenuCategory {
  category: string;
  subtitle?: string;
  dishes: Dish[];
}

export const pizzaPerfettoMenu: MenuCategory[] = [
  {
    category: 'Speciale',
    subtitle: 'Speciale',
    dishes: [
      {
        _id: '1',
        name: 'Build your own Pizza',
        description: 'Be individual and build your unique pizza according to your wishes',
        price: 11.75,
        imageUrl: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        isPopular: true,
      },
      {
        _id: '2',
        name: 'Build your own Salad',
        description: 'Build your own salad now. Be individual and create your unique combination',
        price: 10.95,
        imageUrl: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      },
    ],
  },
  {
    category: 'Menu della Casa',
    subtitle: 'Menu della Casa',
    dishes: [
      {
        _id: '3',
        name: 'Insalata di Zucca',
        description:
          'Wild herb salad with roasted pumpkin, pomegranate seeds, toasted walnuts',
        price: 12.95,
        imageUrl: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      },
      {
        _id: '4',
        name: 'Risotto alla Zucca e Rucola',
        description: 'White wine risotto with pumpkin sauce, roasted pumpkin, arugula, toasted walnuts',
        price: 13.95,
        imageUrl: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      },
      {
        _id: '5',
        name: 'Pizza Zucca e Spinaci',
        description:
          'With pumpkin sauce, cheese, roasted pumpkin, spinach, red onions, Italian herbs',
        price: 14.95,
        imageUrl: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      },
    ],
  },
  {
    category: 'Antipasti',
    subtitle: 'Antipasti',
    dishes: [
      {
        _id: '6',
        name: 'Bruschetta',
        description: 'Fresh tomatoes, garlic, basil',
        price: 8.75,
        imageUrl: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      },
      {
        _id: '7',
        name: 'Pizza Pane',
        description: 'Pizza bread with tomatoes and garlic',
        price: 6.5,
        imageUrl: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      },
      {
        _id: '8',
        name: 'Focaccia Rosmarino',
        description: 'Italian flatbread with rosemary and olive oil',
        price: 7.5,
        imageUrl: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      },
    ],
  },
  {
    category: 'Insalate',
    subtitle: 'Insalate',
    dishes: [
      {
        _id: '9',
        name: 'Insalata Caprese',
        description: 'Tomatoes, mozzarella, basil, olive oil',
        price: 9.95,
        imageUrl: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      },
      {
        _id: '10',
        name: 'Insalata Mista',
        description: 'Mixed salad with tomatoes, cucumbers, carrots',
        price: 8.5,
        imageUrl: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      },
      {
        _id: '11',
        name: 'Caesar Salad',
        description: 'Romaine lettuce, chicken breast, parmesan, Caesar dressing',
        price: 11.95,
        imageUrl: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      },
    ],
  },
  {
    category: 'Pizza Classiche',
    subtitle: 'Pizza Classiche',
    dishes: [
      {
        _id: '12',
        name: 'Pizza Margherita',
        description: 'Tomato sauce, mozzarella, basil',
        price: 9.9,
        imageUrl: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        isPopular: true,
      },
      {
        _id: '13',
        name: 'Pizza Diavola',
        description: 'Tomato sauce, mozzarella, spicy salami',
        price: 12.9,
        imageUrl: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      },
      {
        _id: '14',
        name: 'Pizza Quattro Formaggi',
        description: 'Four cheese varieties: mozzarella, gorgonzola, parmesan, taleggio',
        price: 13.5,
        imageUrl: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      },
      {
        _id: "15",
        name: 'Pizza Prosciutto e Funghi',
        description: 'Tomato sauce, mozzarella, ham, mushrooms',
        price: 12.9,
        imageUrl: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      },
    ],
  },
  {
    category: 'Pasta',
    subtitle: 'Pasta',
    dishes: [
      {
        _id: '16',
        name: 'Spaghetti Carbonara',
        description: 'Egg, bacon, parmesan, black pepper',
        price: 11.5,
        imageUrl: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        isPopular: true,
      },
      {
        _id: '17',
        name: 'Penne Arrabbiata',
        description: 'Spicy tomato sauce, garlic, chili',
        price: 9.9,
        imageUrl: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      },
      {
        _id: '18',
        name: 'Tagliatelle al Ragù',
        description: 'Traditional Bolognese sauce',
        price: 12.9,
        imageUrl: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      },
      {
        _id: '19',
        name: 'Lasagne alla Bolognese',
        description: 'Layered pasta with meat sauce and béchamel',
        price: 13.5,
        imageUrl: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      },
    ],
  },
  {
    category: 'Dolci',
    subtitle: 'Dolci',
    dishes: [
      {
        _id: '20',
        name: 'Tiramisù',
        description: 'Classic Italian dessert with mascarpone and espresso',
        price: 5.9,
        imageUrl: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      },
      {
        _id: '21',
        name: 'Panna Cotta',
        description: 'Vanilla cream with berry sauce',
        price: 4.9,
        imageUrl: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      },
    ],
  },
];

export const getDishById = (id: string): Dish | undefined => {
  const allDishes = pizzaPerfettoMenu.flatMap((category) => category.dishes);
  return allDishes.find((dish) => dish._id === id);
};