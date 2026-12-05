import { readFileSync } from "node:fs";
import type { InputType } from "./types.ts";

export function readInput(day: number, inputType: InputType): string {

    const dayFolder = String(day).padStart(2, "0");

    const fileName = inputType === "sample" ? "sample.txt" : "input.txt";

    const filePath = new URL(`./inputs/${dayFolder}/${fileName}`, import.meta.url);

    return readFileSync(filePath, "utf8");
}