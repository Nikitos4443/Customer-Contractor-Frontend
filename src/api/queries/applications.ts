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
                orderId: input.orderId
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
                applicationId: input.applicationId
            });
            return response.acceptApplication;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: [ALL_QUERY_KEYS.APPLICATIONS_GET_BY_ORDER]});
            queryClient.invalidateQueries({queryKey: [ALL_QUERY_KEYS.ORDERS_GET_ORDERS]});
        },
    });

    return {...acceptApplicationMutation};
}