import './App.css'
import AppRoutes from "./AppRoutes.tsx";
import type {User} from "./utils/types.ts"
import {useEffect, useState} from "react";
import {validateToken} from "./API/auth-actions.ts";

import { BrowserRouter } from  'react-router-dom'



export default function App() {
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        const token = localStorage.getItem("token");

        if (!token) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setUser(null);
            return;
        }

        validateToken()
            .then((user) => {
                setUser(user);
            })
            .catch(() => {
                localStorage.removeItem("token");
                setUser(null);
            });
    }, []);

    return (
        <BrowserRouter>
            <AppRoutes
                user={user}
            />
        </BrowserRouter>
    )
}

