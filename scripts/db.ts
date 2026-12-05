// Shared DB connection for CLI scripts (migrate / seed). Not imported by the app.
import "dotenv/config";
import * as schema from "../src/db/schema";

export async function connect() {
  const url = process.env.DATABASE_URL;
  if (url) {
    const { Pool } = await import("pg");
    const { drizzle } = await import("drizzle-orm/node-postgres");
    const { migrate } = await import("drizzle-orm/node-postgres/migrator");
    const pool = new Pool({
      connectionString: url,
      ssl: /localhost|127\.0\.0\.1|\.railway\.internal/.test(url) ? undefined : { rejectUnauthorized: false },
    });
    const db = drizzle(pool, { schema });
    return {
      db,
      migrate: () => migrate(db, { migrationsFolder: "./drizzle" }),
      close: () => pool.end(),
    };
  }
  const { PGlite } = await import("@electric-sql/pglite");
  const { drizzle } = await import("drizzle-orm/pglite");
  const { migrate } = await import("drizzle-orm/pglite/migrator");
  const client = new PGlite(process.env.PGLITE_DIR ?? "./.pglite");
  const db = drizzle(client, { schema });
  return {
    db: db as unknown as import("drizzle-orm/node-postgres").NodePgDatabase<typeof schema>,
    migrate: () => migrate(db, { migrationsFolder: "./drizzle" }),
    close: () => client.close(),
  };
}
