import { Box, Button, CircularProgress, Paper, Typography, Alert } from '@mui/material';
import UndoIcon from '@mui/icons-material/Undo';
import PaymentIcon from '@mui/icons-material/Payment';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { useRefundMoney, useReleaseMoney } from '../../api/queries';
import { useGetTransactionsByOrder } from '../../api/queries';
import { successToastify } from "../../utils/toasts/successToastify";
import { errorToastify } from "../../utils/toasts/errorToastify";

interface AdminOrderActionsProps {
    orderId: number;
}

export const AdminOrderActions = ({ orderId }: AdminOrderActionsProps) => {
    const { data: transactions, isLoading: isLoadingTransactions } = useGetTransactionsByOrder(orderId);

    const { mutate: refundMoney, isPending: isRefunding } = useRefundMoney();
    const { mutate: releaseMoney, isPending: isReleasing } = useReleaseMoney();

    const refundTransaction = transactions?.find((t: any) => t.type === 'refund');
    const releaseTransaction = transactions?.find((t: any) => t.type === 'release');
    const isProcessed = !!refundTransaction || !!releaseTransaction;

    const handleRefund = () => {
        if (window.confirm('Ви впевнені, що хочете повернути кошти замовнику?')) {
            refundMoney(
                { orderId },
                {
                    onSuccess: () => successToastify('Кошти успішно повернуто замовнику'),
                    onError: () => errorToastify('Помилка при поверненні коштів')
                }
            );
        }
    };

    const handleRelease = () => {
        if (window.confirm('Ви впевнені, що хочете перерахувати кошти виконавцю?')) {
            releaseMoney(
                { orderId },
                {
                    onSuccess: () => successToastify('Кошти успішно виплачено виконавцю'),
                    onError: () => errorToastify('Помилка при виплаті коштів')
                }
            );
        }
    };

    if (isLoadingTransactions) {
        return <CircularProgress size={20} sx={{ mb: 2 }} />;
    }

    if (isProcessed) {
        return (
            <Paper
                elevation={0}
                variant="outlined"
                sx={{ p: 2, mb: 3, borderRadius: 2, bgcolor: 'background.default' }}
            >
                {refundTransaction && (
                    <Alert severity="warning" icon={<UndoIcon />}>
                        <strong>Кошти повернуто замовнику.</strong> Транзакція від {new Date(refundTransaction.createdAt).toLocaleDateString()}
                    </Alert>
                )}
                {releaseTransaction && (
                    <Alert severity="success" icon={<CheckCircleIcon />}>
                        <strong>Кошти виплачено виконавцю.</strong> Транзакція від {new Date(releaseTransaction.createdAt).toLocaleDateString()}
                    </Alert>
                )}
            </Paper>
        );
    }

    return (
        <Paper
            elevation={0}
            variant="outlined"
            sx={{
                p: 3,
                mb: 3,
                borderRadius: 2,
                borderColor: 'warning.main',
                bgcolor: 'warning.light',
                color: 'warning.contrastText'
            }}
        >
            <Typography variant="h6" gutterBottom fontWeight="bold" sx={{ color: 'black' }}>
                Панель адміністратора
            </Typography>
            <Typography variant="body2" sx={{ mb: 2, color: 'rgba(0,0,0,0.7)' }}>
                Управління фінансами замовлення. Ці дії незворотні.
            </Typography>

            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                <Button
                    variant="contained"
                    color="error"
                    startIcon={<UndoIcon />}
                    onClick={handleRefund}
                    disabled={isRefunding || isReleasing}
                >
                    {isRefunding ? <CircularProgress size={24} color="inherit" /> : 'Повернути кошти'}
                </Button>

                <Button
                    variant="contained"
                    color="success"
                    startIcon={<PaymentIcon />}
                    onClick={handleRelease}
                    disabled={isRefunding || isReleasing}
                >
                    {isReleasing ? <CircularProgress size={24} color="inherit" /> : 'Виплатити кошти'}
                </Button>
            </Box>
        </Paper>
    );
};