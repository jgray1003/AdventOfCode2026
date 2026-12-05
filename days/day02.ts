export function part1(input: string): number {

    const waypoints: string[] = ['r', 'o', 'y', 'g', 'b', 'v'];
    let distanceTraveled: number = 0;
    let currentWaypointIndex: number = 0;

    for (const nextWaypoint of input) {
        const travelToIndex: number = waypoints.indexOf(nextWaypoint);
        const offset = (travelToIndex - currentWaypointIndex) + waypoints.length;
        distanceTraveled += offset % waypoints.length || waypoints.length;
        currentWaypointIndex = travelToIndex;
    }

    return distanceTraveled;

}

export function part2(input: string): number {

    const waypoints: string[] = ['r', 'o', 'y', 'g', 'b', 'v'];
    let distanceTraveled: number = 0;
    let currentWaypointIndex: number = 0;

    const availableWaypoints = new Map<string, number>();

    for (const waypoint of [...input]) {
        availableWaypoints.set(waypoint, (availableWaypoints.get(waypoint) ?? 0) + 1);
    }

    while ([...availableWaypoints.values()].some(value => value !== 0)) {
        // Get max distance waypoint
        let locationFound: boolean = false;
        let locationIndex: number = currentWaypointIndex;

        while (!locationFound) {
            const waypointCount = availableWaypoints.get(waypoints[locationIndex]);

            if (waypointCount! > 0) {
                const offset = (locationIndex - currentWaypointIndex) + waypoints.length;
                distanceTraveled += offset % waypoints.length || waypoints.length;
                currentWaypointIndex = locationIndex;
                availableWaypoints.set(waypoints[locationIndex], waypointCount! - 1);
                locationFound = true;
            }
            
            locationIndex = ((locationIndex - 1) + waypoints.length) % waypoints.length;
        }
    }

    return distanceTraveled;

}