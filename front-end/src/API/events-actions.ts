

export type CreateEventPayload = {
    title: string;
    description: string;
    event_date: string;
    max_participants: number;
};

export type UpdateEventPayload = CreateEventPayload;


export async function joinEvent(eventId: number): Promise<void> {
    const token = localStorage.getItem("token");

    const res = await fetch(`/api/events/${eventId}/join`, {
        method: "POST",
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    if (!res.ok) {
        const error = await res.json();
        throw new Error(error.error || "Failed to join event");
    }
}

export async function leaveEvent(eventId: number): Promise<void> {
    const token = localStorage.getItem("token");

    const res = await fetch(`/api/events/${eventId}/join`, {
        method: "DELETE",
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    if (!res.ok) {
        const error = await res.json();
        throw new Error(error.error || "Failed to leave event");
    }
}

export async function deleteEvent(eventId: number): Promise<void> {
    const token = localStorage.getItem("token");

    const res = await fetch(`/api/events/${eventId}`, {
        method: "DELETE",
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    if (!res.ok) {
        const error = await res.json();
        throw new Error(error.error || "Failed to delete event");
    }
}

export async function createEvent(
    data: CreateEventPayload
): Promise<void> {
    const token = localStorage.getItem("token");

    const res = await fetch("/api/events", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
    });

    if (!res.ok) {
        const error = await res.json();
        throw new Error(error.error || "Failed to create event");
    }
}

export async function updateEvent(
    eventId: number,
    data: UpdateEventPayload
): Promise<void> {
    const token = localStorage.getItem("token");

    const res = await fetch(`/api/events/${eventId}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
    });

    if (!res.ok) {
        const error = await res.json();
        throw new Error(error.error || "Failed to update event");
    }
}