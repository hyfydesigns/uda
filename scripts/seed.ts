// Seeds the database with the content copied from https://uruanusa.org/ and creates the first admin.
// Safe to re-run: it only inserts content into empty tables and never overwrites edits.
import bcrypt from "bcryptjs";
import readline from "node:readline";
import { eq } from "drizzle-orm";
import { connect } from "./db";
import * as schema from "../src/db/schema";
import { defaultMembers, defaultServices, defaultSettings } from "../src/lib/content-defaults";

/** Asks a question in the terminal. With `hidden`, typed characters are not shown. */
function ask(question: string, hidden = false): Promise<string> {
  return new Promise((resolve) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    if (hidden) {
      const rlAny = rl as unknown as { _writeToOutput: (s: string) => void; output: NodeJS.WriteStream };
      rlAny._writeToOutput = (s: string) => {
        if (s.startsWith(question)) rlAny.output.write(question);
        else if (s.includes("\n") || s.includes("\r")) rlAny.output.write("\n");
      };
    }
    rl.question(question, (answer) => {
      rl.close();
      resolve(answer.trim());
    });
  });
}

async function main() {
  const { db, migrate, close } = await connect();
  await migrate();

  // Admin user
  const anyUser = await db.select({ id: schema.users.id }).from(schema.users).limit(1);
  const interactive = !anyUser.length && process.stdin.isTTY && !process.env.ADMIN_PASSWORD;
  let email = (process.env.ADMIN_EMAIL || "admin@uruanusa.org").toLowerCase();
  let password = process.env.ADMIN_PASSWORD;
  if (interactive) {
    console.log("\nCreate the first admin account.");
    email = ((await ask(`Admin email [${email}]: `)) || email).toLowerCase();
    for (;;) {
      password = await ask("Admin password (min 10 characters, hidden): ", true);
      if (password.length < 10) { console.log("Too short, try again."); continue; }
      if ((await ask("Repeat password: ", true)) === password) break;
      console.log("Passwords did not match, try again.");
    }
  }
  const existing = await db.select().from(schema.users).where(eq(schema.users.email, email));
  if (!existing.length) {
    if (!password) throw new Error("Set ADMIN_PASSWORD to create the first admin account.");
    await db.insert(schema.users).values({ email, name: "Administrator", passwordHash: await bcrypt.hash(password, 12) });
    console.log(`Created admin user ${email}`);
  }

  // Settings (only missing keys)
  for (const [key, value] of Object.entries(defaultSettings)) {
    await db.insert(schema.settings).values({ key, value }).onConflictDoNothing();
  }

  if (!(await db.select().from(schema.members).limit(1)).length) {
    await db.insert(schema.members).values(defaultMembers.map((m, i) => ({ ...m, sortOrder: i })));
    console.log(`Inserted ${defaultMembers.length} leaders`);
  }

  if (!(await db.select().from(schema.services).limit(1)).length) {
    await db.insert(schema.services).values(defaultServices.map((s, i) => ({ ...s, sortOrder: i })));
    console.log(`Inserted ${defaultServices.length} services`);
  }

  if (!(await db.select().from(schema.albums).limit(1)).length) {
    const [album] = await db
      .insert(schema.albums)
      .values({
        title: "Community & Fellowship",
        slug: "community-and-fellowship",
        description: "Moments from our gatherings and community activities.",
        date: new Date("2026-03-30T12:00:00-04:00"),
      })
      .returning();
    await db.insert(schema.photos).values([
      { albumId: album.id, url: "/images/site/about.png", caption: "Members of the Uruan community", sortOrder: 0 },
      { albumId: album.id, url: "/images/site/service-culture.png", caption: "Celebrating our heritage", sortOrder: 1 },
      { albumId: album.id, url: "/images/site/service-development.jpg", caption: "Community development", sortOrder: 2 },
      { albumId: album.id, url: "/images/site/service-unity.jpg", caption: "Unity & engagement", sortOrder: 3 },
    ]);
    console.log("Inserted starter gallery album");
  }

  if (process.env.SEED_SAMPLE_EVENTS === "true" && !(await db.select().from(schema.events).limit(1)).length) {
    const now = Date.now();
    const day = 24 * 60 * 60 * 1000;
    await db.insert(schema.events).values([
      {
        title: "Sample: Annual Cultural Day",
        slug: "sample-annual-cultural-day",
        summary: "A celebration of Uruan culture with food, music, dance and fellowship.",
        description: "This is a sample event. Edit or delete it from Admin → Events.",
        location: "Baltimore, MD",
        startsAt: new Date(now + 30 * day),
        endsAt: new Date(now + 30 * day + 6 * 60 * 60 * 1000),
      },
      {
        title: "Sample: General Meeting",
        slug: "sample-general-meeting",
        summary: "Quarterly general meeting of members.",
        description: "This is a sample event. Edit or delete it from Admin → Events.",
        location: "Online (Zoom)",
        startsAt: new Date(now - 45 * day),
        endsAt: new Date(now - 45 * day + 2 * 60 * 60 * 1000),
      },
    ]);
    console.log("Inserted sample events");
  }

  await close();
  console.log("Seed complete.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
