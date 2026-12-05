import { config } from "./config.ts";
import { readInput } from "./textReader.ts";
import type { DaySolution, Answer } from "./types.ts";

async function main(): Promise<void> {

    for (const day of config.days) {

        try {
            const dayName = `day${String(day).padStart(2, "0")}`;

            const solution: DaySolution = await import(`./days/${dayName}.ts`);

            const input = readInput(day, config.inputType);

            console.log(`\n===== Day ${day} =====`);
            console.log(`Input: ${config.inputType}`);

            if (config.part === 0 || config.part === 1) {
                runPart(1, solution.part1, input);
            }

            if (config.part === 0 || config.part === 2) {
                runPart(2, solution.part2, input);
            }

        } catch (error) {
            console.error(`Error running Day ${day}:`, error);
            process.exitCode = 1;
        }
    }
}

function runPart(
    part: number,
    solve: (input: string) => Answer,
    input: string
): void {

    const start = performance.now();

    const answer = solve(input);

    const elapsed = performance.now() - start;

    console.log(`Part ${part}: ${answer}`);
    console.log(`Execution time: ${elapsed.toFixed(3)} ms`);
}

main();