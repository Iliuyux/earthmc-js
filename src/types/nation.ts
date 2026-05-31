import { NamedRef, TownSpawn } from './common';

export interface Nation {
    name: string;
    uuid: string;
    board: string | null;
    dynmapColour: string;
    dynmapOutline: string;
    wiki: string | null;
    king: NamedRef;
    capital: NamedRef;
    timestamps: { registered: number };
    status: { isPublic: boolean; isOpen: boolean; isNeutral: boolean };
    stats: {
        numTownBlocks: number;
        numResidents: number;
        numTowns: number;
        numAllies: number;
        numEnemies: number;
        balance: number;
    };
    coordinates: { spawn: TownSpawn };
    residents: NamedRef[];
    towns: NamedRef[];
    allies: NamedRef[];
    enemies: NamedRef[];
    sanctioned: NamedRef[];
    ranks: Record<string, string[]>;
}

export type NationTemplate = Partial<Record<keyof Nation, true>>;