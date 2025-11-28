import React from 'react';
import {AppBar, Toolbar, Box, Button, useTheme} from '@mui/material';
import ThemeSwitch from './ThemeSwitch.tsx';
import IconButton from '@mui/material/IconButton';
import { useBreakpoints } from '../../utils/breakpoints.ts';
import { useSidebarStore } from '../../store/sidebarStore.ts';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import { useNavigate } from 'react-router-dom';
import { useUserStore } from '../../store/userStore.ts';

interface HeaderProps {
    mode: string;
    toggleTheme: () => void;
}

const Header: React.FC<HeaderProps> = ({ mode, toggleTheme }) => {
    const theme = useTheme();
    const { isMobile } = useBreakpoints();
    const toggleSidebar = useSidebarStore((state) => state.toggleSidebar);
    const navigate = useNavigate();
    const isAuthenticated = useUserStore((state) => state.isAuthenticated);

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
            <Toolbar style={{ display: 'flex', justifyContent: 'space-between' }}>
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
                            onClick={isMobile ? toggleSidebar : () => {}}
                        />
                    </Box>
                </Box>
                <Box display="flex" alignItems="center" gap={2}>
                    <ThemeSwitch checked={mode === 'dark'} onChange={toggleTheme} />
                    {isAuthenticated ? (
                        <IconButton color="inherit" onClick={() => navigate('/profile')}>
                            <AccountCircleIcon fontSize="large" />
                        </IconButton>
                    ) : (
                        <Box>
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
                        </Box>
                    )}
                </Box>
            </Toolbar>
        </AppBar>
    );
}

export default Header;