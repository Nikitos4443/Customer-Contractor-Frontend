import { useState } from 'react';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Typography,
    Rating,
    Box
} from '@mui/material';

interface RateUserModalProps {
    open: boolean;
    onClose: () => void;
    onConfirm: (rating: number) => void;
    isPending: boolean;
}

export const RateUserModal = ({ open, onClose, onConfirm, isPending }: RateUserModalProps) => {
    const [rating, setRating] = useState<number | null>(0);
    const [error, setError] = useState('');

    const handleConfirm = () => {
        if (!rating || rating < 1) {
            setError('Будь ласка, поставте оцінку виконавцю');
            return;
        }
        onConfirm(rating*2);
    };

    const handleClose = () => {
        if (!isPending) {
            setRating(0);
            setError('');
            onClose();
        }
    };

    return (
        <Dialog open={open} onClose={handleClose} fullWidth maxWidth="xs">
            <DialogTitle sx={{ textAlign: 'center', fontWeight: 'bold' }}>
                Оцініть роботу виконавця
            </DialogTitle>
            <DialogContent>
                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', py: 2, gap: 2 }}>
                    <Typography variant="body1" textAlign="center">
                        Прийняття роботи завершить замовлення. Як ви оцінюєте співпрацю?
                    </Typography>

                    <Rating
                        name="contractor-rating"
                        value={rating}
                        onChange={(_, newValue) => {
                            setRating(newValue);
                            setError('');
                        }}
                        size="large"
                        precision={0.5}
                    />

                    {error && (
                        <Typography variant="caption" color="error">
                            {error}
                        </Typography>
                    )}
                </Box>
            </DialogContent>
            <DialogActions sx={{ justifyContent: 'center', pb: 3 }}>
                <Button onClick={handleClose} variant="outlined" color="inherit" disabled={isPending}>
                    Скасувати
                </Button>
                <Button
                    onClick={handleConfirm}
                    variant="contained"
                    color="primary"
                    disabled={isPending || !rating}
                >
                    {isPending ? 'Обробка...' : 'Прийняти та Оцінити'}
                </Button>
            </DialogActions>
        </Dialog>
    );
};