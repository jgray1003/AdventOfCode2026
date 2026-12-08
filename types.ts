export type Part = 0 | 1 | 2;

export type InputType = "sample" | "actual";

export type Answer = number;

export type StringFn = (x: string) => string;

export interface DaySolution {
    part1(input: string): Answer;
    part2(input: string): Answer;
}

export interface RunConfig {
    days: number[];
    part: Part;
    inputType: InputType;
}