import {useSearchParams} from "react-router-dom";
import {useEffect, useState} from "react";
import {useGetNewOrders} from "../api/queries";
import {Box, CircularProgress, Pagination, Paper, Stack, Typography} from "@mui/material";
import {OrderCard} from "../components/Orders/OrderCard.tsx";

export const NewOrders = () => {
    const [searchParams, setSearchParams] = useSearchParams();

    const urlPage = Number(searchParams.get('page')) || 1;
    const [currentPage, setCurrentPage] = useState(urlPage);

    useEffect(() => {
        const newUrlPage = Number(searchParams.get('page')) || 1;
        if (newUrlPage !== currentPage) {
            setCurrentPage(newUrlPage);
        }
    }, [searchParams]);

    const {
        data: paginatedOrders,
        isPending,
    } = useGetNewOrders(currentPage);



    const orders = paginatedOrders?.items || [];
    const totalPages = paginatedOrders?.totalPages || 1;

    const handlePageChange = (_: any, page: number) => {
        setSearchParams(prev => {
            prev.set('page', page.toString());
            return prev;
        }, { replace: true });

        setCurrentPage(page);
    };

    if (isPending && orders.length === 0) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Box sx={{ py: 5, maxWidth: 1000, mx: 'auto' }}>
            {orders.length === 0 && !isPending ? (
                <Paper sx={{ p: 4, textAlign: 'center', mt: 5 }}>
                    <Typography variant="h6" color="text.secondary">
                        Поки що немає нових замовлень
                    </Typography>
                </Paper>
            ) : (
                <>
                    <Stack spacing={2} mb={3}>
                        {orders.map((order: any) => (
                            <Paper key={order.id} variant="outlined">
                                <OrderCard order={order} isNew={true} page={currentPage} />
                            </Paper>
                        ))}
                    </Stack>

                    {totalPages > 1 && (
                        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                            <Pagination
                                count={totalPages}
                                page={currentPage}
                                onChange={handlePageChange}
                                disabled={isPending}
                                color="primary"
                            />
                        </Box>
                    )}
                </>
            )}
        </Box>
    );
}