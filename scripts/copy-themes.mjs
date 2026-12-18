// The theme picker loads one stylesheet at a time from /themes/, so all of Lily's themes are published as files.
// Only the whole themes: the package also has each one cut into parts, in a directory of its own, which nothing here
// loads.
import { copyFile, mkdir, readdir, rm } from "node:fs/promises";

const source = new URL("../node_modules/@lilydesignsystem/themes/dist/", import.meta.url);
const target = new URL("../static/themes/", import.meta.url);
await rm(target, { recursive: true, force: true });
await mkdir(target, { recursive: true });
for (const file of await readdir(source)) {
  if (file.endsWith(".css")) await copyFile(new URL(file, source), new URL(file, target));
}
