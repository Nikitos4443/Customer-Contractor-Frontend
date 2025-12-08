import { useParams, useNavigate } from "react-router-dom";
import {
    Container,
    Box,
    Typography,
    Paper,
    CircularProgress,
    Button,
    Chip,
    Divider,
    Grid,
    Avatar,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import PersonIcon from "@mui/icons-material/Person";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";

import { useGetComplaintDetails, useResolveComplaint } from "../api/queries";
import { successToastify } from "../utils/toasts/successToastify";

export default function ComplaintDetails() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const complaintId = Number(id);

    const { data: complaint, isLoading } = useGetComplaintDetails(complaintId);

    const { mutate: resolveComplaint, isPending: isResolving } = useResolveComplaint();

    const handleResolve = () => {
        if (window.confirm("Ви впевнені, що хочете позначити скаргу як вирішену? Переконайтеся, що ви провели необхідні фінансові операції (Refund/Release) перед цим.")) {
            resolveComplaint(complaintId, {
                onSuccess: () => {
                    successToastify("Скаргу успішно закрито");
                }
            });
        }
    };

    if (isLoading) {
        return (
            <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
                <CircularProgress />
            </Box>
        );
    }

    if (!complaint) {
        return (
            <Box sx={{ p: 3, textAlign: "center" }}>
                <Typography variant="h5">Скаргу не знайдено</Typography>
            </Box>
        );
    }

    const isResolved = complaint.status === 'resolved';
    const order = complaint.order;

    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            <Button startIcon={<ArrowBackIcon />} onClick={() => navigate("/complaints")} sx={{ mb: 2 }}>
                Назад до списку
            </Button>

            <Grid container spacing={3}>
                <Grid size={{xs: 12, md: 5}}>
                    <Paper elevation={3} sx={{ p: 3, mb: 3, borderRadius: 2 }}>
                        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 2 }}>
                            <Typography variant="h6" fontWeight="bold">Скарга #{complaint.id}</Typography>
                            <Chip
                                label={isResolved ? "Вирішено" : "Нова"}
                                color={isResolved ? "success" : "error"}
                                icon={isResolved ? <CheckCircleIcon /> : <ErrorOutlineIcon />}
                            />
                        </Box>

                        <Typography variant="subtitle2" color="text.secondary">Текст скарги:</Typography>
                        <Box sx={{
                            bgcolor: (theme) => theme.palette.mode === 'dark' ? 'error.dark' : 'error.light',
                            color: (theme) => theme.palette.mode === 'dark' ? 'error.contrastText' : 'error.contrastText',
                            p: 2,
                            borderRadius: 1,
                            my: 1
                        }}>
                            <Typography variant="body1">{complaint.text}</Typography>
                        </Box>

                        <Box sx={{ mt: 2, display: "flex", gap: 1, alignItems: "center" }}>
                            <Avatar sx={{ width: 24, height: 24 }} />
                            <Typography variant="body2">
                                <b>Скаржник:</b> {complaint.complainant.firstname} {complaint.complainant.lastname} ({complaint.complainant.email})
                            </Typography>
                        </Box>

                        {!isResolved && (
                            <Button
                                variant="contained"
                                color="success"
                                fullWidth
                                sx={{ mt: 3 }}
                                onClick={handleResolve}
                                disabled={isResolving}
                            >
                                {isResolving ? "Обробка..." : "Позначити як вирішено"}
                            </Button>
                        )}
                    </Paper>

                    <Paper elevation={1} sx={{ p: 3, borderRadius: 2, border: "1px solid", borderColor: "divider" }}>
                        <Typography variant="h6" gutterBottom>Контекст замовлення</Typography>
                        <Divider sx={{ mb: 2 }} />

                        <Typography variant="subtitle1" fontWeight="bold">{order.name}</Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                            {order.description}
                        </Typography>

                        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
                            <AttachMoneyIcon color="primary" />
                            <Typography fontWeight="bold">{order.price} USD</Typography>
                        </Box>

                        <Box sx={{ mt: 2 }}>
                            <Typography variant="caption" display="block">Замовник (Customer):</Typography>
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
                                <PersonIcon fontSize="small" />
                                <Typography variant="body2">{order.customer?.username || "Невідомо"}</Typography>
                            </Box>
                        </Box>

                        <Button
                            variant="outlined"
                            size="small"
                            fullWidth
                            sx={{ mt: 2 }}
                            onClick={() => navigate(`/orders/${order.id}`)}
                        >
                            Перейти до замовлення
                        </Button>
                    </Paper>
                </Grid>

                <Grid size={{xs: 12, md: 7}}>
                    <Paper elevation={3} sx={{ p: 0, borderRadius: 2, height: "80vh", display: "flex", flexDirection: "column" }}>
                        <Box sx={{
                            p: 2,
                            borderBottom: "1px solid",
                            borderColor: "divider",
                            bgcolor: (theme) => theme.palette.mode === 'dark' ? 'grey.900' : 'grey.100',
                            borderTopLeftRadius: 8,
                            borderTopRightRadius: 8
                        }}>
                            <Typography variant="h6">Історія переписки</Typography>
                            <Typography variant="caption" color="text.secondary">
                                Аналіз повідомлень допоможе прийняти рішення
                            </Typography>
                        </Box>

                        <Box sx={{
                            flex: 1,
                            overflowY: "auto",
                            p: 3,
                            bgcolor: (theme) => theme.palette.mode === 'dark' ? 'background.default' : '#f5f7fa'
                        }}>
                            {order.messages && order.messages.length > 0 ? (
                                order.messages.map((msg: any) => {
                                    const isCustomer = msg.sender.id === order.customer.id;

                                    return (
                                        <Box
                                            key={msg.id}
                                            sx={{
                                                display: "flex",
                                                flexDirection: "column",
                                                alignItems: isCustomer ? "flex-start" : "flex-end",
                                                mb: 2
                                            }}
                                        >
                                            <Typography variant="caption" sx={{ mb: 0.5, px: 1 }}>
                                                {msg.sender.username} ({isCustomer ? "Замовник" : "Виконавець"})
                                            </Typography>

                                            {/* ВИПРАВЛЕННЯ 4: Кольори бульбашок */}
                                            <Paper
                                                elevation={1}
                                                sx={{
                                                    p: 2,
                                                    maxWidth: "80%",
                                                    bgcolor: isCustomer
                                                        ? (theme) => theme.palette.mode === 'dark' ? 'grey.800' : 'white'
                                                        : 'primary.main',

                                                    color: isCustomer
                                                        ? 'text.primary'
                                                        : 'primary.contrastText',

                                                    borderRadius: 2,
                                                    borderTopLeftRadius: isCustomer ? 0 : 2,
                                                    borderTopRightRadius: isCustomer ? 2 : 0,
                                                }}
                                            >
                                                <Typography variant="body1">{msg.text}</Typography>
                                            </Paper>
                                            <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5 }}>
                                                {new Date(msg.createdAt).toLocaleString()}
                                            </Typography>
                                        </Box>
                                    );
                                })
                            ) : (
                                <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100%" }}>
                                    <Typography color="text.secondary">Повідомлень у цьому замовленні немає.</Typography>
                                </Box>
                            )}
                        </Box>
                    </Paper>
                </Grid>
            </Grid>
        </Container>
    );
}