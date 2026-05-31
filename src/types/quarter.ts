import { NamedRef } from './common';

export type QuarterType = 'APARTMENT' | 'COMMONS' | 'SHOP' | 'EMBASSY';

export interface Cuboid {
    pos1: [number, number, number];
    pos2: [number, number, number];
}

export interface Quarter {
    uuid: string;
    type: QuarterType;
    owner: NamedRef | null;
    town: NamedRef;
    timestamps: { registered: number; claimedAt: number | null };
    status: { isEmbassy: boolean };
    stats: { price: number | null; volume: number; numCuboids: number };
    colour: [number, number, number];
    trusted: NamedRef[];
    cuboids: Cuboid[];
}