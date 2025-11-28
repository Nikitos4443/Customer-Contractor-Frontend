import { Box, Typography, Container } from '@mui/material';
import StepsGrid from '../components/Home/StepsGrid.tsx';

const Home = () => (
    <Container maxWidth="lg" sx={{ mt: { xs: 8, md: 12 }, mb: 8 }}>
        <Box
            sx={{
                textAlign: 'center',
                maxWidth: 700,
                mx: 'auto',
                mb: 6,
            }}
        >
            <Typography
                variant="h3"
                component="h1"
                sx={{
                    fontWeight: 700,
                    lineHeight: 1.2,
                    mb: 2,
                }}
            >
                Платформа для пошуку IT-фрілансерів та проектів
            </Typography>
            <Typography
                variant="h6"
                color="text.secondary"
                sx={{
                    lineHeight: 1.6,
                }}
            >
                Знаходь виконавців або проекти у сфері програмування, дизайну, тестування та інших напрямках IT
            </Typography>
        </Box>

        <StepsGrid />
    </Container>
);

export default Home;
