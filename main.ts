import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";

const file = readdirSync("/input").find((n) => n.endsWith(".in")) ?? "";
const lines = readFileSync(`/input/${file}`, "utf8").split("\n");

const result = lines.map((line) => {
  const points = [...line];
  for (let at = 0; at + 1 < points.length; at += 2) {
    [points[at], points[at + 1]] = [points[at + 1], points[at]];
  }
  return points.join("");
});

mkdirSync("/output", { recursive: true });
writeFileSync(`/output/${file.slice(0, -3)}.out`, result.join("\n"));
