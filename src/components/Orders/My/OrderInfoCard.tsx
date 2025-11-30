import { Box, Typography, Paper, Chip, Divider, Grid } from '@mui/material';

interface OrderInfoCardProps {
    order: any;
}

export const OrderInfoCard = ({ order }: OrderInfoCardProps) => {
    return (
        <Paper elevation={3} sx={{ p: { xs: 2, md: 4 }, mb: 4, borderRadius: 2 }}>
            <Box sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                flexWrap: 'wrap',
                gap: 2,
                mb: 2
            }}>
                <Typography
                    variant="h4"
                    fontWeight="bold"
                    sx={{
                        wordBreak: 'break-word',
                        fontSize: { xs: '1.5rem', md: '2.125rem' },
                        flex: 1,
                        minWidth: '200px'
                    }}
                >
                    {order.name}
                </Typography>

                <Chip
                    label={order.status.toUpperCase()}
                    color={order.status === 'completed' ? 'success' : order.status === 'inprogress' ? 'warning' : 'default'}
                    variant="filled"
                    sx={{
                        fontWeight: 'bold',
                        height: 'auto',
                        py: 0.5
                    }}
                />
            </Box>

            <Typography variant="body1" sx={{ mb: 3, whiteSpace: 'pre-line', color: 'text.secondary' }}>
                {order.description}
            </Typography>

            <Divider sx={{ mb: 3 }} />

            <Grid container spacing={2}>
                <Grid size={{ xs: 6, md: 3 }}>
                    <Typography variant="subtitle2" color="text.secondary">Ціна</Typography>
                    <Typography variant="h6" color="primary.main" fontWeight="bold">${order.price}</Typography>
                </Grid>
                <Grid size={{ xs: 6, md: 3 }}>
                    <Typography variant="subtitle2" color="text.secondary">Дедлайн</Typography>
                    <Typography variant="h6">
                        {order.deadline ? new Date(order.deadline).toLocaleDateString() : '—'}
                    </Typography>
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                    <Typography variant="subtitle2" color="text.secondary">Категорія</Typography>
                    <Typography variant="h6" sx={{ wordBreak: 'break-word' }}>
                        {order.category?.name || "Без категорії"}
                    </Typography>
                </Grid>
            </Grid>
        </Paper>
    );
};