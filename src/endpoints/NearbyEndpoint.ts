import { HttpClient } from '../utils/HttpClient';
import { NamedRef } from '../types/common';

export interface NearbyTownQuery {
    target_type: 'TOWN';
    target: string;
    search_type: 'TOWN';
    radius: number;
}

export interface NearbyCoordQuery {
    target_type: 'COORDINATE';
    target: [number, number];
    search_type: 'TOWN';
    radius: number;
}

export type NearbyQuery = NearbyTownQuery | NearbyCoordQuery;

export class NearbyEndpoint {
    constructor(private readonly http: HttpClient) {}

    public async get(queries: NearbyQuery[]): Promise<NamedRef[][]> {
        return this.http.post<NamedRef[][]>('/nearby', { query: queries });
    }

    public async getOne(query: NearbyQuery): Promise<NamedRef[]> {
        const results = await this.get([query]);
        return results[0] ?? [];
    }
}