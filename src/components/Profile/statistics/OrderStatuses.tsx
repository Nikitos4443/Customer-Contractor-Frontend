import { PieChart } from '@mui/x-charts/PieChart';
import { Paper, Stack, Typography, useTheme, Box } from "@mui/material";
import { capitalizeFirstLetter } from "../../../utils/capitalizeFirstLetter.ts";

type OrderStatusesProps = {
    orderStatuses: Array<{
        status: string,
        count: number
    }>
}

const getStatusColor = (status: string, theme: any) => {
    switch (status.toUpperCase()) {
        case 'COMPLETED':
            return theme.palette.success.light;
        case 'IN_PROGRESS':
            return theme.palette.warning.light;
        case 'OPEN':
        case 'NEW':
            return theme.palette.info.light;
        case 'CANCELED':
            return theme.palette.error.light;
        default:
            return theme.palette.grey[400];
    }
};

export const OrderStatuses = ({ orderStatuses }: OrderStatusesProps) => {

    const theme = useTheme();

    const mappedData = orderStatuses.map(orderStatus => ({
        id: orderStatus.status,
        value: orderStatus.count,
        label: capitalizeFirstLetter(orderStatus.status),
        color: getStatusColor(orderStatus.status, theme),
    }));

    const totalOrders = mappedData.reduce((sum, item) => sum + item.value, 0);

    return (
        <Paper
            elevation={6}
            sx={{
                py: 4,
                borderRadius: 3,
                backgroundColor: theme.palette.mode === 'dark'
                    ? theme.palette.background.paper
                    : 'linear-gradient(135deg, #f0f4f8 0%, #d9e2ec 100%)',
                color: theme.palette.text.primary,
                mx: 'auto'
            }}
        >
            <Stack alignItems="center" spacing={3}>
                <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    Розподіл Статусів Замовлень
                </Typography>

                {totalOrders === 0 ? (
                    <Box sx={{ height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Typography variant="subtitle1" color="text.secondary">
                            Немає активних замовлень.
                        </Typography>
                    </Box>
                ) : (
                    <PieChart
                        series={[
                            {
                                data: mappedData,
                                innerRadius: 50,
                                outerRadius: 90,
                                paddingAngle: 1,
                            },
                        ]}
                        width={320}
                        height={260}
                        slotProps={{
                            legend: {
                                direction: 'vertical',
                                position: { vertical: 'middle', horizontal: 'end' },
                                sx: {
                                    pr: 5
                                },
                            },
                        }}
                    />
                )}
            </Stack>
        </Paper>
    );
}