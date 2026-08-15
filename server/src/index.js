import "dotenv/config";

import { createApp } from "./server.js";
import { connectDb } from "./lib/db.js";
import { AnalysisResult } from "./models/AnalysisResult.js";

const port = process.env.PORT || 4000;

await connectDb();
await AnalysisResult.syncIndexes();

createApp().listen(port, () => {
  console.log(`API running on http://localhost:${port}`);
});
