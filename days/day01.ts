

export function part1(input: string): number {

    const containerIDs = input.trim().split(/\r?\n/).map(Number);
    const idCounts = getIDCountMap(containerIDs);

    const topThreeIDs = [...idCounts.entries()]
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3)
        .map(entry => entry[0]);

    let idProduct = 1;

    for (const id of topThreeIDs) {
        idProduct *= id;
    }
    
    return idProduct;
}

export function part2(input: string): number {

    const containerIDs = input.trim().split(/\r?\n/).map(Number);
    const idCounts = getIDCountMap(containerIDs);

    const bottomThreeIDs = [...idCounts.entries()]
        .sort((a, b) => a[1] - b[1])
        .slice(0, 3)
        .map(entry => entry[0]);

    let idProduct = 1;

    for (const id of bottomThreeIDs) {
        idProduct *= id;
    }
    
    return idProduct;
}

function getIDCountMap(inputArray: number[]): Map<number, number> {
    const dict = new Map<number, number>();

    for (const id of inputArray) {
        dict.set(id, (dict.get(id) ?? 0) + 1);
    }

    return dict;
}