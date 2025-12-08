import { Card, CardContent, Typography, Box, Button, Chip } from "@mui/material";
import { useNavigate } from "react-router-dom";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { useBreakpoints } from "../../utils/breakpoints";

export function ComplaintCard({ complaint }: { complaint: any }) {
    const navigate = useNavigate();
    const { isMobile } = useBreakpoints();
    console.log(complaint)
    const isResolved = complaint.status === 'resolved';

    return (
        <Card variant="outlined" sx={{ mb: 2 }}>
            <CardContent sx={{ display: "flex", flexDirection: isMobile ? "column" : "row", gap: 2 }}>
                <Box sx={{ flex: 1 }}>
                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1 }}>
                        <Typography variant="h6">
                            Скарга #{complaint.id}
                        </Typography>
                        <Chip
                            label={isResolved ? "Вирішено" : "Нова"}
                            color={isResolved ? "success" : "error"}
                            size="small"
                            icon={isResolved ? <CheckCircleIcon /> : <ErrorOutlineIcon />}
                        />
                    </Box>

                    <Typography variant="body2" color="text.secondary" gutterBottom>
                        Замовлення: <b>{complaint.order.name}</b> (ID: {complaint.order.id})
                    </Typography>

                    <Typography
                        variant="body1"
                        sx={{
                            mt: 1,
                            mb: 2,
                            fontStyle: "italic",
                            bgcolor: "action.hover",
                            p: 1,
                            borderRadius: 1
                        }}
                    >
                        "{complaint.text.length > 100 ? complaint.text.substring(0, 100) + "..." : complaint.text}"
                    </Typography>

                    <Typography variant="caption" color="text.secondary">
                        Від: {complaint.complainant.username} ({complaint.complainant.email}) | Дата: {new Date(complaint.createdAt).toLocaleDateString()}
                    </Typography>
                </Box>

                <Box sx={{ display: "flex", alignItems: "center", justifyContent: isMobile ? "flex-start" : "flex-end" }}>
                    <Button
                        variant="outlined"
                        onClick={() => navigate(`/complaints/${complaint.id}`)}
                    >
                        Деталі
                    </Button>
                </Box>
            </CardContent>
        </Card>
    );
}