import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Mock data store
  const db = {
    students: [
      { id: 'SCH-2026-001234', name: 'Alice Johnson', class: '10-A', roll: '01', email: 'alice.j@school.com', status: 'Active', photo: 'https://i.pravatar.cc/150?u=alice' },
      { id: 'SCH-2026-001235', name: 'Bob Smith', class: '10-A', roll: '02', email: 'bob.s@school.com', status: 'Active', photo: 'https://i.pravatar.cc/150?u=bob' },
    ],
    attendance: [],
    fees: [],
  };

  // API Routes
  app.get("/api/students", (req, res) => {
    res.json(db.students);
  });

  app.post("/api/students", (req, res) => {
    const newStudent = {
      ...req.body,
      id: `SCH-2026-${Math.floor(100000 + Math.random() * 900000)}`,
      status: 'Active',
    };
    db.students.push(newStudent);
    res.status(201).json(newStudent);
  });

  app.get("/api/stats", (req, res) => {
    res.json({
      totalStudents: db.students.length,
      averageAttendance: "94.2%",
      feeCollection: "$54,200",
      activeCourses: 48,
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`EduForge server running on http://localhost:${PORT}`);
  });
}

startServer();
