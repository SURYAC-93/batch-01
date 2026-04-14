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

  // Mock Database
  const courses = [
    {
      id: "1",
      title: "Modern Web Development with React",
      instructor: "Sarah Drasner",
      level: "Beginner",
      price: "Free",
      category: "Programming",
      description: "Master the fundamentals of React and build modern web applications.",
      image: "https://picsum.photos/seed/react/800/600",
      syllabus: ["Introduction to React", "Hooks & State", "Routing", "API Integration"]
    },
    {
      id: "2",
      title: "Advanced Data Science & AI",
      instructor: "Andrew Ng",
      level: "Advanced",
      price: 49.99,
      category: "Science",
      description: "Deep dive into machine learning, neural networks, and AI ethics.",
      image: "https://picsum.photos/seed/ai/800/600",
      syllabus: ["Linear Regression", "Neural Networks", "Natural Language Processing", "AI Ethics"]
    },
    {
      id: "3",
      title: "Digital Marketing Masterclass",
      instructor: "Neil Patel",
      level: "Intermediate",
      price: 29.99,
      category: "Business",
      description: "Learn how to grow your business using modern digital marketing strategies.",
      image: "https://picsum.photos/seed/marketing/800/600",
      syllabus: ["SEO Basics", "Content Strategy", "Social Media Ads", "Analytics"]
    }
  ];

  let enrollments: any[] = [];
  let activeStudents = 1240;

  // Simulate real-time student count updates
  setInterval(() => {
    activeStudents += Math.floor(Math.random() * 5) - 2;
    if (activeStudents < 1000) activeStudents = 1000;
  }, 5000);

  // API Routes
  app.get("/api/courses", (req, res) => {
    res.json(courses);
  });

  app.get("/api/stats", (req, res) => {
    res.json({
      activeStudents,
      totalCourses: courses.length,
      enrolledStudents: 15420
    });
  });

  app.post("/api/enroll", (req, res) => {
    const { courseId } = req.body;
    if (!courseId) return res.status(400).json({ error: "Course ID required" });
    
    const enrollment = {
      courseId,
      progress: 0,
      enrolledAt: new Date().toISOString()
    };
    enrollments.push(enrollment);
    res.json({ success: true, enrollment });
  });

  app.get("/api/dashboard", (req, res) => {
    res.json({
      enrolledCourses: enrollments,
      notifications: [
        "Welcome to EduSpark AI!",
        "New lesson unlocked in your React course",
        "AI Assistant is ready to help you"
      ]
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
    const distPath = path.join(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
