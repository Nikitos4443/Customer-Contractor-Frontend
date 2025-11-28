import React, { useState } from 'react';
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
import type { UserRoles } from '../../types';
import type { SelectChangeEvent } from '@mui/material/Select';

const roles = [
    { value: 'customer', label: 'Замовник' },
    { value: 'contractor', label: 'Виконавець' },
    { value: 'administrator', label: 'Адміністратор' },
];

interface RegisterValues {
    firstName: string;
    lastName: string;
    email: string;
    role: UserRoles | '';
    password: string;
    confirmPassword: string;
}

const initialState: RegisterValues = {
    firstName: '',
    lastName: '',
    email: '',
    role: '',
    password: '',
    confirmPassword: '',
};

export default function RegisterForm() {
    const [values, setValues] = useState<RegisterValues>(initialState);
    const [errors, setErrors] = useState<Partial<Record<keyof RegisterValues, string>>>({});
    const [touched, setTouched] = useState<Partial<Record<keyof RegisterValues, boolean>>>({});
    const navigate = useNavigate();

    const validate = () => {
        const newErrors: Record<string, string> = {};
        if (!values.firstName.trim()) newErrors.firstName = 'Вкажіть ім’я';
        if (!values.lastName.trim()) newErrors.lastName = 'Вкажіть прізвище';
        if (!values.email.trim()) newErrors.email = 'Вкажіть пошту';
        else if (!/^\S+@\S+\.\S+$/.test(values.email)) newErrors.email = 'Некоректна пошта';
        if (!values.role) newErrors.role = 'Оберіть роль';
        if (!values.password) newErrors.password = 'Вкажіть пароль';
        else if (values.password.length < 6) newErrors.password = 'Пароль має бути не менше 6 символів';
        if (!values.confirmPassword) newErrors.confirmPassword = 'Підтвердіть пароль';
        else if (values.password !== values.confirmPassword) newErrors.confirmPassword = 'Паролі не співпадають';
        return newErrors;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setValues({ ...values, [name]: value });
        setTouched({ ...touched, [name]: true });
    };

    const handleSelectChange = (e: SelectChangeEvent<string>) => {
        const { name, value } = e.target;
        setValues({ ...values, [name]: value as UserRoles });
        setTouched({ ...touched, [name]: true });
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLDivElement>) => {
        const target = e.target as HTMLInputElement & HTMLSelectElement;
        const name = target.name;
        setTouched({ ...touched, [name]: true });
        setErrors(validate());
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const newErrors = validate();
        setErrors(newErrors);
        setTouched({
            firstName: true,
            lastName: true,
            email: true,
            role: true,
            password: true,
            confirmPassword: true,
        });

        if (Object.keys(newErrors).length === 0) {
            alert(`Реєстрація успішна!\n${JSON.stringify(values, null, 2)}`);
            setValues(initialState);
            setTouched({});
            setErrors({});
        }
    };

    return (
        <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{
                maxWidth: 480,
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

            <TextField
                label="Ім’я"
                name="firstName"
                value={values.firstName}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.firstName && Boolean(errors.firstName)}
                helperText={touched.firstName && errors.firstName}
                fullWidth
                autoComplete="given-name"
            />
            <TextField
                label="Прізвище"
                name="lastName"
                value={values.lastName}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.lastName && Boolean(errors.lastName)}
                helperText={touched.lastName && errors.lastName}
                fullWidth
                autoComplete="family-name"
            />
            <TextField
                label="Пошта"
                name="email"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.email && Boolean(errors.email)}
                helperText={touched.email && errors.email}
                fullWidth
                autoComplete="email"
            />

            <FormControl
                error={touched.role && Boolean(errors.role)}
                fullWidth
            >
                <InputLabel>Виберіть роль</InputLabel>
                <Select
                    name="role"
                    value={values.role}
                    label="Виберіть роль"
                    onChange={handleSelectChange}
                    onBlur={handleBlur}
                >
                    {roles.map((role) => (
                        <MenuItem key={role.value} value={role.value}>
                            {role.label}
                        </MenuItem>
                    ))}
                </Select>
                <FormHelperText>{touched.role && errors.role}</FormHelperText>
            </FormControl>

            <TextField
                label="Пароль"
                name="password"
                type="password"
                value={values.password}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.password && Boolean(errors.password)}
                helperText={touched.password && errors.password}
                fullWidth
                autoComplete="new-password"
            />
            <TextField
                label="Підтвердіть пароль"
                name="confirmPassword"
                type="password"
                value={values.confirmPassword}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.confirmPassword && Boolean(errors.confirmPassword)}
                helperText={touched.confirmPassword && errors.confirmPassword}
                fullWidth
                autoComplete="new-password"
            />

            <Button
                type="submit"
                variant="contained"
                size="large"
                sx={{ mt: 2, fontWeight: 600 }}
                fullWidth
            >
                Підтвердити
            </Button>

            <Typography align="center" mt={1}>
                Вже є акаунт?{' '}
                <Link component="button" onClick={() => navigate('/login')} underline="hover">
                    Увійти
                </Link>
            </Typography>
        </Box>
    );
}
