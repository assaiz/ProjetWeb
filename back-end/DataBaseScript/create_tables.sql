--  Script de création de la base dbweb
--  PostgreSQL - Bastien

-- Supprimer les tables si elles existent déjà
DROP TABLE IF EXISTS users_events;
DROP TABLE IF EXISTS events;
DROP TABLE IF EXISTS users;

-- Table USERS
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL
);

-- Table EVENTS
CREATE TABLE events (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    owner_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT NOW(),
    event_date DATE NOT NULL,
    max_participants INTEGER NOT NULL
);

-- Table USERS_EVENTS (relation N-N)
CREATE TABLE users_events (
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    event_id INTEGER NOT NULL REFERENCES events(id) ON DELETE CASCADE,
    PRIMARY KEY (user_id, event_id)
);

-- Index utiles

CREATE INDEX idx_events_owner ON events(owner_id);
CREATE INDEX idx_users_events_user ON users_events(user_id);
CREATE INDEX idx_users_events_event ON users_events(event_id);


