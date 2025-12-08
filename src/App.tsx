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
import {useBreakpoints} from "./utils/breakpoints.ts";
import {MyOrders} from "./pages/MyOrders.tsx";
import MyOrderDetails from "./pages/MyOrderDetails.tsx";
import {OrderChat} from "./pages/Chat.tsx";
import {NewOrders} from "./pages/newOrders.tsx";
import ResetPassword from "./pages/ResetPassword.tsx";
import Complaints from "./pages/Complaints.tsx";
import ComplaintDetails from "./pages/ComplaintDetails.tsx";

const ROUTES = [
    '/',
    '/orders',
    '/orders/create',
    '/orders/details',
    '/login',
    '/register',
    '/profile',
    '/reset-password'
];

function CatchAllRedirect() {
    const location = useLocation();
    const closest = getClosestRoute(location.pathname, ROUTES);
    alert(location.search)
    return <Navigate to={closest + location.search} replace/>;
}

function App() {
    const { data, isPending } = useGetCurrentUser();
    const setAuth = useUserStore((s) => s.setAuthenticated);
    const setIsGetUserPending = useUserStore((s) => s.setIsGetUserPending);
    const setUserInfo = useUserStore((s) => s.setUserInfo);
    const {theme, mode, toggleTheme} = useThemeMode();

    const {isMobile} = useBreakpoints();

    useEffect(() => {
        if(isPending) {
            setIsGetUserPending(true);
        } else {
            if (data) {
                setIsGetUserPending(false);
                setAuth(true);
                setUserInfo(data);
            } else {
                setIsGetUserPending(false);
                setAuth(false);
                setUserInfo(null);
            }
        }
    }, [data, isPending, setAuth, setIsGetUserPending, setUserInfo]);

    return (
        <MuiProvider theme={theme}>
            <Router>
                <Header mode={mode} toggleTheme={toggleTheme}/>
                <Sidebar/>
                <Box sx={{ml: {sm: '240px'}, pt: 2}}>
                    <div style={{paddingTop: 25, paddingLeft: isMobile ? 1 : 24, paddingRight: isMobile ? 1 : 24}}>
                        <Routes>
                            <Route path="/" element={<Home/>}/>
                            <Route path="/orders" element={<Orders/>}/>
                            <Route path="/orders/recommended" element={<PrivateRoute><RecommendedOrders/></PrivateRoute>}/>
                            <Route path="/orders/create" element={<PrivateRoute><OrderCreate/></PrivateRoute>}/>
                            <Route path="/orders/my" element={<PrivateRoute><MyOrders/></PrivateRoute>}/>
                            <Route path="/chat/:orderId" element={<PrivateRoute><OrderChat/></PrivateRoute>}/>
                            <Route path="/orders/new" element={<PrivateRoute><NewOrders/></PrivateRoute>}/>
                            <Route path="/orders/my/:id" element={<PrivateRoute><MyOrderDetails/></PrivateRoute>}/>
                            <Route path="/orders/:id" element={<OrderDetails/>}/>
                            <Route path="/reset-password" element={<ResetPassword />}/>
                            <Route path="/complaints" element={<Complaints />}/>
                            <Route path="/complaints/:id" element={<ComplaintDetails />}/>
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
