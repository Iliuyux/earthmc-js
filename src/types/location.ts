import { NamedRef } from './common';

export interface LocationResult {
    location: { x: number; z: number };
    isWilderness: boolean;
    town: NamedRef | null;
    nation: NamedRef | null;
}