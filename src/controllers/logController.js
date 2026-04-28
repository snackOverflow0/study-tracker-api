import { pool } from "../config/db.js";
import { calculateStreak } from "../utils/streak.js";

// ADD LOG
export const addLog = async (req, res) => {
  try {
    const user_id = req.user.id;
    const { action } = req.body;

    await pool.query(
      "INSERT INTO logs (user_id, action) VALUES ($1, $2)",
      [user_id, action]
    );

    res.status(201).json({
      success: true,
      message: "Log added"
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message
    });
  }
};

// GET LOGS
export const getLogs = async (req, res) => {
  try {
    const user_id = req.user.id;

    const result = await pool.query(
      `SELECT created_at FROM logs 
       WHERE user_id = $1 
       ORDER BY created_at DESC`,
      [user_id]
    );

    res.json({
      success: true,
      data: result.rows
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message
    });
  }
};

// GET STREAK
export const getStreak = async (req, res) => {
  try {
    const user_id = req.user.id;

    const result = await pool.query(
      `SELECT DATE(created_at) as date 
       FROM logs 
       WHERE user_id = $1 
       ORDER BY date DESC`,
      [user_id]
    );

    const streak = calculateStreak(result.rows);

    res.json({
      success: true,
      streak
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message
    });
  }
};