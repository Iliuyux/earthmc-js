import { NamedRef, TownSpawn, TownPerms } from './common';

export interface Town {
    name: string;
    uuid: string;
    board: string | null;
    founder: string;
    wiki: string | null;
    mayor: NamedRef;
    nation: NamedRef | null;
    timestamps: {
        registered: number;
        joinedNationAt: number | null;
        ruinedAt: number | null;
    };
    status: {
        isPublic: boolean;
        isOpen: boolean;
        isNeutral: boolean;
        isCapital: boolean;
        isOverClaimed: boolean;
        isRuined: boolean;
        isForSale: boolean;
        hasNation: boolean;
        hasOverclaimShield: boolean;
        canOutsidersSpawn: boolean;
    };
    stats: {
        numTownBlocks: number;
        maxTownBlocks: number;
        numResidents: number;
        numTrusted: number;
        numOutlaws: number;
        balance: number;
        forSalePrice: number | null;
    };
    perms: TownPerms;
    coordinates: {
        spawn: TownSpawn;
        homeBlock: [number, number];
        townBlocks: [number, number][];
    };
    residents: NamedRef[];
    trusted: NamedRef[];
    outlaws: NamedRef[];
    quarters: string[];
    ranks: Record<string, string[]>;
}

export type TownTemplate = Partial<Record<keyof Town, true>>;