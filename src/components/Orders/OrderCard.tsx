import {Card, CardContent, Typography, Avatar, Box, Button} from '@mui/material';
import {useBreakpoints} from "../../utils/breakpoints.ts";
import {useNavigate} from 'react-router-dom';
import {useUserStore} from "../../store/userStore.ts";
import {useApproveOrder, useRejectOrder} from "../../api/queries";
import {successToastify} from "../../utils/toasts/successToastify.ts";
import {ComplaintModal} from "./CreateComplaintModal.tsx";
import {useState} from "react";

type Order = {
    id: number;
    name: string;
    description: string;
    price: number;
    deadline?: string | null;
    category: { id: number; name: string };
    customer: { firstname: string; lastname: string; email: string; username?: string };
};

export function OrderCard({order, isMyOrders = false, isNew = false, page = 1}: {
    order: Order,
    isMyOrders?: boolean,
    isNew?: boolean,
    page?: number
}) {
    const {isMobile} = useBreakpoints();
    const navigate = useNavigate();

    const {mutate: approveOrder, isPending: isPendingApprove} = useApproveOrder(page);
    const {mutate: rejectOrder, isPending: isPendingReject} = useRejectOrder(page);

    const [isComplaintModalOpen, setIsComplaintModalOpen] = useState(false);

    const isPending = isPendingApprove || isPendingReject;

    const userInfo = useUserStore((state) => state.userInfo);

    const handleApprove = () => {
        approveOrder(order.id, {
            onSuccess: () => {
                successToastify('Замовлення затверджено успішно');
            }
        });
    }

    const handleReject = () => {
        rejectOrder(order.id, {
            onSuccess: () => {
                successToastify('Замовлення відхилено успішно');
            }
        });
    }

    const handleDetailsClick = () => {
        if (isMyOrders) {
            navigate(`/orders/my/${order.id}`);
        } else {
            navigate(`/orders/${order.id}`);
        }
    };

    const handleChatClick = () => {
        navigate(`/chat/${order.id}`);
    };

    return (
        <>
            <Card variant="outlined" sx={{mb: 2}}>
                <CardContent sx={{
                    display: 'flex',
                    gap: 2,
                    flexDirection: isMobile ? 'column' : 'row',
                }}>
                    <Box sx={{flex: 1}}>
                        <Box sx={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start'}}>
                            <Typography variant="h6" component="div">
                                {order.name}
                            </Typography>
                            {isMobile && (
                                <Typography variant="subtitle2" color="primary.main" fontWeight="bold">
                                    ${order.price}
                                </Typography>
                            )}
                        </Box>

                        <Box sx={{display: 'flex', gap: 2, flexWrap: 'wrap'}}>
                            <Typography variant="body2" sx={{bgcolor: 'action.hover', px: 1, borderRadius: 1}}>
                                {order.category.name}
                            </Typography>
                            {!isMobile && (
                                <Typography variant="subtitle2">
                                    Ціна: ${order.price}
                                </Typography>
                            )}
                        </Box>


                        <Box sx={{mt: 2, display: 'flex', gap: 1}}>
                            {isMyOrders && (
                                <>
                                    <Button variant="outlined" onClick={handleChatClick}>
                                        Написати
                                    </Button>
                                    <Button
                                        variant="outlined"
                                        color="error"
                                        onClick={() => setIsComplaintModalOpen(true)}
                                    >
                                        Поскаржитись
                                    </Button>
                                </>
                            )}
                            {isNew && userInfo?.role === 'administrator' && (
                                <>
                                    <Button
                                        variant="contained"
                                        color="success"
                                        size="small"
                                        onClick={handleApprove}
                                        disabled={isPending}
                                    >
                                        Затвердити
                                    </Button>
                                    <Button
                                        variant="outlined"
                                        color="error"
                                        size="small"
                                        onClick={handleReject}
                                        disabled={isPending}
                                    >
                                        Відхилити
                                    </Button>
                                </>
                            )}
                        </Box>

                    </Box>

                    <Box sx={{
                        width: isMobile ? '100%' : 200,
                        textAlign: isMobile ? 'left' : 'right',
                        display: 'flex',
                        flexDirection: isMobile ? 'row' : 'column',
                        justifyContent: 'space-between',
                        alignItems: isMobile ? 'center' : 'flex-end',
                        borderTop: isMobile ? '1px solid' : 'none',
                        borderColor: 'divider',
                        pt: isMobile ? 2 : 0,
                        mt: isMobile ? 1 : 0
                    }}>
                        <Box sx={{
                            display: 'flex',
                            flexDirection: isMobile ? 'row' : 'column',
                            alignItems: 'center',
                            gap: 1
                        }}>
                            <Avatar sx={{
                                ml: isMobile ? 0 : 'auto',
                                bgcolor: 'grey.300',
                                width: 32,
                                height: 32
                            }}>
                                {order.customer.firstname?.[0]}
                            </Avatar>
                            <Box>
                                <Typography variant="body2" fontWeight="bold">
                                    {order.customer.firstname} {order.customer.lastname}
                                </Typography>
                                {!isMobile && (
                                    <Typography variant="caption" color="text.secondary" sx={{display: 'block'}}>
                                        {order.customer.email}
                                    </Typography>
                                )}
                            </Box>
                        </Box>
                        <Button variant="outlined" size="small" sx={{mt: isMobile ? 0 : 1}}
                                onClick={handleDetailsClick}>
                            Деталі
                        </Button>
                    </Box>
                </CardContent>
            </Card>
            <ComplaintModal
                open={isComplaintModalOpen}
                onClose={() => setIsComplaintModalOpen(false)}
                orderId={order.id}
            />
        </>

    )
        ;
}