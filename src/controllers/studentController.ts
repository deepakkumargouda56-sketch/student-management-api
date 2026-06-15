import { Request, Response } from "express";
import pool from "../config/db";

export const getStudents = async (
  req: Request,
  res: Response
) => {
  try {
    const rows = await pool.query(
      "SELECT * FROM students"
    );
    const students = JSON.parse(
  JSON.stringify(rows, (_, value) =>
    typeof value === "bigint"
      ? value.toString()
      : value
  )
);

res.json(students);

    res.json(rows);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Error fetching students",
    });
  }
};

export const createStudent = async (
  req: Request,
  res: Response
) => {
  try {
    const { name, email, course } = req.body;

    await pool.query(
      "INSERT INTO students(name,email,course) VALUES (?,?,?)",
      [name, email, course]
    );

    res.status(201).json({
      message: "Student added successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Error adding student",
    });
  }
};


export const getStudentById = async (
  req: Request,
  res: Response
) => {
  try {
    const { id } = req.params;

    const rows = await pool.query(
      "SELECT * FROM students WHERE id = ?",
      [id]
    );

    const student = JSON.parse(
      JSON.stringify(rows, (_, value) =>
        typeof value === "bigint"
          ? value.toString()
          : value
      )
    );

    res.json(student);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Error fetching student",
    });
  }
};

export const deleteStudent = async (
  req: Request,
  res: Response
) => {
  try {
    const { id } = req.params;

    await pool.query(
      "DELETE FROM students WHERE id = ?",
      [id]
    );

    res.json({
      message: "Student deleted successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Error deleting student",
    });
  }
};


export const updateStudent = async (
  req: Request,
  res: Response
) => {
  try {
    const { id } = req.params;
    const { name, email, course } = req.body;

    await pool.query(
      "UPDATE students SET name=?, email=?, course=? WHERE id=?",
      [name, email, course, id]
    );

    res.json({
      message: "Student updated successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Error updating student",
    });
  }
};