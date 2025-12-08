import React from 'react';
import {
    Drawer,
    List,
    ListItem,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    useMediaQuery,
    Box,
    IconButton
} from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import ReportIcon from '@mui/icons-material/Report';
import ListAltIcon from '@mui/icons-material/ListAlt';
import WorkHistoryIcon from '@mui/icons-material/WorkHistory';
import RecommendIcon from '@mui/icons-material/Recommend';
import NoteAddIcon from '@mui/icons-material/NoteAdd';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import NewReleasesIcon from '@mui/icons-material/NewReleases';
import CloseIcon from '@mui/icons-material/Close';
import { useNavigate, useLocation } from 'react-router-dom';
import { useSidebarStore } from '../../store/sidebarStore.ts';
import { useUserStore } from '../../store/userStore.ts';

const routes = [
    { path: '/', label: 'Головна', icon: <HomeIcon />, allowed: ['customer', 'contractor', 'administrator', 'guest'] },

    { path: '/orders', label: 'Замовлення', icon: <ListAltIcon />, allowed: ['customer', 'contractor', 'administrator', 'guest'] },

    { path: '/orders/my', label: 'Мої Замовлення', icon: <WorkHistoryIcon />, allowed: ['customer', 'contractor'], shouldBeActivated: true },

    { path: '/orders/recommended', label: 'Рекомендовані Замовлення', icon: <RecommendIcon />, allowed: ['contractor'], shouldBeActivated: true },

    { path: '/orders/create', label: 'Створити замовлення', icon: <NoteAddIcon />, allowed: ['customer'], shouldBeActivated: true },

    { path: '/profile', label: 'Профіль', icon: <AccountCircleIcon />, allowed: ['customer', 'contractor', 'administrator'] },

    { path: '/orders/new', label: 'Нові замовлення', icon: <NewReleasesIcon />, allowed: ['administrator'], shouldBeActivated: true },

    { path: '/complaints', label: 'Скарги', icon: <ReportIcon />, allowed: ['administrator'], shouldBeActivated: true },
];

const drawerWidth = 240;

const Sidebar: React.FC = () => {
  const isMobile = useMediaQuery('(max-width:600px)');
  const open = useSidebarStore((state) => state.open);
  const closeSidebar = useSidebarStore((state) => state.closeSidebar);
  const navigate = useNavigate();
  const location = useLocation();
  const { userInfo, isAuthenticated } = useUserStore();
  const userRole = isAuthenticated && userInfo?.role ? userInfo.role : 'guest';
  const isActive = userInfo?.isActive;

  return (
      <Drawer
          variant={isMobile ? 'temporary' : 'permanent'}
          anchor="left"
          open={isMobile ? open : true}
          onClose={closeSidebar}
          ModalProps={{ keepMounted: true }}
          PaperProps={{
              sx: {
                  borderColor: 'divider',
                  boxShadow: 'none',
                  width: isMobile ? '100vw' : drawerWidth,
                  boxSizing: 'border-box',
                  top: isMobile ? 0 : '64px',
                  height: isMobile ? '100vh' : 'calc(100vh - 64px)',
                  zIndex: 1000,
              },
          }}
      >
      <Box role="presentation" sx={{ mt: 2 }}>
        {isMobile && (
          <Box display="flex" justifyContent="flex-end" px={2}>
            <IconButton onClick={closeSidebar}>
              <CloseIcon />
            </IconButton>
          </Box>
        )}
        <List>
          {routes.filter(route => route.allowed.includes(userRole) && (route.shouldBeActivated ? isActive : true)).map((route) => (
            <ListItem key={route.path} disablePadding>
              <ListItemButton
                selected={location.pathname === route.path}
                onClick={() => {
                  navigate(route.path);
                  if (isMobile) closeSidebar();
                }}
              >
                <ListItemIcon>{route.icon}</ListItemIcon>
                <ListItemText primary={route.label} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Box>
    </Drawer>
  );
};

export default Sidebar;
