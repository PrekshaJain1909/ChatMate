const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

const connectToDatabase = async () => {
	const mongoUri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/chatmate";
	try {
		mongoose.set("strictQuery", true);
		await mongoose.connect(mongoUri, {
			serverSelectionTimeoutMS: 10000,
		});
		console.log("[DB] Connected to MongoDB");
	} catch (error) {
		console.error("[DB] MongoDB connection error:", error.message);
		process.exit(1);
	}
};

module.exports = { connectToDatabase };