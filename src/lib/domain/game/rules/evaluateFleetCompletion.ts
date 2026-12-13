import type { ShipPlacement } from '@/lib/domain/placement/models/ShipPlacement';
import type { BaseShip } from '@/lib/domain/ships/models/BaseShip';
import type { ShipType } from '@/lib/domain/ships/models/ShipType';

export type FleetCompletion = {
    isComplete: boolean;
    remainingShipTypes: ShipType[];
    isRequiredFleetValid: boolean;
};

type EvaluateFleetCompletionParams = {
    placements: ShipPlacement[];
    requiredFleet: BaseShip[];
};

export function evaluateFleetCompletion({
    placements,
    requiredFleet,
}: EvaluateFleetCompletionParams): FleetCompletion {
    
    const requiredShipCounts = countShipTypes(requiredFleet);

    const placedShipCounts = countShipTypes(
        placements.map((placement) => placement.ship),
    );

    const isRequiredFleetValid =
        requiredShipCounts.size === requiredFleet.length;

    const remainingShipTypes = deriveRemainingShipTypes(
        requiredShipCounts,
        placedShipCounts,
    );

    const isComplete =
        isRequiredFleetValid &&
        remainingShipTypes.length === 0 &&
        placements.length === requiredFleet.length;

    return {
        isComplete,
        remainingShipTypes,
        isRequiredFleetValid,
    };
}

function countShipTypes(ships: BaseShip[]): Map<ShipType, number> {
    const counts = new Map<ShipType, number>();

    for (const ship of ships) {
        counts.set(ship.type, (counts.get(ship.type) ?? 0) + 1);
    }

    return counts;
}

function deriveRemainingShipTypes(
    requiredShipCounts: Map<ShipType, number>,
    placedShipCounts: Map<ShipType, number>,
): ShipType[] {
    const remainingShipTypes: ShipType[] = [];

    for (const [shipType, requiredCount] of requiredShipCounts) {
        const placedCount = placedShipCounts.get(shipType) ?? 0;
        const missingCount = Math.max(0, requiredCount - placedCount);

        for (let index = 0; index < missingCount; index += 1) {
            remainingShipTypes.push(shipType);
        }
    }

    return remainingShipTypes;
}
