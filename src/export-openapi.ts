import "reflect-metadata";
import { mkdirSync, writeFileSync } from "fs";
import { join } from "path";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { createSwaggerDocument } from "./swagger";

async function exportOpenApi() {
  const app = await NestFactory.create(AppModule, { logger: false });
  const document = createSwaggerDocument(app);

  const outDir = join(process.cwd(), "docs");
  mkdirSync(outDir, { recursive: true });

  const outFile = join(outDir, "openapi.json");
  writeFileSync(outFile, JSON.stringify(document, null, 2), "utf-8");

  await app.close();
  console.log(`OpenAPI JSON exported to: ${outFile}`);
}

exportOpenApi().catch((err) => {
  console.error("Failed to export OpenAPI document:", err);
  process.exit(1);
});
