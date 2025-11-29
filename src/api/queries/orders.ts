import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { request } from 'graphql-request';

import { ALL_QUERY_KEYS } from '../constants/queryKeys';
import {
    GET_ORDERS,
    CREATE_ORDER,
    DELETE_ORDER,
    APPROVE_ORDER,
    GET_RECOMMENDED_ORDERS, GET_CATEGORIES
} from '../graphql';
import type { CreateOrderInput, GetOrdersInput } from '../types';

const API_URL = import.meta.env.VITE_API_URL;

export function useGetOrders(variables?: GetOrdersInput) {
    const query = useQuery({
        queryKey: [ALL_QUERY_KEYS.ORDERS_GET_ORDERS, variables],
        queryFn: async () => {
            const response = await request(API_URL, GET_ORDERS, {
                data: variables
            });
            return response.getOrders;
        },
    });
    return { ...query };
}

export function useGetCategories() {
    const query = useQuery({
        queryKey: [ALL_QUERY_KEYS.CATEGORIES_GET_CATEGORIES],
        queryFn: async () => {
            const response = await request(API_URL, GET_CATEGORIES);
            return response.getCategories;
        },
    });
    return { ...query };
}

export function useCreateOrder() {
    const queryClient = useQueryClient();

    const createOrderMutation = useMutation({
        mutationFn: async (newOrderData: CreateOrderInput) => {
            const response = await request(API_URL, CREATE_ORDER, {
                data: newOrderData
            }, {
                Authorization: `Bearer ${localStorage.getItem('token') || ''}`,
            });
            return response.createOrder;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [ALL_QUERY_KEYS.ORDERS_GET_ORDERS] });
            queryClient.invalidateQueries({ queryKey: [ALL_QUERY_KEYS.ORDERS_GET_RECOMMENDED_ORDERS] });
        },
    });

    return { ...createOrderMutation };
}

export function useGetRecommendedOrders(topN?: number) {
    const query = useQuery({
        queryKey: [ALL_QUERY_KEYS.ORDERS_GET_RECOMMENDED_ORDERS, topN],
        queryFn: async () => {
            const response = await request(API_URL, GET_RECOMMENDED_ORDERS, {
                topN: topN
            }, {
                Authorization: `Bearer ${localStorage.getItem('token') || ''}`,
            });
            return response.getRecommendedOrders;
        },
    });

    return { ...query };
}

export function useDeleteOrder() {
    const queryClient = useQueryClient();

    const deleteOrderMutation = useMutation({
        mutationFn: async (orderId: number) => {
            const response = await request(API_URL, DELETE_ORDER, {
                data: orderId
            });
            return response.deleteOrder;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [ALL_QUERY_KEYS.ORDERS_GET_ORDERS] });
            queryClient.invalidateQueries({ queryKey: [ALL_QUERY_KEYS.ORDERS_GET_RECOMMENDED_ORDERS] });
        },
    });

    return { ...deleteOrderMutation };
}

export function useApproveOrder() {
    const queryClient = useQueryClient();

    const approveOrderMutation = useMutation({
        mutationFn: async (orderId: number) => {
            const response = await request(API_URL, APPROVE_ORDER, {
                data: orderId
            });
            return response.approveOrder;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [ALL_QUERY_KEYS.ORDERS_GET_ORDERS] });
            queryClient.invalidateQueries({ queryKey: [ALL_QUERY_KEYS.ORDERS_GET_RECOMMENDED_ORDERS] });
        },
    });

    return { ...approveOrderMutation };
}