import {ResetPasswordForm} from "../components/ResetPassword/ResetPasswordForm.tsx";
import {useNavigate, useSearchParams} from "react-router-dom";
import {errorToastify} from "../utils/toasts/errorToastify.ts";
import {useEffect} from "react";

export default function ResetPassword() {
    const [searchParams] = useSearchParams();
    const token = searchParams.get('token');
    const navigate = useNavigate();

    useEffect(() => {
        if (!token) {
            errorToastify('Unexpected error occurred. Please try again.');
            navigate('/login');
        }
    }, [token, navigate]);

    if (!token) {
        return null;
    }

    return (
        <ResetPasswordForm token={token} />
    )
}