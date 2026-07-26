import dns from "node:dns";
import mongoose from "mongoose";

const DEFAULT_PUBLIC_DNS_SERVERS = ["1.1.1.1", "8.8.8.8"];

const configureDnsForMongo = (): void => {
  if (!process.env.MONGO_URI?.startsWith("mongodb+srv://")) {
    return;
  }

  const configuredServers = process.env.MONGO_DNS_SERVERS;
  const dnsServers = configuredServers
    ? configuredServers
        .split(",")
        .map((server) => server.trim())
        .filter(Boolean)
    : DEFAULT_PUBLIC_DNS_SERVERS;

  dns.setServers(dnsServers);
};

const connectWithUri = async (uri: string): Promise<void> => {
  await mongoose.connect(uri);
  console.log("MongoDB connected");
};

const connectDB = async (): Promise<void> => {
  try {
    configureDnsForMongo();

    const mongoUri = process.env.MONGO_URI;

    if (!mongoUri) {
      throw new Error("MONGO_URI is not configured");
    }

    await connectWithUri(mongoUri);
  } catch (err) {
    console.error("MongoDB connection error:", (err as Error).message);
    process.exit(1);
  }
};

export default connectDB;
