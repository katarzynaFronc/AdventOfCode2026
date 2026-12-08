import { promises as fs } from "fs";

const readFile = async (filePath) => {
  try {
    const content = await fs.readFile(filePath, "utf8");
    const dataArray = content.split(/\s+/);
    return dataArray;
  } catch (error) {
    console.error("Błąd odczytu pliku:", error.message);
  }
};
const _readFile = readFile;
export { _readFile as readFile };

const identifiers = await readFile("./inputData.txt");

const counts = new Map();
for (const id of identifiers) {
  counts.set(id, (counts.get(id) || 0) + 1);
}

const array = Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
const result = array.slice(0, 3).reduce((acc, item) => acc * Number(item[0]), 1);
console.log(result);

// second part
const secondArray = Array.from(counts.entries()).sort((b, a) => b[1] - a[1]);
const secondResult = secondArray.slice(0, 3).reduce((acc, item) => acc * Number(item[0]), 1);
console.log(secondResult);
