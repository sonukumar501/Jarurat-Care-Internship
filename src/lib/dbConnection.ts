import mongoose from "mongoose";

type ConnectionObject = {
  isConnected?: number;
};

const connection: ConnectionObject = {};

export const connectToDb = async () => {
  if (connection.isConnected) {
    console.log("200 Database is connected");
    return;
  }
  try {
    const db = await mongoose.connect(process.env.MONGODB_URI || "");
    connection.isConnected = db.connections[0].readyState;
    console.log("200 Database successfully connected")
  } catch (error) {
    console.log("Error 500 Database connection goes failed", error);
    process.exit(1);
  }
};
