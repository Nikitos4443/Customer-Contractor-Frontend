import { Navigate } from 'react-router-dom';
import {useUserStore} from "../../store/userStore.ts";
import {CircularProgress} from "@mui/material";

const PrivateRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated, isGetUserPending } = useUserStore();
  if (isGetUserPending) return <CircularProgress />;
  return isAuthenticated ? children : <Navigate to="/login" />;
};

export default PrivateRoute;

