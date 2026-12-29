import fs from "fs";
const name = fs.readdirSync("/input")[0];
fs.writeFileSync("/output/" + name.replace(".in", ".out"), fs.readFileSync("/input/" + name, "utf8").replace(/([^\n])([^\n])/gu, "$2$1"));
