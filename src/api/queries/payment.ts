import { useMutation, useQueryClient } from '@tanstack/react-query';
import { request } from 'graphql-request';

import { ALL_QUERY_KEYS } from '../constants/queryKeys';
import {
    FREEZE_MONEY,
    REFUND_MONEY
} from '../graphql';
import type {
    OrderPaymentInput,
    RefundInput
} from '../types';

const API_URL = import.meta.env.VITE_API_URL;

export function useFreezeMoney() {
    const queryClient = useQueryClient();

    const freezeMoneyMutation = useMutation({
        mutationFn: async (paymentData: OrderPaymentInput) => {
            const response = await request(API_URL, FREEZE_MONEY, {
                data: paymentData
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
            });
            return response.refundMoney;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [ALL_QUERY_KEYS.ORDERS_GET_ORDERS] });
        },
    });

    return { ...refundMoneyMutation };
}