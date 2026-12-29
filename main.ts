import { globSync, readFileSync, writeFileSync } from "fs";

const [input] = globSync("/input/*");
const answer = readFileSync(input).map(byte =>
  (byte | 32) > 96 && (byte | 32) < 123 ? byte ^ 32 : byte);
writeFileSync(input.replace("input", "output").replace(".in", ".out"), answer);
