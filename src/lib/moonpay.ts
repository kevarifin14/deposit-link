import { execSync } from "child_process";

const MP_BIN = "moonpay";

export function runMoonpayCommand(args: string): unknown {
  try {
    const result = execSync(`${MP_BIN} ${args}`, {
      encoding: "utf-8",
      timeout: 30000,
    });
    // The CLI may output non-JSON lines before the JSON. Find the JSON part.
    const lines = result.trim().split("\n");
    // Try parsing from the end, looking for JSON
    for (let i = 0; i < lines.length; i++) {
      const candidate = lines.slice(i).join("\n").trim();
      if (candidate.startsWith("{") || candidate.startsWith("[")) {
        try {
          return JSON.parse(candidate);
        } catch {
          continue;
        }
      }
    }
    // If no JSON found, return raw
    return { raw: result.trim() };
  } catch (error: unknown) {
    const err = error as { stderr?: string; stdout?: string; message?: string };
    throw new Error(
      `MoonPay CLI error: ${err.stderr || err.stdout || err.message}`
    );
  }
}
