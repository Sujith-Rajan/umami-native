import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

interface UserStore {
    isGuest: boolean;
    user: any;
    setIsGuest: (isGuest: boolean) => void;
    setUser: (user: any) => void;
}

const useUserStore = create<UserStore>()(
    persist((set) => ({
        isGuest: true,
        user: null, 
        setIsGuest: (isGuest) => set({ isGuest }),
        setUser: (user) => set({ user }),
    }), {
        name: 'user-store',
        storage: createJSONStorage(() => zustandStorage),
    })

);

export default useUserStore;


