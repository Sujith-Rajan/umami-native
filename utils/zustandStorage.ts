import { createMMKV } from 'react-native-mmkv';
import { StateStorage } from 'zustand/middleware';

const storage = createMMKV()

const zustandStorage:StateStorage = {
    getItem: (key: string) => {
        const value = storage.getString(key);
        return value ? JSON.parse(value) : null;
    },
    setItem: (key: string, value: any) => {
        storage.set(key, JSON.stringify(value));
    },
    removeItem: (key: string) => {
        storage.remove(key);
    },
};

export default zustandStorage
