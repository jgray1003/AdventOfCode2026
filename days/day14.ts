export function part1(input: string): number {

    const numbers = input
        .trim()
        .split(/\r?\n/)
        .map(Number);

    return numbers.reduce((sum, n) => sum + n, 0);
}

export function part2(input: string): number {

    const numbers = input
        .trim()
        .split(/\r?\n/)
        .map(Number);

    return Math.max(...numbers);
}