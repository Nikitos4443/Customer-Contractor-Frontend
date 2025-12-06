import { useState } from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    TextField,
    Typography
} from "@mui/material";
import { useCreateComplaint } from "../../api/queries";
import { successToastify } from "../../utils/toasts/successToastify";

interface ComplaintModalProps {
    open: boolean;
    onClose: () => void;
    orderId: number;
}

export function ComplaintModal({ open, onClose, orderId }: ComplaintModalProps) {
    const [text, setText] = useState("");
    const { mutate: createComplaint, isPending } = useCreateComplaint();

    const handleSubmit = () => {
        if (!text.trim()) return;

        createComplaint({
            orderId,
            text
        }, {
            onSuccess: () => {
                successToastify("Скаргу успішно відправлено");
                setText("");
                onClose();
            }
        });
    };

    const handleClose = () => {
        setText("");
        onClose();
    };

    return (
        <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
            <DialogTitle>Подати скаргу на замовлення</DialogTitle>
            <DialogContent>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    Опишіть проблему детально. Адміністратор розгляне ваше звернення разом з історією переписки.
                </Typography>
                <TextField
                    autoFocus
                    margin="dense"
                    label="Текст скарги"
                    type="text"
                    fullWidth
                    multiline
                    rows={4}
                    variant="outlined"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                />
            </DialogContent>
            <DialogActions>
                <Button onClick={handleClose} color="inherit">
                    Скасувати
                </Button>
                <Button
                    onClick={handleSubmit}
                    variant="contained"
                    color="error"
                    disabled={!text.trim() || isPending}
                >
                    {isPending ? "Відправка..." : "Відправити скаргу"}
                </Button>
            </DialogActions>
        </Dialog>
    );
}