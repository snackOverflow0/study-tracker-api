import jwt from "jsonwebtoken"

export const authMiddleware = async (req, res, next) => {
  const authHeader = req.headers.authorization

  if(!authHeader){
    res.status(401).json({
      success: false,
      error: "No token provided"
    })
  }

  const token = authHeader.split(" ")[1]

  try {
    const decoded = jwt.verify(token, "secretkey")
    req.user = decoded
    next()
  } catch (error) {
    res.status(401).json({
      success: false,
      error: "Invalid token"
    })
  }
}