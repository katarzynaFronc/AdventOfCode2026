import { promises as fs } from "fs";

const readFile = async (filePath) => {
  try {
    const content = await fs.readFile(filePath, "utf8");
    return content;
  } catch (error) {
    console.error("Błąd odczytu pliku:", error.message);
  }
};

let program = await readFile("./inputData.txt");
program = program.trim();

const colors = "roygbv";
const colorMap = new Map(colors.split("").map((color, index) => [color, index]));

let currentPos = 0;
let totalDistance = 0;

for (const color of program) {
  const targetPos = colorMap.get(color);
  let step = (targetPos - currentPos + 6) % 6;
  if (step === 0) {
    step = 6;
  }
  totalDistance += step;
  currentPos = targetPos;
}

console.log(totalDistance);
