import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    const connection = await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to the database" + connection.connection.host);
  } catch (err) {
    console.log("err", err);
  }
};
