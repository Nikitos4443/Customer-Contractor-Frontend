import {
    Box,
    Typography,
    Paper,
    Chip,
    Button,
    Stack,
    Alert,
    Avatar,
    Divider,
    useTheme,
    useMediaQuery
} from '@mui/material';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import ThumbDownIcon from '@mui/icons-material/ThumbDown';
import DownloadIcon from '@mui/icons-material/Download';
import PersonIcon from '@mui/icons-material/Person';

interface SubmissionsListProps {
    submissions: any[];
    isCustomer: boolean;
    onDownload: (id: number, name: string) => void;
    onAccept: (id: number) => void;
    onReject: (id: number) => void;
    loadingStates: {
        isDownloading: boolean;
        isAccepting: boolean;
        isRejecting: boolean;
    };
}

export const SubmissionsList = ({
    submissions,
    isCustomer,
    onDownload,
    onAccept,
    onReject,
    loadingStates
}: SubmissionsListProps) => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

    if (!submissions || submissions.length === 0) {
        return (
            <Alert severity="info" variant="outlined" sx={{ mt: 2 }}>
                Роботи ще не завантажено.
            </Alert>
        );
    }

    return (
        <Stack spacing={2}>
            {submissions.map((sub: any) => {
                const statusColor =
                    sub.status === 'ACCEPTED' ? 'success.main' :
                        sub.status === 'REJECTED' ? 'error.main' : 'info.main';

                return (
                    <Paper
                        key={sub.id}
                        elevation={2}
                        sx={{
                            p: 2,
                            borderRadius: 2,
                            borderLeft: `6px solid`,
                            borderColor: statusColor,
                            transition: '0.3s',
                            '&:hover': {
                                boxShadow: 4
                            }
                        }}
                    >
                        <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} justifyContent="space-between">
                            <Box sx={{ flexGrow: 1 }}>
                                <Stack direction="row" spacing={2} alignItems="flex-start">
                                    <Avatar sx={{ bgcolor: 'primary.light' }}>
                                        <InsertDriveFileIcon />
                                    </Avatar>
                                    <Box>
                                        <Typography variant="h6" component="div" sx={{ wordBreak: 'break-all', lineHeight: 1.2, mb: 0.5 }}>
                                            {sub.fileName || "Без назви"}
                                        </Typography>

                                        {sub.contractor && (
                                            <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                                                <PersonIcon fontSize="small" color="action" />
                                                <Typography variant="body2" color="text.secondary">
                                                    {sub.contractor.firstname} {sub.contractor.lastname}
                                                </Typography>
                                            </Stack>
                                        )}

                                        <Stack direction="row" spacing={1} flexWrap="wrap" gap={1}>
                                            {sub.status === 'ACCEPTED' &&
                                                <Chip icon={<CheckCircleIcon />} label="Прийнято" color="success" size="small" variant="outlined" />}
                                            {sub.status === 'REJECTED' &&
                                                <Chip icon={<CancelIcon />} label="Відхилено" color="error" size="small" variant="outlined" />}
                                            {sub.status === 'NEW' &&
                                                <Chip icon={<AccessTimeIcon />} label="Очікує перевірки" color="info" size="small" variant="outlined" />}

                                            <Typography variant="caption" color="text.disabled" sx={{ alignSelf: 'center' }}>
                                                {new Date(sub.createdAt || Date.now()).toLocaleDateString()}
                                            </Typography>
                                        </Stack>
                                    </Box>
                                </Stack>

                                {sub.content && (
                                    <Box sx={{ mt: 2, p: 1.5, bgcolor: 'grey.50', borderRadius: 1, border: '1px dashed lightgrey' }}>
                                        <Typography variant="body2" color="text.secondary" fontStyle="italic">
                                            "{sub.content}"
                                        </Typography>
                                    </Box>
                                )}
                            </Box>

                            <Box sx={{
                                display: 'flex',
                                flexDirection: { xs: 'column', md: 'column' },
                                gap: 1,
                                justifyContent: 'center',
                                minWidth: { md: '200px' },
                                borderLeft: { md: '1px solid #eee' },
                                pl: { md: 2 }
                            }}>
                                <Button
                                    variant="outlined"
                                    startIcon={<DownloadIcon />}
                                    onClick={() => onDownload(sub.id, sub.fileName)}
                                    disabled={loadingStates.isDownloading}
                                    fullWidth
                                    size={isMobile ? "medium" : "small"}
                                >
                                    Скачати файл
                                </Button>

                                {isCustomer && sub.status === 'NEW' && (
                                    <>
                                        <Divider flexItem sx={{ my: 1, display: { xs: 'none', md: 'block' } }} />

                                        <Button
                                            variant="contained"
                                            color="success"
                                            startIcon={<ThumbUpIcon />}
                                            onClick={() => onAccept(sub.id)}
                                            disabled={loadingStates.isRejecting || loadingStates.isAccepting}
                                            fullWidth
                                            disableElevation
                                        >
                                            Прийняти
                                        </Button>

                                        <Button
                                            variant="outlined"
                                            color="error"
                                            startIcon={<ThumbDownIcon />}
                                            onClick={() => onReject(sub.id)}
                                            disabled={loadingStates.isRejecting || loadingStates.isAccepting}
                                            fullWidth
                                        >
                                            Відхилити
                                        </Button>
                                    </>
                                )}
                            </Box>
                        </Stack>
                    </Paper>
                );
            })}
        </Stack>
    );
};