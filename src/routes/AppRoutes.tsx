import { Routes, Route, Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import type { RootState } from '../store/store'
import { Login } from '../pages/Login'
import { Dashboard } from '../pages/Dashboard'

export function AppRoutes() {

    const userId = useSelector((state: RootState) => state.masterData.id);
    const loggedIn = typeof userId === "number" && userId > 0;

    return (
        <Routes>
            <Route path="/login" element={loggedIn ? <Navigate to="/dashboard" replace /> : <Login />} />
            <Route path="/dashboard" element={loggedIn ? <Dashboard userId={userId} /> : <Navigate to="/login" replace />} />
            <Route path="*" element={<Navigate to={loggedIn ? "/dashboard" : "/login"} replace />} />
        </Routes>
    )

}
