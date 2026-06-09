import { MongoClient, Db } from "mongodb";

let dbUri: string = process.env.MONGODB_URI || "mongodb://localhost:27017";
let dbName: string = process.env.MONGODB_DB_NAME || "p3-gc02-rama";

let db: Db;

const client: MongoClient = new MongoClient(dbUri);

function connect(): Db {
  db = client.db(dbName);
  return db;
}

export function getDb(): Db {
  if (!db) return connect();
  return db;
}
