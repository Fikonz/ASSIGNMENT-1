// server.js (root of MyPortfolio)

// Load environment variables
import dotenv from "dotenv";
import mongoose from "mongoose";

// Express app + static assets router from Week 3 skeleton
import app from "./server/express.js";
import router from "./server/assets-router.js";

// API route modules
import authRoutes from "./server/routes/auth.routes.js";
import userRoutes from "./server/routes/user.routes.js";
import contactRoutes from "./server/routes/contact.routes.js";
import projectRoutes from "./server/routes/project.routes.js";
import qualificationRoutes from "./server/routes/qualification.routes.js";

// Auth middleware to protect routes
import { authMiddleware } from "./server/middleware/auth.middleware.js";

dotenv.config();

// Serve React static assets (from Week 3 skeleton)
app.use("/src", router);

// Simple root route for the assignment
app.get("/", (req, res) => {
  res.send("Welcome to User application");
});

// ---------- API ROUTES ----------

// Authentication (register, login, profile)
app.use("/api/auth", authRoutes);

// Protect the users routes with JWT middleware
app.use("/api/users", authMiddleware, userRoutes);

// Other resources (can be public for now)
app.use("/api/contacts", contactRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/qualifications", qualificationRoutes);

// ---------- DATABASE + SERVER START ----------

const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI;

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected successfully");
    app.listen(PORT, () => {
      console.log(`🚀 Server running at http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err.message);
  });
