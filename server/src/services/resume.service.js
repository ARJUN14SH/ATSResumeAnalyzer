import fs from "node:fs/promises";
import pdfParse from "pdf-parse";

export async function extractResumeText(file) {
  if (!file) throw new Error("No file provided");

  if (file.mimetype === "text/plain") {
    return fs.readFile(file.path, "utf8");
  }

  if (file.mimetype === "application/pdf") {
    const buffer = await fs.readFile(file.path);
    const parsed = await pdfParse(buffer);
    return parsed.text;
  }

  return `Unsupported file type: ${file.mimetype}`;
}