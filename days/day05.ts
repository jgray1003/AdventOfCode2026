import type {StringFn} from "../types.ts"

export function part1(input: string): number {
    let buttons: string[] = parseInput(input);
    const buttonMap: Map<string, StringFn> = getButtonMap(buttons);
    let maxButtonPresses: number = 3;
    let uniqueDisplays: Set<string> = new Set<string>(["0"]);
    let appendDisplays: Set<string> = new Set<string>();

    for (let i = 0; i < maxButtonPresses; i++) {
        for (const display of uniqueDisplays) {
            for (const [_, fn] of buttonMap) {
                let newDisplay: string = fn(display);
                appendDisplays.add(newDisplay);
            }
        }
        uniqueDisplays = new Set([...uniqueDisplays, ...appendDisplays]);
        appendDisplays = new Set<string>();
    }

    let uniqueDisplaySum: number = [...uniqueDisplays].reduce((sum, str) => sum + Number(str), 0);

    return uniqueDisplaySum;
}

export function part2(input: string): number {
    let buttons: string[] = parseInput(input);
    const buttonMap: Map<string, StringFn> = getButtonMap(buttons);
    let maxButtonPresses: number = 3;
    let uniqueDisplays: Set<string> = new Set<string>(["0"]);
    let appendDisplays: Set<string> = new Set<string>();
    let newDisplayFound: boolean = true;

    while (newDisplayFound) {
        for (const display of uniqueDisplays) {
            for (const [_, fn] of buttonMap) {
                let newDisplay: string = fn(display);
                if (newDisplay.length < 5) {
                    appendDisplays.add(newDisplay);
                }
            }
        }

        newDisplayFound = !appendDisplays.isSubsetOf(uniqueDisplays);
        uniqueDisplays = new Set([...uniqueDisplays, ...appendDisplays]);
        appendDisplays = new Set<string>();
    }

    let uniqueDisplaySum: number = [...uniqueDisplays].reduce((sum, str) => sum + Number(str), 0);

    return uniqueDisplaySum;
}

function parseInput(input: string): string[] {
    const bracketValues: string[] = Array.from(
        input.matchAll(/\[([^\]]*)\]/g),
        (match) => match[1]
    );

    return bracketValues;
}

function getButtonMap(buttons: string[]): Map<string, StringFn> {
    let buttonMap = new Map<string, StringFn>();

    for (const btn of buttons) {
        if (btn.length === 1) {
            buttonMap.set(btn, (n) => append(n, btn));
        } else if (btn.slice(0, 1) === "*") {
            buttonMap.set(btn, (n) => multiply(n, btn.slice(1)));
        } else if (btn.slice(0, 1) === "/") {
            buttonMap.set(btn, (n) => divide(n, btn.slice(1)));
        } else if (btn.includes("->")) {
            buttonMap.set(btn, (n) => replace(n, btn.slice(0, btn.indexOf("-")), btn.slice(btn.indexOf(">") + 1)));
        } else if (btn === "oct") {
            buttonMap.set(btn, (n) => decToOctal(n));
        } else if (btn === ("bksp")) {
            buttonMap.set(btn, (n) => backspace(n));
        } 
    }

    return buttonMap;
}

function decToOctal(currentDisplay: string): string {
    // Find largest power of 8 beneath target number
    let power: number = 0
    let octal: string = "";
    let tmpDecimalVal: number = Number(currentDisplay);

    while (8**power <= tmpDecimalVal) {
        power += 1;
    }

    power -= 1;

    while (power >= 0) {
        let quotient: number = Math.floor(tmpDecimalVal / 8**power);
        octal += quotient;
        let rem: number = tmpDecimalVal % 8**power;
        tmpDecimalVal = rem;
        power -= 1;
    }

    return octal;
}

function backspace(currentDisplay: string): string {
    if (currentDisplay.length === 1) {
        return "0";
    }

    return currentDisplay.slice(0, -1);
}

function append(currentDisplay: string, appendVal: string): string {
    if (currentDisplay == "0"){
        return appendVal;
    }

    return currentDisplay + appendVal;
}

function multiply(currentDisplay: string, multiplyBy: string): string {
    return (Number(currentDisplay) * Number(multiplyBy)).toString();
}

function divide(currentDisplay: string, divideBy: string): string {
    return Math.floor(Number(currentDisplay) / Number(divideBy)).toString();
}

function replace(currentDisplay: string, replace: string, replaceWith: string): string {
    return currentDisplay.replaceAll(replace, replaceWith);
} 

