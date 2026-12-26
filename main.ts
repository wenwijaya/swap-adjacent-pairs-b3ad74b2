import { readdirSync, readFileSync, writeFileSync } from "node:fs";
const name = readdirSync("/input")[0];
const text = readFileSync("/input/" + name, "utf8");
writeFileSync("/output/" + name.slice(0, -3) + ".out", text.replace(/([^\n])([^\n])/gu, "$2$1"));
