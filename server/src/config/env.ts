import dotenv from "dotenv";
dotenv.config();

const env = {
  PORT: process.env.PORT || "5000",
  NODE_ENV: process.env.NODE_ENV || "development",
  DATABASE_URL: process.env.DATABASE_URL || "",
  JWT_SECRET: process.env.JWT_SECRET || "fallback_secret",
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || "7d",
  CLIENT_URL: process.env.CLIENT_URL || "http://localhost:5173",
} as const;

// Validate required env vars
const REQUIRED = ["DATABASE_URL", "JWT_SECRET"] as const;
for (const key of REQUIRED) {
  if (!process.env[key]) {
    console.warn(`⚠️  Warning: ${key} is not set in .env`);
  }
}

export default env;
