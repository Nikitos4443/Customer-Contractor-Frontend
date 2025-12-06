import {Paper, Stack, Typography, useTheme, Grid, Box} from "@mui/material";

type SpendingProps = {
    spending: {
        totalSpent: number,
        averageOrderPrice: number,
        totalCompletedOrders: number
    }
}

export const Spending = ({spending}: SpendingProps) => {
    const theme = useTheme();

    const formattedCurrency = (amount: number) => {
        return new Intl.NumberFormat('uk-UA', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0
        }).format(amount);
    };

    const hasData = spending.totalSpent > 0;

    const statCards = [
        {
            title: "Всього Витрачено",
            value: formattedCurrency(spending.totalSpent),
            color: theme.palette.primary.main,
            subtext: `Виконано ${spending.totalCompletedOrders} замовлень`
        },
        {
            title: "Середній Чек",
            value: formattedCurrency(spending.averageOrderPrice),
            color: theme.palette.secondary.main,
            subtext: 'Середня вартість Ваших замовлень'
        },
    ];

    return (
        <Paper
            elevation={6}
            sx={{
                py: 4,
                borderRadius: 3,
                backgroundColor: theme.palette.mode === 'dark'
                    ? theme.palette.background.paper
                    : 'linear-gradient(135deg, #e0f2f1 0%, #b2dfdb 100%)',
                color: theme.palette.text.primary,
                mx: 'auto'
            }}
        >
            <Stack alignItems="center" spacing={4}>
                <Typography variant="h5" sx={{fontWeight: 600}}>
                    Фінансова Активність
                </Typography>

                {!hasData ? (
                    <Box sx={{minHeight: 150, display: 'flex', alignItems: 'center', justifyContent: 'center', p: 3}}>
                        <Typography variant="subtitle1" color="text.secondary">
                            Немає завершених замовлень для розрахунку витрат.
                        </Typography>
                    </Box>
                ) : (
                    <Grid container spacing={3} justifyContent="center" sx={{px: 3}}>
                        {statCards.map((card, index) => (
                            <Grid size={{md: 6, xs: 12}} key={index}>
                                <Paper
                                    elevation={3}
                                    sx={{
                                        p: 3,
                                        textAlign: 'center',
                                        borderLeft: `5px solid ${card.color}`,
                                        transition: 'transform 0.3s',
                                        '&:hover': {
                                            transform: 'translateY(-4px)',
                                            boxShadow: theme.shadows[8]
                                        }
                                    }}
                                >
                                    <Typography variant="caption" color="text.secondary" gutterBottom>
                                        {card.title}
                                    </Typography>
                                    <Stack direction="row" spacing={1} alignItems="center" justifyContent="center">
                                        <Typography variant="h4" sx={{fontWeight: 700, color: card.color}}>
                                            {card.value}
                                        </Typography>
                                    </Stack>
                                </Paper>
                            </Grid>
                        ))}
                    </Grid>
                )}
            </Stack>
        </Paper>
    );
}