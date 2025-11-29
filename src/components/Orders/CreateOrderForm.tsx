import React, { useState } from 'react';
import {
    Box,
    TextField,
    Button,
    Typography,
    CircularProgress,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    useTheme,
} from '@mui/material';
import { useCreateOrder, useGetCategories } from '../../api/queries';
import type { CreateOrderInput, DateTime } from '../../api/types';
import {successToastify} from "../../utils/toasts/successToastify.ts";
import {useNavigate} from "react-router-dom";

const getMinDatetime = () => {
    const now = new Date();

    const pad = (num: number) => num.toString().padStart(2, '0');

    const year = now.getFullYear();
    const month = pad(now.getMonth() + 1);
    const day = pad(now.getDate());
    const hours = pad(now.getHours());
    const minutes = pad(now.getMinutes());

    return `${year}-${month}-${day}T${hours}:${minutes}`;
};

const formatDeadline = (dateString: string): DateTime | undefined => {
    if (!dateString) return undefined;
    return new Date(dateString).toISOString();
};

export function CreateOrderForm() {
    const theme = useTheme();
    const navigate = useNavigate();
    const { data: categories, isLoading: isCatsLoading } = useGetCategories();
    const { mutate: createOrder, isPending } = useCreateOrder();

    const [formData, setFormData] = useState<Omit<CreateOrderInput, 'deadline'> & { deadline: string }>({
        name: '',
        description: '',
        price: 0,
        category_id: 0,
        deadline: '',
    });

    const [errors, setErrors] = useState<Record<string, string>>({});

    const handleChange = (e: any) => {
        const { name, value } = e.target;
        if (name) {
            setFormData(prev => ({ ...prev, [name]: value }));
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const handleNumericChange = (e: any) => {
        const { name, value } = e.target;
        const numValue = Number(value);
        if (name && (value === '' || (!isNaN(numValue) && numValue >= 0))) {
            setFormData(prev => ({ ...prev, [name]: value === '' ? '' : numValue }));
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const validate = () => {
        const tempErrors: Record<string, string> = {};
        if (!formData.name) tempErrors.name = "Назва є обов'язковою";
        if (!formData.description) tempErrors.description = "Опис є обов'язковим";
        if(formData.description.length < 100 || formData.description.length > 5000) tempErrors.description = "Опис повинен бути мінімум 100 і максимум 5000 символів";
        if (formData.price <= 0) tempErrors.price = "Ціна має бути більше 0";
        if (!formData.category_id) tempErrors.category_id = "Категорія є обов'язковою";

        setErrors(tempErrors);
        return Object.keys(tempErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validate()) {
            const dataToSubmit: CreateOrderInput = {
                name: formData.name,
                description: formData.description,
                price: formData.price,
                category_id: formData.category_id,
                deadline: formatDeadline(formData.deadline),
            };

            createOrder(dataToSubmit, {
                onSuccess: () => {
                    setFormData({
                        name: '',
                        description: '',
                        price: 0,
                        category_id: 0,
                        deadline: '',
                    });

                    successToastify('Successfully created order!');
                    navigate('/');
                },
            });
        }
    };

    return (
        <Box
            sx={{
                display: 'flex',
                justifyContent: 'center',
                p: 3,
            }}
        >
            <Box
                component="form"
                onSubmit={handleSubmit}
                sx={{
                    width: '100%',
                    maxWidth: 400,
                    p: 4,
                    borderRadius: theme.shape.borderRadius,
                    boxShadow: theme.shadows[3],
                    backgroundColor: theme.palette.background.paper,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 3,
                }}
            >
                <Typography variant="h5" align="center" sx={{ mb: 2 }}>
                    Створення замовлення
                </Typography>

                <TextField
                    variant="outlined"
                    fullWidth
                    label="Назва"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    error={!!errors.name}
                    helperText={errors.name}
                />

                <TextField
                    variant="outlined"
                    fullWidth
                    label="Опис"
                    name="description"
                    multiline
                    rows={10}
                    value={formData.description}
                    onChange={handleChange}
                    error={!!errors.description}
                    helperText={errors.description}
                />

                <FormControl fullWidth error={!!errors.category_id}>
                    <InputLabel id="category-label">Категорія</InputLabel>
                    <Select
                        labelId="category-label"
                        label="Категорія"
                        name="category_id"
                        value={formData.category_id}
                        onChange={handleChange}
                        disabled={isCatsLoading}
                    >
                        {isCatsLoading ? (
                            <MenuItem disabled>
                                <CircularProgress size={20} /> Завантаження...
                            </MenuItem>
                        ) : (
                            categories?.map((cat: any) => (
                                <MenuItem key={cat.id} value={cat.id}>
                                    {cat.name}
                                </MenuItem>
                            ))
                        )}
                    </Select>
                    {!!errors.category_id && (
                        <Typography color="error" variant="caption">{errors.category_id}</Typography>
                    )}
                </FormControl>

                <TextField
                    variant="outlined"
                    fullWidth
                    label="Ціна"
                    name="price"
                    type="number"
                    //@ts-expect-error no error
                    value={formData.price === 0 && formData.price !== '' ? '' : formData.price}
                    onChange={handleNumericChange}
                    error={!!errors.price}
                    helperText={errors.price}
                />

                <TextField
                    variant="outlined"
                    fullWidth
                    label="Термін виконання"
                    name="deadline"
                    type="datetime-local"
                    value={formData.deadline}
                    onChange={handleChange}
                    InputLabelProps={{ shrink: true }}
                    inputProps={{
                        min: getMinDatetime()
                    }}
                />

                <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    fullWidth
                    disabled={isPending}
                    sx={{ height: 50, mt: 2 }}
                >
                    {isPending ? <CircularProgress size={24} color="inherit" /> : 'Створити'}
                </Button>
            </Box>
        </Box>
    );
}