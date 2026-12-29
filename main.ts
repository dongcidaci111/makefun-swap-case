import * as fs from "node:fs";

const [source] = fs.globSync("/input/*");
const content = fs.readFileSync(source);
const swapped = content.map((value) =>
  (value | 32) >= 97 && (value | 32) <= 122 ? value ^ 32 : value
);
fs.writeFileSync(source.replace("input", "output").replace(/\.in$/, ".out"), swapped);
