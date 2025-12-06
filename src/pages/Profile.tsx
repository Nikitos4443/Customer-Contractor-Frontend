import {Box, CircularProgress} from "@mui/material";
import {useGetCurrentUser, useGetSkillsByUserId} from "../api/queries";
import {useState} from "react";
import {EditProfileModal} from "../components/Profile/EditProfileModal.tsx";
import {useUserStore} from "../store/userStore.ts";
import {ActivateEmail} from "../components/Profile/ActivateEmail.tsx";
import {ProfileCard} from "../components/Profile/ProfileCard.tsx";
import {ProfileStats} from "../components/Profile/statistics/ProfileStats.tsx";

export default function Profile() {
    const {data: user, isLoading: isUserLoading} = useGetCurrentUser();
    const {data: userSkills, isLoading: isUserSkillsLoading} = useGetSkillsByUserId();

    const userInfo = useUserStore((store) => store.userInfo);

    const [isEditModalOpen, setIsEditModalOpen] = useState(false);

    if (isUserLoading || isUserSkillsLoading) {
        return (
            <Box sx={{display: 'flex', justifyContent: 'center', mt: 10}}>
                <CircularProgress/>
            </Box>
        );
    }

    return (
        <Box sx={{py: 5, maxWidth: 800, mx: 'auto'}}>

            <ProfileCard
                user={user}
                setIsEditModalOpen={setIsEditModalOpen}
                userSkills={userSkills}
            />

            {!userInfo?.isActive && <ActivateEmail />}

            {userInfo?.isActive && <ProfileStats user={userInfo} />}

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