import { PieChart } from '@mui/x-charts/PieChart';
import { Paper, Stack, Typography, useTheme, Box } from "@mui/material";

type PunctualityStatsProps = {
    punctuality: {
        totalCompleted: number,
        onTimeCompleted: number,
        completionRate: number
    }
}

export const Punctuality = ({ punctuality }: PunctualityStatsProps) => {

    const theme = useTheme();

    const completionPercentage = Math.round(punctuality.completionRate * 100)/100;
    const data = [
        {
            id: 0,
            value: completionPercentage,
            label: 'Вчасно',
            color: theme.palette.success.main,
        },
        {
            id: 1,
            value: 100 - completionPercentage,
            label: 'Із запізненням',
            color: theme.palette.error.light,
        },
    ];

    const hasData = punctuality.totalCompleted > 0;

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
                <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    Ефективність та Пунктуальність
                </Typography>

                {!hasData ? (
                    <Box sx={{ height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Typography variant="subtitle1" color="text.secondary">
                            Немає завершених замовлень для розрахунку.
                        </Typography>
                    </Box>
                ) : (
                    <>
                        <Box sx={{ position: 'relative', width: 300, height: 300 }}>
                            <PieChart
                                series={[
                                    {
                                        data: data,
                                        innerRadius: 80,
                                        outerRadius: 130,
                                        paddingAngle: 0,
                                        cornerRadius: 5,
                                        startAngle: -90,
                                        endAngle: 270,
                                    },
                                ]}
                                width={300}
                                height={300}
                                slotProps={{ legend: { sx: { "display": "none" } } }}
                            />
                            <Box
                                sx={{
                                    position: 'absolute',
                                    top: '50%',
                                    left: '50%',
                                    transform: 'translate(-50%, -50%)',
                                    textAlign: 'center',
                                }}
                            >
                                <Typography variant="h4" sx={{ fontWeight: 700, color: theme.palette.success.dark }}>
                                    {completionPercentage}%
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                    Вчасно
                                </Typography>
                            </Box>
                        </Box>

                        <Stack direction="row" spacing={4} justifyContent="center" sx={{ mt: 2 }}>
                            <Stack alignItems="center">
                                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                                    {punctuality.onTimeCompleted}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    Вчасно здано
                                </Typography>
                            </Stack>
                            <Stack alignItems="center">
                                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                                    {punctuality.totalCompleted}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    Всього виконано
                                </Typography>
                            </Stack>
                        </Stack>
                    </>
                )}
            </Stack>
        </Paper>
    );
}