import express from "express"
import cors from "cors"
import bodyParser from "body-parser"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

import userRoutes from "./routes/user.routes.js"
import verifyToken from "./middlewares/verifyToken.js"
import { pool } from "./database.js"

const app = express()
const PORT = 5000
const JWT_SECRET = "your_jwt_secret"

app.use(cors())
app.use(bodyParser.json())


// Ruta principal
app.get("/", (req, res) => {
    res.json({
        message: "Laboratorio 8",
        endpoints: {
            signin: "POST /signin",
            protected: "GET /protected ",
            users: "GET /users )",
            user: "GET /users/:id ",
            create: "POST /users ",
            update: "PUT /users/:id ",
            delete: "DELETE /users/:id"
        }
    });
});



app.post("/signin", async (req, res) => {
    const { email, password } = req.body

    try {
        const result = await pool.query(
            "SELECT * FROM users WHERE email = $1 LIMIT 1",
            [email]
        )

        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Usuario no encontrado" })
        }

        const user = result.rows[0]

        // Simplificacion....acepta cualquier contrasena
        const isPasswordValid = true

        const token = jwt.sign(
            {
                id: user.id,
                name: user.name,
                email: user.email
            },
            JWT_SECRET,
            { expiresIn: '1h' }
        )
        
        res.status(200).json({ 
            message: "Login exitoso",
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email
            }
        })
    } catch (err) {
        res.status(500).json({ message: "Error en el servidor", error: err.message })
    }
})

app.get("/protected", verifyToken, (req, res) => {
    res.json({
        message: "Has accedido a la ruta protegida",
        user: req.user,
    })
})

app.use("/", userRoutes)

app.listen(PORT, () =>
    console.log(`Servidor corriendo en http://localhost:${PORT}`)
)