import { NamedRef } from './common';
import { ShopEntry } from './shop';

export interface BaseEvent {
    timestamp: number;
}

//Server Events
export interface NewDayEvent extends BaseEvent {}

//Nation Events
export interface NationCreatedEvent extends BaseEvent {
    nation: NamedRef;
    king: NamedRef;
    capital: NamedRef;
}
export interface NationDeletedEvent extends BaseEvent {
    nation: NamedRef;
    king: NamedRef;
    capital: NamedRef;
}
export interface NationRenamedEvent extends BaseEvent {
    nation: NamedRef;
    oldName: string;
}
export interface NationKingChangedEvent extends BaseEvent {
    nation: NamedRef;
    newKing: NamedRef;
    oldKing: NamedRef;
    isCapitalChange: boolean;
    newCapital?: NamedRef;
    oldCapital?: NamedRef;
}
export interface NationMergedEvent extends BaseEvent {
    oldNation: NamedRef;
    remainingNation: NamedRef;
}

//Town Events
export interface TownCreatedEvent extends BaseEvent {
    town: NamedRef;
    mayor: NamedRef;
}
export interface TownDeletedEvent extends BaseEvent {
    town: NamedRef;
    mayor: NamedRef;
}
export interface TownRenamedEvent extends BaseEvent {
    town: NamedRef;
    oldName: string;
}
export interface TownMayorChangedEvent extends BaseEvent {
    town: NamedRef;
    newMayor: NamedRef;
    oldMayor: NamedRef;
}
export interface TownMergedEvent extends BaseEvent {
    oldTown: NamedRef;
    remainingTown: NamedRef;
}
export interface TownRuinedEvent extends BaseEvent {
    town: NamedRef;
    oldMayor: NamedRef;
}
export interface TownReclaimedEvent extends BaseEvent {
    town: NamedRef;
    newMayor: NamedRef;
}
export interface TownJoinedNationEvent extends BaseEvent {
    nation: NamedRef;
    town: NamedRef;
}
export interface TownLeftNationEvent extends BaseEvent {
    nation: NamedRef;
    town: NamedRef;
}

//Resident Events
export interface ResidentJoinedTownEvent extends BaseEvent {
    town: NamedRef;
    resident: NamedRef;
}
export interface ResidentLeftTownEvent extends BaseEvent {
    town: NamedRef;
    resident: NamedRef;
}

//Shop Events
export interface ShopSoldItemEvent extends BaseEvent {
    shop: ShopEntry;
    buyer: string;
}
export interface ShopBoughtItemEvent extends BaseEvent {
    shop: ShopEntry;
    seller: string;
}
export interface ShopOutOfStockEvent extends BaseEvent {
    action: 'out_of_stock';
    shop: Omit<ShopEntry, 'location'>;
}

export interface ShopOutOfSpaceEvent extends BaseEvent {
    action: 'out_of_space';
    shop: ShopEntry;
}

export interface ShopOutOfGoldEvent extends BaseEvent {}

export interface EMCEventMap {
    NewDay: NewDayEvent;
    NationCreated: NationCreatedEvent;
    NationDeleted: NationDeletedEvent;
    NationRenamed: NationRenamedEvent;
    NationKingChanged: NationKingChangedEvent;
    NationMerged: NationMergedEvent;
    TownCreated: TownCreatedEvent;
    TownDeleted: TownDeletedEvent;
    TownRenamed: TownRenamedEvent;
    TownMayorChanged: TownMayorChangedEvent;
    TownMerged: TownMergedEvent;
    TownRuined: TownRuinedEvent;
    TownReclaimed: TownReclaimedEvent;
    TownJoinedNation: TownJoinedNationEvent;
    TownLeftNation: TownLeftNationEvent;
    ResidentJoinedTown: ResidentJoinedTownEvent;
    ResidentLeftTown: ResidentLeftTownEvent;
    ShopSoldItem: ShopSoldItemEvent;
    ShopBoughtItem: ShopBoughtItemEvent;
    ShopOutOfStock: ShopOutOfStockEvent;
    ShopOutOfSpace: ShopOutOfSpaceEvent;
    ShopOutOfGold: ShopOutOfGoldEvent;
}

export type EMCEventName = keyof EMCEventMap;