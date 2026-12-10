
const express = require("express");
const router = express.Router();
const { pool } = require("../config/db");

// ========================================
// GET - View all students
// ========================================
router.get("/", async (req, res) => {
  try {
    const [students] = await pool.query(
      "SELECT * FROM students ORDER BY id DESC"
    );

    res.status(200).json({
      success: true,
      count: students.length,
      students
    });
  } catch (error) {
    console.error("Get Students Error:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to retrieve students"
    });
  }
});

// ========================================
// GET - Search students by name
// ========================================
router.get("/search", async (req, res) => {
  try {
    const { name } = req.query;

    if (!name) {
      return res.status(400).json({
        success: false,
        message: "Please provide a student name to search"
      });
    }

    const [students] = await pool.query(
      "SELECT * FROM students WHERE name LIKE ?",
      [`%${name}%`]
    );

    res.status(200).json({
      success: true,
      count: students.length,
      students
    });
  } catch (error) {
    console.error("Search Error:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to search students"
    });
  }
});

// ========================================
// GET - Get student by ID
// ========================================
router.get("/:id", async (req, res) => {
  try {
    const [students] = await pool.query(
      "SELECT * FROM students WHERE id = ?",
      [req.params.id]
    );

    if (students.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Student not found"
      });
    }

    res.status(200).json({
      success: true,
      student: students[0]
    });
  } catch (error) {
    console.error("Get Student Error:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to retrieve student"
    });
  }
});

// ========================================
// POST - Add new student
// ========================================
router.post("/", async (req, res) => {
  try {
    const { name, email, department, year } = req.body;

    if (!name || !email || !department || !year) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

    const [result] = await pool.query(
      `INSERT INTO students (name, email, department, year)
       VALUES (?, ?, ?, ?)`,
      [name, email, department, year]
    );

    res.status(201).json({
      success: true,
      message: "Student added successfully",
      studentId: result.insertId
    });
  } catch (error) {
    console.error("Add Student Error:", error.message);

    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({
        success: false,
        message: "Email already exists"
      });
    }

    res.status(500).json({
      success: false,
      message: "Failed to add student"
    });
  }
});

// ========================================
// PUT - Update student
// ========================================
router.put("/:id", async (req, res) => {
  try {
    const { name, email, department, year } = req.body;
    const { id } = req.params;

    if (!name || !email || !department || !year) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

    const [result] = await pool.query(
      `UPDATE students
       SET name = ?, email = ?, department = ?, year = ?
       WHERE id = ?`,
      [name, email, department, year, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Student not found or no changes made"
      });
    }

    res.status(200).json({
      success: true,
      message: "Student updated successfully"
    });
  } catch (error) {
    console.error("Update Student Error:", error.message);

    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({
        success: false,
        message: "Email already exists"
      });
    }

    res.status(500).json({
      success: false,
      message: "Failed to update student"
    });
  }
});

// ========================================
// DELETE - Delete student
// ========================================
router.delete("/:id", async (req, res) => {
  try {
    const [result] = await pool.query(
      "DELETE FROM students WHERE id = ?",
      [req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Student not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Student deleted successfully"
    });
  } catch (error) {
    console.error("Delete Student Error:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to delete student"
    });
  }
});

module.exports = router;
