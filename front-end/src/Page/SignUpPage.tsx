import "./styles/SignUpPage.scss";
import { type FormEvent, useState} from "react";
import {login, signUp, validateToken} from "../API/auth-actions.ts";
import {useNavigate} from "react-router-dom";


export default function SignUpPage() {
    const navigate = useNavigate();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();

        try {
            await signUp(username, password);
            const token = await login(username, password);
            localStorage.setItem("token", token)
            await validateToken();
            navigate("/home"); // 🔥 connecté directement
        } catch (err) {
            console.error(err);
        }
    }

    return(
        <div className="signup-container">
            <h1 className="signup-title">Sign Up</h1>

            <div className="signup-field">
                <label>Username</label>
                <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />
            </div>

            <div className="signup-field">
                <label>Password</label>
                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
            </div>

            <button className="signup-btn" onClick={handleSubmit}>
                S'inscrire
            </button>
        </div>
    )
}