import {PieChart} from '@mui/x-charts/PieChart';
import {Box, Paper, Stack, Typography, useTheme} from "@mui/material";

type CategoriesFrequencyProps = {
    categories: Array<{
        id: number,
        categoryName: string,
        count: number
    }>
}

export default function CategoriesFrequency({categories}: CategoriesFrequencyProps) {

    const theme = useTheme();

    const mappedData = categories.map(category => ({
        id: category.id,
        value: category.count,
        label: category.categoryName,
    }));

    const hasData = categories.length > 0;

    return (
        <Paper
            elevation={6}
            sx={{
                py: 4,
                borderRadius: 3,
                backgroundColor: theme.palette.mode === 'dark'
                    ? theme.palette.background.paper
                    : 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
                color: theme.palette.text.primary,
                mx: 'auto',
                width: '100%'
            }}
        >
            <Stack alignItems="center" spacing={3}>
                <Typography variant="h5" sx={{fontWeight: 600}}>
                    Частота категорій виконаних замовлень
                </Typography>

                {!hasData ? (
                    <Box sx={{height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                        <Typography variant="subtitle1" color="text.secondary">
                            Немає завершених замовлень для розрахунку.
                        </Typography>
                    </Box>
                ) : (
                    <PieChart
                        series={[
                            {
                                data: mappedData,
                            },
                        ]}
                        width={300}
                        height={300}
                        hideLegend={false}
                    />
                )}

            </Stack>
        </Paper>
    );
}