import fs from "node:fs/promises";
import pdfParse from "pdf-parse";

export async function extractResumeText(file) {
  if (!file) throw new Error("No file provided");

  let text;

  if (file.mimetype === "text/plain") {
    text = await fs.readFile(file.path, "utf8");
  }

  if (file.mimetype === "application/pdf") {
    const buffer = await fs.readFile(file.path);
    const parsed = await pdfParse(buffer);
    text = parsed.text;
  }

  if (text === undefined) throw new Error(`Unsupported file type: ${file.mimetype}`);

  const cleaned = cleanResumeText(text);
  if (cleaned.length < 80) {
    const error = new Error("The resume contains too little readable text. Scanned PDFs are not currently supported.");
    error.status = 422;
    throw error;
  }

  return cleaned;
}

export function cleanResumeText(text = "") {
  return text
    .normalize("NFKC")
    .replace(/\r\n?/g, "\n")
    .replace(/([A-Za-z])-\n([a-z])/g, "$1$2")
    .replace(/[ \t]+/g, " ")
    .replace(/\n[ \t]+/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}
