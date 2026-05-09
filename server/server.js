import dotenv from "dotenv";
import app from "./src/app.js";
import { store } from "./src/models/store.js";

dotenv.config();

const port = process.env.PORT || 4000;

async function startServer() {
  await store.init();

  app.listen(port, () => {
    console.log(`Smart RRB server running on port ${port}`);
  });
}

startServer().catch((error) => {
  console.error("Failed to start server", error);
  process.exit(1);
});
