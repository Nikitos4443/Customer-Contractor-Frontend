import { useEffect, useMemo, useState } from 'react';
import { Container, CircularProgress, Typography, Pagination, Box } from '@mui/material';
import { OrderCard } from '../components/Orders/OrderCard';
import { OrderFilters } from '../components/Orders/OrderFilters';
import { useGetOrders } from '../api/queries';
import { useSearchParams } from 'react-router-dom';

const DEFAULT_FILTERS = {
    page: 1,
    limit: 10,
    category_id: undefined,
    search: undefined,
    minPrice: undefined,
    maxPrice: undefined,
    sortBy: undefined,
    sortDirection: undefined,
};

export default function OrdersPage() {
    const [searchParams, setSearchParams] = useSearchParams();

    const initial = useMemo(() => {
        return {
            page: Number(searchParams.get('page')) || DEFAULT_FILTERS.page,
            limit: Number(searchParams.get('limit')) || DEFAULT_FILTERS.limit,
            category_id: searchParams.get('category_id') ? Number(searchParams.get('category_id')) : DEFAULT_FILTERS.category_id,
            search: searchParams.get('search') || DEFAULT_FILTERS.search,
            minPrice: searchParams.get('minPrice') ? Number(searchParams.get('minPrice')) : DEFAULT_FILTERS.minPrice,
            maxPrice: searchParams.get('maxPrice') ? Number(searchParams.get('maxPrice')) : DEFAULT_FILTERS.maxPrice,
            sortBy: searchParams.get('sortBy') || DEFAULT_FILTERS.sortBy,
            sortDirection: searchParams.get('sortDirection') || DEFAULT_FILTERS.sortDirection,
        };
    }, [searchParams]);

    const [filters, setFilters] = useState(initial);

    useEffect(() => {
        const params: Record<string, string> = {};

        if (filters.page && filters.page !== 1) params.page = String(filters.page);
        if (filters.limit && filters.limit !== 10) params.limit = String(filters.limit);
        if (filters.category_id) params.category_id = String(filters.category_id);
        if (filters.search) params.search = String(filters.search);
        if (filters.minPrice) params.minPrice = String(filters.minPrice);
        if (filters.maxPrice) params.maxPrice = String(filters.maxPrice);
        if (filters.sortBy) params.sortBy = String(filters.sortBy);
        if (filters.sortDirection) params.sortDirection = String(filters.sortDirection);

        setSearchParams(params);
    }, [filters, setSearchParams]);

    //@ts-expect-error no problems
    const { data, isLoading, error } = useGetOrders(filters);

    const handleReset = () => {
        setFilters(DEFAULT_FILTERS);
    };

    return (
        <Container maxWidth="md" sx={{ py: 5 }}>
            <OrderFilters
                filters={filters}
                onChange={(newFilters: any) => setFilters((prev: any) => ({ ...prev, ...newFilters }))}
                onReset={handleReset}
            />

            {isLoading && (
                <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
                    <CircularProgress />
                </Box>
            )}

            {error && <Typography color="error">Failed to load orders.</Typography>}

            {!isLoading && !error && data?.items?.length === 0 && (
                <Typography textAlign="center" sx={{ mt: 4, color: 'text.secondary' }}>
                    No orders found.
                </Typography>
            )}

            {data?.items?.map((o: any) => (
                <OrderCard key={o.id} order={o} />
            ))}

            {data && data.totalPages > 0 && (
                <Box sx={{ mt: 2, display: 'flex', justifyContent: 'center' }}>
                    <Pagination
                        count={data.totalPages}
                        page={filters.page || 1}
                        onChange={(_, p) => setFilters((prev: any) => ({ ...prev, page: p }))}
                        color="primary"
                    />
                </Box>
            )}
        </Container>
    );
}