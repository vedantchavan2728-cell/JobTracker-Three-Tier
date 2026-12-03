import express from "express";
import cors from "cors";
import db from "./db.js";

const app = express();

app.use(cors());
app.use(express.json());

// Backend check
app.get("/", (req, res) => {
    res.send("Backend is running");
});

// Database check
app.get("/api/health", async (req, res) => {
    await db.query("SELECT 1");
    res.json({ database: "Connected" });
});

// Get applications
app.get("/api/applications", async (req, res) => {
    const [rows] = await db.query(
        `SELECT id, company, job_role, location, status,
         DATE_FORMAT(applied_date, '%Y-%m-%d') AS applied_date
         FROM applications ORDER BY id DESC`
    );

    res.json(rows);
});

// Add application
app.post("/api/applications", async (req, res) => {
    const { company, job_role, location, status, applied_date } = req.body;

    await db.query(
        `INSERT INTO applications
        (company, job_role, location, status, applied_date)
        VALUES (?, ?, ?, ?, ?)`,
        [company, job_role, location, status, applied_date]
    );

    res.status(201).json({ message: "Application added" });
});

// Update status
app.put("/api/applications/:id", async (req, res) => {
    await db.query(
        "UPDATE applications SET status=? WHERE id=?",
        [req.body.status, req.params.id]
    );

    res.json({ message: "Application updated" });
});

// Delete application
app.delete("/api/applications/:id", async (req, res) => {
    await db.query(
        "DELETE FROM applications WHERE id=?",
        [req.params.id]
    );

    res.json({ message: "Application deleted" });
});

app.use((err, req, res, next) => {
    console.error(err.message);
    res.status(500).json({ error: "Server or database error" });
});

app.listen(process.env.PORT || 5000, () => {
    console.log("Backend is running");
});