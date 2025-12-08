import { useState } from 'react';
import { useParams } from 'react-router-dom';
import {
    Box,
    Typography,
    Paper,
    CircularProgress,
    Avatar,
    Divider,
    Grid,
    Chip,
    TextField,
    Button,
    Container,
} from '@mui/material';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import CategoryIcon from '@mui/icons-material/Category';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import { useCreateApplication, useGetOrderApplications, useGetOrderById, useAcceptApplication } from '../api/queries';
import { useUserStore } from '../store/userStore';
import { errorToastify } from "../utils/toasts/errorToastify.ts";
import { successToastify } from "../utils/toasts/successToastify.ts";
import { CustomerApplications } from '../components/Orders/CustomerApplications';
import {AdminOrderActions} from "../components/Orders/AdminOrderActions.tsx"; // Імпорт нового компонента

export default function OrderDetailsPage() {
    const { id } = useParams<{ id: string }>();
    const orderId = Number(id);
    const userInfo = useUserStore((state) => state.userInfo);

    const { data: orderApplications, isPending: isPendingGetApplications } = useGetOrderApplications(orderId);
    const { data: order, isLoading } = useGetOrderById(orderId);

    const { mutate: createApplication, isPending: isCreatingApplication } = useCreateApplication();
    const { mutate: acceptApplication, isPending: isAcceptingApplication } = useAcceptApplication();


    const [comment, setComment] = useState('');

    const isCustomer = userInfo?.role === 'customer';
    const isAdmin = userInfo?.role === 'administrator';
    const isOrderOwner = order?.customer.id === userInfo?.id;

    const handleSubmitApplication = () => {
        if (!comment.trim()) {
            errorToastify('Add comment');
            return;
        }

        createApplication({
            orderId,
            comment
        }, {
            onSuccess: () => {
                successToastify('Successfully sent application!')
                setComment('');
            },
        });
    };

    const handleAcceptApplication = (applicationId: number) => {
        acceptApplication({ applicationId }, {
            onSuccess: () => {
                successToastify('Виконавця успішно затверджено! Статус замовлення оновлено.');
            },
        });
    };

    if (isLoading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
                <CircularProgress />
            </Box>
        );
    }

    if (!order) {
        return (
            <Box sx={{ p: 3, textAlign: 'center' }}>
                <Typography variant="h5">Замовлення не знайдено</Typography>
            </Box>
        );
    }

    // eslint-disable-next-line react-hooks/purity
    const formattedDate = new Date(order.createdAt || Date.now()).toLocaleDateString('uk-UA', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });

    const deadlineDate = order.deadline
        ? new Date(order.deadline).toLocaleDateString('uk-UA')
        : 'Не вказано';

    return (
        <Container maxWidth="md" sx={{ py: 4 }}>

            {isAdmin && (
                <AdminOrderActions orderId={orderId} />
            )}

            <Paper elevation={3} sx={{ p: { xs: 2, sm: 4 }, borderRadius: 2 }}>
                <Box sx={{
                    display: 'flex',
                    flexDirection: { xs: 'column', sm: 'column', md: 'row' },
                    justifyContent: 'space-between',
                    alignItems: { xs: 'flex-start', sm: 'flex-start' },
                    mb: 3
                }}>
                    <Typography
                        variant="h5"
                        component="h1"
                        fontWeight="bold"
                        sx={{ mr: { xs: 0, sm: 2 }, mb: { xs: 1, sm: 0 } }}
                    >
                        {order.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ whiteSpace: 'nowrap' }}>
                        {formattedDate}
                    </Typography>
                </Box>

                <Box sx={{ mb: 4 }}>
                    <Typography variant="h6" gutterBottom fontWeight="bold">
                        Опис
                    </Typography>
                    <Typography variant="body1" sx={{ whiteSpace: 'pre-line', color: 'text.primary' }}>
                        {order.description}
                    </Typography>
                </Box>

                <Grid container spacing={3} sx={{ mb: 4 }}>
                    <Grid size={{xs: 12, md: 4}}>
                        <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                            Термін виконання
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'text.secondary' }}>
                            <CalendarTodayIcon fontSize="small" />
                            <Typography variant="body2">{deadlineDate}</Typography>
                        </Box>
                    </Grid>

                    <Grid size={{xs: 12, md: 4}}>
                        <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                            Категорія
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Chip
                                icon={<CategoryIcon fontSize="small" />}
                                label={order.category.name}
                                variant="outlined"
                                size="small"
                            />
                        </Box>
                    </Grid>

                    <Grid size={{xs: 12, md: 4}}>
                        <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                            Ціна
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'text.secondary' }}>
                            <AttachMoneyIcon fontSize="small" />
                            <Typography variant="body2" fontWeight="bold" color="primary">
                                {order.price} USD
                            </Typography>
                        </Box>
                    </Grid>
                </Grid>

                <Divider sx={{ mb: 3 }} />

                <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <Box sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 2,
                        textAlign: 'right',
                        flexDirection: { xs: 'row-reverse', sm: 'row' },
                        justifyContent: { xs: 'flex-start', sm: 'flex-end' },
                        width: { xs: '100%', sm: 'auto' }
                    }}>
                        <Avatar
                            sx={{ width: 48, height: 48, bgcolor: 'primary.light', color: 'primary.contrastText' }}
                        >
                            {order.customer.firstname?.[0]?.toUpperCase()}
                        </Avatar>
                        <Box>
                            <Typography variant="subtitle1" fontWeight="bold" lineHeight={1.2}>
                                {order.customer.firstname} {order.customer.lastname}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                                {order.customer.email}
                            </Typography>
                        </Box>
                    </Box>
                </Box>
            </Paper>

            <CustomerApplications
                applications={orderApplications}
                isLoading={isPendingGetApplications}
                isCustomer={isCustomer}
                isOrderOwner={isOrderOwner}
                onAccept={handleAcceptApplication}
                isAccepting={isAcceptingApplication}
            />

            {userInfo?.role === 'contractor' && (
                <Paper elevation={0} variant="outlined" sx={{ p: { xs: 2, sm: 3 }, borderRadius: 2, bgcolor: 'background.default' }}>
                    <Typography variant="h6" gutterBottom>
                        Подати заявку
                    </Typography>

                    <TextField
                        fullWidth
                        multiline
                        rows={4}
                        placeholder="Коментар до заявки..."
                        variant="outlined"
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        sx={{ mb: 2, bgcolor: 'background.paper' }}
                    />

                    <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                        <Button
                            variant="contained"
                            color="primary"
                            size="large"
                            onClick={handleSubmitApplication}
                            fullWidth={true}
                            sx={{ minWidth: { xs: '100%', sm: 200 }, textTransform: 'none', fontWeight: 'bold' }}
                            disabled={isCreatingApplication || (orderApplications && orderApplications.some((application: any) => application.contractor.id === userInfo?.id))}
                        >
                            {isCreatingApplication ? (
                                <CircularProgress size={24} color="inherit" />
                            ) : (orderApplications && orderApplications.some((application: any) => application.contractor.id === userInfo?.id))
                                ? "Ви вже подали заявку"
                                : "Подати заявку"
                            }
                        </Button>
                    </Box>
                </Paper>
            )}
        </Container>
    );
}