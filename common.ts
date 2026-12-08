export function toGrid(input: string, delimiter: string = ""): string[][] {
  return input
    .trim()
    .split(/\r?\n/)
    .map((row) => row.split(delimiter));
}

export function toArray(input: string, delimiter: string = ""): string[] {
  return input.trim().split(delimiter);
}
