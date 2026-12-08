import { toGrid } from "../common.ts";

let forestGrid: string[][] | undefined;
const tree: string = "#";

export function part1(input: string): number {
  forestGrid ??=  toGrid(input);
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
  let treeSquareCount: number = part1(input);

  forestGrid ??=  toGrid(input);
  let treeRotateSquareCount: number = 0;

  for (let row = 0; row < forestGrid.length; row++) {
    for (let col = 0; col < forestGrid[row].length; col++) {
      if (forestGrid[row][col] !== tree) {
        continue;
      }
      
      // Iterate right and down trees
      for (let tmpCol = col + 1; tmpCol < forestGrid[row].length; tmpCol++){
        for (let tmpRow = row + 1; tmpRow < forestGrid.length; tmpRow++){
          if (forestGrid[tmpRow][tmpCol] !== tree) {
            continue;
          }

          // Tree found on new row and column, diff each from current tree
          let xDiff: number = tmpRow - row;
          let yDiff: number = tmpCol - col;
          
          if (tmpRow + yDiff >= forestGrid[row].length || tmpCol - xDiff < 0) {
            continue;
          }

          // Adding row and subtracting col diff is in bounds, continue
          if (forestGrid[tmpRow + yDiff][tmpCol - xDiff] !== tree) {
            continue;
          }

          // Rotational 3rd tree found, continue search for 4th
          let treeThreeRow: number = tmpRow + yDiff;
          let treeThreeCol: number = tmpCol - xDiff;

          if (treeThreeRow - xDiff < 0 || treeThreeCol - yDiff < 0) {
            continue;
          }

          // Subtracting row and col diff is in bounds, continue
          if (forestGrid[treeThreeRow - xDiff][treeThreeCol - yDiff] === tree) {
            treeRotateSquareCount += 1;
          }
          
        }
      }
    }
  }


  return treeSquareCount + treeRotateSquareCount;

  
}
