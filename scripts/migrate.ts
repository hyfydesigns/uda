import { connect } from "./db";

async function main() {
  const { migrate, close } = await connect();
  console.log("Running migrations…");
  await migrate();
  await close();
  console.log("Migrations complete.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
