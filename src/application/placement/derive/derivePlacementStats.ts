import type { PlacementStats } from './placement-stats.types';

import { evaluateFleetCompletion } from '@/lib/domain/game/rules/evaluateFleetCompletion';

import type { ShipPlacement } from '@/lib/domain/placement/models/ShipPlacement';

import type { BaseShip } from '@/lib/domain/ships/models/BaseShip';

type DerivePlacementStatsParams = {
    placements: ShipPlacement[];
    requiredFleet: BaseShip[];
};

export function derivePlacementStats({
    placements,
    requiredFleet,
}: DerivePlacementStatsParams): PlacementStats {
    const completion = evaluateFleetCompletion({
        placements,
        requiredFleet,
    });

    return {
        remainingShips: completion.remainingShipTypes.length,
        remainingShipTypes: completion.remainingShipTypes,
        isComplete: completion.isComplete,
    };
}
