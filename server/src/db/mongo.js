import { MongoClient } from "mongodb";

let client;
let db;

export async function connectMongo() {
  if (db) {
    return db;
  }

  const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017";
  const databaseName = process.env.MONGODB_DB_NAME || "smart_rrb";

  client = new MongoClient(uri);
  await client.connect();
  db = client.db(databaseName);

  return db;
}

export function getMongoDb() {
  if (!db) {
    throw new Error("MongoDB has not been initialized yet");
  }

  return db;
}

export async function closeMongo() {
  if (client) {
    await client.close();
    client = undefined;
    db = undefined;
  }
}
