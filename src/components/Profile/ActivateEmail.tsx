import {useSendEmailVerificationCode, useVerifyEmail} from "../../api/queries";
import {useState} from "react";
import {Button, Paper, Stack, TextField, Typography} from "@mui/material";
import {errorToastify} from "../../utils/toasts/errorToastify.ts";
import {parseGraphQLError} from "../../utils/parseError.ts";
import {successToastify} from "../../utils/toasts/successToastify.ts";
import {useThrottleWithTimer} from "../../hooks/useThrottleWithTimer.ts";

export const ActivateEmail = () => {
    const [enteredCode, setEnteredCode] = useState('');

    const [throttle, setThrottle] = useThrottleWithTimer();

    const {
        mutate: sendVerificationEmail,
        isPending: isSendVerificationEmailPending
    } = useSendEmailVerificationCode();

    const {
        mutate: verifyEmail,
        isPending: isVerifyEmailPending
    } = useVerifyEmail();

    function handleSendVerificationEmail() {
        sendVerificationEmail(undefined, {
            onSuccess: () => {
                successToastify('Код був надісланий на пошту');
                setThrottle(200);
            },
            onError: (error) => {
                const parsed = parseGraphQLError(error);
                for(const err of parsed.errors) {
                    errorToastify(err);
                }
            }
        });
    }

    function handleVerifyEmail() {
        verifyEmail({code: enteredCode}, {
            onSuccess: () => {
                successToastify('Пошта підтверджена!');
            },
            onError: (error) => {
                const parsed = parseGraphQLError(error);
                for(const err of parsed.errors) {
                    errorToastify(err);
                }
            }
        });
    }

    return (
        <Paper
            elevation={2}
            sx={{
                p: 3,
                mt: 3,
                borderRadius: 3,
                borderLeft: "5px solid #1976d2"
            }}
        >
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                Підтвердіть свою електронну адресу
            </Typography>

            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Щоб мати повний доступ до платформи, потрібно відправити код на пошту а потім ввести його ввідповідне поле.
            </Typography>

            <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={2}
                sx={{ alignItems: { sm: "center" } }}
            >
                <TextField
                    label="Код з пошти"
                    value={enteredCode}
                    onChange={(e) => setEnteredCode(e.target.value)}
                    sx={{ flexGrow: 1 }}
                />

                <Button
                    variant="contained"
                    onClick={handleVerifyEmail}
                    disabled={isVerifyEmailPending || isSendVerificationEmailPending}
                    sx={{ minWidth: 130 }}
                >
                    Перевірити
                </Button>

                <Button
                    variant="outlined"
                    onClick={handleSendVerificationEmail}
                    disabled={isVerifyEmailPending || isSendVerificationEmailPending || throttle > 0}
                    sx={{ minWidth: 150 }}
                >
                    {throttle > 0 ? throttle + 's' : 'Відправити код'}
                </Button>
            </Stack>
        </Paper>

    )
}