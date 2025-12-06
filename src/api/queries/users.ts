import {useQuery, useMutation, useQueryClient} from '@tanstack/react-query';
import {request} from 'graphql-request';
import {useUserStore} from '../../store/userStore';

import {ALL_QUERY_KEYS} from '../constants/queryKeys';
import {
    GET_CURRENT_USER,
    FIND_ALL_USERS,
    LOGIN_USER,
    REGISTER_USER,
    LOGOUT_USER,
    ADD_SKILLS_TO_USER, GET_ALL_SKILLS, GET_SKILLS_BY_USER_ID, UPDATE_USER, SEND_EMAIL_VERIFICATION_CODE, VERIFY_EMAIL,
    SEND_RESET_PASSWORD_LINK, RESET_PASSWORD
} from '../graphql';
import type {
    LoginInput,
    RegisterInput,
    AddSkillsInput, UpdateUserInput, VerifyEmailInput, SendResetPasswordLinkInput, VerifyResetPasswordInput
} from '../types';

const API_URL = import.meta.env.VITE_API_URL;

export function useGetCurrentUser() {
    const query = useQuery({
        queryKey: [ALL_QUERY_KEYS.USERS_GET_CURRENT_USER],
        queryFn: async () => {
            const response = await request(API_URL, GET_CURRENT_USER, {}, {
                Authorization: `Bearer ${localStorage.getItem('token') || ''}`,
            });
            return response.getUser;
        },
    });

    return {...query};
}

export function useFindAllUsers() {
    const query = useQuery({
        queryKey: [ALL_QUERY_KEYS.USERS_FIND_ALL_USERS],
        queryFn: async () => {
            const response = await request(API_URL, FIND_ALL_USERS);
            return response.findAllUsers;
        },
    });

    return {...query};
}

export function useLogin() {
    const queryClient = useQueryClient();
    const setAuth = useUserStore((store) => store.setAuthenticated);
    const setUserInfo = useUserStore((store) => store.setUserInfo);

    const loginMutation = useMutation({
        mutationFn: async (credentials: LoginInput) => {
            const response = await request(API_URL, LOGIN_USER, {data: credentials});
            return response.loginUser;
        },
        onSuccess: (data) => {
            localStorage.setItem('token', data.token);

            queryClient.invalidateQueries({queryKey: [ALL_QUERY_KEYS.USERS_GET_CURRENT_USER]});
            setAuth(true);
            setUserInfo(data.user);
        },
    });

    return {...loginMutation};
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
            queryClient.invalidateQueries({queryKey: [ALL_QUERY_KEYS.USERS_FIND_ALL_USERS]});
        },
    });

    return {...registerMutation};
}

export function useLogout() {
    const queryClient = useQueryClient();

    const setAuth = useUserStore((s) => s.setAuthenticated);
    const setUserInfo = useUserStore((s) => s.setUserInfo);

    const logoutMutation = useMutation({
        mutationFn: async () => {
            const response = await request(API_URL, LOGOUT_USER, {}, {
                Authorization: `Bearer ${localStorage.getItem('token') || ''}`,
            });
            return response.logoutUser;
        },
        onSuccess: () => {
            localStorage.removeItem('token');

            queryClient.setQueryData([ALL_QUERY_KEYS.USERS_GET_CURRENT_USER], null);

            setAuth(false);
            setUserInfo(null);
        },
    });

    return {...logoutMutation};
}


export function useAddSkills() {
    const queryClient = useQueryClient();

    const addSkillsMutation = useMutation({
        mutationFn: async (skillsData: AddSkillsInput) => {
            const response = await request(API_URL, ADD_SKILLS_TO_USER, {
                data: skillsData
            }, {
                Authorization: `Bearer ${localStorage.getItem('token') || ''}`,
            });
            return response.addSkillsToUser;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: [ALL_QUERY_KEYS.USERS_GET_CURRENT_USER]});
            queryClient.invalidateQueries({queryKey: [ALL_QUERY_KEYS.USERS_GET_SKILLS_BY_USER]});
        },
    });

    return {...addSkillsMutation};
}

export function useGetAllSkills() {
    const query = useQuery({
        queryKey: [ALL_QUERY_KEYS.USERS_GET_SKILLS],
        queryFn: async () => {
            const response = await request(API_URL, GET_ALL_SKILLS);
            return response.getAllSkills;
        },
    });
    return { ...query };
}

export function useGetSkillsByUserId() {
    const userInfo = useUserStore((store) => store.userInfo);

    const query = useQuery({
        queryKey: [ALL_QUERY_KEYS.USERS_GET_SKILLS_BY_USER],
        queryFn: async () => {
            const response = await request(API_URL, GET_SKILLS_BY_USER_ID, {}, {
                Authorization: `Bearer ${localStorage.getItem('token') || ''}`,
            });
            return response.getSkillsByUserId;
        },
        enabled: userInfo?.role === 'contractor'
    });
    return { ...query };
}

export function useUpdateUser() {
    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationKey: [ALL_QUERY_KEYS.USERS_UPDATE],
        mutationFn: async (data: UpdateUserInput) => {
            const response = await request(API_URL, UPDATE_USER, {
                data: data
            }, {
                Authorization: `Bearer ${localStorage.getItem('token') || ''}`,
            });
            return response.updateUser;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [ALL_QUERY_KEYS.USERS_GET_CURRENT_USER] });
        },
    });

    return { ...mutation };
}

export function useSendEmailVerificationCode() {
    const sendVerificationMutation = useMutation({
        mutationFn: async () => {
            const response = await request(API_URL, SEND_EMAIL_VERIFICATION_CODE, {}, {
                Authorization: `Bearer ${localStorage.getItem('token') || ''}`,
            });
            return response.sendEmailVerificationCodeToEmail;
        },
    });

    return {...sendVerificationMutation};
}

export function useVerifyEmail() {
    const queryClient = useQueryClient();

    const verifyEmailMutation = useMutation({
        mutationFn: async (verificationInput: VerifyEmailInput) => {
            const response = await request(API_URL, VERIFY_EMAIL, {
                data: verificationInput
            }, {
                Authorization: `Bearer ${localStorage.getItem('token') || ''}`,
            });
            return response.verifyEmail;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [ALL_QUERY_KEYS.USERS_GET_CURRENT_USER] });
        },
    });

    return {...verifyEmailMutation};
}

export function useSendResetPasswordLink() {
    const sendResetPasswordLinkMutation = useMutation({
        mutationFn: async (sendResetPasswordLinkInput: SendResetPasswordLinkInput) => {
            const response = await request(API_URL, SEND_RESET_PASSWORD_LINK, {
                data: sendResetPasswordLinkInput
            }, {
                Authorization: `Bearer ${localStorage.getItem('token') || ''}`,
            });
            return response.sendResetPasswordLink;
        },
    });

    return {...sendResetPasswordLinkMutation};
}

export function useResetPassword() {
    const resetPasswordMutation = useMutation({
        mutationFn: async (verifyResetPasswordInput: VerifyResetPasswordInput) => {
            const response = await request(API_URL, RESET_PASSWORD, {
                data: verifyResetPasswordInput
            }, {
                Authorization: `Bearer ${localStorage.getItem('token') || ''}`,
            });
            return response.verifyEmail;
        },
    });

    return {...resetPasswordMutation};
}

