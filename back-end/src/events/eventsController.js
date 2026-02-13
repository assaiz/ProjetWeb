const pool = require("../../db");

exports.getEvents = async (req, res) => {
    const userId = req.user.id;

    try {
        const result = await pool.query(`
            SELECT
                e.id,
                e.title,
                e.description,
                e.event_date,
                e.max_participants,
                e.owner_id,
                u.username AS owner,
                COUNT(ue.user_id) AS participants,
                BOOL_OR(ue.user_id = $1) AS joined
            FROM events e
                     JOIN users u ON e.owner_id = u.id
                     LEFT JOIN users_events ue ON e.id = ue.event_id
            GROUP BY
                e.id,
                e.title,
                e.description,
                e.event_date,
                e.max_participants,
                e.owner_id,
                u.username
            ORDER BY e.created_at DESC
        `, [userId]);

        res.json({ events: result.rows });
    } catch (err) {
        console.error("GET EVENTS ERROR:", err);
        res.status(500).json({ error: "Server error" });
    }
};

exports.joinEvent = async (req, res) => {
    const userId = req.user.id;
    const eventId = req.params.id;

    try {
        // Vérifier si déjà inscrit
        const existing = await pool.query(
            "SELECT * FROM users_events WHERE user_id = $1 AND event_id = $2",
            [userId, eventId]
        );

        if (existing.rows.length > 0) {
            return res.status(409).json({ error: "Already joined" });
        }

        // 🔥 Vérifier si l'événement est complet
        const count = await pool.query(
            "SELECT COUNT(*) FROM users_events WHERE event_id = $1",
            [eventId]
        );

        const max = await pool.query(
            "SELECT max_participants FROM events WHERE id = $1",
            [eventId]
        );

        if (Number(count.rows[0].count) >= max.rows[0].max_participants) {
            return res.status(403).json({ error: "Event is full" });
        }

        // Inscription
        await pool.query(
            "INSERT INTO users_events (user_id, event_id) VALUES ($1, $2)",
            [userId, eventId]
        );

        res.status(201).json({ message: "Joined event" });

    } catch (err) {
        console.error("JOIN EVENT ERROR:", err);
        res.status(500).json({ error: "Server error" });
    }
};

exports.leaveEvent = async (req, res) => {
    const userId = req.user.id;
    const eventId = req.params.id;

    try {
        const result = await pool.query(
            "DELETE FROM users_events WHERE user_id = $1 AND event_id = $2",
            [userId, eventId]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({ error: "Not registered" });
        }

        res.json({ message: "Left event" });

    } catch (err) {
        console.error("LEAVE EVENT ERROR:", err);
        res.status(500).json({ error: "Server error" });
    }
};

exports.deleteEvent = async (req, res) => {
    const userId = req.user.id;
    const eventId = req.params.id;

    try {
        const result = await pool.query(
            "SELECT owner_id FROM events WHERE id = $1",
            [eventId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: "Event not found" });
        }

        const event = result.rows[0];

        if (event.owner_id !== userId) {
            return res.status(403).json({ error: "Forbidden" });
        }

        await pool.query(
            "DELETE FROM events WHERE id = $1",
            [eventId]
        );

        res.json({ message: "Event deleted" });

    } catch (err) {
        console.error("DELETE EVENT ERROR:", err);
        res.status(500).json({ error: "Server error" });
    }
};

exports.createEvent = async (req, res) => {
    const userId = req.user.id;
    const { title, description, event_date, max_participants } = req.body;

    if (!title || !event_date || !max_participants) {
        return res.status(400).json({ error: "Missing fields" });
    }

    try {
        const result = await pool.query(
            `
            INSERT INTO events (title, description, event_date, max_participants, owner_id)
            VALUES ($1, $2, $3, $4, $5)
            RETURNING *
            `,
            [title, description, event_date, max_participants, userId]
        );

        res.status(201).json({ event: result.rows[0] });

    } catch (err) {
        console.error("CREATE EVENT ERROR:", err);
        res.status(500).json({ error: "Server error" });
    }
};

exports.updateEvent = async (req, res) => {
    const userId = req.user.id;
    const eventId = req.params.id;
    const { title, description, event_date, max_participants } = req.body;

    try {
        const result = await pool.query(
            "SELECT owner_id FROM events WHERE id = $1",
            [eventId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: "Event not found" });
        }

        if (result.rows[0].owner_id !== userId) {
            return res.status(403).json({ error: "Forbidden" });
        }

        await pool.query(
            `
            UPDATE events
            SET title = $1,
                description = $2,
                event_date = $3,
                max_participants = $4
            WHERE id = $5
            `,
            [title, description, event_date, max_participants, eventId]
        );

        res.json({ message: "Event updated" });

    } catch (err) {
        console.error("UPDATE EVENT ERROR:", err);
        res.status(500).json({ error: "Server error" });
    }
};

exports.getEventById = async (req, res) => {
    const userId = req.user.id;
    const eventId = req.params.id;

    try {
        const result = await pool.query(
            `
            SELECT
                e.id,
                e.title,
                e.description,
                e.event_date,
                e.max_participants,
                e.owner_id,
                u.username AS owner,
                COUNT(ue.user_id) AS participants,
                BOOL_OR(ue.user_id = $1) AS joined
            FROM events e
            JOIN users u ON e.owner_id = u.id
            LEFT JOIN users_events ue ON e.id = ue.event_id
            WHERE e.id = $2
            GROUP BY
                e.id,
                e.title,
                e.description,
                e.event_date,
                e.max_participants,
                e.owner_id,
                u.username
            `,
            [userId, eventId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: "Event not found" });
        }

        res.json({ event: result.rows[0] });

    } catch (err) {
        console.error("GET EVENT BY ID ERROR:", err);
        res.status(500).json({ error: "Server error" });
    }
};

