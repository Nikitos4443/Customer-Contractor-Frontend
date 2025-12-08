import { Container, CircularProgress, Typography, Box } from "@mui/material";
import { useGetAllComplaints } from "../api/queries";
import { ComplaintCard } from "../components/Complaints/ComplaintCard";

export default function Complaints() {
    const { data: complaints, isLoading, error } = useGetAllComplaints();

    return (
        <Container maxWidth="md" sx={{ py: 5 }}>
            <Typography variant="h4" gutterBottom fontWeight="bold">
                Скарги користувачів
            </Typography>

            {isLoading && (
                <Box sx={{ display: "flex", justifyContent: "center", my: 4 }}>
                    <CircularProgress />
                </Box>
            )}

            {error && <Typography color="error">Не вдалося завантажити скарги.</Typography>}

            {!isLoading && !error && complaints?.length === 0 && (
                <Typography textAlign="center" sx={{ mt: 4, color: "text.secondary" }}>
                    Скарг поки що немає.
                </Typography>
            )}

            {complaints?.map((complaint: any) => (
                <ComplaintCard key={complaint.id} complaint={complaint} />
            ))}
        </Container>
    );
}