export type MoonPhase =
    | 'FULL_MOON'
    | 'WANING_GIBBOUS'
    | 'LAST_QUARTER'
    | 'WANING_CRESCENT'
    | 'NEW_MOON'
    | 'WAXING_CRESCENT'
    | 'FIRST_QUARTER'
    | 'WAXING_GIBBOUS';

export interface ServerInfo {
    version: string;
    moonPhase: MoonPhase;
    timestamps: { newDayTime: number; serverTimeOfDay: number };
    status: { hasStorm: boolean; isThundering: boolean };
    stats: {
        time: number;
        fullTime: number;
        maxPlayers: number;
        numOnlinePlayers: number;
        numOnlineNomads: number;
        numResidents: number;
        numNomads: number;
        numTowns: number;
        numTownBlocks: number;
        numNations: number;
        numQuarters: number;
        numCuboids: number;
    };
    voteParty: { target: number; numRemaining: number };
}