import {create} from 'zustand';
import type {UserInStore} from "../types";

interface UserState {
    isAuthenticated: boolean;
    userInfo: UserInStore | null;
    isGetUserPending: boolean;
    setIsGetUserPending: (pending: boolean) => void;
    setUserInfo: (userInfo: UserInStore | null) => void;
    setAuthenticated: (auth: boolean) => void;
}

export const useUserStore = create<UserState>((set) => ({
    isAuthenticated: false,
    userInfo: null,
    isGetUserPending: true,

    setIsGetUserPending: (pending) => set({isGetUserPending: pending}),
    setUserInfo: (userInfo) => set({userInfo}),
    setAuthenticated: (auth) => set({isAuthenticated: auth}),
}));

