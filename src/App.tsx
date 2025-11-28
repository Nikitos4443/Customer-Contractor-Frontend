import { MuiProvider } from './config/muiConfig';
import { useThemeMode } from './hooks/useThemeMode';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Orders from './pages/Orders';
import OrderCreate from './pages/OrderCreate';
import OrderDetails from './pages/OrderDetails';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import PrivateRoute from './components/PrivateRoute';
import { getClosestRoute } from './utils/closestRoute';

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
  return <Navigate to={closest} replace />;
}

function App() {
  const { theme, mode, toggleTheme } = useThemeMode();

  return (
    <MuiProvider theme={theme}>
      <Router>
        <Header mode={mode} toggleTheme={toggleTheme} />
        <div style={{ padding: 24 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/orders/create" element={<PrivateRoute><OrderCreate /></PrivateRoute>} />
            <Route path="/orders/details" element={<OrderDetails />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />
            <Route path="*" element={<CatchAllRedirect />} />
          </Routes>
        </div>
      </Router>
    </MuiProvider>
  );
}

export default App
