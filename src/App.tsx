import {MuiProvider} from './config/muiConfig';
import {useThemeMode} from './hooks/useThemeMode';
import {BrowserRouter as Router, Routes, Route, Navigate, useLocation} from 'react-router-dom';
import {ToastContainer} from 'react-toastify';
import Header from './components/shared/Header.tsx';
import Home from './pages/Home';
import Orders from './pages/Orders';
import OrderCreate from './pages/OrderCreate';
import OrderDetails from './pages/OrderDetails';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import PrivateRoute from './components/shared/PrivateRoute.tsx';
import {getClosestRoute} from './utils/closestRoute';
import Sidebar from './components/shared/Sidebar.tsx';
import {Box} from "@mui/material";
import {useGetCurrentUser} from "./api/queries";
import {useEffect} from "react";
import {useUserStore} from "./store/userStore.ts";
import {RecommendedOrders} from "./pages/RecommendedOrders.tsx";

const ROUTES = [
    '/',
    '/orders',
    '/orders/create',
    '/orders/details',
    '/login',
    '/register',
    '/profile',
];

function CatchAllRedirect() {
    const location = useLocation();
    const closest = getClosestRoute(location.pathname, ROUTES);
    return <Navigate to={closest} replace/>;
}

function App() {
    const { data, isPending } = useGetCurrentUser();
    const setAuth = useUserStore((s) => s.setAuthenticated);
    const setIsGetUserPending = useUserStore((s) => s.setIsGetUserPending);
    const setUserInfo = useUserStore((s) => s.setUserInfo);
    const {theme, mode, toggleTheme} = useThemeMode();

    useEffect(() => {
        if(isPending) {
            setIsGetUserPending(true);
        }
        if (data) {
            setIsGetUserPending(false);
            setAuth(true);
            setUserInfo(data);
        }
    }, [data, isPending, setAuth, setIsGetUserPending, setUserInfo]);

    return (
        <MuiProvider theme={theme}>
            <Router>
                <Header mode={mode} toggleTheme={toggleTheme}/>
                <Sidebar/>
                <Box sx={{ml: {sm: '240px'}, pt: 2}}>
                    <div style={{padding: 24}}>
                        <Routes>
                            <Route path="/" element={<Home/>}/>
                            <Route path="/orders" element={<Orders/>}/>
                            <Route path="/orders/recommended" element={<PrivateRoute><RecommendedOrders/></PrivateRoute>}/>
                            <Route path="/orders/create" element={<PrivateRoute><OrderCreate/></PrivateRoute>}/>
                            <Route path="/orders/details" element={<OrderDetails/>}/>
                            <Route path="/login" element={<Login/>}/>
                            <Route path="/register" element={<Register/>}/>
                            <Route path="/profile" element={<PrivateRoute><Profile/></PrivateRoute>}/>
                            <Route path="*" element={<CatchAllRedirect/>}/>
                        </Routes>
                    </div>
                    <ToastContainer/>
                </Box>
            </Router>
        </MuiProvider>
    );
}

export default App
