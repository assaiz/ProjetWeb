import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import type { Event } from "../utils/types";
import { joinEvent, leaveEvent, deleteEvent } from "../API/events-actions";

export default function EventDetailsPage() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [event, setEvent] = useState<Event | null>(null);
    const [currentUserId, setCurrentUserId] = useState<number | null>(null);

    function loadEvent() {
        const token = localStorage.getItem("token");

        fetch(`/api/events/${id}`, {
            headers: { Authorization: `Bearer ${token}` }
        })
            .then(res => res.json())
            .then(data => setEvent(data.event));
    }

    function loadCurrentUser() {
        const token = localStorage.getItem("token");

        fetch("/api/me", {
            headers: { Authorization: `Bearer ${token}` }
        })
            .then(res => res.json())
            .then(data => setCurrentUserId(data.user.id));
    }

    useEffect(() => {
        loadEvent();
        loadCurrentUser();
    }, [id]);

    if (!event) return <p>Chargement...</p>;

    const isFull = event.participants >= event.max_participants;

    async function handleJoin() {
    try {
        await joinEvent(event.id);
    } catch (err) {
        alert("Event is full");
    }

    // Toujours recharger l'événement, même en cas d'erreur
    loadEvent();
}

    async function handleLeave() {
        await leaveEvent(event.id);
        loadEvent();
    }

    async function handleDelete() {
        if (!confirm("Supprimer cet événement ?")) return;
        await deleteEvent(event.id);
        navigate("/home");
    }

    return (
        <div>
            <h1>{event.title}</h1>
            <p>{event.description}</p>
            <p>Date : {event.event_date}</p>
            <p>
                Participants : {event.participants} / {event.max_participants}
            </p>

            {/* Boutons d'inscription */}
            {event.joined ? (
                <button onClick={handleLeave}>Se désinscrire</button>
            ) : isFull ? (
                <button disabled>Complet</button>
            ) : (
                <button onClick={handleJoin}>S'inscrire</button>
            )}


            {/* Actions du créateur */}
            {event.owner_id === currentUserId && (
                <>
                    <button
                        style={{ color: "red" }}
                        onClick={handleDelete}
                    >
                        Supprimer
                    </button>

                    <button
                        style={{ color: "blue" }}
                        onClick={() => navigate(`/home?edit=${event.id}`)}
                    >
                        Modifier
                    </button>
                </>
            )}

            <button onClick={() => navigate("/home")}>Retour</button>
        </div>
    );
}
