import fs from "fs";
import path from "path";

const dataDir = path.join(process.cwd(), "data");

export function readJson(fileName) {
  const filePath = path.join(dataDir, fileName);

  if (!fs.existsSync(filePath)) return [];

  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

export function writeJson(fileName, data) {
  const filePath = path.join(dataDir, fileName);

  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}
