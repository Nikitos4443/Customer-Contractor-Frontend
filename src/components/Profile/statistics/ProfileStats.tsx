import CategoriesFrequency from "./CategoriesFrequency.tsx";
import {useGetStatistics} from "../../../api/queries/statistics.ts";
import {CircularProgress, Stack, Box} from "@mui/material";
import {Punctuality} from "./Punctuality.tsx";
import type {UserInStore} from "../../../types";
import {Spending} from "./Spending.tsx";
import {OrderStatuses} from "./OrderStatuses.tsx";

export const ProfileStats = ({user}: {user: UserInStore}) => {
    const {
        data: statistics,
        isPending: isStatisticsPending
    } = useGetStatistics();

    if (isStatisticsPending) {
        return (
            <Box
                display="flex"
                justifyContent="center"
                alignItems="center"
                width="100%"
                height="100%"
            >
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Stack width="100%" spacing={3}>
            {user?.role === 'contractor' && (
                <>
                    <CategoriesFrequency categories={statistics?.categories ?? []} />
                    <Punctuality punctuality={statistics?.punctuality ?? []} />
                </>
            )}
            {user?.role === 'customer' && (
                <>
                    <Spending spending={statistics?.spending ?? {}} />
                    <OrderStatuses orderStatuses={statistics?.orderStatuses ?? []} />
                </>
            )}
        </Stack>
    )
}