import {Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField, Typography} from "@mui/material";
import {useState} from "react";
import {useSendResetPasswordLink} from "../../api/queries";
import {successToastify} from "../../utils/toasts/successToastify.ts";
import {parseGraphQLError} from "../../utils/parseError.ts";
import {errorToastify} from "../../utils/toasts/errorToastify.ts";

interface ResetPasswordModalProps {
    open: boolean;
    onClose: () => void;
}

export const ResetPasswordModal = ({open, onClose}: ResetPasswordModalProps) => {
    const {
        mutate: sendResetPasswordLink,
        isPending: isSendResetPasswordLinkPending
    } = useSendResetPasswordLink();

    const [email, setEmail] = useState('');

    const handleConfirm = () => {
        sendResetPasswordLink({
            email
        },{
            onSuccess: () => {
                successToastify('Посилання для скидання паролю відправлено на вашу пошту');
                onClose();
            },
            onError: (error) => {
                const parsed = parseGraphQLError(error);
                for(const err of parsed.errors) {
                    errorToastify(err);
                }
            }
        })
    }

    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
            <DialogTitle
                sx={{
                    textAlign: "center",
                    fontWeight: 700,
                    pb: 1
                }}
            >
                Скидання паролю
            </DialogTitle>

            <DialogContent>
                <Box
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 2,
                        py: 1,
                        textAlign: "center"
                    }}
                >
                    <Typography variant="body1" color="text.secondary">
                        Введіть ваш email, і посилання для скидання паролю буде надіслано на вашу пошту
                    </Typography>

                    <TextField
                        fullWidth
                        label="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </Box>
            </DialogContent>

            <DialogActions sx={{ justifyContent: "center", pb: 2, gap: 2 }}>
                <Button
                    onClick={onClose}
                    variant="outlined"
                    color="inherit"
                    disabled={isSendResetPasswordLinkPending}
                    sx={{ minWidth: 120 }}
                >
                    Скасувати
                </Button>

                <Button
                    onClick={handleConfirm}
                    variant="contained"
                    disabled={
                        isSendResetPasswordLinkPending ||
                        email.length === 0
                    }
                    sx={{ minWidth: 120 }}
                >
                    Відправити
                </Button>
            </DialogActions>
        </Dialog>
    )
}