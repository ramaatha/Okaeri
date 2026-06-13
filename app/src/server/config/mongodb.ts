import { MongoClient, Db } from "mongodb";

const dbUri: string = process.env.MONGODB_URI!;
const dbName: string = process.env.MONGODB_DB_NAME!;

const globalWithMongo = global as typeof globalThis & {
  _mongoClient?: MongoClient;
};

export async function getDb(): Promise<Db> {
  if (!globalWithMongo._mongoClient) {
    globalWithMongo._mongoClient = new MongoClient(dbUri);
    await globalWithMongo._mongoClient.connect();
  }
  return globalWithMongo._mongoClient.db(dbName);
}
