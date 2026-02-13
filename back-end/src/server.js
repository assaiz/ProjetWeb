const express = require('express'); // Moteur du serveur
const cors = require("cors"); // Permet la communication avec le front

const app = express(); // Création du serveur web
app.use(express.json()); // Si on reçoit un json -> permet le parsing
app.use(cors()); // Autorise le front à communiquer

const {login, me, signup}=require("./auth/authController");
const { requireAuth } = require('./auth/authMiddleware');
const { getEvents, joinEvent, leaveEvent, deleteEvent, createEvent, updateEvent , getEventById} = require("./events/eventsController");


// Routes
app.post("/api/login", login);
app.post("/api/signup", signup);
app.post("/api/events/:id/join", requireAuth, joinEvent);
app.post("/api/events", requireAuth, createEvent);

app.delete("/api/events/:id/join", requireAuth, leaveEvent);
app.delete("/api/events/:id", requireAuth, deleteEvent, updateEvent);

app.get("/api/me", requireAuth, me);
app.get("/api/events", requireAuth, getEvents);
app.get("/api/events/:id", requireAuth, getEventById);




// Démarrer le serveur
const PORT = 5000;
app.listen(PORT, () =>{
    console.log(`Server running on port ${PORT}`)
});