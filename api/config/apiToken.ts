let token = "";

// eslint-disable-next-line @typescript-eslint/no-var-requires
try {
  // This file exists locally only (gitignored)
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  token = require("./apiToken.local").API_TOKEN;
} catch {
  // fallback: allow env var usage in CI
  token = process.env.API_TOKEN ?? "";
}

export const API_TOKEN = token;