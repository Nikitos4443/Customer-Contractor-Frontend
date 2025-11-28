import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { request } from 'graphql-request';

import { ALL_QUERY_KEYS } from '../constants/queryKeys';
import {
    GET_ORDER_SUBMISSIONS,
    CREATE_SUBMISSION,
    ACCEPT_SUBMISSION,
    REJECT_SUBMISSION
} from '../graphql';
import type {
    CreateSubmissionInput,
    AcceptSubmissionInput
} from '../types';

const API_URL = import.meta.env.VITE_API_URL;

export function useGetOrderSubmissions(orderId: number) {
    const query = useQuery({
        queryKey: [ALL_QUERY_KEYS.SUBMISSIONS_GET_BY_ORDER, orderId],
        queryFn: async () => {
            const response = await request(API_URL, GET_ORDER_SUBMISSIONS, {
                orderId
            });
            return response.getOrderSubmissions;
        },
        enabled: !!orderId,
    });

    return { ...query };
}

export function useCreateSubmission() {
    const queryClient = useQueryClient();

    const createSubmissionMutation = useMutation({
        mutationFn: async (submissionData: CreateSubmissionInput) => {
            const response = await request(API_URL, CREATE_SUBMISSION, {
                data: submissionData
            });
            return response.createSubmission;
        },
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({
                queryKey: [ALL_QUERY_KEYS.SUBMISSIONS_GET_BY_ORDER, variables.orderId]
            });
            queryClient.invalidateQueries({
                queryKey: [ALL_QUERY_KEYS.ORDERS_GET_ORDERS]
            });
        },
    });

    return { ...createSubmissionMutation };
}

export function useAcceptSubmission() {
    const queryClient = useQueryClient();

    const acceptSubmissionMutation = useMutation({
        mutationFn: async (data: AcceptSubmissionInput) => {
            const response = await request(API_URL, ACCEPT_SUBMISSION, {
                data
            });
            return response.acceptSubmission;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [ALL_QUERY_KEYS.SUBMISSIONS_GET_BY_ORDER] });
            queryClient.invalidateQueries({ queryKey: [ALL_QUERY_KEYS.ORDERS_GET_ORDERS] });
        },
    });

    return { ...acceptSubmissionMutation };
}

export function useRejectSubmission() {
    const queryClient = useQueryClient();

    const rejectSubmissionMutation = useMutation({
        mutationFn: async (submissionId: number) => {
            const response = await request(API_URL, REJECT_SUBMISSION, {
                data: submissionId
            });
            return response.rejectSubmission;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [ALL_QUERY_KEYS.SUBMISSIONS_GET_BY_ORDER] });
        },
    });

    return { ...rejectSubmissionMutation };
}