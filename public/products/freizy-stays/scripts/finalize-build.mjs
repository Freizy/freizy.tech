import { readFile, unlink, writeFile } from "node:fs/promises";

const templatePath = "dist/index.template.html";
const htmlPath = "dist/index.html";
const noIndex = '<meta name="robots" content="noindex, nofollow" />';
const indexable = '<meta name="robots" content="index, follow, max-image-preview:large" />';
const template = await readFile(templatePath, "utf8");

if (!template.includes(noIndex)) {
  throw new Error(`Expected robots directive not found in ${templatePath}`);
}

await writeFile(htmlPath, template.replace(noIndex, indexable));
await unlink(templatePath);
