import mongoose from "mongoose";

const buildMongoUri = () => {
  if (process.env.MONGODB_URI && process.env.MONGODB_URI.trim() !== "") {
    return process.env.MONGODB_URI.trim();
  }

  const user = process.env.DB_USER;
  const password = process.env.DB_PASSWORD;
  const dbName = process.env.DB_NAME;
  const host = process.env.DB_HOST || "abt-cluster.gzjpanx.mongodb.net";

  if (!user || !password || !dbName) {
    throw new Error(
      "Missing MongoDB environment variables. Set MONGODB_URI or DB_USER, DB_PASSWORD, and DB_NAME."
    );
  }

  const encodedUser = encodeURIComponent(user);
  const encodedPassword = encodeURIComponent(password);

  return `mongodb+srv://${encodedUser}:${encodedPassword}@${host}/${dbName}?retryWrites=true&w=majority`;
};

const connectionString = buildMongoUri();

export const connectToDatabase = async () => {
  try {
    await mongoose.connect(connectionString);
    console.info("Connected to MongoDB");
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
    throw error;
  }
};