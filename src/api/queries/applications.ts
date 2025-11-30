import {useQuery, useMutation, useQueryClient} from '@tanstack/react-query';
import {request} from 'graphql-request';

import {ALL_QUERY_KEYS} from '../constants/queryKeys';
import {
    GET_ORDER_APPLICATIONS,
    CREATE_APPLICATION,
    ACCEPT_APPLICATION
} from '../graphql';
import type {
    CreateApplicationInput,
    AcceptApplicationInput
} from '../types';

const API_URL = import.meta.env.VITE_API_URL;

export function useGetOrderApplications(orderId: number) {
    const query = useQuery({
        queryKey: [ALL_QUERY_KEYS.APPLICATIONS_GET_BY_ORDER, orderId],
        queryFn: async () => {
            const response = await request(API_URL, GET_ORDER_APPLICATIONS, {
                orderId
            }, {
                Authorization: `Bearer ${localStorage.getItem('token') || ''}`,
            });
            return response.getOrderApplications;
        },
        enabled: !!orderId,
    });

    return {...query};
}

export function useCreateApplication() {
    const queryClient = useQueryClient();

    const createApplicationMutation = useMutation({
        mutationFn: async (input: CreateApplicationInput) => {
            const response = await request(API_URL, CREATE_APPLICATION, {
                data: {
                    orderId: input.orderId,
                    comment: input.comment,
                }
            }, {
                Authorization: `Bearer ${localStorage.getItem('token') || ''}`,
            });
            return response.createApplication;
        },
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({
                queryKey: [ALL_QUERY_KEYS.APPLICATIONS_GET_BY_ORDER, variables.orderId]
            });
        },
    });

    return {...createApplicationMutation};
}

export function useAcceptApplication() {
    const queryClient = useQueryClient();

    const acceptApplicationMutation = useMutation({
        mutationFn: async (input: AcceptApplicationInput) => {
            const response = await request(API_URL, ACCEPT_APPLICATION, {
                data: input.applicationId
            }, {
                Authorization: `Bearer ${localStorage.getItem('token') || ''}`,
            });
            return response.acceptApplication;
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({queryKey: [ALL_QUERY_KEYS.APPLICATIONS_GET_BY_ORDER, data]});
            queryClient.invalidateQueries({queryKey: [ALL_QUERY_KEYS.ORDERS_GET_BY_ID, data]});
            queryClient.invalidateQueries({queryKey: [ALL_QUERY_KEYS.ORDERS_GET_ORDERS]});
        },
    });

    return {...acceptApplicationMutation};
}