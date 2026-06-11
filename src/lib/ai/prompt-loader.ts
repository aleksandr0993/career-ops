import fs from "fs";
import path from "path";

export function loadPrompt(name: string): string {
  const promptPath = path.join(
    process.cwd(),
    "src/lib/ai/prompts",
    `${name}.md`
  );
  return fs.readFileSync(promptPath, "utf-8");
}

export function buildPrompt(
  promptName: string,
  userContent: string,
  context?: Record<string, string>
): { system: string; user: string } {
  let system = loadPrompt(promptName);

  if (context) {
    for (const [key, value] of Object.entries(context)) {
      system = system.replace(new RegExp(`\\{\\{${key}\\}\\}`, "g"), value);
    }
  }

  return { system, user: userContent };
}
