export type ShopType = 'selling' | 'buying';

export interface ShopLocation {
    x: number;
    y: number;
    z: number;
}

export interface ShopEntry {
    item: string;
    price: number;
    amount: number;
    type: ShopType;
    stock: number;
    location: ShopLocation;
}