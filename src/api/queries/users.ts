import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { request } from 'graphql-request';
import { useUserStore } from '../../store/userStore';

import { ALL_QUERY_KEYS } from '../constants/queryKeys';
import {
    GET_CURRENT_USER,
    FIND_ALL_USERS,
    LOGIN_USER,
    REGISTER_USER,
    LOGOUT_USER,
    ADD_SKILLS_TO_USER
} from '../graphql';
import type {
    LoginInput,
    RegisterInput,
    AddSkillsInput
} from '../types';
import {useEffect} from "react";

const API_URL = import.meta.env.VITE_API_URL;

export function useGetCurrentUser() {
    const setAuth = useUserStore((s) => s.setAuthenticated);
    const setUserInfo = useUserStore((s) => s.setUserInfo);

    const query = useQuery({
        queryKey: [ALL_QUERY_KEYS.USERS_GET_CURRENT_USER],
        queryFn: async () => {
            const response = await request(API_URL, GET_CURRENT_USER);
            return response.getUser;
        },
    });

    useEffect(() => {
        if (query.error) {
            setAuth(false);
            setUserInfo(null);
        }
    }, [query.error, setAuth, setUserInfo]);

    return { ...query };
}

export function useFindAllUsers() {
    const query = useQuery({
        queryKey: [ALL_QUERY_KEYS.USERS_FIND_ALL_USERS],
        queryFn: async () => {
            const response = await request(API_URL, FIND_ALL_USERS);
            return response.findAllUsers;
        },
    });

    return { ...query };
}

export function useLogin() {
    const queryClient = useQueryClient();
    const setAuth = useUserStore((store) => store.setAuthenticated);
    const setUserInfo = useUserStore((store) => store.setUserInfo);

    const loginMutation = useMutation({
        mutationFn: async (credentials: LoginInput) => {
            const response = await request(API_URL, LOGIN_USER, { data: credentials });
            return response.loginUser;
        },
        onSuccess: (data) => {
            localStorage.setItem('token', data.token);

            queryClient.invalidateQueries({ queryKey: [ALL_QUERY_KEYS.USERS_GET_CURRENT_USER] });

            setAuth(true);
            setUserInfo(data.user);
        },
    });

    return { ...loginMutation };
}

export function useRegister() {
    const queryClient = useQueryClient();

    const registerMutation = useMutation({
        mutationFn: async (userData: RegisterInput) => {
            const response = await request(API_URL, REGISTER_USER, {
                data: userData
            });
            return response.registerUser;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [ALL_QUERY_KEYS.USERS_FIND_ALL_USERS] });
        },
    });

    return { ...registerMutation };
}

export function useLogout() {
    const queryClient = useQueryClient();

    const setAuth = useUserStore((s) => s.setAuthenticated);
    const setUserInfo = useUserStore((s) => s.setUserInfo);

    const logoutMutation = useMutation({
        mutationFn: async () => {
            const response = await request(API_URL, LOGOUT_USER);
            return response.logoutUser;
        },
        onSuccess: () => {
            localStorage.removeItem('token');

            queryClient.setQueryData([ALL_QUERY_KEYS.USERS_GET_CURRENT_USER], null);

            setAuth(false);
            setUserInfo(null);
        },
    });

    return { ...logoutMutation };
}


export function useAddSkills() {
    const queryClient = useQueryClient();

    const addSkillsMutation = useMutation({
        mutationFn: async (skillsData: AddSkillsInput) => {
            const response = await request(API_URL, ADD_SKILLS_TO_USER, {
                data: skillsData
            });
            return response.addSkillsToUser;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [ALL_QUERY_KEYS.USERS_GET_CURRENT_USER] });
        },
    });

    return { ...addSkillsMutation };
}
