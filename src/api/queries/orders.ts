import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { request } from 'graphql-request';

import { ALL_QUERY_KEYS } from '../constants/queryKeys';
import {
    GET_ORDERS,
    CREATE_ORDER,
    DELETE_ORDER,
    APPROVE_ORDER,
    GET_RECOMMENDED_ORDERS, GET_CATEGORIES, GET_ORDER_BY_ID, GET_ORDERS_BY_USER, GET_NEW_ORDERS, REJECT_ORDER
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

export function useGetOrderById(id: number) {
    const query = useQuery({
        queryKey: [ALL_QUERY_KEYS.ORDERS_GET_BY_ID, id],
        queryFn: async () => {
            const response = await request(API_URL, GET_ORDER_BY_ID, { id });
            return response.getOrderById;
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

export function useGetOrdersByUser(page: number = 1) {
    const query = useQuery({
        queryKey: [ALL_QUERY_KEYS.ORDERS_GET_BY_USER, page],
        queryFn: async () => {
            const response = await request(API_URL, GET_ORDERS_BY_USER, {
                page: page,
            }, {
                Authorization: `Bearer ${localStorage.getItem('token') || ''}`,
            });
            return response.getOrdersByUser;
        },
        enabled: page > 0,
    });

    return { ...query };
}

export function useGetNewOrders(page: number = 1) {
    const query = useQuery({
        queryKey: [ALL_QUERY_KEYS.ORDERS_GET_NEW_ORDERS, page],
        queryFn: async () => {
            const response = await request(API_URL, GET_NEW_ORDERS, {
                page: page,
            }, {
                Authorization: `Bearer ${localStorage.getItem('token') || ''}`,
            });
            return response.getNewOrders;
        },
        enabled: page > 0,
    });

    return { ...query };
}

export function useDeleteOrder() {
    const queryClient = useQueryClient();

    const deleteOrderMutation = useMutation({
        mutationFn: async (orderId: number) => {
            const response = await request(API_URL, DELETE_ORDER, {
                data: orderId
            }, {
                Authorization: `Bearer ${localStorage.getItem('token') || ''}`,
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

export function useApproveOrder(page: number) {
    const queryClient = useQueryClient();

    const approveOrderMutation = useMutation({
        mutationFn: async (orderId: number) => {
            const response = await request(API_URL, APPROVE_ORDER, {
                data: orderId
            }, {
                Authorization: `Bearer ${localStorage.getItem('token') || ''}`,
            });
            return response.approveOrder;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [ALL_QUERY_KEYS.ORDERS_GET_ORDERS] });
            queryClient.invalidateQueries({ queryKey: [ALL_QUERY_KEYS.ORDERS_GET_NEW_ORDERS, page] });
        },
    });

    return { ...approveOrderMutation };
}

export function useRejectOrder(page: number) {
    const queryClient = useQueryClient();

    const rejectOrderMutation = useMutation({
        mutationFn: async (orderId: number) => {
            const response = await request(API_URL, REJECT_ORDER, {
                data: orderId
            }, {
                Authorization: `Bearer ${localStorage.getItem('token') || ''}`,
            });
            return response.rejectOrder;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [ALL_QUERY_KEYS.ORDERS_GET_NEW_ORDERS, page] });
        }
    });

    return { ...rejectOrderMutation };
}