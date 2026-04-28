import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import { pool } from "../config/db.js"

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body

    if(!name || !email || !password){
      res.status(401).json({
        success: false,
        error: "All fields are required"
      })
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    await pool.query("INSERT INTO users (name, email, password) VALUES ($1, $2, $3)",
      [name, email, hashedPassword]
    )

    res.status(201).json({
      success: true,
      message: "User registered"
    })

  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    })
  }
}

export const login = async (req, res) => {
  try {
    const { email, password } = req.body

    const result = await pool.query("SELECT * FROM users WHERE email = $1", [email])

    const user = result.rows[0]

    if(!user){
      return res.status(401).json({
        success: false,
        error: "Invalid Credentials"
      })
    }

    const isMatch = await bcrypt.compare(password, user.password)

    if(!isMatch){
      return res.status(401).json({
        success: false,
        error: "Invalid Credentials"
      })
    }

    const token = jwt.sign(
      { id: user.id },
      "secretkey",
      { expiresIn: "1h" }
    )

    res.json({
      success: true,
      token
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    })
  }
}