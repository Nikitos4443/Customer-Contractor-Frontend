import {
    Box,
    TextField,
    Button,
    Typography,
    Link
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { useLogin } from '../../api/queries';
import { parseGraphQLError } from "../../utils/parseError.ts";
import { errorToastify } from "../../utils/toasts/errorToastify.ts";
import { successToastify } from "../../utils/toasts/successToastify.ts";
import type { LoginInput } from '../../api/types.ts';
import {useState} from "react";
import {ResetPasswordModal} from "./ResetPasswordModal.tsx";

export default function LoginForm() {
    const navigate = useNavigate();
    const loginMutation = useLogin();

    const [isResetPasswordOpened, setIsResetPasswordOpened] = useState(false);

    const {
        control,
        handleSubmit,
        formState: { errors }
    } = useForm<LoginInput>({
        defaultValues: {
            email: '',
            password: '',
        },
        mode: 'onBlur',
    });

    const onSubmit = async (data: LoginInput) => {
        try {
            await loginMutation.mutateAsync(data);
            successToastify('Успішний вхід!');
            navigate('/');
        } catch (error: any) {
            const { errors } = parseGraphQLError(error);
            for(const err of errors) {
                errorToastify(err);
            }
        }
    };

    return (
        <Box
            component="form"
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            sx={{
                maxWidth: 500,
                mx: 'auto',
                mt: 25,
                p: 4,
                borderRadius: 3,
                boxShadow: 2,
                bgcolor: 'background.paper',
                display: 'flex',
                flexDirection: 'column',
                gap: 2.5,
            }}
        >
            <Typography variant="h4" align="center" fontWeight={700} mb={1}>
                Вхід
            </Typography>

            <Controller
                name="email"
                control={control}
                rules={{
                    required: "Вкажіть пошту",
                    pattern: {
                        value: /^\S+@\S+\.\S+$/,
                        message: "Некоректна пошта"
                    }
                }}
                render={({ field }) => (
                    <TextField
                        {...field}
                        label="Пошта"
                        error={!!errors.email}
                        helperText={errors.email?.message || ' '}
                        fullWidth
                        autoComplete="email"
                    />
                )}
            />

            <Controller
                name="password"
                control={control}
                rules={{ required: "Вкажіть пароль" }}
                render={({ field }) => (
                    <TextField
                        {...field}
                        label="Пароль"
                        type="password"
                        error={!!errors.password}
                        helperText={errors.password?.message || ' '}
                        fullWidth
                        autoComplete="current-password"
                    />
                )}
            />

            <Button
                type="submit"
                variant="contained"
                size="large"
                sx={{ mt: 1, fontWeight: 600 }}
                fullWidth
                disabled={loginMutation.isPending}
            >
                {loginMutation.isPending ? 'Вхід...' : 'Увійти'}
            </Button>

            <Typography align="center" mt={1}>
                Немає акаунту?{' '}
                <Link component="button" type="button" onClick={() => navigate('/register')} underline="hover">
                    Зареєструватися
                </Link>
            </Typography>

            <Typography align="center" mt={1}>
                Забули пароль?{' '}
                <Link component="button" type="button" onClick={() => setIsResetPasswordOpened(true)} underline="hover">
                    Скинути пароль
                </Link>
            </Typography>

            <ResetPasswordModal open={isResetPasswordOpened} onClose={() => setIsResetPasswordOpened(false)}/>
        </Box>
    );
}