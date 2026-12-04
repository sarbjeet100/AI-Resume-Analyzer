import mongoose from "mongoose";

let pendingConnection = null;

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) {
    return true;
  }

  if (pendingConnection) {
    return pendingConnection;
  }

  pendingConnection = (async () => {
    try {
      if (!process.env.MONGO_URI) {
        throw new Error("MONGO_URI is not defined in environment variables.");
      }

      mongoose.set("strictQuery", true);

      const connection = await mongoose.connect(
        process.env.MONGO_URI,
        {
          serverSelectionTimeoutMS: 5000,
        }
      );

      console.log(`
=================================================
✅ MongoDB Connected Successfully
📦 Database : ${connection.connection.name}
🌐 Host     : ${connection.connection.host}
=================================================
`);
      return true;
    } catch (error) {
      console.error(`
=================================================
❌ MongoDB Connection Failed
${error.message}
=================================================
`);
      return false;
    } finally {
      pendingConnection = null;
    }
  })();

  return pendingConnection;
};

export default connectDB;
