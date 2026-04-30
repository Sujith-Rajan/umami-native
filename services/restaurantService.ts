import type { RestaurantMarker } from "@/data/restaurant_markers";
import { restaurantMarkers } from "@/data/restaurant_markers";
import { restaurants, type Restaurant } from "@/data/restaurants";

export const restaurantService = {
    getAll: async ():Promise<Restaurant[]> => {
        // try {
        //     const response = await fetch('https://api.example.com/restaurants');
        //     if (!response.ok) {
        //         throw new Error('Network response was not ok');
        //     }   
        //     const data = await response.json();
        //     return data;
        // } catch (error) {
        //     console.error('Error fetching restaurants:', error);
        //     throw error;
        // }   
         return Promise.resolve(restaurants);
    },

    getById: async (id: string):Promise<Restaurant | undefined> => {
        // try {
        //     const response = await fetch(`https://api.example.com/restaurants/${id}`);  
        //     if (!response.ok) {
        //         throw new Error('Network response was not ok');
        //     }
        //     const data = await response.json();
        //     return data;
        // }
        // catch (error) {
        //     console.error(`Error fetching restaurant with id ${id}:`, error);
        //     throw error;
        // }      
         return Promise.resolve(restaurants.find((r) => r._id === id)); 
    },

    getMakers: async (): Promise<RestaurantMarker[]> => {
        // try {
        //     const response = await fetch('https://api.example.com/makers');
        //     if (!response.ok) {
        //         throw new Error('Network response was not ok');
        //     }
        //     const data = await response.json();
        //     return data;
        // } catch (error) {
        //     console.error('Error fetching makers:', error);
        //     throw error;
        // }
        return Promise.resolve(restaurantMarkers);
    },

    search: async (query: string): Promise<Restaurant[]> => {
        // try {
        //     const response = await fetch(`https://api.example.com/restaurants/search?q=${encodeURIComponent(query)}`);  
        //     if (!response.ok) {
        //         throw new Error('Network response was not ok');
        //     }
        //     const data = await response.json();
        //     return data;
        // } catch (error) {
        //     console.error(`Error searching restaurants with query "${query}":`, error);
        //     throw error;
        // }
        const lowerQuery = query.toLowerCase();
        const filtered = restaurants.filter((r) =>
            r.name.toLowerCase().includes(lowerQuery) ||
            r.description.toLowerCase().includes(lowerQuery) ||
            r.cuisine.some((c) => c.toLowerCase().includes(lowerQuery))
        );
        return Promise.resolve(filtered);

    },

    filterByCuisine: async (cuisine: string): Promise<Restaurant[]> => {
        // try {
        //     const response = await fetch(`https://api.example.com/restaurants?cuisine=${encodeURIComponent(cuisine)}`);
        //     if (!response.ok) {
        //         throw new Error('Network response was not ok');
        //     }
        //     const data = await response.json();
        //     return data;
        // }
        // catch (error) {
        //     console.error(`Error filtering restaurants by cuisine "${cuisine}":`, error);
        //     throw error;
        // }
        return Promise.resolve(restaurants.filter((r) => r.cuisine.includes(cuisine)));
    }
}