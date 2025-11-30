import { Box, Button, Grid, CircularProgress, Typography } from '@mui/material';
import { useGetRecommendedOrders } from '../api/queries';
import { useSearchParams } from 'react-router-dom';
import { OrderCard } from '../components/Orders/OrderCard';
import {useBreakpoints} from "../utils/breakpoints.ts";

const PAGE_SIZE = 10;
const TOP_N_PARAM = 'topN';

export function RecommendedOrders() {
    const [searchParams, setSearchParams] = useSearchParams();

    const currentTopN = searchParams.get(TOP_N_PARAM);
    const topN = currentTopN ? Number(currentTopN) : PAGE_SIZE;

    const { data, isLoading, isFetching } = useGetRecommendedOrders(topN);

    const recommendedOrders = data?.items || [];
    const totalRecommended = data?.total || 0;

    const allLoaded = recommendedOrders.length >= totalRecommended && totalRecommended > 0;
    const noRecommendations = !isLoading && recommendedOrders.length === 0;

    const {isDesktop, isMobile} = useBreakpoints();

    const handleLoadMore = () => {
        const newTopN = topN + PAGE_SIZE;
        setSearchParams(prev => {
            prev.set(TOP_N_PARAM, newTopN.toString());
            return prev;
        });
    };

    const handleReset = () => {
        setSearchParams(prev => {
            prev.delete(TOP_N_PARAM);
            return prev;
        });
    };

    if (isLoading && topN === PAGE_SIZE) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
                <CircularProgress />
            </Box>
        );
    }

    if (noRecommendations) {
        return (
            <Box sx={{ p: 3, textAlign: 'center', mt: 10 }}>
                <Typography variant="h5" color="text.secondary">
                    No recommendations found for you yet
                </Typography>
            </Box>
        );
    }


    return (
        <Box sx={{ py: isMobile ? 5 : 10, px: isDesktop ? 30 : 0 }}>
            <Grid spacing={3}>
                {recommendedOrders.map((order: any) => (
                    <Grid size={{ xs: 6 }} key={order.id}>
                        <OrderCard order={order} />
                    </Grid>
                ))}
            </Grid>

            <Box sx={{ mt: 4, textAlign: 'center' }}>

                {!allLoaded && (
                    <Button
                        variant="contained"
                        color="primary"
                        onClick={handleLoadMore}
                        disabled={isFetching}
                        sx={{ mr: 2 }}
                    >
                        {isFetching ? (
                            <>
                                Loading more...
                                <CircularProgress size={20} color="inherit" sx={{ ml: 1 }} />
                            </>
                        ) : (
                            `Load More (${recommendedOrders.length} of ${totalRecommended})`
                        )}
                    </Button>
                )}

                {topN > PAGE_SIZE && (
                    <Button
                        variant="outlined"
                        color="secondary"
                        onClick={handleReset}
                        disabled={isFetching}
                    >
                        Reset to default ({PAGE_SIZE})
                    </Button>
                )}
            </Box>
        </Box>
    );
}