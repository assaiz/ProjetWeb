import "./styles/LoginPage.scss"
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { joinEvent, leaveEvent , deleteEvent } from "../API/events-actions";
import CreateEventDialog from "../components/CreateEventDialog";

import type { Event } from "../utils/types";


export default function HomePage() {
    const navigate = useNavigate();
    const [events, setEvents] = useState<Event[]>([]);
    const [currentUserId, setCurrentUserId] = useState<number | null>(null);
    const [eventToEdit, setEventToEdit] = useState<Event | null>(null);
    const [open, setOpen] = useState<boolean>(false);



    const loadEvents = () => {
        const token = localStorage.getItem("token");

        fetch("/api/events", {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        })
            .then(res => res.json())
            .then(data => setEvents(data.events));
    };

    function loadCurrentUser() {
        const token = localStorage.getItem("token");

        fetch("/api/me", {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        })
            .then(res => {
                if (!res.ok) {
                    throw new Error("Unauthorized");
                }
                return res.json();
            })
            .then(data => {
                setCurrentUserId(data.user.id);
            })
            .catch(() => {
                localStorage.removeItem("token");
            });
    }

    useEffect(() => {
        loadEvents();
        loadCurrentUser();
    }, []);

    async function handleJoin(eventId: number) {
        try {
            await joinEvent(eventId);
            loadEvents(); // 🔁 refresh liste
        } catch (err) {
            alert((err as Error).message);
        }
    }

    async function handleLeave(eventId: number) {
        await leaveEvent(eventId);
        loadEvents();
    }

    async function handleDelete(eventId: number) {
        if (!confirm("Supprimer cet événement ?")) return;

        await deleteEvent(eventId);
        loadEvents();
    }

    function handleModify(eventId: number) {
        const myEvent = events.find(e => e.id === eventId);

        if (!myEvent) {
            console.error("Event not found");
            return;
        }

        setEventToEdit(myEvent);
    }

    return (
        <div>
            <div className="header">
                <div className="header-title">🎬 Événements cinéma</div>

                <div className="header-buttons">
                    <button
                        className="btn btn-secondary"
                        onClick={() => navigate("/profile")}>
                        Profil
                    </button>

                    <button 
                        className="btn btn-primary" 
                        onClick={() => setOpen(true)}>
                        Créer
                    </button>
                </div>
            </div>

            <CreateEventDialog
                open={open}
                event={eventToEdit}
                onClose={() => {
                    setEventToEdit(null)
                    setOpen(false);
                }}
                onSaved={() => {
                    setEventToEdit(null);
                    setOpen(false);
                    loadEvents();
                }}
            />

            <div className="container">
                <div className="event-list">
                    {events.map(event => (
                        <div key={event.id} className="event-card">
                            <h2>{event.title}</h2>
                            <p>{event.description}</p>
                            <p><strong>Participants :</strong> {event.participants} / {event.max_participants}</p>

                            <div className="event-actions">
                                <button className="btn btn-primary" onClick={() => navigate(`/event/${event.id}`)}>
                                    Voir détails
                                </button>

                                {event.joined ? (
                                    <button className="btn btn-secondary" onClick={() => handleLeave(event.id)}>
                                        Se désinscrire
                                    </button>
                                ) : event.participants >= event.max_participants ? (
                                    <button className="btn btn-disabled" disabled>
                                        Complet
                                    </button>
                                ) : (
                                    <button className="btn btn-primary" onClick={() => handleJoin(event.id)}>
                                        S’inscrire
                                    </button>
                                )}

                                {event.owner_id === currentUserId && (
                                    <>
                                        <button className="btn btn-danger" onClick={() => handleDelete(event.id)}>
                                            Supprimer
                                        </button>
                                        <button className="btn btn-secondary" onClick={() => handleModify(event.id)}>
                                            Modifier
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
