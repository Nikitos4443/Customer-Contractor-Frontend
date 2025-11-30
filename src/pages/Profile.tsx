import {Avatar, Box, Button, Chip, CircularProgress, Divider, Paper, Typography} from "@mui/material";
import EditIcon from '@mui/icons-material/Edit';
import SaveIcon from '@mui/icons-material/Save';
import CancelIcon from '@mui/icons-material/Close';
import {useAddSkills, useGetAllSkills, useGetCurrentUser, useGetSkillsByUserId} from "../api/queries";
import {useState} from "react";
import {EditProfileModal} from "../components/Profile/EditProfileModal.tsx";
import {useUserStore} from "../store/userStore.ts";

export default function Profile() {
    const {data: user, isLoading: isUserLoading} = useGetCurrentUser();
    const {data: allSkills} = useGetAllSkills();
    const {data: userSkills, isLoading: isUserSkillsLoading} = useGetSkillsByUserId();
    const {mutate: updateSkills, isPending: isUpdatingSkills} = useAddSkills();

    const userInfo = useUserStore((store) => store.userInfo);

    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isEditingSkills, setIsEditingSkills] = useState(false);
    const [selectedSkillIds, setSelectedSkillIds] = useState<number[]>([]);

    const handleStartEditingSkills = () => {
        if (userSkills) {
            setSelectedSkillIds(userSkills.map((s: any) => s.id));
        }
        setIsEditingSkills(true);
    };

    const handleCancelEditingSkills = () => {
        if (userSkills) {
            setSelectedSkillIds(userSkills.map((s: any) => s.id));
        }
        setIsEditingSkills(false);
    };

    const toggleSkill = (skillId: number) => {
        setSelectedSkillIds(prev =>
            prev.includes(skillId)
                ? prev.filter(id => id !== skillId)
                : [...prev, skillId]
        );
    };

    const handleSaveSkills = () => {
        const selectedSkillNames = allSkills
            ?.filter((s: any) => selectedSkillIds.includes(s.id))
            .map((s: any) => s.name) || [];

        updateSkills({skillNames: selectedSkillNames}, {
            onSuccess: () => {
                setIsEditingSkills(false);
            }
        });
    };

    if (isUserLoading || isUserSkillsLoading) {
        return (
            <Box sx={{display: 'flex', justifyContent: 'center', mt: 10}}>
                <CircularProgress/>
            </Box>
        );
    }

    return (
        <Box sx={{py: 5, maxWidth: 800, mx: 'auto'}}>
            <Paper elevation={3} sx={{p: 4, mb: 3}}>
                <Box sx={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2}}>
                    <Box sx={{display: 'flex', alignItems: 'center', gap: 3}}>
                        <Avatar
                            sx={{width: 80, height: 80, fontSize: 32}}
                        >
                            {user?.firstname?.[0]?.toUpperCase() || 'U'}
                        </Avatar>
                        <Box>
                            <Typography variant="h5" fontWeight="bold">
                                {user?.firstname} {user?.lastname}
                            </Typography>
                            <Typography variant="body1" color="text.secondary">
                                @{user?.username}
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{mt: 0.5}}>
                                {user?.email}
                            </Typography>
                            {user.role === 'contractor' &&
                            <Typography variant="body2" color="text.secondary" sx={{mt: 0.5}}>
                                Rating: {user?.rating}
                            </Typography>
                            }
                            <Chip
                                label={user?.role}
                                size="small"
                                color="primary"
                                variant="outlined"
                                sx={{mt: 1, textTransform: 'capitalize'}}
                            />
                        </Box>
                    </Box>
                    <Box sx={{display: 'flex', gap: 1}}>
                        <Button
                            variant="outlined"
                            startIcon={<EditIcon/>}
                            onClick={() => setIsEditModalOpen(true)}
                        >
                            Редагувати
                        </Button>
                    </Box>
                </Box>

                {userInfo?.role !== 'contractor' ? null : (
                    <>
                        <Divider sx={{my: 3}}/>
                        <Box sx={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2}}>
                            <Typography variant="h6">
                                Мої навички
                            </Typography>
                            {!isEditingSkills ? (
                                <Button variant="text" onClick={handleStartEditingSkills}>
                                    Змінити
                                </Button>
                            ) : (
                                <Box sx={{display: 'flex', gap: 1}}>
                                    <Button
                                        size="small"
                                        variant="outlined"
                                        color="secondary"
                                        startIcon={<CancelIcon/>}
                                        onClick={handleCancelEditingSkills}
                                        disabled={isUpdatingSkills}
                                    >
                                        Скасувати
                                    </Button>
                                    <Button
                                        size="small"
                                        variant="contained"
                                        startIcon={isUpdatingSkills ? <CircularProgress size={20} color="inherit"/> :
                                            <SaveIcon/>}
                                        onClick={handleSaveSkills}
                                        disabled={isUpdatingSkills}
                                    >
                                        Зберегти
                                    </Button>
                                </Box>
                            )}
                        </Box>

                        <Box sx={{display: 'flex', flexWrap: 'wrap', gap: 1}}>
                            {isEditingSkills ? (
                                allSkills?.map((skill: any) => {
                                    const isSelected = selectedSkillIds.includes(skill.id);
                                    return (
                                        <Chip
                                            key={skill.id}
                                            label={skill.name}
                                            onClick={() => toggleSkill(skill.id)}
                                            color={isSelected ? 'primary' : 'default'}
                                            variant={isSelected ? 'filled' : 'outlined'}
                                            sx={{cursor: 'pointer'}}
                                        />
                                    );
                                })
                            ) : (
                                userSkills && userSkills.length > 0 ? (
                                    userSkills.map((skill: any) => (
                                        <Chip
                                            key={skill.id}
                                            label={skill.name}
                                            color="primary"
                                            variant="filled"
                                        />
                                    ))
                                ) : (
                                    <Typography variant="body2" color="text.secondary">
                                        Навички ще не додані
                                    </Typography>
                                )
                            )}
                        </Box>
                    </>
                )}

            </Paper>

            <EditProfileModal
                open={isEditModalOpen}
                onClose={() => setIsEditModalOpen(false)}
                initialData={{
                    firstname: user?.firstname || '',
                    lastname: user?.lastname || '',
                    username: user?.username || '',
                }}
            />
        </Box>
    );
}