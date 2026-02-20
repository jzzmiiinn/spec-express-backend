import express from "express";
import userRoutes from "./routes/users.routes.js";
import errorHandler from "./middlewares/error.middleware.js";

const app = express();

// Middleware to parse JSON
app.use(express.json());

// Routes
app.use("/users", userRoutes);

// Error middleware (always last)
app.use(errorHandler);

// Start server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});