
import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import movieRoutes from './routes/movieRoutes.js';

dotenv.config();

const PORT = process.env.PORT || 8000;
const MONGO_URI = process.env.MONGO_URI;
const DB_NAME = process.env.DB_NAME;

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use("/api/v1/movies", movieRoutes);

// 404 Middleware
app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});

// Error Handling Middleware
app.use((err, req, res, next) => {
    const status = err.status || 500;
    const message = err.message || "Internal server error";

    res.status(status).json({ message });
});

// Start Server
const startServer = async () => {
    try {
        await connectDB(MONGO_URI, DB_NAME);

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();
