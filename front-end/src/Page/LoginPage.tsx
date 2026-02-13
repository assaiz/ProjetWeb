import "./styles/LoginPage.scss"
import { useNavigate } from "react-router-dom";
import { type FormEvent, useState } from "react";
import keyIcon from "../assets/key.svg";
import {login, validateToken} from "../API/auth-actions.ts";

export default function LoginPage() {

    const navigate = useNavigate();
    const [username, setUsername]=useState("");
    const [password, setPassword]=useState("");

    async function handleSubmit(e: FormEvent){
        e.preventDefault();

        try {
            const token = await login(username, password);
            localStorage.setItem("token", token);
            await validateToken();

            window.location.href = "/home";
        } catch (err) {
            alert("Identifiants incorrects");
        }
    }

    return(<form onSubmit={handleSubmit}>
        <input placeholder={"Username"} value={username} onChange={(e)=> setUsername(e.target.value)}></input>
        <input placeholder={"Password"} type="password" value={password} onChange={(e)=> setPassword(e.target.value)}></input>
        <button type="submit">Login</button>
        <button
            type="button"
            className="first-connection-btn"
            onClick={() => navigate("/signup")}>
            <img src={keyIcon} alt="key icon" />
            Première connexion
        </button>
    </form>)
}