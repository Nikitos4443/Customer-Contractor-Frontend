import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { request } from 'graphql-request';

import { ALL_QUERY_KEYS } from '../constants/queryKeys';
import {
    GET_ORDER_SUBMISSIONS,
    ACCEPT_SUBMISSION,
    REJECT_SUBMISSION
} from '../graphql';
import type {
    AcceptSubmissionInput
} from '../types';

const API_URL = import.meta.env.VITE_API_URL;

const API_BASE_URL = API_URL.replace('/graphql', '');

export function useGetOrderSubmissions(orderId: number) {
    const query = useQuery({
        queryKey: [ALL_QUERY_KEYS.SUBMISSIONS_GET_BY_ORDER, orderId],
        queryFn: async () => {
            const response = await request(API_URL, GET_ORDER_SUBMISSIONS, {
                orderId
            }, {
                Authorization: `Bearer ${localStorage.getItem('token') || ''}`,
            });
            return response.getOrderSubmissions;
        },
        enabled: !!orderId,
    });

    return { ...query };
}

export function useAcceptSubmission() {
    const queryClient = useQueryClient();

    const acceptSubmissionMutation = useMutation({
        mutationFn: async (data: AcceptSubmissionInput) => {
            const response = await request(API_URL, ACCEPT_SUBMISSION, {
                data
            }, {
                Authorization: `Bearer ${localStorage.getItem('token') || ''}`,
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
                submissionId: submissionId
            }, {
                Authorization: `Bearer ${localStorage.getItem('token') || ''}`,
            });
            return response.rejectSubmission;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [ALL_QUERY_KEYS.SUBMISSIONS_GET_BY_ORDER] });
        },
    });

    return { ...rejectSubmissionMutation };
}
interface UploadSubmissionInput {
    file: File;
    orderId: number;
    comment?: string;
}

export function useUploadSubmission() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (data: UploadSubmissionInput) => {
            const formData = new FormData();
            formData.append('file', data.file);
            formData.append('orderId', data.orderId.toString());
            if (data.comment) {
                formData.append('comment', data.comment);
            }

            const token = localStorage.getItem('token');

            const response = await fetch(`${API_BASE_URL}/files/upload`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`,
                },
                body: formData,
            });

            if (!response.ok) {
                throw new Error('Upload failed');
            }

            return response.json();
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [ALL_QUERY_KEYS.SUBMISSIONS_GET_BY_ORDER] });
            queryClient.invalidateQueries({ queryKey: [ALL_QUERY_KEYS.ORDERS_GET_BY_USER] });
        },
    });
}

export function useDownloadSubmission() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ submissionId, filename }: { submissionId: number, filename: string }) => {
            const token = localStorage.getItem('token');

            const response = await fetch(`${API_BASE_URL}/files/download/${submissionId}`, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${token}`,
                },
            });

            if (!response.ok) {
                throw new Error('Download failed');
            }

            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);

            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', filename || 'downloaded_file');
            document.body.appendChild(link);

            link.click();

            link.parentNode?.removeChild(link);

            window.URL.revokeObjectURL(url);

            return true;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [ALL_QUERY_KEYS.SUBMISSIONS_GET_BY_ORDER] });
        }
    });
}