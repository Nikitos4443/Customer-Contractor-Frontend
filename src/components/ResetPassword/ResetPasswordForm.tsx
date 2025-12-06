import { useState } from "react";
import { Box, Button, TextField, Typography, Stack } from "@mui/material";
import {useResetPassword} from "../../api/queries";
import {successToastify} from "../../utils/toasts/successToastify.ts";
import {useNavigate} from "react-router-dom";
import {parseGraphQLError} from "../../utils/parseError.ts";
import {errorToastify} from "../../utils/toasts/errorToastify.ts";

export const ResetPasswordForm = ({token}: {token: string}) => {
    const navigate = useNavigate();
    const {
        mutate: resetPassword,
        isPending: isResetPasswordPending
    } = useResetPassword()

    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const handleSubmit = () => {

        if(password !== confirmPassword) {
            errorToastify('Passwords do not match! Please try again.')
            return;
        }

        resetPassword({
            token,
            password,
            confirmPassword
        }, {
            onSuccess: () => {
                successToastify('Пароль успішно скинуто!');
                navigate('/login');
            },
            onError: (error) => {
                const parsed = parseGraphQLError(error);
                for(const err of parsed.errors) {
                    errorToastify(err);
                }
            }
        })
    };

    return (
        <Box
            sx={{
                p: 4,
                borderRadius: 3,
                mt: 30,
                boxShadow: 3,
                maxWidth: 500,
                mx: "auto"
            }}
        >
            <Typography variant="h4" sx={{ mb: 3, fontWeight: 600, display: "flex", justifyContent: "center" }}>
                Reset your password
            </Typography>

            <Stack spacing={2}>
                <TextField
                    label="New password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    fullWidth
                />

                <TextField
                    label="Confirm password"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    fullWidth
                />

                <Button
                    variant="contained"
                    size="large"
                    sx={{ mt: 1 }}
                    onClick={handleSubmit}
                    disabled={isResetPasswordPending}
                >
                    Reset password
                </Button>
            </Stack>
        </Box>
    );
};
