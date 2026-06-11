import pdf from "pdf-parse";
import mammoth from "mammoth";

export async function extractPdfText(buffer: Buffer): Promise<string> {
  const data = await pdf(buffer);
  return data.text.trim();
}

export async function extractDocxText(buffer: Buffer): Promise<string> {
  const result = await mammoth.extractRawText({ buffer });
  return result.value.trim();
}

export async function extractResumeText(
  file: File
): Promise<{ text: string; sourceType: "pdf" | "docx" }> {
  const buffer = Buffer.from(await file.arrayBuffer());
  const name = file.name.toLowerCase();

  if (name.endsWith(".pdf")) {
    return { text: await extractPdfText(buffer), sourceType: "pdf" };
  }
  if (name.endsWith(".docx")) {
    return { text: await extractDocxText(buffer), sourceType: "docx" };
  }

  throw new Error("Unsupported file type. Please upload PDF or DOCX.");
}
