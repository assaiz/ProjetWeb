import "./styles/ProfilePage.scss";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ProfilePage() {
    const navigate = useNavigate();
    const [user, setUser] = useState<any>(null);
    const [joinedEvents, setJoinedEvents] = useState<any[]>([]);

    useEffect(() => {
        const token = localStorage.getItem("token");

        // Charger les infos utilisateur
        fetch("/api/me", {
            headers: { Authorization: `Bearer ${token}` }
        })
            .then(res => res.json())
            .then(data => setUser(data.user));

        // Charger les événements
        fetch("/api/events", {
            headers: { Authorization: `Bearer ${token}` }
        })
            .then(res => res.json())
            .then(data => {
                const filtered = data.events.filter((e: any) => e.joined === true);
                setJoinedEvents(filtered);
            });
    }, []);

    function handleLogout() {
        localStorage.removeItem("token");
        window.location.href = "/";
    }

    if (!user) return <p>Chargement...</p>;

    return (
        <div className="profile-container">
            <h1>Mon Profil</h1>

            <div className="profile-card">
                <p><strong>ID :</strong> {user.id}</p>
                <p><strong>Nom d'utilisateur :</strong> {user.username}</p>
            </div>

            <h2>Événements auxquels je suis inscrit</h2>

            {joinedEvents.length === 0 ? (
                <p>Aucun événement pour le moment.</p>
            ) : (
                <ul className="profile-event-list">
                    {joinedEvents.map(event => (
                        <li key={event.id}>{event.title}</li>
                    ))}
                </ul>
            )}

            <button className="btn btn-danger" onClick={handleLogout}>
                Déconnexion
            </button>

            <button className="btn btn-secondary" onClick={() => navigate("/home")}>
                Retour
            </button>
        </div>
    );
}
