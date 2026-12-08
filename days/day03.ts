import { toGrid } from "../common.ts";

export function part1(input: string): number {
  const forestGrid: string[][] = toGrid(input);
  const tree: string = "#";
  let treeSquareCount: number = 0;

  for (let row = 0; row < forestGrid.length; row++) {
    for (let col = 0; col < forestGrid[row].length; col++) {
      if (forestGrid[row][col] !== tree) {
        continue;
      }
      
      // Iterate row for other trees
      for (let rowSubseqCol = col + 1; rowSubseqCol < forestGrid[row].length; rowSubseqCol++) {
        if (forestGrid[row][rowSubseqCol] !== tree) {
          continue;
        }

        // Get distance between first 2 square x-coordinates
        let squareLength: number = rowSubseqCol - col;
        let colSubsequentRow: number = row + squareLength;

        if (colSubsequentRow >= forestGrid.length) {
            continue;
        }

        // Add square side length to the 2 columns to see if square exists
        if (forestGrid[colSubsequentRow][col] === tree && forestGrid[colSubsequentRow][rowSubseqCol] === tree) {
            treeSquareCount += 1;
        }
      }
    }
  }

  return treeSquareCount;
}

export function part2(input: string): number {
  const numbers = input.trim().split(/\r?\n/).map(Number);

  return Math.max(...numbers);
}
