import {useMutation, useQuery, useQueryClient} from '@tanstack/react-query';
import { request } from 'graphql-request';

import { ALL_QUERY_KEYS } from '../constants/queryKeys';
import {
    FREEZE_MONEY, GET_TRANSACTIONS_BY_ORDER,
    REFUND_MONEY, RELEASE_MONEY
} from '../graphql';
import type {
    OrderPaymentInput,
    RefundInput, ReleaseInput
} from '../types';

const API_URL = import.meta.env.VITE_API_URL;

export function useFreezeMoney() {
    const queryClient = useQueryClient();

    const freezeMoneyMutation = useMutation({
        mutationFn: async (paymentData: OrderPaymentInput) => {
            const response = await request(API_URL, FREEZE_MONEY, {
                data: paymentData
            }, {
                Authorization: `Bearer ${localStorage.getItem('token') || ''}`,
            });
            return response.freezeMoney;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [ALL_QUERY_KEYS.ORDERS_GET_ORDERS] });
        },
    });

    return { ...freezeMoneyMutation };
}

export function useRefundMoney() {
    const queryClient = useQueryClient();

    const refundMoneyMutation = useMutation({
        mutationFn: async (refundData: RefundInput) => {
            const response = await request(API_URL, REFUND_MONEY, {
                data: refundData
            }, {
                Authorization: `Bearer ${localStorage.getItem('token') || ''}`,
            });
            return response.refundMoney;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [ALL_QUERY_KEYS.ORDERS_GET_ORDERS] });
        },
    });

    return { ...refundMoneyMutation };
}

export function useReleaseMoney() {
    const queryClient = useQueryClient();

    const refundMoneyMutation = useMutation({
        mutationFn: async (releaseData: ReleaseInput) => {
            const response = await request(API_URL, RELEASE_MONEY, {
                data: releaseData
            }, {
                Authorization: `Bearer ${localStorage.getItem('token') || ''}`,
            });
            return response.releaseMoney;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [ALL_QUERY_KEYS.ORDERS_GET_ORDERS] });
        },
    });

    return { ...refundMoneyMutation };
}

export function useGetTransactionsByOrder(orderId: number) {
    return useQuery({
        queryKey: [ALL_QUERY_KEYS.PAYMENTS_GET_BY_ORDER, orderId],
        queryFn: async () => {
            const response = await request(API_URL, GET_TRANSACTIONS_BY_ORDER, {
                orderId: Number(orderId)
            }, {
                Authorization: `Bearer ${localStorage.getItem('token') || ''}`,
            });
            return response.getTransactionsByOrder;
        },
        enabled: !!orderId,
    });
}