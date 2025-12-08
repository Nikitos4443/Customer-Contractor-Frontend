import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { request } from "graphql-request";

import { ALL_QUERY_KEYS } from "../constants/queryKeys";
import {
    GET_ALL_COMPLAINTS,
    GET_COMPLAINT_DETAILS,
    CREATE_COMPLAINT, RESOLVE_COMPLAINT
} from "../graphql";
import type { CreateComplaintInput } from "../types";

const API_URL = import.meta.env.VITE_API_URL;

export function useCreateComplaint() {
    const queryClient = useQueryClient();

    const createComplaintMutation = useMutation({
        mutationFn: async (input: CreateComplaintInput) => {
            const response = await request(API_URL, CREATE_COMPLAINT, {
                data: {
                    orderId: input.orderId,
                    text: input.text,
                }
            }, {
                Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
            });
            return response.createComplaint;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: [ALL_QUERY_KEYS.COMPLAINTS_GET_ALL]
            });
        },
    });

    return { ...createComplaintMutation };
}

export function useGetAllComplaints() {
    const query = useQuery({
        queryKey: [ALL_QUERY_KEYS.COMPLAINTS_GET_ALL],
        queryFn: async () => {
            const response = await request(API_URL, GET_ALL_COMPLAINTS, {}, {
                Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
            });
            return response.getAllComplaints;
        },
    });

    return { ...query };
}

export function useGetComplaintDetails(complaintId: number) {
    const query = useQuery({
        queryKey: [ALL_QUERY_KEYS.COMPLAINTS_GET_DETAILS, complaintId],
        queryFn: async () => {
            const response = await request(API_URL, GET_COMPLAINT_DETAILS, {
                id: complaintId
            }, {
                Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
            });
            return response.getComplaintDetails;
        },
        enabled: !!complaintId,
    });

    return { ...query };
}

export function useResolveComplaint() {
    const queryClient = useQueryClient();

    const resolveComplaintMutation = useMutation({
        mutationFn: async (id: number) => {
            const response = await request(API_URL, RESOLVE_COMPLAINT, {
                id
            }, {
                Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
            });
            return response.resolveComplaint;
        },
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({
                queryKey: [ALL_QUERY_KEYS.COMPLAINTS_GET_ALL]
            });
            queryClient.invalidateQueries({
                queryKey: [ALL_QUERY_KEYS.COMPLAINTS_GET_DETAILS, variables]
            });
        },
    });

    return { ...resolveComplaintMutation };
}