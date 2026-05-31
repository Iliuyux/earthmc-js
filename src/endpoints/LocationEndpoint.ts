import { HttpClient } from '../utils/HttpClient';
import { LocationResult } from '../types/location';

export class LocationEndpoint {
    constructor(private readonly http: HttpClient) {}

    public async query(coords: [number, number][]): Promise<LocationResult[]> {
        return this.http.post<LocationResult[]>('/location', { query: coords });
    }

    public async queryOne(x: number, z: number): Promise<LocationResult> {
        const results = await this.query([[x, z]]);
        return results[0];
    }
}