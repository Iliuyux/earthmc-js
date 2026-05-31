import { NamedRef, TownPerms } from './common';

export interface Player {
    name: string;
    uuid: string;
    title: string | null;
    surname: string | null;
    formattedName: string;
    about: string | null;
    town: NamedRef | null;
    nation: NamedRef | null;
    timestamps: {
        registered: number;
        joinedTownAt: number | null;
        lastOnline: number | null;
    };
    status: {
        isOnline: boolean;
        isNPC: boolean;
        isMayor: boolean;
        isKing: boolean;
        hasTown: boolean;
        hasNation: boolean;
    };
    stats: { balance: number; numFriends: number };
    perms: TownPerms;
    ranks: { townRanks: string[]; nationRanks: string[] };
    friends: NamedRef[];
    discord: string | null;
}

export type PlayerTemplate = Partial<Record<keyof Player, true>>;