import { Navigate, Route, Routes } from "react-router-dom"
import LoginPage from "./Page/LoginPage"
import SignUpPage from "./Page/SignUpPage"
import HomePage from "./Page/HomePage";
import EventDetailsPage from "./Page/EventDetailsPage";
import ProfilePage from "./Page/ProfilePage";

import type { User } from "./utils/types";

interface AppRoutesProps {
    user: User | null;
}

export default function AppRoutes({ user }: AppRoutesProps) {
    const isAuthenticated = !!user && !!localStorage.getItem("token");

    return (
        <Routes>
            <Route
                path="/"
                element={
                    isAuthenticated ? (
                        <Navigate to="/home" replace/>
                    ) : (
                        <LoginPage/>
                    )
                }
            />

            <Route
                path="/signup"
                element={
                    isAuthenticated ? (
                        <Navigate to="/home" replace/>
                    ) : (
                        <SignUpPage/>
                    )
                }
            />

            <Route
                path="/home"
                element={
                    isAuthenticated ? (
                        <HomePage />
                    ) : (
                        <Navigate to="/" replace />
                    )
                }
            />

            <Route
                path="/event/:id"
                element={
                    isAuthenticated ? (
                        <EventDetailsPage />
                    ) : (
                        <Navigate to="/" replace />
                    )
                }
            />

            <Route
                path="/profile"
                element={
                    isAuthenticated ? (
                        <ProfilePage />
                    ) : (
                        <Navigate to="/" replace />
                    )
                }
            />

        </Routes>
    );
}
