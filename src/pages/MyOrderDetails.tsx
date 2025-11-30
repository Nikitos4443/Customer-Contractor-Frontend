import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Box, Typography, CircularProgress, Container } from '@mui/material';

import {
    useGetOrderById,
    useGetOrderSubmissions,
    useAcceptSubmission,
    useRejectSubmission,
    useGetOrderApplications,
    useAcceptApplication
} from '../api/queries';
import { useUploadSubmission, useDownloadSubmission } from '../api/queries';
import { useUserStore } from '../store/userStore';

import { successToastify } from '../utils/toasts/successToastify';
import { errorToastify } from '../utils/toasts/errorToastify';

import { OrderInfoCard } from '../components/Orders/My/OrderInfoCard';
import { SubmissionsList } from '../components/Orders/My/SubmissionsList';
import { UploadSubmissionForm } from '../components/Orders/My/UploadSubmissionsForm';
import { RateUserModal } from '../components/Orders/My/RateUserModal';
import { CustomerApplications } from '../components/Orders/CustomerApplications';

export default function MyOrderDetails() {
    const { id } = useParams<{ id: string }>();
    const orderId = Number(id);
    const userInfo = useUserStore((state) => state.userInfo);

    const isContractor = userInfo?.role === 'contractor';
    const isCustomer = userInfo?.role === 'customer';

    const { data: order, isLoading: isOrderLoading } = useGetOrderById(orderId);

    const { data: submissions, isLoading: isSubmissionsLoading } = useGetOrderSubmissions(orderId);

    const { data: applications, isPending: isApplicationsLoading } = useGetOrderApplications(orderId);

    const { mutate: uploadFile, isPending: isUploading } = useUploadSubmission();
    const { mutate: downloadFile, isPending: isDownloading } = useDownloadSubmission();
    const { mutate: acceptSubmission, isPending: isAcceptingSubmission } = useAcceptSubmission();
    const { mutate: rejectSubmission, isPending: isRejectingSubmission } = useRejectSubmission();

    const { mutate: acceptApplication, isPending: isAcceptingApplication } = useAcceptApplication();

    const [isRateModalOpen, setIsRateModalOpen] = useState(false);
    const [submissionToAccept, setSubmissionToAccept] = useState<number | null>(null);

    const isOrderOpen = order?.status === 'open';
    const isOrderInProgressOrDone = order?.status === 'inprogress' || order?.status === 'completed';
    const isOrderOwner = order?.customer.id === userInfo?.id;

    const hasActiveSubmissions = submissions?.some((s: any) => s.status === 'NEW' || s.status === 'ACCEPTED');
    const canUpload = isContractor && !hasActiveSubmissions && order?.status === 'inprogress';

    const handleUpload = (file: File, comment: string, reset: () => void) => {
        uploadFile({ file, orderId, comment }, {
            onSuccess: () => {
                successToastify("Роботу успішно відправлено на перевірку!");
                reset();
            },
            onError: () => errorToastify("Помилка при завантаженні файлу")
        });
    };

    const handleDownload = (submissionId: number, filename: string) => {
        downloadFile({ submissionId, filename }, {
            onError: () => errorToastify("Не вдалося скачати файл.")
        });
    };

    const handleRejectSubmission = (submissionId: number) => {
        if (window.confirm("Ви впевнені, що хочете відхилити цю роботу?")) {
            rejectSubmission(submissionId, {
                onSuccess: () => successToastify("Роботу відхилено.")
            });
        }
    };

    const handleAcceptSubmissionClick = (submissionId: number) => {
        setSubmissionToAccept(submissionId);
        setIsRateModalOpen(true);
    };

    const handleConfirmAcceptSubmission = (rating: number) => {
        if (submissionToAccept) {
            acceptSubmission({
                submissionId: submissionToAccept,
                userRatingValue: rating
            }, {
                onSuccess: () => {
                    successToastify("Роботу прийнято! Замовлення завершено.");
                    setIsRateModalOpen(false);
                    setSubmissionToAccept(null);
                }
            });
        }
    };

    const handleAcceptApplication = (applicationId: number) => {
        acceptApplication({ applicationId }, {
            onSuccess: () => {
                successToastify("Виконавця затверджено! Замовлення перейшло в статус виконання.");
            },
        });
    };

    const handleCloseRateModal = () => {
        setIsRateModalOpen(false);
        setSubmissionToAccept(null);
    };

    if (isOrderLoading) {
        return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}><CircularProgress /></Box>;
    }

    if (!order) {
        return <Box sx={{ p: 3, textAlign: 'center' }}><Typography variant="h5">Замовлення не знайдено</Typography></Box>;
    }

    return (
        <Container maxWidth="md" sx={{ py: 4 }}>
            <OrderInfoCard order={order} />

            {isOrderOpen && isCustomer && (
                <CustomerApplications
                    applications={applications}
                    isLoading={isApplicationsLoading}
                    isCustomer={isCustomer}
                    isOrderOwner={isOrderOwner}
                    onAccept={handleAcceptApplication}
                    isAccepting={isAcceptingApplication}
                />
            )}

            {isOrderInProgressOrDone && (
                <Box sx={{ mb: 4 }}>
                    <Typography variant="h5" fontWeight="bold" gutterBottom sx={{ mb: 2 }}>
                        Виконана робота
                    </Typography>

                    {isSubmissionsLoading ? (
                        <Box sx={{ display: 'flex', justifyContent: 'center' }}><CircularProgress /></Box>
                    ) : (
                        <SubmissionsList
                            submissions={submissions}
                            isCustomer={isCustomer}
                            onDownload={handleDownload}
                            onAccept={handleAcceptSubmissionClick}
                            onReject={handleRejectSubmission}
                            loadingStates={{
                                isDownloading,
                                isAccepting: isAcceptingSubmission,
                                isRejecting: isRejectingSubmission
                            }}
                        />
                    )}
                </Box>
            )}

            {isContractor && order?.status === 'inprogress' && (
                <UploadSubmissionForm
                    onUpload={handleUpload}
                    isUploading={isUploading}
                    canUpload={canUpload}
                />
            )}

            <RateUserModal
                open={isRateModalOpen}
                onClose={handleCloseRateModal}
                onConfirm={handleConfirmAcceptSubmission}
                isPending={isAcceptingSubmission}
            />
        </Container>
    );
}