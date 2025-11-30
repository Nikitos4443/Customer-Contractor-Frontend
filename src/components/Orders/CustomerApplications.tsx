import {
    Box,
    Typography,
    Paper,
    Avatar,
    Stack,
    Chip,
    Button,
    CircularProgress
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

interface CustomerApplicationsProps {
    applications: any[] | undefined;
    isLoading: boolean;
    isCustomer: boolean;
    isOrderOwner: boolean;
    onAccept: (applicationId: number) => void;
    isAccepting: boolean;
}

export const CustomerApplications = ({
     applications,
     isLoading,
     isCustomer,
     isOrderOwner,
     onAccept,
     isAccepting
 }: CustomerApplicationsProps) => {
    return (
        <Box sx={{mt: 4, mb: 4}}>
            <Typography variant="h6" fontWeight="bold" gutterBottom
                        sx={{display: 'flex', alignItems: 'center', gap: 1}}>
                Заявки виконавців
                {applications && <Chip label={applications.length} size="small" color="default"/>}
            </Typography>

            {isLoading ? (
                <Box sx={{display: 'flex', justifyContent: 'center', p: 2}}>
                    <CircularProgress size={30}/>
                </Box>
            ) : applications && applications.length > 0 ? (
                <Box sx={{display: 'flex', flexDirection: 'column', gap: 2}}>
                    {applications.map((app: any) => (
                        <Paper
                            key={app.id}
                            elevation={1}
                            sx={{
                                p: 2,
                                borderRadius: 2,
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                flexWrap: 'wrap',
                                gap: 2
                            }}
                        >
                            <Box sx={{display: 'flex', alignItems: 'center', gap: 2}}>
                                <Avatar alt={app.contractor.firstname}>
                                    {app.contractor.firstname?.[0]?.toUpperCase()}
                                </Avatar>
                                <Box>
                                    <Stack direction="row" spacing={1} alignItems="center">
                                        <Typography variant="subtitle1" fontWeight="bold">
                                            {app.contractor.firstname} {app.contractor.lastname}
                                        </Typography>
                                        <Chip
                                            label={app.status}
                                            color={app.status === 'new' ? 'primary' : 'default'}
                                            size="small"
                                        />
                                    </Stack>
                                    <Typography variant="body2" color="text.secondary">
                                        @{app.contractor.username} (Rating: {app.contractor.rating || 'N/A'})
                                    </Typography>
                                    {app.comment && (
                                        <Typography variant="body1" color="text.secondary" mt={1}
                                                    sx={{fontSize: '0.9rem', maxWidth: 400}}>
                                            Коментар: *{app.comment}*
                                        </Typography>
                                    )}
                                </Box>
                            </Box>

                            {isCustomer && isOrderOwner && app.status === 'NEW' && (
                                <Button
                                    variant="contained"
                                    color="success"
                                    size="small"
                                    onClick={() => onAccept(app.id)}
                                    startIcon={isAccepting ? <CircularProgress size={18} color="inherit"/> :
                                        <CheckCircleIcon/>}
                                    disabled={isAccepting}
                                >
                                    Затвердити
                                </Button>
                            )}
                        </Paper>
                    ))}
                </Box>
            ) : (
                <Paper elevation={0} variant="outlined" sx={{p: 3, textAlign: 'center', bgcolor: 'background.default'}}>
                    <Typography color="text.secondary">
                        Поки що немає заявок.
                    </Typography>
                </Paper>
            )}
        </Box>
    );
};