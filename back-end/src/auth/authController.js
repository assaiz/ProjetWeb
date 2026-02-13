const pool = require("../../db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const JWT_SECRET = 'supersecretkey';


exports.login = async(req, res)=>{
    const {username, password} = req.body;

    const result = await pool.query("SELECT * FROM users WHERE username=$1", [username]);

    const user = result.rows[0];

    if(!user){
        return res.status(401).json({error:"User Name doesn't exist"})
    }

    // Password -> mdp envoyé par l'utilisateur en clair
    // user.password -> mdp crypté en base
    // bcrypt.compare -> crypter le password et comparer les 2 mdps cryptés
    const isMatch = await bcrypt.compare(password, user.password);

    if(!isMatch){
        return res.status(401).json({error:"Password invalide"})
    }

    const token = jwt.sign({id:user.id, username:user.username}, JWT_SECRET, {expiresIn:"1h"});

    return res.json({token});
}

exports.me = async(req, res) => {
    return res.json({
        user: {
            id: req.user.id,
            username: req.user.username,
        }
    })
}

exports.signup = async(req,res) => {
    const {username, password} = req.body;

    if (!username || !password) {
        return res.status(400).json({ error: "Missing fields" });
    }

    try {
        // Vérifier si le username existe
        const result = await pool.query( "SELECT id FROM users WHERE username = $1", [username] );

        if (result.rows.length > 0)
        {
            return res.status(409).json({ error : "Username already taken" })
        }

        // Hash du mot de passe
        const passwordHash = await bcrypt.hash(password, 10);

        // Insertion en base
        const insertResult = await pool.query( "INSERT INTO users (username, password) VALUES ($1, $2) RETURNING id, username", [username, passwordHash] );

        const user = insertResult.rows[0];

        const token = jwt.sign({id:user.id, username:user.username}, JWT_SECRET, {expiresIn:"1h"});
        return res.json({token});

    }   catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error "});
    }
}