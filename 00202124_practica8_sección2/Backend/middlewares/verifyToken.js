import jwt from 'jsonwebtoken'

const JWT_SECRET = 'your_jwt_secret'

const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization
  
  if (!authHeader) {
    return res.status(401).json({ message: 'Token no enviado. Usa: Authorization: Bearer <token>' })
  }

  const token = authHeader.split(' ')[1]

  if (!token) {
    return res.status(401).json({ message: 'Token no valido' })
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Token invalido o expirado' })
    }
    req.user = user
    next()
  })
}

export default verifyToken