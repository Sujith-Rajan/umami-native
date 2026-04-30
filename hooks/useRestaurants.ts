import { restaurantService } from "@/services/restaurantService";
import { useQuery } from "@tanstack/react-query";

export const useRestaurants = () => {
    return useQuery({
        queryKey: ['restaurants'],
        queryFn: async () => {
            await new Promise((resolve) => setTimeout(resolve, 3000));
            return restaurantService.getAll();
        }
    });

}