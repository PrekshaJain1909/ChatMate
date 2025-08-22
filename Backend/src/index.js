const express = require("express");
const http = require("http");
const cors = require("cors");
const dotenv = require("dotenv");
const { connectToDatabase } = require("./config/db");

dotenv.config();

const app = express();
const server = http.createServer(app);

// Socket
const { initSocket } = require("./socket");
initSocket(server);

// Middleware
app.use(cors({
	origin: ["http://localhost:5173", "http://127.0.0.1:5173", "http://localhost:3000"],
	credentials: true,
}));
app.use(express.json());

// Health
app.get("/health", (_req, res) => {
	res.json({ status: "ok" });
});

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/messages", require("./routes/messageRoutes"));

// 404 for API
app.use("/api", (_req, res) => {
	res.status(404).json({ message: "Not found" });
});

const PORT = process.env.PORT || 5000;

(async () => {
	await connectToDatabase();
	server.listen(PORT, () => {
		console.log(`[Server] Listening on port ${PORT}`);
	});
})();