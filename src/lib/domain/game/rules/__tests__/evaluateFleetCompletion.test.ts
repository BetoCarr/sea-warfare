import { evaluateFleetCompletion } from '../evaluateFleetCompletion';

import { STANDARD_FLEET } from '@/lib/domain/ships/models/StandardFleet';

import type { ShipPlacement } from '@/lib/domain/placement/models/ShipPlacement';
import type { ShipType } from '@/lib/domain/ships/models/ShipType';

function getShip(shipType: ShipType) {
    return STANDARD_FLEET.find(ship => ship.type === shipType)!;
}

function buildPlacement(
    shipType: ShipType,
    row: number,
    col: number,
): ShipPlacement {
    return {
        ship: getShip(shipType),
        origin: { row, col },
        orientation: 'horizontal',
    };
}

function buildCompleteFleetPlacements(): ShipPlacement[] {
    return [
        buildPlacement('carrier', 0, 0),
        buildPlacement('battleship', 1, 0),
        buildPlacement('cruiser', 2, 0),
        buildPlacement('submarine', 3, 0),
        buildPlacement('destroyer', 4, 0),
    ];
}

describe('evaluateFleetCompletion', () => {
    it('returns a complete valid result when placements exactly match the required fleet', () => {
        expect(
            evaluateFleetCompletion({
                placements: buildCompleteFleetPlacements(),
                requiredFleet: STANDARD_FLEET,
            }),
        ).toEqual({
            isComplete: true,
            remainingShipTypes: [],
            isRequiredFleetValid: true,
        });
    });

    it('reports missing required ship types when the fleet is incomplete', () => {
        const placements = buildCompleteFleetPlacements().slice(0, 4);
        expect(
            evaluateFleetCompletion({
                placements,
                requiredFleet: STANDARD_FLEET,
            }),
        ).toEqual({
            isComplete: false,
            remainingShipTypes: ['destroyer'],
            isRequiredFleetValid: true,
        });
    });

    it('reports no remaining types but an incomplete result when placements include a duplicate', () => {
        const placements = [
            ...buildCompleteFleetPlacements(),
            buildPlacement('carrier', 5, 0),
        ];

        expect(
            evaluateFleetCompletion({
                placements,
                requiredFleet: STANDARD_FLEET,
            }),
        ).toEqual({
            isComplete: false,
            remainingShipTypes: [],
            isRequiredFleetValid: true,
        });
    });

    it('reports no remaining types but an incomplete result when placements include an extra ship type', () => {
        const requiredFleet = [
            getShip('carrier'),
            getShip('destroyer'),
        ];

        const placements = [
            buildPlacement('carrier', 0, 0),
            buildPlacement('destroyer', 1, 0),
            buildPlacement('battleship', 2, 0),
        ];

        expect(
            evaluateFleetCompletion({
                placements,
                requiredFleet,
            }),
        ).toEqual({
            isComplete: false,
            remainingShipTypes: [],
            isRequiredFleetValid: true,
        });
    });

    it('uses a valid custom required fleet', () => {
        const requiredFleet = [
            getShip('carrier'),
            getShip('destroyer'),
        ];

        expect(
            evaluateFleetCompletion({
                placements: [
                    buildPlacement('carrier', 0, 0),
                    buildPlacement('destroyer', 1, 0),
                ],
                requiredFleet,
            }),
        ).toEqual({
            isComplete: true,
            remainingShipTypes: [],
            isRequiredFleetValid: true,
        });
    });

    it('marks a required fleet with duplicate ship types as invalid', () => {
        const requiredFleet = [
            getShip('carrier'),
            getShip('carrier'),
            getShip('destroyer'),
        ];

        expect(
            evaluateFleetCompletion({
                placements: [
                    buildPlacement('carrier', 0, 0),
                    buildPlacement('carrier', 1, 0),
                    buildPlacement('destroyer', 2, 0),
                ],
                requiredFleet,
            }),
        ).toEqual({
            isComplete: false,
            remainingShipTypes: [],
            isRequiredFleetValid: false,
        });
    });

    it('counts missing ship types by quantity for invalid required fleets', () => {
        const requiredFleet = [
            getShip('carrier'),
            getShip('carrier'),
            getShip('destroyer'),
        ];

        expect(
            evaluateFleetCompletion({
                placements: [
                    buildPlacement('carrier', 0, 0),
                    buildPlacement('destroyer', 1, 0),
                    buildPlacement('destroyer', 2, 0),
                ],
                requiredFleet,
            }),
        ).toEqual({
            isComplete: false,
            remainingShipTypes: ['carrier'],
            isRequiredFleetValid: false,
        });
    });

    it('fails safely when the required fleet contains duplicate ship types', () => {
        const requiredFleet = [
            getShip('carrier'),
            getShip('carrier'),
        ];

        expect(() =>
            evaluateFleetCompletion({
                placements: [],
                requiredFleet,
            }),
        ).not.toThrow();

        expect(
            evaluateFleetCompletion({
                placements: [],
                requiredFleet,
            }).isComplete,
        ).toBe(false);
    });
});
