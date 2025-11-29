import {
    Box,
    TextField,
    Button,
    Typography,
    Select,
    MenuItem,
    FormControl,
    InputLabel,
    FormHelperText,
    Link
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { useRegister } from '../../api/queries';
import type { UserRoles } from '../../types';
import { useBreakpoints } from "../../utils/breakpoints.ts";
import {parseGraphQLError} from "../../utils/parseError.ts";
import {errorToastify} from "../../utils/toasts/errorToastify.ts";
import {successToastify} from "../../utils/toasts/successToastify.ts";

const roles = [
    { value: 'customer', label: 'Замовник' },
    { value: 'contractor', label: 'Виконавець' },
];

interface RegisterInput {
    firstName: string;
    lastName: string;
    username: string;
    email: string;
    role: UserRoles | '';
    password: string;
    confirmPassword: string;
}

export default function RegisterForm() {
    const navigate = useNavigate();
    const { isMobile } = useBreakpoints();
    const registerMutation = useRegister();

    const {
        control,
        handleSubmit,
        watch,
        formState: { errors }
    } = useForm<RegisterInput>({
        defaultValues: {
            firstName: '',
            lastName: '',
            username: '',
            email: '',
            role: '',
            password: '',
            confirmPassword: '',
        },
        mode: 'onBlur',
    });

    const onSubmit = async (data: RegisterInput) => {
        try {
            await registerMutation.mutateAsync({
                email: data.email,
                username: data.username,
                firstname: data.firstName,
                lastname: data.lastName,
                password: data.password,
                confirmPassword: data.confirmPassword,
                role: data.role as UserRoles,
            });
            successToastify('Successfully registered!');

            navigate('/login');
        } catch (error: any) {
            const { errors } = parseGraphQLError(error);
            for(const err of errors) {
                errorToastify(err);
            }
        }
    };

    const password = watch('password');

    return (
        <Box
            component="form"
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            sx={{
                maxWidth: 800,
                mx: 'auto',
                mt: { xs: 8, md: 12 },
                p: 4,
                borderRadius: 3,
                boxShadow: 2,
                bgcolor: 'background.paper',
                display: 'flex',
                flexDirection: 'column',
                gap: 2.5,
            }}
        >
            <Typography variant="h4" align="center" fontWeight={700} mb={2}>
                Реєстрація
            </Typography>

            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
                    gap: 2.5,
                }}
            >
                <Controller
                    name="firstName"
                    control={control}
                    rules={{ required: "Вкажіть ім'я" }}
                    render={({ field }) => (
                        <TextField
                            {...field}
                            label="Ім'я"
                            error={!!errors.firstName}
                            helperText={errors.firstName?.message || ' '}
                            fullWidth
                        />
                    )}
                />

                <Controller
                    name="lastName"
                    control={control}
                    rules={{ required: "Вкажіть прізвище" }}
                    render={({ field }) => (
                        <TextField
                            {...field}
                            label="Прізвище"
                            error={!!errors.lastName}
                            helperText={errors.lastName?.message || ' '}
                            fullWidth
                        />
                    )}
                />

                <Controller
                    name="username"
                    control={control}
                    rules={{ required: "Вкажіть юзернейм" }}
                    render={({ field }) => (
                        <TextField
                            {...field}
                            label="Юзернейм"
                            error={!!errors.username}
                            helperText={errors.username?.message || ' '}
                            fullWidth
                            autoComplete="username"
                        />
                    )}
                />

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

                <FormControl error={!!errors.role} fullWidth>
                    <InputLabel>Виберіть роль</InputLabel>
                    <Controller
                        name="role"
                        control={control}
                        rules={{ required: "Оберіть роль" }}
                        render={({ field }) => (
                            <Select
                                {...field}
                                label="Виберіть роль"
                            >
                                {roles.map((role) => (
                                    <MenuItem key={role.value} value={role.value}>
                                        {role.label}
                                    </MenuItem>
                                ))}
                            </Select>
                        )}
                    />
                    <FormHelperText>{errors.role?.message || ' '}</FormHelperText>
                </FormControl>

                <Controller
                    name="password"
                    control={control}
                    rules={{
                        required: "Вкажіть пароль",
                        minLength: {
                            value: 8,
                            message: "Пароль має бути не менше 8 символів"
                        }
                    }}
                    render={({ field }) => (
                        <TextField
                            {...field}
                            label="Пароль"
                            type="password"
                            error={!!errors.password}
                            helperText={errors.password?.message || ' '}
                            fullWidth
                            autoComplete="new-password"
                        />
                    )}
                />

                <Controller
                    name="confirmPassword"
                    control={control}
                    rules={{
                        required: "Підтвердіть пароль",
                        validate: (val) => val === password || "Паролі не співпадають"
                    }}
                    render={({ field }) => (
                        <TextField
                            {...field}
                            label="Підтвердіть пароль"
                            type="password"
                            error={!!errors.confirmPassword}
                            helperText={errors.confirmPassword?.message || ' '}
                            fullWidth
                            sx={{ gridColumn: isMobile ? '1' : 'span 2' }}
                        />
                    )}
                />
            </Box>

            <Button
                type="submit"
                variant="contained"
                size="large"
                sx={{ mt: 2, fontWeight: 600 }}
                fullWidth
                disabled={registerMutation.isPending || Object.keys(errors).length > 0}
            >
                {registerMutation.isPending ? 'Реєстрація...' : 'Зареєструватися'}
            </Button>
            <Typography align="center" mt={1}>
                Вже є акаунт?{' '}
                <Link component="button" type="button" onClick={() => navigate('/login')} underline="hover">
                    Увійти
                </Link>
            </Typography>
        </Box>
    );
}