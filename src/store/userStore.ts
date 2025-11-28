import {create} from 'zustand';
import type {UserInStore} from "../types";

interface UserState {
    isAuthenticated: boolean;
    userInfo: UserInStore | null;
    setUserInfo: (userInfo: UserInStore | null) => void;
    setAuthenticated: (auth: boolean) => void;
}

export const useUserStore = create<UserState>((set) => ({
    isAuthenticated: false,
    // userInfo: {
    //     id: 0,
    //     role: 'customer'
    // },
    userInfo: null,
    setUserInfo: (userInfo) => set({userInfo}),
    setAuthenticated: (auth) => set({isAuthenticated: auth}),
}));

