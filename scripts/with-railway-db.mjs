// Runs a command against the Railway database from your own computer.
// Usage: railway run --service Postgres -- node scripts/with-railway-db.mjs npm run db:seed
// `railway run` provides DATABASE_PUBLIC_URL; the internal DATABASE_URL is only reachable inside Railway.
import { spawnSync } from "node:child_process";

const e = process.env;
const url =
  e.DATABASE_PUBLIC_URL ||
  (e.RAILWAY_TCP_PROXY_DOMAIN && e.RAILWAY_TCP_PROXY_PORT && e.PGPASSWORD
    ? `postgresql://${encodeURIComponent(e.PGUSER || "postgres")}:${encodeURIComponent(e.PGPASSWORD)}@${e.RAILWAY_TCP_PROXY_DOMAIN}:${e.RAILWAY_TCP_PROXY_PORT}/${e.PGDATABASE || "railway"}`
    : "");
if (!url) {
  console.error("DATABASE_PUBLIC_URL is not set. Run this through `railway run --service Postgres -- ...`.");
  process.exit(1);
}
const [cmd, ...args] = process.argv.slice(2);
const result = spawnSync(cmd, args, {
  stdio: "inherit",
  shell: process.platform === "win32",
  // Blank admin vars so the local .env (dev test password) is never used for production;
  // the seed script will prompt for the admin account instead.
  env: { ...process.env, DATABASE_URL: url, ADMIN_EMAIL: process.env.ADMIN_EMAIL ?? "", ADMIN_PASSWORD: "" },
});
process.exit(result.status ?? 1);
