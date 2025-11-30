import {useState, useEffect} from 'react';
import {
    Box,
    Typography,
    Button,
    Paper,
    Modal,
    TextField,
    Stack,
} from '@mui/material';
import {successToastify} from "../../utils/toasts/successToastify.ts";
import {useUpdateUser} from "../../api/queries";
import {parseGraphQLError} from "../../utils/parseError.ts";
import {errorToastify} from "../../utils/toasts/errorToastify.ts";

interface EditProfileModalProps {
    open: boolean;
    onClose: () => void;
    initialData?: {
        firstname: string;
        lastname: string;
        username: string;
    };
}

export const EditProfileModal = ({open, onClose, initialData}: EditProfileModalProps) => {
    const {mutate: updateUser, isPending, error} = useUpdateUser();

    const [formData, setFormData] = useState({
        firstname: '',
        lastname: '',
        username: '',
    });

    const [errors, setErrors] = useState({
        firstname: '',
        lastname: '',
        username: '',
    });

    useEffect(() => {
        if (initialData) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setFormData(initialData);
        }
    }, [initialData]);

    useEffect(() => {
        if(error) {
            const {errors} = parseGraphQLError(error);
            for(const err of errors) {
                errorToastify(err);
            }
        }
    }, [error]);

    const validate = () => {
        const newErrors = {
            firstname: '',
            lastname: '',
            username: '',
        };
        let isValid = true;

        if (!formData.firstname.trim()) {
            newErrors.firstname = "Ім'я не може бути пустим";
            isValid = false;
        }
        if (!formData.lastname.trim()) {
            newErrors.lastname = 'Прізвище не може бути пустим';
            isValid = false;
        }
        if (!formData.username.trim()) {
            newErrors.username = 'Нікнейм не може бути пустим';
            isValid = false;
        }

        setErrors(newErrors);
        return isValid;
    };

    const handleSubmit = () => {
        if (validate()) {
            updateUser({
                username: formData.username,
                firstname: formData.firstname,
                lastname: formData.lastname,
            }, {
                onSuccess: () => {
                    successToastify('Профіль успішно оновлено');
                    onClose();
                }
            });
        }
    };

    const handleChange = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        if (errors[field as keyof typeof errors]) {
            setErrors(prev => ({ ...prev, [field]: '' }));
        }
    };

    return (
        <Modal open={open} onClose={onClose}>
            <Paper
                sx={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: 400,
                    p: 4,
                    outline: 'none',
                }}
            >
                <Typography variant="h6" gutterBottom>
                    Редагувати профіль
                </Typography>
                <Stack spacing={2} sx={{mt: 2}}>
                    <TextField
                        label="Ім'я"
                        fullWidth
                        value={formData.firstname}
                        onChange={(e) => handleChange('firstname', e.target.value)}
                        error={!!errors.firstname}
                        helperText={errors.firstname}
                    />
                    <TextField
                        label="Прізвище"
                        fullWidth
                        value={formData.lastname}
                        onChange={(e) => handleChange('lastname', e.target.value)}
                        error={!!errors.lastname}
                        helperText={errors.lastname}
                    />
                    <TextField
                        label="Нікнейм"
                        fullWidth
                        value={formData.username}
                        onChange={(e) => handleChange('username', e.target.value)}
                        error={!!errors.username}
                        helperText={errors.username}
                    />
                    <Box sx={{display: 'flex', justifyContent: 'flex-end', gap: 1, mt: 2}}>
                        <Button onClick={onClose} variant="outlined" color="secondary">
                            Скасувати
                        </Button>
                        <Button onClick={handleSubmit} variant="contained" disabled={isPending}>
                            Зберегти
                        </Button>
                    </Box>
                </Stack>
            </Paper>
        </Modal>
    );
};