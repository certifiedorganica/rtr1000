const api = window.SubwayBuilderAPI;
        api.trains.registerTrainType({
            "id": "rtr1000",
            "name": "RTR Series 1",
            "description": "High capacity intraregional rake for New York City's first rapidtransituntermagnetschwebebahn, entered service in 2040",
            "stats": {
                "maxAcceleration": 1.15,
                "maxDeceleration": 1.2,
                "accelerationCurve": {
                    "a0": 1.15,
                    "a1": 1.15,
                    "v1": 52,
                    "v2": 58,
                    "exponent": 8
                },
                "maxSpeed": 65,
                "maxSpeedLocalStation": 65,
                "capacityPerCar": 260,
                "seatsPerCar": 91,
                "doorsPerCarPerSide": 4,
                "carLength": 25,
                "minCars": 4,
                "maxCars": 16,
                "carsPerCarSet": 4,
                "carCost": 48e5,
                "trainWidth": 3.5,
                "minStationLength": 100,
                "maxStationLength": 410,
                "baseTrackCost": 56e3,
                "baseStationCost": 90e5,
                "trainOperationalCostPerHour": 600,
                "carOperationalCostPerHour": 50,
                "scissorsCrossoverCost": 5e6,
                "trackClearance": 1.3,
                "maxLateralAcceleration": .75,
                "minTurnRadius": 70,
                "minStationTurnRadius": 1400,
                "maxSlopePercentage": 4,
                "parallelTrackSpacing": 4.2,
                "stopTimeSeconds": 40,
                "turnaroundTimeSeconds": 85,
                "trackMaintenanceCostPerMeter": 0,
                "stationMaintenanceCostPerYear": 0,
                "tphLimit": 32,
                "crossoverSpeed": 10,
                "yardSpeedLimit": 11.11,
                "slopeSpeedFactors": {
                    "gentle": 1,
                    "moderate": 1,
                    "steep": 1
                }
            },
            "appearance": {
                "color": "#C8102E",
                "catenary": true
            },
            "elevationMultipliers": {
                "DEEP_BORE": 4.9,
                "STANDARD_TUNNEL": 2.09,
                "CUT_AND_COVER": 1.04,
                "AT_GRADE": .3,
                "ELEVATED": .83,
                "TRENCHED": .52,
                "RAMP": .52
            },
            "Manufacturer": ["Canarsie Linear Railcar"],
            "compatibleTrackTypes": ["rtr1000", "1435JP-360"],
            "allowGradeCrossing": true,
            "allowAtGradeRoadCrossing": true,
            "gradeCrossingBaseCost": 18e4,
            "gradeCrossingMaintenancePerYear": 5e3,
            "gradeCrossingTphLimit": {
                "highway": 999,
                "major": 999,
                "medium": 999,
                "minor": 999
            },
            "portalCost": 35e5,
            "rampCost": 175e4,
            "invisible": "track"
});