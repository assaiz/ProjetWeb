import * as Dialog from "@radix-ui/react-dialog";
import {useState, FormEvent, useEffect} from "react";
import { createEvent, updateEvent } from "../API/events-actions";
import "./styles/CreateEventDialog.scss";
import type { Event } from "../utils/types";

type Props = {
    open: boolean;               // contrôle ouverture/fermeture
    onClose: () => void;         // appelé quand on ferme
    onSaved: () => void;         // appelé après create / update
    event: Event | null;     // null = création | event = édition
};

export default function CreateEventDialog({
                                              open,
                                              onClose,
                                              onSaved,
                                              event,
                                          }: Props) {
    //const [open, setOpen] = useState(/false);

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [eventDate, setEventDate] = useState("");
    const [maxParticipants, setMaxParticipants] = useState(1);

    useEffect(() => {
        if (open) {
            if (event) {
                setTitle(event.title);
                setDescription(event.description ?? "");
                setEventDate(event.event_date);
                setMaxParticipants(event.max_participants);
            } else {
                // ➕ MODE CRÉATION
                setTitle("");
                setDescription("");
                setEventDate("");
                setMaxParticipants(1);
            }
        }
    }, [open, event]);

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();

        try {
            if (event) {
                await updateEvent(event.id, {
                    title,
                    description,
                    event_date: eventDate,
                    max_participants: maxParticipants,
                });
            } else {
                // ➕ CREATE
                await createEvent({
                    title,
                    description,
                    event_date: eventDate,
                    max_participants: maxParticipants,
                });
            }

            onSaved(); // refresh parent + close dialog
        } catch (err) {
            alert((err as Error).message);
        }
    }

    return (
        <Dialog.Root
            open={open}
            onOpenChange={(isOpen) => {
                if (!isOpen) onClose();
            }}
        >
            <Dialog.Portal>
                <Dialog.Overlay
                    style={{
                        position: "fixed",
                        inset: 0,
                        background: "rgba(0,0,0,0.5)",
                    }}
                />

                <Dialog.Content
                    style={{
                        background: "white",
                        borderRadius: "8px",
                        padding: "2rem",
                        width: "400px",
                        position: "fixed",
                        top: "50%",
                        left: "50%",
                        transform: "translate(-50%, -50%)",
                    }}
                >
                    <Dialog.Title>
                        {event ? "Modifier l’événement" : "Créer un événement"}
                    </Dialog.Title>

                    <form onSubmit={handleSubmit} className="dialog-form">

                        <div className="field">
                            <label>Nom de l’événement</label>
                            <input
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                required
                            />
                        </div>

                        <div className="field">
                            <label>Date</label>
                            <input
                                type="date"
                                value={eventDate}
                                onChange={(e) => setEventDate(e.target.value)}
                                required
                            />
                        </div>

                        <div className="field">
                            <label>Nombre maximum de participants</label>
                            <input
                                type="number"
                                min={1}
                                value={maxParticipants}
                                onChange={(e) => setMaxParticipants(Number(e.target.value))}
                                required
                            />
                        </div>

                        <div className="field">
                            <label>Description</label>
                            <textarea
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                            />
                        </div>

                        <button type="submit" className="btn-primary">
                            {event ? "Enregistrer" : "Créer"}
                        </button>
                    </form>



                    <Dialog.Close asChild>
                        <button className="btn-secondary" onClick={onClose}>
                            Annuler
                        </button>
                    </Dialog.Close>
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    );
}
