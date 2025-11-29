import React from 'react';
import {AppBar, Toolbar, Box, Button, useTheme, CircularProgress} from '@mui/material';
import ThemeSwitch from './ThemeSwitch.tsx';
import {useBreakpoints} from '../../utils/breakpoints.ts';
import {useSidebarStore} from '../../store/sidebarStore.ts';
import {useNavigate} from 'react-router-dom';
import {useUserStore} from '../../store/userStore.ts';
import {useLogout} from "../../api/queries";

interface HeaderProps {
    mode: string;
    toggleTheme: () => void;
}

const Header: React.FC<HeaderProps> = ({mode, toggleTheme}) => {
    const theme = useTheme();
    const {isMobile} = useBreakpoints();

    const {mutate: logout, isPending: isLogoutPending} = useLogout();

    const toggleSidebar = useSidebarStore((state) => state.toggleSidebar);
    const navigate = useNavigate();
    const isAuthenticated = useUserStore((state) => state.isAuthenticated);
    const isGetUserPending = useUserStore((state) => state.isGetUserPending);

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <AppBar
            position="fixed"
            elevation={0}
            sx={{
                backgroundColor: 'background.paper',
                borderBottom: '1px solid',
                borderColor: 'divider',
                color: 'text.primary',
                zIndex: (theme) => theme.zIndex.drawer + 1,
            }}
        >
            <Toolbar style={{display: 'flex', justifyContent: 'space-between'}}>
                <Box display="flex" alignItems="center">
                    <Box display="flex" alignItems="center">
                        <Box
                            component="img"
                            src="/icon.png"
                            alt="Logo"
                            sx={{
                                cursor: 'pointer',
                                width: 32,
                                height: 32,
                            }}
                            onClick={isMobile ? toggleSidebar : () => {
                            }}
                        />
                    </Box>
                </Box>
                <Box display="flex" alignItems="center" gap={2}>
                    <ThemeSwitch checked={mode === 'dark'} onChange={toggleTheme}/>
                    {
                        isGetUserPending ? <CircularProgress size={24} /> :

                            isAuthenticated ? (
                                <Button
                                    variant="outlined"
                                    size="small"
                                    onClick={handleLogout}
                                    disabled={isLogoutPending}
                                    sx={{
                                        textTransform: 'none',
                                        color: theme.palette.error.main,
                                        borderColor: theme.palette.error.main,
                                        '&:hover': {
                                            backgroundColor: theme.palette.error.light + '1A',
                                            borderColor: theme.palette.error.main,
                                        },
                                    }}
                                >
                                    {isLogoutPending ? <CircularProgress size={18} color="inherit" /> : 'Вийти'}
                                </Button>
                            ) : (
                                <Button
                                    variant="outlined"
                                    size="small"
                                    onClick={() => navigate('/login')}
                                    sx={{
                                        textTransform: 'none',
                                        color: theme.palette.mode === 'dark' ? '#fff' : theme.palette.primary.main,
                                        borderColor: theme.palette.mode === 'dark' ? '#fff' : theme.palette.primary.main,
                                        '&:hover': {
                                            backgroundColor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(25,118,210,0.08)',
                                            borderColor: theme.palette.mode === 'dark' ? '#fff' : theme.palette.primary.main,
                                        },
                                    }}
                                >
                                    Увійти
                                </Button>
                            )
                    }
                </Box>
            </Toolbar>
        </AppBar>
    );
}

export default Header;