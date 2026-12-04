import mongoose from "mongoose";

const MONGO_URI = process.env.MONGO_URI as string;

const globalsForMongoose = global as unknown as {
  mongooseConn?: typeof mongoose;
};

export const connectDB = async () => {
  if (!MONGO_URI) {
    throw new Error("MONGO_URI environment variable is required");
  }

  if (!globalsForMongoose.mongooseConn) {
    globalsForMongoose.mongooseConn = await mongoose
      .connect(MONGO_URI)
      .catch((error) => {
        globalsForMongoose.mongooseConn = undefined;
        throw error;
      });
  }

  return globalsForMongoose.mongooseConn;
};
