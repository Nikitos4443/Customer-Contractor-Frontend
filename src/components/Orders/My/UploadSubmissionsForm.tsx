import { useState, useRef } from 'react';
import { Paper, Typography, Stack, Box, Button, TextField, CircularProgress, Alert } from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { errorToastify } from '../../../utils/toasts/errorToastify';

interface UploadSubmissionFormProps {
    onUpload: (file: File, comment: string, reset: () => void) => void;
    isUploading: boolean;
    canUpload: boolean;
}

export const UploadSubmissionForm = ({ onUpload, isUploading, canUpload }: UploadSubmissionFormProps) => {
    const [comment, setComment] = useState('');
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.files && event.target.files[0]) {
            setSelectedFile(event.target.files[0]);
        }
    };

    const handleReset = () => {
        setComment('');
        setSelectedFile(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    const handleSubmit = () => {
        if (!selectedFile) {
            errorToastify("Будь ласка, виберіть файл");
            return;
        }
        onUpload(selectedFile, comment, handleReset);
    };

    if (!canUpload) {
        return (
            <Paper elevation={3} sx={{ p: 3, borderRadius: 2, bgcolor: 'background.default' }}>
                <Typography variant="h6" gutterBottom>Завантажити роботу</Typography>
                <Alert severity="warning">
                    Ви не можете завантажити новий файл, поки попередній знаходиться на перевірці або вже прийнятий.
                </Alert>
            </Paper>
        );
    }

    return (
        <Paper elevation={3} sx={{ p: 3, borderRadius: 2, bgcolor: 'background.default' }}>
            <Typography variant="h6" gutterBottom>
                Завантажити нову версію
            </Typography>

            <Stack spacing={2}>
                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileSelect}
                    style={{ display: 'none' }}
                />

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
                    <Button
                        variant="outlined"
                        startIcon={<CloudUploadIcon />}
                        onClick={() => fileInputRef.current?.click()}
                    >
                        Вибрати файл
                    </Button>
                    <Typography variant="body2" sx={{ fontStyle: 'italic', color: selectedFile ? 'text.primary' : 'text.disabled' }}>
                        {selectedFile ? selectedFile.name : "Файл не вибрано"}
                    </Typography>
                </Box>

                <TextField
                    label="Коментар до роботи"
                    multiline
                    rows={3}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    fullWidth
                    variant="outlined"
                    placeholder="Опишіть, що було зроблено..."
                />

                <Button
                    variant="contained"
                    color="primary"
                    onClick={handleSubmit}
                    disabled={!selectedFile || isUploading}
                    sx={{ alignSelf: 'flex-start', minWidth: 200, py: 1.5 }}
                >
                    {isUploading ? <CircularProgress size={24} color="inherit" /> : 'Відправити роботу'}
                </Button>
            </Stack>
        </Paper>
    );
};