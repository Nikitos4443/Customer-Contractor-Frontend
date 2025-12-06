import {useQuery} from "@tanstack/react-query";
import {request} from "graphql-request";
import {ALL_QUERY_KEYS} from "../constants/queryKeys.ts";
import {GET_STATISTICS} from "../graphql/statistics.ts";

const API_URL = import.meta.env.VITE_API_URL;

export function useGetStatistics() {
    const query = useQuery({
        queryKey: [ALL_QUERY_KEYS.STATISTICS_GET_STATISTICS_BY_USER],
        queryFn: async () => {
            const response = await request(API_URL, GET_STATISTICS, {}, {
                Authorization: `Bearer ${localStorage.getItem('token') || ''}`,
            });
            return response.getStatisticsByUser;
        },
    });

    return {...query};
}
