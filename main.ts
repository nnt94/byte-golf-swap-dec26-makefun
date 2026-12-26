import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputDirectory = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const inputName = readdirSync(inputDirectory)[0];
const text = readFileSync(inputDirectory + "/" + inputName, "utf8");

const swappedLines = text.split("\n").map((line) => {
  const characters = [...line];
  for (let index = 0; index + 1 < characters.length; index += 2) {
    const first = characters[index];
    characters[index] = characters[index + 1];
    characters[index + 1] = first;
  }
  return characters.join("");
});

let result = swappedLines.join("\n");
if (text && !text.endsWith("\n")) {
  result += "\n";
}

const outputName = inputName.slice(0, -3) + ".out";
writeFileSync(outputDirectory + "/" + outputName, result);
