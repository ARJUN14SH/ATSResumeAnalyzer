import dotenv from "dotenv";
dotenv.config();

import { createApp } from "./server.js";
import { connectDb } from "./lib/db.js";

const port = process.env.PORT || 4000;

console.log(process.env.MONGODB_URI);
await connectDb();

createApp().listen(port, () => {
  console.log(`API running on http://localhost:${port}`);
});
