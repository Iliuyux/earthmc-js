export interface NamedRef {
    name: string;
    uuid: string;
}

export interface TownSpawn {
    world: string;
    x: number;
    y: number;
    z: number;
    pitch: number;
    yaw: number;
}

export interface TownPerms {
    build: [boolean, boolean, boolean, boolean];
    destroy: [boolean, boolean, boolean, boolean];
    switch: [boolean, boolean, boolean, boolean];
    itemUse: [boolean, boolean, boolean, boolean];
    flags: {
        pvp: boolean;
        explosion: boolean;
        fire: boolean;
        mobs: boolean;
    };
}