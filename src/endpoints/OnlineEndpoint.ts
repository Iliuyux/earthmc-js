import { HttpClient } from '../utils/HttpClient';
import { NamedRef } from '../types/common';

export interface OnlinePlayers {
    count: number;
    players: NamedRef[];
}

export class OnlineEndpoint {
    constructor(private readonly http: HttpClient) {}

    public async get(): Promise<OnlinePlayers> {
        return this.http.get<OnlinePlayers>('/online');
    }
}