import React from 'react';
import {Grid, Typography, Box, Container } from '@mui/material';
import PersonAddAltIcon from '@mui/icons-material/PersonAddAlt';
import AssignmentIcon from '@mui/icons-material/Assignment';
import ChatIcon from '@mui/icons-material/Chat';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const steps = [
    {
        label: 'Зареєструйся',
        icon: <PersonAddAltIcon sx={{ fontSize: 50 }} />,
    },
    {
        label: 'Створюй або знаходь завдання',
        icon: <AssignmentIcon sx={{ fontSize: 50 }} />,
    },
    {
        label: 'Спілкуйся',
        icon: <ChatIcon sx={{ fontSize: 50 }} />,
    },
    {
        label: 'Отримуй результат',
        icon: <CheckCircleIcon sx={{ fontSize: 50 }} />,
    },
];

const StepsGrid: React.FC = () => (
    <Container maxWidth="lg" sx={{ py: 5, mt: 10 }}>

        <Typography
            variant="h4"
            component="h2"
            align="center"
            sx={{ fontWeight: 'bold', mb: 6 }}
        >
            З чого почати
        </Typography>

        <Grid container spacing={4} justifyContent="center">
            {steps.map((step, idx) => (
                <Grid key={idx} size={{ xs: 12, sm: 6, md: 3 }}>
                    <Box
                        sx={{
                            p: 3,
                            border: '1px solid lightgray',
                            borderRadius: '24px',
                            textAlign: 'center',
                            height: '220px',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            alignItems: 'center',
                        }}
                    >
                        <Box mb={2}>
                            {step.icon}
                        </Box>
                        <Typography
                            variant="h6"
                            sx={{
                                fontWeight: 500,
                                lineHeight: 1.2,
                                fontSize: '1.1rem'
                            }}
                        >
                            {step.label}
                        </Typography>
                    </Box>
                </Grid>
            ))}
        </Grid>
    </Container>
);

export default StepsGrid;